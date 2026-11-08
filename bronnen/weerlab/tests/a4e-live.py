"""Reproduceerbare HTTPS-bestandsaudit; wijzigt hosting noch brondata."""
import argparse, concurrent.futures, hashlib, json, subprocess, time, urllib.request
from pathlib import Path
ROOT=Path(__file__).resolve().parents[3]
p=argparse.ArgumentParser();p.add_argument('--base',default='https://jtreinders.nl/');p.add_argument('--out',default='/tmp/weerlab-a4e-live.json');a=p.parse_args()
def check(path):
 rel=path.relative_to(ROOT/'site').as_posix();start=time.monotonic()
 try:
  with urllib.request.urlopen(a.base.rstrip('/')+'/'+rel,timeout=40) as r:body=r.read();status=r.status;url=r.url
  local=path.read_bytes();return dict(path=rel,status=status,url=url,seconds=round(time.monotonic()-start,3),bytes=len(body),sha256=hashlib.sha256(body).hexdigest(),local_sha256=hashlib.sha256(local).hexdigest(),equal=body==local)
 except Exception as e:return dict(path=rel,error=str(e))
paths=sorted((ROOT/'site/aardrijkskunde/weerlab').rglob('*'));paths=[p for p in paths if p.is_file()]
with concurrent.futures.ThreadPoolExecutor(max_workers=4) as pool:rows=list(pool.map(check,paths))
result=dict(main=subprocess.check_output(['git','rev-parse','HEAD'],cwd=ROOT,text=True).strip(),utc=time.strftime('%Y-%m-%dT%H:%M:%SZ',time.gmtime()),base=a.base,files=rows)
Path(a.out).write_text(json.dumps(result,indent=2)+'\n');print(json.dumps(dict(files=len(rows),equal=sum(r.get('equal',False) for r in rows),different=[r['path'] for r in rows if r.get('equal') is False],errors=[r for r in rows if 'error'in r]),indent=2))
