import json,struct,io,sys
from PIL import Image
src,dst,q,maxs=sys.argv[1],sys.argv[2],int(sys.argv[3]),int(sys.argv[4])
b=open(src,'rb').read()
jl=struct.unpack('<I',b[12:16])[0]; j=json.loads(b[20:20+jl]); off=20+jl
bl=struct.unpack('<I',b[off:off+4])[0]; bin_=b[off+8:off+8+bl]
views=[bin_[v.get('byteOffset',0):v.get('byteOffset',0)+v['byteLength']] for v in j['bufferViews']]
for im in j.get('images',[]):
    bv=im['bufferView']; I=Image.open(io.BytesIO(views[bv]))
    if I.mode in('RGBA','LA') and I.getextrema()[-1][0]<250: continue
    I=I.convert('RGB'); 
    if max(I.size)>maxs: I.thumbnail((maxs,maxs),Image.LANCZOS)
    o=io.BytesIO(); I.save(o,'JPEG',quality=q,optimize=True); views[bv]=o.getvalue(); im['mimeType']='image/jpeg'
out=bytearray()
for i,v in enumerate(views):
    while len(out)%4: out.append(0)
    j['bufferViews'][i]['byteOffset']=len(out); j['bufferViews'][i]['byteLength']=len(v); out+=v
while len(out)%4: out.append(0)
j['buffers'][0]['byteLength']=len(out)
js=json.dumps(j,separators=(',',':')).encode()
while len(js)%4: js+=b' '
glb=struct.pack('<III',0x46546C67,2,12+8+len(js)+8+len(out))+struct.pack('<II',len(js),0x4E4F534A)+js+struct.pack('<II',len(out),0x004E4942)+bytes(out)
open(dst,'wb').write(glb); print(dst,len(glb)//1024,'KB')
