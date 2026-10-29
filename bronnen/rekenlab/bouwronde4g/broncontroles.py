"""Snelle bron-, bouw- en repositorycontroles met echte exits en logs."""
from pathlib import Path
import subprocess,time,json,hashlib
root=Path(__file__).resolve().parents[3];out=root/'bronnen/rekenlab/bouwronde4g/resultaten';out.mkdir(exist_ok=True)
def source_hashes():
 return {str(p.relative_to(root)):hashlib.sha256(p.read_bytes()).hexdigest() for p in (root/'bronnen/rekenlab/bouwronde4g').rglob('*') if p.suffix in ('.mjs','.cjs','.html')}
before=source_hashes()
checks={'generatoren':['node','--test','--test-isolation=none','bronnen/rekenlab/bouwronde4g/tests/generatoren.test.mjs'],'voorbeelden':['node','bronnen/rekenlab/bouwronde4g/voorbeelden.mjs','--check'],'bronbouw':['python3','bronnen/rekenlab/bouwronde1a/bouw.py','--check'],'browserbouw':['python3','bronnen/rekenlab/bouw-browser.py','--check'],'repository':['python3','tools/controleer.py']}
codes=[]
for name,cmd in checks.items():
 start=time.monotonic()
 with (out/(name+'.txt')).open('w') as log:code=subprocess.run(cmd,cwd=root,stdout=log,stderr=subprocess.STDOUT).returncode
 (out/(name+'.json')).write_text(json.dumps({'exit':code,'seconds':time.monotonic()-start})+'\n');codes.append(code);print(name,code,flush=True)
assert before==source_hashes(),'Bron gewijzigd tijdens controles'
(out/'bronhashes.json').write_text(json.dumps(before,indent=2)+'\n')
raise SystemExit(any(codes))
