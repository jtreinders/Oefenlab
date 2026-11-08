"""Alleen uitsnijden, alpha opschonen, spiegelen en lossless export; geen 3D-reconstructie."""
from pathlib import Path
from PIL import Image, ImageFilter, ImageOps
import json, hashlib
ROOT=Path(__file__).resolve().parents[3]
REF=ROOT/'bronnen/rekenhuis/retro-arcade-pilot/references'
SRC=Path(__file__).parent
OUT=ROOT/'site/wiskunde/rekenhuis/assets/retro-trial'
OUT.mkdir(exist_ok=True,parents=True)
rear=Image.open(SRC/'rear-source.png').convert('RGBA')
manifest={'sources':{},'views':{},'limitations':'Achteraanzichten AI; richtingen 1 en 2 gespiegeld. Geen geometrisch identieke vier-view-reconstructie.'}
for p in [*REF.glob('*main.png'),REF/'style-arcade-revision.png',SRC/'rear-source.png']:
 manifest['sources'][str(p.relative_to(ROOT))]=hashlib.sha256(p.read_bytes()).hexdigest()
for idx,(name,source,width) in enumerate([('sofa','sofa-main.png',134),('desk','desk-main.png',128),('gaming-pc','pc-main.png',71)]):
 front=Image.open(REF/source).convert('RGBA')
 back=rear.crop((idx*rear.width//3,0,(idx+1)*rear.width//3,rear.height))
 for rotation in range(4):
  im=(front if rotation<2 else back).copy()
  # Ontbrekende RGB-randkleuren verwijderen via een eenmalige alpha-erosie.
  a=im.getchannel('A').filter(ImageFilter.MinFilter(3));a=a.point(lambda n:0 if n<160 else min(255,(n-160)*255//80))
  im.putalpha(a);im=im.crop(a.getbbox())
  if rotation in (1,2):im=ImageOps.mirror(im)
  im.thumbnail((640,640),Image.Resampling.LANCZOS)
  path=OUT/f'{name}-{rotation}.webp';im.save(path,lossless=True,method=6)
  w,d=((2,1) if rotation%2==0 else (1,2)) if name!='gaming-pc' else (1,1)
  h=width*im.height/im.width
  # Centreer op de logische footprint; onderste voet raakt de voorrand.
  anchor={'x':width/2-20*(w-d),'y':h-(20*(w+d)-5)}
  manifest['views'].setdefault(name,[]).append({'href':f'assets/retro-trial/{path.name}','size':{'width':width,'height':h},'anchor':anchor,'source':'front' if rotation<2 else 'rear','mirrored':rotation in (1,2)})
# Echte materiaalpixels uit de sfeerplaat; uitsluitend textuur, geen ingebakken meubel.
style=Image.open(REF/'style-arcade-revision.png')
for name,box in [('walnut',(1240,735,1320,747)),('wall',(1690,360,1715,410))]:
 style.crop(box).convert('RGB').save(OUT/f'{name}.webp',lossless=True)
(OUT/'manifest.json').write_text(json.dumps(manifest,indent=2)+'\n')
(ROOT/'site/wiskunde/rekenhuis/retro-assets.mjs').write_text('// Gegenereerd door retro-arcade-delivery/build.py.\nexport const retroAssets='+json.dumps(manifest['views'],separators=(',',':'))+';\n')
