import json,re,math,collections
r=json.load(open('/tmp/krachten-samenstellen.json'))
N=lambda s: float(s.replace('\u00a0','').replace(' ','').replace(',','.'))
res=collections.Counter(); vb=[]
def chk(n,ok,info):
    res[(n,'goed' if ok else 'FOUT')]+=1
    if not ok and len(vb)<14: vb.append((n,info))
def vec(v,sch): 
    F=v['mm']/10*sch; return (F*math.cos(math.radians(v['hoek'])),F*math.sin(math.radians(v['hoek'])))
def ontbind(F,hF,ha,hb):
    a,b,f=[math.radians(x) for x in (ha,hb,hF)]
    det=math.cos(a)*math.sin(b)-math.sin(a)*math.cos(b)
    Fa=(F*math.cos(f)*math.sin(b)-F*math.sin(f)*math.cos(b))/det; Fb=(math.cos(a)*F*math.sin(f)-math.sin(a)*F*math.cos(f))/det
    return Fa,Fb
red=collections.OrderedDict(); rek=collections.Counter()
for x in r:
    if 'err' in x: res[('ERR',x['s'],x['err'][:60])]+=1; continue
    t=x['t']; s=x['s']; so=t.get('soort'); inv={f['label']:f for f in t.get('invoer',[])}
    if so=='redeneer':
        red.setdefault((s,t['tekst'],re.sub(r'<[^>]+>','',t['opdracht'])),(t['keuzes'],t['goed'],t['uitleg'])); continue
    if s=='lijn':
        tot=sum(k['F']*k['r'] for k in t['krachten']); 
        chk('lijn nettokracht',abs(abs(tot)-t['Fres'])<1e-9 and abs(inv['Nettokracht']['waarde']-abs(tot))<1e-9 and ((tot<0)==(t['richting']=='l') or tot==0),(t['tekst'],t['Fres'],t['richting']))
        # tekst klopt met krachten
        fs=[N(v) for v in re.findall(r'= ([\d\u00a0 ,]+) N',t['tekst'])]; chk('lijn tekst=krachten',sorted(fs)==sorted(k['F'] for k in t['krachten']),(t['tekst'],t['krachten']))
        chk('lijn richting in tekst',all((('naar links' if k['r']<0 else 'naar rechts') in t['tekst']) for k in t['krachten']),t['tekst'])
    elif s in('kopstaart','para') or so=='res':
        vs=[vec(v,t['schaal']) for v in t['vast']]; R=math.hypot(sum(v[0] for v in vs),sum(v[1] for v in vs))
        f=list(inv.values())[0] if inv else None
        if f: chk(s+'/'+str(so)+' resultante',abs(f['waarde']-R)<=max(1e-6,0.001*R),(t['tekst'][:120],f['waarde'],round(R,2)))
        else: res[(s+' zonder invoer','-')]+=1
        if f: rek[(s,so,'tol/antwoord',round(f['tol']/f['waarde'],2))]+=1
        labs=[N(re.search(r'= ([\d\u00a0 ,]+) ',v['label']).group(1)) for v in t['vast'] if re.search(r'= ([\d\u00a0 ,]+) ',v.get('label',''))]
        for v,l in zip(t['vast'],labs): chk(s+' label = pijllengte × schaal',abs(l-v['mm']/10*t['schaal'])<=0.013*l+1e-9,(v['label'],v['mm'],t['schaal']))
    elif s=='ontbind' or so=='kabel':
        v=t['vast'][0]; F=v['mm']/10*t['schaal']; Fa,Fb=ontbind(F,v['hoek'],t['richtingen'][0],t['richtingen'][1])
        chk(str(so or s)+' componenten',abs(abs(Fa)-t['Fa'])<=0.002*F+1e-6 and abs(abs(Fb)-t['Fb'])<=0.002*F+1e-6,(t['tekst'][:100],t['Fa'],t['Fb'],round(Fa,1),round(Fb,1),t['richtingen'],v['hoek']))
        for f in t['invoer']: chk(str(so or s)+' invoer is een component',any(abs(f['waarde']-c)<1e-6 for c in (t['Fa'],t['Fb'])),f)
        l=re.search(r'= ([\d\u00a0 ,]+) N',v['label']); 
        if l: chk(str(so or s)+' label = pijllengte × schaal',abs(N(l.group(1))-F)<=0.013*F,(v['label'],F))
    elif so=='vwoReken':
        rek[('vwoReken',re.sub(r'[\d,]+','#',t['tekst'])[:90],re.sub(r'<[^>]+>','',t['opdracht'])[:70])]+=1
    else: res[('onbekend',s,so)]+=1
for k,v in sorted(res.items(),key=str): print(k,v)
for v in vb: print('  VB',v)
for k,v in rek.items(): print('  ',k,v)
json.dump([[k[0],k[1],k[2],v[0],v[1],v[2]] for k,v in red.items()],open('/tmp/krachten-samenstellen-redeneren.json','w'),ensure_ascii=False)
print('redeneervragen',len(red))
