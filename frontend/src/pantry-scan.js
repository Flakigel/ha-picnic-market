// A picture stays on this device until the user expressly requests recognition.
// A separate, one-use review is required before HA can change the inventory.
import { esc } from './shared.js';
import { icon } from './pantry-view.js';
import { pantryArt } from './pantry-art.js';
import { cameraStill, preparePhoto } from './pantry-photo.js';

export function configuredCamera(config) {
  const id = config?.camera_entity;
  return typeof id === 'string' && /^camera\.[a-z0-9]+(?:_[a-z0-9]+)*$/.test(id) && id.length <= 255 ? id : '';
}

export function scanSheet(card, loc, compartment = '') {
  const t = (key, vars) => esc(card.t(key, vars));
  const camera = configuredCamera(card._config);
  const canScan = card._state.can_scan;
  const allShelves = card.t('scan_all_shelves');
  if (!camera && !canScan) return;
  const cameraName = card._hass.states?.[camera]?.attributes?.friendly_name || camera;
  const source = `<div class="sources">
    ${camera ? `<button class="btn" id="s-camera">${icon('camera')}<span>${t('scan_still')}<small>${esc(cameraName)}</small></span></button>` : ''}
    <button class="btn" id="s-phone">${icon('phone')}${t('scan_phone')}</button>
    <input type="file" id="s-file" accept="image/*" capture="environment" hidden>
    <button class="btn" id="s-select">${icon('gallery')}${t('scan_gallery')}</button>
    <input type="file" id="s-library" accept="image/*" hidden>
  </div>`;
  card.sheet(`<h3>${t('scan_title')}</h3>
    <div class="scan-panel">
      <div id="s-form">
        ${canScan ? card._placeFields(loc, compartment, allShelves) : ''}
        ${source}
        <label id="s-option" class="check" hidden><input type="checkbox" id="s-replace">${t('scan_replace')}</label>
      </div>
      <figure id="s-picture" hidden>
        <img id="s-preview" alt="${t('scan_preview')}"><figcaption></figcaption>
      </figure>
      <p id="s-status" role="status" hidden></p>
      <p id="s-hint">${t(canScan ? 'scan_hint' : 'scan_no_ai')}</p>
      <button class="btn primary" id="s-analyse" hidden>${t('scan_analyse')}</button>
      <div id="s-review" hidden></div>
      <button class="btn" id="s-reset" hidden>${t('scan_again')}</button>
    </div>`, (root) => {
    const $ = (id) => root.querySelector('#' + id);
    const place = canScan ? card._wirePlace(root, allShelves) : () => ({});
    const scope = card._scope;
    const controller = new AbortController();
    const active = () => root.isConnected && scope === card._scope && !controller.signal.aborted;
    let url = '', photo = null, busy = false;
    const release = () => {
      if (url) URL.revokeObjectURL(url);
      url = '';
      photo = null;
      $('s-preview').removeAttribute('src');
      $('s-picture').hidden = true;
    };
    card._cancelScan = () => { controller.abort(); release(); };
    const status = (key, warn = false) => {
      $('s-status').hidden = !key;
      $('s-status').classList.toggle('warn', warn);
      $('s-status').textContent = key ? card.t(key) : '';
    };
    function lock(value) {
      busy = value;
      root.setAttribute('aria-busy', String(value));
      root.querySelectorAll('.scan-panel button, .scan-panel select, #s-form input').forEach((el) => { el.disabled = value; });
    }
    function syncPlace() {
      $('s-replace').checked = false;
      $('s-option').hidden = !canScan || !photo || !place().compartment;
      $('s-analyse').hidden = !canScan || !photo || !place().location;
    }
    $('f-loc')?.addEventListener('change', syncPlace);
    $('f-comp')?.addEventListener('change', syncPlace);
    async function acquire(file) {
      if (busy || !active()) return;
      lock(true);
      release();
      syncPlace();
      status('scan_reading');
      try {
        const input = file || await cameraStill(card._hass, camera, controller.signal);
        if (!active()) return;
        const prepared = await preparePhoto(input);
        if (!active()) return;
        photo = prepared;
        url = URL.createObjectURL(photo.blob);
        $('s-preview').src = url;
        $('s-picture').hidden = false;
        $('s-picture').querySelector('figcaption').textContent = `${photo.width} × ${photo.height} · ${file ? card.t('photo') : cameraName}`;
        status(photo.warning ? 'scan_' + photo.warning : null, !!photo.warning);
        syncPlace();
      } catch (error) {
        if (active()) status(error instanceof RangeError ? 'scan_size' : file ? 'scan_bad_file' : 'scan_offline', true);
      } finally {
        if (active()) lock(false);
      }
    }
    if (camera) $('s-camera').onclick = () => acquire();
    for (const [button, input] of [['s-phone', 's-file'], ['s-select', 's-library']]) {
      $(button).onclick = () => $(input).click();
      $(input).onchange = (e) => {
        const file = e.target.files?.[0];
        e.target.value = '';
        if (file) acquire(file);
      };
    }
    $('s-reset').onclick = () => {
      if (busy) return;
      release();
      $('s-form').hidden = $('s-hint').hidden = false;
      $('s-reset').hidden = $('s-review').hidden = true;
      $('s-review').replaceChildren();
      status(null);
      syncPlace();
      root.scrollTop = 0;
      ($('s-camera') || $('s-phone')).focus({ preventScroll: true });
    };
    $('s-analyse').onclick = async () => {
      if (busy || !photo || !canScan || !active() || !place().location) return;
      const where = place();
      const replace = !!where.compartment && $('s-replace').checked;
      lock(true);
      status('scanning');
      try {
        const res = await card._hass.fetchWithAuth('/api/picnic_market/photo', {
          method: 'POST', body: photo.blob, signal: controller.signal, redirect: 'error',
        });
        if (!res.ok) throw new Error();
        const { media_content_id, media_content_type } = await res.json();
        if (!active()) return;
        const review = await card._hub.call('pantry/scan_preview', { media_content_id, media_content_type, ...where, replace });
        if (!active()) return;
        if (!review?.found?.length || !review.token || !Array.isArray(review.marked_empty)) throw new Error();
        showReview(review, where, replace);
      } catch {
        if (active()) status('scan_failed', true);
      } finally {
        if (active()) lock(false);
      }
    };
    function showReview({ token, found, marked_empty: gone }, where, replace) {
      status(null);
      $('s-form').hidden = $('s-hint').hidden = $('s-analyse').hidden = true;
      const rows = found.map((entry, i) => `<label class="suggestion">
        ${replace ? '' : `<input type="checkbox" data-pick="${i}" checked>`}
        ${pantryArt(entry.name)}<span>${esc(entry.name)}${entry.low ? `<small>${t('status_low')}</small>` : ''}</span>
        <b>× ${esc(entry.qty)}</b></label>`).join('');
      const review = $('s-review');
      review.innerHTML = `<h4>${esc([where.location, where.compartment || allShelves].filter(Boolean).join(' · '))}</h4>
        <p>${t(replace ? 'scan_full' : 'scan_pick')}</p>${rows}
        ${gone.length ? `<p class="warn">${t('scan_empty_list')} <strong>${esc(gone.join(', '))}</strong></p>` : ''}
        <button class="btn primary" id="s-apply">${t('scan_apply')}</button>`;
      review.hidden = $('s-reset').hidden = false;
      root.scrollTop = 0;
      const selected = () => [...review.querySelectorAll('[data-pick]:checked')].map((e) => Number(e.dataset.pick));
      const apply = $('s-apply');
      review.onchange = () => { apply.disabled = !replace && !selected().length; };
      apply.onclick = async () => {
        if (!active() || busy || (!replace && !selected().length)) return;
        const data = replace ? { token } : { token, selected: selected() };
        lock(true);
        review.querySelectorAll('input').forEach((e) => { e.disabled = true; });
        try {
          const result = await card._hub.call('pantry/scan_apply', data);
          if (!active()) return;
          card.closeSheet();
          card.toast(card.t('scan_done', { n: result.found.length }));
        } catch {
          if (!active()) return;
          lock(false);
          apply.disabled = true;
          status('scan_conflict', true);
          root.scrollTop = 0;
        }
      };
    }
  });
}

export const SCAN_CSS = `
  .scan-panel { clear:both; display:grid; gap:9px; grid-template-columns:minmax(0,1fr); font-size:14px; }
  .scan-panel .field { margin:2px 0 10px; }
  .scan-panel p, .scan-panel h4, .scan-panel figure { margin:0; }
  .scan-panel p { line-height:1.4; font-size:13px; overflow-wrap:anywhere; }
  .scan-panel .sources { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:8px; }
  .scan-panel .sources .btn, .scan-panel .btn { display:flex; align-items:center; justify-content:center;
    width:100%; min-height:44px; padding:9px 5px; gap:7px; font-size:14px; }
  .scan-panel #s-camera { grid-column:1/-1; background:var(--trim); color:#fff; }
  .scan-panel #s-camera small { display:block; font-size:11px; font-weight:500; overflow-wrap:anywhere; }
  .scan-panel #s-camera span { min-width:0; }
  .scan-panel .btn.primary { color:#143f36; background:#ffce61; }
  .scan-panel .btn:disabled { opacity:.58; cursor:default; }
  .scan-panel .check { margin:10px 0 0; align-items:center; font-size:13px; }
  .scan-panel input[type=checkbox] { width:21px; height:21px; flex:none; accent-color:#16644b; }
  #s-picture { position:relative; border-radius:12px; background:#102422; overflow:hidden; }
  #s-preview { display:block; width:100%; height:clamp(124px,22dvh,215px); object-fit:contain; }
  #s-picture figcaption { color:white; text-align:center; font-size:11px; padding:4px; background:#103d34; overflow-wrap:anywhere; }
  .scan-panel .warn { background:#ffedc5; color:#743600; padding:9px 11px; border-radius:10px; }
  #s-review { display:grid; gap:7px; overflow-wrap:anywhere; }
  #s-review .suggestion { display:flex; gap:9px; align-items:center; min-height:46px; padding-inline:7px;
    background:var(--floor); border:1px solid var(--rim); border-radius:10px; }
  #s-review .suggestion svg { width:37px; height:37px; }
  .suggestion span { flex:1; min-width:0; font-weight:620; }
  .suggestion b { white-space:nowrap; }
  .suggestion small { display:block; }
  @container (max-width:350px) { .scan-panel .sources .btn { gap:3px; font-size:12px; } }
`;
