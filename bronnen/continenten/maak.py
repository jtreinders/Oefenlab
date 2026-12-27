"""Maakt site/aardrijkskunde/continenten-op-drift/aarde.js: kustlijnen van nu per plaat, met de draaiing van elke plaat per 10 miljoen jaar
en de plaatgrenzen per 20 miljoen jaar. Bron: Merdith e.a. (2021), doi 10.5281/zenodo.13635864, CC BY 4.0, via de GPlates Web Service.
Gebruik: python3 bronnen/continenten/maak.py   (haalt gegevens op bij gws.gplates.org)"""
import json,math,sys,time,urllib.request as U
from pathlib import Path
from collections import defaultdict
UIT=Path(__file__).resolve().parents[2]/'site/aardrijkskunde/continenten-op-drift/aarde.js'; M='model=MERDITH2021'
def haal(u):
    for k in range(4):
        try: return json.loads(U.urlopen(U.Request('https://gws.gplates.org/'+u,headers={'User-Agent':'Oefenlab/1.0 (onderwijs; https://jtreinders.nl)'}),timeout=150).read())
        except Exception as e: print(u[:80],e,file=sys.stderr); time.sleep(4*(k+1))
    raise SystemExit('ophalen mislukt')
def dp(p,e): # Douglas-Peucker in graden, met de lengte gecorrigeerd voor de breedte
    if len(p)<3: return p
    (a,b),(c,d)=p[0],p[-1]; w=math.cos(math.radians((b+d)/2)); L=math.hypot((c-a)*w,d-b); m,k=0,0
    for i in range(1,len(p)-1):
        x,y=p[i]; q=abs((c-a)*w*(b-y)-(a-x)*w*(d-b))/L if L>1e-9 else math.hypot((x-a)*w,y-b)
        if q>m: m,k=q,i
    return dp(p[:k+1],e)[:-1]+dp(p[k:],e) if m>e else [p[0],p[-1]]
def opp(p): return abs(sum((p[i][0]*p[(i+1)%len(p)][1]-p[(i+1)%len(p)][0]*p[i][1])*math.cos(math.radians(p[i][1])) for i in range(len(p))))/2
ringen=[]
for f in haal('reconstruct/coastlines_low/?time=0&'+M)['features']:
    g=f['geometry']
    for poly in ([g['coordinates']] if g['type']=='Polygon' else g['coordinates']):
        r=poly[0]
        if opp(r)<3: continue
        h=len(r)//2; s=dp(r[:h+1],.35)[:-1]+dp(r[h:],.35)
        if len(s)>4: ringen.append([[round(x,1),round(y,1)] for x,y in s[:-1]])
def pids(P):
    uit=[]
    for i in range(0,len(P),60): uit+=haal('reconstruct/assign_points_plate_ids?points='+','.join(f'{y},{x}' if False else f'{x},{y}' for x,y in P[i:i+60])+'&'+M)
    return uit
proef=[]; 
for r in ringen: 
    n=len(r); mx=sum(p[0] for p in r)/n; my=sum(p[1] for p in r)/n
    for k in range(7): x,y=r[k*n//7]; proef.append((round(x+(mx-x)*.12,2),round(y+(my-y)*.12,2)))
q=pids(proef); vak=defaultdict(list)
for i,r in enumerate(ringen):
    t=[x for x in q[i*7:i*7+7] if x]; vak[max(set(t),key=t.count) if t else 0].append(r)
PUNT=json.load(open(Path(__file__).with_name('punten.json'))); np=[(p[1],p[2]) for p in PUNT]; pp=pids(np)
print({p[0]:a for p,a in zip(PUNT,pp)})
ids=sorted(set(vak)|set(pp)-{0}); T=list(range(0,321,10)); rot={i:[] for i in ids}
for t in T:
    d=haal(f'rotation/get_quaternions?times=[{t}]&pids=[{",".join(map(str,ids))}]&{M}'); e=next(iter(d.values()))
    for i in ids: rot[i].append([round(v,4) for v in e[str(i)]])
grens={}
for t in range(0,321,20):
    G={'r':[],'s':[]}
    for f in haal(f'topology/plate_boundaries/?time={t}&{M}')['features']:
        k={'MidOceanRidge':'r','ContinentalRift':'r','SubductionZone':'s'}.get(f['properties']['type'])
        if not k: continue
        for l in ([f['geometry']['coordinates']] if f['geometry']['type']=='LineString' else f['geometry']['coordinates']):
            s=dp(l,.8)
            if len(s)>1 and sum(math.dist(s[i],s[i+1]) for i in range(len(s)-1))>2: G[k].append([[round(x),round(y)] for x,y in s])
    grens[t]=G
P=lambda r:[v for p in r for v in p]
uit="// Gemaakt door bronnen/continenten/maak.py. Merdith e.a. (2021), CC BY 4.0, vereenvoudigd. Ringen: lengte, breedte om en om.\n"
uit+='export const LAND = '+json.dumps({str(k):[P(r) for r in v] for k,v in vak.items()},separators=(',',':'))+';\n'
uit+='export const DRAAI = '+json.dumps({str(k):v for k,v in rot.items()},separators=(',',':'))+'; // quaternion per 10 miljoen jaar\n'
uit+='export const GRENS = '+json.dumps({str(t):{k:[P(l) for l in v] for k,v in g.items()} for t,g in grens.items()},separators=(',',':'))+'; // r = rug of rift, s = subductie\n'
uit+='export const PUNT = '+json.dumps({p[0]:[p[1],p[2],a] for p,a in zip(PUNT,pp)},separators=(',',':'))+'; // lengte, breedte, plaat\n'
UIT.write_text(uit); print(len(uit),len(ringen),len(ids))
