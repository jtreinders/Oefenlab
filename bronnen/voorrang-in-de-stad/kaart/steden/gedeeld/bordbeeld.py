# definitief bordplaatje: echte bordkleuren, contourletters gevuld, webp. python3 bordbeeld.py <ids.json> <uitmap>
import cv2,numpy as np,json,glob,os,sys
from multiprocessing import Pool
sys.path.insert(0,'/tmp/kijk')
KL={'b':(146,84,16),'r':(28,18,193),'g':(60,120,0),'y':(0,190,245)} # BGR
def vul(c):
  # oudere tekeningen hebben letters van een enkele dunne lijn: dik maken tot de streekdikte van echte bordletters
  H,W=c.shape[:2];g=cv2.cvtColor(c,cv2.COLOR_BGR2GRAY);o=c.copy();n=0;k9=np.ones((9,9),np.uint8)
  for soort,hat,kl in(('licht',cv2.MORPH_TOPHAT,(250,252,250)),('donker',cv2.MORPH_BLACKHAT,(20,18,16))):
    t=(cv2.morphologyEx(g,hat,k9)>(16 if soort=='licht' else 30)).astype(np.uint8)
    # alleen echte haarlijnen: na openen met 4x4 blijft er niets van over
    t&=(cv2.dilate(cv2.morphologyEx(t,cv2.MORPH_OPEN,np.ones((5,5),np.uint8)),np.ones((7,7),np.uint8))==0).astype(np.uint8)
    k,l,st,_=cv2.connectedComponentsWithStats(t,connectivity=8);ok=[i for i in range(1,k) if 16<st[i][3]<.3*H and 4<st[i][2]<.12*W or 16<st[i][3]<.16*H and st[i][2]<=4]
    ok=[i for i in ok if st[i][4]<.35*st[i][2]*st[i][3] or st[i][2]<=6]
    if len(ok)<5:continue
    h=np.median([st[i][3] for i in ok]);
    for i in ok:
      x,y,b,q=st[i][:4];r=max(2,int(round(min(q,h*1.4)*.085)));p=r+2;y0,x0=max(0,y-p),max(0,x-p);m=(l[y0:y+q+p,x0:x+b+p]==i).astype(np.uint8);m=cv2.dilate(m,cv2.getStructuringElement(2,(2*r+1,2*r+1)))
      if soort=='donker' and np.median(g[y0:y+q+p,x0:x+b+p])<120:continue
      o[y0:y+q+p,x0:x+b+p][m>0]=kl;n+=1
  return o
def f(a):
  n,uit=a;p=next((q for q in glob.glob(f'/tmp/kijk/bw/img/{n}.*')),None)
  try:
    a=cv2.imread(p);h,w=a.shape[:2];blad=h>w;u=min(1.,2600/max(h,w));a=cv2.resize(a,None,fx=u,fy=u,interpolation=cv2.INTER_AREA) if u<1 else a;h,w=a.shape[:2]
    hs=cv2.cvtColor(a,cv2.COLOR_BGR2HSV);m=((hs[...,1]>95)&(hs[...,2]>55)).astype(np.uint8)
    if blad:m[:int(h*.12)]=0;m[int(h*.955):]=0
    m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((11,11),np.uint8));k,l,s,_=cv2.connectedComponentsWithStats(m);g=[i for i in range(1,k) if s[i][4]>.0012*h*w and s[i][4]>.35*s[i][2]*s[i][3]]
    if not g:return n,None
    i=max(g,key=lambda i:s[i][4]);x,y,b,q=map(int,s[i][:4]);box=[x,y,x+b,y+q];hoofd=b
    for _ in range(3):
      for j in g:
        X,Y,B,Q=map(int,s[j][:4])
        if X<box[2]+6 and X+B>box[0]-6 and Y<box[3]+9 and Y+Q>box[1]-9:box=[min(box[0],X),min(box[1],Y),max(box[2],X+B),max(box[3],Y+Q)]
    x0,y0,x1,y1=box;c=vul(a[y0:y1,x0:x1].copy());r=(cv2.cvtColor(c,cv2.COLOR_BGR2HSV)[...,1]<60).astype(np.uint8)*255
    for yy,xx in [(0,0),(0,r.shape[1]-1),(r.shape[0]-1,0),(r.shape[0]-1,r.shape[1]-1)]:
      if r[yy,xx]==255:cv2.floodFill(r,None,(xx,yy),128)
    al=np.where(r==128,0,255).astype(np.uint8);H,S,V=cv2.split(cv2.cvtColor(c,cv2.COLOR_BGR2HSV));t=(S>200)&(V>225)
    for q,lo,hi in(('b',110,130),('g',50,70)):c[t&(H>=lo)&(H<=hi)]=KL[q]
    c[t&((H<6)|(H>174))]=KL['r'];sc=min(1.,448/max(c.shape[1],1.2*c.shape[0]));C=cv2.resize(np.dstack([c,al]),None,fx=sc,fy=sc,interpolation=cv2.INTER_AREA);cv2.imwrite(f'{uit}/{n}.webp',C,[cv2.IMWRITE_WEBP_QUALITY,82]);return n,[(x1-x0)/hoofd,(y1-y0)/(x1-x0),float((((H<8)|(H>172))&(S>120)).mean())]
  except Exception as e:return n,str(e)
if __name__=='__main__':
  uit=sys.argv[2];os.makedirs(uit,exist_ok=True);I=json.load(open(sys.argv[1]))
  with Pool(3) as p:R=dict(p.imap_unordered(f,[(i,uit) for i in I],4))
  rood=[i for i,v in R.items() if isinstance(v,list) and v[2]>.25]
  for i in rood:os.remove(f'{uit}/{i}.webp');R[i]='rood'
  json.dump(R,open(sys.argv[1].replace('.json','_maat.json'),'w'));print(len(R),[v for v in R.values() if not isinstance(v,list)][:4])
