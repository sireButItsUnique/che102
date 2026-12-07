#!/usr/bin/env python3
"""Local server for the ChE 102 study site.

Serves the site and persists progress to data/progress.json (atomic write + .bak).
Usage:  python3 serve.py [port]     then open http://localhost:8102
"""
import json, os, sys, shutil, tempfile
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

ROOT = os.path.dirname(os.path.abspath(__file__))
DATA = os.path.join(ROOT, 'data')
PROG = os.path.join(DATA, 'progress.json')
os.makedirs(DATA, exist_ok=True)


class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *a, **kw):
        super().__init__(*a, directory=ROOT, **kw)

    def log_message(self, fmt, *args):
        if '/api/' in (args[0] if args else ''):
            return  # keep the console quiet for autosaves
        super().log_message(fmt, *args)

    def end_headers(self):
        self.send_header('Cache-Control', 'no-store')
        super().end_headers()

    def _json(self, code, obj):
        body = json.dumps(obj).encode()
        self.send_response(code)
        self.send_header('Content-Type', 'application/json')
        self.send_header('Content-Length', str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        if self.path.startswith('/api/progress'):
            if os.path.exists(PROG):
                with open(PROG, 'rb') as f:
                    body = f.read()
                self.send_response(200)
                self.send_header('Content-Type', 'application/json')
                self.send_header('Content-Length', str(len(body)))
                self.end_headers()
                self.wfile.write(body)
            else:
                self._json(200, None)
            return
        super().do_GET()

    def do_POST(self):
        if not self.path.startswith('/api/progress'):
            return self._json(404, {'error': 'not found'})
        n = int(self.headers.get('Content-Length', 0))
        raw = self.rfile.read(n)
        try:
            data = json.loads(raw)
            assert isinstance(data, dict) and 'lessons' in data
        except Exception:
            return self._json(400, {'error': 'bad progress payload'})
        if os.path.exists(PROG):
            shutil.copy2(PROG, PROG + '.bak')
        fd, tmp = tempfile.mkstemp(dir=DATA, suffix='.tmp')
        with os.fdopen(fd, 'w') as f:
            json.dump(data, f, indent=1)
        os.replace(tmp, PROG)
        self._json(200, {'ok': True})


if __name__ == '__main__':
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 8102
    print(f'ChE 102 study site → http://localhost:{port}   (progress: {PROG})')
    ThreadingHTTPServer(('127.0.0.1', port), Handler).serve_forever()
