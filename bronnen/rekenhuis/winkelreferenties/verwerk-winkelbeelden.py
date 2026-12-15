"""Snijd transparante Blender-frames bij met behoud van het grondanker."""
from pathlib import Path
import math
import json
import sys
from PIL import Image

render_dir=Path(sys.argv[1])
site=Path(__file__).resolve().parents[3]/'site/wiskunde/rekenhuis'
out=site/'assets/winkelreferenties'
out.mkdir(parents=True,exist_ok=True)
data=json.loads((render_dir/'render-data.json').read_text())
outdata=[]
for short,rec in data.items():
    exact={}
    ratio=rec['px']/(40*math.sqrt(2))
    for rot,(ax,ay) in enumerate(rec['views']):
        png=Image.open(render_dir/f'{short}-{rot}.png').convert('RGBA')
        w,h=png.size
        left,top,right,bottom=png.getchannel('A').getbbox()
        box=(max(0,left-3),max(0,top-3),min(w,right+3),min(h,bottom+3))
        assert left>0 and top>0 and right<w and bottom<h
        stamp=png.crop(box)
        basename=f'winkel-{short}-{rot}.webp'
        stamp.save(out/basename,format='WEBP',quality=91,method=6,alpha_quality=100)
        exact[rot]={'href':f'assets/winkelreferenties/{basename}',
                    'size':{'width':round(stamp.width/ratio,3),'height':round(stamp.height/ratio,3)},
                    'anchor':{'x':round((ax-box[0])/ratio,3),'y':round((ay-box[1])/ratio,3)}}
    outdata.append([f'winkel-{short}',rec['name'],rec['price'],rec['width'],rec['depth'],
                    round(max(v['size']['height'] for v in exact.values())),rec['style'],
                    rec['category'],rec['zone'],exact])
rows=',\n'.join('  '+json.dumps(row,ensure_ascii=False,separators=(',',':')) for row in outdata)
(site/'winkelreferenties.mjs').write_text("""// Gegenereerd vanuit de transparante Blenderbeelden. De ankers horen bij het 2:1-spelraster.
const rijen=[
"""+rows+"""
];
export const winkelreferenties=Object.freeze(rijen.map(([id,name,price,width,depth,height,style,category,zone,exact])=>Object.freeze({
 id,name,price,width,depth,height,style,category,kind:'furniture',locations:[zone],layer:'furniture',assetVersion:9,
 rotations:[0,1,2,3],variants:['standaard'],
 visual:{exact,views:[0,1,2,3].map(r=>exact[r].href),size:exact[0].size,anchor:exact[0].anchor}
})));
""",encoding='utf-8')
