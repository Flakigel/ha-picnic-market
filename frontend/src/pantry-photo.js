// Read one still through HA. The configured entity is never treated as a URL.
const MAX_BYTES = 20 * 1024 * 1024;
const IMAGE = /^image\/(?:jpe?g|png|webp|heic|heif|avif)$/i;

export async function cameraStill(hass, entityId, signal) {
  if (typeof entityId !== 'string' || entityId.length > 255 || !/^camera\.[a-z0-9]+(?:_[a-z0-9]+)*$/.test(entityId)) throw new TypeError();
  const controller = new AbortController();
  const cancel = () => controller.abort();
  if (signal?.aborted) throw new DOMException('', 'AbortError');
  signal?.addEventListener('abort', cancel, { once: true });
  const timer = setTimeout(cancel, 15000);
  try {
    const response = await hass.fetchWithAuth(`/api/camera_proxy/${entityId}`, {
      cache: 'no-store', redirect: 'error', signal: controller.signal,
    });
    const type = response.headers.get('content-type')?.split(';')[0].trim();
    if (!response.ok || response.redirected || !IMAGE.test(type) || !response.body) throw new TypeError();
    if (Number(response.headers.get('content-length')) > MAX_BYTES) throw new RangeError();
    // Some cameras omit Content-Length. Bound the bytes before constructing a Blob.
    const reader = response.body.getReader();
    const chunks = [];
    let size = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (controller.signal.aborted) throw new DOMException('', 'AbortError');
      if (done) break;
      size += value.byteLength;
      if (size > MAX_BYTES) throw new RangeError();
      chunks.push(value);
    }
    if (!size) throw new TypeError();
    return new Blob(chunks, { type });
  } catch (error) {
    cancel(); // Stop an invalid or oversized response while it is still arriving.
    throw error;
  } finally {
    clearTimeout(timer);
    signal?.removeEventListener('abort', cancel);
  }
}

// Heuristic hints only. Compare edge contrast at the same scale on phones and ESP cameras.
function quality(canvas) {
  if (Math.min(canvas.width, canvas.height) < 320) return 'small';
  const sample = document.createElement('canvas');
  const scale = 256 / Math.max(canvas.width, canvas.height);
  const w = sample.width = Math.round(canvas.width * scale);
  const h = sample.height = Math.round(canvas.height * scale);
  const ctx = sample.getContext('2d');
  ctx.drawImage(canvas, 0, 0, w, h);
  const pixels = ctx.getImageData(0, 0, w, h).data;
  const gray = new Uint8Array(w * h);
  let sum = 0, edges = 0;
  for (let i = 0; i < gray.length; i++) {
    const k = i * 4;
    gray[i] = (54 * pixels[k] + 183 * pixels[k + 1] + 19 * pixels[k + 2]) >> 8;
    sum += gray[i];
  }
  const mean = sum / gray.length;
  if (mean < 32) return 'dark';
  if (mean > 235) return 'bright';
  for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) {
    const i = y * w + x;
    edges += Math.abs(4 * gray[i] - gray[i - 1] - gray[i + 1] - gray[i - w] - gray[i + w]);
  }
  return edges / ((w - 2) * (h - 2)) < 2.5 ? 'blurry' : null;
}

export async function preparePhoto(file) {
  if (!(file instanceof Blob) || !file.size || !IMAGE.test(file.type)) throw new TypeError();
  if (file.size > MAX_BYTES) throw new RangeError();
  const image = new Image();
  const canvas = document.createElement('canvas');
  const url = URL.createObjectURL(file);
  try {
    // Use the browser's EXIF orientation. Read intrinsic dimensions before drawing.
    await new Promise((resolve, reject) => {
      image.onload = resolve;
      image.onerror = () => reject(new TypeError());
      image.src = url;
    });
    const w = image.naturalWidth, h = image.naturalHeight;
    if (!w || !h || w * h > 52e6 || Math.max(w, h) > 16384) throw new RangeError();
    const scale = Math.min(1, 1600 / Math.max(w, h));
    const width = canvas.width = Math.max(1, Math.round(w * scale));
    const height = canvas.height = Math.max(1, Math.round(h * scale));
    canvas.getContext('2d').drawImage(image, 0, 0, width, height);
    const warning = quality(canvas);
    // Always re-encode, even for small JPEGs. Never upload the original or its GPS metadata.
    const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg', 0.87));
    if (!blob?.size || blob.type !== 'image/jpeg' || blob.size > 8 * 1024 * 1024) throw new TypeError();
    return { blob, width, height, warning };
  } finally {
    image.removeAttribute('src');
    URL.revokeObjectURL(url);
    canvas.width = canvas.height = 0;
  }
}
