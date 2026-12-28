# Gebruik: build_vf.py [uitvoermap]   bouwt naar de uitvoermap (standaard out/site/)
#          build_vf.py --check [sitemap]  schrijft niets; vergelijkt de bouw bytegewijs met
#                                         site/ (of de opgegeven sitemap) en geeft 1 bij afwijking
import json,os,re,shutil,sys
import sys as _sys_over; from pathlib import Path as _P_over  # blok 'Over dit onderdeel' (tools/over_onderdeel.py)
_sys_over.path[:0] = [str(p / 'tools') for p in [_P_over(__file__).resolve().parents[2], *[_P_over.cwd(), *_P_over.cwd().parents]] if (p / 'tools/over_onderdeel.py').is_file()][:1]
from over_onderdeel import voeg_toe as over_onderdeel
SRC=os.path.dirname(os.path.abspath(__file__))+'/'
args=[a for a in sys.argv[1:] if a!='--check']
CHECK='--check' in sys.argv[1:]
if CHECK: ROOT=os.path.abspath(args[0] if args else SRC+'../../site')+'/'
else: ROOT=os.path.abspath(args[0] if args else SRC+'out/site')+'/'
OUT=ROOT+'wiskunde/vlakke-figuren/'
BOUW={}  # relatief pad onder ROOT -> bytes
def rd(f): return open(SRC+f).read()
css=rd('base.css')+rd('extra.css')+rd('fig.css')
lib=rd('lib.js')+rd('fig.js')+rd('tools.js')+rd('shapes.js')+rd('vf1.js')+rd('vf2.js')+rd('vf3.js')+rd('vf4.js')
def svg(inner,w=70,h=46): return f'<svg viewBox="0 0 {w} {h}" aria-hidden="true">{inner}</svg>'
TEK='<div class="tekens">'+''.join(f'<figure>{s}<figcaption>{t}</figcaption></figure>' for s,t in [
 (svg('<line x1="6" y1="30" x2="64" y2="30" stroke="#16233b" stroke-width="2.5"/><line x1="32" y1="22" x2="32" y2="38" stroke="#16233b" stroke-width="2"/><line x1="38" y1="22" x2="38" y2="38" stroke="#16233b" stroke-width="2"/>'),'streepjes: even lang'),
 (svg('<path d="M10 40 H62 M10 40 V6" fill="none" stroke="#16233b" stroke-width="2.5"/><path d="M10 28 H22 V40" fill="none" stroke="#16233b" stroke-width="1.6"/>'),'rechte hoek: 90°'),
 (svg('<line x1="6" y1="14" x2="64" y2="14" stroke="#16233b" stroke-width="2.5"/><line x1="6" y1="36" x2="64" y2="36" stroke="#16233b" stroke-width="2.5"/><path d="M30 8 L38 14 L30 20 M30 30 L38 36 L30 42" fill="none" stroke="#16233b" stroke-width="2"/>'),'pijltjes: evenwijdig'),
 (svg('<line x1="35" y1="2" x2="35" y2="44" stroke="#c2410c" stroke-width="2" stroke-dasharray="7 4"/>'),'stippellijn: symmetrieas')])+'</div>'
U={}
U['p1']='''<p>Een <b>vlakke figuur</b> is plat: je tekent hem op papier. Een figuur met alleen rechte zijden heet een <b>veelhoek</b>. Het aantal hoekpunten geeft de naam: driehoek, vierhoek, vijfhoek, zeshoek, enzovoort. Ronde figuren zijn de <b>cirkel</b> en de <b>ellips</b>.</p>
<p>In een tekening laat je eigenschappen zien met <b>tekens</b>:</p>'''+TEK+'''
<p><b>Driehoeken</b>: gewone, rechthoekige, gelijkbenige, gelijkzijdige en gelijkbenige rechthoekige driehoek.</p>
<p><b>Vierhoeken</b>: vierkant, rechthoek, parallellogram, ruit, vlieger, trapezium, gelijkbenig trapezium, rechthoekig trapezium en gewone vierhoek.</p>
<p class="regel">Kies altijd de naam die het best past. Een vierkant is ook een rechthoek, maar je noemt het een vierkant.</p>
<div data-hulp="vf-beste-naam"></div>
<div style="max-width:560px">
<figure style="margin:12px 0">
<svg viewBox="0 0 320 106" style="display:block;width:100%;height:auto;max-width:380px;margin:auto" role="img" aria-label="Twee even grote vierkanten: links rechtop, rechts 45 graden gedraaid. Elk heeft vier gelijke zijden en vier rechte hoeken."><g transform="translate(78 53)"><g fill="#e1edf9" stroke="#16233b" stroke-width="2.5" stroke-linejoin="round"><rect x="-28" y="-28" width="56" height="56"/><path d="M-28 -18H-18V-28M18 -28V-18H28M28 18H18V28M-18 28V18H-28" fill="none" stroke-width="1.5"/><path d="M0 -33V-23M33 0H23M0 33V23M-33 0H-23" stroke-width="2"/></g></g><g transform="translate(242 53) rotate(45)"><g fill="#e1edf9" stroke="#16233b" stroke-width="2.5" stroke-linejoin="round"><rect x="-28" y="-28" width="56" height="56"/><path d="M-28 -18H-18V-28M18 -28V-18H28M28 18H18V28M-18 28V18H-28" fill="none" stroke-width="1.5"/><path d="M0 -33V-23M33 0H23M0 33V23M-33 0H-23" stroke-width="2"/></g></g></svg>
<figcaption><b>Allebei vierkanten.</b> Rechts is hetzelfde vierkant gedraaid. De vier gelijke zijden en vier rechte hoeken veranderen niet.</figcaption>
</figure>
<figure style="margin:12px 0">
<svg viewBox="0 0 320 120" style="display:block;width:100%;height:auto;max-width:380px;margin:auto" role="img" aria-label="Een brede en een langgerekte gelijkbenige driehoek. In beide tekeningen hebben de twee schuine zijden hetzelfde lengtestreepje."><polygon points="22,106 132,106 77,48" fill="#e1edf9" stroke="#16233b" stroke-width="2.5" stroke-linejoin="round"/><path d="M45.87 73.56L53.13 80.44M100.87 80.44L108.13 73.56" fill="none" stroke="#16233b" stroke-width="2"/><polygon points="217,106 267,106 242,10" fill="#e1edf9" stroke="#16233b" stroke-width="2.5" stroke-linejoin="round"/><path d="M224.66 56.74L234.34 59.26M249.66 59.26L259.34 56.74" fill="none" stroke="#16233b" stroke-width="2"/></svg>
<figcaption><b>Allebei gelijkbenige driehoeken.</b> De twee schuine zijden zijn telkens even lang. Dat blijft ook bij een lange, smalle driehoek zo.</figcaption>
</figure>
<details><summary>Controleer jezelf: een vierkant ligt op een punt. Is het nu alleen een ruit?</summary><p>Nee. Het is ook een ruit, maar <b>vierkant</b> blijft de meest specifieke naam: de vier hoeken zijn nog steeds 90°.</p></details>
</div>'''
U['p2']='''<ul><li>De drie hoeken van een driehoek zijn samen <b>180°</b>. Dat heet de <b>hoekensom</b>.</li>
<li>Een <b>gelijkbenige</b> driehoek heeft een symmetrieas. De twee hoeken bij de basis zijn even groot.</li>
<li>In een <b>gelijkzijdige</b> driehoek zijn alle hoeken 60°.</li>
<li>In een <b>rechthoekige</b> driehoek is één hoek 90°. De andere twee zijn samen 90°.</li>
<li>Twee hoeken die samen een rechte lijn vormen, zijn samen 180°: een <b>gestrekte hoek</b>.</li></ul>
<div data-hulp="vf-driehoek-bijzonder"></div>
<p>Zijn er bij één hoekpunt meer hoeken? Dan geef je ze een nummer: <span class="math">∠D₁</span> en <span class="math">∠D₂</span>.</p>
<div data-hulp="vf-driehoek-gestrekt"></div>
<p class="regel">Reken een ontbrekende hoek uit met 180 min de hoeken die je al weet.</p>
<p><b>Bijzondere lijnen</b> (TL):</p><ul><li>Een <b>hoogtelijn</b> loopt vanuit een hoekpunt loodrecht naar de overstaande zijde.</li>
<li>Een <b>zwaartelijn</b> loopt vanuit een hoekpunt naar het midden van de overstaande zijde.</li>
<li>Een <b>deellijn</b> deelt een hoek in twee gelijke hoeken.</li>
<li>Een <b>middelloodlijn</b> staat loodrecht op een zijde, precies in het midden.</li></ul>
<div data-hulp="vf-driehoek-lijnen"></div>'''
U['p3']='''<ol><li>Maak eerst een <b>schets</b>. Zet de letters en de maten erbij.</li>
<li>Teken de zijde die je kent met de liniaal.</li>
<li>Ken je een hoek? Gebruik de <b>koershoekmeter</b>. Zet het midden op het hoekpunt en draai de noordpijl over de zijde. Draai de rode lijn met de klok mee naar het aantal graden en teken langs de rode lijn. Kom je aan de verkeerde kant uit? Neem dan 360 min het aantal graden.</li>
<li>Ken je alleen zijden? Gebruik de <b>passer</b>. Stel de opening in op de liniaal, zet de punt op een hoekpunt en teken een boog. Het snijpunt van de twee bogen is het derde hoekpunt.</li></ol>
<p class="regel">Gum de bogen van de passer niet uit. Zo laat je zien hoe je getekend hebt.</p>
<div data-hulp="vf-tekenen-koers"></div><div data-hulp="vf-tekenen-passer"></div>
<p>Een driehoek bestaat niet altijd. Zijn twee hoeken samen 180° of meer, dan snijden de benen elkaar niet.</p>
<div data-hulp="vf-tekenen-bestaat"></div>'''
U['p4']='''<p><b>Parallellogram</b></p><ul><li>De overstaande zijden zijn evenwijdig en even lang.</li><li>De overstaande hoeken zijn even groot.</li><li>De diagonalen delen elkaar middendoor.</li></ul>
<p><b>Ruit</b>: een parallellogram met vier even lange zijden. Daarom geldt ook:</p><ul><li>De diagonalen staan loodrecht op elkaar.</li><li>De diagonalen zijn symmetrieassen en delen de hoeken middendoor.</li></ul>
<p class="regel">Vierde punt zoeken in een rooster? Tel de hokjes van B naar C. Ga vanaf A net zo veel hokjes. Daar ligt D.</p>
<p>Tekenen met maten? Teken twee zijden en de hoek ertussen. Het vierde punt vind je met de passer: de overstaande zijden zijn even lang.</p>
<div data-hulp="vf-par-eigenschappen"></div><div data-hulp="vf-ruit-eigenschappen"></div><div data-hulp="vf-par-vierde"></div>'''
U['p5']='''<p><b>Vlieger</b></p><ul><li>Eén diagonaal is een symmetrieas.</li><li>De diagonalen staan loodrecht op elkaar.</li><li>Er zijn twee paar even lange zijden die naast elkaar liggen. Twee hoeken zijn even groot.</li></ul>
<p><b>Trapezium</b>: twee zijden zijn evenwijdig.</p><ul><li><b>Rechthoekig trapezium</b>: ook twee rechte hoeken.</li><li><b>Gelijkbenig trapezium</b>: een symmetrieas, de schuine zijden zijn even lang en de hoeken zijn twee aan twee gelijk.</li></ul>
<p class="regel">Vierde punt van een vlieger? Spiegel het punt in de symmetrieas.</p>
<div data-hulp="vf-vlieger-eigenschappen"></div><div data-hulp="vf-trapezium-eigenschappen"></div>'''
U['p6']='''<ul><li>De vier hoeken van een vierhoek zijn samen <b>360°</b>. Een diagonaal verdeelt de vierhoek in twee driehoeken: 2 × 180° = 360°.</li>
<li>Gebruik eerst de eigenschappen van de figuur. In een parallellogram zijn de overstaande hoeken gelijk. In een vlieger en een gelijkbenig trapezium helpt de symmetrieas.</li>
<li>Een veelhoek verdeel je met diagonalen vanuit één hoekpunt in driehoeken. Een vijfhoek: 3 driehoeken, dus 540°. Een zeshoek: 4 driehoeken, dus 720°.</li></ul>
<p class="regel">Hoekensom van een veelhoek: (aantal hoekpunten − 2) × 180°.</p>
<div data-hulp="vf-vierhoek-som"></div><div data-hulp="vf-vierhoek-eigenschappen"></div>'''
U['p8']='''<p><b>Snijdende lijnen</b></p><ul><li><b>Overstaande hoeken</b> liggen tegenover elkaar. Ze zijn even groot.</li><li>Twee hoeken naast elkaar op een rechte lijn vormen een <b>gestrekte hoek</b>. Samen zijn ze 180°.</li></ul>
<div data-hulp="vf-regels-snij"></div>
<p><b>Evenwijdige lijnen met een snijlijn</b></p><ul><li><b>F-hoeken</b> liggen op dezelfde plek bij de twee snijpunten. Ze zijn even groot.</li><li><b>Z-hoeken</b> liggen tussen de twee lijnen, elk aan een andere kant van de snijlijn. Ze zijn even groot.</li></ul>
<p>De F en de Z kunnen ook gedraaid of gespiegeld zijn.</p>
<div data-hulp="vf-regels-evenwijdig"></div>
<p class="regel">F-hoeken en Z-hoeken zijn alleen even groot als de lijnen evenwijdig zijn. Kijk dus eerst of er pijltjes staan.</p>
<p>Kun je een hoek niet in één keer vinden? Schrijf dan bij elke hoek die je weet het aantal graden. Schrijf ook de regel erbij die je gebruikt.</p>
<div data-hulp="vf-regels-route"></div>'''
J='<td class="j">✓</td>'; N='<td class="n">–</td>'
rows=[('twee paar evenwijdige zijden','VRrP'),('minstens één paar evenwijdige zijden','VRrPGTt'),('alle zijden even lang','Vr'),('overstaande zijden even lang','VRrP'),('vier rechte hoeken','VR'),
 ('diagonalen staan loodrecht op elkaar','Vrv'),('diagonalen delen elkaar middendoor','VRrP'),('diagonalen even lang','VRG'),('minstens één symmetrieas','VRrvG')]
cols=[('V','vierkant'),('R','rechthoek'),('r','ruit'),('P','parallel&shy;logram'),('v','vlieger'),('G','gelijkbenig trapezium'),('T','rechthoekig trapezium'),('t','trapezium')]
tbl='<div class="tblw"><table class="ptbl"><caption class="muted" style="text-align:left">Eigenschappen van vierhoeken</caption><tr><th scope="col">eigenschap</th>'+''.join(f'<th scope="col">{c[1]}</th>' for c in cols)+'</tr>'
for r,k in rows: tbl+=f'<tr><th scope="row">{r}</th>'+''.join(J if c[0] in k else N for c in cols)+'</tr>'
tbl+='</table></div>'
U['p7']='''<p>Hoe heet een vierhoek? Stel jezelf drie vragen, in deze volgorde:</p>
<ol><li>Hoeveel paar <b>evenwijdige zijden</b>? Twee paar: parallellogram, ruit, rechthoek of vierkant. Eén paar: een trapezium. Geen: vlieger of gewone vierhoek.</li>
<li>Zijn er <b>rechte hoeken</b>?</li><li>Welke zijden zijn <b>even lang</b>?</li></ol>'''+tbl+'''
<p class="regel">Hoeken: driehoek samen 180°, vierhoek samen 360°.</p>
<div data-hulp="vf-herken-vragen"></div>'''
def P(id,f,t,k,lead,parts):return dict(id=id,f=f,t=t,k=k,lv='kt',lead=lead,parts=parts)
SITE=[
 P('p1','namen.html','Namen van vlakke figuren','Driehoeken, vierhoeken, veelhoeken en de tekens in een tekening.','Elke figuur heeft een naam. Die naam vertelt iets over de zijden en de hoeken.',[('tekens',4),('drie',4),('vier',5),('veel',3),('raadsel',4)]),
 P('p2','hoeken-driehoek.html','Hoeken in een driehoek','Hoekensom 180°, bijzondere driehoeken en de gestrekte hoek.','De drie hoeken van een driehoek zijn samen altijd 180°.',[('som',4),('bijz',4),('gestrekt',3),('puzzel',3)]),
 P('p3','driehoeken-tekenen.html','Driehoeken tekenen','Schets maken, tekenen met koershoekmeter en passer.','Je tekent een driehoek met een liniaal, een koershoekmeter of een passer.',[('schets',3),('hzh',2),('zhz',2),('zzz',2),('kan',3,'t')]),
 P('p4','parallellogram-ruit.html','Parallellogram en ruit','Eigenschappen, vierde punt in een rooster en tekenen met maten.','Een parallellogram heeft twee paar evenwijdige zijden. Een ruit is een parallellogram met vier even lange zijden.',[('eig',4),('punt',3),('ruit',3),('maten',2)]),
 P('p5','vlieger-trapezium.html','Vlieger en trapezium','Eigenschappen, spiegelen en het vierde punt kiezen.','Een vlieger heeft een diagonaal als symmetrieas. Een trapezium heeft twee evenwijdige zijden.',[('eig',4),('vlieger',3),('welke',3),('trap',4)]),
 P('p6','hoeken-vierhoek.html','Hoeken in vierhoeken','Hoekensom 360°, eigenschappen gebruiken en veelhoeken.','De vier hoeken van een vierhoek zijn samen 360°.',[('som',4),('eig',4),('veel',3)]),
 P('p8','hoeken-lijnen.html','Hoeken bij lijnen','Overstaande hoeken, gestrekte hoek, F-hoeken en Z-hoeken.','Weet je één hoek? Dan vind je de andere hoeken met vaste regels.',[('kruis',4),('herken',4),('fz',4),('combi',4)]),
 P('p7','door-elkaar.html','Alles door elkaar','Opgaven uit alle onderdelen door elkaar, plus tekenen.','Nu staan alle soorten opgaven door elkaar. Herken eerst wat voor figuur het is.',[('mix',8),('teken',2)]),
]
NAV=json.dumps([dict(id=p['id'],f=p['f'],t=p['t'],lv=p['lv']) for p in SITE],ensure_ascii=False)
HEAD='''<!DOCTYPE html>
<html lang="nl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title} | Oefenlab</title>
<link rel="canonical" href="https://jtreinders.nl/wiskunde/vlakke-figuren/{bestand}">
<meta name="description" content="{desc}">
<link rel="stylesheet" href="../../gedeeld/oefenlab.css">
<style>
{css}</style>
<script src="../../gedeeld/onderwijsvisie.js" defer></script>
</head>
<body data-vak="wiskunde">
'''
# Korte omschrijving per les voor zoekmachines (meta description).
BESCHRIJVING={'namen.html': 'Leer de namen van vlakke figuren: driehoeken, vierhoeken en andere veelhoeken. Herken ze aan hun zijden en hoeken.', 'driehoeken-tekenen.html': 'Teken driehoeken uit gegeven zijden en hoeken, stap voor stap met hulp.', 'vlieger-trapezium.html': 'Herken een vlieger en een trapezium aan hun zijden en hoeken, en reken hoeken uit.', 'hoeken-vierhoek.html': 'Reken ontbrekende hoeken uit in vierhoeken. De hoeken van een vierhoek zijn samen 360°.', 'parallellogram-ruit.html': 'Herken een parallellogram en een ruit aan hun zijden en hoeken, en reken hoeken uit.', 'hoeken-driehoek.html': 'Reken ontbrekende hoeken uit in een driehoek. De hoeken van een driehoek zijn samen 180°.', 'hoeken-lijnen.html': 'Bereken hoeken bij snijdende en evenwijdige lijnen met overstaande hoeken, F-hoeken, Z-hoeken en de hoekensom.', 'door-elkaar.html': 'Alle opgaven over vlakke figuren door elkaar: herken de figuur, noem de naam en reken hoeken uit.'}
def page(p):
    return HEAD.format(title='Vlakke figuren · '+p['t'],bestand=p['f'],desc=BESCHRIJVING[p['f']],css=css)+f'''<main class="wrap">
  <nav class="top" aria-label="Navigatie"><a href="index.html#oefen">← Vlakke figuren: overzicht</a><span class="nr" id="lesnr"></span></nav>
  <header><h1>{p['t']}</h1><oefenlab-visie></oefenlab-visie><p>{p['lead']}</p><p><a class="navbtn" href="../../leren/index.html?lab=vlakke-figuren">Zo leer je dit</a></p></header>
  <nav class="views" id="views" aria-label="Delen van dit onderdeel">
    <button type="button" data-v="vrij" aria-pressed="false">Vrij proberen</button>
    <button type="button" data-v="uitleg" aria-pressed="false">Uitleg</button>
    <button type="button" data-v="oefen" aria-pressed="false">Oefenen</button>
  </nav>
  <section class="view" id="v-oefen" hidden><div class="panel"><h2>Oefenen</h2><div class="tabs" id="tabs"></div><div id="stage"></div></div></section>
  <section class="view" id="v-vrij" hidden><div class="panel"><h2>Vrij proberen</h2><div id="vrij"></div></div></section>
  <section class="view" id="v-uitleg" hidden>
    <div class="panel uitleg"><h2>Uitleg</h2>
{U[p['id']]}
    </div>
    <div class="panel"><h2>Stap voor stap</h2><div id="player"></div></div>
    <div id="extra"></div>
  </section>
  <nav class="bottom" id="nav" aria-label="Vorige en volgende onderdeel"></nav>
</main>
<script src="../koershoekmeter-instrument.js"></script>
<script src="../../gedeeld/uitleghulp.js"></script>
<script src="../uitlegbeeld.js"></script>
<script src="uitleghulp.js"></script>
<script>
var SITE={NAV}, THIS='{p['id']}';
{lib}
</script>
<script src="../../gedeeld/uitleg-animatie.js"></script>
<script src="../../terug.js" defer></script>
</body>
</html>
'''
for p in SITE: BOUW['wiskunde/vlakke-figuren/'+p['f']]=page(p).encode('utf-8')
meta=[dict(f=p['f'],t=p['t'],k=p['k'],lead=p['lead'],id=p['id'],lv=p['lv'],extra=False,parts=[dict(id=q[0],g=q[1],lv=(q[2] if len(q)>2 else '')) for q in p['parts']]) for p in SITE]
# Overzichtspagina: labopmaak (gedeeld/lab.css) plus wat Vrij proberen (Speelveld) nodig heeft.
hubcss=rd('hub.css')+rd('fig.css')
hublib=rd('lib.js')+rd('fig.js')+rd('tools.js')
idx=rd('index_vf.tpl').replace('/*CSS*/',hubcss).replace('/*LIB*/',hublib).replace('/*META*/',json.dumps(meta,ensure_ascii=False))
BOUW['wiskunde/vlakke-figuren/index.html']=idx.encode('utf-8')
BOUW['wiskunde/vlakke-figuren/uitleghulp.js']=open(SRC+'uitleghulp.js','rb').read()
BOUW['wiskunde/koershoekmeter-instrument.js']=open(SRC+'koershoekmeter-instrument.js','rb').read()
# Niet gegenereerd en dus niet gecontroleerd: wiskunde/vlakke-figuren/info.html (handmatig beheerd).
for _rel in [r for r in BOUW if r.endswith('.html')]:
    BOUW[_rel]=over_onderdeel(_rel,BOUW[_rel].decode('utf-8')).encode('utf-8')
if CHECK:
    fout=[]
    for rel,data in sorted(BOUW.items()):
        try: cur=open(ROOT+rel,'rb').read()
        except OSError: fout.append('ontbreekt: '+rel); continue
        if cur!=data: fout.append('wijkt af: '+rel)
    if fout:
        print('\n'.join(fout)); print('Vlakke figuren: bron en output komen niet overeen'); sys.exit(1)
    print('ok: %d bestanden bytegelijk aan de bron'%len(BOUW))
else:
    for rel,data in BOUW.items():
        os.makedirs(os.path.dirname(ROOT+rel),exist_ok=True)
        open(ROOT+rel,'wb').write(data)
    os.makedirs(ROOT+'gedeeld',exist_ok=True)
    print('ok',len(SITE))
