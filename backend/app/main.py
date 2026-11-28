from __future__ import annotations

from contextlib import asynccontextmanager
from pathlib import Path

from fastapi import FastAPI, Request, status
from fastapi.exceptions import RequestValidationError
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from fastapi.staticfiles import StaticFiles

from app.database import Base, engine
from app.routers import auth, experience, messages, profile, projects, skills, uploads

UPLOAD_DIR = Path(__file__).resolve().parent.parent / "uploads"
UPLOAD_DIR.mkdir(parents=True, exist_ok=True)


@asynccontextmanager
async def lifespan(_: FastAPI):
    Base.metadata.create_all(bind=engine)
    yield


app = FastAPI(
    title="Personal Portfolio API",
    description="Production-ready FastAPI backend for personal portfolio & admin console.",
    version="1.0.0",
    docs_url="/docs",
    redoc_url="/redoc",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://localhost:3001",
        "http://127.0.0.1:3000",
        "http://127.0.0.1:3001",
        "http://portfolio20-frontend-b7qbxh-3e00bd-187-126-121-79.sslip.io",
        "https://portfolio20-frontend-b7qbxh-3e00bd-187-126-121-79.sslip.io",
        "https://portfolio20-frontend-b7qbxh-3e00bd-187-126-121-79.sslip.io",
        "http://portfolio20-admin-nhxvlq-1d3ca7-187-126-121-79.sslip.io",
        "https://portfolio20-admin-nhxvlq-1d3ca7-187-126-121-79.sslip.io",
        "https://portfolio20-admin-nhxvlq-1d3ca7-187-126-121-79.sslip.io",
        "https://sreesh.orcux.co.in",
        "https://adminsreesh.orcux.co.in",
    ],
    allow_origin_regex=r"https?://(.*\.sslip\.io|.*\.orcux\.co\.in)",
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.exception_handler(RequestValidationError)
async def validation_exception_handler(_: Request, exc: RequestValidationError) -> JSONResponse:
    return JSONResponse(
        status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
        content={"detail": exc.errors(), "message": "Validation error"},
    )


app.mount("/uploads", StaticFiles(directory=str(UPLOAD_DIR)), name="uploads")

app.include_router(auth.router)
app.include_router(profile.router)
app.include_router(projects.router)
app.include_router(skills.router)
app.include_router(experience.router)
app.include_router(messages.router)
app.include_router(uploads.router)


@app.get("/health", tags=["Health"])
def health_check() -> dict[str, str]:
    return {"status": "ok"}
