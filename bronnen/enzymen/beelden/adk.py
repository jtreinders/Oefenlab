import sys, numpy as np, math
sys.path.insert(0,'.')
from render_pdb import lees, rot, render
from PIL import Image, ImageDraw, ImageFont
D='mdt/mdanalysistests-2.11.0/MDAnalysisTests/data/'
o=lees(D+'adk_open.pdb'); c=lees(D+'adk_closed.pdb')
def dom(n): return 'nmp' if 30<=n<=59 else 'lid' if 122<=n<=159 else 'core'
KL={'core':(0.62,0.77,0.91),'nmp':(0.95,0.62,0.62),'lid':(0.96,0.82,0.45)}
def arr(a): return np.array([x['xyz'] for x in a])
xo,xc=arr(o),arr(c)
# superpositie op CORE-Cα (Kabsch)
ko=np.array([i for i,a in enumerate(o) if a['naam']=='CA' and dom(a['nr'])=='core'])
kc=np.array([i for i,a in enumerate(c) if a['naam']=='CA' and dom(a['nr'])=='core'])
A,Bm=xc[kc],xo[ko]; ca,cb=A.mean(0),Bm.mean(0)
U,S,Vt=np.linalg.svd((A-ca).T@(Bm-cb)); d=np.sign(np.linalg.det(Vt.T@U.T)); Dm=np.diag([1,1,d]); Rk=Vt.T@Dm@U.T
xc=(xc-ca)@Rk.T+cb
centrum=xo[ko].mean(0)
# kijkrichting met de grootste zichtbare beweging van LID en NMP
mi=[i for i,a in enumerate(o) if dom(a['nr'])!='core']; mj=[i for i,a in enumerate(c) if dom(a['nr'])!='core']
best=None
for ax in np.linspace(0,math.pi,13):
  for ay in np.linspace(0,math.pi,13):
    R=rot(ax,ay,0); po=(xo[mi]-centrum)@R.T; pc=(xc[mj]-centrum)@R.T
    sc=np.linalg.norm((po[:,:2].mean(0)-pc[:,:2].mean(0)))+0.0
    if best is None or sc>best[0]: best=(sc,ax,ay)
print(best)
R=rot(best[1],best[2],0)
W,H,s=960,960,12.4
R0=R
po=(xo-centrum)@R.T; pc=(xc-centrum)@R.T
allp=np.vstack([po,pc]); mid=(allp[:,:2].min(0)+allp[:,:2].max(0))/2
centrum=centrum+np.linalg.inv(R)@np.array([mid[0],mid[1],0])
io,_=render(xo,[KL[dom(a['nr'])] for a in o],[a['nr'] for a in o],R,s,W,H,centrum=centrum)
ic,_=render(xc,[KL[dom(a['nr'])] for a in c],[a['nr'] for a in c],R,s,W,H,centrum=centrum)
Image.fromarray(io).save('adk_open.png'); Image.fromarray(ic).save('adk_closed.png')
