"""Deterministic alpha-preserving crop/export; never repairs semantic geometry."""
from pathlib import Path
from PIL import Image,ImageCms,ImageChops
import json,hashlib,time,itertools,statistics
P=Path(__file__).resolve().parents[1];start=time.perf_counter();assets=[];groups=[]
profile=(P/'reference/srgb.icc').read_bytes()  # Fixed profile avoids creation timestamp drift.
def sha(b):return hashlib.sha256(b).hexdigest()
def bbox(im):return im.getchannel('A').point(lambda v:255 if v>=77 else 0).getbbox()
def export(im,name,meta):
 im=im.convert('RGBA');f=P/'assets'/f'{name}.png';im.save(f,icc_profile=profile)
 w=P/'assets'/f'{name}.webp';im.save(w,lossless=True,exact=True,icc_profile=profile)
 for path in [f,w]:
  decoded=Image.open(path).convert('RGBA');assets.append({**dict(file=str(path.relative_to(P)),size=list(im.size),bytes=path.stat().st_size,sha256=sha(path.read_bytes()),rgbaSha256=sha(decoded.tobytes()),bboxAlpha30=bbox(decoded),anchor=[320,360],floorRegistration=[320,400],colorProfile='sRGB embedded'),**meta})
for obj,target in [('chair',232),('desk',229),('bed',228)]:
 for route,suffix in [('ai','views-corrected' if obj=='desk' else 'views'),('hybrid','hybrid')]:
  main=Image.open(P/'raw'/f'{obj}-main.png').convert('RGBA');sheet=Image.open(P/'raw'/f'{obj}-{suffix}.png').convert('RGBA');sw,sh=sheet.size
  cells=[sheet.crop((round(i*sw/3),0,round((i+1)*sw/3),sh)) for i in range(3)]
  boxes=[bbox(im) for im in cells];mainbox=bbox(main)
  # Uniform scale for all three cells: no per-view fitting or stretching.
  extent=lambda b:(b[3]-b[1]) if obj=='chair' else (b[2]-b[0])
  scale=target/statistics.median(extent(b) for b in boxes)
  for v,(im,b,fac) in enumerate([(main,mainbox,target/extent(mainbox))]+[(im,b,scale) for im,b in zip(cells,boxes)]):
   # Keep all alpha, including faint shadows; crop only exactly-zero region.
   full=im.getchannel('A').getbbox();cut=im.crop(full);cut=cut.resize((round(cut.width*fac),round(cut.height*fac)),Image.Resampling.LANCZOS)
   canvas=Image.new('RGBA',(640,640));x=round(320-(b[0]+b[2])/2*fac+full[0]*fac);y=round(400-b[3]*fac+full[1]*fac);canvas.alpha_composite(cut,(x,y))
   export(canvas,f'{route}-{obj}-{v}',dict(object=obj,route=route,view=v,source=f'raw/{obj}-main.png' if v==0 else f'raw/{obj}-{suffix}.png',sourceBBoxAlpha30=list(b),sourceCell=[v-1,3] if v else None,uniformSourceScale=fac,footprint=[1,1] if obj=='chair' else [2,2] if obj=='desk' else [2,3],registration='visual bbox bottom; estimated, not geometric pivot'))
  groups.append(dict(object=obj,route=route,cellExtents=[extent(b) for b in boxes],cellScale=scale,scaleSpreadRatio=max(extent(b) for b in boxes)/min(extent(b) for b in boxes)))
 # Simple Blender controls preserve fixed camera scale and true pivot.
 for v in range(4):
  im=Image.open(P/'bases'/f'{obj}-{v}.png').convert('RGBA')
  bm=json.loads((P/'measurements'/('base-desk-correction.json' if obj=='desk' else 'base-renders.json')).read_text());pivot=next(x for x in bm if x['object']==obj)['views'][v]['floorCenter']
  export(im,f'base-{obj}-{v}',dict(object=obj,route='base',view=v,source=f'bases/{obj}-{v}.png',anchor=None,floorRegistration=pivot,registration='actual fixed camera floor pivot; no engine anchor defined'))
# Six pairwise numerical differences per four-view group; uniqueness is not consistency.
diffs=[]
for obj in ['chair','desk','bed']:
 for route in ['ai','hybrid','base']:
  ims=[Image.open(P/'assets'/f'{route}-{obj}-{v}.png').convert('RGBA') for v in range(4)]
  for i,j in itertools.combinations(range(4),2):
   a,b=ims[i],ims[j];d=ImageChops.difference(a,b);alphaA=a.getchannel('A').point(lambda x:255 if x>=77 else 0);alphaB=b.getchannel('A').point(lambda x:255 if x>=77 else 0)
   inter=sum(1 for x,y in zip(alphaA.tobytes(),alphaB.tobytes()) if x and y);union=sum(1 for x,y in zip(alphaA.tobytes(),alphaB.tobytes()) if x or y)
   diffs.append(dict(object=obj,route=route,views=[i,j],identical=a.tobytes()==b.tobytes(),alphaIoU=inter/union,rgbaDifferenceBBox=d.getbbox()))
manifest=dict(schema=1,assets=assets,registrationWarning='AI alignment is visual bottom alignment; does not prove floor pivot/footprint acceptance',processingSeconds=time.perf_counter()-start,sourceScaleGroups=groups)
(P/'manifest.json').write_text(json.dumps(manifest,indent=2));(P/'measurements/view-difference.json').write_text(json.dumps(diffs,indent=2))
print(json.dumps(dict(assets=len(assets),seconds=manifest['processingSeconds'],scaleGroups=groups),indent=2))
