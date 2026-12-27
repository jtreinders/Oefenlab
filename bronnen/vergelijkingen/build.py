import json,shutil
OUT='/home/claude/vergelijkingen/'
css=open('fonts.css').read()+open('base.css').read(); lib=open('lib.js').read()+open('gen.js').read(); bal=open('balpage.js').read()
M='−'
PAGES=[
 dict(f='1-oplossing.html',t='Wat is een vergelijking?',k='Variabele, vergelijking en oplossing. Invullen en bedekken.',p='p1',
  lead='Een vergelijking is een som met een onbekend getal. De oplossing is het getal dat de som kloppend maakt.',
  uitleg='''<ul><li><b>Variabele</b>: de letter. Die staat voor een getal dat je nog niet weet.</li>
<li><b>Vergelijking</b>: twee kanten met een =-teken ertussen, zoals <span class="math">15<i>u</i> + 20 = 80</span>.</li>
<li><b>Oplossing</b>: het getal dat je voor de letter invult zodat links en rechts hetzelfde uitkomt.</li></ul>
<p class="regel">Of een getal de oplossing is, controleer je door het in te vullen.</p>
<p>Bij een eenvoudige vergelijking vind je de oplossing door te <b>bedekken</b>. Leg je vinger op het stuk met de letter. Bedenk welk getal daar moet staan.</p>''',
  parts=[('klopt',4),('bedek',4),('zoek',5)]),
 dict(f='2-balans.html',t='De balansmethode',k='Links en rechts hetzelfde doen, met en zonder balans.',p='p2',
  lead='Een vergelijking is als een balans in evenwicht. Wat je links doet, doe je rechts ook.',
  uitleg='''<p>Links en rechts van het =-teken staat evenveel. Dat blijft zo als je aan beide kanten <b>hetzelfde</b> doet.</p>
<ol><li>Haal het losse getal bij de <i>x</i> weg. Doe dat links én rechts.</li>
<li>Deel links en rechts door het getal dat voor de <i>x</i> staat.</li>
<li>Controleer je antwoord door het in te vullen.</li></ol>
<p class="regel">Je bent klaar als er staat: <i>x</i> = een getal.</p>
<p>In je schrift zet je naast elke regel wat je aan beide kanten doet, bijvoorbeeld '''+M+''' 4 of : 3.</p>''',
  parts=[('b1',3),('b2',3),('b3',3),('n1',3),('mix',4)]),
 dict(f='3-minnen.html',t='Minnen en kommagetallen',k='Negatieve getallen, '+M+'x en kommagetallen voor de x.',p='p3',
  lead='Met negatieve getallen en kommagetallen werkt de balansmethode precies hetzelfde.',
  uitleg='''<ul><li><b>Een min-getal weghalen</b> doe je door op te tellen. Bij '''+M+'''3 doe je links en rechts + 3. Denk aan een schuld van 3 euro: die los je af door er 3 bij te doen.</li>
<li><b>Een min voor de <i>x</i></b>: bij '''+M+'''5<i>x</i> deel je door '''+M+'''5. Min gedeeld door min is plus.</li>
<li><b>'''+M+'''<i>x</i> betekent '''+M+'''1<i>x</i>.</b> Deel dus door '''+M+'''1. Keer '''+M+'''1 mag ook.</li>
<li><b>Een kommagetal voor de <i>x</i></b>: deel door dat getal. Bij 0,05<i>x</i> deel je door 0,05. Keer 20 geeft hetzelfde, want 0,05 past 20 keer in 1.</li></ul>
<p class="regel">De stappen blijven gelijk: eerst het losse getal weg, dan delen door het getal voor de <i>x</i>.</p>''',
  parts=[('b5',3),('n2',3),('n3',3),('mix',4)]),
 dict(f='4-beide-kanten.html',t='x aan beide kanten',k='Linkerlid en rechterlid, drie vaste stappen en een breuk als antwoord.',p='p4',
  lead='Staat de x aan beide kanten? Zorg dan eerst dat de x alleen nog links staat.',
  uitleg='''<p>Het stuk links van het =-teken heet het <b>linkerlid</b>. Het stuk rechts heet het <b>rechterlid</b>.</p>
<ol><li>Werk in het rechterlid de <i>x</i> weg.</li><li>Werk in het linkerlid het losse getal weg.</li><li>Deel door het getal voor de <i>x</i>.</li></ol>
<p><b>Komt het niet mooi uit?</b> Dan is het antwoord een breuk.</p>
<ul><li>Laat de breuk staan. Maak er geen kommagetal van.</li><li>Vereenvoudig de breuk zo ver mogelijk.</li>
<li>Haal de helen eruit: <span class="math"><span class="fr"><span>11</span><span>4</span></span> = 2<span class="fr"><span>3</span><span>4</span></span></span>.</li></ul>''',
  parts=[('b4',3),('n4',3),('mix',4)]),
 dict(f='5-overbrengen.html',t='Termen overbrengen',k='Sneller oplossen: een term naar de andere kant, het teken verandert.',p='p5',
  lead='Snap je de balansmethode? Dan kan het sneller. Je zet een term aan de andere kant van het =-teken. Het teken verandert dan: + wordt '+M+' en '+M+' wordt +. Een term is een stukje van de som, zoals 5x of '+M+'7.',
  uitleg='''<p>Neem <span class="math">12<i>x</i> '''+M+''' 7 = 5<i>x</i> + 28</span>. Met de balansmethode doe je + 7 en '''+M+''' 5<i>x</i> aan beide kanten. Het resultaat: de '''+M+'''7 staat rechts als + 7. De 5<i>x</i> staat links als '''+M+''' 5<i>x</i>.</p>
<p class="regel">Zet je een term aan de andere kant, dan verandert het teken: + wordt '''+M+''' en '''+M+''' wordt +.</p>
<ol><li>Zet alle <i>x</i>-termen links en alle getallen rechts.</li><li>Herleid: tel links de <i>x</i>’en bij elkaar en rechts de getallen.</li><li>Deel door het getal voor de <i>x</i>.</li></ol>
<p>Dit werkt bij elke <b>lineaire vergelijking</b>: je ziet alleen getallen en getallen keer <i>x</i>. Dus geen <i>x</i>², geen √<i>x</i> en geen delen door <i>x</i>.</p>''',
  parts=[('teken',5),('over',4),('mix',4)]),
 dict(f='6-haakjes.html',t='Vergelijkingen met haakjes',k='Haakjes wegwerken, herleiden en dan oplossen.',p='p6',
  lead='Staan er haakjes in de vergelijking? Werk die eerst weg.',
  uitleg='''<p><b>Haakjes wegwerken</b>: vermenigvuldig het getal voor de haakjes met elke term binnen de haakjes.</p>
<p class="math">3(2<i>x</i> + 4) = 6<i>x</i> + 12</p>
<p class="math">'''+M+'''2(3<i>x</i> '''+M+''' 4) = '''+M+'''6<i>x</i> + 8 <span>min keer min is plus</span></p>
<p class="math">'''+M+'''(3<i>x</i> '''+M+''' 3) = '''+M+'''3<i>x</i> + 3 <span>er staat eigenlijk '''+M+'''1 voor de haakjes</span></p>
<ol><li>Werk de haakjes weg.</li><li>Herleid het linkerlid en het rechterlid.</li><li>Zet de <i>x</i>-termen links en de getallen rechts. De balansmethode mag ook.</li><li>Deel door het getal voor de <i>x</i>.</li></ol>''',
  parts=[('weg',5),('som',3),('mix',4)]),
 dict(f='7-door-elkaar.html',t='Alles door elkaar',k='Sommen uit alle lessen door elkaar. Kies zelf de aanpak.',p='p7',
  lead='Nu staan alle soorten sommen door elkaar. Het moeilijkste is kiezen welke aanpak past.',
  uitleg='''<p>Stel jezelf bij elke som deze vragen, in deze volgorde:</p>
<ol><li><b>Staan er haakjes?</b> Werk ze eerst weg en herleid.</li>
<li><b>Staat er een <i>x</i> aan beide kanten?</b> Zet de <i>x</i>-termen links en de getallen rechts.</li>
<li><b>Staat er een los getal bij de <i>x</i>?</b> Werk het weg: links en rechts hetzelfde doen.</li>
<li><b>Staat er een getal voor de <i>x</i>?</b> Deel daardoor.</li></ol>
<p class="regel">Controleer je antwoord altijd door het in te vullen.</p>''',
  parts=[('mix',8)]),
]
def page(i,p):
    prev=PAGES[i-1] if i>0 else None; nxt=PAGES[i+1] if i<len(PAGES)-1 else None
    pv='<a class="navbtn" href="%s">← %s</a>'%(prev['f'],prev['t']) if prev else '<a class="navbtn" href="index.html">← Alle onderdelen</a>'
    nx='<a class="navbtn primary" href="%s">%s →</a>'%(nxt['f'],nxt['t']) if nxt else '<a class="navbtn primary" href="index.html">Alle onderdelen</a>'
    js=open(p['p']+'.js').read()
    if p['p'] in ('p2','p3','p4'): js=bal+js
    return f'''<!DOCTYPE html>
<html lang="nl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Vergelijkingen {i+1} · {p['t']}</title>
<style>
{css}</style>
</head>
<body>
<div class="wrap">
  <nav class="top" aria-label="Navigatie"><a href="index.html">← Alle onderdelen</a><span class="nr">Les {i+1} van {len(PAGES)}</span></nav>
  <header><h1>{p['t']}</h1><p>{p['lead']}</p></header>
  <nav class="views" id="views" aria-label="Onderdelen van deze les">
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
    <div id="extra"></div>
  </section>
  <nav class="bottom" aria-label="Vorige en volgende les">{pv}{nx}</nav>
</div>
<script>
{lib}
{js}
</script>
</body>
</html>
'''
for i,p in enumerate(PAGES): open(OUT+p['f'],'w').write(page(i,p))
meta=[dict(f=p['f'],t=p['t'],k=p['k'],id=p['p'],parts=p['parts']) for p in PAGES]
index=f'''<!DOCTYPE html>
<html lang="nl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Vergelijkingen oplossen</title>
<style>
{css}</style>
</head>
<body>
<div class="wrap">
  <header><h1>Vergelijkingen oplossen</h1><p>Zeven lessen. Elke les heeft drie onderdelen: Oefenen, Vrij proberen en Uitleg. Begin bij les 1. Je voortgang wordt op dit apparaat bewaard.</p></header>
  <ol class="cards" id="cards"></ol>
  <p><a class="navbtn" href="balansmethode.html">Balansmethode los openen</a></p>
  <div class="bar"><button type="button" class="btn" id="wis">Voortgang wissen</button><span class="muted" id="wisMsg" role="status"></span></div>
</div>
<script>
var PAGES={json.dumps(meta,ensure_ascii=False)};
var PKEY='vergelijkingen-voortgang';
function loadP(){{try{{return JSON.parse(localStorage.getItem(PKEY))||{{}}}}catch(e){{return {{}}}}}}
function draw(){{
  var P=loadP(),h='';
  PAGES.forEach(function(p,i){{
    var done=0; p.parts.forEach(function(q){{if(((P[p.id]||{{}})[q[0]]||0)>=q[1])done++}});
    var all=done===p.parts.length;
    h+='<li><a href="'+p.f+'"><span class="nr">'+(i+1)+'</span><h2>'+p.t+'</h2><p>'+p.k+'</p>'+
       '<div class="meter"><i style="width:'+Math.round(100*done/p.parts.length)+'%"></i></div>'+
       '<span class="vg'+(all?' klaar':'')+'">'+(all?'✓ Klaar':done+' van '+p.parts.length+' onderdelen klaar')+'</span></a></li>';
  }});
  document.getElementById('cards').innerHTML=h;
}}
var arm=false;
document.getElementById('wis').onclick=function(){{
  var m=document.getElementById('wisMsg');
  if(!arm){{arm=true;this.textContent='Zeker weten? Tik nog een keer';return}}
  try{{localStorage.removeItem(PKEY)}}catch(e){{}} arm=false;this.textContent='Voortgang wissen';m.textContent='Gewist.';draw();
}};
draw();
</script>
</body>
</html>
'''
open(OUT+'index.html','w').write(index)
shutil.copy('/home/claude/balansmethode.html',OUT+'balansmethode.html')
print('ok')
