import pathlib, re, json, sys, tempfile, shutil
import sys as _sys_over; from pathlib import Path as _P_over  # blok 'Over dit onderdeel' (tools/over_onderdeel.py)
_sys_over.path[:0] = [str(p / 'tools') for p in [_P_over(__file__).resolve().parents[2], *[_P_over.cwd(), *_P_over.cwd().parents]] if (p / 'tools/over_onderdeel.py').is_file()][:1]
from over_onderdeel import voeg_toe as over_onderdeel
root=pathlib.Path(__file__).parent; d=root/'src'
OL=(root/'oefenlab.css').read_text()
base=(root/'ref/massa.css').read_text()
base=re.sub(r'@media \(prefers-color-scheme: dark\)\{:root:not\(\[data-theme="light"\]\)\{.*?\}\}\n','',base,flags=re.S)
base=re.sub(r':root\[data-theme="dark"\]\{.*?\}\n','',base,flags=re.S)
css=OL.replace('@import url("lettertypen.css");','')+'\n'+base+'\n'+(d/'extra.css').read_text()+'\n'+(d/'audit.css').read_text()+'\n'+(d/'theme.css').read_text()
css=css.replace('#1f8a4c','#17703f')
# Labs met een knop naar Zo leer je dit. Voeg een lab toe als het ook in site/leren/labs.js staat.
LEREN={'stoffenlab','deeltjeslab','scheidingslab','meetlab','gaslab','materialenlab'}
# Labs die de afbeeldingenbibliotheek (site/afbeeldingen/) gebruiken.
AFB_CSS={'stoffenlab','scheidingslab','deeltjeslab'}
AFB_JS={'stoffenlab','scheidingslab'}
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
LEREN_STYLE='<style>/* knop naar Zo leer je dit */.tabs-leren{display:flex;flex-wrap:wrap;align-items:center;gap:6px;min-width:0}header.top{column-gap:12px}.leren-link{display:inline-flex;align-items:center;min-height:44px;padding:0 16px;border:2px solid var(--line,#c9d4e5);border-radius:999px;background:var(--card,#fff);color:var(--ink,#16233b);font-weight:700;text-decoration:none;white-space:nowrap}.leren-link:hover{border-color:currentColor}</style>\n'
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
# Ingeklapt blok 'Voor de docent' (LABSTIJL) onder het lab. Deze labs starten direct in Vrij proberen
# (start:'verken' in src/apps.js) en krijgen daarom geen klik-na-laden (LANDEN).
DOCENT={'gaslab':'<details class="card docent uitklap"><summary>Voor de docent: aansluiting, model en afspraken</summary><div class="theory">\n<p><b>Aansluiting.</b> Vmbo: er is geen aparte eindterm voor gasdruk. Het onderdeel sluit aan bij druk en het deeltjesmodel van NaSk1 (vast, vloeibaar, gas). Havo/vwo: de algemene gaswet p · V = n · R · T, bij <i>Eigenschappen van stoffen en materialen</i>.</p>\n<p><b>Leerpad.</b> Vmbo: één onderdeel (voorspellen en verklaren). Havo/vwo: gaswetten en rekenen met p · V = n · R · T. Een ronde is 6 opgaven; 5 foutloos is gehaald. De hulp past zich aan. Onder <i>Eigen mix</i> kiest u zelf de onderdelen en de hulp.</p>\n<p><b>Rekenen.</b> R = 8,31 J/(mol · K). T in kelvin = t + 273; 273,15 wordt ook goed gerekend. Getallen worden goed gerekend binnen ongeveer 2 %.</p>\n<p><b>Model in Vrij proberen.</b> Een ideaal gas in een cilinder met een zuiger. De zuiger helemaal omhoog is 2,0 L; 30 deeltjes in beeld staan voor 0,083 mol. Op vmbo-niveau toont het lab de druk als factor ten opzichte van de beginstand (1,6 L, 20 °C, 30 deeltjes). De wijzer van de drukmeter heeft geen schaal. Het gas condenseert niet, ook niet bij lage temperatuur. De snelheid van de deeltjes in beeld is een schets, geen meting.</p>\n</div></details>\n',
 'materialenlab':'<details class="card docent uitklap"><summary>Voor de docent: aansluiting, model en afspraken</summary><div class="theory">\n<p><b>Aansluiting.</b> Vmbo: cohesie, adhesie en capillaire werking zijn onderbouwstof; ze staan niet als aparte eindterm in NaSk1. Havo/vwo: relatieve rek, mechanische spanning en elasticiteitsmodulus, bij <i>Eigenschappen van stoffen en materialen</i>.</p>\n<p><b>Leerpad.</b> Vmbo: één onderdeel (cohesie, adhesie, capillair). Havo/vwo: rek, spanning en elasticiteitsmodulus. Een ronde is 6 opgaven; 5 foutloos is gehaald. De hulp past zich aan. Onder <i>Eigen mix</i> kiest u zelf de onderdelen en de hulp.</p>\n<p><b>Waarden.</b> E-moduli (Pa): lood 1,6·10¹⁰, aluminium 7,0·10¹⁰, koper 1,2·10¹¹, ijzer 2,1·10¹¹, wolfraam 4,1·10¹¹. Afgeronde waarden; in Binas kunnen ze iets afwijken. Treksterkte (Pa): koper 2,1·10⁸, aluminium 9,0·10⁷ (zacht aluminium), messing 4,9·10⁸, staal 5,0·10⁸. In de E-modulusvragen blijft de spanning onder de helft van de treksterkte. Voor lood, ijzer en wolfraam gebruikt het lab daarvoor voorzichtige richtwaarden (1,5·10⁷, 2,1·10⁸ en 1,0·10⁹ Pa). Zo blijft de draad heel en in het elastische gebied, waar E = σ / ε geldt.</p>\n<p><b>Model in Vrij proberen.</b> De draad is 2,0 m lang. De uitrekking is sterk vergroot getekend. Boven de treksterkte breekt de draad; vloeien en insnoeren zitten niet in het model. Het capillaire buisje volgt de wet van Jurin voor water in glas: h ≈ 3 cm bij een diameter van 1 mm. Kwik zakt en krijgt een bolle rand.</p>\n<p><b>Rekenen.</b> g = 9,81 N/kg. Getallen worden goed gerekend binnen ongeveer 2 % (E binnen 3 %).</p>\n</div></details>\n'}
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
    h=h.replace('    <nav class="tabs" role="tablist">','    <div class="tabs-leren">\n    <nav class="tabs" role="tablist">',1)
    h=h.replace('    </nav>\n  </header>',f'    </nav>\n    <a class="leren-link" href="../leren/index.html?lab={aid}">Zo leer je dit</a>\n    </div>\n  </header>')
    h=h.replace('</head>',LEREN_STYLE+'</head>',1)
  if aid=='scheidingslab':
    link='<a class="leren-link" href="../toetslab/toetslab.html?toets=scheidingslab">Oefentoets Scheidingsmethoden</a>'
    h=h.replace('  </header>',f'    {link}\n  </header>',1)
  # Stoffen onderbouw hergebruikt de proefopstellingen; de tweestapsproef
  # en vergroting blijven functies van het Scheidingslab.
  app_js=js + ('\n'+(d/'scheidingsglas.js').read_text() if aid in {'scheidingslab','stoffenlab'} else '')
  if aid=='scheidingslab': app_js+='\n'+(d/'scheidingsproef.js').read_text()
  if aid=='scheidingslab':
    h=h.replace('</head>', '<style>\n'+(d/'scheidingsglas.css').read_text()+'</style>\n</head>',1)
  h=h.replace('/*JS*/',f'window.APP_ID="{aid}";\nwindow.THREE_URL="@@THREE@@";\n'+(MEDIA if aid=='stoffenlab' else STUB)+app_js)
  # losse versie (voorbeeld/artifact): oefenlab-stijl ingebouwd
  solo=h.replace('/*CSS*/',css).replace('@@THREE@@','https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.min.js')
  (out/'los').mkdir(parents=True,exist_ok=True); (out/'los'/f'{aid}.html').write_text(solo)
  # siteversie
  site_css=base+'\n'+(d/'extra.css').read_text()+'\n'+(d/'audit.css').read_text()+'\n'+(d/'theme.css').read_text()
  # Alleen de oude algemene bodymaat vervalt; illustraties behouden hun eigen maten.
  site_css=re.sub(r'(body\{[^}]*?)font-size:16px;', r'\1', site_css, count=1)
  site=h.replace('/*CSS*/',site_css).replace('@@THREE@@','../gedeeld/three/three.module.min.js')
  site=re.sub(r'<link rel="preconnect"[^>]*>\n','',site)
  site=re.sub(r'<link rel="stylesheet" href="https://fonts.googleapis.com/css2[^"]*">','<link rel="stylesheet" href="../gedeeld/oefenlab.css">',site)
  nav={'prev':{'href':f'../index.html#{vak}','t':'Alle onderdelen'}}
  if nxt: nav['next']={'href':f'{nxt[0]}.html','t':nxt[1]}
  site=site.replace('<script>\n','<script>\nwindow.SITE_NAV='+json.dumps(nav,ensure_ascii=False)+';\n',1)
  if aid!='meetlab': site=site.replace('</body>','<script type="module" src="../gedeeld/ruimte-apps.js" data-ruimte-app="stoffen"></script>\n</body>')
  LANDEN = '<script>/* Begin op Vrij proberen (afspraak JT, 31-10-2026), tenzij de link zelf een tabblad of onderdeel kiest. Niet bij geautomatiseerde tests (navigator.webdriver): die gaan uit van de oude beginstand. */(function(){var zelf=false,n=0;function stop(){zelf=true}addEventListener("pointerdown",stop,true);addEventListener("keydown",stop,true);function k(){if(zelf||navigator.webdriver)return;try{var u=new URLSearchParams(location.search);if(u.has("tab")||u.has("onderdeel")||u.has("modus")||location.hash.length>1)return;var b=[].slice.call(document.querySelectorAll("[role=tab],nav button,.tabs button")).filter(function(x){return x.textContent.trim()==="Vrij proberen"})[0];if(b&&b.getAttribute("aria-selected")!=="true"&&b.getAttribute("aria-pressed")!=="true")b.click();if(++n<15)setTimeout(k,150)}catch(e){}}if(document.readyState==="complete")k();else addEventListener("load",k)})();</script>'
  AFB_EXTRA=('<script type="module" src="../afbeeldingen/koppelingen.js"></script>\n' if aid in AFB_JS else '')+(ATOOMVOORBEELDEN if aid=='deeltjeslab' else '')
  if aid in DOCENT: site=site.replace('  </div>\n</div>\n<script>','  </div>\n'+DOCENT[aid]+'</div>\n<script>',1)
  site=site.replace('</body>','<script src="../gedeeld/uitleg-animatie.js"></script>\n'+AFB_EXTRA+('' if aid in DOCENT else LANDEN)+'\n<script src="../terug.js" defer></script>\n</body>')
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
