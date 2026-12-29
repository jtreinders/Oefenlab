# drukte.py : intensiteiten van Rijkswaterstaat (INWEVA 2025, werkdag) aan wegen in net.bin hangen (q = motorvoertuigen per etmaal / 100, per rijrichting) en uurverdeling
import struct,csv,json,gzip,math,numpy as np,sys,collections as C
from shapely.geometry import LineString;from shapely.strtree import STRtree
D='/home/claude/drukte/i25/INWEVA_2025/';n=D+'INWEVA_2025_netwerk/INWEVA2025'
b=open(n+'.dbf','rb').read();N,h,r=struct.unpack('<IHH',b[4:12]);F=[];o=32
while b[o]!=13:F.append((b[o:o+11].split(b'\0')[0].decode(),b[o+16]));o+=32
R=[]
for i in range(N):
  q=b[h+i*r+1:h+(i+1)*r];p=0;d={}
  for f,l in F:d[f]=q[p:p+l].decode('utf8','replace').strip();p+=l
  R.append(d)
s=open(n+'.shp','rb').read();o=100;G=[]
while o<len(s):
  l=struct.unpack('>I',s[o+4:o+8])[0]*2;c=s[o+8:o+8+l];o+=8+l
  if struct.unpack('<I',c[:4])[0]==0:G.append(None);continue
  t=struct.unpack('<I',c[:4])[0];np_,pt=struct.unpack('<II',c[36:44]);G.append(np.frombuffer(c,'<f8',pt*2,44+4*np_).reshape(-1,2))
print(R[0],len(R),len(G))
K=next(k for k in R[0] if 'VBN' in k.upper() or 'ID' in k.upper());W={q['VBN_ID']:q for q in csv.DictReader(open(D+'inweva_werkdag_2025DEC.csv',encoding='utf-8-sig'),delimiter=';')}
fl=lambda v:float((v or '0').replace(',','.') or 0)
wu=np.zeros(24);du=np.zeros(24)
for f,a,k in(('werkdag_uren','WR',wu),('weekdag_uren','WK',du)):
  rd=csv.DictReader(open(D+f'inweva_{f}_2025DEC.csv',encoding='utf-8-sig'),delimiter=';');kn=[c for c in rd.fieldnames if c.startswith('AL_') and c[3:5].isdigit()];kv=[c for c in rd.fieldnames if (c.startswith('L2_') or c.startswith('L3_')) and c[3:5].isdigit()]
  for q in rd:
    for i,c in enumerate(kn):k[i]+=fl(q[c])
we=(7*du-5*wu)/2;P=lambda v:[round(float(x),2) for x in v/v.sum()*100];print('werkdag',P(wu));print('weekend',P(we),'weekend/werkdag totaal',round(we.sum()/wu.sum(),2))
S='/tmp/site.AT8z/voorrang-in-de-stad/'
for st,OX,OY in(('',233500,582500),('utrecht/',136500,455500),('amsterdam/',121500,487000)):
  L=[(LineString(g-[OX,OY]),W[r_[K]]) for g,r_ in zip(G,R) if g is not None and len(g)>1 and r_[K] in W and abs(g[0][0]-OX)<16000 and abs(g[0][1]-OY)<14000];T=STRtree([l for l,_ in L]);f=S+st+'net.bin';J=json.loads(gzip.open(f).read());c=C.defaultdict(list);m=0
  for w in J['wegen']:
    w.pop('q',None);w.pop('qv',None)
    if w['t'] not in('HR','RB','NRB') or w['f']>5:continue
    g=LineString([(w['p'][i]/10,w['p'][i+1]/10) for i in range(0,len(w['p']),2)]);best=None
    if g.length<15:continue
    a=g.interpolate(.45,True);z=g.interpolate(.55,True);hk=math.atan2(z.y-a.y,z.x-a.x);md=g.interpolate(.5,True)
    for i in T.query(md.buffer(14)):
      l,q=L[i];s_=l.project(md);u,v=l.interpolate(max(0,s_-5)),l.interpolate(min(l.length,s_+5));cs=math.cos(math.atan2(v.y-u.y,v.x-u.x)-hk);d=l.distance(md)
      if (cs if w['e'] else abs(cs))<.9 or d>12:continue
      if best is None or d<best[0]:best=(d,q)
    if best:q=best[1];al=fl(q['AL_E_WR']);w['q']=round(al/100);w['qv']=round(fl(q['VRPC_E_WR']));m+=1;c[(w['t'],w['f'])].append((al,g.length))
  print(st or 'groningen',len(L),'vakken; wegen',m,{k:(round(sum(a*b for a,b in v)/sum(b for _,b in v)),round(sum(b for _,b in v))) for k,v in sorted(c.items())})
  if len(sys.argv)>1:open(f,'wb').write(gzip.compress(json.dumps(J,separators=(',',':'),ensure_ascii=False).encode(),9))
u=json.load(open('/home/claude/drukte/u.json'))['features'];print(sorted({(q['properties']['WEGNR'],q['properties']['GEM_WERKDAG_ETMAAL_TOTAAL']) for q in u})[:20])
