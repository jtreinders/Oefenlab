"""Bestaande browserproeven ongewijzigd uitvoeren met uitsluitend A4a-uitvoerpaden.
Gebruik: python3 bronnen/weerlab/tests/regressie-a4a.py [normaal|proef|a3|a31]
"""
from pathlib import Path
import sys,functools,threading
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
ROOT=Path(__file__).resolve().parents[3]
keuze=sys.argv[1];bestanden={'normaal':'browser.py','proef':'proef-browser.py','a3':'waterkringloop-browser.py','a31':'landschap-browser.py'}
p=ROOT/'bronnen/weerlab/tests'/bestanden[keuze]
bron=p.read_text().replace('overdracht/weerlab/fase-a3-1/implementatie/browser',f'overdracht/weerlab/fase-a4a/regressie/{keuze}').replace('overdracht/weerlab/fase2',f'overdracht/weerlab/fase-a4a/regressie/{keuze}')
server=None
if keuze=='normaal':
 class Handler(SimpleHTTPRequestHandler):
  def do_GET(self):
   if self.path=='/favicon.ico':self.send_response(204);self.end_headers();return
   super().do_GET()
  def log_message(self,*args):pass
 server=ThreadingHTTPServer(('127.0.0.1',8772),functools.partial(Handler,directory=str(ROOT/'site')))
 threading.Thread(target=server.serve_forever,daemon=True).start()
try:exec(compile(bron,str(p),'exec'),{'__file__':str(p),'__name__':'__main__'})
finally:
 if server:server.shutdown();server.server_close()
