"""Start de lokale testserver en ruim hem na de browserregressie op."""
from pathlib import Path
import runpy,subprocess,sys,time
root=Path(__file__).resolve().parents[3]
server=subprocess.Popen([sys.executable,'-m','http.server','8770','--bind','127.0.0.1','--directory',str(root/'site')],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
try:
 time.sleep(.3)
 runpy.run_path(str(Path(__file__).with_name('browser.py')),run_name='__main__')
finally:
 server.terminate();server.wait()
