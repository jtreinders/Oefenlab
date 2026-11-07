"""Deterministic Pillow export; no crop, rotation-specific fitting or alpha cleanup."""
from pathlib import Path
from PIL import Image,features,ImageDraw
import json,hashlib,argparse,platform,time
started=time.perf_counter()
P=Path(__file__).resolve().parent
ap=argparse.ArgumentParser();ap.add_argument('--input',type=Path,default=P/'renders');a=ap.parse_args();p=a.input
meta=json.loads((p/'scene-metadata.json').read_text()); assets=[]
def sha(f):return hashlib.sha256(f.read_bytes()).hexdigest()
for r in range(4):
 src=p/f'source-{r}.png';decoded=Image.open(src).convert('RGBA')
 # Canonicalize volatile Blender PNG text chunks (Date, File, RenderTime).
 # This preserves every RGBA byte; timing remains in scene-metadata.json.
 im=Image.frombytes('RGBA',decoded.size,decoded.tobytes());im.save(src,compress_level=9)
 for size in (320,640):
  resized=im.resize((size,size),Image.Resampling.LANCZOS)
  for ext in ('png','webp'):
   path=p/f'chair-{r}-{size}.{ext}'
   if ext=='png':resized.save(path,optimize=False,compress_level=9)
   else:resized.save(path,format='WEBP',quality=88,method=6,exact=True)
   dec=Image.open(path).convert('RGBA'); alpha=dec.getchannel('A');bbox=alpha.point(lambda x:255 if x>=77 else 0).getbbox()
   assets.append(dict(file=path.name,rotation=r,size=[size,size],logicalSize=[320,320],anchor=[size/2,size*180/320],floorCenter=[size/2,size*200/320],bboxAlpha30=bbox,bytes=path.stat().st_size,sha256=sha(path),rgbaSha256=hashlib.sha256(dec.tobytes()).hexdigest()))
 assets.append(dict(file=src.name,rotation=r,size=[1280,1280],bytes=src.stat().st_size,sha256=sha(src),rgbaSha256=hashlib.sha256(im.tobytes()).hexdigest()))
manifest=dict(exportSeconds=time.perf_counter()-started,schema=1,generator='chair-pilot-1.0',pillow=Image.__version__,webp=features.version('webp'),projection='80x40 dimetric, fixed azimuth 45deg, elevation 30deg',buildScriptSha256=sha(P/'build_scene.py'),blendSha256=sha(p/'gaming-chair.blend'),pivot=[0,0,0],anchor=[160,180],floorCenter=[160,200],footprint=[1,1],scene=meta,assets=assets)
(p/'manifest.json').write_text(json.dumps(manifest,indent=2)+'\n')
# Contact sheet shows source-scale objects enlarged identically, checkerboard and floor anchor.
sheet=Image.new('RGB',(1280,580),'#f0f1f2');d=ImageDraw.Draw(sheet)
for r in range(4):
 im=Image.open(p/f'source-{r}.png').convert('RGBA');# same fixed 320 logical x 145 logical window
 crop=im.crop((400,300,880,880));bg=Image.new('RGBA',crop.size,'#dedfe1');bg.alpha_composite(crop)
 sheet.paste(bg.convert('RGB').resize((300,363)),(r*320+10,80));d.text((r*320+20,25),f'Blender / {r*90} graden',fill='#16233b')
 d.text((r*320+20,455),'Zelfde venster, schaal en vloeranker',fill='#16233b')
sheet.save(p/'contact-sheet.jpg',quality=93)
print(json.dumps({'assets':len(assets),'webp640Bytes':sum(x['bytes'] for x in assets if x['file'].endswith('640.webp')),'exportSeconds':time.perf_counter()-started,'pillow':Image.__version__,'webp':features.version('webp')}))
