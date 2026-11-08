from PIL import Image,ImageDraw,ImageCms
from pathlib import Path
import json,hashlib
D=Path(__file__).resolve().parent;ROOT=D.parents[2];R=D/'renders';E=D/'exports';E.mkdir(exist_ok=True)
profile=ImageCms.ImageCmsProfile(ImageCms.createProfile('sRGB')).tobytes(); records=[]
for stem in [f'{kind}-view-{i}' for kind in ['bed','shadow'] for i in range(4)]:
 im=Image.open(R/f'{stem}.png').convert('RGBA')
 assert im.size==(1280,1280) and im.getextrema()[3][0]==0 and im.getextrema()[3][1]>0
 for size in [1280,640,320]:
  out=im.resize((size,size),Image.Resampling.LANCZOS)
  for ext in ['png','webp']:
   f=E/f'{stem}-{size}.{ext}'
   out.save(f,icc_profile=profile,**({'lossless':True,'exact':True} if ext=='webp' else {}))
   check=Image.open(f).convert('RGBA');assert check.tobytes()==out.tobytes()
   records.append({'path':str(f.relative_to(D)),'size':size,'alpha_bbox':out.getbbox(),'sha256':hashlib.sha256(f.read_bytes()).hexdigest(),'rgba_sha256':hashlib.sha256(out.tobytes()).hexdigest(),'bytes':f.stat().st_size})
(E/'manifest.json').write_text(json.dumps({'profile':'embedded sRGB; AgX display transform baked in Blender','lossless':True,'artifacts':records},indent=2))
# Comparison on equal 320px canvases and alpha-normalized equal-size detail crops.
B=ROOT/'bronnen/rekenhuis/ai-to-3d-pilot/renders';A=ROOT/'bronnen/rekenhuis/ai-assetworkflow-pilot/raw/bed-main.png'
def panel(src,size=320):
 im=Image.open(src).convert('RGBA'); im.thumbnail((size,size));bg=Image.new('RGBA',(size,size),'#edf0f4');bg.alpha_composite(im,((size-im.width)//2,(size-im.height)//2));return bg.convert('RGB')
def sheet(rows,name,labels):
 out=Image.new('RGB',(1280,len(rows)*350),'#edf0f4');dr=ImageDraw.Draw(out)
 for j,row in enumerate(rows):
  for i,src in enumerate(row):out.paste(panel(src),(i*320,j*350+25));dr.text((i*320+10,j*350+5),labels[j][i],fill='black')
 out.save(D/name)
sheet([[R/f'bed-view-{i}.png' for i in range(4)]],'contact-sheet.png',[[f'{i*90} degrees' for i in range(4)]])
sheet([[B/f'bed-view-{i}.png' for i in range(4)],[R/f'bed-view-{i}.png' for i in range(4)]],'before-after.png',[[f'PR398 before {i*90}' for i in range(4)],[f'PR399 after {i*90}' for i in range(4)]])
sheet([[A,B/'bed-view-1.png',R/'bed-view-1.png',R/'shadow-view-1.png']],'reference-comparison.png',[['AI original unchanged','PR398','PR399','Separate shadow']])
# Equal object bbox size makes the crop comparison independent of canvas padding.
ims=[]
for src in [A,B/'bed-view-1.png',R/'bed-view-1.png']:
 im=Image.open(src).convert('RGBA');im=im.crop(im.getbbox());im.thumbnail((600,600));bg=Image.new('RGBA',(600,600),'#edf0f4');bg.alpha_composite(im,((600-im.width)//2,(600-im.height)//2));ims.append(bg)
out=Image.new('RGB',(900,620),'#edf0f4');dr=ImageDraw.Draw(out)
for i,im in enumerate(ims):
 out.paste(im.resize((300,300)),(i*300,20));out.paste(im.crop((150,180,450,480)),(i*300,320));dr.text((i*300+8,5),['AI','Before','After'][i],fill='black')
out.save(D/'equal-size-crops.png')
print('48 lossless exports and comparison sheets complete')
