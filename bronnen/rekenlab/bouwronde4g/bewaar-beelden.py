"""Herstel alleen door de bestaande browserproeven gewijzigde historische PNG's.
Nieuwe bytes worden buiten de repository bewaard; hashes blijven bij het verslag.
Weiger elke onverwachte bronwijziging buiten deze bronronde.
"""
from pathlib import Path
import subprocess,json,hashlib
root=Path(__file__).resolve().parents[3];out=root/'bronnen/rekenlab/bouwronde4g/resultaten'
archive=Path('/tmp/rekenlab-4g-browserbeelden');manifest=[]
allowed=('overdracht/rekenhuis-fase5c-beelden/','overdracht/rekenhuis-fase5g-1-beelden/','overdracht/rekenlab-bouwronde4e-integratie/','overdracht/rekenlab-taal-antwoordvormen/')
for name in subprocess.check_output(['git','diff','--name-only','-z'],cwd=root).decode().split('\0'):
 if not name or name.startswith('bronnen/rekenlab/bouwronde4g/'):continue
 if not name.endswith('.png') or not name.startswith(allowed):raise SystemExit('Onverwachte wijziging: '+name)
 src=root/name;data=src.read_bytes();dest=archive/name;dest.parent.mkdir(parents=True,exist_ok=True);dest.write_bytes(data)
 original=subprocess.check_output(['git','show','HEAD:'+name],cwd=root)
 manifest.append({'path':name,'testSha256':hashlib.sha256(data).hexdigest(),'originalSha256':hashlib.sha256(original).hexdigest()});src.write_bytes(original)
for name in subprocess.check_output(['git','ls-files','--others','--exclude-standard','-z'],cwd=root).decode().split('\0'):
 if not name or not name.startswith(allowed) or not name.endswith('.png'):continue
 src=root/name;data=src.read_bytes();dest=archive/name;dest.parent.mkdir(parents=True,exist_ok=True);dest.write_bytes(data)
 manifest.append({'path':name,'testSha256':hashlib.sha256(data).hexdigest(),'originalSha256':None});src.unlink()
(out/'beelden-manifest.json').write_text(json.dumps(manifest,indent=2)+'\n')
print(len(manifest),'testbeelden buiten repository bewaard; historische bytes hersteld')
