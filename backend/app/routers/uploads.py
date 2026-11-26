from __future__ import annotations

import base64
import uuid
from pathlib import Path

import httpx
from fastapi import APIRouter, Depends, File, HTTPException, Request, UploadFile, status

from app.auth import get_current_admin
from app.database import settings
from app.models import AdminUser
from app.schemas import UploadOut

router = APIRouter(prefix="/api/upload", tags=["Uploads"])

UPLOAD_DIR = Path(__file__).resolve().parent.parent.parent / "uploads"
UPLOAD_DIR.mkdir(parents=True, exist_ok=True)

IMGBB_EXTENSIONS = {".png", ".jpg", ".jpeg", ".webp", ".gif"}
ALLOWED_EXTENSIONS = IMGBB_EXTENSIONS | {".svg", ".pdf"}
MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024  # 10 MB


async def _upload_to_imgbb(content: bytes, filename: str) -> str:
    """Upload image bytes to ImgBB and return the hosted image URL."""
    encoded = base64.b64encode(content).decode("utf-8")
    payload = {
        "key": settings.IMGBB_API_KEY,
        "image": encoded,
        "name": Path(filename).stem[:64],
    }
    async with httpx.AsyncClient(timeout=30.0) as client:
        resp = await client.post("https://api.imgbb.com/1/upload", data=payload)

    if resp.status_code != 200:
        raise HTTPException(
            status_code=status.HTTP_502_BAD_GATEWAY,
            detail=f"ImgBB upload failed ({resp.status_code}): {resp.text}",
        )

    data = resp.json()
    if not data.get("success") or not data.get("data", {}).get("url"):
        raise HTTPException(
            status_code=status.HTTP_502_BAD_GATEWAY,
            detail="ImgBB returned an unexpected response",
        )
    return str(data["data"]["url"])


@router.post("", response_model=UploadOut, status_code=status.HTTP_201_CREATED)
async def upload_file(
    request: Request,
    file: UploadFile = File(...),
    _: AdminUser = Depends(get_current_admin),
) -> UploadOut:
    original_name = file.filename or "file"
    ext = Path(original_name).suffix.lower()
    if ext not in ALLOWED_EXTENSIONS:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Unsupported file type '{ext}'. Allowed: {', '.join(sorted(ALLOWED_EXTENSIONS))}",
        )

    content = await file.read()
    if len(content) > MAX_FILE_SIZE_BYTES:
        raise HTTPException(
            status_code=status.HTTP_413_REQUEST_ENTITY_TOO_LARGE,
            detail="File exceeds 10 MB limit",
        )

    # Upload supported raster images directly to ImgBB when API key is configured
    if ext in IMGBB_EXTENSIONS and settings.IMGBB_API_KEY:
        hosted_url = await _upload_to_imgbb(content, original_name)
        return UploadOut(
            url=hosted_url,
            filename=original_name,
            content_type=file.content_type or "image/png",
        )

    # Fallback / PDF & SVG: store locally in uploads/
    safe_name = f"{uuid.uuid4().hex}{ext}"
    dest = UPLOAD_DIR / safe_name
    dest.write_bytes(content)

    base_url = str(request.base_url).rstrip("/")
    return UploadOut(
        url=f"{base_url}/uploads/{safe_name}",
        filename=safe_name,
        content_type=file.content_type or "application/octet-stream",
    )
