"""Validate manifests AND decoded geometry; optionally compare a second render run."""
from pathlib import Path
from PIL import Image,ImageChops
import json,hashlib,argparse,math
P=Path(__file__).resolve().parent
ap=argparse.ArgumentParser();ap.add_argument('--input',type=Path,default=P/'renders');ap.add_argument('--compare',type=Path);a=ap.parse_args()
def check(p):
 m=json.loads((p/'manifest.json').read_text());assert m['schema']==1
 assert hashlib.sha256((P/'build_scene.py').read_bytes()).hexdigest()==m['buildScriptSha256'],'build script hash'
 for ref in json.loads((P/'reference/sources.json').read_text()):
  f=P/'reference'/ref['file'];assert f.stat().st_size==ref['bytes'] and hashlib.sha256(f.read_bytes()).hexdigest()==ref['sha256'],'reference source hash'
 assert m['footprint']==[1,1] and m['anchor']==[160,180] and m['floorCenter']==[160,200]
 assert len(m['assets'])==20
 assert hashlib.sha256((p/'gaming-chair.blend').read_bytes()).hexdigest()==m['blendSha256']
 basis=m['scene']['projectionBasis'];origin=basis['origin']
 for axis in ('x','y'):
  dx=basis[axis][0]-origin[0];dy=basis[axis][1]-origin[1];assert abs(abs(dx/dy)-2)<.001,'projection ratio'
 assert m['scene']['objectScale']==[.9,.9,.9]
 assert [v['rotation'] for v in m['scene']['views']]==[0,1,2,3]
 for v in m['scene']['views']:
  assert v['camera']=={k:m['scene']['camera'][k] for k in ('position','rotation','orthoScale')}
  assert abs(v['radians']+v['rotation']*math.pi/2)<1e-8
  assert max(abs(x-y) for x,y in zip(v['floorCenter'],[160,200]))<.001
 hashes=[]
 for entry in m['assets']:
  f=p/entry['file'];im=Image.open(f).convert('RGBA');w,h=im.size;alpha=im.getchannel('A')
  assert list(im.size)==entry['size'] and w==h and w in (320,640,1280),f'{f}: size'
  assert f.stat().st_size==entry['bytes'] and hashlib.sha256(f.read_bytes()).hexdigest()==entry['sha256'],f'{f}: hash'
  assert hashlib.sha256(im.tobytes()).hexdigest()==entry['rgbaSha256'],f'{f}: decoded hash'
  # Entire border band must be transparent: includes all corners and detects clipping.
  band=max(2,w//160)
  for box in [(0,0,w,band),(0,h-band,w,h),(0,0,band,h),(w-band,0,w,h)]:
   assert alpha.crop(box).getextrema()==(0,0),f'{f}: opaque edge'
  bbox=alpha.point(lambda x:255 if x>=77 else 0).getbbox();assert bbox,f'{f}: empty'
  if 'bboxAlpha30' in entry:
   assert list(bbox)==entry['bboxAlpha30']
   assert entry['anchor']==[w/2,w*180/320] and entry['floorCenter']==[w/2,w*200/320]
  # Body occupies expected footprint about 55 logical pixels; not an empty dot/full canvas.
  assert 35<(bbox[2]-bbox[0])*320/w<85 and 75<(bbox[3]-bbox[1])*320/w<135,f'{f}: body extent {bbox}'
  if entry['file'].endswith('640.webp'):hashes.append(entry['rgbaSha256'])
 assert len(set(hashes))==4,'views duplicate'
 return m
m=check(a.input);comparison=[]
if a.compare:
 n=check(a.compare)
 assert m['scene']['camera']==n['scene']['camera']
 for e,f in zip(m['assets'],n['assets']):
  assert e['file']==f['file'];assert e['sha256']==f['sha256'],f"rebuild mismatch {e['file']}"
  comparison.append(e['file'])
print(json.dumps({'pass':True,'assets':len(m['assets']),'byteIdenticalRebuilds':len(comparison),'checks':['sizes','full transparent border','nonempty unclipped body','manifest and decoded hashes','four unique views','fixed camera and projected floor pivot','anchor and footprint']},indent=2))
