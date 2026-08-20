"""Manuscript Restoration Platform - Combined Server

Serves both:
- React frontend (port 3009) - static files from frontend/dist
- FastAPI backend (port 8009) - API endpoints

The frontend uses in-browser mock data (localStorage store) for demo purposes.
The backend provides real API endpoints for actual manuscript processing.
"""
import os
import sys
import threading
import time
import subprocess
import socket
from pathlib import Path
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler

BASE_DIR = Path(__file__).resolve().parent
FRONTEND_DIST = BASE_DIR / "frontend" / "dist"


class FrontendHandler(SimpleHTTPRequestHandler):
    """Serve frontend with SPA fallback."""
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(FRONTEND_DIST), **kwargs)

    def do_GET(self):
        if not any(self.path.endswith(ext) for ext in [
            '.js', '.css', '.png', '.jpg', '.jpeg', '.gif', '.svg', '.ico',
            '.woff', '.woff2', '.ttf', '.map', '.webp'
        ]):
            self.path = '/index.html'
        return super().do_GET()

    def log_message(self, format, *args):
        pass


def run_frontend_server():
    """Serve the React frontend on port 3009."""
    server = ThreadingHTTPServer(("0.0.0.0", 3009), FrontendHandler)
    print("Frontend available at http://localhost:3009", flush=True)
    server.serve_forever()


def run_backend_server():
    """Run the FastAPI backend on port 8009 using uvicorn directly."""
    backend_dir = str(BASE_DIR / "backend")
    if backend_dir not in sys.path:
        sys.path.insert(0, backend_dir)
    os.chdir(backend_dir)
    from app.main import app
    from app.models.database import init_db
    init_db()
    import uvicorn
    config = uvicorn.Config(app, host="0.0.0.0", port=8009, log_level="warning")
    server = uvicorn.Server(config)
    server.run()


if __name__ == "__main__":
    print("Starting Manuscript Restoration Platform...", flush=True)

    # Start backend in background thread
    backend_thread = threading.Thread(target=run_backend_server, daemon=True)
    backend_thread.start()
    time.sleep(3)

    print("Backend (8009) started.", flush=True)
    print("Starting frontend (3009)...", flush=True)

    try:
        run_frontend_server()
    except KeyboardInterrupt:
        print("\nShutting down servers...", flush=True)
        sys.exit(0)
