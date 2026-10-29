from pathlib import Path
import subprocess
out=Path('bronnen/rekenlab/bouwronde4f/resultaten')
checks={
'modellen-volledig':['node','--test','--test-isolation=none','bronnen/rekenlab/tests/model.test.mjs','bronnen/rekenhuis/tests/model.test.mjs'],
'bronnen-4a-4d':['node','--test','--test-isolation=none']+[f'bronnen/rekenlab/bouwronde4{x}/tests/generatoren.test.mjs' for x in 'abcd'],
'historie-oud':['node','bronnen/rekenlab/bouwronde4d-integratie/controleer-historie.mjs'],
'historie-270':['node','bronnen/rekenlab/bouwronde4e/controleer-270.mjs'],
'bronbouw':['python3','bronnen/rekenlab/bouwronde1a/bouw.py','--check'],
'browserbouw':['python3','bronnen/rekenlab/bouw-browser.py','--check'],
'repository':['python3','tools/controleer.py']}
codes=[]
for name,cmd in checks.items():
 with (out/(name+'.txt')).open('w') as f:code=subprocess.run(cmd,stdout=f,stderr=subprocess.STDOUT).returncode
 codes.append(code)
 (out/(name+'.exit')).write_text(str(code)+'\n');print(name,code,flush=True)

raise SystemExit(any(codes))
