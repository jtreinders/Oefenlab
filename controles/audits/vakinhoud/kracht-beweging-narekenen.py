import json,re,math,collections
r=json.load(open('/tmp/kracht-beweging.json'))
def N(s): 
    s=s.replace('\u202f','').replace(' ','')
    if re.fullmatch(r'\d{1,3}(\.\d{3})+(,\d+)?',s): s=s.replace('.','')
    return float(s.replace(',','.'))
num=r'(\d[\d.]*(?:,\d+)?)'
def g_of(a):
    m=re.search(r'g = '+num,a); return N(m.group(1)) if m else None
bad=collections.Counter(); ok=collections.Counter(); onb=collections.Counter(); vb={}
def near(x,y): return abs(x-y)<=1e-6*max(1,abs(y))
for q in r['q']:
    a=re.sub(r'<[^>]+>',' ',q['ask'] or ''); big=q['big']; st=[s for s in q['steps'] if s['opts'] is None]
    if not st: continue
    exp=None; g=g_of(a)
    def m1(p): 
        m=re.search(p,a); return [N(x) for x in m.groups()] if m else None
    v=None
    if (v:=m1(r'\(m = '+num+r' kg\) trekt op met een nettokracht van '+num+' N')): exp=[v[1]/v[0]]
    elif (v:=m1(r'auto van '+num+' kg versnelt met '+num)): exp=[v[0]*v[1]]
    elif (v:=m1(r'nettokracht van '+num+r' N\. De versnelling is '+num)): exp=[v[0]/v[1]]
    elif (v:=m1(r'van '+num+' kg trekt in '+num+' s op van 0 tot '+num)): exp=[v[2]/v[1],v[0]*v[2]/v[1]]
    elif (v:=m1(r'van '+num+' kg remt in '+num+' s af van '+num)): exp=[v[2]/v[1],v[0]*v[2]/v[1]]
    elif (v:=m1(r'kist '+num+' m over de vloer met een kracht van '+num)): exp=[v[0]*v[1]]
    elif (v:=m1(r'verricht '+num+' J arbeid door een kist met een kracht van '+num)): exp=[v[0]/v[1]]
    elif (v:=m1(r'constante snelheid '+num+r' km\. De aandrijfkracht is '+num)): exp=[v[0]*1000*v[1]] 
    elif (v:=m1(r'stenen van '+num+' kg met constante snelheid '+num+' m omhoog')): exp=[v[0]*g,v[0]*g*v[1]]
    elif (v:=m1(r'\(m = '+num+r' kg\) staat stil op de rand van een halfpipe van '+num)): exp=[v[0]*g*v[1]]
    elif (v:=m1(r'appel van '+num+' g hangt '+num)): exp=[v[0]/1000*g*v[1]]
    elif (v:=m1(r'doos van '+num+r' kg staat op een plank\. Hij heeft '+num+' J')): exp=[v[1]/(v[0]*g)]
    elif (v:=m1(r'bal van '+num+' kg ligt bovenop een toren van '+num)): exp=[v[0]*g*v[1]]
    elif (v:=m1(r'\(m = '+num+r' kg\) heeft een snelheid van '+num)): exp=[.5*v[0]*v[1]**2]
    elif (v:=m1(r'auto van '+num+' kg rijdt '+num+' km/h')): exp=[v[1]/3.6,.5*v[0]*(v[1]/3.6)**2]
    elif (v:=m1(r'Bal A \('+num+r' kg\) en bal B \('+num+r' kg\) vallen tegelijk van een toren van '+num)): exp=None; onb['balAB']+=0; exp=('AB',v)
    elif (v:=m1(r'\(m = '+num+r' kg\) start stilstaand op '+num+' m hoogte')): exp=[v[0]*g*v[1],math.sqrt(2*g*v[1])]
    elif (v:=m1(r'bal van '+num+' kg valt van een toren van '+num)): exp=[v[0]*g*v[1],math.sqrt(2*g*v[1])]
    elif (v:=m1(r'\(m = '+num+r' kg\) rijdt onderin een halfpipe met '+num)): exp=[.5*v[0]*v[1]**2,v[1]**2/(2*g)]
    elif (v:=m1(r'aandrijfkracht van '+num+' N, een luchtwrijving van '+num+' N en een rolwrijving van '+num)): exp=[v[1]+v[2],v[0]-v[1]-v[2]]
    elif (v:=m1(r'\(m = '+num+r' kg, met uitrusting\) valt\. Op dit moment is de luchtwrijving '+num)): exp=[v[0]*g,v[0]*g-v[1],(v[0]*g-v[1])/v[0]]
    elif 'Hoe groot is de snelheid na' in big: t=N(re.search(num+' s',big).group(1)); exp=[9.8*t]
    elif 'Na hoeveel seconden' in big: vv=N(re.search('snelheid '+num,big).group(1)); exp=[vv/9.8]
    elif (v:=m1(r'horizontaal met '+num+r' N\.$')) and 'constante snelheid' in a: exp=[v[0]]
    elif (v:=m1(r'kist van '+num+' kg horizontaal met '+num+r' N\. De schuifwrijving is '+num)): exp=[v[1]-v[2],(v[1]-v[2])/v[0]]
    elif (v:=m1(r'\('+num+r' kg\) duwt bij de start met zijn voeten '+num)): exp=[v[1]/v[0]]
    elif (v:=m1(r'c_w = '+num+' en een frontaal oppervlak A = '+num+r' m²\. De dichtheid van lucht is ρ = 1,2 kg/m³\. De snelheid is '+num)): exp=[.5*1.2*v[0]*v[1]*v[2]**2]
    elif (v:=m1(r'c_w = '+num+' en A = '+num+r' m²\..*aandrijfkracht van '+num)): exp=[math.sqrt(v[2]/(.5*1.2*v[0]*v[1]))]
    if exp is None or isinstance(exp,tuple):
        onb[(q['id'],big[:60])]+=1; continue
    for s in st:
        if any(near(s['a'],e) for e in exp): ok[q['id']]+=1
        else:
            bad[q['id']]+=1; vb.setdefault((q['id'],big[:40]),(a[:160],s['l'],s['a'],[round(e,4) for e in exp]))
print('goed',dict(ok)); print('afwijkend',dict(bad)); 
for k,v in list(vb.items())[:12]: print(' ',k,v)
print('niet herkend:'); 
for k,v in onb.items(): print('  ',k,v)
# toleranties
tols=collections.Counter((s['unit'],s['tol']) for q in r['q'] for s in q['steps'] if s['opts'] is None)
print(tols.most_common(12))
