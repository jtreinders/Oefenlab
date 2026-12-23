#!/usr/bin/env python3
"""Zet beeld van andere makers dan Cito/CvTE achter een wachtwoord (besluit JT 23-12-2026, issue #2079).

Gebruik:  python3 slot.py <map met uitvoer van zetom.py> <site/examentrainer/facet> <bestand met wachtwoord>
          python3 slot.py <map> <site/examentrainer/facet> --open      (alles zonder slot, na toestemming)
Daarna: python3 bronnen/examentrainer/versie.py
De bestanden worden echt versleuteld (AES-256-GCM, sleutel uit het wachtwoord met PBKDF2-SHA256). Zet het wachtwoord en
de onversleutelde map nooit in deze repository. Welk beeld op slot gaat, volgt uit de bronvermelding van het examen.
Nodig: cryptography.
"""
import base64,collections,hashlib,json,os,re,shutil,sys
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
RONDEN=600000
EIGEN=re.compile(r'(eigen ?beheer Cito(/(CvTE|VcTE))?[; ]*)+',re.I)
# Zelf getekend door Cito (schema's, diagrammen) en officiële gevarensymbolen: open, ook als de foto bij de vraag van een ander is.
# Bij 2024-2 loopt de bronvermelding een paar vragen verschoven; meter, takels en veerunsters zijn van Cito.
OPEN=re.compile('|'.join('''picto teken-(?:9022|9024|7014|9365|9406|9407|9508|3112|1107a|3214|9131|9367|9403|9020|9505|9132|9648|9360)\\. diagram-wensballon
rijden-op-sneeuw-\\d zakje-sealen-1 verstraler21 vrachtwagen2 ligfiets-[4567]\\. bergwandelen4 b3\\.05-cv c3\\.11-cv b1\\.08cv b1-14-cv
versnellen-0[2-5] versnellencv diktemeter-02 stropdsrekcv fohn-schema fohn-2 dashboard-0[35] dashboard-cv gitaarverster-cv c2-01-parachutespringen-cv
sneeuwscooter-diagram fietsen-grafiek b2-11-ci-cv c2-03-ci-cv zeilen0[26] a1-02-tabel deurbeltrafo amperemeter aansluitingen katrolpracticum veerunster aquarium-02'''.split()))
# In de lijst 'eigen beheer', maar bij een andere vraag staat een andere maker, of het lijkt een productfoto: voor de zekerheid op slot.
DICHT=re.compile(r'knoflookpersc|teken-9410|teken-9018|wateruitdeput|navmbo102-45|grasmaaien-01')
def verdeel(d):
    gebruik=collections.defaultdict(set); bron={}
    for e in d['examens'].values():
        b=collections.defaultdict(list)
        for x in re.findall(r'<tr>(.*?)</tr>',e['beeldbronnen'],re.S):
            m=re.match(r'(\d+) (.*)',re.sub(r'\s+',' ',re.sub('<[^>]+>',' ',x)).strip())
            if m: b[m.group(1)].append(m.group(2))
        for q in e['vragen']: bron[q]='; '.join(b.get(str(int(q[-2:])),['niet vermeld']))
    for q in d['vragen']:
        for n in re.findall(r'\d{4}-\d/[\w.-]+\.(?:webp|webm|svg)',json.dumps(q)): gebruik[n].add(q['id'])
    anders={n for n,qs in gebruik.items() if any(not EIGEN.fullmatch(bron[q]) for q in qs)}
    return {n for n in gebruik if DICHT.search(n) or (n in anders and not OPEN.search(n))},gebruik,bron
def main(van,naar,ww):
    tekst=open(f'{van}/nask1-kb.json',encoding='utf-8').read(); d=json.loads(tekst); dicht,gebruik,_=verdeel(d)
    if ww=='--open': dicht=set()
    shutil.rmtree(naar,ignore_errors=True); os.makedirs(naar)
    if dicht:
        w=re.sub(r'[^a-z0-9]','',open(ww).read().lower()); assert len(w)>=12,'wachtwoord te kort'
        zout=os.urandom(16); g=AESGCM(hashlib.pbkdf2_hmac('sha256',w.encode(),zout,RONDEN,32))
        def sluit(b): iv=os.urandom(12); return iv+g.encrypt(iv,b,None)
    for n in gebruik:
        b=open(f'{van}/media/{n}','rb').read(); os.makedirs(os.path.dirname(f'{naar}/media/{n}'),exist_ok=True)
        open(f'{naar}/media/{n}'+('.slot' if n in dicht else ''),'wb').write(sluit(b) if n in dicht else b)
    def om(x):
        if isinstance(x,str): return re.sub(r'\d{4}-\d/[\w.-]+\.(?:webp|webm|svg)',lambda m:m.group(0)+('.slot' if m.group(0) in dicht else ''),x)
        if isinstance(x,list): return [om(y) for y in x]
        if isinstance(x,dict): return {k:om(v) for k,v in x.items()}
        return x
    d['vragen']=om(d['vragen'])
    if dicht: d['slot']={'zout':base64.b64encode(zout).decode(),'ronden':RONDEN,'proef':base64.b64encode(sluit(b'oefenlab')).decode()}
    json.dump(d,open(f'{naar}/nask1-kb.json','w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
    vr={q for n in dicht for q in gebruik[n]}; print(len(gebruik),'beelden,',len(dicht),'op slot, bij',len(vr),'van',len(d['vragen']),'vragen')
if __name__=='__main__': main(*sys.argv[1:4])
