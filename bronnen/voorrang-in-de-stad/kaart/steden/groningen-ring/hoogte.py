# Hoogtekaart op 1 m voor het hele gebied, met geheugenbestanden zodat ook een hele stad past.
import cv2,numpy as np,os,glob,warnings
from gebied import *
os.environ['OPENCV_LOG_LEVEL']='SILENT'
def mm(n,mode='r',dt=np.float16):
  f=f'h_{n}.npy'
  return np.lib.format.open_memmap(f,mode='w+',dtype=dt,shape=(Y1-Y0,X1-X0)) if mode=='w' else np.load(f,mmap_mode=mode)
def lees(soort,op):
  D=mm(op,'w');D[:]=np.nan
  for f in glob.glob(f'stad/*_{soort}_05m.tif'):
    i,j=map(int,os.path.basename(f).split('_')[:2]);t=cv2.imread(f,-1).astype(np.float32);t[(t>1e30)|(t<-50)]=np.nan;t=t[:1000,:1000].reshape(500,2,500,2)
    if soort=='dtm':
      m=np.isfinite(t);s=np.where(m,t,0).sum((1,3));c=m.sum((1,3));t=np.where(c>1,s/np.maximum(c,1),np.nan)
    else:t=np.nanmin(t.transpose(0,2,1,3).reshape(500,500,4),2)
    x=BX+i*500-OX-X0;y=Y1-(BY+(j+1)*500-OY)
    if (i,j) not in VAK:continue
    if 0<=x<=X1-X0-500 and 0<=y<=Y1-Y0-500:D[y:y+500,x:x+500]=t
  D.flush();return D
def _strook(y):
  warnings.simplefilter('ignore');k=10;w=_w;r=np.full((50,w//k),np.nan,np.float32)
  q=np.array(_D[y:y+500],np.float32).reshape(50,k,w//k,k).transpose(0,2,1,3).reshape(50,w//k,-1);n=np.isfinite(q).sum(2)
  for x in range(0,w//k,50):
    if n[:,x:x+50].any():r[:,x:x+50]=np.nanpercentile(q[:,x:x+50],40,axis=2)
  return y,n,r
def _rij(y):
  warnings.simplefilter('ignore');c,cnt,R=_c,_n,_R;o=np.full(c.shape[1],np.nan,np.float32)
  for x in range(c.shape[1]):
    if not np.isfinite(c[y,x]) and cnt[max(0,y-3):y+4,max(0,x-3):x+4].sum()==0:continue
    o[x]=np.nanpercentile(c[max(0,y-R):y+R+1:2,max(0,x-R):x+R+1:2],42)
  return y,o
def laad():
  warnings.simplefilter('ignore')
  if os.path.exists('h_B.npy'):return mm('D'),mm('B')
  global _D,_w
  D=mm('D') if os.path.exists('D.klaar') else lees('dtm','D');open('D.klaar','w').write('1');k=10;h,w=D.shape;_D,_w=D,w;c=np.full((h//k,w//k),np.nan,np.float32);cnt=np.zeros((h//k,w//k),np.int32)
  from multiprocessing import Pool
  with Pool(4) as p:
    for y,n,r in p.imap_unordered(_strook,range(0,h,500)):cnt[y//k:y//k+50]=n;c[y//k:y//k+50]=r
  c[cnt<20]=np.nan;B=np.full_like(c,np.nan);R=13
  global _c,_n,_R;_c,_n,_R=c,cnt,R
  from multiprocessing import Pool
  with Pool(4) as p:
    for y,r in p.imap_unordered(_rij,range(c.shape[0]),16):B[y]=r
  m=np.isfinite(B).astype(np.float32);B=np.where(m>0,B,0);B=cv2.GaussianBlur(B,(0,0),5)/np.maximum(cv2.GaussianBlur(m,(0,0),5),1e-3);B=cv2.resize(B.astype(np.float32),(w,h),interpolation=cv2.INTER_LINEAR)
  o=mm('B_','w');
  for y in range(0,h,500):o[y:y+500]=B[y:y+500]
  o.flush();os.rename('h_B_.npy','h_B.npy');return mm('D'),mm('B')
def zacht(d,t=.7):return np.sign(d)*np.maximum(0,np.abs(d)-t)
