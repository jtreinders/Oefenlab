"""Local read-only review server; source checkout is never modified."""
import argparse
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path

p = argparse.ArgumentParser()
p.add_argument('--source', required=True, type=Path)
p.add_argument('--port', type=int, default=8765)
a = p.parse_args()
here = Path(__file__).resolve().parent

class Handler(SimpleHTTPRequestHandler):
    extensions_map = {**SimpleHTTPRequestHandler.extensions_map, '.mjs': 'text/javascript'}
    def translate_path(self, path):
        path = path.split('?', 1)[0]
        root = a.source.resolve() if path.startswith('/source/') else here
        relative = path.removeprefix('/source/') if path.startswith('/source/') else path.lstrip('/') or 'index.html'
        resolved = (root / relative).resolve()
        return str(resolved if resolved.is_relative_to(root) else root / '__denied__')

ThreadingHTTPServer(('127.0.0.1', a.port), Handler).serve_forever()
