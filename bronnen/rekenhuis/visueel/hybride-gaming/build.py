"""Deterministische sprite-extractie, geen SVG-rasterisatie of AI-upscaling.
De originele generatie blijft bewaard. ImageMagick snijdt vier cellen uit,
behoudt alpha en verankert de illustraties in de bestaande 320-eenhedenruimte.
"""
import json,subprocess,tempfile,re
from pathlib import Path
ROOT=Path(__file__).resolve().parents[4]
SRC=Path(__file__).resolve().parent
OUT=ROOT/'site/wiskunde/rekenhuis/assets/gaming-hybrid';OUT.mkdir(exist_ok=True)
(SRC/'png').mkdir(exist_ok=True)
bounds=json.loads((SRC/'ankers.json').read_text());manifest={}
for item,source in [('gaming-chair','stoel-alpha-bron.png'),('gaming-sofa','bank-bron.png')]:
 for r in range(4):
  key=f'{item}-{r}';b=bounds[key]
  with tempfile.TemporaryDirectory() as tmp:
   crop=Path(tmp)/'crop.png';resized=Path(tmp)/'resized.png'
   # Sources are 2170×725. Integer boundaries avoid pixel duplication.
   x0=2170*r//4;x1=2170*(r+1)//4
   cell=Path(tmp)/'cell.png'
   subprocess.run(['convert',str(SRC/source),'-crop',f'{x1-x0}x725+{x0}+0','+repage',str(cell)],check=True)
   # Ignore near-transparent generation noise only for bounding-box detection;
   # retain original alpha and antialiasing inside that box.
   geometry=subprocess.check_output(['convert',str(cell),'-alpha','extract','-threshold','30%','-trim','-format','%wx%h%O','info:'],text=True)
   subprocess.run(['convert',str(cell),'-crop',geometry,'+repage',str(crop)],check=True)
   subprocess.run(['convert',str(crop),'-resize',f'{round(b["w"]*2)}x{round(b["h"]*2)}',str(resized)],check=True)
   dims=subprocess.check_output(['identify','-format','%w %h',str(resized)],text=True).split();w,h=map(int,dims)
   x=round((160+b['x']+b['w']/2)*2-w/2);y=round((180+b['y']+b['h'])*2-h)
   png=SRC/'png'/f'{key}.png';webp=OUT/f'{key}.webp'
   subprocess.run(['convert','-size','640x640','xc:none',str(resized),'-geometry',f'+{x}+{y}','-composite',str(png)],check=True)
   subprocess.run(['convert',str(png),'-quality','88','-define','webp:alpha-quality=100',str(webp)],check=True)
   manifest[key]={'source':source,'cell':[x0,0,x1-x0,725],'technicalBounds':b,'destination':[x,y,w,h],'pngBytes':png.stat().st_size,'webpBytes':webp.stat().st_size}
(SRC/'extractie.json').write_text(json.dumps(manifest,indent=2)+'\n')
print('8 PNG + 8 WebP, 640 px, anker (320,360), logisch 320 px / (160,180)')
