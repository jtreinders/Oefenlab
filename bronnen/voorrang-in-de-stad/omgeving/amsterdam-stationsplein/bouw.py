"""One verified tile, one source-backed BAG solid replacement. No publication.
Original pak.py p2 stream contract: append raw (mode=0) arrays and indices,
retain every old payload byte, texture and untouched bundle member. Source
triangulation follows Amsterdam blok3.py including explicit ceiling face.
"""
import argparse,collections,copy,gzip,hashlib,json,math,struct,sys
from pathlib import Path
import mapbox_earcut as ec
import numpy as np
ID='0363100012178503'; ORIGIN=np.array([121500.,487000.,0.]); CENTER=np.array([125.,1125.,0.]); EXPECTED='3cf8a4d8f107b2254b8142b091154637645952a9d24b8a973c8461d142e21edc'
sha=lambda x:hashlib.sha256(x).hexdigest()
SOURCE_ARCHIVE='c5b5d4e56e2ffa49a4ffa4fbe894187ad25f59294350904ea304570599ae44a1'
SOURCE_CURRENT='6d40a87193cd2ab0ee1a1c0886d4b017fade3652733a173cbab66327eb5f00f2'
def get_source(path):
 d=json.loads(path.read_text());f=next(f for f in d['features'] if f['id'].endswith(ID));t=d['metadata']['transform'];V=np.array(f['vertices'])*t['scale']+t['translate']; faces=[]
 for co in f['CityObjects'].values():
  for g in co.get('geometry',[]):
   if g['lod']!='2.2':continue
   assert g['type']=='Solid'
   for shell,sv in zip(g['boundaries'],g['semantics']['values']):
    for face,s in zip(shell,sv):faces.append((g['semantics']['surfaces'][s]['type'],[V[r] for r in face]))
 return faces

def decode(v,b,typ):
 o,n,*rest=v;dt=np.dtype(typ);size=dt.itemsize
 if not rest or not rest[1]:return np.frombuffer(b,dtype=dt,count=n,offset=o).copy()
 st,mode,s=rest;w=np.zeros(n,dtype=np.int64);src=np.frombuffer(b,np.uint8,count=n*size,offset=o)
 if mode==2:
  r=n//s
  for c in range(s):
   for l in range(size):w[c::s]+=src[(c*size+l)*r:(c*size+l+1)*r].astype(np.int64)*(256**l)
 else:
  for l in range(size):w+=src[l*n:(l+1)*n].astype(np.int64)*(256**l)
 if mode==3:
  h=0;a=np.empty(n,dtype=dt)
  for i,q in enumerate(w):a[i]=h-q;h+=int(q==0)
  return a
 d=np.where(w%2,-(w+1)//2,w//2);a=np.empty(n,dtype=np.int64)
 for i,q in enumerate(d):a[i]=(q+(a[i-st] if i>=st else 0))%2**(8*size)
 return a.astype(dt)

def soup(v,b):
 p=decode(v[0],b,'<i2').reshape(-1,3);ix=decode(v[1],b,'<u4' if v[2] else '<u2');return p[ix].reshape(-1,3,3)

def component_from_bundle(orig):
 n,=struct.unpack_from('<I',orig); arrays=[]
 for k in range(n):
  i,j,o,l=struct.unpack_from('<hhII',orig,4+12*k)
  if (i,j)!=(5,7):continue
  b=orig[o:o+l];g,imlen=struct.unpack_from('<II',b);raw=gzip.decompress(b[8:8+g]);hl,=struct.unpack_from('<I',raw);h=json.loads(raw[4:4+hl]);payload=raw[(4+hl+3)&~3:];sub=next(s for s in h['subs'] if s['c']==[125,1125]);assert h['p']==2
  for ty in ('gevel','muur','dak'):
   for idx,V in enumerate(soup(sub[ty],payload)):
    arrays.append((ty,idx,V))
  break
 assert arrays
 vertices=collections.defaultdict(set)
 for i,(_,_,v) in enumerate(arrays):
  for p in v:vertices[tuple(p)].add(i)
 def connected(seed):
  start=next(i for i,(ty,idx,V) in enumerate(arrays) if ty=='gevel' and idx==seed);seen={start};todo=[start]
  while todo:
   j=todo.pop()
   for p in arrays[j][2]:
    for i in vertices[tuple(p)]-seen:seen.add(i);todo.append(i)
  return seen
 group=connected(179);assert group==connected(229) and len(group)==329;assert collections.Counter(arrays[i][0] for i in group)=={'gevel':62,'muur':141,'dak':126}
 return [{'type':ty,'tri':idx,'V':(V/100+ORIGIN+CENTER).tolist()} for i,(ty,idx,V) in enumerate(arrays) if i in group]

def build(base,archive,current,component,out,report):
 assert out.resolve()!=base.resolve() and report.resolve()!=base.resolve() and out.resolve()!=report.resolve(),'no overwrite of baseline';orig=base.read_bytes();assert sha(orig)==EXPECTED,'guard sha';assert sha(archive.read_bytes())==SOURCE_ARCHIVE and sha(current.read_bytes())==SOURCE_CURRENT,'source sha guard';n,=struct.unpack_from('<I',orig);members=[]
 for k in range(n):
  i,j,o,l=struct.unpack_from('<hhII',orig,4+12*k);members.append((i,j,orig[o:o+l]))
 before=[(i,j,sha(b)) for i,j,b in members]; comp=component_from_bundle(orig);
 if component is not None:
  supplied=json.loads(component.read_text());assert {(t['type'],t['tri']) for t in supplied}=={(t['type'],t['tri']) for t in comp}
 old=np.array([v for t in comp for v in t['V']]); oldv=np.unique(old,axis=0); arch=np.unique(np.vstack([r for t,R in get_source(archive) if t!='GroundSurface' for r in R]),axis=0);match=[]
 for v in oldv:
  vs=arch[np.max(np.abs(arch[:,:2]-v[:2]),axis=1)<.021]
  d=sorted([v[2]-q[2] for q in vs],key=lambda q:abs(q+1.227))
  assert d and abs(d[0]+1.227)<.012,('unmatched original vertex',v.tolist());match.append(d[0])
 zoff=float(np.median(match));assert abs(zoff+1.227)<.005
 # Preserve old tile-origin correction, rather than flatten current terrain.
 new=collections.defaultdict(list);counts=collections.Counter(); dropped=0
 for ty,R0 in get_source(current):
  if ty=='GroundSurface':continue
  R=[r-ORIGIN-CENTER+[0,0,zoff] for r in R0];r=R[0];nr=np.cross(r,np.roll(r,-1,0)).sum(0);l=np.linalg.norm(nr)
  if l<.000001:continue
  nr/=l;ax=int(np.argmax(abs(nr)));keep=[k for k in range(3) if k!=ax];al=np.vstack(R);t=ec.triangulate_float64(al[:,keep],np.cumsum([len(q) for q in R]).astype(np.uint32)).reshape(-1,3)
  tr=al[t];fl=(np.cross(tr[:,1]-tr[:,0],tr[:,2]-tr[:,0])@nr)<0;tr[fl]=tr[fl][:,[0,2,1]]
  # Builder uses centimetre quantization; explicitly discard zero-area after quantization.
  q=np.round(tr*100).astype(np.int64);valid=np.linalg.norm(np.cross(q[:,1]-q[:,0],q[:,2]-q[:,0]),axis=1)>0;dropped+=int((~valid).sum());q=q[valid];tr=tr[valid];counts[ty]+=len(q)
  assert np.max(np.abs(q))<32000
  if ty=='RoofSurface':new['dak'].extend([(v,None,None) for v in q]);continue
  hh=np.array([-nr[1],nr[0],0.]);hh/=np.linalg.norm(hh) or 1.;a0=al@hh;lo,br=a0.min(),np.ptp(a0);top=al[:,2].max();u=tr@hh-lo;vol=top>3.6 and br>2.2 and ty!='OuterCeilingSurface';u=u/br*max(1,round(br/3))/4 if vol else u/2.4
  # Ceiling rendered as plain low-detail masonry (no false windows), existing material.
  new['gevel' if vol else 'muur'].extend([(v,np.round(w*400).astype(np.int64),4) for v,w in zip(q,u)])
 assert counts['OuterCeilingSurface']>0
 replaced=False;removed=collections.Counter();added=collections.Counter();newmembers=[];decoded_meta={}
 for i,j,b in members:
  if (i,j)!=(5,7):newmembers.append((i,j,b));continue
  assert not replaced;replaced=True;g,imglen=struct.unpack_from('<II',b);raw=gzip.decompress(b[8:8+g]);im=b[8+g:8+g+imglen];assert 8+g+imglen==len(b);hl,=struct.unpack_from('<I',raw);h=json.loads(raw[4:4+hl]); off=(4+hl+3)&~3;payload=raw[off:];assert h['p']==2;oldh=copy.deepcopy(h);sub=next(s for s in h['subs'] if s['c']==[125,1125]);buf=bytearray(payload);assert len(buf)%4==0
  def put(a,typ):
   a=np.array(a,dtype=typ).ravel();o=len(buf);buf.extend(a.tobytes());buf.extend(b'\0'*(-len(buf)%4));return [o,len(a)]
  for k in ('gevel','muur','dak'):
   v=sub[k];P=soup(v,payload);U=decode(v[3],payload,'<i2').reshape(-1,3) if k!='dak' else None;C=decode(v[4],payload,'u1') if k!='dak' else None;ix={t['tri'] for t in comp if t['type']==k};assert ix
   for t in (t for t in comp if t['type']==k):assert np.array_equal(P[t['tri']],np.round((np.array(t['V'])-ORIGIN-CENTER)*100).astype(np.int64)),('geometry guard',k,t['tri'])
   keep=[u for u in range(len(P)) if u not in ix];removed[k]=len(ix);added[k]=len(new[k]);NP=np.concatenate([P[keep],np.stack([v for v,_,_ in new[k]])]);V,NI=np.unique(NP.reshape(-1,3),axis=0,return_inverse=True);assert len(V)<65535
   desc=[put(V,'<i2'),put(NI,'<u2'),0]
   if k!='dak':
    NU=np.concatenate([U[keep],np.stack([v for _,v,_ in new[k]])]);NC=np.concatenate([C[keep],np.array([v for _,_,v in new[k]])]);desc += [put(NU,'<i2'),put(NC,'u1')]
    assert np.array_equal(NU[:len(keep)],U[keep]) and np.array_equal(NC[:len(keep)],C[keep])
   sub[k]=desc;assert np.array_equal(soup(desc,buf)[:len(keep)],P[keep]);decoded_meta[k]={'untouched_triangles':len(keep),'removed':len(ix),'added':len(new[k])}
  # Header outside the three arrays unchanged, every old payload byte and texture exact.
  o=next(s for s in oldh['subs'] if s['c']==[125,1125]);o.update({k:sub[k] for k in ('gevel','muur','dak')});assert oldh==h and bytes(buf[:len(payload)])==payload
  hd=json.dumps(h,separators=(',',':')).encode();newraw=struct.pack('<I',len(hd))+hd+b'\0'*(-(4+len(hd))%4)+buf;ng=gzip.compress(newraw,9,mtime=0);newmembers.append((i,j,struct.pack('<II',len(ng),len(im))+ng+im));
 assert replaced
 hdr=struct.pack('<I',n);offset=4+12*n;B=bytearray()
 for i,j,b in newmembers:hdr+=struct.pack('<hhII',i,j,offset+len(B),len(b));B.extend(b);B.extend(b'\0'*(-len(B)%4))
 newbundle=hdr+B;out.parent.mkdir(parents=True,exist_ok=True);out.write_bytes(newbundle)
 result={'source':ID,'archive_sha':sha(archive.read_bytes()),'current_sha':sha(current.read_bytes()),'base_sha':sha(orig),'candidate_sha':sha(newbundle),'old_bytes':len(orig),'new_bytes':len(newbundle),'original_vertex_match':len(oldv),'source_to_game_z_m':zoff,'replaced_members':[[5,7]],'before_members':before,'after_members':[(i,j,sha(b)) for i,j,b in newmembers],'untouched_old_payload_and_texture':True,'field_changes':decoded_meta,'source_counts':dict(counts),'quantized_degenerate_dropped':dropped}
 report.write_text(json.dumps(result,indent=2));print(json.dumps(result,indent=2))
if __name__=='__main__':
 p=argparse.ArgumentParser();p.add_argument('--base',type=Path,required=True);p.add_argument('--archive',type=Path,required=True);p.add_argument('--current',type=Path,required=True);p.add_argument('--component',type=Path);p.add_argument('--out',type=Path,required=True);p.add_argument('--report',type=Path,required=True);a=p.parse_args();build(a.base,a.archive,a.current,a.component,a.out,a.report)
