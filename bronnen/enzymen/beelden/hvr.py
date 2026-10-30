import sys, numpy as np, math
sys.path.insert(0,'.')
from render_pdb import lees, rot, render
from PIL import Image
D='mdt/mdanalysistests-2.11.0/MDAnalysisTests/data/'
a=[x for x in lees(D+'1hvr.pdb') if x['res']!='HOH']
xyz=np.array([x['xyz'] for x in a])
isI=np.array([x['res']=='XK2' for x in a])
KL=[(0.99,0.80,0.10) if x['res']=='XK2' else ((0.62,0.77,0.91) if x['ch']=='A' else (0.48,0.64,0.82)) for x in a]
grp=[(1000 if x['res']=='XK2' else x['nr']+(500 if x['ch']=='B' else 0)) for x in a]
centrum=xyz[isI].mean(0)
best=None
for ax in np.linspace(0,math.pi*2,16,endpoint=False):
  for ay in np.linspace(0,math.pi,9):
    R=rot(ax,ay,0)
    img,_=render(xyz,KL,grp,R,2.0,160,160,centrum=centrum,slab=1.5)
    if img[0].mean()<250 or img[-1].mean()<250 or img[:,0].mean()<250 or img[:,-1].mean()<250: continue
    geel=((img[:,:,0]>200)&(img[:,:,2]<120)).sum()
    if best is None or geel>best[0]: best=(geel,ax,ay)
print(best)
R=rot(best[1],best[2],0)
P=(xyz-centrum)@R.T; P=P[P[:,2]<=1.5][:,:2]; P=P-P.mean(0)
w,v=np.linalg.eigh(P.T@P); ang=math.atan2(v[1,-1],v[0,-1])
R=rot(0,0,-ang)@R
img,_=render(xyz,KL,grp,R,14.4,960,960,centrum=centrum,slab=1.5)
Image.fromarray(img).save('hvr.png')
