#!/usr/bin/env python3
"""Lokale HTTP-fixture en matrixregressies; geen productieverbindingen."""
import importlib.util
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
import os
from pathlib import Path
import tempfile
import threading
import unittest
from unittest.mock import patch

ROOT = Path(__file__).resolve().parents[2]
spec = importlib.util.spec_from_file_location('http_diagnose', ROOT / '.github/scripts/http_diagnose.py')
d = importlib.util.module_from_spec(spec)
spec.loader.exec_module(d)


class Handler(BaseHTTPRequestHandler):
    calls = []

    def do_GET(self):
        self.calls.append((self.command, self.path, self.headers['User-Agent']))
        self.send_response(403 if self.path == '/blocked' else 200)
        self.send_header('Content-Type', 'text/plain')
        self.send_header('X-Robots-Tag', 'noindex')
        self.send_header('Set-Cookie', 'niet-bewaren')
        self.end_headers()
        if self.command != 'HEAD':
            self.wfile.write(b'ok')

    do_HEAD = do_GET

    def log_message(self, *args):
        pass


class Diagnose(unittest.TestCase):
    def test_classificatie_geen_http_blokkade_bij_netwerkfout(self):
        for code in (6, 7, 28, 35, 60):
            self.assertEqual(d.classify(code, 403), 'netwerkfout')
        for status in (401, 403, 429):
            self.assertEqual(d.classify(0, status), 'HTTP-blokkade/limiet')
        for code, status in ((0, 0), (0, 301), (0, 404), (0, 503), (47, 302)):
            self.assertEqual(d.classify(code, status), 'onduidelijk')
        self.assertEqual(d.classify(0, 200), 'HTTP bereikbaar')

    def test_redirectketen_en_headers_zonder_cookies(self):
        result = d.hops('HTTP/2 301\r\nLocation: https://www.jtreinders.nl/\r\n\r\nHTTP/2 200\r\nContent-Type: text/html\r\nX-Robots-Tag: noindex\r\nSet-Cookie: geheim\r\n')
        self.assertEqual(len(result), 2)
        self.assertEqual(result[0]['headers']['location'], ['https://www.jtreinders.nl/'])
        self.assertEqual(result[1]['headers']['x-robots-tag'], ['noindex'])
        self.assertNotIn('set-cookie', result[1]['headers'])

    def test_echte_curl_get_head_en_http_fout(self):
        server = ThreadingHTTPServer(('127.0.0.1', 0), Handler)
        thread = threading.Thread(target=server.serve_forever, daemon=True)
        thread.start()
        # Alleen de fixture mag HTTP spreken; productie blijft HTTPS-only.
        real_run = d.subprocess.run
        def local_run(cmd, **kwargs):
            cmd = [v.replace('=https', '=http') for v in cmd]
            return real_run(cmd, **kwargs)
        try:
            with patch.object(d.subprocess, 'run', side_effect=local_run):
                for method in ('GET', 'HEAD'):
                    r = d.request(f'http://127.0.0.1:{server.server_port}/blocked', 'ChatGPT-User', method, 4)
                    self.assertEqual((r['status'], r['curl_code']), (403, 0))
                    self.assertEqual(r['content_type'], 'text/plain')
                    self.assertEqual(r['outcome'], 'HTTP-blokkade/limiet')
            self.assertEqual(Handler.calls[-2:], [('GET', '/blocked', 'ChatGPT-User'), ('HEAD', '/blocked', 'ChatGPT-User')])
        finally:
            server.shutdown()
            server.server_close()

    def test_matrix_een_keer_per_combinatie_en_ipv6_overslaan(self):
        with tempfile.TemporaryDirectory() as tmp, patch.object(d, 'dns', return_value={}), \
                patch.object(d, 'route', side_effect=lambda f: {'available': f == 4, 'note': 'route'}), \
                patch.object(d, 'request', return_value={}) as req, \
                patch.object(d, 'summary', return_value='summary'), patch.dict(os.environ, {}, clear=True):
            previous = Path.cwd()
            try:
                os.chdir(tmp)
                d.main()
            finally:
                os.chdir(previous)
        self.assertEqual(req.call_count, 80)
        self.assertEqual(len({call.args for call in req.call_args_list}), 80)
        self.assertTrue(all(call.args[-1] == 4 for call in req.call_args_list))

    def test_workflow_alleen_handmatig_en_niet_in_publicatie(self):
        workflows = {p.name: p.read_text() for p in (ROOT / '.github/workflows').glob('*.yml')}
        w = workflows['diagnose-http.yml']
        self.assertIn('on:\n  workflow_dispatch:\n\npermissions:\n  contents: read', w)
        self.assertNotIn('secrets.', w)
        for workflow in workflows.values():
            self.assertNotIn('uses: ./.github/workflows/diagnose-http.yml', workflow)
        self.assertIn('echte crawler', d.CAVEAT)


if __name__ == '__main__':
    unittest.main()
