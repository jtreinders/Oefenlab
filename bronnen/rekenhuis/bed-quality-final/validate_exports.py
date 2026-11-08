"""Validate this phase-1 delivery, including unfavorable shadow-tail results."""
from pathlib import Path
from PIL import Image
import hashlib,json,sys,tempfile,shutil
D=Path(__file__).resolve().parent;R=D.parents[2]
sys.path.insert(0,str(R/'bronnen/rekenhuis/ai-to-3d-pilot'))
from validate_bed import inspect
with tempfile.TemporaryDirectory() as td:
 for i in range(4):shutil.copyfile(D/f'exports/bed-view-{i}-640.png',Path(td)/f'bed-view-{i}.png')
 obj=inspect(Path(td))
 assert obj['passed'],obj
results=[]
for kind in ['bed','shadow']:
 for i in range(4):
  raw=Image.open(D/f'renders/{kind}-view-{i}.png').convert('RGBA')
  for n in [1280,640,320]:
   expected=raw.resize((n,n),Image.Resampling.LANCZOS)
   for ext in ['png','webp']:
    f=D/f'exports/{kind}-view-{i}-{n}.{ext}'
    with Image.open(f) as im:
     assert im.mode=='RGBA' and im.size==(n,n) and im.info.get('icc_profile')
     assert im.tobytes()==expected.tobytes()
     a=im.getchannel('A');extrema=a.getextrema();assert extrema[0]==0 and extrema[1]>0
     corners=[a.getpixel(p) for p in [(0,0),(n-1,0),(0,n-1),(n-1,n-1)]]
     results.append({'file':f.name,'passed_lossless_rgba_profile':True,'alpha_extrema':extrema,'alpha_bbox':a.getbbox(),'corner_alpha':corners,'rgba_sha256':hashlib.sha256(im.tobytes()).hexdigest()})
report={'passed_technical_exports':True,'object_png_validator':obj,'exports':results,'shadow_game_ready':False,'shadow_limitations':['Low-alpha noisy tails can reach canvas edges; separate render is a rejected candidate, not a production-ready shadow.']}
(D/'export-validation.json').write_text(json.dumps(report,indent=2))
print('Object PNG validator passed; 48 lossless RGBA/profile exports verified; shadow game-ready: NO')
