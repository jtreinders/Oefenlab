"""Voer de bestaande gewone browserregressie uit zonder archiefbeelden te overschrijven."""
from pathlib import Path
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
import functools,threading
ROOT=Path(__file__).resolve().parents[4]
class Handler(SimpleHTTPRequestHandler):
 def do_GET(self):
  if self.path=='/favicon.ico':self.send_response(204);self.end_headers();return
  return super().do_GET()
 def log_message(self,*args):pass
server=ThreadingHTTPServer(('127.0.0.1',8772),functools.partial(Handler,directory=str(ROOT/'site')))
threading.Thread(target=server.serve_forever,daemon=True).start()
try:
 p=ROOT/'bronnen/weerlab/tests/browser.py'
 bron=p.read_text().replace("'overdracht/weerlab/fase2'","'overdracht/weerlab/fase-a3-1/implementatie/browser/regressie'")
 exec(compile(bron,str(p),'exec'),{'__file__':str(p),'__name__':'__main__'})
finally:server.shutdown();server.server_close()
