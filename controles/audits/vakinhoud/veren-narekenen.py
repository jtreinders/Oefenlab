import json,re,collections
r=json.load(open('/tmp/veren.json'))
N=lambda s: float(s.replace(',','.').replace('−','-'))
def texts(sc,cls='t-klein'):
    out=[]
    for m in re.finditer(r'<text class="'+cls+r'" x="([\d.]+)" y="([\d.]+)"([^>]*)>([^<]*)</text>',sc):
        try: out.append((float(m.group(1)),float(m.group(2)),N(m.group(4))))
        except ValueError: pass
    return out
def fit(pts):  # lineaire schaal uit (pixel, waarde)
    pts=sorted(set(pts)); (p0,v0),(p1,v1)=pts[0],pts[-1]; a=(v1-v0)/(p1-p0); return lambda p: v0+a*(p-p0)
res=collections.Counter(); vb=[]
def chk(name,ok,info):
    res[(name,'goed' if ok else 'FOUT')]+=1
    if not ok and len(vb)<12: vb.append((name,info))
for x in r:
    t=x['t']; sc=t['scene']; op=t['opdracht']; V={f['label']:f for f in t.get('velden',[])}
    if op.startswith('Lees de lengte van de veer af'):
        m=re.search(r'hang(?:en|t) (\d+) gewichtjes? van (\d+) g\. Zonder gewichtjes is de veer ([\d,]+) cm',t['tekst']); n,mg,L0=int(m.group(1)),N(m.group(2)),N(m.group(3))
        tx=[(y-4,v) for (xx,y,v) in texts(sc)]; f=fit(tx); wy=float(re.search(r'class="wijzer" x1="[\d.]+" y1="([\d.]+)"',sc).group(1)); L=f(wy)
        chk('1 lengte uit tekening',abs(L-V['Lengte van de veer']['waarde'])<0.051,(t['tekst'],round(L,3),V['Lengte van de veer']['waarde']))
        chk('1 uitrekking',abs(V['Uitrekking']['waarde']-(V['Lengte van de veer']['waarde']-L0))<1e-9,t['tekst'])
        chk('1 kracht',abs(V['Kracht op de veer']['waarde']-n*mg/1000*10)<1e-9,(t['tekst'],V['Kracht op de veer']['waarde']))
        key=(L0,mg); 
    elif op.startswith('Hoe groot is de') and 'grafieklijn' in sc:
        d=re.search(r'class="grafieklijn"[^>]* d="([^"]+)"',sc).group(1); pts=[tuple(map(float,p.split())) for p in re.split('[ML]',d) if p.strip()]
        tk=texts(sc); xs=[(xx,v) for (xx,y,v) in tk if y>520 and v!=0]; ys=[(y-4,v) for (xx,y,v) in tk if xx<90]
        if len(xs)<2 or len(ys)<2: chk('2 grafiek: assen gevonden',False,(len(xs),len(ys),tk[:6])); continue
        fx,fy=fit(xs),fit(ys); (px0,py0),(px1,py1)=pts[0],pts[-1]; slope=(fy(py1)-fy(py0))/(fx(px1)-fx(px0))  # cm per N
        chk('2 lijn door oorsprong',abs(fx(px0))<0.03 and abs(fy(py0))<0.03,(fx(px0),fy(py0)))
        val=N(re.search(r'([\d,]+) (?:cm|N)\b',op).group(1))
        if 'Kracht' in V: chk('2 kracht aflezen',abs(val/slope-V['Kracht']['waarde'])<0.03,(op,round(val/slope,3),V['Kracht']['waarde']))
        else: chk('2 uitrekking aflezen',abs(val*slope-V['Uitrekking']['waarde'])<0.03,(op,round(val*slope,3),V['Uitrekking']['waarde']))
    elif op.startswith('Bereken de uitrekking bij'):
        m=re.search(r'gewicht van ([\d,]+) N\. De uitrekking is ([\d,]+) cm\. Daarna hang je er een gewicht van ([\d,]+) N',t['tekst']); F1,u1,F2=map(N,m.groups())
        chk('2 voorspellen',abs(list(V.values())[0]['waarde']-u1*F2/F1)<1e-9,t['tekst'])
    elif op.startswith('Lees de krachtmeter af'):
        tx=[(y-4,v) for (xx,y,v) in texts(sc)]; f=fit(tx); wy=float(re.search(r'class="wijzer" x1="[\d.]+" y1="([\d.]+)"',sc).group(1)); F=f(wy)
        chk('3 kracht uit tekening',abs(F-V['Kracht']['waarde'])<=V['Kracht']['tol']/2+1e-9,(round(F,4),V['Kracht']['waarde'],t['gegevens']))
        chk('3 massa',abs(V['Massa']['waarde']-V['Kracht']['waarde']/10*1000)<1e-6,(V['Massa'],V['Kracht']['waarde']))
        ber=N(re.search(r'bereik van ([\d,]+) N',t['tekst']).group(1)); chk('3 binnen bereik',V['Kracht']['waarde']<=ber,(ber,V['Kracht']['waarde']))
    elif op.startswith('Lees beide krachtmeters af'):
        ws=[float(v) for v in re.findall(r'class="wijzer" x1="[\d.]+" y1="([\d.]+)"',sc)]
        tk=texts(sc); xsplit=270
        vals=[]
        for i,(lo,hi) in enumerate(((0,270),(270,600))):
            tx=[(y-4,v) for (xx,y,v) in tk if lo<=xx<hi]; f=fit(tx); vals.append(f(ws[i]))
        chk('3 lucht uit tekening',abs(vals[0]-V['In lucht']['waarde'])<0.26,(vals,V['In lucht']['waarde']))
        chk('3 water uit tekening',abs(vals[1]-V['In water']['waarde'])<0.26,(vals,V['In water']['waarde']))
        chk('3 opwaartse kracht',abs(V['Opwaartse kracht']['waarde']-(V['In lucht']['waarde']-V['In water']['waarde']))<1e-9,V)
        chk('3 water < lucht',V['In water']['waarde']<V['In lucht']['waarde'],V)
    elif op.startswith('Met welke krachtmeter'):
        m=N(re.search(r'massa van ([\d.,]+) (g|kg)',t['tekst']).group(1)); eenh=re.search(r'massa van ([\d.,]+) (g|kg)',t['tekst']).group(2); Fz=m*(10/1000 if eenh=='g' else 10)
        q=t['vragen'][0]; ber=[N(re.search(r'bereik ([\d,]+) N',o).group(1)) for o in q['opties']]
        goed=[b for b in ber if b>=Fz]; chk('3 keuze krachtmeter',bool(goed) and ber[q['goed']]==min(goed),(t['tekst'],ber,q['goed']))
        chk('3 keuze: niet precies op het bereik',all(abs(b-Fz)>1e-9 for b in ber),(Fz,ber))
    elif op.startswith('Beantwoord de vraag en bereken hoeveel langer'):
        L0=N(re.search(r'zonder gewicht ([\d,]+) cm',t['tekst']).group(1)); L1=N(re.search(r'is de veer ([\d,]+) cm',t['uitleg'][0]).group(1))
        chk('4 blijvend langer',abs(V['Blijvend langer']['waarde']-(L1-L0))<1e-9 and t['vragen'][0]['goed']==1,(t['tekst'],t['uitleg']))
    elif op=='Beantwoord de twee vragen.' and x['id']==2:
        m=re.search(r'Bij ([\d,]+) N rekt veer A ([\d,]+) cm uit en veer B ([\d,]+) cm',t['uitleg'][0]); F,a,b=map(N,m.groups())
        stug=0 if a<b else 1; chk('2 stugste veer',t['vragen'][0]['goed']==stug and t['vragen'][1]['goed']==1-stug,(t['uitleg'],[q['goed'] for q in t['vragen']]))
        # klopt de tekening met de uitleg?
        ds=re.findall(r'class="grafieklijn[^"]*"[^>]* d="([^"]+)"',sc); res[('2 twee veren: lijnen in tekening',len(ds))]+=1
    else: res[('niet nagerekend: '+str(x['id'])+' '+op[:50],'-')]+=1
for k,v in sorted(res.items(),key=str): print(k,v)
for v in vb: print('  VB',v)
