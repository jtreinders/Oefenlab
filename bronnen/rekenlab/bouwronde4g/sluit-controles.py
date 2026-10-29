"""Alleen volledig afgeronde groene controles mogen een groene eindstatus geven."""
from pathlib import Path
import json,hashlib
out=Path(__file__).resolve().parent/'resultaten'
models=['modellen','bronnen','historie','historie-270','historie-280','herkomst-280']
paths=['bronnen/rekenlab/bouwronde4e-integratie/browser-meten.cjs','bronnen/rekenlab/bouwronde4e-integratie/browser-opslag-toetsenbord.cjs','bronnen/rekenlab/bouwronde4e-integratie/browser-eenheden-notatie.cjs','bronnen/rekenlab/bouwronde4e/browser-historie.cjs','bronnen/rekenlab/tests/browser.cjs','bronnen/rekenlab/tests/browser-language.cjs','bronnen/rekenlab/tests/browser-decimals.cjs']+['bronnen/rekenhuis/tests/'+n+'.cjs' for n in ['browser','browser-phase5a','browser-phase5b','browser-phase5c','browser-permanent-bonus','browser-phase5g']]
names=models+[p.replace('/','-').removesuffix('.cjs') for p in paths]+['mobiel','browser-bron','generatoren','voorbeelden','bronbouw','browserbouw','repository']
checks=[]
for name in names:
 result=json.loads((out/(name+'.json')).read_text());assert result['exit']==0,(name,result)
 data=(out/(name+'.txt')).read_bytes();assert data,name
 checks.append({'name':name,**result,'sha256':hashlib.sha256(data).hexdigest()})
for name in ['mobiel','bronnen-rekenlab-tests-browser','bronnen-rekenlab-tests-browser-language']:
 assert json.loads((out/(name+'.json')).read_text())['seconds']<=600,name+' boven bestaande workflowgrens van 600 seconden'
for name,count in [('modellen',398),('bronnen',413),('generatoren',6)]:
 log=(out/(name+'.txt')).read_text();assert f'ℹ tests {count}\n' in log and 'ℹ fail 0\n' in log and 'ℹ skipped 0\n' in log,name
assert json.loads((out/'behoud.json').read_text())['allExistingTrackedFilesUnchanged']
statline=next(x for x in (out/'generatoren.txt').read_text().splitlines() if x.startswith('4G SEEDMATRIX '));stats=json.loads(statline.removeprefix('4G SEEDMATRIX '))
root=Path(__file__).resolve().parents[3]
current={str(p.relative_to(root)):hashlib.sha256(p.read_bytes()).hexdigest() for p in (root/'bronnen/rekenlab/bouwronde4g').rglob('*') if p.suffix in ('.mjs','.cjs','.html')}
assert current==json.loads((out/'bronhashes.json').read_text()),'Bron wijkt af van modelcontrole'
assert current==json.loads((out/'browser-bron-bronhashes.json').read_text()),'Bron wijkt af van browsercontrole'
manifest={'baseline':'8d059caeac7c1fd80e28b7d78efc2c528bfc412c','active':60,'productionVersion':'2.8.0','newSkillsActivated':False,'allRequiredTechnicalChecksPassed':True,'independentDidacticReviewCompleted':False,'seedMatrix':stats,'historicalModels':2167500,'resumedSessions':291,'checks':checks}
(out/'eindstatus.json').write_text(json.dumps(manifest,indent=2)+'\n')
print(len(checks),'volledige technische ingangen groen; onafhankelijke didactische review blijft een afzonderlijke poort')
