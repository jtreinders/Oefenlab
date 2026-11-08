import pathlib, re
root=pathlib.Path(__file__).parent; d=root/'src'
OL=(root/'oefenlab-full.css').read_text()
css=OL+'\n'+(d/'style.css').read_text()
eng=(d/'engine.js').read_text()
# Eigen, afgeschermde modellen vóór de banken; geen extra runtimeverzoeken.
eng+='\n'+ '\n'.join(p.read_text() for p in sorted((d/'modellen').glob('*.js')))
banks=['_beelden.js']+sorted(p.name for p in (d/'banken').glob('*.vragen.js'))
shell=(d/'shell.html').read_text()
out=root/'out'; (out/'site/toetslab/banken').mkdir(parents=True,exist_ok=True)
# losse versie (alles in één bestand)
solo=shell.replace('/*CSS*/',css).replace('/*JS*/',eng).replace('<!--BANKS-->','\n'.join(f'<script>\n{(d/"banken"/b).read_text()}\n</script>' for b in banks)).replace('<!--TERUG-->','')
solo=solo.replace('<!--CSSLINK-->','<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:wght@400;700&family=Kalam:wght@700&display=swap">')
# losse versie: plaatjes van de site als data-URI (op de site staan ze al)
import base64
for pad,f in [('../biologie/spijsvertering/spijsvertering-plaat.jpg','spijsvertering-plaat.jpg')]:
    solo=solo.replace(pad,'data:image/jpeg;base64,'+base64.b64encode((root/'media'/f).read_bytes()).decode())
(out/'toetslab.html').write_text(solo)
# siteversie: motor in de pagina, banken als losse bestanden
site=shell.replace('/*CSS*/',(d/'style.css').read_text()).replace('/*JS*/',eng).replace('<!--CSSLINK-->','<link rel="stylesheet" href="../gedeeld/oefenlab.css">')
site=site.replace('</style>\n</head>','</style>\n  <link rel="canonical" href="https://jtreinders.nl/toetslab/toetslab.html">\n</head>',1)  # zoals op de site
site=site.replace('<!--BANKS-->','\n'.join(f'<script src="banken/{b}"></script>' for b in banks)).replace('<!--TERUG-->','<script src="../terug.js" defer></script>')
(out/'site/toetslab/toetslab.html').write_text(site)
for b in banks: (out/'site/toetslab/banken'/b).write_text((d/'banken'/b).read_text())
(out/'site/toetslab/banken/LEESMIJ.txt').write_text((d/'banken/LEESMIJ.txt').read_text())
print(len(solo),banks)
# controle: labels voor de feedback
for b in banks[1:]:
    t=(d/'banken'/b).read_text(); n=len(re.findall(r"type:'",t)); r=re.findall(r"rtti:'(R|T1|T2|I)'",t)
    spec=re.findall(r"^\s*\['[^']+','[^']+','[^']+',\d+,\d+,'(R|T1|T2|I)'",t,re.M)
    if spec: n=len(spec); r=spec
    mc=len(re.findall(r"type:'mc'",t)); mct=len(re.findall(r"type:'mc'[^\n]*ftag:|ftag:[^\n]*type:'mc'",t))
    print(f"{b}: {n} vragen; RTTI ingevuld bij {len(r)} (R {r.count('R')}, T1 {r.count('T1')}, T2 {r.count('T2')}, I {r.count('I')}); meerkeuze met foutsoort {mct}/{mc}")
    if len(r)<n: print('  LET OP: vragen zonder rtti krijgen een automatisch label')
