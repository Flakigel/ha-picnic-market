"""Photo upload for the pantry scan – works for every logged-in user, not only admins.

``POST /api/picnic_market/photo`` with the image as body (JPEG, PNG or WebP, at most 8 MB).
The server chooses the filename under ``<media>/picnic_market/``. Uploads remove
older photos once they are more than 14 days old.
"""

from __future__ import annotations

from http import HTTPStatus
import logging
from pathlib import Path
import re
import secrets
import time

from aiohttp import web
from homeassistant.components.http import HomeAssistantView
from homeassistant.core import HomeAssistant, callback

from .const import DOMAIN

_LOGGER = logging.getLogger(__name__)

MAX_BYTES = 8 * 1024 * 1024
FOLDER = DOMAIN
KEEP_DAYS = 14
UPLOAD_PREFIX = f"media-source://media_source/local/{FOLDER}/"
UPLOAD_NONCE_BYTES = 16
_UPLOAD_NAME = re.compile(r"scan_[0-9]{8}-[0-9]{6}_([0-9a-f]+)\.(jpg|png|webp)")


def is_uploaded_photo(media_id: str, media_type: str) -> bool:
    """Only allow IDs in the exact format this endpoint emits, with a matching MIME type."""
    if not media_id.startswith(UPLOAD_PREFIX):
        return False
    match = _UPLOAD_NAME.fullmatch(media_id[len(UPLOAD_PREFIX) :])
    if not match or len(match[1]) != 2 * UPLOAD_NONCE_BYTES:
        return False
    extension = match[2]
    return media_type == f"image/{'jpeg' if extension == 'jpg' else extension}"


def detect_extension(head: bytes) -> str | None:
    """Image type from the first bytes (never trust the client's content type)."""
    if head[:3] == b"\xff\xd8\xff":
        return "jpg"
    if head[:8] == b"\x89PNG\r\n\x1a\n":
        return "png"
    if head[:4] == b"RIFF" and head[8:12] == b"WEBP":
        return "webp"
    return None


def _write(target: Path, data: bytes) -> None:
    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_bytes(data)
    limit = time.time() - KEEP_DAYS * 86400
    for old in target.parent.glob("scan_*"):
        try:
            if old.stat().st_mtime < limit:
                old.unlink()
        except OSError:
            pass


class PhotoUploadView(HomeAssistantView):
    """Store an uploaded photo in the local media folder."""

    url = f"/api/{DOMAIN}/photo"
    name = f"api:{DOMAIN}:photo"
    requires_auth = True

    def __init__(self, hass: HomeAssistant) -> None:
        self.hass = hass

    async def post(self, request: web.Request) -> web.Response:
        # HA only resolves our media-source IDs against a configured "local" directory.
        base = self.hass.config.media_dirs.get("local")
        if not base:
            return self.json_message("No local media directory configured", HTTPStatus.SERVICE_UNAVAILABLE)
        if request.content_length and request.content_length > MAX_BYTES:
            return self.json_message("Image too large (max. 8 MB)", HTTPStatus.REQUEST_ENTITY_TOO_LARGE)
        data = bytearray()
        while chunk := await request.content.read(65536):
            data.extend(chunk)
            if len(data) > MAX_BYTES:
                return self.json_message("Image too large (max. 8 MB)", HTTPStatus.REQUEST_ENTITY_TOO_LARGE)
        extension = detect_extension(bytes(data[:16]))
        if extension is None:
            return self.json_message("Only JPEG, PNG or WebP", HTTPStatus.UNSUPPORTED_MEDIA_TYPE)
        name = f"scan_{time.strftime('%Y%m%d-%H%M%S')}_{secrets.token_hex(UPLOAD_NONCE_BYTES)}.{extension}"
        await self.hass.async_add_executor_job(_write, Path(base) / FOLDER / name, bytes(data))
        return self.json(
            {
                "name": name,
                "media_content_id": f"{UPLOAD_PREFIX}{name}",
                "media_content_type": f"image/{'jpeg' if extension == 'jpg' else extension}",
            }
        )


@callback
def async_register_upload_view(hass: HomeAssistant) -> None:
    hass.http.register_view(PhotoUploadView(hass))
