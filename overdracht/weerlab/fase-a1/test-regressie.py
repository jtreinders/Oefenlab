"""Bestaande browser.py ongewijzigd; testserver beantwoordt uitsluitend de browser-favicon met 204.
De standaard http.server geeft hiervoor 404. Productiebestanden blijven ongemoeid.
"""
from pathlib import Path
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import functools, threading, runpy, json
ROOT=Path(__file__).resolve().parents[3]
class Handler(SimpleHTTPRequestHandler):
    def do_GET(self):
        if self.path == '/favicon.ico':
            self.send_response(204); self.end_headers(); return
        return super().do_GET()
    def log_message(self,*args):
        if str(args[1])=='404': print('404:',self.path)
server=ThreadingHTTPServer(('127.0.0.1',8772),functools.partial(Handler,directory=str(ROOT/'site')))
threading.Thread(target=server.serve_forever,daemon=True).start()
try:
    runpy.run_path(str(ROOT/'bronnen/weerlab/tests/browser.py'),run_name='__main__')
    result=ROOT/'overdracht/weerlab/fase2/browser-resultaten.json'
    (Path(__file__).parent/'testresultaten-a1.2/regressie.json').write_text(result.read_text())
finally:
    server.shutdown(); server.server_close()
