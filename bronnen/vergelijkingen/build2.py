import json,shutil,re,os,sys
import sys as _sys_over; from pathlib import Path as _P_over  # blok 'Over dit onderdeel' (tools/over_onderdeel.py)
_sys_over.path[:0] = [str(p / 'tools') for p in [_P_over(__file__).resolve().parents[2], *[_P_over.cwd(), *_P_over.cwd().parents]] if (p / 'tools/over_onderdeel.py').is_file()][:1]
from over_onderdeel import voeg_toe as over_onderdeel
from pathlib import Path
from site_integratie import maak_site

import tempfile, filecmp
root = Path(__file__).resolve().parent
# --check: bouw in een tijdelijke map en vergelijk bytegewijs met site/wiskunde/vergelijkingen/ (schrijft niets).
CHECK = '--check' in sys.argv
args = [a for a in sys.argv[1:] if a != '--check']
if CHECK: _tmp = tempfile.TemporaryDirectory(prefix='vergelijkingen-check-')
uit = Path(_tmp.name) if CHECK else Path(args[0]).resolve() if args else root / 'out'
uit.mkdir(parents=True, exist_ok=True)
OUT = str(uit) + '/'
os.chdir(root)
src=open('build.py').read(); src=src[:src.index('def page')]
ns={}; exec(src.replace("css=open('fonts.css').read()","css=''").replace("lib=open('lib.js').read()+open('gen.js').read(); bal=open('balpage.js').read()",""),ns)
OLD={p['p']:p for p in ns['PAGES']}
M='−'
css=open('fonts.css').read()+open('base.css').read()+open('extra.css').read()
lib=open('lib.js').read()+open('graph.js').read()+open('klemproces.js').read()+open('gen.js').read(); bal=open('balpage.js').read()
def P(id,f,t,k,lv,lead,uitleg,parts,extra=False,js=None):
    return dict(id=id,f=f,t=t,k=k,lv=lv,lead=lead,uitleg=uitleg,parts=parts,extra=extra,js=js or id)
o=OLD
u4=o['p4']['uitleg'].split('<p><b>Komt het niet mooi uit?')[0]
u4=u4.replace('<ol><li>Werk in het rechterlid de <i>x</i> weg.</li><li>Werk in het linkerlid het losse getal weg.</li><li>Deel door het getal voor de <i>x</i>.</li></ol>',
  '<p>De letter noemen we de <b>variabele</b>. Met deze stappen los je de vergelijking op:</p><ol><li>Zorg ervoor dat de variabele uit het rechterlid verdwijnt.</li><li>Zorg ervoor dat in het linkerlid de losse getallen verdwijnen.</li><li>Deel door het getal dat voor de variabele staat.</li></ol>')
u4+='<p>Het antwoord kan een <b>kommagetal</b> zijn, bijvoorbeeld <span class="math"><i>a</i> = '+M+'0,5</span>.</p>'
u6=o['p6']['uitleg']
u6=u6[:u6.index('<ol>')]+'<p><b>Werkschema</b> voor het oplossen van vergelijkingen:</p><ol><li>Staan er haakjes? Werk ze weg!</li><li>Herleid zo nodig het linkerlid en het rechterlid.</li><li>Zorg ervoor dat de variabele uit het rechterlid verdwijnt.</li><li>Zorg ervoor dat in het linkerlid de losse getallen verdwijnen.</li><li>Deel door het getal dat voor de variabele staat.</li></ol>'
u2=o['p2']['uitleg'].replace('Haal het losse getal bij de <i>x</i> weg.','In dit voorbeeld staat de letter links. Werk daar de losse getallen weg.').replace('Deel links en rechts door het getal dat voor de <i>x</i> staat.','Deel beide kanten door het getal dat voor de letter staat.')
u2+='<p>De letter hoeft geen <i>x</i> te zijn. In 5<i>a</i> + 4 = 34 werkt het precies hetzelfde.</p>'
ukl='''<p>Bij een formule hoort soms een vraag als: <i>hoeveel uur heeft Dave gewerkt?</i> Dan maak je eerst een <b>vergelijking</b>. Vervang in de formule de grootheid door het getal dat je weet.</p>
<p><b>Inklemmen</b> is uitproberen. Je vult steeds een ander getal in, tot de vergelijking klopt.</p>
<ul><li>Komt er <b>te veel</b> uit? Probeer dan een getal aan de andere kant.</li><li>Heb je een getal met <b>te veel</b> en een met <b>te weinig</b>? Dan ligt de oplossing ertussen: je hebt hem <b>ingeklemd</b>.</li><li>Schrijf al je berekeningen op, met te veel, te weinig of klopt erachter.</li></ul>
<p class="regel">Met een grafiek kun je eerst schatten. Begin met inklemmen bij je schatting.</p>
<p>Bij <b>Stap voor stap inklemmen</b> beoordeel je elke uitkomst. Zoek eerst een ondergrens en een bovengrens voor de oplossing. Kies daarna minstens twee nieuwe proefwaarden binnen het interval. Zo maak je het interval kleiner. Controleer ten slotte de exacte oplossing.</p>
<p>Bij een <b>dalende formule</b> werkt de richting andersom: een te hoge uitkomst betekent dat je proefwaarde te klein is. Probeer dan een grotere waarde.</p>'''
ugr='''<p>Je kunt twee formules vergelijken door hun grafieken te tekenen.</p>
<ol><li>Maak bij elke formule een tabel.</li><li>Teken de grafieken en zet de namen erbij.</li><li>Bekijk het <b>snijpunt</b>. Daar zijn de twee formules gelijk.</li></ol>
<p class="regel">De tijd lees je af op de horizontale as, de uitkomst op de verticale as.</p>
<p>Bij <b>Zelf tekenen</b> kies je zelf twee tabelwaarden. Plaats eerst de punten. Kies daarna twee posities om de rechte lijn te tekenen en klik op Controleer.</p>
<p>Wie heeft op een bepaald moment het meest? Kijk welke grafiek daar het hoogst ligt.</p>'''
uli='''<div data-lv="k"><p>Is een grafiek een rechte lijn, dan kun je er een formule bij maken. Gebruik dit schema:</p>
<p class="math">wat bij de verticale as staat = begingetal + stijggetal · letter</p>
<ul><li>Het <b>begingetal</b> is de waarde bij 0.</li><li>Het <b>stijggetal</b> is wat er per 1 bij komt. Gaat er iets af? Dan heet het <b>daalgetal</b> en schrijf je '''+M+'''.</li><li>Kun je het niet aflezen? Neem twee punten. Deel wat erbij komt door het aantal stappen ertussen.</li></ul>
<p>Onder de formule schrijf je wat de letter betekent. Bij een tabel met regelmaat werkt het net zo: het begingetal staat onder de 0.</p></div>
<div data-lv="th"><p>De formule <span class="math"><i>y</i> = <i>ax</i> + <i>b</i></span> is een <b>lineaire formule</b>. De grafiek is een rechte lijn.</p>
<ul><li>Voor een rechte lijn heb je twee punten nodig. Maak een tabel met twee <i>x</i>-waarden.</li>
<li>Bij <b>Zelf tekenen</b> kies je de tabelwaarden en teken je de lijn zelf. Je kunt klikken, tikken of coördinaten invoeren.</li>
<li>Ligt een punt op de grafiek? Vul de <i>x</i> in. Komt de <i>y</i> van het punt eruit? Dan ligt het erop.</li></ul></div>
<div data-lv="h"><ul><li><i>b</i> is de hoogte waar de lijn de <i>y</i>-as snijdt.</li><li><i>a</i> is de <b>richtingscoëfficiënt</b>: ga je 1 naar rechts, dan ga je <i>a</i> omhoog.</li>
<li>Lijnen met dezelfde <i>a</i> zijn evenwijdig.</li><li>Lijn door twee punten: <i>a</i> = verschil in <i>y</i> : verschil in <i>x</i>. Vul daarna een punt in om <i>b</i> te vinden.</li></ul></div>'''
# Hulpknoppen (gedeeld/uitleghulp.js): een vak per stuk uitleg. De teksten en de redenen staan in uitleghulp.js, met dezelfde ID.
def H(id): return '<div data-hulp="'+id+'"></div>'
def erna(tekst, *paren):
    for stuk, vak in paren:
        assert tekst.count(stuk) == 1, (tekst.count(stuk), stuk)
        tekst = tekst.replace(stuk, stuk + vak)
    return tekst
def in_li(tekst, begin, vak):   # het vak komt onderaan in het punt van de lijst dat zo begint
    i = tekst.index('</li>', tekst.index(begin)); return tekst[:i] + vak + tekst[i:]
u1=erna(o['p1']['uitleg'],('door het in te vullen.</p>',H('begrippen')))+H('bedekken')
u2=erna(u2,('<b>hetzelfde</b> doet.</p>',H('balans-waarom')),('door het in te vullen.</li></ol>',H('balans-stappen')),('of : 3.</p>',H('balans-schrift')))+H('balans-letter')
u3=o['p3']['uitleg'].replace('<li><b>Een min voor de','<li data-lv="th"><b>Een min voor de').replace('<li><b>'+M+'<i>x</i> betekent','<li data-lv="th"><b>'+M+'<i>x</i> betekent')
for begin, vak in [('<b>Een min-getal',H('min-weghalen')),('<b>Een min voor',H('min-voor-x')),('<b>'+M+'<i>x</i> betekent',H('min-een-x')),('<b>Een kommagetal',H('kommagetal'))]: u3=in_li(u3,begin,vak)
u3+=H('min-regel')
u4=erna(u4,('het <b>rechterlid</b>.</p>',H('beide-leden')),('voor de variabele staat.</li></ol>',H('beide-stappen')))+H('beide-komma')
u5=erna(o['p5']['uitleg'],('als '+M+' 5<i>x</i>.</p>',H('over-voorbeeld')),(M+' wordt +.</p>',H('over-regel')),('voor de <i>x</i>.</li></ol>',H('over-stappen')))+H('over-lineair')
u6=erna(u6,('6<i>x</i> + 12</p>',H('haakjes-keer')),('voor de haakjes</span></p>',H('haakjes-min')))+H('haakjes-schema')
u7=erna(o['p7']['uitleg'],('Deel daardoor.</li></ol>',H('elkaar-vragen')))+H('elkaar-controle')
ukl=erna(ukl,('het getal dat je weet.</p>',H('klem-vergelijking')),('klopt erachter.</li></ul>',H('klem-uitproberen')),('bij je schatting.</p>',H('klem-schatten')),('de exacte oplossing.</p>',H('klem-grenzen')))+H('klem-dalend')
ugr=erna(ugr,('twee formules gelijk.</li></ol>',H('grafiek-stappen')),('de verticale as.</p>',H('grafiek-assen')),('klik op Controleer.</p>',H('grafiek-zelf')))+H('grafiek-hoogste')
uli=erna(uli,('ertussen.</li></ul>',H('lijn-schema')),('onder de 0.</p>',H('lijn-letter')),('ligt het erop.</li></ul>',H('lijn-lineair')),('om <i>b</i> te vinden.</li></ul>',H('lijn-rc')))
SITE=[
 P('p1','1-oplossing.html','Wat is een vergelijking?',o['p1']['k'],'kth',o['p1']['lead'],u1,[('klopt',4),('bedek',4),('zoek',5)]),
 P('pg','grafieken.html','Oplossen met grafieken','Tabellen en grafieken tekenen, het snijpunt aflezen.','kt','Twee formules vergelijken? Teken de grafieken en zoek het snijpunt.',ugr,[('lezen',3),('teken',2),('zelf',2),('kaart',3),('bereken',3,'th')]),
 P('pk','inklemmen.html','Inklemmen','Vergelijking maken bij een verhaal en oplossen door uitproberen.','kth','Inklemmen is slim uitproberen: steeds een ander getal invullen tot het klopt.',ukl,[('verg',4),('klem',3),('proces',3),('graf',3),('kaal',3),('mix',4)]),
 P('p2','2-balans.html','De balansmethode',o['p2']['k'],'kth',o['p2']['lead'],u2,[('b1',3),('b2',3),('b3',3),('n1',3),('verhaal',4),('mix',4)]),
 P('p3','3-minnen.html','Minnen en kommagetallen','Min-getallen weghalen en kommagetallen voor de letter.','kth',o['p3']['lead'],u3,[('b5',3),('n2',3),('n3',3),('verhaal',4),('mix',4)]),
 P('p4','4-beide-kanten.html','x aan beide kanten','Linkerlid en rechterlid, drie vaste stappen, raadsels.','th',o['p4']['lead'],u4,[('b4',3),('n4',3),('verhaal',4),('mix',4)]),
 P('p5','5-overbrengen.html','Termen overbrengen',o['p5']['k'],'th',o['p5']['lead'],u5,[('teken',5),('over',4),('mix',4)],extra=True),
 P('p6','6-haakjes.html','Vergelijkingen met haakjes',o['p6']['k'],'h',o['p6']['lead'],u6,[('weg',5),('som',3),('min',3),('mix',4)]),
 P('pl','lijnen.html','Formules en lijnen','Formule bij een grafiek of tabel; lineaire formules.','kth','Bij een rechte lijn hoort een formule. Je leest hem af uit de grafiek of de tabel.',uli,
   [('grafiek',4,'k'),('tabel',4,'k'),('stijg',3,'k'),('teken',3,'th'),('zelf',3,'th'),('punt',4,'th'),('missend',3,'th'),('rc',3,'h'),('opstellen',3,'h'),('even',3,'h')]),
 P('p7','7-door-elkaar.html','Alles door elkaar','Sommen uit alle onderdelen door elkaar. Kies zelf de aanpak.','kth',o['p7']['lead'],u7,[('mix',8)]),
]
BALANS_NOTATIE='''<div class="panel uitleg" aria-label="Hetzelfde voorbeeld in je schrift"><h2>Zo schrijf je het op</h2>
<p>Dit zijn de drie regels van dezelfde balans. Naast elke regel staat wat je met <b>beide kanten</b> doet.</p>
<p class="math">3<i>x</i> + 4 = 10 <span>startvergelijking</span></p>
<p class="math">3<i>x</i> = 6 <span>links én rechts − 4</span></p>
<p class="math"><i>x</i> = 2 <span>links én rechts : 3</span></p>
<p><b>Controle:</b> 3 · 2 + 4 = 10. De oplossing klopt.</p></div>'''
NAV=json.dumps([dict(id=p['id'],f=p['f'],t=p['t'],lv=p['lv']) for p in SITE],ensure_ascii=False)
def page(p):
    js=open(p['js']+'.js').read()
    if p['id'] in ('p2','p3','p4'): js=bal+js
    vd=' <span class="vd">verdieping</span>' if p['extra'] else ''
    notatie = '\n    '+BALANS_NOTATIE if p['id']=='p2' else ''
    return f'''<!DOCTYPE html>
<html lang="nl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Vergelijkingen · {p['t']}</title>
<style>
{css}</style>
<script src="../../gedeeld/onderwijsvisie.js" defer></script>
</head>
<body>
<div class="wrap">
  <nav class="top" aria-label="Navigatie"><a href="index.html#oefen">← Alle onderdelen</a><span class="nr" id="lesnr"></span></nav>
  <header><h1>{p['t']}{vd}</h1><oefenlab-visie></oefenlab-visie><p>{p['lead']}</p><p><a class="navbtn" href="../../leren/index.html?lab=vergelijkingen">Zo leer je dit</a></p></header>
  <nav class="views" id="views" aria-label="Delen van dit onderdeel">
    <button type="button" data-v="vrij" aria-pressed="false">Vrij proberen</button>
    <button type="button" data-v="uitleg" aria-pressed="false">Uitleg</button>
    <button type="button" data-v="oefen" aria-pressed="false">Oefenen</button>
  </nav>
  <section class="view" id="v-oefen" hidden><div class="panel"><h2>Oefenen</h2><div class="tabs" id="tabs"></div><div id="stage"></div></div></section>
  <section class="view" id="v-vrij" hidden><div class="panel"><h2>Vrij proberen</h2><div id="vrij"></div></div></section>
  <section class="view" id="v-uitleg" hidden>
    <div class="panel uitleg"><h2>Uitleg</h2>
{p['uitleg']}
    </div>
    <div class="panel"><h2>Stap voor stap</h2><div id="player"></div></div>
    <div id="extra"></div>{notatie}
  </section>
  <nav class="bottom" id="nav" aria-label="Vorige en volgende onderdeel"></nav>
</div>
<script src="../../gedeeld/uitleghulp.js"></script>
<script src="../uitlegbeeld.js"></script>
<script src="uitleghulp.js"></script>
<script>
var SITE={NAV}, THIS='{p['id']}';
{lib}
$$('[data-lv]').forEach(function(e){{e.hidden=e.dataset.lv.indexOf(LVL)<0}});
{js}
</script>
</body>
</html>
'''
for p in SITE: open(OUT+p['f'],'w').write(page(p))
meta=[dict(f=p['f'],t=p['t'],k=p['k'],lead=re.sub(r'<[^>]+>','',p['lead']),id=p['id'],lv=p['lv'],extra=p['extra'],parts=[dict(id=q[0],g=q[1],lv=(q[2] if len(q)>2 else '')) for q in p['parts']]) for p in SITE]
index=open('index.tpl').read().replace('/*CSS*/',open('hub.css').read()).replace('/*META*/',json.dumps(meta,ensure_ascii=False))
open(OUT+'index.html','w').write(index)
shutil.copy(root/'balansmethode.html',OUT+'balansmethode.html')
shutil.copy(root/'uitleghulp.js',OUT+'uitleghulp.js')
for bestand in [p['f'] for p in SITE] + ['index.html', 'balansmethode.html']:
    pad = uit / bestand
    html = maak_site(pad.read_text())
    if 'rel="canonical"' not in html:   # eigen adres voor zoekmachines (sitemap)
        html = re.sub(r'</title>\n', lambda m: m.group(0) + '<link rel="canonical" href="https://jtreinders.nl/wiskunde/vergelijkingen/' + bestand + '">\n', html, count=1)
    pad.write_text(over_onderdeel('wiskunde/vergelijkingen/' + bestand, html))
if CHECK:
    site = root.parents[1] / 'site/wiskunde/vergelijkingen'
    fout = [b for b in sorted(os.listdir(uit)) if not (site / b).exists() or not filecmp.cmp(uit / b, site / b, shallow=False)]
    for b in fout: print('  AFWIJKEND: site/wiskunde/vergelijkingen/' + b)
    print(('Vergelijkingen-controle geslaagd: ' + str(len(os.listdir(uit))) + ' bestanden bytegelijk (handmatig beheerd: info.html).') if not fout else
          str(len(fout)) + ' afwijking(en). Pas de bron aan en bouw opnieuw; zie bronnen/vergelijkingen/LEESMIJ.md.')
    _tmp.cleanup(); sys.exit(1 if fout else 0)
print('ok',len(SITE))
