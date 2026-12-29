#!/usr/bin/env python3
"""Bind exactly #2834 reviewed art build to a deterministic column-face policy.
Ordinary colours rotate per column; about 1/12 faces are rare Speelhal.
The frozen single Amsterdam object yields exactly the reviewed demo order,
without a production demo override. The output remains a private proof.
"""
import argparse,hashlib,importlib.util
from pathlib import Path
KEYS=('oefen-licht','oefen-donker','oefen-ontdek');ID='G0363.1ac4385eb5864315a35d106b4bcef398'
AUTHOR_SHA='0b4d17c9e2644b0a5ca73766646cd6fff9b469fdf4e24ae12f982b29cd344b65'
def sha(s):return hashlib.sha256(s).hexdigest()
def variant(stable_id,face):
    n=int(sha(('oefenlab-poster-v1:'+stable_id+':'+str(face)).encode())[:8],16);offset=int(sha(('oefenlab-poster-v1:'+stable_id).encode())[:8],16)
    return 'speelhal' if n%12==0 else KEYS[(offset+face)%3]
def verify_policy():
    faces=tuple(variant(ID,i) for i in range(3))
    if faces!=('speelhal','oefen-licht','oefen-donker'):raise ValueError('Frozen face proof changed')
    return faces
if __name__=='__main__':
    p=argparse.ArgumentParser();p.add_argument('--author-source',type=Path,required=True);p.add_argument('--art',type=Path,required=True);p.add_argument('--basis',type=Path,required=True);p.add_argument('--out',type=Path,required=True);a=p.parse_args()
    if sha(a.author_source.read_bytes())!=AUTHOR_SHA:raise ValueError('Exact #2834 author proof missing')
    spec=importlib.util.spec_from_file_location('bron_2834',a.author_source);mod=importlib.util.module_from_spec(spec);spec.loader.exec_module(mod)
    if tuple(mod.FACES)!=verify_policy():raise ValueError('Source preview and deterministic placement differ')
    mod.main(a.art,a.basis,a.out)
