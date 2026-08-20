import os
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent
DATA_DIR = BASE_DIR / "app" / "data"
UPLOADS_DIR = DATA_DIR / "uploads"
ENHANCED_DIR = DATA_DIR / "enhanced"
PATCHES_DIR = DATA_DIR / "patches"
FRONTEND_DIST = BASE_DIR.parent / "frontend" / "dist"

for d in [UPLOADS_DIR, ENHANCED_DIR, PATCHES_DIR]:
    d.mkdir(parents=True, exist_ok=True)

DATABASE_URL = f"sqlite:///{DATA_DIR}/manuscripts.db"
HOST = "0.0.0.0"
PORT = 8009
