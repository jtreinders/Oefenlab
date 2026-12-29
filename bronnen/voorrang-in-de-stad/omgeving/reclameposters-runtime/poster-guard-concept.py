#!/usr/bin/env python3
"""Read-only successor proposal, deliberately NOT connected to any writer.
Verify the exact frozen candidate and exact prior #2801 active marker. It emits
only a proof report; no release id, new marker, request, SFTP or publish API.
"""
import argparse,gzip,hashlib,io,json,math,re,struct
from pathlib import Path
HERE=Path(__file__).resolve().parent
P=json.loads((HERE/'poster-profiel-concept.json').read_text());HEX=re.compile(r'[0-9a-f]{64}$')
def require(c,m):
    if not c:raise ValueError(m)
def sha(b):return hashlib.sha256(b).hexdigest()
def unique_json(b):
    def pairs(xs):
        d={}
        for k,v in xs:require(k not in d,'Dubbele JSON sleutel');d[k]=v
        return d
    def bad(v):raise ValueError('Ongeldig JSON getal')
    return json.loads(b,object_pairs_hook=pairs,parse_constant=bad)
def exact(path,digest,limit,expected_bytes=None):
    require(path.is_file() and not path.is_symlink() and 0<path.stat().st_size<=limit,'Ongeldig lokaal inputbestand')
    raw=path.read_bytes();require(sha(raw)==digest and (expected_bytes is None or len(raw)==expected_bytes),'Exacte frozen input wijkt af');return raw
def buildings(raw):
    with gzip.GzipFile(fileobj=io.BytesIO(raw)) as f:b=f.read(32*1024**2+1)
    require(len(b)<=32*1024**2,'Te grote gzip');v=unique_json(b);require(isinstance(v,list),'Gebouwenlijst ontbreekt');return v

def ouder(raw):
    require(0<len(raw)<=16384,'Ongeldige markergrootte');m=unique_json(raw)
    require(type(m) is dict and set(m)=={'schema','compat','status','slug','release_id','parent_marker_sha256','basis_net_sha256','basis_wegdek_sha256','assets'},'Onjuist markerschema')
    require(m['schema']=='oefenlab-scenery-actief-v1' and m['compat']==P['ouder_compat'] and m['status']=='actief' and m['slug']=='amsterdam' and isinstance(m['release_id'],str) and HEX.fullmatch(m['release_id']) and (m['parent_marker_sha256'] is None or (isinstance(m['parent_marker_sha256'],str) and HEX.fullmatch(m['parent_marker_sha256']))),'Niet het juiste actieve ouderprofiel')
    require(m['basis_net_sha256']==P['basis_net_sha256'] and m['basis_wegdek_sha256']==P['basis_wegdek_sha256'],'Oudere basis niet exact')
    require(type(m['assets']) is dict and set(m['assets'])=={P['ouder_asset']},'Onverwachte bestaande assets; afzonderlijke herreview')
    a=m['assets'][P['ouder_asset']];require(type(a) is dict and set(a)=={'release_id','bytes','sha256'} and type(a['release_id']) is str and HEX.fullmatch(a['release_id']) and a['bytes']==P['ouder_pak']['bytes'] and a['sha256']==P['ouder_pak']['sha256'],'Ouderpak niet exact')
    return {'parent_sha256':sha(raw),'parent_asset':a}

def check_map(before,neutral,after):
    old,mid,new=map(buildings,(before,neutral,after))
    require(len(old)==37 and len(mid)==len(new)==38 and mid[:-1]==old,'Neutrale #2826 heeft andere records')
    b=mid[-1];n=new[-1];require(b['naam']==P['object_naam'] and b['weg']==[] and abs(b['x']+64.005)<1e-6 and abs(b['y']-762.802)<1e-6 and b['z']==.1 and b['r']==400 and set(b['d'])=={'metaal','verf'},'Onjuist neutraal object')
    require(new[:-1]==mid[:-1] and set(n)==set(b)|{'posterFoto'} and set(n['d'])==set(b['d'])|{'posterfoto'},'Onverwachte object-/veldwijziging')
    f=n.pop('posterFoto');g=n['d'].pop('posterfoto');require(n==b and f=={'pad':P['atlas_asset'],'uv':'explicit-v1','sha256':P['atlas']['sha256']},'Ongeldig postercontract of gewijzigd neutraal object')
    require(set(g)=={'p','u','k','c'} and g['k']==['#ffffff'] and g['c']==[0]*P['triangles'] and len(g['p'])==9*P['triangles'] and len(g['u'])==6*P['triangles'],'Ongeldige postermesh')
    require(all(type(v) in (float,int) and math.isfinite(v) for v in g['p']+g['u']) and all(0<u<100 for u in g['u']),'Ongeldige UV/positie')
    require(all(math.hypot(x,y)<=76.01 and 28.5<=z<=217.5 for x,y,z in zip(g['p'][::3],g['p'][1::3],g['p'][2::3])),'Poster buiten fysiek zuilvlak')

def verify(net,weg,legacy,neutral,after,atlas,pack,parent):
    require(P['status']=='concept-read-only' and P['vrijgave'] is None and P['schrijven'] is False,'Conceptprofiel mag nooit geactiveerd worden')
    exact(net,P['basis_net_sha256'],32*1024**2);exact(weg,P['basis_wegdek_sha256'],32*1024**2)
    def get(f,k):return exact(f,P[k]['sha256'],32*1024**2,P[k]['bytes'])
    check_map(get(legacy,'legacy_gebouwen'),get(neutral,'neutraal_2826'),get(after,'gebouwen'))
    im=get(atlas,'atlas');require(im[:4]==b'RIFF' and im[8:12]==b'WEBP' and struct.unpack_from('<I',im,4)[0]+8==len(im),'Ongeldige WebP');from PIL import Image
    with Image.open(io.BytesIO(im)) as img:require(img.size==(608,752),'Atlasafmeting wijkt af');img.load()
    get(pack,'ouder_pak');require(parent.is_file() and not parent.is_symlink() and parent.stat().st_size<=16384,'Ongeldige oudermarker')
    return dict(status='PASS_READ_ONLY_NO_RELEASE',profile=P['schema'],compat=P['compat'],sha256=P['gebouwen']['sha256'],atlas_sha256=P['atlas']['sha256'],**ouder(parent.read_bytes()),objects_preserved=37,added_neutral_column=1,added_poster_group=1,triangles=144,schrijven=False,vrijgave=None)
if __name__=='__main__':
    a=argparse.ArgumentParser();
    for k in ('net','weg','legacy','neutral','after','atlas','pack','parent'):a.add_argument('--'+k,type=Path,required=True)
    n=a.parse_args();print(json.dumps(verify(**vars(n)),indent=2))
