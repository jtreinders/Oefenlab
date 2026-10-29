"""Geen historische fixture, productiebron of andere bestaande file mag wijzigen."""
from pathlib import Path
import subprocess,hashlib,json
root=Path(__file__).resolve().parents[3];own='bronnen/rekenlab/bouwronde4g/'
changed=subprocess.check_output(['git','diff','HEAD','--name-only','-z'],cwd=root).decode().split('\0')
assert all(not p or p.startswith(own) for p in changed),changed
manifest={}
for name in subprocess.check_output(['git','ls-files','-z'],cwd=root).decode().split('\0'):
 if not name or name.startswith(own):continue
 data=(root/name).read_bytes();original=subprocess.check_output(['git','show','HEAD:'+name],cwd=root)
 assert data==original,name
 if name.startswith(('site/wiskunde/rekenlab/','site/wiskunde/rekenhuis/','bronnen/rekenhuis/','bronnen/rekenlab/tests/fixtures/')):manifest[name]=hashlib.sha256(data).hexdigest()
from_version=(root/'site/wiskunde/rekenlab/versions.mjs').read_text()
assert "generatorVersion='2.8.0'" in from_version
(root/own/'resultaten/behoud.json').write_text(json.dumps({'baseline':'8d059caeac7c1fd80e28b7d78efc2c528bfc412c','allExistingTrackedFilesUnchanged':True,'fingerprints':manifest},indent=2)+'\n')
print('Alle bestaande bestanden bytegelijk; productie 2.8.0;',len(manifest),'app-/Rekenhuis-/fixturehashes')
