"""Bestaande volledige model-, historie- en browseringangen; eerdere pogingen bewaren."""
from pathlib import Path
import subprocess,time,json,os
from concurrent.futures import ThreadPoolExecutor
root=Path(__file__).resolve().parents[3];out=root/'bronnen/rekenlab/bouwronde4g/resultaten'
out.mkdir(parents=True,exist_ok=True)
env=os.environ.copy();env.update(PYTHON='python3',REKENLAB_BROWSER='/workspace/.oefenlab-browsers/chromium-1134/chrome-linux/chrome',REKENHUIS_BROWSER='/workspace/.oefenlab-browsers/chromium-1134/chrome-linux/chrome',PLAYWRIGHT_BROWSERS_PATH='/workspace/.oefenlab-browsers',PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS='1')
def run(item):
 name,cmd=item
 for suffix in ['.txt','.json']:
  target=out/(name+suffix)
  if target.exists():
   index=1
   while (out/(name+f'-poging{index}'+suffix)).exists():index+=1
   target.rename(out/(name+f'-poging{index}'+suffix))
 task_env=env.copy()
 if cmd[-1].endswith('browser-language.cjs'):
  task_env.update(REKENLAB_BROWSER='/usr/bin/chromium',REKENHUIS_BROWSER='/usr/bin/chromium')
 start=time.monotonic()
 with (out/(name+'.txt')).open('w') as f:code=subprocess.run(cmd,cwd=root,env=task_env,stdout=f,stderr=subprocess.STDOUT).returncode
 result={'exit':code,'seconds':time.monotonic()-start};(out/(name+'.json')).write_text(json.dumps(result)+'\n');print(name,result,flush=True);return code
models=[('modellen',['node','--test','--test-isolation=none','bronnen/rekenlab/tests/model.test.mjs','bronnen/rekenhuis/tests/model.test.mjs']),('bronnen',['node','--test','--test-isolation=none']+[f'bronnen/rekenlab/bouwronde4{x}/tests/generatoren.test.mjs' for x in 'abcde']+['bronnen/rekenlab/bouwronde4e/tests/didactiek-herstel.test.mjs','bronnen/rekenlab/bouwronde4f/acceptatie.test.mjs']),('historie',['node','bronnen/rekenlab/bouwronde4d-integratie/controleer-historie.mjs']),('historie-270',['node','bronnen/rekenlab/bouwronde4e/controleer-270.mjs']),('historie-280',['node','bronnen/rekenlab/bouwronde4f/controleer-280.mjs']),('herkomst-280',['node','bronnen/rekenlab/bouwronde4f/baseline-280.mjs'])]
codes=[]
for item in models:codes.append(run(item))
paths=['bronnen/rekenlab/bouwronde4e-integratie/browser-meten.cjs','bronnen/rekenlab/bouwronde4e-integratie/browser-opslag-toetsenbord.cjs','bronnen/rekenlab/bouwronde4e-integratie/browser-eenheden-notatie.cjs','bronnen/rekenlab/bouwronde4e/browser-historie.cjs','bronnen/rekenlab/tests/browser.cjs','bronnen/rekenlab/tests/browser-language.cjs','bronnen/rekenlab/tests/browser-decimals.cjs']+['bronnen/rekenhuis/tests/'+n+'.cjs' for n in ['browser','browser-phase5a','browser-phase5b','browser-phase5c','browser-permanent-bonus','browser-phase5g']]
language='bronnen/rekenlab/tests/browser-language.cjs'
with ThreadPoolExecutor(max_workers=2) as pool:codes+=list(pool.map(run,[(p.replace('/','-').removesuffix('.cjs'),['node',p]) for p in paths if p!=language]))
codes.append(run((language.replace('/','-').removesuffix('.cjs'),['node',language])))
codes.append(run(('mobiel',['node','bronnen/rekenlab/tests/browser-mobile.cjs'])))
for name in ['mobiel','bronnen-rekenlab-tests-browser','bronnen-rekenlab-tests-browser-language']:
 if json.loads((out/(name+'.json')).read_text())['seconds']>600:codes.append(1)
raise SystemExit(any(codes))
