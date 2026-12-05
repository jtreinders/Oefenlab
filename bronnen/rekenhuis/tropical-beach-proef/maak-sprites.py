from pathlib import Path
from PIL import Image
import json
out=Path('assets/nieuwe-tropical')
out.mkdir(exist_ok=True,parents=True)
manifest={}
for src in sorted(Path('modellen/out').glob('*/meta.json')):
    name=src.parent.name
    manifest[name]=[]
    for m in json.loads(src.read_text()):
        img=Image.open(src.parent/f'{name}-{m["rotation"]}.png').convert('RGBA')
        box=img.getchannel('A').getbbox()
        assert box and 0<box[0]<box[2]<img.width and 0<box[1]<box[3]<img.height, (name,m,box)
        img=img.crop(box)
        nm=f'{name}-{m["rotation"]}.webp'
        img.save(out/nm,quality=92,method=3,alpha_quality=100)
        k=40/m['gameX'][0]
        manifest[name].append(dict(rotation=m['rotation'],href=f'assets/nieuwe-tropical/{nm}',size=dict(width=img.width*k,height=img.height*k),anchor=dict(x=(m['origin'][0]-box[0])*k,y=(m['origin'][1]-box[1])*k),contacts=m['contact_points_tiles']))
Path('nieuwe-sprites.mjs').write_text('export const newViews='+json.dumps(manifest,indent=2)+';\n')
