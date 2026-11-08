from pathlib import Path
from PIL import Image,ImageDraw
p=Path(__file__).resolve().parents[1];sheet=Image.new('RGB',(1280,930),'#f3f6fb');d=ImageDraw.Draw(sheet)
for row,obj in enumerate(['chair','desk','bed']):
 for col,(route,title)in enumerate([('ai','AI beeldreferentie'),('hybrid','AI + 3D-referentie')]):
  x,y=col*640,row*310;d.text((x+12,y+6),obj+' — '+title,fill='black')
  for v in range(4):
   im=Image.open(p/'assets'/f'{route}-{obj}-{v}.png').convert('RGBA').crop((150,130,490,450));im.thumbnail((155,250));sheet.paste(im,(x+v*160+(160-im.width)//2,y+40),im);d.text((x+v*160+8,y+275),f'{v}: {v*90} gevraagd',fill='black')
sheet.save(p/'comparison-contact.png')
