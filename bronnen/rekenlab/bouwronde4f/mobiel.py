"""Volledige mobiele ingang afzonderlijk meten, zonder bestaande logs te overschrijven."""
from pathlib import Path
import os,subprocess,time,json
root=Path(__file__).resolve().parents[3]
out=root/'bronnen/rekenlab/bouwronde4f/resultaten';stem='rekenlab-tests-browser-mobile'
assert not (out/(stem+'.txt')).exists(), 'Bewaar de vorige poging eerst onder een eigen naam'
env=os.environ.copy();env.update(PYTHON='python3',REKENLAB_BROWSER=env.get('REKENLAB_BROWSER','/usr/bin/chromium'),REKENHUIS_BROWSER=env.get('REKENHUIS_BROWSER','/usr/bin/chromium'),PLAYWRIGHT_BROWSERS_PATH='/workspace/.oefenlab-browsers',PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS='1')
start=time.monotonic()
with (out/(stem+'.txt')).open('w') as f:
 code=subprocess.run(['node','bronnen/rekenlab/tests/browser-mobile.cjs'],cwd=root,env=env,stdout=f,stderr=subprocess.STDOUT).returncode
seconds=time.monotonic()-start
result={'seconds':seconds,'exit':code,'withinWorkflowLimit':seconds<=600,'chromiumExecutable':env['REKENLAB_BROWSER'],'rekenhuisBrowser':env['REKENHUIS_BROWSER']}
(out/(stem+'.exit')).write_text(str(code)+'\n')
(out/(stem+'.tijd.json')).write_text(json.dumps(result)+'\n');print(json.dumps(result))
raise SystemExit(code or seconds>600)
