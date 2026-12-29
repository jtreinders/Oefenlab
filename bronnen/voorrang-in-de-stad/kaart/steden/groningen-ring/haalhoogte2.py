# haalhoogte.py: hoogtebestanden voor de ring; tegels van de kern langs de naad worden gekoppeld
import os,time
import gebied
from gebied import RING,KERN
from haalring import get,L,X0,Y0,S
from concurrent.futures import ThreadPoolExecutor
T=time.time();n=0
for i,j in KERN:
  if any((i+a,j+b) in RING for a in range(-5,6) for b in range(-5,6)):
    for c in('dsm','dtm'):
      f=f'stad/{i}_{j}_{c}_05m.tif';b=f'/home/claude/gr/stad/{i}_{j}_{c}_05m.tif'
      if os.path.exists(b) and not os.path.exists(f):os.symlink(b,f);n+=1
print('gekoppeld',n)
def h(q):
  i,j=q;x,y=X0+i*S,Y0+j*S;ok=[get(f"https://service.pdok.nl/rws/ahn/wcs/v1_0?service=WCS&version=2.0.1&request=GetCoverage&coverageId={c}&format=image/tiff&subset=x({x},{x+S})&subset=y({y},{y+S})",f'stad/{i}_{j}_{c}.tif') for c in('dsm_05m','dtm_05m')];print('ok' if all(ok) else 'MIS',q,round(time.time()-T),flush=True)
if __name__=='__main__':
  with ThreadPoolExecutor(6) as p:list(p.map(h,L[::-1]))
  print('ALLES')
