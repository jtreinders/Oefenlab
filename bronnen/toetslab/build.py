import argparse, base64, pathlib, re, sys, tempfile
import sys as _sys_over; from pathlib import Path as _P_over  # blok 'Over dit onderdeel' (tools/over_onderdeel.py)
_sys_over.path[:0] = [str(p / 'tools') for p in [_P_over(__file__).resolve().parents[2], *[_P_over.cwd(), *_P_over.cwd().parents]] if (p / 'tools/over_onderdeel.py').is_file()][:1]
from over_onderdeel import voeg_toe as over_onderdeel
root=pathlib.Path(__file__).resolve().parent; d=root/'src'
SITE=root.parent.parent/'site'/'toetslab'   # gepubliceerde map
# Handmatig beheerd, niet door deze builder gemaakt; --check slaat het over.
HANDMATIG={'index.html'}

def lees(p): return pathlib.Path(p).read_text(encoding='utf-8')
def schrijf(p,t): pathlib.Path(p).write_bytes(t.encode('utf-8'))

def bouw(out,stil=False):
    """Schrijft de losse versie en de siteversie in `out`; geeft de bankbestanden terug."""
    out=pathlib.Path(out)
    OL=lees(root/'oefenlab-full.css')
    css=OL+'\n'+lees(d/'style.css')
    eng=lees(d/'engine.js')
    # Eigen, afgeschermde modellen vóór de banken; geen extra runtimeverzoeken.
    eng+='\n'+ '\n'.join(lees(p) for p in sorted((d/'modellen').glob('*.js')))
    banks=['_beelden.js']+sorted(p.name for p in (d/'banken').glob('*.vragen.js'))
    shell=lees(d/'shell.html')
    (out/'site/toetslab/banken').mkdir(parents=True,exist_ok=True)
    # losse versie (alles in één bestand)
    solo=shell.replace('/*CSS*/',css).replace('/*JS*/',eng).replace('<!--BANKS-->','\n'.join(f'<script>\n{lees(d/"banken"/b)}\n</script>' for b in banks)).replace('<!--TERUG-->','').replace('<!--MATRIJS-->','')
    solo=solo.replace('<!--CSSLINK-->','<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:wght@400;700&family=Kalam:wght@700&display=swap">')
    # losse versie: plaatjes van de site als data-URI (op de site staan ze al)
    for pad,f in [('../biologie/spijsvertering/spijsvertering-plaat.jpg','spijsvertering-plaat.jpg')]:
        solo=solo.replace(pad,'data:image/jpeg;base64,'+base64.b64encode((root/'media'/f).read_bytes()).decode())
    schrijf(out/'toetslab.html',solo)
    # siteversie: motor in de pagina, banken als losse bestanden
    site=shell.replace('/*CSS*/',lees(d/'style.css')).replace('/*JS*/',eng).replace('<!--CSSLINK-->','<link rel="stylesheet" href="../gedeeld/oefenlab.css">')
    site=site.replace('<!--MATRIJS-->','<p><a href="matrijs/">Toetsmatrijs voor docenten</a></p>')
    site=site.replace('</head>','  <link rel="canonical" href="https://jtreinders.nl/toetslab/toetslab.html">\n</head>',1)  # onafhankelijk van overige head-componenten
    site=site.replace('<!--BANKS-->','\n'.join(f'<script src="banken/{b}"></script>' for b in banks)).replace('<!--TERUG-->','<script src="../terug.js" defer></script>')
    schrijf(out/'site/toetslab/toetslab.html',over_onderdeel('toetslab/toetslab.html',site))
    # oefenblad: de motor zonder scherm en zonder vragenbanken, voor gedeeld/meer-oefenen.js
    blad=lees(d/'oefenblad.html').replace('/*CSS*/',lees(d/'style.css')).replace('/*JS*/',eng).replace('/*OEFENBLAD*/',lees(d/'oefenblad.js'))
    schrijf(out/'site/toetslab/oefenblad.html',blad)
    for b in banks: schrijf(out/'site/toetslab/banken'/b,lees(d/'banken'/b))
    schrijf(out/'site/toetslab/banken/LEESMIJ.txt',lees(d/'banken/LEESMIJ.txt'))
    if stil: return banks
    print(len(solo),banks)
    # controle: labels voor de feedback
    for b in banks[1:]:
        t=lees(d/'banken'/b); n=len(re.findall(r"type:'",t)); r=re.findall(r"rtti:'(R|T1|T2|I)'",t)
        spec=re.findall(r"^\s*\['[^']+','[^']+','[^']+',\d+,\d+,'(R|T1|T2|I)'",t,re.M)
        if spec: n=len(spec); r=spec
        mc=len(re.findall(r"type:'mc'",t)); mct=len(re.findall(r"type:'mc'[^\n]*ftag:|ftag:[^\n]*type:'mc'",t))
        print(f"{b}: {n} vragen; RTTI ingevuld bij {len(r)} (R {r.count('R')}, T1 {r.count('T1')}, T2 {r.count('T2')}, I {r.count('I')}); meerkeuze met foutsoort {mct}/{mc}")
        if len(r)<n: print('  LET OP: vragen zonder rtti krijgen een automatisch label')
    return banks

def bestanden(map_):
    """Gegenereerde set onder een toetslab-map: toetslab.html, oefenblad.html en alles in banken/."""
    map_=pathlib.Path(map_); res={}
    for n in ('toetslab.html','oefenblad.html'):
        if (map_/n).is_file(): res[n]=map_/n
    if (map_/'banken').is_dir():
        for p in sorted((map_/'banken').rglob('*')):
            if p.is_file(): res[p.relative_to(map_).as_posix()]=p
    return res

def vergelijk(verwacht,site):
    """Leest alleen. Geeft meldingen met namen relatief aan site/toetslab/."""
    site=pathlib.Path(site)
    if not site.is_dir(): return [f'MAP ONTBREEKT: {site}']
    v=bestanden(verwacht); s=bestanden(site); m=[]
    for n in sorted(v):
        if n not in HANDMATIG and n not in s: m.append(f'ONTBREEKT: site/toetslab/{n} (wel gegenereerd door de bron)')
        elif n not in HANDMATIG and v[n].read_bytes()!=s[n].read_bytes(): m.append(f'AFWIJKEND: site/toetslab/{n} (inhoud verschilt van de bouwuitvoer)')
    for n in sorted(s):
        if n not in v and n not in HANDMATIG: m.append(f'ONVERWACHT: site/toetslab/{n} (niet gegenereerd door de bron)')
    return m

def check(site=SITE):
    with tempfile.TemporaryDirectory(prefix='toetslab-check-') as t:
        bouw(t,stil=True)
        m=vergelijk(pathlib.Path(t)/'site/toetslab',site)
    if m:
        print('Toetslab-controle MISLUKT:'); [print('  '+x) for x in m]
        print(f'{len(m)} afwijking(en). Bouw opnieuw met "python3 bronnen/toetslab/build.py" en neem out/site/toetslab/ over, of herstel de bron.')
        return 1
    print('Toetslab-controle geslaagd: gegenereerde bestanden zijn bytegelijk aan site/toetslab/ (handmatig beheerd: '+', '.join(sorted(HANDMATIG))+').')
    return 0

def main(argv=None):
    ap=argparse.ArgumentParser(description='Bouwt het onderdeel Oefentoetsen (naar bronnen/toetslab/out/).')
    ap.add_argument('--check',action='store_true',help='bouw in een tijdelijke map en vergelijk bytegewijs met site/toetslab/; schrijft niets')
    if ap.parse_args(argv).check: return check()
    bouw(root/'out'); return 0

if __name__=='__main__': sys.exit(main())
