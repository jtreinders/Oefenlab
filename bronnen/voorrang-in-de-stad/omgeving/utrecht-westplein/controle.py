"""Independent exact compressed-geometry and polygon proof for candidate texture."""
import argparse, io, json, hashlib, struct, math
from pathlib import Path
import numpy as np
from PIL import Image
from shapely.geometry import Point,shape,box

def members(p):
 b=p.read_bytes();n=struct.unpack_from('<I',b)[0];r={}
 for k in range(n):
  i,j,o,l=struct.unpack_from('<hhII',b,4+12*k);assert (i,j) not in r and o+l<=len(b);r[i,j]=b[o:o+l]
 return r

def unpack(b):
 g,n=struct.unpack_from('<II',b);assert g+n+8==len(b);return b[8:8+g],np.asarray(Image.open(io.BytesIO(b[8+g:])).convert('RGB'))

p=argparse.ArgumentParser()
for k in ['base','compact','lossless','bgt']:p.add_argument('--'+k,type=Path,required=True)
a=p.parse_args();A,B,C=map(members,[a.base,a.compact,a.lossless]);assert A.keys()==B.keys()==C.keys();assert len(A)==4
for k in A:
 if k!=(3,5):assert A[k]==B[k]==C[k]
ga,pa=unpack(A[3,5]);gb,pb=unpack(B[3,5]);gc,pc=unpack(C[3,5]);assert ga==gb==gc and pa.shape==pb.shape==pc.shape==(1024,1024,3)
poly=shape(next(f for f in json.loads(a.bgt.read_text())['features'] if f['properties']['lokaal_id']=='G0344.e54fd81a0d404cf3807f204706491f01')['geometry']);assert abs(poly.area-75.645)<.002
m=np.any(pa!=pc,axis=2);assert m.sum()==319;s=500/1024
for y,x in zip(*np.where(m)):
 X,Y=135500+(x+.5)*s,456000-(y+.5)*s;cell=box(X-s/2,Y-s/2,X+s/2,Y+s/2);assert poly.contains(Point(X,Y)) and poly.intersection(cell).area>=s*s*.5
D=(pb.astype(float)-pa.astype(float))[~m];mae=float(np.abs(D).mean());psnr=10*math.log10(255**2/(D*D).mean());p99=float(np.quantile(np.abs(D),.99));mx=float(np.abs(D).max());assert mae<=1.05 and psnr>=44.9 and p99<=4 and mx<=15
print(json.dumps({'unchanged_compressed_geometry_sha':hashlib.sha256(ga).hexdigest(),'unchanged_members':3,'texture_dimensions':list(pa.shape),'intentional_mask_pixels':int(m.sum()),'lossless_exact_outside':True,'compact_outside_MAE':mae,'compact_outside_PSNR':psnr,'compact_outside_p99':p99,'compact_outside_max':mx,'compact_delta':a.compact.stat().st_size-a.base.stat().st_size},indent=2))
