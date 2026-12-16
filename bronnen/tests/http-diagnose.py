#!/usr/bin/env python3
"""Lokale HTTP-fixture en matrixregressies; geen productieverbindingen."""
import importlib.util
import hashlib
import json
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
        self.send_header('Content-Type', 'text/html' if self.path == '/robots.txt' else 'text/plain')
        self.send_header('X-Robots-Tag', 'noindex')
        self.send_header('Set-Cookie', 'niet-bewaren')
        self.end_headers()
        if self.command != 'HEAD':
            self.wfile.write(b'<html><title>Challenge</title><body>Enable JavaScript</body></html>' if self.path == '/robots.txt' else b'ok')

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

    def test_inhoudscontract_positief_en_negatief(self):
        from http_inhoud import valideer
        home = b'<html><title>Oefenlab</title><script src="homepage.js"></script><script src="onderdelen.js"></script></html>'
        robots = b'User-agent: *\nDisallow:\n'
        sitemap = b'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>https://jtreinders.nl/</loc></url></urlset>'
        versie = json.dumps({'commit': 'a' * 40, 'sha256': {'index.html': hashlib.sha256(home).hexdigest()}}).encode()
        fixtures = [('/', 'text/html', home), ('/robots.txt', 'text/plain', robots),
                    ('/sitemap.xml', 'text/xml', sitemap), ('/versie.json', 'application/json', versie)]
        for route, mime, data in fixtures:
            with self.subTest(route=route):
                self.assertIs(valideer(route, mime, data)['ok'], True)
                self.assertIs(valideer(route, mime, b'')['ok'], False)
                self.assertIsNone(valideer(route, mime, b'', 'HEAD')['ok'])
        for route, mime, data in fixtures[1:]:
            self.assertIs(valideer(route, 'text/html', home)['ok'], False)
            self.assertIs(valideer(route, mime, home)['ok'], False)
        for route, mime, data in [('/robots.txt', 'text/plain', b'geen robots'),
                                 ('/sitemap.xml', 'text/xml', b'<html/>'),
                                 ('/sitemap.xml', 'text/xml', b'<urlset>'),
                                 ('/sitemap.xml', 'text/xml', b'<urlset/>'),
                                 ('/versie.json', 'application/json', b'{}'),
                                 ('/versie.json', 'application/json', b'[]'),
                                 ('/versie.json', 'application/json', json.dumps({'commit': 10**39, 'sha256': {'index.html': 'a' * 64}}).encode()),
                                 ('/versie.json', 'application/json', b'{'),
                                 ('/', 'text/html', b'<html><title>Challenge</title></html>')]:
            self.assertIs(valideer(route, mime, data)['ok'], False)
        self.assertIs(valideer('/versie.json', 'application/json', versie, commit='b' * 40)['ok'], False)
        with tempfile.TemporaryDirectory() as tmp:
            local = Path(tmp)
            (local / 'index.html').write_bytes(home)
            self.assertIs(valideer('/versie.json', 'application/json', versie, local=local, commit='a' * 40)['ok'], True)
            (local / 'asset.js').write_bytes(b'nieuw')
            self.assertIs(valideer('/versie.json', 'application/json', versie, local=local)['ok'], False)
            self.assertIs(valideer('/', 'text/html', home + b'anders', local=local)['ok'], False)

    def test_foutmelding_toont_wat_de_server_stuurde(self):
        from http_inhoud import valideer
        parkeer = b'<!doctype html><html><head><title>Website tijdelijk niet beschikbaar</title></head><body>\n\n  Onderhoud bij de host\x07</body></html>'
        reden = valideer('/', 'text/html', parkeer)['reden']
        self.assertIn('mist Oefenlab, homepage.js, onderdelen.js', reden)
        self.assertIn("titel 'Website tijdelijk niet beschikbaar'", reden)
        self.assertIn('Onderhoud bij de host', reden)
        self.assertNotIn('\n', reden)
        self.assertNotIn('\x07', reden)
        self.assertLess(len(reden), 400)
        zonder_titel = valideer('/', 'text/html', b'<html><body>Fout 503</body></html>')['reden']
        self.assertIn("begin '<html><body>Fout 503</body></html>'", zonder_titel)

    def test_bodylimiet_alleen_voor_manifest_ruimer(self):
        from http_inhoud import MAX_BYTES, MAX_MANIFEST_BYTES, max_bytes, valideer
        for pad in ('/', '/robots.txt', '/sitemap.xml', '/lab/versie.json'):
            self.assertEqual(max_bytes(pad), MAX_BYTES)
        self.assertEqual(max_bytes('/versie.json'), MAX_MANIFEST_BYTES)
        self.assertEqual(max_bytes('https://jtreinders.nl/versie.json'), MAX_MANIFEST_BYTES)
        self.assertGreater(MAX_MANIFEST_BYTES, MAX_BYTES)
        versie = json.dumps({'commit': 'a' * 40, 'sha256': {'index.html': 'b' * 64}}).encode()
        data = versie + b' ' * MAX_BYTES
        self.assertTrue(valideer('/versie.json', 'application/json', data)['ok'])
        self.assertFalse(valideer('/versie.json', 'application/json', versie + b' ' * MAX_MANIFEST_BYTES)['ok'])
        self.assertFalse(valideer('/lab.html', 'text/html', b' ' * MAX_BYTES + b'<html><title>Lab</title></html>')['ok'])
        for pad, limiet in (('/versie.json', MAX_MANIFEST_BYTES), ('/robots.txt', MAX_BYTES)):
            with patch.object(d.subprocess, 'run', return_value=type('Result', (), {
                    'stdout': '{}', 'stderr': '', 'returncode': 0})()) as run:
                d.request('https://jtreinders.nl' + pad, 'test', 'GET', 4)
                args = run.call_args.args[0]
                self.assertEqual(args[args.index('--max-filesize') + 1], str(limiet))

    def test_http_200_html_is_inhoudfout_en_head_geen_bodybewijs(self):
        server = ThreadingHTTPServer(('127.0.0.1', 0), Handler)
        threading.Thread(target=server.serve_forever, daemon=True).start()
        real_run = d.subprocess.run
        def local_run(cmd, **kwargs):
            return real_run([v.replace('=https', '=http') for v in cmd], **kwargs)
        try:
            with patch.object(d.subprocess, 'run', side_effect=local_run):
                get = d.request(f'http://127.0.0.1:{server.server_port}/robots.txt', 'test', 'GET', 4)
                head = d.request(f'http://127.0.0.1:{server.server_port}/robots.txt', 'test', 'HEAD', 4)
            self.assertEqual(get['status'], 200)
            self.assertEqual(get['outcome'], 'inhoudfout')
            body = b'<html><title>Challenge</title><body>Enable JavaScript</body></html>'
            self.assertEqual(get['body_prefix'], body.decode())
            self.assertEqual(get['body_title'], 'Challenge')
            self.assertEqual(get['body_sha256'], hashlib.sha256(body).hexdigest())
            self.assertIsNone(head['body_sha256'])
            self.assertIs(head['inhoud']['ok'], False)  # Verkeerd type is ook bij HEAD bewijs van een fout.
        finally:
            server.shutdown()
            server.server_close()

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
