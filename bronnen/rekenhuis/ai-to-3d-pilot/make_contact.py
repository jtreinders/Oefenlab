"""Compose unaltered render tiles on a light background. Requires Pillow."""
import argparse
from pathlib import Path
from PIL import Image, ImageDraw
p=argparse.ArgumentParser()
p.add_argument('directory',type=Path)
p.add_argument('--baseline',type=Path)
p.add_argument('--reference',type=Path)
a=p.parse_args()
def row(folder):
    canvas=Image.new('RGB',(2560,680),'#eef1f5')
    draw=ImageDraw.Draw(canvas)
    for i in range(4):
        with Image.open(folder/f'bed-view-{i}.png') as im:
            canvas.paste(im,(640*i,40),im)
        draw.text((640*i+20,15),f'{i}: {i*90} graden',fill='#16233b')
    return canvas
row(a.directory).save(a.directory/'contact-sheet.png')
if a.baseline:
    comparison=Image.new('RGB',(2560,1360),'#eef1f5')
    comparison.paste(row(a.baseline),(0,0))
    comparison.paste(row(a.directory),(0,680))
    comparison.save(a.directory/'before-after.png')
if a.reference:
    comparison=Image.new('RGB',(1280,680),'#eef1f5')
    draw=ImageDraw.Draw(comparison)
    for i,path in enumerate((a.reference,a.directory/'bed-view-1.png')):
        with Image.open(path) as im:
            im=im.convert('RGBA')
            im.thumbnail((640,640))
            comparison.paste(im,(640*i+(640-im.width)//2,40+(640-im.height)//2),im)
    draw.text((20,15),'AI-hoofdbeeld PR #394',fill='#16233b')
    draw.text((660,15),'Procedurele 3D-reconstructie PR #398',fill='#16233b')
    comparison.save(a.directory/'reference-comparison.png')
