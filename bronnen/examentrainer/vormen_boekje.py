"""Invulvelden voor examens waarbij de leerling in het opgavenboekje schrijft (vmbo-BB): er staat dan geen
"Uitwerkbijlage" bij de vraag. Wordt gebruikt door vormen_auto.py, na de gewone regels.

zet_om(q, context) geeft een vorm in de schrijfwijze van digitaal-vormen.js, of {"plaat": [afbeelding]}: het plaatje uit
de vraag of de bron waarin de leerling tekent. Bij twijfel over de punten kijkt de leerling zelf na ("s" ontbreekt).
"""
import re
import vormen_auto as A

PAREN=[('juist','onjuist'),('waar','niet waar'),('wel','niet'),('wel','geen'),('eens','oneens'),('goed','fout'),('ja','nee'),
       ('wel genoemd','niet genoemd'),('wel last','geen last'),('wel geleerd','niet geleerd'),('feit','mening')]
RIJ=re.compile(r'^\s*\**(\d{1,2})\**[.):]?\s+(?!\|)(\S.*)$')
IMG=re.compile(r'\{img:([^}]+)\}')
TEKEN=re.compile(r'\b(?:teken|kleur|arceer|omcirkel|kruis|kruisjes?|zet|trek|geef|vul|schrijf|laat|construeer|maak|noteer|nummer)\b',re.I)

def tabelpunten(cv,n,p):
    """'indien vier goed | 2', '5 goed | 3', '• drie of twee antwoorden juist | 1' -> puntenregel"""
    if re.search(r'goed (te )?reken|ook goed|mag ook|altijd',cv,re.I): return None
    t={}
    for r in cv.split('\n'):
        m=re.match(r'^\W*(?:indien )?(?:alle )?(\w+)(?: of (\w+))?\b([^|:]*)[|:]\s*(\d+)\s*(?:punt\w*|scorepunt\w*)?\W*$',r.strip(),re.I)
        if not m or not re.search(r'goed|juist|correct',m.group(3),re.I) or re.search(r'minder',r): continue
        for w in (m.group(1),m.group(2)):
            w=(w or '').lower(); k=A.TEL.get(w) or (int(w) if w.isdigit() else None)
            if k: t[k]=int(m.group(4))
    if t and max(t)==n and t[n]==p and all(k in t for k in range(min(k for k in t if t[k]),n+1)): return 'n'+','.join(f'{k}:{v}' for k,v in sorted(t.items(),reverse=True) if v)
    if not t and p==1 and n: return ','.join(map(str,range(n)))
    if not t and p==n and re.search(r'per (?:juist|goed)',cv,re.I): return '|'.join(map(str,range(n)))
    return None

AFTREK=re.compile(r'voor (?:elk|iedere?)\w* (?:fout|foutief|vergeten|onjuist|niet)[^.\n]*?(?:1|één|een) (?:score)?punt(?:en)?[^.\n]*?(?:aftrek|in mindering)|(?:1|één) (?:score)?punt aftrekken voor (?:elk|iedere?)\w* fout',re.I)
def overig(cv,n,p):
    """puntenregel 'max min het aantal fouten' (f) of 'voor elk juist kruisje een punt'"""
    if re.search(r'goed (te )?reken|ook goed|mag ook|altijd|consequent|afwijking|marge',cv,re.I): return None
    if AFTREK.search(cv): return 'f'
    if p==n and re.search(r'voor elk\w* juist\w* [^.\n]*(?:1|één|een) (?:score)?punt toekennen',cv,re.I): return '|'.join(map(str,range(n)))
    return None

def genummerd(t):
    """laatste blok regels 1, 2, 3 … -> (stuk tekst, [zinnen])"""
    r=t.split('\n'); beste=None; i=0
    while i<len(r):
        m=RIJ.match(r[i])
        if m and m.group(1)=='1':
            z=[m.group(2)]; j=i+1
            while j<len(r):
                k=RIJ.match(r[j])
                if k and int(k.group(1))==len(z)+1: z.append(k.group(2)); j+=1
                else: break
            if len(z)>=2: beste=('\n'.join(r[i:j]),z)
            i=j
        else: i+=1
    return beste

def oordelen(cv,n):
    """per stelling het woord uit het voorschrift; None als het geen rijtje 1..n is"""
    uit=[]
    for tab in A.tabellen(cv):   # tabel met kruisjes: 1 | … | X |
        c=[A.cellen(x) for x in tab]; kop=[A.kaal(x) for x in c[0]]; rijen=[x for x in c[1:] if x[0].strip('* ').isdigit()]
        if len(rijen)==n and all(len(x)==len(kop) for x in rijen):
            w=[[kop[j] for j,y in enumerate(x) if j and A.is_kruis(y)] for x in rijen]
            if all(len(x)==1 for x in w): return [x[0] for x in w]
    for x in cv.split('\n'):
        m=re.match(r'^\W*(?:uitspraak|zin|bewering|stelling|nr\.?)?\s*(\d{1,2})\s*[.:=)–-]?\s+(.+?)(?:\s*\|\s*1)?\s*$',x,re.I)
        if m and int(m.group(1))==len(uit)+1 and len(uit)<n: uit.append(m.group(2).strip(' .*').strip())
    return uit if len(uit)==n else None

def stellingen(q):
    g=genummerd(q['tekst'])
    if not g:   # de stellingen of plaatjes 1, 2, 3 … staan in een afbeelding
        w=[]
        while (m:=oordelen(q['cv'],len(w)+1)): w=m
        laag=[x.lower() for x in w]; paar=next((a for a in PAREN if set(laag)==set(a)),None)
        if len(w)<3 or not paar or '{img' not in q['tekst']: return None
        s=tabelpunten(q['cv'],len(w),q['p'])
        return {'v':' | **'+'** | **'.join(paar)+'**\n'+'\n'.join(f'{i+1} | '+' | '.join('(x)' if x==y else '( )' for y in paar) for i,x in enumerate(laag)),**({'s':s} if s else {})}
    stuk,z=g; w=oordelen(q['cv'],len(z))
    if not w: return None
    laag=[re.sub(r'\s*\(.*\)$','',x).lower() for x in w]; paar=None
    for a in PAREN:
        if set(laag)<=set(a) and (len(set(laag))==2 or a[0] in q['tekst'].lower() and a[1] in q['tekst'].lower()): paar=a; break
    if not paar and len(set(laag))==2 and len(z)>2 and all(len(x)<25 and x in q['tekst'].lower() for x in laag): paar=tuple(sorted(set(laag),key=q['tekst'].lower().index))
    if paar:
        naam={x.lower():x for x in w}; kop=[naam.get(x,x) if paar not in PAREN else x for x in paar]
        v=' | **'+'** | **'.join(kop)+'**\n'+'\n'.join(f"{i+1} {s.replace('|','/')} | "+' | '.join('(x)' if x==y else '( )' for y in paar) for i,(s,x) in enumerate(zip(z,laag)))
        s=tabelpunten(q['cv'],len(z),q['p'])
        return {'v':v,'knip':stuk,**({'s':s} if s else {})}
    if any(A.STIP.search(x) for x in z) or max(map(len,w))>40: return None
    return {'v':'\n'.join(f"{i+1} {s.replace('|','/')} | [___ 20]" for i,s in enumerate(z)),'knip':stuk}

def nummers(q,v):
    """tabel met alleen 1, 2, 3 … en kruisjes zonder oordeel: het voorschrift noemt de stellingen op volgorde"""
    tab=[A.cellen(x) for x in v.split('\n')]; kop=[A.kaal(x) for x in tab[0]]; rij=[x for x in tab[1:] if '[?]' in x]
    if not rij or len(rij)!=len(tab)-1: return None
    w=oordelen(q['cv'],len(rij))
    if not w:
        for c in A.tabellen(q['cv']):
            c=[x+['']*(len(kop)-len(x)) for x in [A.cellen(x) for x in c][1:]]
            if len(c)==len(rij) and all(len(x)>2 and sum(A.is_kruis(y) for y in x)==1 for x in c) and all(len(x)>=len(kop) for x in c): w=[kop[[k for k,y in enumerate(x[-len(kop)+1:]) if A.is_kruis(y)][0]+1] for x in c]
    if not w or any(x.lower() not in kop[1:] for x in w): return None
    uit=[' | '.join(x) for x in tab[:1]]+[' | '.join(('(x)' if kop[j]==w[i].lower() else '( )') if y=='[?]' else y for j,y in enumerate(x)) for i,x in enumerate(rij)]
    s=tabelpunten(q['cv'],len(rij),q['p'])
    return {'v':'\n'.join(uit),**({'s':s} if s else {})}

def letterkeuze(q):
    r=q['tekst'].split('\n'); i=next((k for k,x in enumerate(r) if re.match(r'^\W*a\W* \S',x)),None)
    if i is None: return None
    z=[]; j=i
    while j<len(r) and (m:=re.match(r'^\W*([a-h])\W* (\S.*)$',r[j])) and m.group(1)=='abcdefgh'[len(z)]: z.append(m.group(2)); j+=1
    kern=' '.join(x for x in re.split(r'\n\s*\*?(?:Opmerking|indien)',q['cv'],flags=re.I)[0].split('\n') if not x.startswith('maximumscore'))
    goed=re.findall(r'[a-h]',re.sub(r'\ben\b|[–\-,.*\s]',' ',kern)) if re.fullmatch(r'(?:[a-h]|en|[–\-,.*]|\s)+',kern) else []
    if len(z)<3 or len(goed)<2 or any(x not in 'abcdefgh'[:len(z)] for x in goed): return None
    return {'v':'\n'.join(f"{'[x]' if 'abcdefgh'[k] in goed else '[ ]'} | **{'abcdefgh'[k]}** {x.replace('|','/')}" for k,x in enumerate(z)),'knip':'\n'.join(r[i:j]),
            **({'s':'0'} if q['p']==1 else {'s':'k'} if q['p']==len(goed) else {})}

def tabel(q):
    t,cv=q['tekst'],q['cv']
    for tab in reversed(A.tabellen(t)):
        oud='\n'.join(tab); c=A.cv_tabel(cv,tab) or A.cv_regels(cv,tab); k0=[A.cellen(x) for x in tab]
        if len({len(x) for x in k0})!=1 and not c: continue
        kop='**' in tab[0] or not k0[0][0] or all(k0[0][1:]) and len(tab)>2
        plek=[(a,b) for a,x in enumerate(k0) for b,y in enumerate(x) if b and A.leeg(y) and not (a==0 and kop)]
        if not plek: continue
        if c and any(c[a][b] for a,b in plek) and all(A.is_kruis(c[a][b]) or not c[a][b] for a,b in plek):
            vak=[' | '.join(A.VAK if (a,b) in plek else y for b,y in enumerate(x)) for a,x in enumerate(k0)]
            k=A.kruisjes(vak,cv,q['p'])
            if k:
                rond=all('(' in x for x in k[0] if '[' in x or '(x)' in x or '( )' in x); n=sum('(x)' in x for x in k[0]); s=k[1] or (tabelpunten(cv,n,q['p']) or overig(cv,n,q['p']) if n else None)
                return {'v':'\n'.join(k[0]),'knip':oud,**({'s':s} if s else {})}
        if not c and not re.search(r'\bvul\b|tabel hieronder|schrijf|noteer|in volgorde',t,re.I): continue
        k=A.invultabel(tab,cv,q['p'])
        if c and k and k[1] is None and overig(cv,k[2],q['p'])=='f' and all(A.leeg(k0[a][b]) for a,b in plek):   # alle waarden staan in het voorschrift
            goed=[re.sub(r'\*','',c[a][b]).strip() for a,b in plek]
            if len(goed)==k[2] and all(0<len(x)<=14 for x in goed):
                w=iter(goed); return {'v':re.sub(r'\[___ (\d+)\]',lambda m:f'[___ {m.group(1)}={next(w)}]','\n'.join(k[0])),'knip':oud,'s':'f'}
        if k and k[2]<=40 and (not c or q['vorm']=='berekenen'): return {'v':re.sub(r'\[___ 10\]','[___ 7]','\n'.join(k[0]))+'\n[### 4]','knip':oud}   # hulptabel: de berekening hoort erbij
        if k and k[2]<=40: return {'v':'\n'.join(k[0]),'knip':oud,**({'s':k[1]} if k[1] else {})}
    return None

def zinnen(q):
    """zinnen met puntjes: '… een …… remweg dan …', soms met 'Kies uit: ‘langere’ of ‘kortere’'"""
    r=q['tekst'].split('\n'); i=max([k for k,x in enumerate(r) if '→' in x] or [0])
    idx=[k for k in range(i,len(r)) if A.STIP.search(re.sub(r'^[^…]*[‘“"][^’”"]*…[^’”"]*[’”"]','',r[k])) and '|' not in r[k] and '{img' not in r[k]]
    idx=[k for k in idx if len(re.sub(r'[….\s]','',r[k]))>1]
    if not idx or idx!=list(range(idx[0],idx[0]+len(idx))) or len(idx)>8: return None
    stuk='\n'.join(r[idx[0]:idx[-1]+1]); keus=None; voor='\n'.join(r[:idx[0]])
    m=re.search(r'kies (?:steeds |telkens )?(?:uit|tussen)\s*:?\s*(.+)',voor,re.I)
    if m:
        w=[x.strip(" ‘’'\"*.“”") for x in re.split(r'\s+of\s+|,|\s+en\s+',m.group(1).split('. ')[0])]; w=[x for x in w if x]
        if 2<=len(w)<=6 and all(len(x)<40 for x in w): keus=w
    v,n=A.regels_met_stip(stuk)
    if not n or n>12: return None
    v=re.sub(r'\[___ \d+\][ .]*$','[___ 28]',v,flags=re.M)
    if keus: return {'v':re.sub(r'\[___ \d+\]','['+' / '.join(keus)+']',v),'knip':stuk}
    return {'v':v,'knip':stuk}

def plaat(q,ctx):
    """het plaatje waarin de leerling tekent of een kruisje zet"""
    t=q['tekst']
    m=re.search(r'(?:Voorgedrukt in|Uit) de uitwerkbijlage:',t)
    if m and IMG.search(t[m.end():]): return {'plaat':IMG.findall(t[m.end():])}   # formulier als afbeelding
    if A.LABEL in t and IMG.search(t.split(A.LABEL)[-1]) or not TEKEN.search(t): return None
    if re.search(r'(?:teken|welk)\b[^.\n]*\b(?:symbool|schema|schakelschema|pictogram)\b',t.split('→')[-1],re.I) and not re.search(r'(?:maak|teken).*\baf\b',t.split('→')[-1],re.I): return None
    n=int(re.match(r'\d+',q['nr']).group()); al=IMG.findall(t)
    eigen=[x for x in al if re.search(rf'_v0*{n}[a-z]?\.',x)]
    keus=eigen or al or IMG.findall(ctx or '')
    return {'plaat':[keus[-1]]} if keus else None

def zet_om(q,ctx='',eerder=None):
    t=q['tekst']
    if re.search(r'^\*\*[A-H]\*\*\s',t,re.M): return None
    if q['vorm']=='tekenen': return plaat(q,ctx)
    if eerder:
        e=eerder['v']; n=e.count('(x)')
        if '[?]' in e: return nummers(q,e)
        s=n and '[' not in e and (tabelpunten(q['cv'],n,q['p']) or overig(q['cv'],n,q['p']))
        if s: return dict(eerder,s=s)
        return None
    if re.search(r'\[[^\[\]\n]+ / [^\[\]\n]+\]',t): return None   # keuzelijst in de zin: dat herkent digitaal.js zelf
    m=re.search(r'(?:Voorgedrukt in|Uit) de uitwerkbijlage:',t)
    if m and IMG.search(t[m.end():]) and not A.tabellen(t[m.end():]): return plaat(q,ctx)
    v=stellingen(q) or letterkeuze(q) or tabel(q) or (zinnen(q) if q['vorm']!='berekenen' or q['p']<2 else None)
    if v: return v
    if q['vorm'] in('meerkeuze','invullen') and not re.match(r'\W*[A-H]\b(?!\w)',q['cv'].strip()): return plaat(q,ctx)
    return None
