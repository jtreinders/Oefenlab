"""Start een tijdelijke lokale server voor site/ en draai de browsercontrole van het onderdeel Weer en klimaat."""
from pathlib import Path
import runpy, subprocess, sys, time
root = Path(__file__).resolve().parents[3]
server = subprocess.Popen([sys.executable, '-m', 'http.server', '8772', '--bind', '127.0.0.1', '--directory', str(root / 'site')],
                          stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
try:
    time.sleep(.4)
    runpy.run_path(str(Path(__file__).with_name('browser.py')), run_name='__main__')
finally:
    server.terminate(); server.wait()
