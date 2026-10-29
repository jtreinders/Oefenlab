"""Historische browserproeven ongewijzigd uitvoeren met favicon-testfixture en A3-uitvoer."""
from pathlib import Path
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
import threading,functools
root=Path(__file__).resolve().parents[3]
class Handler(SimpleHTTPRequestHandler):
 def do_GET(self):
  if self.path == '/favicon.ico':self.send_response(204);self.end_headers();return
  return super().do_GET()
 def log_message(self,*args):pass
server=ThreadingHTTPServer(('127.0.0.1',8773),functools.partial(Handler,directory=str(root)))
threading.Thread(target=server.serve_forever,daemon=True).start()
try:
 for name in ('bouwstenen','stijlproeven'):
  p=root/'overdracht/weerlab'/name/'test-browser.py'
  out=root/'overdracht/weerlab/fase-a3'/('archief-'+name);out.mkdir(exist_ok=True)
  s=p.read_text().replace("out=root/'schermafbeeldingen'",'out=Path('+repr(str(out))+')')
  s=s.replace("root/'browser-resultaten.json'",'Path('+repr(str(out/'browser-resultaten.json'))+')')
  exec(compile(s,str(p),'exec'),{'__file__':str(p),'__name__':'__main__'})
finally:
 server.shutdown();server.server_close()
