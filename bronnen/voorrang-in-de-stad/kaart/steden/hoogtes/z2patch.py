# z2patch.py <werkmap>: maakt z3.py uit z2.py: alleen duiken met bewijs, en geen hoogtesprong in knopen
import sys
w=sys.argv[1];s=open(f'/home/claude/{w}/z2.py').read()
def r(a,b):
  global s
  assert s.count(a)==1,(s.count(a),a[:80]);s=s.replace(a,b)
r("  # onder een tunnelbuis door de grond meet de hoogtekaart de weg erboven\n","""  # bewijs voor een duik: een lager vlak in de BGT, een zichtbare bak in de hoogtekaart, een eigen tunnel in OSM, of een kruisende weg erboven
  i=0
  while i<len(P):
    j=i
    while j<len(P) and (mijn[j]<0 or ond[j]):j+=1
    if j>i:
      q0,q1=max(0,i-4),min(len(P),j+4)
      boven=any(l_[0]>0 for l_ in lv[q0:q1]);eigen=(np.asarray(mijn[i:j])<0).any();bak=[v for v in(med(Hr,*q) for q in P[max(0,i-9):j+9]) if v is not None];bk=len(bak)>0 and min(bak)<-1.1
      Q_=P[max(0,i-1):j+1];L_=LineString(Q_) if len(Q_)>1 else None;lg=L_.length if L_ is not None else 0
      kr=L_ is not None and any(WLN[q].crosses(L_) and not {w['a'],w['b']}&{E[q]['a'],E[q]['b']} for q in map(int,WTR.query(L_)) if q!=w['nr'])
      if boven:
        d_=[v for v in(med(Hd,*q) for q in P[q0:q1]) if v is not None];g_=[v for v in(med(Hr,*q) for q in P[max(0,i-9):j+9]) if v is not None];g_=float(np.median(g_)) if g_ else 0.;hoog_=bool(d_) and np.percentile(d_,75)-g_>2.2
        weg_=not(hoog_ or bk or eigen or kr or w['t']=='HR' and er[i:j].any())
      else:
        sp=L_ is not None and len(NTL.query(L_.buffer(2),predicate='intersects'))>0
        weg_=not(kr or eigen and (bk or sp or lg>45))
      if weg_:mijn[i:j]=0;ond[i:j]=False;print('geen duik',w['nr'],w['n'],w['t'],[round(q) for q in P[i]],round(lg),'brug' if boven else '')
    i=max(j,i+1)
  # onder een tunnelbuis door de grond meet de hoogtekaart de weg erboven
""")
r("NT=STRtree([g for _,_,g in NU])\n","NT=STRtree([g for _,_,g in NU]);NTL=STRtree([g for _,h,g in NU if h<0] or [Point(9e6,9e6)])\n")
r("print('verdiept',ver)\n","""print('verdiept',ver)
# knopen: alle armen op dezelfde hoogte. Een verdiepte arm trekt de rest mee omlaag, een arm op een dek trekt de rest mee omhoog; steeds met een gewone helling.
import heapq
def cum(w):return np.r_[0,np.cumsum([math.dist(w['P'][k],w['P'][k+1]) for k in range(len(w['P'])-1)])]
CU=[cum(w) for w in E];AR=C.defaultdict(list)
for i,w in enumerate(E):AR[w['a']].append((i,0));AR[w['b']].append((i,-1))
def trek(start,doel,om):
  H=[(0 if om<0 else 0,start,doel)];gz={}
  while H:
    _,k,zn=heapq.heappop(H)
    if k in gz and om*(gz[k]-zn)>=0:continue
    gz[k]=zn
    for i,e in AR[k]:
      w=E[i];z=w['hp'];s=CU[i] if e==0 else CU[i][-1]-CU[i];hl=.08 if w['t']!='FP' else .09
      g=zn-om*hl*s;n=np.maximum(z,g) if om>0 else np.minimum(z,g)
      if np.abs(n-z).max()<.02:continue
      w['hp']=n;v=-1 if e==0 else 0;kk=w['b'] if e==0 else w['a']
      if abs(n[v]-z[v])>.02:heapq.heappush(H,(float(s[v]),kk,float(n[v])))
for ronde in range(4):
  t_=0
  for k,A in AR.items():
    h=[(float(E[i]['hp'][e]),i,e) for i,e in A]
    if max(h)[0]-min(h)[0]<.12:continue
    t_+=1;lo,hi=min(h),max(h);so_=lambda q:E[q[1]]['so'][q[2]];dek=any(so_(q)=='dek' and q[0]>hi[0]-.5 for q in h) or hi[0]>2.2;tn=so_(lo) in('tunnel','onder') and lo[0]<-.5
    if ronde==0 and hi[0]-lo[0]>1:print('knoop',k,[(round(q[0],1),E[q[1]]['n'],so_(q)) for q in h],'omhoog' if dek and not tn else 'omlaag')
    gm=[q[0] for q in h if E[q[1]]['so'][q[2]]=='grond' and E[q[1]]['ok'][q[2]]]
    if gm:zt=float(np.median(gm));trek(k,zt,1);trek(k,zt,-1)
    elif dek and not(tn and hi[0]<2.2):trek(k,hi[0],1)
    else:trek(k,lo[0],-1)
  print('ronde',ronde,'knopen gelijkgetrokken',t_)
# hoogte van een dek (of tunnel) die niet haalbaar is vanaf de gemeten grond: dat was een dak, geen weg
nk=0
for w,c in zip(E,CU):
  z=w['hp'];A_=[i for i,q in enumerate(w['so']) if q=='grond' and w['ok'][i] or i in(0,len(z)-1)]
  if len(z)<3 or np.abs(z).max()<1:continue
  m_=.105 if w['t']!='FP' else .13;D_=np.abs(c[:,None]-c[A_][None])*m_;hi=(z[A_][None]+D_).min(1);lo=(z[A_][None]-D_).max(1);n=np.where((lo<=hi)&(z>6.5),np.minimum(z,hi),z)
  if np.abs(n-z).max()>1.5:nk+=1;print('geen weghoogte',w['nr'],w['n'],w['t'],round(float(z.max()),1),round(float(z.min()),1),'->',round(float(n.max()),1),round(float(n.min()),1))
  w['hp']=n
# resterende steile stukken op de grond afvlakken
for w,c in zip(E,CU):
  z=w['hp'].copy();d_=np.diff(c)
  if len(z)<3 or np.abs(np.diff(z)/np.maximum(d_,.3)).max()<.12:continue
  vast=np.array([q in('dek','tunnel') for q in w['so']]);vast[0]=vast[-1]=True
  for _ in range(400):
    d=np.diff(z);e=np.clip(np.abs(d)-.085*d_,0,None)*np.sign(d)
    if np.abs(e).max()<.01:break
    z[:-1]+=e*.5*(~vast[:-1]);z[1:]-=e*.5*(~vast[1:])
  w['hp']=z
if os.environ.get('SNEL'):
  for w in E:
    if np.abs(w['hp']).max()>.1:w['zz']=[int(round(v*10)) for v in w['hp']]
    for k in('P','hp','so','lv','ok','ds','lang','ond','mijn','nr'):w.pop(k,None)
  json.dump(N,open(os.environ['SNEL'],'w'));sys.exit()
""")
s="import sys\n"+s
s=s.replace("Hr=mm('Hr','w');Hd=mm('Hd','w');Hs=mm('Hs','w')\n","Hr=mm('Hr');Hd=mm('Hd');Hs=mm('Hs')\nif 0:pass\n") if 0 else s
r("and ((hw in AUW)==(not fp) or d<1.5):","and ((hw in AUW if not fp else hw not in AUW or d<1.5 and hw not in SNW) and (sn_hr or hw not in SNW)):")
r("mijn=None;d0=9;bo=-9","mijn=None;d0=9;bo=-9;sn_hr=HRN")
r("  LA_=[laag(P,i,","  HRN=w['t']=='HR' or (w.get('sn') or 0 if not isinstance(w.get('sn'),list) else max(w['sn'] or [0]))>=70\n  LA_=[laag(P,i,")
r("AUW={","SNW={'motorway','trunk','motorway_link','trunk_link'};HRN=False\nAUW={")
i=s.index("Hr=mm('Hr','w')");j=s.index("px=lambda x,y",i)
s=s[:i]+"Hr=mm('Hr');Hd=mm('Hd');Hs=mm('Hs')\n"+s[j:]   # hoogtekaarten zijn al gemaakt
r("  LA_=[laag(P,i,w['w'],w['t']=='FP',SN[nr]) for i in range(len(P))]","  LA_=LAC[nr] if LAC else [laag(P,i,w['w'],w['t']=='FP',SN[nr]) for i in range(len(P))];LAN.append(LA_)")
r("for nr,w in enumerate(E):\n  w['nr']=nr","import pickle as _p\nLAC=_p.load(open('laag3.pkl','rb')) if os.path.exists('laag3.pkl') else None;LAN=[]\nfor nr,w in enumerate(E):\n  w['nr']=nr")
r("# knopen gelijk trekken en gaten vullen","if not LAC:_p.dump(LAN,open('laag3.pkl','wb'))\n# knopen gelijk trekken en gaten vullen")
# versie 3: beschermde kruisingen, lange tunnels, losse uitzonderingen
r("weg_=not(hoog_ or bk","weg_=not bes(w['nr'],P,i,j) and not(hoog_ or bk")
r("weg_=not(kr or eigen and","weg_=not bes(w['nr'],P,i,j) and not(kr or eigen and")
r("import pickle as _p\n","""import pickle as _p
sys.path.insert(0,'/tmp/kijk')
BE=json.load(open('besch.json')) if os.path.exists('besch.json') else [];BW=C.defaultdict(list)
for b_ in BE:BW[b_[0]].append((b_[2],b_[3],b_[4],b_[5]));BW[b_[1]].append((b_[2],b_[3],b_[5],b_[4]))
def bes(nr,P,i,j):return any(math.hypot(q[0]-b[0],q[1]-b[1])<25 for b in BW.get(nr,()) for q in P[max(0,i-1):j+1])
MAP='"""+w+"""'
VLAK={'ams':{'Sarphatistraat','Weesperstraat','Rhijnspoorplein','Metrostation Waterlooplein'},'ut2':{'Berlijnplein','Wenenpromenade','Berlijnweg','Hogeweidebaan','Bratislavapromenade','Ljubljanapromenade'},'gr':set()}[MAP]
TUN={'ams':{'IJ-tunnel':(8,None),'Spaarndammertunnel':(6.5,None),'Michiel de Ruijtertunnel':(5.5,(.2,.92))},'ut2':{'Stadsbaantunnel':(5.5,None)},'gr':{}}[MAP]
""")
r("# knopen: alle armen op dezelfde hoogte.","""for w in E:
  z=w['hp'];n=len(z);c_=np.r_[0,np.cumsum([math.dist(w['P'][k],w['P'][k+1]) for k in range(n-1)])]
  if w['n'] in VLAK and w['t']!='HR':
    m_=z<-.6
    if m_.any():z=np.where(m_,0,z);w['so']=['grond' if q else s for q,s in zip(m_,w['so'])];w['hp']=z
  if MAP=='ams' and w['n']=='Burgemeester Stramanweg':w['hp']=z=np.interp(c_,[0,c_[-1]],[z[0],z[-1]]) if abs(z).max()>8 else z;w['so']=['grond']*n
  if w['n'] in TUN and c_[-1]>150:
    D_,f_=TUN[w['n']];l=[i for i,q in enumerate(w['so']) if q=='tunnel']
    if f_ and w['P'][0][0]<w['P'][-1][0]:f_=(1-f_[1],1-f_[0])
    if f_:i0,i1=int(f_[0]*n),int(f_[1]*n)
    elif l:i0,i1=l[0],l[-1]
    else:continue
    s_=c_[i0:i1+1]-c_[i0];pr=np.maximum(-D_,np.maximum(min(z[i0],0)-.06*s_,min(z[i1],0)-.06*(s_[-1]-s_)));z=z.copy();z[i0:i1+1]=pr;z[:i0]=np.minimum(z[:i0],pr[0]+.07*(c_[i0]-c_[:i0]));z[i1+1:]=np.minimum(z[i1+1:],pr[-1]+.07*(c_[i1+1:]-c_[i1]));w['hp']=z
    for i in range(i0,i1+1):w['so'][i]='tunnel' if z[i]<-2.4 else 'grond'
    print('lange tunnel',w['nr'],w['n'],round(c_[i1]-c_[i0]))
# beschermde kruisingen: de weg die eerst hoger (of lager) lag houdt daar die hoogte
for w in E:
  for x,y,z0,z1 in BW.get(w['nr'],()):
    z=w['hp'];d_=np.array([math.hypot(q[0]-x,q[1]-y) for q in w['P']])
    for zz_,om in((z0,1 if z0>z1 else -1),):
      if om*zz_<=.3:continue
      g=zz_-om*.07*np.maximum(0,d_-6);m_=(om*(g-z)>.05)&(om*g>0);z=np.where(m_,g,z)
      for i in np.flatnonzero(m_&(d_<14)):w['so'][i]='dek' if om>0 else 'onder' if z1>.8 else 'tunnel'
    w['hp']=z
# knopen: alle armen op dezelfde hoogte.""")
r("    gm=[q[0] for q in h if E[q[1]]['so'][q[2]]=='grond' and E[q[1]]['ok'][q[2]]]\n","    gm=[q[0] for q in h if E[q[1]]['so'][q[2]]=='grond' and E[q[1]]['ok'][q[2]]];g2=[q[0] for q in h if so_(q)=='grond'];gm=gm or(g2 if len(g2)>1 else [])\n")
r("  if len(z)<3 or np.abs(z).max()<1:continue\n","  if len(z)<3 or np.abs(z).max()<1 or w['nr'] in BW:continue\n")
r("# resterende steile stukken op de grond afvlakken\n",'''# resterende steile stukken op de grond afvlakken
for w,c in zip(E,CU):
  z=w['hp']
  if len(z)<3 or w['n'] in TUN or w['nr'] in BW or abs(z[0]-z[-1])>.12*c[-1]:continue
  hl=.13 if w['t']!='FP' else .2
  w['hp']=np.minimum(np.maximum(z,np.maximum(z[0]-hl*c,z[-1]-hl*(c[-1]-c))),np.maximum(z,0))
''')
# netwerk splitsen direct na het inlezen
import re
m_=re.search(r"^N=json\.load\([^\n]*\)",s,re.M);assert m_,'N'
s=s[:m_.end()]+f"\nimport sys\nsys.path.insert(0,'/tmp/kijk');from splits import splits;print('splitsingen',splits(N,'{w}'))\n"+s[m_.end():].lstrip(";")
open(f'/home/claude/{w}/z3.py','w').write(s)
