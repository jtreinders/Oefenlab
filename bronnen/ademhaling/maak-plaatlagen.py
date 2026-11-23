"""Splitst de opgeschoonde LadyofHats-tekening in lagen (achtergrond, longen, middenrif) en rendert ze."""
import xml.etree.ElementTree as ET, subprocess, io, sys
from PIL import Image
NS='{http://www.w3.org/2000/svg}'
ET.register_namespace('','http://www.w3.org/2000/svg'); ET.register_namespace('xlink','http://www.w3.org/1999/xlink')
SRC, UIT = sys.argv[1], sys.argv[2]
LONG = set(range(13, 81)) | {101,102,103,104,105,106,107,108,109,110,111,112,113,114}
MIDDENRIF = {118, 119}
WEG = {0, 1, 217, 218, 219, 220, 221, 222}
VB = (30, 44, 535, 661); B = 1070
def laag(keep):
    t = ET.parse(SRC); r = t.getroot()
    kids = [e for e in r if e.tag != NS+'defs']
    for i, e in enumerate(kids):
        if i not in keep: r.remove(e)
    b = io.BytesIO(); t.write(b)
    s = 2400/595.2756
    png = subprocess.run(['rsvg-convert','-w','2400'], input=b.getvalue(), capture_output=True).stdout
    im = Image.open(io.BytesIO(png)).convert('RGBA')
    box = [round(VB[0]*s), round(VB[1]*s), round((VB[0]+VB[2])*s), round((VB[1]+VB[3])*s)]
    return im.crop(box).resize((B, round(B*VB[3]/VB[2])), Image.LANCZOS)
n = 223
alle = set(range(n))
lagen = {'achter': alle - LONG - MIDDENRIF - WEG, 'longen': LONG, 'middenrif': MIDDENRIF}
for naam, keep in lagen.items():
    im = laag(keep)
    im.save(f'{UIT}/ana-{naam}.webp', 'WEBP', quality=86, method=6)
    im.save(f'{UIT}/ana-{naam}.png')
    print(naam, im.size)
