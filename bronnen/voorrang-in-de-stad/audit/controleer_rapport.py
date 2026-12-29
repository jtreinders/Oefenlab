#!/usr/bin/env python3
"""Independent offline checks of routeaudit report and source/frame integrity."""
import argparse,csv,hashlib,json,math
from pathlib import Path
def read(p):return json.loads(Path(p).read_text())
def sha(p):return hashlib.sha256(Path(p).read_bytes()).hexdigest()
def validate(folder,require_pass=False):
    folder=Path(folder);d=read(folder/'audit.json');samples=read(folder/'trajectory.json')
    if require_pass and d['status']!='PASS':raise ValueError('Geen volledig geslaagde auditrit')
    if d['status']!='PASS':
        if d['actual_distance_m']<0:raise ValueError('Negatieve afgelegde afstand')
        return {'status':d['status'],'actual_distance_m':d['actual_distance_m'],'frames':len(d['frames'])}
    r=d['route'];a=d['initial'];b=d['last'];q=r['q'];s=d['segments'];frames=d['frames']
    assert len(q)==len(s)==len(a['intervals']) and 5<=len(q)<=10 and len(set(v>>1 for v in q))==len(q)
    assert a['s']==2 and b['reached'] and not b['incident'] and not b['safety_stop']
    assert abs(b['s']-a['s']-d['actual_distance_m'])<.001 and abs(b['t']-d['simulated_seconds'])<1e-8
    assert b['step_count']==b['brake_frames']+b['gas_frames'] and abs(b['step_count']/60-b['t'])<1e-5
    assert not d['fatal'] and not d['js_errors'] and not d['missing_requests']
    assert all(v['name'].endswith('/kaart-manifest.json') and v['name'].split('/')[0] != r['city'] for v in d.get('omitted_unrelated_catalog_markers',[]))
    for i,rec in enumerate(s):
        assert rec['road_id']==q[i]>>1 and rec['direction']==q[i]&1
        length=max(0,min(b['s'],rec['b'])-max(a['s'],rec['a']))
        assert abs(length-rec['actual_distance_m'])<.001 and rec['actual_distance_m']>1
        assert abs(length/max(.001,rec['b']-rec['a'])-rec['covered_fraction'])<.0001
    assert len(frames)>=len(q) and set(f['road_index'] for f in frames)==set(range(len(q)))
    assert len(set(f['sha256'] for f in frames))>=len(q), 'Niet genoeg unieke WebGL-beelden'
    for f in frames:
        p=(folder/f['file']).resolve();assert p.is_relative_to(folder.resolve()) and p.is_file() and sha(p)==f['sha256']
        assert 0<=f['camera_bearing_deg']<360 and f['camera'] in (0,1,2)
        cx,cy,cz=f['camera_position'];vx,vy,vz=f['position']
        assert math.hypot(cx-vx,cz+vy)<30 and abs(cy-vz)<55, 'Camera volgt voertuig niet'
        assert abs(f['rd_x']-f['position'][0]-d['origin_rd'][0])<1e-8 and abs(f['rd_y']-f['position'][1]-d['origin_rd'][1])<1e-8
    assert len(samples)>10
    for old,new in zip(samples,samples[1:]):
        dt=new['sim_t_s']-old['sim_t_s'];ds=new['s_m']-old['s_m']
        assert dt>=0 and ds>=0
        # Road-pilot velocities are lower than this conservative physical bound.
        assert ds<=max(1,dt*40)
        assert math.hypot(new['x']-old['x'],new['y']-old['y'])<=ds+1.5
    with (folder/'gebouwreferenties.csv').open() as f:refs=list(csv.DictReader(f))
    assert 3<=len(refs)<=5 and all(x['status']=='te-vergelijken' and not x['bag_id'] for x in refs)
    return {'status':'PASS','actual_distance_m':d['actual_distance_m'],'simulated_seconds':d['simulated_seconds'],'roads':len(q),'frames':len(frames),'samples':len(samples),'building_reference_slots':len(refs)}
def compare(a,b):
    x=read(Path(a)/'audit.json');y=read(Path(b)/'audit.json')
    assert x['status']==y['status']=='PASS'
    assert x['snapshot_app_sha256']==y['snapshot_app_sha256']
    assert {v['name']:v['sha256'] for v in x['requests'] if v['name'].endswith('net.bin')}=={v['name']:v['sha256'] for v in y['requests'] if v['name'].endswith('net.bin')}
    assert x['route']['q']==y['route']['q'] and x['route']['seed']==y['route']['seed']
    assert x['actual_distance_m']==y['actual_distance_m'] and x['simulated_seconds']==y['simulated_seconds']
    assert x['segments']==y['segments'] and x['events']==y['events']
    return {'exact_replay':True,'road_ids':x['route']['q'],'distance_m':x['actual_distance_m'],'simulated_seconds':x['simulated_seconds']}
def main():
    p=argparse.ArgumentParser(description=__doc__);p.add_argument('folder');p.add_argument('--compare');p.add_argument('--require-pass',action='store_true');x=p.parse_args()
    print(json.dumps(validate(x.folder,x.require_pass),ensure_ascii=False))
    if x.compare: print(json.dumps(compare(x.folder,x.compare),ensure_ascii=False))
if __name__=='__main__':main()

