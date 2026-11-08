"""Adapted generic checks from #393 validate_assets.py; chair-specific rules removed.
Source original retained in reference/validate_assets.py and sources.json.
"""
from pathlib import Path
from PIL import Image
import json,hashlib
P=Path(__file__).resolve().parents[1];m=json.loads((P/'manifest.json').read_text())
for e in m['assets']:
 f=P/e['file'];im=Image.open(f).convert('RGBA');a=im.getchannel('A')
 assert im.size==tuple(e['size'])==(640,640)
 assert hashlib.sha256(f.read_bytes()).hexdigest()==e['sha256']
 assert hashlib.sha256(im.tobytes()).hexdigest()==e['rgbaSha256']
 assert list(a.point(lambda x:255 if x>=77 else 0).getbbox())==e['bboxAlpha30']
 assert a.getextrema()==(0,255) and im.info.get('icc_profile')
 for b in [(0,0,640,2),(0,638,640,640),(0,0,2,640),(638,0,640,640)]:assert a.crop(b).getextrema()==(0,0),f
for f in (P/'assets').glob('*.png'):
 a=Image.open(f).convert('RGBA');b=Image.open(f.with_suffix('.webp')).convert('RGBA')
 assert a.getchannel('A').tobytes()==b.getchannel('A').tobytes()
 assert all(x==y for x,y in zip(a.get_flattened_data(),b.get_flattened_data()) if x[3]>0)
for route in ['ai','hybrid','base']:
 for obj in ['chair','desk','bed']:
  es=[e for e in m['assets'] if e['route']==route and e['object']==obj and e['file'].endswith('.png')];assert sorted(e['view']for e in es)==[0,1,2,3];assert len({e['rgbaSha256']for e in es})==4
result=dict(passed=True,assets=len(m['assets']),checks=['file and decoded SHA','bbox alpha 30%','640x640','full transparent border','nonempty alpha','embedded sRGB','lossless visible RGBA WebP','four unique views'],semanticAcceptance=False,remaining=['AI geometric pivot','exact quarter-turns','physical scale','part identity'])
(P/'measurements/validation.json').write_text(json.dumps(result,indent=2));print(json.dumps(result))
