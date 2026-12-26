import json,re
d=json.load(open('/tmp/massa.json'))
B={'H':1.0,'C':12.0,'N':14.0,'O':16.0,'F':19.0,'Na':23.0,'Mg':24.3,'Al':27.0,'Si':28.1,'P':31.0,'S':32.1,'Cl':35.5,'K':39.1,'Ca':40.1,'Fe':55.8,'Cu':63.5,'Zn':65.4,'Br':79.9,'Ag':107.9,'Sn':118.7,'I':126.9,'Ba':137.3,'Hg':200.6,'Pb':207.2,'Ti':47.9,'Sb':121.8,'Cr':52.0,'Mn':54.9,'Ni':58.7,'Li':6.9,'Au':197.0}
for e,v in d['AM'].items():
    if e in B and abs(B[e]-v)>1e-9: print('AM wijkt af',e,v,B[e])
    if e not in B: print('niet in mijn tabel',e,v)
def parse(f):
    def p(s):
        out={}; i=0
        while i<len(s):
            if s[i]=='(':
                j=s.index(')',i); m=re.match(r'\d+',s[j+1:]); n=int(m.group()) if m else 1
                for k,v in p(s[i+1:j]).items(): out[k]=out.get(k,0)+v*n
                i=j+1+(len(m.group()) if m else 0)
            else:
                m=re.match(r'([A-Z][a-z]?)(\d*)',s[i:]); out[m[1]]=out.get(m[1],0)+int(m[2] or 1); i+=len(m[0])
        return out
    return p(f)
A=d['AM']; M=lambda f: sum(A[e]*n for e,n in parse(f).items())
bad=0
for f,m in d['mm']:
    if abs(M(f)-m)>1e-6: bad+=1; print('mm',f,m,M(f))
for f,e,pc in d['pct']:
    w=parse(f)[e]*A[e]/M(f)*100
    if abs(w-pc)>1e-6: bad+=1; print('pct',f,e,pc,w)
print('mm/pct fouten',bad, 'van', len(d['mm'])+len(d['pct']))
for m,x,cs in d['cands']: print(m,x,[(c,round(p,1),ok,n) for c,p,ok,n in cs])
def tok(t): n,f=t.split(' ',1); return int(n),f
badrx=0
for txt,nL,mv in d['vb']:
    ts=[tok(t) for t in txt.split(' + ')]
    L={};R={}
    for i,(n,f) in enumerate(ts):
        for e,k in parse(f).items():
            D=L if i<nL else R; D[e]=D.get(e,0)+n*k
    if L!=R: badrx+=1; print('niet in balans',txt,nL)
    for i,(n,f) in enumerate(ts):
        if abs(n*M(f)-mv[i])>1e-6: print('mv',txt,i)
print('verbrandingen',len(d['vb']),'niet in balans',badrx)
cnt={}; fout=0
for q in d['items']:
    t=q['type']; cnt[t]=cnt.get(t,0)+1
    if t=='vt':
        ts=[tok(x) for x in q['rx']]; w=q['given']*ts[q['b']][0]*M(ts[q['b']][1])/(ts[q['a']][0]*M(ts[q['a']][1]))
        if abs(w-q['want'])>1e-6*w or w<=0: fout+=1; print('vt',q)
    if t=='om':
        ts=[tok(x) for x in q['rx']]; need=q['mLim']*ts[q['exc']][0]*M(ts[q['exc']][1])/(ts[q['lim']][0]*M(ts[q['lim']][1]))
        if abs(need-q['react'])>1e-6 or abs(q['mExc']-need-q['rest'])>1e-6 or q['rest']<1 or need<.5: fout+=1; print('om',q)
    if t in('meet','cmp'):
        ps={c:parse(c)[q['m']]*A[q['m']]/M(c)*100 for c in q['c']}
        best=min(ps,key=lambda c:abs(ps[c]-q['given']))
        marge=sorted(abs(ps[c]-q['given']) for c in ps)
        if best!=q['target'] or marge[1]-marge[0]<2: fout+=1; print(t,q,ps)
        if t=='meet' and abs(ps[q['target']]-q['given'])>0.35: fout+=1; print('meet ver van doel',q,ps[q['target']])
print(cnt,'afwijkend',fout)
for txt,nL,mv in d['vb']: print('  ',txt.replace(' + ',' + ',1), '|', nL)
