"""Inventariseer versiebeheerde beeldbestanden én ingebouwde base64-beelden."""
import argparse, base64, collections, hashlib, json, re, subprocess
from pathlib import Path
root=Path(__file__).resolve().parents[2]
p=argparse.ArgumentParser();p.add_argument('--uit',default='work/afbeeldingen/inventaris.json');args=p.parse_args()
catalogus=json.loads((root/'site/img/catalogus/afbeeldingen.json').read_text())
files=[];embedded=collections.defaultdict(list);hashes=collections.defaultdict(list)
for filename in subprocess.check_output(['git','ls-files'],cwd=root,text=True).splitlines():
 path=root/filename
 if not path.is_file():continue
 if path.suffix.lower() in {'.png','.jpg','.jpeg','.webp','.gif','.svg','.avif','.glb','.gltf','.obj'}:
  digest=hashlib.sha256(path.read_bytes()).hexdigest();hashes[digest].append(filename)
  files.append({'pad':filename,'bytes':path.stat().st_size,'sha256':digest,
    'catalogus_ids':[a['id'] for a in catalogus if 'site/'+a['pad']==filename]})
 elif path.suffix.lower() in {'.html','.js','.mjs','.css','.json'}:
  text=path.read_text(errors='replace')
  for match in re.finditer(r'data:image/[a-zA-Z0-9+.-]+;base64,([A-Za-z0-9+/=]+)',text):
   try:digest=hashlib.sha256(base64.b64decode(match[1],validate=True)).hexdigest()
   except ValueError:continue
   embedded[digest].append({'pad':filename,'regel':text.count('\n',0,match.start())+1})
result={'bestanden':files,'byte_identieke_groepen':[ps for ps in hashes.values() if len(ps)>1],
 'ingebouwde_beelden':[{'sha256':h,'verwijzingen':refs} for h,refs in embedded.items()],
 'catalogus_aantal':len(catalogus),'catalogus_statussen':dict(collections.Counter(a['status'] for a in catalogus)),
 'catalogus_ontbreekt':[a['pad'] for a in catalogus if not (root/'site'/a['pad']).is_file()]}
target=root/args.uit;target.parent.mkdir(exist_ok=True,parents=True)
target.write_text(json.dumps(result,ensure_ascii=False,indent=2)+'\n')
print(len(files),'beeldbestanden;',len(embedded),'unieke ingebouwde beelden;',len(result['byte_identieke_groepen']),'groepen identieke bestanden')
