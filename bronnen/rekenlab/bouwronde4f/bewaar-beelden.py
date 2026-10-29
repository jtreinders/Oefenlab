"""Bewaar vernieuwde testbeelden en herstel uitsluitend door tests gewijzigde PNG's."""
from pathlib import Path
import subprocess,hashlib,json
root=Path(__file__).resolve().parents[3]
manifest=[]
for name in subprocess.check_output(['git','diff','--name-only','-z'],cwd=root).decode().split('\0'):
 if not name:continue
 if not name.endswith('.png') or not name.startswith('overdracht/'):
  raise SystemExit('Onverwachte bestaande wijziging: '+name)
 src=root/name;target=root/'bronnen/rekenlab/bouwronde4f/resultaten/beelden'/name
 target.parent.mkdir(parents=True,exist_ok=True);data=src.read_bytes();target.write_bytes(data)
 original=subprocess.check_output(['git','show','HEAD:'+name],cwd=root)
 manifest.append({'path':name,'testSha256':hashlib.sha256(data).hexdigest(),'originalSha256':hashlib.sha256(original).hexdigest()})
 src.write_bytes(original)
(root/'bronnen/rekenlab/bouwronde4f/resultaten/beelden-manifest.json').write_text(json.dumps(manifest,indent=2)+'\n')
print(len(manifest),'gewijzigde beelden bewaard; oorspronkelijke bytes hersteld')
