import http.server
import socketserver
import os
import sys
from pathlib import Path

PORT = 3009
DIRECTORY = r"D:\AI\SOAIDEATHON\SOAIDEATHON-S9\frontend\dist"

class SPAHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=DIRECTORY, **kwargs)

    def do_GET(self):
        path = self.translate_path(self.path)
        if not os.path.exists(path) or os.path.isdir(path):
            index = os.path.join(DIRECTORY, "index.html")
            if os.path.exists(index):
                self.path = "/index.html"
        return super().do_GET()

    def log_message(self, format, *args):
        pass  # Suppress logs

if __name__ == "__main__":
    with socketserver.TCPServer(("0.0.0.0", PORT), SPAHandler) as httpd:
        print(f"Frontend serving at http://localhost:{PORT}")
        print(f"Serving from: {DIRECTORY}")
        httpd.serve_forever()
