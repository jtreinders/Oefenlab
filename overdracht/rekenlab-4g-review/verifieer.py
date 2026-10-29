"""Verify evidence and run the required short checks; write only inside review."""
from pathlib import Path
import argparse, hashlib, json, re, struct, subprocess, time

p=argparse.ArgumentParser();p.add_argument('--source',required=True,type=Path);a=p.parse_args()
here=Path(__file__).resolve().parent;root=here.parents[1];source=a.source.resolve();out=here/'resultaten'
expected_source='bb4d337dff022eb181699b3cd4a308ee56e1ed3b'
baseline='8d059caeac7c1fd80e28b7d78efc2c528bfc412c'
def git(repo,*args):return subprocess.check_output(['git',*args],cwd=repo,text=True).strip()
assert git(source,'rev-parse','HEAD')==expected_source
assert not git(source,'status','--porcelain'),'Source checkout has modifications'
assert git(root,'merge-base','HEAD','origin/main')==baseline
audit=json.loads((out/'alle-pr-bestanden.json').read_text())
assert len(audit)==105
for row in audit:assert hashlib.sha256((source/row['path']).read_bytes()).hexdigest()==row['sha256'],row['path']
for manifest in ['bronhashes.json','browser-bron-bronhashes.json']:
 for name,digest in json.loads((source/'bronnen/rekenlab/bouwronde4g/resultaten'/manifest).read_text()).items():
  assert hashlib.sha256((source/name).read_bytes()).hexdigest()==digest,name

captures=json.loads((out/'beelden.json').read_text())['captures'];assert len(captures)==82
cells=set()
for x in captures:
 raw=(here/x['file']).read_bytes();assert hashlib.sha256(raw).hexdigest()==x['sha256']
 assert raw[:8]==b'\x89PNG\r\n\x1a\n'
 width,height=struct.unpack('>II',raw[16:24]);assert width==x['viewport']['width'];assert height>=900
 assert x['metrics']['scrollWidth']<=width
 if x['state']=='vraag':
  q=x['parameters'];cells.add((q['skillId'],q['tier'],q['variant'],width))
assert len(cells)==40
for skill in ['rk.m.001','rk.m.010']:
 for tier in range(1,6):
  for width in [390,1280]:assert sum(c[:2]==(skill,tier) and c[3]==width for c in cells)==2

checks=[]
jobs=[
 ('bronmatrix',['node','--test','--test-isolation=none','bronnen/rekenlab/bouwronde4g/tests/generatoren.test.mjs'],source),
 ('voorbeelden',['node','bronnen/rekenlab/bouwronde4g/voorbeelden.mjs','--check'],source),
 ('proeven',['node',str(here/'proeven.mjs'),str(source)],root),
 ('g2-proef',['node',str(here/'g2-proef.mjs'),str(source)],root),
 ('repository',['python3','tools/controleer.py'],root),
 ('bronbouw',['python3','bronnen/rekenlab/bouwronde1a/bouw.py','--check'],root),
 ('browserbouw',['python3','bronnen/rekenlab/bouw-browser.py','--check'],root),
 ('indexering',['python3',str(here/'indexeer.py'),'--source',str(source)],root),
]
for name,cmd,cwd in jobs:
 start=time.monotonic();r=subprocess.run(cmd,cwd=cwd,stdout=subprocess.PIPE,stderr=subprocess.STDOUT,text=True)
 (out/(name+'.txt')).write_text(r.stdout)
 checks.append({'name':name,'command':cmd,'exit':r.returncode,'seconds':round(time.monotonic()-start,3),'sha256':hashlib.sha256(r.stdout.encode()).hexdigest()})
 assert r.returncode==0,(name,r.stdout[-2000:]);print(name,'exit',r.returncode,flush=True)

cases=json.loads((out/'tegenvoorbeelden.json').read_text());assert len(cases)==40
for id in ['rk.m.001','rk.m.010']:assert sum(c['parameters']['skillId']==id for c in cases)==20
attacks=json.loads((out/'opties-zonder-opgave.json').read_text());assert len(attacks)==6
assert sum(c['trials'] for c in attacks)==18000
assert all(c['trials']==c['correct']==3000 for c in attacks)
assert len(re.findall(r'^\| \d+ \|',(here/'docentvoorbeelden-review.md').read_text(),re.M))==120
for md in here.glob('*.md'):
 for dest in re.findall(r'\]\(([^)]+)\)',md.read_text()):
  if '://' in dest or dest.startswith('#'):continue
  target=dest.split('#',1)[0]
  assert (md.parent/target).exists(),(md.name,dest)
assert not git(source,'status','--porcelain'),'Source changed during checks'
changed=git(root,'diff',baseline,'--name-only').splitlines()
assert all(x.startswith('overdracht/rekenlab-4g-review/') for x in changed),changed
untracked=git(root,'ls-files','--others','--exclude-standard').splitlines()
assert all(x.startswith('overdracht/rekenlab-4g-review/') for x in untracked),untracked
r=subprocess.run(['git','diff','--check'],cwd=root,capture_output=True,text=True);assert r.returncode==0,r.stdout
result={'sourceCommit':expected_source,'mainBaseline':baseline,'changedSourceFiles':105,'sourceCleanBeforeAndAfter':True,'allCandidateFileHashesMatch':True,'screenshots':82,'initialQuestionCells':40,'criticalCases':40,'casesPerSkill':20,'optionsOnlyStrategies':6,'optionsOnlyCorrect':18000,'examples':120,'localLinksValid':True,'scopeOnlyReviewFolder':True,'checks':checks,'note':'Geen productie-integratie, volledige historische regressieherhaling of groene CI geclaimd.'}
(out/'verificatie.json').write_text(json.dumps(result,ensure_ascii=False,indent=2)+'\n')
print('Reviewbewijs compleet; uitsluitend eigen overdrachtsmap gewijzigd.')
