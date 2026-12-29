"""Exact native route regression summaries (no per-frame identity requirement for improved scenery)."""
import argparse,json,hashlib,csv
from pathlib import Path
from PIL import Image,ImageChops
import numpy as np
p=argparse.ArgumentParser();p.add_argument('--root',type=Path,required=True);p.add_argument('--out',type=Path,required=True);p.add_argument('--with-postpatch-desktop',action='store_true');a=p.parse_args()
R=a.root;sha=lambda p:hashlib.sha256(p.read_bytes()).hexdigest()
pairs=[('G planned #2799, 390','g-before-390','g-active-390'),('G still-live old net, 1280','g-before-current-1280','g-current-1280'),('U 390','u-before-390','u-active-390'),('U 1280','u-before-1280','u-active-1280'),('A 390','a-before-390','a-active-390'),('A 1280','a-before-1280','a-active-1280')]
if a.with_postpatch_desktop:pairs.append(('G planned #2799, 1280','g-postpatch-before-1280','g-postpatch-active-1280'))
rows=[]
for label,b,c in pairs:
 x,y=R/b,R/c;B=json.loads((x/'audit.json').read_text());C=json.loads((y/'audit.json').read_text());assert B['status']==C['status']=='PASS'
 assert not B['js_errors'] and not C['js_errors'] and not B['missing_requests'] and not C['missing_requests']
 assert B['actual_distance_m']==C['actual_distance_m'] and B['simulated_seconds']==C['simulated_seconds']
 assert sha(x/'trajectory.csv')==sha(y/'trajectory.csv') and sha(x/'wegdelen.csv')==sha(y/'wegdelen.csv')
 f0={p.name:p for p in x.glob('*.jpg')};f1={p.name:p for p in y.glob('*.jpg')};assert f0.keys()==f1.keys()
 diffs={}
 for name in sorted(f0):
  P=np.asarray(Image.open(f0[name]).convert('RGB')).astype(np.int16);Q=np.asarray(Image.open(f1[name]).convert('RGB')).astype(np.int16)
  assert P.shape==Q.shape;diffs[name]=round(float(np.mean(np.max(np.abs(P-Q),axis=2)>12))*100,4)
 # Require actual rendering difference at least one route frame, not only
 # fetched overlay bytes. Near-constant terrain/light/traffic preserved.
 assert max(diffs.values())>0.1
 scene_req=[r for r in C['requests'] if 'scenery/' in r['name']]
 assert any('/releases/' in r['name'] for r in scene_req)
 target=C['route']['city'];key={'amsterdam':'amsterdam/kaart/2_3.bin','utrecht':'utrecht/kaart/1_2.bin'}.get(target)
 if key:assert not any(r['name']==key for r in C['requests'])
 rows.append({'test':label,'distance_m':C['actual_distance_m'],'simulation_s':C['simulated_seconds'],'trajectory_samples':len(list(csv.DictReader(open(y/'trajectory.csv')))),
 'trajectory_sha256':sha(y/'trajectory.csv'),'wegdelen_sha256':sha(y/'wegdelen.csv'),'same_route':True,'same_continuous_trajectory':True,
 'before_runtime_app_sha256':B['snapshot_app_sha256'],'after_runtime_app_sha256':C['snapshot_app_sha256'],
 'before_wall_s':B['wall_seconds'],'after_wall_s':C['wall_seconds'],'frames':len(diffs),'pixel_changed_above_12_percent':diffs,
 'scenery_requests':scene_req,'basis_net_sha256':next(r['sha256'] for r in C['requests'] if r['name']==C['route']['map_prefix']+'net.bin'),'basis_wegdek_sha256':next(r['sha256'] for r in C['requests'] if r['name']==C['route']['map_prefix']+'wegdek.bin'),'unexpected_js_or_missing':0})
a.out.write_text(json.dumps({'status':'PASS','pairs':len(rows),'total_actual_route_m_before_and_after':sum(r['distance_m']*2 for r in rows),'tests':rows,'limitations':'Offline intercepted actual game entry; software WebGL, not physical iPhone FPS. Fixture markers are dummy release IDs, actual candidate bytes and base hashes exact.'},indent=2))
print(json.dumps([(r['test'],r['distance_m'],r['frames'],round(max(r['pixel_changed_above_12_percent'].values()),2)) for r in rows]))
