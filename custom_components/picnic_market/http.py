"""Photo upload for the pantry scan – works for every logged-in user, not only admins.

``POST /api/picnic_market/photo`` with the image as body (JPEG, PNG or WebP, at most 8 MB).
The file name is chosen by the server; photos live in ``<media>/picnic_market/`` and are
deleted after 14 days.
"""

from __future__ import annotations

from http import HTTPStatus
import logging
from pathlib import Path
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
        base = self.hass.config.media_dirs.get("local") or self.hass.config.path("media")
        name = f"scan_{time.strftime('%Y%m%d-%H%M%S')}_{secrets.token_hex(3)}.{extension}"
        await self.hass.async_add_executor_job(_write, Path(base) / FOLDER / name, bytes(data))
        return self.json(
            {
                "name": name,
                "media_content_id": f"media-source://media_source/local/{FOLDER}/{name}",
                "media_content_type": f"image/{'jpeg' if extension == 'jpg' else extension}",
            }
        )


@callback
def async_register_upload_view(hass: HomeAssistant) -> None:
    hass.http.register_view(PhotoUploadView(hass))
