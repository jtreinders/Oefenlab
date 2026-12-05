"""Neemt renderuitsneden over, en bewaart de sprite-ankers in projectie-eenheden."""
from pathlib import Path
from PIL import Image, ImageDraw
import json,sys
root=Path(__file__).parent
clubs=('groningen','heerenveen','ajax','feyenoord')
out=root/'assets';out.mkdir(exist_ok=True,parents=True)
manifest={}
proof=Image.new('RGB',(960,520),'#263a43')
draw=ImageDraw.Draw(proof)
for ir,club in enumerate(clubs):
    src=root/'out'/club/'meta.json'
    if '--partial' in sys.argv and not src.exists():continue
    shots=json.loads(src.read_text())
    assert len(shots)==4
    manifest[club]=[]
    for m in shots:
        r=m['rotation']
        img=Image.open(src.parent/f'bed-{r}.png').convert('RGBA')
        box=img.getchannel('A').getbbox()
        assert box and 0<box[0]<box[2]<img.width and 0<box[1]<box[3]<img.height,(club,m,box)
        img=img.crop(box)
        nm=f'{club}-bed-{r}.webp'
        img.save(out/nm,quality=95,method=4,alpha_quality=100)
        k=40/m['gameX'][0]
        manifest[club].append(dict(rotation=r, href=f'assets/{nm}',size=dict(width=img.width*k,height=img.height*k),anchor=dict(x=(m['origin'][0]-box[0])*k,y=(m['origin'][1]-box[1])*k),contacts=m['contact_points_tiles'],footprint=m['footprint']))
        img.thumbnail((156,108),Image.Resampling.LANCZOS)
        proof.paste(img,(115+205*r+(156-img.width)//2,ir*130+(120-img.height)//2),img)
    draw.text((10,ir*130+47),club,fill='#ededee')
(root/'bedden.json').write_text(json.dumps(manifest,indent=2)+'\n')
(root/'bedden.mjs').write_text('export const bedViews='+json.dumps(manifest,indent=2)+';\n')
proof.save(root/'controle.jpg',quality=92)
