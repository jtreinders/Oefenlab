# bord uitsnijden uit de tekening + kop of onderschrift klaarzetten voor tekstherkenning
import cv2,numpy as np,json,glob,os
from multiprocessing import Pool
def f(p):
  n=os.path.basename(p)[:9]
  try:
    g_=os.path.getsize(p);a=cv2.imread(p);h0,w0=a.shape[:2];u=min(1.,2600/max(h0,w0));a=cv2.resize(a,None,fx=u,fy=u,interpolation=cv2.INTER_AREA) if u<1 else a;h,w=a.shape[:2]
    hs=cv2.cvtColor(a,cv2.COLOR_BGR2HSV);m=((hs[...,1]>95)&(hs[...,2]>55)).astype(np.uint8);blad=h>w
    if blad:m[:int(h*.12)]=0;m[int(h*.955):]=0
    m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((11,11),np.uint8));k,l,s,c=cv2.connectedComponentsWithStats(m);g=[i for i in range(1,k) if s[i][4]>.0012*h*w and s[i][4]>.35*s[i][2]*s[i][3]]
    if not g:return n,None
    i=max(g,key=lambda i:s[i][4]);x,y,b,q=map(int,s[i][:4]);box=[x,y,x+b,y+q]
    for _ in range(3): # opzetborden en losse stroken die er tegenaan zitten
      for j in g:
        X,Y,B,Q=map(int,s[j][:4])
        if X<box[2]+6 and X+B>box[0]-6 and Y<box[3]+9 and Y+Q>box[1]-9:box=[min(box[0],X),min(box[1],Y),max(box[2],X+B),max(box[3],Y+Q)]
    x0,y0,x1,y1=box;c=a[y0:y1,x0:x1].copy()
    # wit buiten het bord doorzichtig maken
    mk=np.zeros((c.shape[0]+2,c.shape[1]+2),np.uint8);wit=(cv2.cvtColor(c,cv2.COLOR_BGR2HSV)[...,1]<60).astype(np.uint8)*255;r=wit.copy()
    for (yy,xx) in [(0,0),(0,r.shape[1]-1),(r.shape[0]-1,0),(r.shape[0]-1,r.shape[1]-1)]:
      if r[yy,xx]==255:cv2.floodFill(r,None,(xx,yy),128)
    al=np.where(r==128,0,255).astype(np.uint8);sc=min(1.,420/max(c.shape[1],1.3*c.shape[0]));C=cv2.resize(np.dstack([c,al]),None,fx=sc,fy=sc,interpolation=cv2.INTER_AREA);cv2.imwrite(f'/tmp/kijk/bw/bord/{n}.png',C)
    t=a[:int(h*.3)] if blad else a[y1:];t=cv2.resize(t,None,fx=(1700 if blad else 1200)/w,fy=(1700 if blad else 1200)/w,interpolation=cv2.INTER_AREA) if t.shape[0]>12 else None
    if t is not None:cv2.imwrite(f'/tmp/kijk/ocr/t/{n}.png',t)
    json.dump([int(blad),int(b/u),int((y1-y0)/u),x1-x0,y1-y0,int(b)],open(f'/tmp/kijk/bw/bord/{n}.json','w'))
    return n,[int(blad),int(b/u),int((y1-y0)/u),x1-x0,y1-y0,int(b)]
  except Exception as e:
    q_=f'/tmp/kijk/bw/bord/{n}.json'
    if os.path.exists(q_):os.remove(q_)
    return n,str(e)
if __name__=='__main__':
  os.makedirs('/tmp/kijk/bw/bord',exist_ok=True);os.makedirs('/tmp/kijk/ocr/t',exist_ok=True)
  klaar={os.path.basename(q)[:9]:json.load(open(q)) for q in glob.glob('/tmp/kijk/bw/bord/*.json')}
  F=[p for p in glob.glob('/tmp/kijk/bw/img/*') if os.path.basename(p)[:9] not in klaar and os.path.basename(p)[8].lower()=='s']
  with Pool(3) as p:klaar.update(dict(p.imap_unordered(f,F,8)))
  json.dump(klaar,open('/tmp/kijk/bw/snij.json','w'));print(len(klaar),sum(isinstance(v,list) for v in klaar.values()),[v for v in klaar.values() if isinstance(v,str)][:3])
