"""Bewaar vernieuwde testbeelden en herstel uitsluitend door tests gewijzigde PNG's."""
from pathlib import Path
import subprocess,hashlib,json
root=Path(__file__).resolve().parents[3]
manifest=[]
allowed=('overdracht/rekenhuis-fase5g-1-beelden/','overdracht/rekenlab-bouwronde4e-integratie/','overdracht/rekenlab-taal-antwoordvormen/')
for name in subprocess.check_output(['git','diff','--name-only','-z'],cwd=root).decode().split('\0'):
 if not name or name.startswith('bronnen/rekenlab/bouwronde4f/') or name in ('bronnen/rekenlab/tests/browser-mobile.cjs','bronnen/rekenlab/tests/browser-ratios4b.cjs'):continue
 if not name.endswith('.png') or not name.startswith(allowed):
  raise SystemExit('Onverwachte bestaande wijziging: '+name)
 src=root/name;target=root/'bronnen/rekenlab/bouwronde4f/resultaten/beelden'/name
 target.parent.mkdir(parents=True,exist_ok=True);data=src.read_bytes();target.write_bytes(data)
 original=subprocess.check_output(['git','show','HEAD:'+name],cwd=root)
 manifest.append({'path':name,'testSha256':hashlib.sha256(data).hexdigest(),'originalSha256':hashlib.sha256(original).hexdigest()})
 src.write_bytes(original)
for name in subprocess.check_output(['git','ls-files','--others','--exclude-standard','-z'],cwd=root).decode().split('\0'):
 if not name or not name.startswith(allowed) or not name.endswith('.png'):continue
 src=root/name;target=root/'bronnen/rekenlab/bouwronde4f/resultaten/beelden'/name
 target.parent.mkdir(parents=True,exist_ok=True);data=src.read_bytes();target.write_bytes(data)
 manifest.append({'path':name,'testSha256':hashlib.sha256(data).hexdigest(),'originalSha256':None})
 src.unlink()
(root/'bronnen/rekenlab/bouwronde4f/resultaten/beelden-manifest.json').write_text(json.dumps(manifest,indent=2)+'\n')
print(len(manifest),'gewijzigde beelden bewaard; oorspronkelijke bytes hersteld')
