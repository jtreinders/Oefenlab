import pathlib, re, json, sys, tempfile, shutil
import sys as _sys_over; from pathlib import Path as _P_over  # blok 'Over dit onderdeel' (tools/over_onderdeel.py)
_sys_over.path[:0] = [str(p / 'tools') for p in [_P_over(__file__).resolve().parents[2], *[_P_over.cwd(), *_P_over.cwd().parents]] if (p / 'tools/over_onderdeel.py').is_file()][:1]
from over_onderdeel import voeg_toe as over_onderdeel
root=pathlib.Path(__file__).parent; d=root/'src'
OL=(root/'oefenlab.css').read_text()
GEDEELD=root.parents[1]/'site/gedeeld'
EXTRA=(d/'lab-extra.css').read_text()
css=OL.replace('@import url("lettertypen.css");','')+'\n'+(GEDEELD/'lab.css').read_text()+'\n'+EXTRA   # losse versie: alles ingebouwd
# Labs met een knop naar Zo leer je dit. Voeg een lab toe als het ook in site/leren/labs.js staat.
LEREN={'stoffenlab','deeltjeslab','scheidingslab','meetlab','gaslab','materialenlab'}
# Labs die de afbeeldingenbibliotheek (site/afbeeldingen/) gebruiken.
AFB_CSS={'stoffenlab','scheidingslab','deeltjeslab'}
AFB_JS={'stoffenlab','scheidingslab'}
# Labs met hulpknoppen onder de uitlegstappen (src/uitleghulp.js).
MEER_OEFENEN={a:f'<script src="../gedeeld/meer-oefenen.js"{x} data-na=".layout" defer></script>\n' for a,x in {'stoffenlab':'','deeltjeslab':'','gaslab':'','meetlab':'','materialenlab':'','scheidingslab':' data-lab="scheidingslab"'}.items()}   # kaart onder Oefenen, LABSTIJL.md §5a
HULP={'stoffenlab','scheidingslab','meetlab','deeltjeslab','materialenlab','gaslab'}
# Teksten van een lab dat niet uit src/uitleghulp.js leest.
HULP_TEKST={'gaslab':'uitleghulp-gas.js'}
# Labs waarvan de hulpanimaties de tekenmotor site/scheikunde/uitlegbeeld.js gebruiken.
HULP_MODULE={'gaslab-hulpbeelden.js','materialenlab-hulpbeelden.js'}   # animaties uit natuurkunde/hulpbouw.js zijn een ES-module
HULP_BEELD={'gaslab':['gaslab-hulpbeelden.js'],'deeltjeslab':['uitlegbeeld.js'],'materialenlab':['../scheikunde/uitlegbeeld.js','materialenlab-hulpbeelden.js'],'stoffenlab':['uitlegbeeld.js','stoffen-hulpbeelden.js'],'meetlab':['uitlegbeeld.js','stoffen-hulpbeelden.js']}
ATOOMVOORBEELDEN='''<section class="wrap" aria-labelledby="atoomvoorbeelden-titel">
<details class="card">
<summary id="atoomvoorbeelden-titel">Vergelijk goedgekeurde stilstaande atoommodellen</summary>
<p>Het Bohr-model toont elektronen in schillen. De Rutherford-weergave toont een ruimtelijk baanmodel. Beide zijn vereenvoudigingen. Gebruik de interactieve modellen hierboven om zelf de aantallen deeltjes te veranderen.</p>
<label for="atoomvoorbeeld-element">Element</label>
<select id="atoomvoorbeeld-element"><option value="waterstof">Waterstof</option><option value="helium">Helium</option><option value="lithium">Lithium</option><option value="stikstof">Stikstof</option></select>
<label for="atoomvoorbeeld-type">Stilstaande weergave</label>
<select id="atoomvoorbeeld-type"><option value="bohr-2d">Bohr · 2D</option><option value="rutherford-3d">Rutherford · 3D-afbeelding</option></select>
<p id="atoomvoorbeeld-status" role="status"></p>
<div id="atoomvoorbeeld-beeld" class="ol-afbeelding-host" hidden></div>
</details>
</section>
<script type="module" src="../afbeeldingen/atoomvoorbeelden.js"></script>
'''
jsfiles=['viz.js','zoom.js','apps.js','items1.js','items2.js','items3.js','core.js','verken.js','uitleg.js','stap.js','walks.js','items4.js','onderdeel.js','rekenen.js','concentratie.js','deeltjes.js','deel3d.js','isotopen.js','onderbouw.js']
# De losse HTML-uitvoer blijft offline bruikbaar; neem dezelfde SVG-bron op
# in het klassieke script, zonder een tweede onderhoudsversie.
teclu=(root.parents[1]/'site/gedeeld/teclu-beeld.js').read_text().replace('export function tecluLijf(', 'function tecluLijf(', 1)
js=teclu+'\n'+'\n'.join((d/f).read_text() for f in jsfiles)
MEDIA=(d/'ghs.js').read_text()+'\n'+(d/'fotos.js').read_text()
STUB='const GHS={},BORD={},FOTO={};\n'
shell=(d/'shell.html').read_text()
APPS={ # id: (vak, titel, sub, beschrijving, volgende app in dezelfde map)
 'stoffenlab':('scheikunde','Stoffen','stoffen, mengsels &amp; reacties','Oefen met stofeigenschappen, veilig werken, dichtheid, fasen, mengsels en chemische reacties, met bewegende deeltjes en een niveauknop voor vmbo en havo/vwo.',('scheidingslab','Scheidingsmethoden')),
 'scheidingslab':('scheikunde','Scheidingsmethoden','mengsels scheiden','Filtreren, bezinken, centrifugeren, extraheren, adsorberen, indampen en destilleren, met de opstelling en ingezoomd op de deeltjes.',('meetlab','Meten en eenheden')),
 'meetlab':('scheikunde','Meten en eenheden','meten, omrekenen &amp; significante cijfers','Grootheden en eenheden, omrekenen met voorvoegsels, machten van tien, significante cijfers, volume bepalen en concentratie.',('deeltjeslab','Atomen en ionen')),
 'deeltjeslab':('scheikunde','Atomen en ionen','atomen, ionen &amp; soorten stoffen','Het periodiek systeem, de bouw van een atoom, ionen en het verschil tussen metalen, moleculaire stoffen en zouten.',('formulelab','Formules en namen')),
 'gaslab':('natuurkunde','Gassen en druk','gas, druk &amp; gaswetten','Gas en druk in het deeltjesmodel, met de gaswetten en de algemene gaswet voor havo/vwo.',('materialenlab','Materiaaleigenschappen')),
 'materialenlab':('natuurkunde','Materiaaleigenschappen','cohesie, rek &amp; spanning','Cohesie, adhesie en capillaire werking, met relatieve rek, spanning en elasticiteitsmodulus voor havo/vwo.',None),
}
# Ingeklapt blok 'Voor de docent' (LABSTIJL) onder het lab.
DOCENT={'stoffenlab':'<details class="card docent uitklap"><summary>Voor de docent: inhoud, nakijken en model</summary><div class="theory">\n'
  '<p><b>Inhoud.</b> Onderbouw, vmbo en havo/vwo hebben elk een eigen leerpad; de knop <i>niveau</i> staat boven het lab. Vmbo en havo/vwo: veilig werken, stofeigenschappen, dichtheid, fasen, zuivere stof of mengsel, kookpunt en kooktraject, soorten mengsels en chemische reacties. Onderbouw: veilig werken, stoffen herkennen, mengsels, oplossen en filtreren, massa en volume meten, dichtheid en uitzetten. Onder <i>Eigen mix</i> kies je zelf de onderdelen, de hulp en het aantal opgaven.</p>\n'
  '<p><b>Nakijken.</b> Getallen zijn goed binnen ongeveer 1%. Bij aflezen uit een grafiek of maatcilinder is de marge groter. De app let niet op significante cijfers. Bij <i>Voorspel</i> kiest de leerling één keer; daarna laat het beeld zien wat er gebeurt.</p>\n'
  '<p><b>Hulp.</b> De leerling begint met veel hulp. Na 2 opgaven foutloos op rij (daarna 3) wordt de hulp minder, na een fout weer meer. Met <i>Doe alles voor</i> maakt de app de opgave stap voor stap af. Die telt als <i>antwoord bekeken</i>. De vraag vooraf (<i>hoeveel ga je foutloos maken?</i>) zet je uit onder <i>Eigen mix</i>.</p>\n'
  '<p><b>Waarden.</b> De dichtheden, smeltpunten en kookpunten zijn afgerond. De chemiekaarten zijn vereenvoudigd voor de les. Gebruik in het practicum altijd de echte veiligheidsinformatie.</p>\n'
  '<p><b>Model.</b> De deeltjes zijn schematisch en niet op schaal. Van water zijn de atomen getekend, van suiker niet. Korrels en druppels zijn als klontje getekend.</p>\n'
  '<p><b>Links.</b> <code>?niveau=onder</code>, <code>vmbo</code> of <code>havo</code> kiest het niveau, <code>?tab=oefenen</code> of <code>uitleg</code> het tabblad. Voortgang staat alleen in deze browser.</p>\n'
  '</div></details>\n',
 'scheidingslab':'<details class="card docent uitklap"><summary>Voor de docent: inhoud, nakijken en model</summary><div class="theory">\n'
  '<p><b>Inhoud.</b> Vier onderdelen: filtreren, bezinken en centrifugeren; extraheren en adsorberen; indampen en destilleren; de goede methode kiezen. Chromatografie zit niet in dit lab. De uitleg en de opgaven zijn op elk niveau gelijk. Daarom is er geen niveaukeuze.</p>\n'
  '<p><b>Nakijken.</b> De opgaven zijn meerkeuze en koppelvragen, zonder rekenen. Na een fout krijgt de leerling uitleg en kan hij verbeteren.</p>\n'
  '<p><b>Hulp.</b> Een ronde is 6 opgaven; 5 foutloos is gehaald. Na 2 opgaven foutloos op rij (daarna 3) wordt de hulp minder, na een fout weer meer. Met <i>Doe alles voor</i> maakt de app de opgave stap voor stap af. Die telt als <i>antwoord bekeken</i>. Onder <i>Eigen mix</i> kies je zelf de onderdelen, de hulp en het aantal opgaven. Daar zet je ook de vraag vooraf uit.</p>\n'
  '<p><b>Model.</b> Je ziet de opstelling en de deeltjes tegelijk. De deeltjes zijn schematisch en niet op schaal; de aantallen zijn een voorbeeld. De scheiding is in beeld vollediger dan in een echte proef. Bij alcohol en water is het eerste destillaat rijker aan alcohol, niet zuiver.</p>\n'
  '<p><b>Links.</b> <code>?tab=oefenen</code> of <code>uitleg</code> kiest het tabblad en <code>?onderdeel=</code> het onderdeel: <code>sf</code> filtreren, <code>se</code> extraheren, <code>sk</code> indampen en destilleren, <code>sch</code> kiezen. Voortgang staat alleen in deze browser.</p>\n'
  '</div></details>\n',
 'meetlab':'<details class="card docent uitklap"><summary>Voor de docent: inhoud, nakijken en model</summary><div class="theory">\n'
  '<p><b>Inhoud.</b> Negen onderdelen: grootheden en eenheden, massa omrekenen, volume bepalen, voorvoegsels, machten van tien, significante cijfers, massa- en volumepercentage, verhoudingstabel en concentratie in g/L. De uitleg is op elk niveau gelijk. Bij <i>Oefenen</i> kies je de moeilijkheid van de vragen. Havo/vwo heeft moeilijkere opgaven, zoals machten van 10⁻⁹ tot en met 10⁹ (vmbo: 10⁻⁶ tot en met 10⁶).</p>\n'
  '<p><b>Nakijken.</b> Omrekenen moet precies kloppen (binnen 0,1%). Bij een maatcilinder is een half schaalstreepje verschil goed, bij twee aflezingen samen een heel streepje. Percentages en concentraties zijn goed binnen ongeveer 1%. De app let alleen bij het onderdeel <i>Significante cijfers</i> op het aantal cijfers. Daar kiest de leerling de goede afronding.</p>\n'
  '<p><b>Hulp.</b> Een ronde is 6 opgaven; 5 foutloos is gehaald. Na 2 opgaven foutloos op rij (daarna 3) wordt de hulp minder, na een fout weer meer. Met <i>Doe alles voor</i> maakt de app de opgave stap voor stap af. Die telt als <i>antwoord bekeken</i>. Onder <i>Eigen mix</i> kies je zelf de onderdelen, de hulp en het aantal opgaven. Daar zet je ook de vraag vooraf uit.</p>\n'
  '<p><b>Afspraken.</b> Nullen vooraan tellen niet mee als significant cijfer, nullen achteraan na de komma wel. Bij × en : telt het kleinste aantal significante cijfers, bij + en − het kleinste aantal cijfers achter de komma.</p>\n'
  '<p><b>Links.</b> <code>?niveau=vmbo</code> of <code>havo</code> kiest het niveau, <code>?tab=oefenen</code> of <code>uitleg</code> het tabblad en <code>?onderdeel=</code> het onderdeel: <code>gr</code> grootheden, <code>em</code> massa, <code>ev</code> volume, <code>vv</code> voorvoegsels, <code>mt</code> machten, <code>sc</code> significante cijfers, <code>pc</code> percentage, <code>vt</code> verhoudingstabel, <code>cn</code> concentratie. Voortgang staat alleen in deze browser.</p>\n'
  '</div></details>\n',
 'deeltjeslab':'<details class="card docent uitklap"><summary>Voor de docent: inhoud, nakijken en model</summary><div class="theory">\n'
  '<p><b>Inhoud.</b> Elementen en verbindingen, het periodiek systeem, het atoommodel, isotopen, ionen, en metaal, moleculaire stof of zout. Havo/vwo heeft daarnaast gemiddelde atoommassa met een massaspectrum, en isotopen van ionen.</p>\n'
  '<p><b>Nakijken.</b> Aantallen protonen, neutronen en elektronen moeten precies kloppen. De gemiddelde atoommassa moet op twee decimalen kloppen. Bij het percentage van een isotoop is 0,3 procentpunt verschil goed.</p>\n'
  '<p><b>Hulp.</b> Een ronde is 6 opgaven; 5 foutloos is gehaald. Na 2 opgaven foutloos op rij (daarna 3) wordt de hulp minder, na een fout weer meer. Met <i>Doe alles voor</i> maakt de app de opgave stap voor stap af. Die telt als <i>antwoord bekeken</i>. Onder <i>Eigen mix</i> kies je zelf de onderdelen, de hulp en het aantal opgaven. Daar zet je ook de vraag vooraf uit.</p>\n'
  '<p><b>Model.</b> De elektronen zitten in ringen (schillenmodel): 2 in de eerste, daarna 8. Bij atomen met meer dan 20 protonen zijn alleen de buitenste elektronen getekend. Kern, elektronen en afstanden zijn niet op schaal. Het model zegt niets over orbitalen.</p>\n'
  '<p><b>Van stof naar kern.</b> Bij <i>Atoommodel</i> in <i>Vrij proberen</i> kies je tussen <i>ringen</i> en <i>van stof naar kern</i>. Dat tweede beeld is hetzelfde als in het lab Periodiek systeem. Je ziet steeds het meest voorkomende atoom van het element, neutraal. De kleuren zijn gelijk aan die van de ringen. In het lab Periodiek systeem zijn neutronen oranje en elektronen groen.</p>\n'
  '<p><b>Waarden.</b> Isotoopmassa en voorkomen komen van NIST, de standaard atoommassa van IUPAC. In Binas kunnen ze anders zijn afgerond.</p>\n'
  '<p><b>Links.</b> <code>?niveau=vmbo</code> of <code>havo</code> kiest het niveau, <code>?tab=oefenen</code> of <code>uitleg</code> het tabblad en <code>?onderdeel=</code> het onderdeel: <code>sv</code> elementen, <code>ps</code> periodiek systeem, <code>at</code> atoommodel, <code>iso</code> isotopen, <code>gam</code> gemiddelde atoommassa (havo/vwo), <code>io</code> ionen, <code>sz</code> soorten stoffen. Voortgang staat alleen in deze browser.</p>\n'
  '</div></details>\n',
 'gaslab':'<details class="card docent uitklap"><summary>Voor de docent: aansluiting, model en afspraken</summary><div class="theory">\n<p><b>Aansluiting.</b> Vmbo: er is geen aparte eindterm voor gasdruk. Het onderdeel sluit aan bij druk en het deeltjesmodel van NaSk1 (vast, vloeibaar, gas). Havo/vwo: de algemene gaswet p · V = n · R · T, bij <i>Eigenschappen van stoffen en materialen</i>.</p>\n<p><b>Leerpad.</b> Vmbo: één onderdeel (voorspellen en verklaren). Havo/vwo: gaswetten en rekenen met p · V = n · R · T. Een ronde is 6 opgaven; 5 foutloos is gehaald. De hulp past zich aan. Onder <i>Eigen mix</i> kiest u zelf de onderdelen en de hulp.</p>\n<p><b>Rekenen.</b> R = 8,31 J/(mol · K). T in kelvin = t + 273; 273,15 wordt ook goed gerekend. Getallen worden goed gerekend binnen ongeveer 2 %.</p>\n<p><b>Model in Vrij proberen.</b> Een ideaal gas in een cilinder met een zuiger. De zuiger helemaal omhoog is 2,0 L; 30 deeltjes in beeld staan voor 0,083 mol. Op vmbo-niveau toont het lab de druk als factor ten opzichte van de beginstand (1,6 L, 20 °C, 30 deeltjes). De wijzer van de drukmeter heeft geen schaal. Het gas condenseert niet, ook niet bij lage temperatuur. De snelheid van de deeltjes in beeld is een schets, geen meting.</p>\n</div></details>\n',
 'materialenlab':'<details class="card docent uitklap"><summary>Voor de docent: aansluiting, model en afspraken</summary><div class="theory">\n<p><b>Aansluiting.</b> Vmbo: cohesie, adhesie en capillaire werking zijn onderbouwstof; ze staan niet als aparte eindterm in NaSk1. Havo/vwo: relatieve rek, mechanische spanning en elasticiteitsmodulus, bij <i>Eigenschappen van stoffen en materialen</i>.</p>\n<p><b>Leerpad.</b> Vmbo: één onderdeel (cohesie, adhesie, capillair). Havo/vwo: rek, spanning en elasticiteitsmodulus. Een ronde is 6 opgaven; 5 foutloos is gehaald. De hulp past zich aan. Onder <i>Eigen mix</i> kiest u zelf de onderdelen en de hulp.</p>\n<p><b>Waarden.</b> E-moduli (Pa): lood 1,5·10¹⁰, aluminium 7,1·10¹⁰, koper 1,24·10¹¹, ijzer 2,2·10¹¹, wolfraam 3,6·10¹¹, zoals in Binas. Treksterkte (Pa): koper 2,1·10⁸, aluminium 9,0·10⁷ (zacht aluminium), messing 4,9·10⁸, staal 5,0·10⁸. In de E-modulusvragen blijft de spanning onder de helft van de treksterkte. Voor lood, ijzer en wolfraam gebruikt het lab daarvoor voorzichtige richtwaarden (1,5·10⁷, 2,1·10⁸ en 1,0·10⁹ Pa). Zo blijft de draad heel en in het elastische gebied, waar E = σ / ε geldt.</p>\n<p><b>Model in Vrij proberen.</b> De draad is 2,0 m lang. De uitrekking is sterk vergroot getekend. Boven de treksterkte breekt de draad; vloeien en insnoeren zitten niet in het model. Het capillaire buisje volgt de wet van Jurin voor water in glas: h ≈ 3 cm bij een diameter van 1 mm. Kwik zakt en krijgt een bolle rand.</p>\n<p><b>Rekenen.</b> g = 9,81 N/kg. Getallen worden goed gerekend binnen ongeveer 2 % (E binnen 3 %, de uitrekking in mm binnen 5 %).</p>\n</div></details>\n'}
PAGINATITEL={'stoffenlab':'Stoffen – stofeigenschappen en dichtheid','gaslab':'Gassen en druk – deeltjesmodel en gaswetten'}
SITE=root.parent.parent/'site'   # gepubliceerde map
CHECK=sys.argv[1:]==['--check']
if sys.argv[1:] and not CHECK: sys.exit('Gebruik: python3 build.py [--check]   (--check bouwt in een tijdelijke map, vergelijkt bytegewijs met site/ en schrijft niets)')
out=pathlib.Path(tempfile.mkdtemp(prefix='stoffenlab-check-')) if CHECK else root/'out'
for aid,(vak,t,sub,desc,nxt) in APPS.items():
  pt=PAGINATITEL.get(aid,t)+' | Oefenlab'   # titel in het browsertabblad en in zoekmachines
  h=shell.replace('<title>Stoffen</title>',f'<title>{pt}</title>')
  h=h.replace(f'<title>{pt}</title>\n',f'<title>{pt}</title>\n<link rel="canonical" href="https://jtreinders.nl/{vak}/{aid}.html">\n',1)  # eigen adres voor zoekmachines
  h=re.sub(r'<meta name="description" content="[^"]*">',f'<meta name="description" content="{desc}">',h)
  h=h.replace('Stoffen <small>stoffen, mengsels &amp; fasen</small>',f'{t} <small>{sub}</small>')
  h=h.replace('<body>',f'<body data-vak="{vak}">')
  if aid in AFB_CSS:   # afbeeldingenbibliotheek (site/afbeeldingen/)
    h=h.replace('</head>','<link rel="stylesheet" href="../afbeeldingen/bibliotheek.css">\n</head>',1)
  if aid in LEREN:   # knop naar Zo leer je dit (site/leren/); het lab moet in site/leren/labs.js staan
    # Tabbladen en knop staan samen in één groep, zodat de knop niet in zijn eentje naar een tweede regel springt (#542).
    h=h.replace('    <nav class="tabs"','    <div class="tabs-leren">\n    <nav class="tabs"',1)
    h=h.replace('    </nav>\n  </header>',f'    </nav>\n    <a class="leren-link" href="../leren/index.html?lab={aid}">Zo leer je dit</a>\n    </div>\n  </header>')
  if aid=='scheidingslab':   # op elk niveau gelijk: geen niveaukeuze (LABSTIJL.md §4a)
    h,n=re.subn(r'    <div class="nivwrap">.*</div></div>\n','',h); assert n==1
    link='<a class="leren-link" href="../toetslab/toetslab.html?toets=scheidingslab">Oefentoets Scheidingsmethoden</a>'
    h=h.replace('  </header>',f'    {link}\n  </header>',1)
  # Stoffen onderbouw hergebruikt de proefopstellingen; de tweestapsproef
  # en vergroting blijven functies van het Scheidingslab.
  app_js=js + ('\n'+(d/'scheidingsglas.js').read_text() if aid in {'scheidingslab','stoffenlab'} else '')
  if aid=='scheidingslab': app_js+='\n'+(d/'scheidingsproef.js').read_text()
  if aid=='deeltjeslab':   # kernbeeld als extra weergave in Vrij proberen (#1840)
    app_js+='\n'+(d/'kernbeeld.js').read_text()
    h=h.replace('</head>','<style>\n'+(d/'kernbeeld.css').read_text()+'</style>\n</head>',1)
  if aid in HULP:   # hulpknoppen in Uitleg (LABSTIJL.md §7a)
    app_js=(d/HULP_TEKST.get(aid,'uitleghulp.js')).read_text()+'\n'+app_js
  if aid=='scheidingslab':
    h=h.replace('</head>', '<style>\n'+(d/'scheidingsglas.css').read_text()+'</style>\n</head>',1)
  h=h.replace('/*JS*/',f'window.APP_ID="{aid}";\nwindow.THREE_URL="@@THREE@@";\n'+(MEDIA if aid=='stoffenlab' else STUB)+app_js)
  # losse versie (voorbeeld/artifact): oefenlab-stijl ingebouwd
  solo=h.replace('/*CSS*/',css).replace('@@THREE@@','https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.min.js')
  solo=solo.replace('<script src="../gedeeld/niveau.js"></script>','<script>\n'+(GEDEELD/'niveau.js').read_text()+'</script>',1)
  (out/'los').mkdir(parents=True,exist_ok=True); (out/'los'/f'{aid}.html').write_text(solo)
  # siteversie
  site=h.replace('/*CSS*/',EXTRA).replace('@@THREE@@','../gedeeld/three/three.module.min.js')
  site=re.sub(r'<link rel="preconnect"[^>]*>\n','',site)
  site=re.sub(r'<link rel="stylesheet" href="https://fonts.googleapis.com/css2[^"]*">','<link rel="stylesheet" href="../gedeeld/oefenlab.css">\n<link rel="stylesheet" href="../gedeeld/lab.css">',site)
  if aid in HULP: site=site.replace('<script>\n','<script src="../gedeeld/uitleghulp.js"></script>\n'+''.join('<script '+('type="module" ' if b in HULP_MODULE else '')+f'src="{b}"></script>\n' for b in HULP_BEELD.get(aid,[]))+'<script>\n',1)
  nav={'prev':{'href':f'../index.html#{vak}','t':'Alle onderdelen'}}
  if nxt: nav['next']={'href':f'{nxt[0]}.html','t':nxt[1]}
  site=site.replace('<script>\n','<script>\nwindow.SITE_NAV='+json.dumps(nav,ensure_ascii=False)+';\n',1)
  if aid!='meetlab': site=site.replace('</body>','<script type="module" src="../gedeeld/ruimte-apps.js" data-ruimte-app="stoffen"></script>\n</body>')
  AFB_EXTRA=('<script type="module" src="../afbeeldingen/koppelingen.js"></script>\n' if aid in AFB_JS else '')+(ATOOMVOORBEELDEN if aid=='deeltjeslab' else '')
  if aid in DOCENT: site=site.replace('  </div>\n</div>\n<script>','  </div>\n'+DOCENT[aid]+'</div>\n<script>',1)
  site=site.replace('</body>','<script src="../gedeeld/uitleg-animatie.js"></script>\n'+AFB_EXTRA+MEER_OEFENEN.get(aid,'')+'<script src="../terug.js" defer></script>\n</body>')
  (out/'site'/vak).mkdir(parents=True,exist_ok=True); (out/'site'/vak/f'{aid}.html').write_text(over_onderdeel(f'{vak}/{aid}.html',site))
  print(aid,len(solo),len(site),site.count('googleapis'),site.count('oefenlab.css'))
if CHECK:
  m=[]
  for aid,(vak,*_) in APPS.items():
    rel=f'{vak}/{aid}.html'; g=out/'site'/rel; s=SITE/rel
    if not s.is_file(): m.append(f'ONTBREEKT: site/{rel} (wel gegenereerd door de bron)')
    elif g.read_bytes()!=s.read_bytes(): m.append(f'AFWIJKEND: site/{rel} (inhoud verschilt van de bouwuitvoer)')
  shutil.rmtree(out,ignore_errors=True)
  if m:
    print('Stoffenlab-controle MISLUKT:'); [print('  '+x) for x in m]
    print(f'{len(m)} afwijking(en). Bouw opnieuw met "python3 build.py" in een tijdelijke bronkopie en neem out/site/ over, of herstel de bron.')
    sys.exit(1)
  print(f'Stoffenlab-controle geslaagd: {len(APPS)} gegenereerde bestanden zijn bytegelijk aan site/.')
