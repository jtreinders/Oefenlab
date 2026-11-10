"""Controleer diagnoses en echte curl-GET/redirect/foutstatus op lokale fixture."""
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import runpy
import threading

m = runpy.run_path(str(Path(__file__).resolve().parents[2]/'tools/test-crawler-bereikbaarheid.py'))
for code, expected in [(6,'DNS'),(7,'VERBINDING'),(28,'TIMEOUT'),(35,'TLS_HANDSHAKE'),(60,'TLS_CERTIFICAAT'),(47,'REDIRECTLUS')]:
    assert m['diagnose'](code,0,'') == expected
assert m['diagnose'](0,429,'') == 'TOEGANG_OF_LIMIET_GEEN_BEWIJS_BOTBLOKKADE'

class Handler(BaseHTTPRequestHandler):
    def do_GET(self):
        if self.path == '/redirect':
            self.send_response(301); self.send_header('Location','/ok'); self.end_headers(); return
        status = 200 if self.path == '/ok' else 403
        self.send_response(status); self.send_header('Content-Type','text/html'); self.end_headers()
        self.wfile.write(b'<meta name="bingbot" content="noindex"><a href="next.html">Verder</a>')
    def log_message(self,*args):
        pass

server = ThreadingHTTPServer(('127.0.0.1',0),Handler)
thread = threading.Thread(target=server.serve_forever,daemon=True); thread.start()
try:
    base = f'http://127.0.0.1:{server.server_port}'
    r,_ = m['get'](base+'/redirect',direct=True)
    assert r['status']==200 and r['redirects']==1 and r['html']['robots']['bingbot']=='noindex',r
    r,_ = m['get'](base+'/missing',direct=True)
    assert r['status']==403 and r['body_excerpt'] and r['curl_code']==0,r
finally:
    server.shutdown(); server.server_close()
print('PASS foutdiagnoses, GET, redirectketen, botmetadata en HTTP-foutbewijs')
