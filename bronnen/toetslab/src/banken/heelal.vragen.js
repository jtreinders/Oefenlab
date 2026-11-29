/* Vragenbank: Het heelal (natuurkunde/NaSk, onderbouw)
   Eigen vragen, gemaakt naar de leerdoelen van het hoofdstuk over het heelal in NaSk leerjaar 1-2:
   zon, aarde en maan; sterrenhemel en zonnestelsel; planeten en de AE; sterren, sterrenbeelden en de Melkweg;
   plusstof over verduisteringen, kometen, satellieten en exoplaneten. Hoort bij het Heelallab.
   Velden: zie banken/LEESMIJ.txt. Geen hoofdstuknummers in de teksten. */
(function(){
const LAB=(o,n,t='Bekijk dit bij Zon, maan en sterren')=>[`../natuurkunde/heelallab/index.html?onderwerp=${o}&stap=${n}&tab=uitleg`,t];

TOETSLAB.add({
 foutsoorten:{
  verduister:{t:'Je haalt zons- en maansverduistering door elkaar',tip:'Kijk wat er in het midden staat. Maan in het midden (zon – maan – aarde): zonsverduistering, bij nieuwe maan. Aarde in het midden (zon – aarde – maan): maansverduistering, bij volle maan.'},
  ae:{t:'Je rekent verkeerd om tussen km en AE',tip:'1 AE = 150 miljoen km. Van km naar AE: delen door 150 miljoen. Van AE naar km: keer 150 miljoen.'},
  meteoor:{t:'Je haalt meteoroïde, meteoor en meteoriet door elkaar',tip:'In de ruimte: meteoroïde. Gloeiend in de dampkring: meteoor. Op de grond: meteoriet.'},
 },
 id:'heelal', vak:'natuurkunde', titel:'Het heelal', jaren:[1,2], niveaus:['vmbo-bk','vmbo-kgt','havo'],
 omschrijving:'Zon, aarde en maan, seizoenen en schijngestalten, de sterrenhemel, het zonnestelsel en de AE, sterren, sterrenbeelden en de Melkweg.',
 leerdoelen:[
  {id:'zon',t:'Je kunt kenmerken van de zon noemen en uitleggen dat de zon een ster is.',lab:LAB('z',1)},
  {id:'dagnacht',t:'Je kunt uitleggen hoe dag en nacht ontstaan en wat aswenteling, baan en omlooptijd zijn.',lab:LAB('z',2)},
  {id:'seizoen',t:'Je kunt uitleggen hoe de seizoenen ontstaan door de scheve aardas.',lab:LAB('z',4)},
  {id:'fasen',t:'Je kunt de schijngestalten van de maan noemen en uitleggen hoe ze ontstaan.',lab:LAB('z',5)},
  {id:'verduister',t:'PLUS: je kunt uitleggen hoe zons- en maansverduisteringen ontstaan.',lab:LAB('z',6)},
  {id:'hemel',t:'Je kunt beschrijven hoe de sterren aan de hemel bewegen en wat de noordelijke hemelpool is.',lab:LAB('s',1)},
  {id:'planeet',t:'Je kunt uitleggen hoe je een planeet herkent tussen de sterren.',lab:LAB('s',3)},
  {id:'stelsel',t:'Je kunt de planeten op volgorde noemen en dwergplaneten, planetoïden en manen beschrijven.',lab:LAB('s',4)},
  {id:'ae',t:'Je kunt rekenen met de astronomische eenheid (AE).',lab:LAB('s',5)},
  {id:'omloop',t:'Je kunt omlooptijd en snelheid van planeten vergelijken.',lab:LAB('s',6)},
  {id:'soorten',t:'Je kunt aardse planeten en reuzenplaneten onderscheiden en uitleggen wat atmosfeer en vacuüm zijn.',lab:LAB('s',7)},
  {id:'onderzoek',t:'Je kunt uitleggen hoe planeten worden onderzocht: telescoop, flyby, orbiter en lander.',lab:LAB('s',10)},
  {id:'ster',t:'Je kunt uitleggen wat een ster is en hoe sterren verschillen in grootte en kleur.',lab:LAB('h',1)},
  {id:'beeld',t:'Je kunt uitleggen wat sterrenbeelden zijn en een sterrenkaart lezen.',lab:LAB('h',4)},
  {id:'melkweg',t:'Je kunt de Melkweg en andere sterrenstelsels beschrijven.',lab:LAB('h',7)},
  {id:'komeet',t:'PLUS: je kunt beschrijven wat kometen, meteoroïden, meteoren en meteorieten zijn.',lab:LAB('p',1)},
  {id:'satelliet',t:'PLUS: je kunt uitleggen waarom satellieten jarenlang om de aarde kunnen draaien en waarom lage satellieten terugvallen.',lab:LAB('p',4)},
  {id:'exo',t:'PLUS: je kunt uitleggen wat exoplaneten zijn en hoe ze worden gevonden.',lab:LAB('p',6)},
 ],
 vragen:[
 /* ---------- zon ---------- */
 {id:'z1',rtti:'R',ld:'zon',type:'mc',q:'Wat voor hemellichaam is de zon?',opts:['een ster','een planeet','een maan','een sterrenstelsel'],a:0,uitleg:'De zon is een ster: een hete bol gas die zelf licht geeft.'},
 {id:'z2',rtti:'R',ld:'zon',type:'mc',q:'Hoeveel keer zo groot is de middellijn van de zon ongeveer, vergeleken met die van de aarde?',opts:['ruim 100 keer','ongeveer 10 keer','ongeveer 2 keer','een miljoen keer'],a:0,uitleg:'De zon is ongeveer 1,4 miljoen km breed, de aarde 12 742 km: ruim 100 keer zo groot.'},
 {id:'z3',rtti:'T1',ld:'zon',type:'jo',q:'Klopt het?',rij:[['Binnenin is de zon veel heter dan aan de buitenkant.',true],['De zon geeft zelf licht.',true],['De zon is de grootste ster die er is.',false],['De zon draait om de aarde.',false]],p:2,uitleg:'Binnenin ongeveer 15 miljoen °C, aan de buitenkant ongeveer 5500 °C. Er zijn veel grotere sterren. De aarde draait om de zon.'},
 /* ---------- dag en nacht ---------- */
 {id:'d1',rtti:'R',ld:'dagnacht',type:'mc',q:'Waardoor wisselen dag en nacht elkaar af?',opts:['De aarde draait om haar as.','De aarde draait om de zon.','De zon draait om de aarde.','De maan schuift voor de zon.'],a:0,uitleg:'Door de aswenteling draait jouw plek in 24 uur van de zon af en weer ernaartoe.'},
 {id:'d2',rtti:'R',ld:'dagnacht',type:'koppel',q:'Koppel het begrip aan de beschrijving.',paren:[['aardas','denkbeeldige lijn van de noordpool naar de zuidpool'],['aswenteling','het draaien van de aarde om haar as'],['baan','de weg van de aarde om de zon'],['omlooptijd','de tijd voor één ronde om de zon']],p:2,uitleg:'Aswenteling: 24 uur. Omlooptijd van de aarde: 1 jaar.'},
 {id:'d3',rtti:'T1',ld:'dagnacht',type:'mc',q:'In Nederland is het 12 uur ’s middags. Hoe laat ongeveer is het dan aan de andere kant van de aarde?',opts:['midden in de nacht','ook 12 uur ’s middags','’s ochtends vroeg','vlak voor zonsondergang'],a:0,uitleg:'De andere kant van de aarde is van de zon af gekeerd: daar is het nacht.'},
 /* ---------- seizoenen ---------- */
 {id:'s1',rtti:'T1',ld:'seizoen',type:'mc',q:'Waarom is het in juli zomer in Nederland?',opts:['Het noordelijk halfrond is dan naar de zon toe gekeerd.','De aarde staat dan het dichtst bij de zon.','De zon is in juli heter.','De aarde draait in juli langzamer.'],a:0,uitleg:'De aardas staat scheef. In juli is het noordelijk halfrond naar de zon gekeerd: lange dagen en de zon staat hoog.'},
 {id:'s2',rtti:'R',ld:'seizoen',type:'koppel',q:'Koppel de datum aan wat er in Nederland gebeurt.',paren:[['21 juni','langste dag, begin van de zomer'],['21 december','kortste dag, begin van de winter'],['21 maart','dag en nacht even lang, begin van de lente']],p:2,uitleg:'Op 21 maart en 23 september zijn dag en nacht overal ongeveer even lang.'},
 {id:'s3',rtti:'T2',ld:'seizoen',type:'mc',q:'Welk seizoen is het in Australië als het in Nederland winter is?',opts:['zomer','winter','herfst','lente'],a:0,uitleg:'Als het noordelijk halfrond van de zon af gekeerd is, is het zuidelijk halfrond ernaartoe gekeerd: daar is het zomer.'},
 {id:'s4',rtti:'T1',ld:'seizoen',type:'mc',q:'Hoe lang is het licht op de noordpool op 21 december?',opts:['0 uur','12 uur','24 uur','6 uur'],a:0,uitleg:'De noordpool is dan van de zon af gekeerd: het blijft de hele dag donker.'},
 /* ---------- schijngestalten ---------- */
 {id:'f1',rtti:'R',ld:'fasen',type:'volgorde',q:'Zet de schijngestalten in de goede volgorde, te beginnen bij nieuwe maan.',items:['nieuwe maan','eerste kwartier','volle maan','laatste kwartier'],uitleg:'Nieuwe maan → eerste kwartier → volle maan → laatste kwartier → weer nieuwe maan.'},
 {id:'f2',rtti:'R',ld:'fasen',type:'mc',q:'Hoeveel dagen duurt het ongeveer van nieuwe maan tot de volgende nieuwe maan?',opts:['ongeveer 29,5 dagen','7 dagen','14 dagen','365 dagen'],a:0,uitleg:'Een maanmaand duurt ongeveer 29,5 dagen.'},
 {id:'f3',rtti:'T2',ld:'fasen',type:'mc',q:'Waarom zie je de maan bij nieuwe maan niet?',opts:['De verlichte kant is van de aarde af gekeerd.','De maan staat dan achter de aarde.','De maan geeft dan geen licht.','De maan is dan te ver weg.'],a:0,uitleg:'De maan staat tussen aarde en zon. De zon verlicht de achterkant; jij kijkt tegen de donkere kant.'},
 {id:'f4',rtti:'T1',ld:'fasen',type:'getal',q:'Op 3 maart is het nieuwe maan. Na hoeveel dagen is het ongeveer volle maan?',a:15,tol:1,eenheid:'dagen',uitleg:'Van nieuwe maan tot volle maan duurt ruim 14 dagen: de helft van 29,5 dagen.'},
 /* ---------- verduisteringen (PLUS) ---------- */
 {id:'v1',rtti:'T1',ld:'verduister',type:'mc',q:'PLUS. Bij welke stand is er een zonsverduistering?',opts:['zon – maan – aarde (de maan in het midden)','zon – aarde – maan (de aarde in het midden)','maan – zon – aarde (de zon in het midden)'],a:0,vast:1,ftag:'verduister',uitleg:'De maan staat tussen zon en aarde. De schaduw van de maan valt op de aarde.'},
 {id:'v2',rtti:'T1',ld:'verduister',type:'mc',q:'PLUS. Bij welke schijngestalte kan er een maansverduistering zijn?',opts:['volle maan','nieuwe maan','eerste kwartier','laatste kwartier'],a:0,ftag:'verduister',uitleg:'Bij een maansverduistering staat de aarde tussen zon en maan: dat is bij volle maan.'},
 {id:'v3',rtti:'T2',ld:'verduister',type:'mc',q:'PLUS. Wat zie je als je in de halfschaduw van de maan staat?',opts:['een gedeeltelijke zonsverduistering','een totale zonsverduistering','een maansverduistering','niets bijzonders'],a:0,uitleg:'In de halfschaduw is maar een deel van de zon bedekt.'},
 {id:'v4',rtti:'I',ld:'verduister',type:'mc',q:'PLUS. Waarom is er niet bij elke nieuwe maan een zonsverduistering?',opts:['De baan van de maan ligt schuin ten opzichte van de baan van de aarde.','De maan is te klein.','De zon is dan te fel.','De maan draait de andere kant op.'],a:0,uitleg:'Meestal gaat de maan net boven of onder de zon langs.'},
 /* ---------- sterrenhemel ---------- */
 {id:'h1',rtti:'R',ld:'hemel',type:'mc',q:'In welke richting gaan de sterren onder?',opts:['in het westen','in het oosten','in het zuiden','in het noorden'],a:0,uitleg:'Sterren komen op in het oosten, staan het hoogst in het zuiden en gaan onder in het westen.'},
 {id:'h2',rtti:'R',ld:'hemel',type:'mc',q:'Om welke ster lijken de sterren in het noorden te draaien?',opts:['de Poolster','Sirius','Vega','Betelgeuze'],a:0,uitleg:'De Poolster staat bijna precies bij de noordelijke hemelpool.'},
 {id:'h3',rtti:'T2',ld:'hemel',type:'mc',q:'Waardoor lijken de sterren langs de hemel te bewegen?',opts:['De aarde draait om haar as.','De sterren draaien om de aarde.','De sterren draaien om de zon.','De maan trekt aan de sterren.'],a:0,uitleg:'Jij draait mee met de aarde, van west naar oost. Daardoor lijken de sterren van oost naar west te gaan.'},
 /* ---------- planeet herkennen ---------- */
 {id:'p1',rtti:'R',ld:'planeet',type:'mc',q:'Hoe zie je door een telescoop het verschil tussen een ster en een planeet?',opts:['Een planeet wordt een schijfje, een ster blijft een puntje.','Een ster wordt een schijfje, een planeet blijft een puntje.','Een planeet knippert.','Er is geen verschil.'],a:0,uitleg:'Sterren staan zo ver weg dat ze puntjes blijven.'},
 {id:'p2',rtti:'T1',ld:'planeet',type:'mc',q:'Je fotografeert elke week hetzelfde stuk hemel. Eén lichtpuntje staat steeds ergens anders. Wat is dat waarschijnlijk?',opts:['een planeet','een ster','een sterrenbeeld','de Poolster'],a:0,uitleg:'Een planeet verschuift tussen de sterren. Vroeger heette een planeet daarom een dwaalster.'},
 {id:'p3',rtti:'R',ld:'planeet',type:'jo',q:'Klopt het?',rij:[['Een planeet geeft zelf licht.',false],['Je ziet een planeet doordat hij zonlicht weerkaatst.',true],['Planeten blijven dicht bij de weg die de zon langs de sterren lijkt te gaan.',true]],p:2,uitleg:'Een planeet weerkaatst zonlicht, net als de maan.'},
 /* ---------- zonnestelsel ---------- */
 {id:'n1',rtti:'R',ld:'stelsel',type:'volgorde',q:'Zet de planeten op volgorde, te beginnen bij de planeet die het dichtst bij de zon staat.',items:['Mercurius','Venus','aarde','Mars','Jupiter','Saturnus','Uranus','Neptunus'],p:2,uitleg:'Mercurius, Venus, aarde, Mars, Jupiter, Saturnus, Uranus, Neptunus.'},
 {id:'n2',rtti:'R',ld:'stelsel',type:'koppel',q:'Koppel het begrip aan de beschrijving.',paren:[['dwergplaneet','rond, draait om de zon, veel kleiner dan een planeet'],['planetoïde','rotsblok met een onregelmatige vorm'],['maan','draait om een planeet']],extra:['geeft zelf licht'],p:2,uitleg:'Pluto is een dwergplaneet. De meeste planetoïden draaien tussen Mars en Jupiter.'},
 {id:'n3',rtti:'R',ld:'stelsel',type:'mc',q:'Waar draaien de meeste planetoïden?',opts:['tussen Mars en Jupiter','tussen de aarde en Mars','voorbij Neptunus','om de maan'],a:0,uitleg:'In de planetoïdengordel, tussen Mars en Jupiter.'},
 {id:'n4',rtti:'R',ld:'stelsel',type:'woord',q:'Hoe heet de bekendste dwergplaneet, die vroeger als negende planeet telde?',a:['Pluto'],uitleg:'Sinds 2006 is Pluto een dwergplaneet.'},
 /* ---------- AE ---------- */
 {id:'a1',rtti:'R',ld:'ae',type:'mc',q:'Hoe groot is 1 astronomische eenheid (AE)?',opts:['150 miljoen km','150 000 km','1 miljard km','de afstand van de aarde tot de maan'],a:0,ftag:'ae',uitleg:'1 AE is de afstand van de aarde tot de zon: 150 miljoen km.'},
 {id:'a2',rtti:'T1',ld:'ae',type:'getal',q:'Saturnus staat gemiddeld 1434 miljoen km van de zon. Hoeveel AE is dat? Rond af op één decimaal.',a:9.6,tol:.05,eenheid:'AE',ftag:'ae',fouten:[[215100,'Je hebt vermenigvuldigd. Van km naar AE moet je delen door 150.']],uitleg:'1434 : 150 = 9,6 AE.'},
 {id:'a3',rtti:'T1',ld:'ae',type:'getal',q:'Jupiter staat 5,2 AE van de zon. Hoeveel miljoen km is dat?',a:780,tol:1,eenheid:'miljoen km',ftag:'ae',uitleg:'5,2 × 150 = 780 miljoen km.'},
 {id:'a4',rtti:'T2',ld:'ae',type:'getal',q:'Mars staat 228 miljoen km van de zon, de aarde 150 miljoen km. Hoeveel keer zo ver van de zon staat Mars? Rond af op één decimaal.',a:1.5,tol:.05,eenheid:'keer',uitleg:'228 : 150 = 1,5. Mars staat 1,5 keer zo ver van de zon.'},
 /* ---------- omlooptijd en snelheid ---------- */
 {id:'o1',rtti:'T1',ld:'omloop',type:'mc',q:'Welke planeet heeft de langste omlooptijd?',opts:['Neptunus','Mercurius','de aarde','Jupiter'],a:0,uitleg:'Hoe verder van de zon, hoe langer de omlooptijd. Neptunus: 164 jaar.'},
 {id:'o2',rtti:'T2',ld:'omloop',type:'mc',q:'Mercurius beweegt met 47 km/s in zijn baan, Jupiter met 13 km/s. Wat kun je daaruit afleiden?',opts:['Planeten dicht bij de zon bewegen sneller.','Grote planeten bewegen sneller.','Alle planeten zijn even snel.','Planeten ver van de zon bewegen sneller.'],a:0,uitleg:'Mercurius staat het dichtst bij de zon en is het snelst.'},
 {id:'o3',rtti:'T1',ld:'omloop',type:'getal',q:'De omlooptijd van Mars is 1,88 jaar. Hoeveel dagen is dat ongeveer? (1 jaar = 365 dagen)',a:686,tol:2,eenheid:'dagen',uitleg:'1,88 × 365 = 686 dagen.'},
 /* ---------- aardse planeten en reuzen ---------- */
 {id:'r1',rtti:'R',ld:'soorten',type:'mm',q:'Welke planeten zijn aardse planeten?',opts:['Mercurius','Venus','Mars','Jupiter','Saturnus','Neptunus'],a:[0,1,2],uitleg:'Mercurius, Venus, aarde en Mars: klein en rotsachtig.'},
 {id:'r2',rtti:'R',ld:'soorten',type:'koppel',q:'Koppel het begrip aan de beschrijving.',paren:[['atmosfeer','mengsel van gassen rond een planeet'],['vacuüm','ruimte waarin helemaal niets is'],['reuzenplaneet','grote planeet die vooral uit gas bestaat']],p:2,uitleg:'Tussen de planeten is bijna overal vacuüm.'},
 {id:'r3',rtti:'T2',ld:'soorten',type:'mc',q:'Waarom kan een ruimtevaartuig niet landen op Saturnus?',opts:['Saturnus heeft geen vast oppervlak.','Saturnus is te heet.','De ringen zitten in de weg.','Saturnus heeft geen atmosfeer.'],a:0,uitleg:'Reuzenplaneten bestaan vooral uit gas: er is geen stevige bodem.'},
 {id:'r4',rtti:'R',ld:'soorten',type:'mc',q:'Welk gas zit het meest in de atmosfeer van Mars en Venus?',opts:['koolstofdioxide','zuurstof','stikstof','waterstof'],a:0,uitleg:'Op Mars en Venus is het vooral koolstofdioxide.'},
 /* ---------- onderzoek ---------- */
 {id:'k1',rtti:'R',ld:'onderzoek',type:'koppel',q:'Koppel het ruimtevaartuig aan wat het doet.',paren:[['flyby','vliegt één keer langs de planeet'],['orbiter','draait lange tijd om de planeet'],['lander','landt op de planeet']],p:2,uitleg:'Een orbiter verzamelt veel informatie; een lander onderzoekt één plek heel nauwkeurig.'},
 {id:'k2',rtti:'T2',ld:'onderzoek',type:'mc',q:'Onderzoekers willen de bodem op één plek van Mars heel precies onderzoeken. Wat sturen ze?',opts:['een lander','een flyby','een orbiter','een telescoop op aarde'],a:0,uitleg:'Een lander staat op de bodem en kan die op die plek nauwkeurig onderzoeken.'},
 /* ---------- sterren ---------- */
 {id:'t1',rtti:'R',ld:'ster',type:'mc',q:'Welke ster staat het dichtst bij de zon?',opts:['Proxima Centauri','Sirius','de Poolster','Betelgeuze'],a:0,uitleg:'Proxima Centauri staat op 4,2 lichtjaar: ongeveer 40 biljoen km.'},
 {id:'t2',rtti:'R',ld:'ster',type:'mc',q:'Wat is een lichtjaar?',opts:['een afstand: hoe ver licht in een jaar komt','een tijd: een jaar op een ster','de afstand van de aarde tot de zon','de tijd die licht nodig heeft om de aarde rond te gaan'],a:0,uitleg:'Een lichtjaar is een afstand, ongeveer 9,5 biljoen km.'},
 {id:'t3',rtti:'T1',ld:'ster',type:'jo',q:'Klopt het?',rij:[['De zon is een gewone ster.',true],['Alle sterren zijn even groot.',false],['Betelgeuze is een rode reuzenster.',true],['Een rode ster is heter dan een blauwwitte ster.',false]],p:2,uitleg:'Sterren verschillen in grootte en kleur. Rood is koeler, blauwwit is heter.'},
 /* ---------- sterrenbeelden en sterrenkaart ---------- */
 {id:'b1',rtti:'R',ld:'beeld',type:'mc',q:'Wat is een sterrenbeeld?',opts:['een groepje sterren dat een vaste figuur vormt','een tekening van één ster','een groep planeten','een sterrenstelsel'],a:0,uitleg:'Sterrenkundigen gebruiken 88 sterrenbeelden, zoals Orion en de Grote Beer.'},
 {id:'b2',rtti:'T1',ld:'beeld',type:'mc',q:'Wat betekent een groter rondje op een sterrenkaart?',opts:['De ster is helderder.','De ster is groter.','De ster staat dichterbij.','De ster is heter.'],a:0,uitleg:'De grootte van het rondje laat de helderheid zien.'},
 {id:'b3',rtti:'T2',ld:'beeld',type:'mc',q:'Staan de sterren van één sterrenbeeld even ver van ons af?',opts:['Nee, ze staan heel verschillend ver weg.','Ja, ze horen bij elkaar.','Ja, ze staan allemaal op 100 lichtjaar.','Nee, maar het verschil is een paar km.'],a:0,uitleg:'Bij Orion lopen de afstanden van 250 tot ongeveer 1300 lichtjaar.'},
 {id:'b4',rtti:'T1',ld:'beeld',type:'mc',q:'Waarom klopt een sterrenkaart een paar uur later niet meer?',opts:['Alle sterren zijn langs de hemel verschoven.','De sterren zijn uitgegaan.','De sterrenbeelden veranderen van vorm.','De kaart geldt alleen in de zomer.'],a:0,uitleg:'Door het draaien van de aarde schuiven de sterren langs de hemel. Een kaart is een momentopname.'},
 /* ---------- Melkweg en sterrenstelsels ---------- */
 {id:'m1',rtti:'R',ld:'melkweg',type:'mc',q:'Wat is de vage band van licht die je op een donkere plek aan de hemel ziet?',opts:['de Melkweg: talloze zwakke sterren','een wolk in de dampkring','het spoor van een vliegtuig','licht van de maan'],a:0,uitleg:'De band bestaat uit ontelbaar veel sterren van ons sterrenstelsel.'},
 {id:'m2',rtti:'R',ld:'melkweg',type:'mc',q:'Welke vorm heeft de Melkweg?',opts:['spiraalvormig','bolvormig','vierkant','een ring'],a:0,uitleg:'De Melkweg is een spiraalvormig sterrenstelsel. De zon staat in een spiraalarm.'},
 {id:'m3',rtti:'T1',ld:'melkweg',type:'jo',q:'Klopt het?',rij:[['De Melkweg heeft honderden miljarden sterren.',true],['De zon staat in het centrum van de Melkweg.',false],['Het Andromedastelsel is een ander sterrenstelsel.',true],['De Melkweg is het enige sterrenstelsel.',false]],p:2,uitleg:'Er zijn honderden miljarden sterrenstelsels; de zon staat ver van het centrum.'},
 /* ---------- PLUS: kometen en meteoren ---------- */
 {id:'c1',rtti:'R',ld:'komeet',type:'koppel',q:'PLUS. Koppel het begrip aan de beschrijving.',paren:[['komeet','brok ijs met stof in een uitgerekte baan'],['meteoroïde','stukje steen dat door de ruimte zweeft'],['meteoor','gloeit op in de dampkring'],['meteoriet','komt op de grond terecht']],p:2,ftag:'meteoor',uitleg:'Een meteoor heet ook vallende ster.'},
 {id:'c2',rtti:'T1',ld:'komeet',type:'mc',q:'PLUS. Welke kant wijst de staart van een komeet op?',opts:['van de zon af','naar de zon toe','altijd naar de aarde','altijd achter de komeet aan'],a:0,uitleg:'Het gas uit de komeet wordt van de zon af geblazen.'},
 {id:'c3',rtti:'T1',ld:'komeet',type:'getal',q:'PLUS. De komeet Halley was in 1986 te zien en komt in 2061 terug. Hoe groot is zijn omlooptijd?',a:75,tol:1,eenheid:'jaar',uitleg:'2061 − 1986 = 75 jaar.'},
 /* ---------- PLUS: satellieten ---------- */
 {id:'l1',rtti:'T1',ld:'satelliet',type:'mc',q:'PLUS. Waarom kan een satelliet jarenlang om de aarde draaien?',opts:['Boven de dampkring is geen lucht die hem afremt.','Hij heeft een motor die steeds aan staat.','De maan trekt hem mee.','Hij is heel licht.'],a:0,uitleg:'Er is niets dat hem afremt. Hij houdt de snelheid die hij bij de lancering kreeg.'},
 {id:'l2',rtti:'T2',ld:'satelliet',type:'volgorde',q:'PLUS. Zet de satellieten op volgorde: eerst de satelliet die het snelst terugvalt.',items:['satelliet op 300 km','satelliet op 400 km','satelliet op 800 km'],uitleg:'Hoe lager, hoe meer lucht: op 300 km een paar maanden, op 400 km ongeveer een jaar, op 800 km een paar honderd jaar.'},
 /* ---------- PLUS: exoplaneten ---------- */
 {id:'e1',rtti:'R',ld:'exo',type:'mc',q:'PLUS. Wat is een exoplaneet?',opts:['een planeet die om een andere ster dan de zon draait','een planeet buiten de dampkring','een dwergplaneet','een planeet zonder maan'],a:0,uitleg:'Exo betekent buiten: buiten ons zonnestelsel.'},
 {id:'e2',rtti:'T2',ld:'exo',type:'mc',q:'PLUS. Een telescoop meet de helderheid van een ster. Elke 4 dagen is de ster een paar uur iets minder helder. Wat is de beste verklaring?',opts:['Een planeet met een omlooptijd van 4 dagen schuift voor de ster langs.','De ster gaat elke 4 dagen even uit.','Er trekt elke 4 dagen een wolk voorbij.','De maan schuift elke 4 dagen voor de ster.'],a:0,uitleg:'Een dipje dat steeds na dezelfde tijd terugkomt, is het bewijs voor een planeet.'},
 ]
});
})();
