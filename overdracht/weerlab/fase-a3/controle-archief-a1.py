"""Historische browserproeven ongewijzigd uitvoeren met favicon-testfixture en A3-uitvoer."""
from pathlib import Path
p=Path(__file__).resolve().parents[3]/'overdracht/weerlab/fase-a1/test-browser.py'
s=p.read_text().replace("OUT=Path(__file__).resolve().parent/'screenshots-a1.3'", "OUT=ROOT/'overdracht/weerlab/fase-a3/archief-a1'")
s=s.replace("(Path(__file__).resolve().parent/'testresultaten-a1.3/browser-resultaten.json')", "(ROOT/'overdracht/weerlab/fase-a3/archief-a1-resultaten.json')")
s=s.replace("server=subprocess.Popen([sys.executable,'-m','http.server','8773','--bind','127.0.0.1','--directory',str(ROOT)],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)", '''from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import functools, threading
class Handler(SimpleHTTPRequestHandler):
 def do_GET(self):
  if self.path == '/favicon.ico': self.send_response(204); self.end_headers(); return
  return super().do_GET()
 def log_message(self,*args): pass
server=ThreadingHTTPServer(('127.0.0.1',8773),functools.partial(Handler,directory=str(ROOT)))
threading.Thread(target=server.serve_forever,daemon=True).start()''').replace('server.terminate();server.wait()', 'server.shutdown();server.server_close()')
exec(compile(s,str(p),'exec'),{'__file__':str(p),'__name__':'__main__'})
