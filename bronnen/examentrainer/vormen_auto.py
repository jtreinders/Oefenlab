#!/usr/bin/env python3
"""Maakt van kruisjestabellen, invultabellen en antwoordregels in de papieren examens echte invulvelden (Facet-stijl).

Gebruik:  python3 bronnen/examentrainer/vormen_auto.py [vak ...]      (na een nieuwe export van data/)
Schrijft site/examentrainer/vormen/<vak>.json in de schrijfwijze van digitaal-vormen.js; daarna versie.py draaien.
Met de hand gemaakte vormen staan in bronnen/examentrainer/vormen-hand/<vak>.json en gaan voor.
Alleen wat zeker is, wordt omgezet; bij twijfel over de punten kijkt de leerling zelf na ("s" ontbreekt).
"""
import json,os,re,sys
HIER=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,HIER); SITE=os.path.join(HIER,'..','..','site','examentrainer')
TEL={'een':1,'één':1,'twee':2,'drie':3,'vier':4,'vijf':5,'zes':6,'zeven':7,'acht':8,'negen':9,'tien':10}
VAK='☐'; STIP=re.compile(r'(?:…|\.{4,}|_{3,})(?:[ ….]*(?:…|\.{4,}|_{3,}))*[.…]*')
LABEL='*Uitwerkbijlage:*'; KRUIS=('x','×','✗','✘','☒','✓','☑')
kaal=lambda s: re.sub(r'\s+',' ',s.replace('*','')).strip().lower()
def cellen(r): return [c.strip() for c in r.split('|')]
def tabellen(t):   # aaneengesloten regels met |
    uit=[]; nu=[]
    for r in t.split('\n')+['']:
        if '|' in r: nu.append(r)
        elif nu: uit.append(nu); nu=[]
    return uit
def cv_tabel(cv,vorm):   # tabel in het correctievoorschrift met dezelfde eerste kolom en evenveel kolommen
    k=[cellen(r) for r in vorm]
    for t in tabellen(cv):
        c=[cellen(r) for r in t if not re.search(r'\|\s*\d+\s*$',r) or len(cellen(r))==len(k[0])]
        for i in range(len(c)-len(k)+1):
            d=c[i:i+len(k)]
            if all(len(a)==len(b) for a,b in zip(k,d)) and sum(kaal(a[0]).strip('…')[:25]==kaal(b[0]).strip('…')[:25] for a,b in zip(k,d))==len(k):
                if any(kaal(x) in KRUIS for b in d for x in b[1:]): d=[[b[0]]+['' if x in('–','-','—','…') else x for x in b[1:]] for b in d]   # streepje of puntjes = geen kruisje
                return d
    return None
NIET=re.compile(r'^\(?(?:geen kruis(?:je)?|[-–—]|niets?)\)?$')
def cv_regels(cv,vorm):
    """voorschrift als 'rij: kolom, kolom' (of 'kolom: rij') -> tabel met kruisjes, zoals cv_tabel"""
    k=[cellen(r) for r in vorm]; n=len(k[0]); kop=[kaal(x) for x in k[0]]; regels=[]
    for r in cv.split('\n'):
        if re.match(r'\W*(?:indien|opmerking|als de|voor elk|per juist)',r,re.I) or re.search(r'\|\s*\d+\s*$',r) or ': ' not in r: continue
        a,_,b=r.lstrip('•- ').rpartition(': '); regels.append((kaal(a).strip(' .:'),kaal(b).strip(' .')))
    m=re.search(r'kruisjes? bij (.+)',cv)
    if n==2 and m and not regels:
        w=[x.strip(' .').lower() for x in re.split(r',| en ',m.group(1).split('|')[0])]
        d=[[x[0],'X' if kaal(x[0]) in w else ''] for x in k]
        return d if sum(bool(x[1]) for x in d)==len(w) else None
    if not regels: return None
    def deel(b,namen):
        if b in namen: return [namen.index(b)]
        uit=[]
        for x in re.split(r'\s*,\s*|\s+en\s+',b):
            m=[i for i,y in enumerate(namen) if y and (x==y or y.endswith(' '+x))]
            if len(m)!=1: return None
            uit+=m
        return uit
    d=[['']*n for _ in k]; rij=[kaal(x[0]).strip(' .:') for x in k]; gezien=set()
    for a,b in regels:
        if a in rij and rij.index(a) not in gezien:
            i=rij.index(a); gezien.add(i)
            if b not in kop[1:] and NIET.match(b): continue
            if b in('x','kruisje') and n==2: d[i][1]='X'; continue
            m=deel(b,['']+kop[1:]) if n>2 else None
            if not m: return None
            for j in m: d[i][j]='X'
        elif a in kop[1:] and n>2:   # per kolom beschreven
            m=deel(re.sub(r' x$','',b),rij)
            if not m: return None
            for i in m: d[i][kop.index(a)]='X'
            gezien.add('kolom')
    if not gezien or (n>2 and 'kolom' not in gezien and len(gezien)!=len([x for x in rij[0 if not '**' in vorm[0] else 1:] if x])): return None
    for a,b in zip(d,k): a[0]=b[0]
    return d
RANG={'eerste':0,'tweede':1,'derde':2,'vierde':3,'vijfde':4}
def rijpunten(cv,p,n):   # '• eerste rij juist | 1', '• tweede en derde rij juist | 1'
    g=[[RANG[w] for w in re.findall('|'.join(RANG),r.lower())] for r in cv.split('\n') if re.match(r'\W*(?:eerste|tweede|derde|vierde).*(?:rij|regel)\w* juist\W*[|:]\s*1',r,re.I)]
    return '|'.join(','.join(map(str,x)) for x in g) if len(g)==p and sorted(sum(g,[]))==list(range(n)) else None
def punten(cv,p,n):
    """puntenregel uit het correctievoorschrift voor n rijen; None = zelf nakijken"""
    c=re.sub(r'\*','',cv).lower()
    if re.search(r'consequent|goed (te )?reken|ook goed|mag ook|ook (?:een |het )?(?:score)?punt|ook toekennen|aftrek|in mindering|vervallen|altijd',c): return None
    ind={}
    for m in re.finditer(r'indien (?:er )?(?:maar |slechts |minder dan |alle )?(\w+)(?: (?:of|en) (\w+))?[^:|\n]*?(?:juist|goed|correct)[^:|\n]*[:|]\s*(\d+)',c):
        for w in (m.group(1),m.group(2)):
            if w in TEL and 'minder dan' not in m.group(0): ind[TEL[w]]=int(m.group(3))
    if ind:
        if ind.get(n)!=p or max(ind.values())!=p or any(k>n for k in ind): return None
        # tussenliggende aantallen moeten bekend zijn, anders zelf nakijken
        laag=min(k for k in ind if ind[k]>0)
        if any(k not in ind for k in range(laag,n+1)): return None
        return 'n'+','.join(f'{k}:{v}' for k,v in sorted(ind.items(),reverse=True) if v)
    if p==1: return ','.join(map(str,range(n)))
    if p==n and re.search(r'per juist\w* (?:ingevulde? |aangekruiste? |geplaatste? )?(?:regel|rij|kruisje|antwoord|uitspraak|bewering|cijfer|letter|naam)\w*[^:|\n]*[:|]\s*1|voor (?:elke|iedere) juist\w* [^:|\n]*[:|]\s*1',c): return '|'.join(map(str,range(n)))
    return None
def kruisjes(regels,cv,p):
    """tabel met ☐ -> (nieuwe regels, puntenregel)"""
    mag=set(); rij=[i for i,r in enumerate(regels) if VAK in r]; c=cv_tabel(cv,regels) or cv_regels(cv,regels)
    if c is None: return [r.replace(VAK,'[?]') for r in regels],None   # hokjes zonder oordeel
    uit=list(regels); per=[]
    for i in rij:
        a=cellen(regels[i]); goed=[]
        for j,x in enumerate(a):
            if x==VAK:
                w=kaal(c[i][j])
                if w in KRUIS: goed.append(j)
                elif w in('(x)','(×)'): mag.add((i,j))
                elif w not in('','☐'): return None
            elif VAK in x: return None
        per.append((a,goed))
    if not any(g for _,g in per): return None
    wil=lambda i,j,g: '[x]' if j in g else '[?]' if (i,j) in mag else '[ ]'
    kol=[sum(x==VAK for x in a) for a,_ in per]; rond=not mag and all(k>=2 for k in kol) and all(len(g)==1 for _,g in per)
    # bij taken of eigenschappen kunnen er meer kruisjes per rij horen: dan geen rondjes, dat zou het antwoord verraden
    t=cv.lower()
    for i,(a,g) in zip(rij,per):
        uit[i]=' | '.join((('(x)' if j in g else '( )') if rond else wil(i,j,g)) if x==VAK else x for j,x in enumerate(a))
    c0=re.sub(r'\*','',cv); fout=re.search(r'(?:elk|bij een|per)\b[^\n]*(?:fout|onjuist|extra|andere?)[^\n]*aftrek',c0,re.I)
    if all(k==1 for k in kol):   # één kolom = samen één veld
        x=[g for _,g in per if g]; per1=re.search(r'per juist \w+[^:|\n]*[|:]\s*1|(?:een )?kruisje bij \w+ \| 1',c0,re.I)
        ind={TEL[m.group(1).lower()]:int(m.group(2)) for m in re.finditer(r'indien (\w+) (?:rijen|regels) juist\w*[^|:\n]*[|:]\s*(\d+)',c0,re.I) if m.group(1).lower() in TEL}
        if p==1: s='0'
        elif per1 and len(x)==p and fout: s='k-'
        elif ind.get(len(rij))==p: s='r'+','.join(f'{k}:{v}' for k,v in sorted(ind.items(),reverse=True) if v)
        else: s=None
    else:
        c1='\n'.join(r for r in c0.split('\n') if not (rond and re.search(r'(?:extra|onjuist|fout)\b.*(?:aftrek|niet toekennen)|alleen toekennen|^opmerking',r,re.I)))
        s=rijpunten(c0,p,len(rij)) or punten(c1,p,len(rij))
    return uit,None if mag else s
def breed(s,k=2): return 6 if s and len(s)<=3 else 24 if k<5 else 10   # grof, zodat de breedte het antwoord niet verklapt
LOS=re.compile(r'^(?:[A-Z]|\d{1,3})$')
def leeg(x): return x=='' or bool(STIP.fullmatch(x)) or x in('…','...')
def is_kruis(x): return kaal(x) in KRUIS
def invultabel(regels,cv,p):
    """lege cellen worden invulvakken -> (nieuwe regels, puntenregel, aantal velden)"""
    c=cv_tabel(cv,regels); uit=[]; n=0; goed=[]; rijen=0
    for i,r in enumerate(regels):
        a=cellen(r)
        if i==0 and any('**' in x for x in a[1:]): uit.append(r); continue
        L=[j for j,x in enumerate(a) if leeg(x) and (j or all(map(leeg,a)))]; g=[]
        for j in L:
            w=re.sub(r'\*','',c[i][j]) if c else ''; g.append(w)
            a[j]='[___ %d%s]'%(breed(re.split(r' / |/',w)[0] if w else '',len(a)),'='+w if LOS.match(w) else ''); n+=1
        a=[x if j in L else regels_met_stip(x) for j,x in enumerate(a)]
        for j,x in enumerate(a):
            if isinstance(x,tuple): a[j]=x[0].strip(); n+=x[1]; g+=['']*x[1]
        if g: rijen+=1; goed.append(g)
        uit.append(' | '.join(a) if g else r)
    s=punten(cv,p,rijen) if c and goed and all(len(g)==1 and LOS.match(g[0]) for g in goed) else None
    if s is None: uit=[re.sub(r'(\[___ \d+)=[^\]]*\]',r'\1]',x) for x in uit]
    return (uit,s,n) if n else None
def regels_met_stip(t):
    n=0
    if any(STIP.search(x) for x in re.findall(r'\$[^$]+\$',t)) or re.search(r'\*\*.*\|.*\*\*',t): return t,0   # puntjes in een formule of in de kop van een tabel
    def f(m):
        nonlocal n; n+=1; return ' [___ %d] '%max(14,min(28,len(m.group(0))))
    t=re.sub(r'(?:%s) *(\(\d\)|\*\*\(?\d\)?\*\*) *(?=(?:%s))'%(STIP.pattern,STIP.pattern),r'\1 ',t)   # "… (1) …" is één vak
    t=re.sub(STIP,f,t); return re.sub(r'  +',' ',t),n
LANG=re.compile(r'((?:^|\W)(?:uitleg|toelichting|berekening|verklaring|reden|conclusie|argument|omdat|want|doordat|zodat|leg uit[^\n|]*)\b[^\n|]{0,40}?)[ ]*\[___ \d+\][ .]*$',re.I|re.M)
def na(o): o['v']=LANG.sub(r'\1\n[### 2]',o['v']); return o
ZO=re.compile(r'^\W*(?:schrijf|noteer|doe|geef|vul|maak)\b.*(?:zo|zó|zò|als volgt|onderstaande wijze)\b.*:\W*$',re.I)
def sjabloon(t):
    """antwoordregels na 'Schrijf je antwoord zo op:' -> (stuk tekst, velden)"""
    r=t.split('\n')
    for i in range(len(r)-1,-1,-1):
        if ZO.match(r[i]):
            j=i+1; v=[]; n=0
            while j<len(r) and r[j].strip() and '{img' not in r[j] and '|' not in r[j] and len(r[j])<160:
                x,k=regels_met_stip(r[j])
                if not k and re.search(r'[=:]\s*$',r[j]): x=r[j].rstrip()+' [___ 20]'; k=1
                if not k: return None
                v.append(x.strip()); n+=k; j+=1
            v=[re.sub(r'\[___ \d+\]$','[### 2]',x) if re.match(r'\W*(?:zin|uitleg|verklaring|reden|argument|conclusie|toelichting)\b',x,re.I) else re.sub(r'\[___ \d+\]$','[___ 28]',x) if re.match(r'\W*(?:voordeel|nadeel|eigenschap|rol|periode|oorzaak|gevolg|functie|verschil)',x,re.I) else x for x in v]
            if n: return '\n'.join(r[i:j]),'\n'.join(v)
            return None
    return None
def zet_om(q):
    t,cv,p=q['tekst'],q['cv'],q['p']
    if re.search(r'^\*\*[A-H]\*\*\s',t,re.M) or q['vorm']=='tekenen': return None
    i=t.rfind(LABEL); stuk=t[i+len(LABEL):].strip('\n') if i>=0 else ''
    if i>=0 and '{img' in stuk: return None
    if re.search(r'omcirkel|streep|onderstreep',(stuk or t).lower()): return None
    bron=stuk if i>=0 else t
    for tab in tabellen(bron):   # lege tabel waarin het voorschrift alleen kruisjes heeft: dan zijn alle lege cellen hokjes
        c=cv_tabel(cv,tab) or cv_regels(cv,tab)
        if i>=0 and not c and len(cellen(tab[0]))>2 and (re.search(r'kruisjes?\b|kruis .* aan',t+cv) or all(re.search(r'\b(?:on)?juist|\b(?:niet )?waar\b|^ja$|^nee$|^wel|^niet|kleiner|groter|gelijk|toe$|af$|daalt|stijgt',kaal(x)) for x in cellen(tab[0])[1:])) and '→' not in stuk: c=[[ 'X' if a and b else '' for b,_ in enumerate(cellen(r))] for a,r in enumerate(tab)]
        if i>=0 and c and not any(VAK in r for r in tab):
            kop='**' in tab[0]; plek=[(a,b) for a,r in enumerate(tab) for b,x in enumerate(cellen(r)) if (a or not kop) and b and leeg(x) and not (a==0 and len(cellen(r))>2)]
            if plek and any(c[a][b] for a,b in plek) and all(is_kruis(c[a][b]) or not c[a][b] or kaal(c[a][b])=='(x)' for a,b in plek):
                n=[' | '.join(VAK if (a,b) in plek else '' if (a,b)==(0,0) and leeg(x) else x for b,x in enumerate(cellen(r))) for a,r in enumerate(tab)]
                bron=stuk=bron.replace('\n'.join(tab),'\n'.join(n))
    for tab in tabellen(bron):
        if any(VAK in r for r in tab):
            k=kruisjes(tab,cv,p)
            if not k: return None
            nieuw='\n'.join(k[0]); oud='\n'.join(tab)
            if VAK in bron.replace(oud,''): return None
            o={'v':bron.replace(oud,nieuw) if i>=0 else nieuw}
            if STIP.search(o['v']): o['v'],_=regels_met_stip(o['v']); k=(k[0],None)
            if i<0: o['knip']=oud
            if k[1]: o['s']=k[1]
            return o
    if VAK in t: return None
    if i>=0:
        v=stuk; n=0; S=[]
        for tab in tabellen(stuk):
            k=invultabel(tab,cv,p)
            if k: v=v.replace('\n'.join(tab),'\n'.join(k[0])); n+=k[2]; S.append(k[1])
        v2=[]; m=n
        for r in v.split('\n'):
            if '[___' not in r:
                r,k=regels_met_stip(r); n+=k
                if not k and re.match(r'\W*(?:conclusie|berekening|uitleg|antwoord|toelichting|verklaring)\b[^|]{0,60}:\W*$',r,re.I): r=r.rstrip()+' [### 3]'; n+=1
            v2.append(r)
        v2='\n'.join(v2); s=S[0] if len(S)==1 and n==m else None
        if not s: v2=re.sub(r'(\[___ \d+)=[^\]]*\]',r'\1]',v2)
        return {'v':v2,**({'s':s} if s else {})} if 0<n<=24 else None
    s=sjabloon(t)
    if s: return {'v':s[1],'knip':s[0]}
    return None
if __name__=='__main__':
    import vormen_boekje as boekje   # vmbo-BB: invullen in het opgavenboekje
    idx=json.load(open(SITE+'/data/index.json')); wil=sys.argv[1:]; HAND={}
    for f in sorted(os.listdir(HIER+'/vormen-hand')): HAND.update(json.load(open(f'{HIER}/vormen-hand/{f}')))
    for vak in idx['vakken']:
        if wil and vak['id'] not in wil: continue
        b=json.load(open(f"{SITE}/data/{vak['bestand']}")); hand={q['id']:HAND[q['id']] for q in b['vragen'] if q['id'] in HAND}; uit={}; a=0
        for q in b['vragen']:
            if q['id'] in hand:
                if hand[q['id']]: uit[q['id']]=hand[q['id']]
                continue
            v=zet_om(q)
            if '-BB-' in q['ex'] and not (v and v.get('s')): v=boekje.zet_om(q,(b['contexten'].get(f"{q['ex']}|{q['ctx']}") or {}).get('tekst',''),v) or v
            if v: uit[q['id']]=na(v) if 'v' in v else v; a+=1
        if uit: open(f"{SITE}/vormen/{vak['id']}.json",'w',encoding='utf-8').write('{\n'+',\n'.join(json.dumps(k)+': '+json.dumps(x,ensure_ascii=False) for k,x in uit.items())+'\n}\n')
        print(vak['id'],'met de hand',len(uit)-a,'automatisch',a,'waarvan zelf nagekeken',sum('s' in x for k,x in uit.items() if k not in hand))
