"""Volledige bestaande ingangen; echte exits bewaren, geen groene deelregels tellen."""
from pathlib import Path
import subprocess, time, json, os
from concurrent.futures import ThreadPoolExecutor
root=Path(__file__).resolve().parents[3]
out=root/'bronnen/rekenlab/bouwronde4f/resultaten'
env=os.environ.copy();env.update(PYTHON='python3',REKENLAB_BROWSER=env.get('REKENLAB_BROWSER','/usr/bin/chromium'),REKENHUIS_BROWSER=env.get('REKENHUIS_BROWSER','/usr/bin/chromium'),PLAYWRIGHT_BROWSERS_PATH='/workspace/.oefenlab-browsers',PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS='1')
def run(path):
 name=path.replace('bronnen/','').replace('/','-').replace('.cjs','')
 start=time.monotonic()
 with (out/(name+'.txt')).open('w') as log:
  code=subprocess.run(['node',path],cwd=root,env=env,stdout=log,stderr=subprocess.STDOUT).returncode
 (out/(name+'.exit')).write_text(str(code)+'\n')
 elapsed=time.monotonic()-start
 withinLimit=not path.endswith('browser-mobile.cjs') or elapsed<=600
 (out/(name+'.tijd.json')).write_text(json.dumps({'seconds':elapsed,'exit':code,'withinWorkflowLimit':withinLimit})+'\n')
 print(name,code,flush=True)
 return code or not withinLimit
paths=['bronnen/rekenlab/bouwronde4e-integratie/browser-meten.cjs','bronnen/rekenlab/bouwronde4e-integratie/browser-opslag-toetsenbord.cjs','bronnen/rekenlab/bouwronde4e-integratie/browser-eenheden-notatie.cjs','bronnen/rekenlab/bouwronde4e/browser-historie.cjs','bronnen/rekenlab/tests/browser.cjs','bronnen/rekenlab/tests/browser-language.cjs','bronnen/rekenlab/tests/browser-decimals.cjs']+['bronnen/rekenhuis/tests/'+n+'.cjs' for n in ['browser','browser-phase5a','browser-phase5b','browser-phase5c','browser-permanent-bonus','browser-phase5g']]
with ThreadPoolExecutor(max_workers=2) as pool: codes=list(pool.map(run,paths))
# De bestaande mobiele ingang heeft een looptijdgrens: voer hem zonder andere zware suite uit.
codes.append(run('bronnen/rekenlab/tests/browser-mobile.cjs'))
raise SystemExit(any(codes))
