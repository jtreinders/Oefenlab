"""One BGT-backed shadow correction in a scenery texture; no mesh change.
Pure pixel mask before encoding; compact Q95 codec may shift unrelated decoded
texels by a bounded amount. Lossless proof mode keeps them exact but too large.
"""
import argparse,hashlib,io,json,math,struct,gzip
from pathlib import Path
import numpy as np
from PIL import Image
from shapely.geometry import Polygon, Point, box, shape
from shapely.ops import unary_union
BASE='bc151748fe26192cdbb4c6cd1e26cb202553378f7523dab54b9a9f7d746708ae';ID='G0344.e54fd81a0d404cf3807f204706491f01';BOX=[135500,455500,136000,456000];PHOTOBOX=[135705,455840,135744,455885];sha=lambda b:hashlib.sha256(b).hexdigest()
def get_members(raw):
 n,=struct.unpack_from('<I',raw);return [(i,j,raw[o:o+l]) for i,j,o,l in (struct.unpack_from('<hhII',raw,4+12*k) for k in range(n))]
def pack(members):
 n=len(members);hdr=struct.pack('<I',n);offset=4+12*n;body=bytearray()
 for i,j,b in members:hdr+=struct.pack('<hhII',i,j,offset+len(body),len(b));body.extend(b);body.extend(b'\0'*(-len(body)%4))
 return hdr+body

def fix(base,bgt,photo,roof,out,report,encoding,bgt_sha,photo_sha):
 assert out.resolve()!=base.resolve() and report.resolve()!=base.resolve() and out.resolve()!=report.resolve(),'no overwrite of baseline'
 orig=base.read_bytes();assert sha(orig)==BASE;assert bgt_sha=='7a3164cf282d0f47ba60cd626823f204690ae5f6b5e82a3c686875f5b025b6a7' and photo_sha=='087046e3c8f72d39fece15a12d5a5161e936fa0b0e57191798c8c7a1e8cf99f6';assert sha(bgt.read_bytes())==bgt_sha;assert sha(photo.read_bytes())==photo_sha
 f=next(f for f in json.loads(bgt.read_text())['features'] if f['properties']['lokaal_id']==ID);assert f['properties']['fysiek_voorkomen']=='gesloten verharding' and f['properties']['relatieve_hoogteligging']==0 and f['properties']['version']=='a33e9e1d-8bfa-94e0-192c-d2bf89460208'
 poly=shape(f['geometry']);assert abs(poly.area-75.645)<.002
 roofs=[Polygon([v[:2] for v in x]).buffer(0) for x in json.loads(roof.read_text())];r=unary_union(roofs);assert r.intersection(poly).area<.001,'roof projection overlaps source patch'
 p=np.array(Image.open(photo).convert('RGB'));ph,pw=p.shape[:2];step=(PHOTOBOX[2]-PHOTOBOX[0])/pw;assert abs(step-(PHOTOBOX[3]-PHOTOBOX[1])/ph)<1e-8
 minx,miny,maxx,maxy=poly.bounds
 x0=max(0,int((minx-PHOTOBOX[0])/step)-1);x1=min(pw,math.ceil((maxx-PHOTOBOX[0])/step)+1);y0=max(0,int((PHOTOBOX[3]-maxy)/step)-1);y1=min(ph,math.ceil((PHOTOBOX[3]-miny)/step)+1)
 values=[]
 for y in range(y0,y1):
  for x in range(x0,x1):
   if poly.contains(Point(PHOTOBOX[0]+(x+.5)*step,PHOTOBOX[3]-(y+.5)*step)):
    rgb=p[y,x]
    if int(np.mean(rgb))>=100:values.append(rgb)
 assert len(values)>100;target=np.median(values,axis=0);assert np.allclose(target,[159,147,143],atol=5),target
 members=get_members(orig);before=[(i,j,sha(b)) for i,j,b in members];new=[];done=False
 for i,j,b in members:
  if (i,j)!=(3,5):new.append((i,j,b));continue
  assert not done;done=True;g,n=struct.unpack_from('<II',b);assert g+n+8==len(b);payload=b[8:8+g];im=b[8+g:];a=np.array(Image.open(io.BytesIO(im)).convert('RGB'));h,w=a.shape[:2];assert (w,h)==(1024,1024);s=500/w
  x0=max(0,int((minx-BOX[0])/s)-1);x1=min(w,math.ceil((maxx-BOX[0])/s)+1);y0=max(0,int((BOX[3]-maxy)/s)-1);y1=min(h,math.ceil((BOX[3]-miny)/s)+1);pixels=[];mask=np.zeros((h,w),dtype=bool)
  for y in range(y0,y1):
   for x in range(x0,x1):
    px=BOX[0]+(x+.5)*s;py=BOX[3]-(y+.5)*s;pt=Point(px,py);cell=box(px-s/2,py-s/2,px+s/2,py+s/2)
    if not poly.contains(pt):continue
    coverage=cell.intersection(poly).area/(s*s)
    if coverage<.5 or cell.intersects(r):continue
    mask[y,x]=True;pixels.append((x,y,float(coverage)))
  old=a[mask].astype(float);med=np.median(old,axis=0);assert len(old)==319 and np.mean(med)<90,med
  result=a.copy()
  for x,y,c in pixels:
   t=a[y,x].astype(float);lum=np.mean(t-med);chroma=t-med-lum;adjusted=target+1.10*lum+.28*chroma
   result[y,x]=np.round(np.clip(t+(adjusted-t)*c,0,255)).astype(np.uint8)
  diff=np.any(a!=result,axis=2);assert np.array_equal(diff,mask) and not np.any(a[~mask]!=result[~mask]);buf=io.BytesIO();Image.fromarray(result).save(buf,'WEBP',lossless=encoding=='lossless',quality=95 if encoding=='compact' else 80,method=6,exact=True);tex=buf.getvalue();dec=np.asarray(Image.open(io.BytesIO(tex)).convert('RGB'))
  outside=(dec.astype(float)-a.astype(float))[~mask];mae=float(np.abs(outside).mean());mse=float(np.mean(outside**2));psnr=10*math.log10(255**2/mse) if mse else None;p99=float(np.quantile(np.abs(outside),.99));mx=float(np.abs(outside).max())
  if encoding=='lossless':assert np.array_equal(dec,result)
  else:assert mae<=1.05 and psnr>=44.9 and p99<=4 and mx<=15 and len(tex)-len(im)<=120000, (mae,psnr,p99,mx,len(tex)-len(im))
  assert np.max(np.abs(np.median(dec[mask],axis=0)-target))<=5
  new.append((i,j,struct.pack('<II',g,len(tex))+payload+tex));geometry_sha=sha(payload);assert sha(new[-1][2][8:8+g])==geometry_sha
 assert done
 resultbytes=pack(new);out.parent.mkdir(parents=True,exist_ok=True);out.write_bytes(resultbytes)
 manifest={'object':ID,'bbox':list(poly.bounds),'area':poly.area,'base_sha':sha(orig),'candidate_sha':sha(resultbytes),'source_BGT_sha':bgt_sha,'source_2025_SHA':photo_sha,'source_2025_colour':target.tolist(),'original_median_rgb':med.tolist(),'new_median_rgb':np.median(dec[mask],axis=0).tolist(),'encoding':encoding,'outside_mask_codec_MAE':mae,'outside_mask_codec_PSNR_db':psnr,'outside_mask_codec_p99':p99,'outside_mask_codec_max':mx,'actual_decoded_outside_texels_changed':int(np.sum(np.any(dec!=a,axis=2)&~mask)),'changed_pixels_before_encoding':int(mask.sum()),'intentionally_untouched_pixels_before_encoding':int((~mask).sum()),'all_geometry_compressed_sha_unchanged':geometry_sha,'roof_overlap_m2':r.intersection(poly).area,'texture_original_bytes':len(im),'texture_candidate_bytes':len(tex),'bundle_before_bytes':len(orig),'bundle_after_bytes':len(resultbytes),'before_members':before,'after_members':[(i,j,sha(b)) for i,j,b in new],'scope':'Texture only. No added triangle, material, route, collision, elevation or road classification.'}
 report.write_text(json.dumps(manifest,indent=2));print(json.dumps(manifest,indent=2))
if __name__=='__main__':
 p=argparse.ArgumentParser()
 for k in ['base','bgt','photo','roof','out','report']:p.add_argument('--'+k,type=Path,required=True)
 p.add_argument('--bgt-sha',required=True);p.add_argument('--photo-sha',required=True);p.add_argument('--encoding',choices=['compact','lossless'],default='compact');a=p.parse_args();fix(a.base,a.bgt,a.photo,a.roof,a.out,a.report,a.encoding,a.bgt_sha,a.photo_sha)
