from pathlib import Path
from PIL import Image, ImageDraw
import json, math
root=Path(__file__).resolve().parent
out=root/'assets/club-extra'
out.mkdir(parents=True,exist_ok=True)
manifest={}
clubs=('groningen','heerenveen','ajax','feyenoord')
contact=Image.new('RGB',(800,790),'#233047')
draw=ImageDraw.Draw(contact)
for row,kind in enumerate(clubs):
    group=root/'out'/kind
    refs=json.loads((group/'meta.json').read_text())
    assert len(refs)==4
    manifest[kind]=[]
    for idx,m in enumerate(refs):
        assert m['rotation']==idx and m['footprint']==[1,1]
        assert math.isclose(m['gameX'][1]/m['gameX'][0],.5,rel_tol=1e-5)
        assert math.isclose(m['gameY'][1]/m['gameY'][0],-.5,rel_tol=1e-5)
        assert m['contact_points_tiles'] and all(0<u<1 and 0<v<1 for u,v in m['contact_points_tiles'])
        img=Image.open(group/f'{kind}-{idx}.png').convert('RGBA')
        crop=img.getchannel('A').getbbox()
        assert crop and 2<crop[0]<crop[2]<img.width-2 and 2<crop[1]<crop[3]<img.height-2,(kind,idx,crop)
        img=img.crop(crop);nm=f'{kind}-{idx}.webp'
        img.save(out/nm,quality=92,method=4,alpha_quality=100)
        rt=Image.open(out/nm);assert rt.mode=='RGBA' and rt.size==img.size
        k=40/m['gameX'][0]
        manifest[kind].append({'rotation':idx,'href':f'assets/club-extra/{nm}','size':{'width':img.width*k,'height':img.height*k},'anchor':{'x':(m['origin'][0]-crop[0])*k,'y':(m['origin'][1]-crop[1])*k},'contacts':m['contact_points_tiles']})
        img.thumbnail((177,157));contact.paste(img,(idx*200+(200-img.width)//2,row*192+26+(160-img.height)//2),img)
    draw.text((12,row*192+10),kind.title(),fill='#eee9da')
(root/'extras.json').write_text(json.dumps(manifest,indent=2)+'\n')
contact.save(root/'controle.jpg',quality=92)
print('16 WebP-beelden: echte alpha, vaste camerahellingen, één tegel en geldige vloerankers.')
