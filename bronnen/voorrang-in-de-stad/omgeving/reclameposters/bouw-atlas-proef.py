#!/usr/bin/env python3
"""Frozen artwork and #2826 proof, never production before compatible reader."""
import argparse,gzip,hashlib,json,math,zipfile
from pathlib import Path
from PIL import Image
P=8;W,H=288,360;TW,TH=W+2*P,H+2*P;AW,AH=2*TW,2*TH
KEYS=('oefen-licht','oefen-donker','oefen-ontdek','speelhal')
FACES=('speelhal','oefen-licht','oefen-donker') # demonstration only: arcade away from road
BASE_SHA='253aeaccb84bcfbdd029320deab4063d439fb46dd747ad58d38b380770155a44'
ART_SHA='5bebf3728c8c8bc5d371c18979f8a83bd79cd158d5e211ea4b20700172618cc4'
COL='Reclamezuil Nieuwezijds Voorburgwal (illustratief detail)'
ASSET='gebouwen/oefenlab-posters.webp';ATLAS_SHA='eb938b48075e10e8886eee6b85edf2dc2df10c8d83336084fb5589000a0e717a';CANDIDATE_SHA='68cbf5188f1c7481cb5a274428aed370bfe2b00345d054eb5f7003b7e392c1ba';sha=lambda b:hashlib.sha256(b).hexdigest()
def variant(stable_id,face):
    h=sha(('oefenlab-poster-v1:'+stable_id+':'+str(face)).encode())
    return 'speelhal' if int(h[:8],16)%12==0 else KEYS[int(h[8:16],16)%3]
def atlas(art,out):
    assert sha(art.read_bytes())==ART_SHA,'Frozen own print montage changed'
    montage=Image.open(art);assert montage.size==(1800,540)
    image=Image.new('RGB',(AW,AH));regions={}
    for i,key in enumerate(KEYS):
        x=(i%2)*TW;y=(i//2)*TH
        im=montage.crop((i*456,0,i*456+432,540)).convert('RGB').resize((W,H),Image.Resampling.LANCZOS)
        image.paste(im,(x+P,y+P));image.paste(im.crop((0,0,W,1)).resize((W,P)),(x+P,y));image.paste(im.crop((0,H-1,W,H)).resize((W,P)),(x+P,y+P+H));image.paste(im.crop((0,0,1,H)).resize((P,H)),(x,y+P));image.paste(im.crop((W-1,0,W,H)).resize((P,H)),(x+P+W,y+P))
        for dx,dy,sx,sy in ((0,0,0,0),(P+W,0,W-1,0),(0,P+H,0,H-1),(P+W,P+H,W-1,H-1)):
            image.paste(Image.new('RGB',(P,P),im.getpixel((sx,sy))),(x+dx,y+dy))
        regions[key]=[(x+P+.5)/AW,1-(y+P+H-.5)/AH,(x+P+W-.5)/AW,1-(y+P+.5)/AH]
    assert not out.exists();image.save(out,format='WEBP',lossless=True,method=6)
    assert Image.open(out).convert('RGB').tobytes()==image.tobytes() and out.stat().st_size==87252 and sha(out.read_bytes())==ATLAS_SHA,'Exacte atlasbytes gewijzigd; revisie en QA vereist'
    return regions

def col_mesh(regions,faces):
    g=dict(p=[],u=[],k=['#ffffff'],c=[]);r=.759;FACETS=24
    for face,key in enumerate(faces):
        a0=2*math.pi*face/3+math.radians(4);a1=2*math.pi*(face+1)/3-math.radians(4);u0,v0,u1,v1=regions[key]
        def per(t,z,v):
            a=a0+(a1-a0)*t;return [round(100*r*math.cos(a),4),round(100*r*math.sin(a),4),z],[round(100*(u0+(u1-u0)*t),6),round(100*v,6)]
        for j in range(FACETS):
            f0=j/FACETS;f1=(j+1)/FACETS;verts=[per(f0,28.5,v0),per(f1,28.5,v0),per(f1,217.5,v1),per(f0,217.5,v1)]
            for k in (0,1,2,0,2,3):g['p'].extend(verts[k][0]);g['u'].extend(verts[k][1])
            g['c'].extend([0,0])
    assert len(g['c'])==144 and len(g['p'])==144*9 and len(g['u'])==144*6
    assert all(0<u<100 for u in g['u']) and all(math.hypot(x,y)<=76.01 for x,y in zip(g['p'][::3],g['p'][1::3])) and all(28.5<=z<=217.5 for z in g['p'][2::3]);return g

def main(art,basis,out):
    b=basis.read_bytes();assert sha(b)==BASE_SHA,'Wrong frozen neutral candidate'
    old=json.loads(gzip.decompress(b));i=[i for i,o in enumerate(old) if o.get('naam')==COL];assert len(i)==1;i=i[0];o=old[i]
    assert set(o['d'])=={'metaal','verf'} and o['weg']==[] and abs(o['x']+64.005)<1e-6 and abs(o['y']-762.802)<1e-6 and o['z']==.1
    out.mkdir();path=out/'oefenlab-posters.webp';regions=atlas(art,path);g=col_mesh(regions,FACES)
    o['posterFoto']={'pad':ASSET,'uv':'explicit-v1','sha256':sha(path.read_bytes())};o['d']['posterfoto']=g
    packed=gzip.compress(json.dumps(old,ensure_ascii=False,separators=(',',':')).encode(),9,mtime=0);assert sha(packed)==CANDIDATE_SHA,'Exacte kandidaatbytes gewijzigd; revisie en QA vereist';(out/'kandidaat-atlas-NIET-PUBLICEREN.bin').write_bytes(packed)
    res=json.loads(gzip.decompress(packed));assert res[i].pop('posterFoto')==o['posterFoto'];assert res[i]['d'].pop('posterfoto')==g;assert res==json.loads(gzip.decompress(b))
    (out/'zuil-mesh-demo.json').write_text(json.dumps(o,separators=(',',':')))
    report=dict(status='PROTOTYPE_UNSUPPORTED_DO_NOT_PUBLISH',runtime_compat_required='posteratlas-v1',atlas=ASSET,atlas_shape_px=[AW,AH],atlas_bytes=path.stat().st_size,atlas_sha256=sha(path.read_bytes()),regions=regions,edge_bleed_px=P,base_sha256=sha(b),candidate_sha256=sha(packed),before_bytes=len(b),after_bytes=len(packed),bytes_per_column=len(packed)-len(b),triangles_added=len(g['c']),materials_added=1,design_variants=len(KEYS),texture_count_per_release=1,all_original_records_unchanged=True,scenery_guard='Future explicit fixed immutable atlas+buildings keys, verified marker bytes/basis, no legacy fallback request, shared cache+LOD; current writer/reader must reject until reviewed successor.')
    (out/'atlas-rapport.json').write_text(json.dumps(report,indent=2));print(json.dumps(report,indent=2))
if __name__=='__main__':
    a=argparse.ArgumentParser();a.add_argument('--art',type=Path,required=True);a.add_argument('--basis',type=Path,required=True);a.add_argument('--out',type=Path,required=True);n=a.parse_args();main(n.art,n.basis,n.out)
