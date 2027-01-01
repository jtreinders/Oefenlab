"""Offline-only reproducible, hash-gated candidate builder for #2979. No publication."""
import argparse,gzip,hashlib,json
from pathlib import Path
srcsha="b0816f75c2057d8afc5955a9e1af25f56c8face06906877efcec284a1f59154d"
outsha="28b2df2840a86b95913a30064d8db3abb165152533d940facd66fec9b576cf1b"
p=argparse.ArgumentParser(description=__doc__);p.add_argument('bron',type=Path);p.add_argument('kandidaat',type=Path);a=p.parse_args()
def sha(b):return hashlib.sha256(b).hexdigest()
raw=a.bron.read_bytes()
if sha(raw)!=srcsha:raise SystemExit('Onbekende basis; geen wijziging')
d=json.loads(gzip.decompress(raw));ids=[i for i,x in enumerate(d) if x['naam']=='Koninklijk Paleis']
if len(d)!=37 or len(ids)!=1:raise SystemExit('Onverwacht objectregister')
i=ids[0];o=d[i]
if (o['x'],o['y'],len(o['weg']))!=(-63,419,1):raise SystemExit('Onverwacht object/masker')
new=d[:i]+d[i+1:];res=gzip.compress(json.dumps(new,separators=(',',':'),ensure_ascii=False).encode(),mtime=0)
if len(new)!=36 or len(res)!=2127103 or sha(res)!=outsha:raise SystemExit('Kandidaat niet byte-identiek; stop')
if a.kandidaat.resolve()==a.bron.resolve() or a.kandidaat.exists():raise SystemExit('Gebruik nieuw, afzonderlijk kandidaatpad')
a.kandidaat.write_bytes(res)
print(json.dumps(dict(schema='dam-fallback-source-build-proof-v1',status='PASS',before=srcsha,after=outsha,beforeObjects=37,afterObjects=36,bytes=len(res))))
