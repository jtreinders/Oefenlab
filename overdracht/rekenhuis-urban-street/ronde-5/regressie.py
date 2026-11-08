"""Bestaande Urban-suites, met uitvoer buiten eerdere overdrachten.
python3 .../regressie.py objects|rooms [firefox]
Firefox: muis i.p.v. touch; alle overige kamerasserties blijven gelijk.
"""
import sys,tempfile,shutil
from pathlib import Path
ROOT=Path(__file__).resolve().parents[3]
kind=sys.argv[1]
assert kind in ['objects','rooms']
name='browser-urban.py' if kind=='objects' else 'browser-urban-rooms.py'
path=ROOT/'bronnen/rekenhuis/tests'/name
out=Path(tempfile.mkdtemp(prefix='urban-'+kind+'-'))
source=path.read_text()
for round in ['3','4']:
 source=source.replace("OUT=ROOT/'overdracht/rekenhuis-urban-street/ronde-"+round+"'",'OUT=Path('+repr(str(out))+')')
if kind=='objects':shutil.copyfile(ROOT/'overdracht/rekenhuis-urban-street/ronde-3/aanzichten.html',out/'aanzichten.html')
if 'firefox' in sys.argv:
 source=source.replace("p.chromium.launch(executable_path=BROWSER,args=['--no-sandbox'])",'p.firefox.launch()')
 source=source.replace("p.chromium.launch(executable_path=os.environ.get('REKENHUIS_BROWSER','/usr/bin/chromium'),args=['--no-sandbox'])",'p.firefox.launch()')
 source=source.replace('has_touch=True','has_touch=False').replace('.tap()', '.click()')
 print('Firefox: muisbediening; geen touchclaim.',flush=True)
print('Suite:',name,'; tijdelijke beelden:',out,flush=True)
exec(compile(source,str(path),'exec'),{'__name__':'__main__','__file__':str(path)})
