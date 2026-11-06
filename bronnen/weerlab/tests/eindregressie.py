"""Bestaande Weerlab-browserproeven, uitsluitend op expliciet verzoek.
Schrijft historische screenshots niet opnieuw; resultaat in /tmp/weerlab-eindregressie.
"""
from pathlib import Path
import subprocess,sys,os
ROOT=Path(__file__).resolve().parents[3]
OUT=Path(os.environ.get('WEERLAB_REGRESSIE_OUT','/tmp/weerlab-eindregressie'));OUT.mkdir(parents=True,exist_ok=True)
driver='''from pathlib import Path
import sys
root=Path.cwd();mode=sys.argv[1];out=sys.argv[2]
if mode=='wereld':
 p=root/'bronnen/weerlab/tests/wereld-browser.py'
 bron=p.read_text().replace('overdracht/weerlab/fase-a4a/screenshots',out+'/wereld/screenshots')
else:
 p=root/'bronnen/weerlab/tests/regressie-a4a.py'
 bron=p.read_text().replace('overdracht/weerlab/fase-a4a/regressie/',out+'/')
 sys.argv=[str(p),mode]
exec(compile(bron,str(p),'exec'),{'__file__':str(p),'__name__':'__main__'})
'''
for mode in ['normaal','proef','a3','a31','wereld']:
 with (OUT/(mode+'.log')).open('w') as log:
  r=subprocess.run([sys.executable,'-c',driver,mode,str(OUT)],cwd=ROOT,stdout=log,stderr=subprocess.STDOUT)
 print(mode,'geslaagd' if r.returncode==0 else 'MISLUKT',flush=True)
 if r.returncode:raise SystemExit(r.returncode)
