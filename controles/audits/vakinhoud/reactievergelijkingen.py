import json,re
from playwright.sync_api import sync_playwright
P='../../../site/scheikunde/reactielab.html'
src=open(P,encoding='utf-8').read(); a='function makeCountItem(rx){'; assert src.count(a)==1
src=src.replace(a,'window.__R={get RX(){return RX},parseFormula,sideCount,isBalanced,mk:rx=>makeCountItem(rx)};'+a)
def parse(f):
    # eigen ontleder: elementen, getallen, haakjes; subscript-tekens naar cijfers
    f=f.translate(str.maketrans('₀₁₂₃₄₅₆₇₈₉','0123456789'))
    def blok(i):
        m={}
        while i<len(f) and f[i]!=')':
            if f[i]=='(':
                sub,i=blok(i+1); i+=1
                n=re.match(r'\d+',f[i:]); k=int(n.group(0)) if n else 1; i+=len(n.group(0)) if n else 0
                for e,v in sub.items(): m[e]=m.get(e,0)+v*k
            else:
                el=re.match(r'[A-Z][a-z]?',f[i:]); assert el,(f,i)
                i+=len(el.group(0)); n=re.match(r'\d+',f[i:]); k=int(n.group(0)) if n else 1; i+=len(n.group(0)) if n else 0
                m[el.group(0)]=m.get(el.group(0),0)+k
        return m,i
    return blok(0)[0]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=swiftshader'])
    pg=b.new_page(); errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.route('**/reactielab.html',lambda r:r.fulfill(body=src,content_type='text/html; charset=utf-8'))
    pg.goto('http://localhost:8765/scheikunde/reactielab.html'); pg.wait_for_function('window.__R',timeout=10000)
    d=pg.evaluate('''()=>{const R=window.__R;const out={rx:[],items:[]};
      for(const rx of R.RX){out.rx.push({set:rx.set,key:rx.key,L:rx.L.map(t=>t.f),R:rx.R.map(t=>t.f),sol:rx.sol,pf:Object.fromEntries([...rx.L,...rx.R].map(t=>[t.f,R.parseFormula(t.f)]))})}
      for(const rx of R.RX.filter(r=>['e','m'].includes(r.set))){for(let i=0;i<40;i++){const it=R.mk(rx);out.items.push({key:rx.key,L:rx.L.map(t=>t.f),R:rx.R.map(t=>t.f),c:it.c,cl:R.sideCount(rx,it.c,'L'),cr:R.sideCount(rx,it.c,'R'),bal:R.isBalanced(rx,it.c)})}}
      return out}''')
    b.close()
bad=0; forms=set()
for rx in d['rx']:
    for f,pf in rx['pf'].items():
        forms.add(f)
        if parse(f)!=pf: bad+=1; print('ONTLEDING ANDERS',f,pf,parse(f))
    # oplossing in balans en kleinste gehele getallen
    from math import gcd
    from functools import reduce
    tot={}
    for side,sgn,off in (('L',1,0),('R',-1,len(rx['L']))):
        for j,f in enumerate(rx[side]):
            for e,v in parse(f).items(): tot[e]=tot.get(e,0)+sgn*v*rx['sol'][off+j]
    if any(tot.values()) or reduce(gcd,rx['sol'])!=1: bad+=1; print('NIET IN BALANS',rx['key'],tot)
n=0; kl=0
for it in d['items']:
    L={};R={}
    for j,f in enumerate(it['L']):
        for e,v in parse(f).items(): L[e]=L.get(e,0)+v*it['c'][j]
    for j,f in enumerate(it['R']):
        for e,v in parse(f).items(): R[e]=R.get(e,0)+v*it['c'][len(it['L'])+j]
    n+=1; kl+=it['bal']
    if L!=it['cl'] or R!=it['cr'] or (L==R)!=it['bal']: bad+=1; print('TELLING ANDERS',it['key'],it['c'],L,it['cl'],R,it['cr'],it['bal'])
print('vergelijkingen',len(d['rx']),'formules',len(forms),'telvragen',n,'waarvan kloppend',kl,'afwijkingen',bad,errs[:2])
print(sorted(f for f in forms if '(' in f)[:20])
