from pathlib import Path
import json,hashlib,re,csv,datetime
from PIL import Image
P=Path(__file__).resolve().parents[1]
sources=[]
for folder in ['references','renders','iterations','prompts']:
 for p in sorted((P/folder).rglob('*')):
  if not p.is_file():continue
  row={'path':str(p.relative_to(P)),'bytes':p.stat().st_size,'sha256':hashlib.sha256(p.read_bytes()).hexdigest()}
  if p.suffix=='.png':
   im=Image.open(p);row.update(size=list(im.size),mode=im.mode)
  sources.append(row)
(P/'measurements/sources.json').write_text(json.dumps({'catalogCommit':'9bc10407d3e98f04e6cab889645e3002caf4bec4','checkedMain':'68ea0e0c2450a38287a382d91d00943531fc9df9','sources':sources,'unavailableOriginals':'Two user arcade attachments visible and used via conversation; no local originals or hashes available.'},indent=2))
generation=json.loads((P/'measurements/generation-runs.json').read_text())
attempts=[]
for f in [P/'iterations/camera-35deg/scene.json',P/'iterations/knob-clearance/scene.json',P/'measurements/scene.json']:
 x=json.loads(f.read_text());attempts.append({'measurement':str(f.relative_to(P)),'totalSeconds':x['totalSeconds'],'viewSeconds':[v['renderSeconds'] for v in x['views']]})
time={'imageGenerationSeconds':sum(x['seconds'] for x in generation['runs']),'imageGenerationCalls':len(generation['runs']),'completedObjectAttempts':attempts,'finalShadows':json.loads((P/'measurements/shadow-runs.json').read_text()),'abortedShadowAttempt':{'samples':96,'completedViews':0,'seconds':None,'note':'Stopped after sampling began because projected per-view time exceeded 6 min; elapsed active waiting not separately clocked. No completed image claimed.'},'activeLaborSeconds':None,'approvedFourViewObjects':0,'costPerApprovedObject':None,'recordedAtUTC':datetime.datetime.now(datetime.timezone.utc).isoformat()}
(P/'measurements/time.json').write_text(json.dumps(time,indent=2))
with (P/'measurements/scores.csv').open('w') as f:
 w=csv.writer(f,lineterminator="\n");w.writerow(['variant','silhouette','material','light','detail','mobile','geometry','footprint','anchor','alpha','decision'])
 w.writerow(['AI main reference',4,4,4,4,'4 provisional estimated scale','unproven','unproven','unproven','colored fringe observed','reference only'])
 w.writerow(['3D desk',3,3,3,3,3,5,'pass','pass','object border pass; shadow border fail','NO-GO'])
 w.writerow(['conditioned AI route B','','','','','','unavailable','','','','BLOCKED'])
print('Evidence source hashes, actual timings and scores saved')
