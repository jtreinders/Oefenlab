from pathlib import Path
from PIL import Image
import hashlib,json,math
base=Path('.')
d=json.loads((base/'renders/meta.json').read_text())
assert len(d['views'])==4
out=[]
for r,v in enumerate(d['views']):
    assert v['rotation']==r
    assert v['footprint']==([1,1])
    g,h=v['gameX'],v['gameY']
    assert math.isclose(g[1]/g[0],.5,abs_tol=1e-5)
    assert math.isclose(h[1]/h[0],-.5,abs_tol=1e-5)
    s=40/g[0]
    im=Image.open(base/f'renders/pc-{r}.png').convert('RGBA')
    mask=im.getchannel('A')
    assert mask.getextrema()==(0,255)
    w,d0=v['footprint']
    assert len(v['feet'])==4 and all(abs(f['z'])<1e-5 for f in v['feet'])
    x0,y0,x1,y1=mask.getbbox()
    x0=max(0,x0-3);y0=max(0,y0-3);x1=min(im.width,x1+3);y1=min(im.height,y1+3)
    anchor={'x':(v['origin'][0]-x0)*s,'y':(v['origin'][1]-y0)*s}
    width=(x1-x0)*s;height=(y1-y0)*s
    for f in v['feet']:
        x,y=f['xy'];xpix,ypix=f['screen']
        assert 0<x<w and 0<y<d0
        assert abs(((xpix-x0)*s-anchor['x'])-40*(x-y))<.001
        assert abs(((ypix-y0)*s-anchor['y'])-20*(x+y))<.001
        assert x0<xpix<x1 and y0<ypix<y1
    dest=base/f'sprites/pc-{r}.webp'
    im.crop((x0,y0,x1,y1)).save(dest,lossless=True,method=6,exact=True)
    with Image.open(dest) as q:
        assert q.convert('RGBA').tobytes()==im.crop((x0,y0,x1,y1)).tobytes()
    out.append(dict(rotation=r, href='sprites/'+dest.name, size={'width':width,'height':height},anchor=anchor,sha256=hashlib.sha256(dest.read_bytes()).hexdigest()))
(base/'sprites.json').write_text(json.dumps({'status':'geometrieproef, niet geintegreerd','views':out},indent=2))
print('4 projecties; 16 voetpunten; ware sprite-ankers en identieke zichtbare RGBA; PASS')
