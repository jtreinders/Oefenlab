"""Directe AI-pixels -> vier WebP-aanzichten + resolvermetadata. Geen speldata wijzigen.
Specpaden relatief aan repositoryroot. Gebruik --check voor bytevergelijking.
"""
import argparse, hashlib, json, math, subprocess
from pathlib import Path
from PIL import Image, ImageFilter, ImageOps
ROOT=Path(__file__).resolve().parents[3]
def build(spec_path, check=False):
 spec=json.loads(Path(spec_path).read_text())
 contracts=json.loads(subprocess.check_output(['node',str(ROOT/'bronnen/rekenhuis/productie/catalog.mjs'),str(ROOT)]))
 catalog={i['id']:i for i in contracts['items']}
 output=ROOT/spec['output']; results={}; hashes={}; exports={}
 def source(view):
  p=ROOT/view['source']; hashes[view['source']]=hashlib.sha256(p.read_bytes()).hexdigest()
  im=Image.open(p).convert('RGBA')
  if 'crop' in view: im=im.crop(tuple(view['crop']))
  a=im.getchannel('A')
  if view.get('erode',0): a=a.filter(ImageFilter.MinFilter(2*view['erode']+1))
  low=view.get('alphaLow',0); high=view.get('alphaHigh',255)
  if not 0<=low<high<=255: raise ValueError('alphaLow < alphaHigh vereist')
  a=a.point(lambda n: max(0,min(255,round((n-low)*255/(high-low)))))
  im.putalpha(a)
  bounds=a.point(lambda n:255 if n>view.get('trimThreshold',16) else 0).getbbox()
  if not bounds: raise ValueError('Lege alpha: '+str(p))
  im=im.crop(bounds)
  if view.get('mirror'): im=ImageOps.mirror(im)
  im.thumbnail((640,640),Image.Resampling.LANCZOS)
  return im
 for id,entry in spec['items'].items():
  if id not in catalog: raise ValueError('Onbekend catalogus-ID: '+id)
  item=catalog[id]; results[id]=[]
  if len(entry['views'])!=4: raise ValueError(id+': precies vier richtingen nodig')
  for r,view in enumerate(entry['views']):
   im=source(view); width=entry['width']; height=width*im.height/im.width
   w,d=(item['depth'],item['width']) if r%2 else (item['width'],item['depth'])
   anchor=view.get('anchor',{'x':width/2-20*(w-d),'y':height-(20*(w+d)-entry.get('contactInset',5))})
   if not all(math.isfinite(v) for v in [width,height,*anchor.values()]) or width<=0: raise ValueError('Ongeldige geometrie')
   if im.getchannel('A').getextrema()!=(0,255):
    # Een strak getrimd rechthoekig kleed kan op iedere pixel dekkend zijn.
    if item['layer']!='floor': raise ValueError(id+': alpha mist transparante buitenruimte of dekkend object')
   import io
   data=io.BytesIO();im.save(data,format='WEBP',lossless=True,method=6)
   name=f'{id}-{r}.webp';exports[output/name]=data.getvalue()
   results[id].append({'href':str((output/name).relative_to(ROOT/'site/wiskunde/rekenhuis')),'size':{'width':width,'height':height},'anchor':anchor,'source':view['source'],'mirrored':bool(view.get('mirror')),'footprint':[w,d],'material':entry['material']})
 for name,v in spec.get('materials',{}).items():
  im=source(v).convert('RGB');import io
  data=io.BytesIO();im.save(data,format='WEBP',lossless=True,method=6);exports[output/f'{name}.webp']=data.getvalue()
 manifest={'method':'direct-ai-hybrid-v1','sources':hashes,'limitations':spec['limitations'],'views':results,'exports':{str(p.relative_to(ROOT)):hashlib.sha256(b).hexdigest() for p,b in exports.items()}}
 exports[output/'manifest.json']=(json.dumps(manifest,indent=2)+'\n').encode()
 exports[ROOT/spec['module']]=('// Gegenereerd door bronnen/rekenhuis/productie/build.py.\nexport const '+spec['export']+'='+json.dumps(results,separators=(',',':'))+';\n').encode()
 for p,data in exports.items():
  if check:
   if not p.exists() or p.read_bytes()!=data: raise ValueError('Export niet actueel: '+str(p))
  else: p.parent.mkdir(parents=True,exist_ok=True);p.write_bytes(data)
 print(f'{len(results)} artikelen, {len(exports)} bestanden '+('bytegelijk' if check else 'geëxporteerd'))
if __name__=='__main__':
 ap=argparse.ArgumentParser();ap.add_argument('spec');ap.add_argument('--check',action='store_true');a=ap.parse_args();build(a.spec,a.check)
