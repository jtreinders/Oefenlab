from PIL import Image, ImageDraw, ImageFont
from pathlib import Path
P=Path(__file__).resolve().parents[1]
font=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',22)
sheet=Image.new('RGB',(1600,1160),'#f8f2e8'); d=ImageDraw.Draw(sheet)
room=Image.open(P/'references/style-room.png').convert('RGBA');room.thumbnail((1540,680));sheet.paste(room,((1600-room.width)//2,40),room)
for n,(f,label) in enumerate([('sofa','sofa · 2 × 1'),('desk','desk · 2 × 1'),('pc','gaming-pc · 1 × 1')]):
 im=Image.open(P/f'references/{f}-main.png').convert('RGBA');im=im.crop(im.getbbox());im.save(P/f'references/{f}-main-crop.png');im.thumbnail((490,330));x=20+n*530
 sheet.paste(im,(x+(490-im.width)//2,760+(330-im.height)//2),im);d.text((x+15,1110),label,fill='#153c47',font=font)
sheet.save(P/'references/phase-a-contact.png')
revision=P/'references/style-arcade-revision.png'
if revision.exists():
 d.rectangle((0,0,1600,720),fill='#f8f2e8');room=Image.open(revision).convert('RGBA');room.thumbnail((1540,680));sheet.paste(room,((1600-room.width)//2,40),room)
 sheet.save(P/'references/phase-a-arcade-contact.png')
