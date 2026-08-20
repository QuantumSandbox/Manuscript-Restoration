from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse, RedirectResponse
from pathlib import Path

from .models.database import init_db
from .routers import manuscripts, suggestions, provenance
from .config import DATA_DIR, UPLOADS_DIR, ENHANCED_DIR, PATCHES_DIR, FRONTEND_DIST

app = FastAPI(
    title="Manuscript Restoration API",
    description="AI-Assisted Restoration & Scholarly Reconstruction of Damaged Manuscripts",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.mount("/uploads", StaticFiles(directory=str(UPLOADS_DIR)), name="uploads")
app.mount("/enhanced", StaticFiles(directory=str(ENHANCED_DIR)), name="enhanced")
app.mount("/patches", StaticFiles(directory=str(PATCHES_DIR)), name="patches")

app.include_router(manuscripts.router)
app.include_router(suggestions.router)
app.include_router(provenance.router)


@app.on_event("startup")
def startup():
    init_db()


@app.get("/api/health")
def health_check():
    return {"status": "healthy", "service": "Manuscript Restoration API"}


@app.get("/")
async def serve_frontend():
    if FRONTEND_DIST.exists():
        return FileResponse(str(FRONTEND_DIST / "index.html"))
    return {"message": "Frontend build not found. Run 'npm run build' in frontend/"}


@app.get("/{path:path}")
async def catch_all(path: str):
    if path.startswith("api/") or path.startswith("uploads/") or path.startswith("enhanced/") or path.startswith("patches/"):
        return RedirectResponse(f"/{path}")
    static_file = FRONTEND_DIST / path
    if static_file.exists() and static_file.is_file():
        return FileResponse(str(static_file))
    if FRONTEND_DIST.exists():
        return FileResponse(str(FRONTEND_DIST / "index.html"))
    return {"message": "Frontend build not found"}
