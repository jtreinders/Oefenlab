"""Lossless exports and actual contact/comparison layouts; never edits source art."""
from PIL import Image,ImageDraw,ImageFont,ImageCms
from pathlib import Path
import json,hashlib,time
P=Path(__file__).resolve().parents[1];t=time.perf_counter();out=P/'exports';out.mkdir(exist_ok=True)
profile=P/'measurements/srgb.icc'
if not profile.exists():profile.write_bytes(ImageCms.ImageCmsProfile(ImageCms.createProfile('sRGB')).tobytes())
icc=profile.read_bytes();records=[]
for family in ['desk','shadow']:
 for r in range(4):
  src=P/f'renders/{family}-{r}-1280.png';im=Image.open(src).convert('RGBA')
  assert im.size==(1280,1280)
  for size in [1280,640,320]:
   resized=im if size==1280 else im.resize((size,size),Image.Resampling.LANCZOS)
   for ext in ['png','webp']:
    dst=out/f'{family}-{r}-{size}.{ext}'
    resized.save(dst,icc_profile=icc,**({'lossless':True,'exact':True,'method':6} if ext=='webp' else {}))
    decoded=Image.open(dst).convert('RGBA');assert decoded.tobytes()==resized.tobytes()
    a=decoded.getchannel('A');border=max(a.crop((0,0,size,1)).getextrema()[1],a.crop((0,size-1,size,size)).getextrema()[1],a.crop((0,0,1,size)).getextrema()[1],a.crop((size-1,0,size,size)).getextrema()[1])
    records.append({'path':str(dst.relative_to(P)),'bytes':dst.stat().st_size,'sha256':hashlib.sha256(dst.read_bytes()).hexdigest(),'decodedSHA256':hashlib.sha256(decoded.tobytes()).hexdigest(),'size':[size,size],'anchor':[size*.5,size*.5625],'bbox':a.getbbox(),'borderAlphaMax':border,'colorProfile':'sRGB','family':family,'rotation':r})
    if family=='desk':assert border==0, f'Clipped object alpha: {dst}'
# Four actual renders, ONE shared crop across all rotations, one shared scale.
ims=[Image.open(P/f'renders/desk-{r}-1280.png').convert('RGBA') for r in range(4)]
bbs=[i.getbbox() for i in ims];crop=(min(b[0] for b in bbs)-24,min(b[1] for b in bbs)-24,max(b[2] for b in bbs)+24,max(b[3] for b in bbs)+24)
font=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',24)
sheet=Image.new('RGB',(1600,660),'#f8f2e8');d=ImageDraw.Draw(sheet)
for r,im in enumerate(ims):
 cell=im.crop(crop);cell.save(P/f'renders/desk-{r}-presentation.png');cell.thumbnail((380,540));sheet.paste(cell,(r*400+(400-cell.width)//2,60+(540-cell.height)//2),cell)
 d.text((r*400+20,20),f'3D · {r*90}°',fill='#153c47',font=font)
sheet.save(P/'renders/contact-sheet.png')
ref=Image.open(P/'references/desk-main.png').convert('RGBA');ref=ref.crop(ref.getbbox())
comparison=Image.new('RGB',(1400,650),'#f8f2e8');d=ImageDraw.Draw(comparison)
# Equal visible width only for the explicit ART comparison, NOT game registration.
for idx,im in enumerate([ref,ims[0].crop(ims[0].getbbox())]):
 im.thumbnail((620,530));comparison.paste(im,(idx*700+(700-im.width)//2,80+(530-im.height)//2),im)
 d.text((idx*700+20,20),['AI-hoofdbeeld · schaal geschat','3D · vaste 2:1-camera'][idx],fill='#153c47',font=font)
comparison.save(P/'renders/reference-comparison.png')
manifest={'files':records,'exportSeconds':time.perf_counter()-t,'contactCrop':crop,'contactUsesSameScaleForAllViews':True,'comparison':'Art presentation only; both sources contained within 620×530, no geometric identity claimed. Source art unchanged.','routeB':'Unavailable: tool has no exposed geometry/depth/normal-conditioning.'}
(P/'manifest.json').write_text(json.dumps(manifest,indent=2))
print(f'{len(records)} lossless exports; object borders transparent; shadow borders separately measured (candidate); contact and comparison saved')
