/* Vragenbank: Stoffen (onderbouw, scheikunde/NaSk)
   Eigen vragen, gemaakt naar de leerdoelen van het hoofdstuk over stoffen in NaSk leerjaar 1-2 (vmbo kader/TL):
   stoffen herkennen, veilig werken, zuivere stoffen en mengsels, oplossen en filteren, massa en volume,
   eerlijk vergelijken, dichtheid en uitzetten. Velden: zie banken/LEESMIJ.txt. Geen hoofdstuknummers in de teksten. */
(function(){
const LAB=(o,t='Oefen dit in het Stoffenlab (onderbouw)')=>[`../scheikunde/stoffenlab.html?niveau=onder&onderdeel=${o}&tab=uitleg`,t];

const ZANDZOUT='<p><b>Zout uit zand</b></p><p>Sem heeft een bakje met zand en zout door elkaar. Hij wil het zout terug. Hij doet er water bij en roert. Daarna giet hij alles door een filter. Wat door het filter gaat, verwarmt hij in een schaaltje tot al het water weg is.</p>';
const BLOKJES='<p><b>Drie blokjes</b></p><table class="tabel"><tr><th>blokje</th><th>volume</th><th>massa</th></tr><tr><td>A</td><td>10 cm³</td><td>27,0 g</td></tr><tr><td>B</td><td>10 cm³</td><td>89,6 g</td></tr><tr><td>C</td><td>20 cm³</td><td>54,0 g</td></tr></table>';
const DICHTTABEL='<p><b>Dichtheden</b></p><table class="tabel"><tr><th>stof</th><th>dichtheid (g/cm³)</th></tr><tr><td>kurk</td><td>0,24</td></tr><tr><td>eikenhout</td><td>0,78</td></tr><tr><td>water</td><td>1,00</td></tr><tr><td>aluminium</td><td>2,70</td></tr><tr><td>ijzer</td><td>7,87</td></tr><tr><td>koper</td><td>8,96</td></tr><tr><td>lood</td><td>11,35</td></tr></table>';

TOETSLAB.add({
 foutsoorten:{
  tarra:{t:'Je vergeet dat het bakje of glas meeweegt',tip:'Weeg eerst het lege bakje, of druk op tarra. Massa van de inhoud = massa vol − massa leeg.'},
  eerlijk:{t:'Je vergelijkt stoffen zonder te letten op het volume',tip:'Een groot blok is zwaarder dan een klein blok, ook van een lichte stof. Vergelijk de massa van 1 cm³: massa : volume.'},
 },
 id:'stoffen-onderbouw', vak:'scheikunde', titel:'Stoffen (onderbouw)', jaren:[1,2], niveaus:['vmbo-bk','vmbo-kgt'],
 omschrijving:'Stoffen herkennen, veilig werken, zuivere stoffen en mengsels, oplossen en filteren, massa en volume meten, eerlijk vergelijken, dichtheid en uitzetten.',
 leerdoelen:[
  {id:'herk',t:'Je kunt een stof herkennen aan meerdere stofeigenschappen, zoals kleur, geur, brandbaarheid en oplosbaarheid.',lab:LAB('oeig')},
  {id:'veilig',t:'Je kunt veilig onderzoek doen en gevarensymbolen herkennen.',lab:LAB('ovw')},
  {id:'zuiver',t:'Je kunt uitleggen wat een zuivere stof is en wat een mengsel is.',lab:LAB('ozm')},
  {id:'helder',t:'Je kunt een oplossing (helder) en een suspensie (troebel) herkennen.',lab:LAB('omg')},
  {id:'oplos',t:'Je kunt een stof uit een mengsel halen door eerst op te lossen en dan te filtreren. PLUS: je weet dat ook alcohol een oplosmiddel is.',lab:LAB('oopl')},
  {id:'massa',t:'Je kunt de massa van de inhoud van een bekerglas bepalen, ook met de tarra-knop.',lab:LAB('omas')},
  {id:'volume',rekenminimum:true,t:'Je kunt een volume bepalen: aflezen op ooghoogte, uitrekenen met l × b × h en met de onderdompelmethode.',lab:LAB('oev')},
  {id:'eerlijk',t:'Je kunt stoffen eerlijk vergelijken met de massa van 1 cm³, en weet dat dichtheid een stofeigenschap is.',lab:LAB('over')},
  {id:'dicht',rekenminimum:true,t:'Je kunt de dichtheid uitrekenen en voorspellen of een voorwerp drijft, zweeft of zinkt.',lab:LAB('orho')},
  {id:'uitzet',t:'PLUS: je kunt uitleggen wat er met massa, volume en dichtheid gebeurt als een stof warmer wordt.',lab:LAB('ouit')},
 ],
 vragen:[
 /* ---------- stoffen herkennen ---------- */
 {id:'h1',rtti:'R',ld:'herk',type:'jo',q:'Zijn dit stofeigenschappen?',rij:[['kleur',true],['vorm',false],['geur',true],['massa',false],['brandbaarheid',true]],p:2,uitleg:'Vorm en massa kun je veranderen zonder dat het een andere stof wordt. Kleur, geur en brandbaarheid horen bij de stof.'},
 {id:'h2',rtti:'T1',ld:'herk',type:'mc',q:'Een witte stof lost op in water en brandt als je hem verwarmt. Welke stof kan het zijn?',opts:['suiker','keukenzout','zand','krijt'],a:0,ftag:{1:'begrip'},hint:'Zout en suiker zijn allebei wit en lossen op. Welke brandt?',uitleg:'Suiker en zout lijken op elkaar, maar suiker brandt en zout niet. Daarom heb je meer dan één eigenschap nodig.'},
 {id:'h3',rtti:'R',ld:'herk',type:'mc',q:'Hoe ruik je veilig aan een stof?',opts:['Je wappert de lucht met je hand naar je neus.','Je houdt je neus vlak boven de stof.','Je neemt een klein slokje.','Je ruikt met je ogen dicht.'],a:0,uitleg:'Wapper de lucht naar je toe. Zo krijg je maar een klein beetje binnen.'},
 {id:'h4',rtti:'I',ld:'herk',type:'open',q:'Leg uit waarom je een stof meestal niet aan één stofeigenschap kunt herkennen.',model:'Veel stoffen hebben dezelfde eigenschap, bijvoorbeeld wit of kleurloos. Pas met meer eigenschappen samen weet je welke stof het is.',punten:[['veel stoffen delen een eigenschap (bijvoorbeeld wit)',1],['je hebt meer eigenschappen samen nodig',1]],p:2},
 /* ---------- veilig ---------- */
 {id:'v1',rtti:'R',ld:'veilig',type:'mc',q:'Wat betekent dit gevarensymbool?',fig:'ghs:ontvlambaar',opts:['ontvlambaar','giftig','bijtend','ontplofbaar'],a:0,uitleg:'Een vlammetje: de stof vat makkelijk vlam.'},
 {id:'v2',rtti:'R',ld:'veilig',type:'mc',q:'Wat betekent dit gevarensymbool?',fig:'ghs:corrosief',opts:['bijtend','ontvlambaar','gevaarlijk voor het milieu','giftig'],a:0,uitleg:'Een stof die op een hand en een plaatje druppelt en gaten maakt: bijtend (corrosief).'},
 {id:'v3',rtti:'T1',ld:'veilig',type:'jo',q:'Gaat dit goed in het lokaal?',rij:[['Je draagt een veiligheidsbril.',true],['Je proeft een stof om hem te herkennen.',false],['Lange haren doe je in een staart.',true],['Je eet een koekje tijdens de proef.',false]],p:2,uitleg:'Nooit proeven of eten in het lokaal. Bril op en haren vast.'},
 /* ---------- zuiver en mengsel ---------- */
 {id:'z1',rtti:'R',ld:'zuiver',type:'mc',q:'Wat is een mengsel?',opts:['Meer stoffen door elkaar.','Eén stof.','Een stof die je niet kunt zien.','Een stof die oplost.'],a:0,uitleg:'Een mengsel bestaat uit twee of meer stoffen. Een zuivere stof bestaat uit één stof.'},
 {id:'z2',rtti:'T1',ld:'zuiver',type:'jo',q:'Is dit een mengsel?',rij:[['kraanwater',true],['gedestilleerd water',false],['lucht',true],['koper',false],['limonade',true]],p:2,uitleg:'Kraanwater, lucht en limonade bevatten meer stoffen. Gedestilleerd water en koper zijn zuivere stoffen.'},
 {id:'z3',rtti:'R',ld:'zuiver',type:'mc',q:'Hoe heet een stof die uit maar één soort stof bestaat?',opts:['zuivere stof','mengsel','oplossing','suspensie'],a:0,uitleg:'Een zuivere stof is één stof.'},
 /* ---------- helder of troebel ---------- */
 {id:'m1',rtti:'R',ld:'helder',type:'koppel',q:'Koppel het mengsel aan de soort.',paren:[['suikerwater','oplossing'],['zand in water, geroerd','suspensie'],['zout water','oplossing']],extra:['emulsie'],p:2,uitleg:'Een oplossing is helder. Een suspensie is troebel: je ziet de korrels zweven.'},
 {id:'m2',rtti:'T1',ld:'helder',type:'mc',q:'Je roert krijtpoeder door water. Het water wordt troebel. Na een tijdje zakt het krijt naar de bodem. Wat voor mengsel was het?',opts:['een suspensie','een oplossing','een zuivere stof','een emulsie'],a:0,ftag:{1:'begrip'},uitleg:'Troebel, en de korrels zakken uit: een suspensie.'},
 {id:'m3',rtti:'R',ld:'helder',type:'mc',q:'Hoe herken je een oplossing?',opts:['Het is helder: je kunt erdoorheen kijken.','Het is altijd kleurloos.','Er ligt iets op de bodem.','Het is troebel.'],a:0,uitleg:'Een oplossing is helder. Hij kan wel een kleur hebben, zoals thee.'},
 /* ---------- oplossen en filteren ---------- */
 {id:'o1',groep:'zz',ctx:ZANDZOUT,rtti:'T2',ld:'oplos',type:'volgorde',q:'Zet de stappen van Sem in de goede volgorde.',items:['water erbij doen en roeren','filtreren','indampen'],p:2,uitleg:'Eerst het zout oplossen, dan het zand eruit filtreren, dan het water laten verdampen.'},
 {id:'o2',groep:'zz',ctx:ZANDZOUT,rtti:'T2',ld:'oplos',type:'mc',q:'Wat blijft er in het filter achter?',opts:['zand','zout','zout water','niets'],a:0,ftag:{1:'begrip'},uitleg:'Zand lost niet op en gaat niet door het filter: dat is het residu.'},
 {id:'o3',groep:'zz',ctx:ZANDZOUT,rtti:'R',ld:'oplos',type:'woord',q:'Hoe heet de vloeistof die door het filter gaat?',a:['filtraat'],uitleg:'Wat door het filter gaat, heet het filtraat. Wat achterblijft, heet het residu.'},
 {id:'o4',rtti:'T1',ld:'oplos',type:'mc',q:'PLUS. Een vlek van balpeninkt gaat er met water niet uit. Waarmee wel?',opts:['met alcohol (spiritus)','met meer water','met zout water','met een filter'],a:0,uitleg:'Balpeninkt lost niet goed op in water, maar wel in alcohol. Ook alcohol is een oplosmiddel.'},
 {id:'o5',rtti:'R',ld:'oplos',type:'woord',q:'Hoe heet een vloeistof waarin een andere stof oplost?',a:['oplosmiddel'],uitleg:'Water en alcohol zijn allebei oplosmiddelen.'},
 /* ---------- massa ---------- */
 {id:'ma1',rtti:'T1',ld:'massa',type:'getal',q:'Een leeg bekerglas weegt 85,0 g. Met water erin weegt het 162,5 g. Hoeveel gram water zit erin?',a:77.5,tol:.05,eenheid:'g',fouten:[[162.5,'Dat is glas en water samen. Trek het lege glas eraf.'],[247.5,'Je hebt opgeteld. Trek af: vol − leeg.']],ftag:'tarra',uitleg:'162,5 − 85,0 = 77,5 g water.'},
 {id:'ma2',rtti:'R',ld:'massa',type:'mc',q:'Waarvoor is de tarra-knop van een weegschaal?',opts:['Om de weegschaal op nul te zetten met het bakje erop.','Om het volume te meten.','Om van gram naar kilogram te gaan.','Om de weegschaal uit te zetten.'],a:0,uitleg:'Na tarra meet je alleen wat je er daarna bij doet.'},
 {id:'ma3',rtti:'T2',ld:'massa',type:'getal',q:'Lisa zet een bakje van 14,2 g op de weegschaal, maar vergeet de tarra-knop. Ze doet er meel in. De weegschaal wijst 63,7 g aan. Hoeveel gram meel heeft ze?',a:49.5,tol:.05,eenheid:'g',fouten:[[63.7,'Het bakje weegt nog mee.']],ftag:'tarra',uitleg:'63,7 − 14,2 = 49,5 g meel.'},
 /* ---------- volume ---------- */
 {id:'vo1',rtti:'R',ld:'volume',type:'mc',q:'Hoe lees je een maatcilinder af?',opts:['Met je ogen op dezelfde hoogte als de vloeistof.','Van bovenaf.','Van onderaf.','Het maakt niet uit.'],a:0,uitleg:'Kijk recht van opzij, op ooghoogte. Anders lees je te hoog of te laag af.'},
 {id:'vo2',rtti:'T1',ld:'volume',type:'bereken',p:3,q:'Een doosje is 5 cm lang, 4 cm breed en 3 cm hoog. Bereken het volume.',formule:[['V','=','l','×','b','×','h']],extra:['+',':'],vars:{l:5,b:4,h:3},doel:'V',a:60,tol:.01,eenheid:'cm³',eenheden:['cm³','cm','cm²'],afl:[12],fouten:[[12,'Je hebt opgeteld in plaats van vermenigvuldigd.','formule']],uitleg:'V = 5 × 4 × 3 = 60 cm³.'},
 {id:'vo3',rtti:'T1',ld:'volume',type:'getal',q:'In een maatcilinder staat 40 mL water. Je legt er een steentje in. Nu staat het water op 52 mL. Wat is het volume van het steentje?',a:12,tol:.01,eenheid:'cm³',fouten:[[52,'Dat is water en steen samen. Trek de beginstand eraf.'],[92,'Je hebt opgeteld.']],uitleg:'52 − 40 = 12 mL = 12 cm³. Dit heet de onderdompelmethode.'},
 {id:'vo4',rtti:'R',ld:'volume',type:'mc',q:'PLUS. Hoeveel cm³ is 1 liter?',opts:['1000 cm³','100 cm³','10 cm³','1 cm³'],a:0,uitleg:'1 L = 1000 mL = 1000 cm³.'},
 /* ---------- eerlijk vergelijken ---------- */
 {id:'e1',groep:'bl',ctx:BLOKJES,rtti:'T1',ld:'eerlijk',type:'mc',q:'Blok A en blok B zijn even groot. Welk blok is van de stof met de grootste dichtheid?',opts:['B','A','ze zijn gelijk'],a:0,uitleg:'Even groot, maar B is zwaarder: B heeft de grootste dichtheid.'},
 {id:'e2',groep:'bl',ctx:BLOKJES,rtti:'T2',ld:'eerlijk',type:'mc',q:'Blok C is zwaarder dan blok A. Is blok C van een stof met een grotere dichtheid?',opts:['Nee: 1 cm³ van A en 1 cm³ van C wegen allebei 2,7 g.','Ja: C is zwaarder.','Ja: C is groter.','Dat kun je niet weten.'],a:0,ftag:{1:'eerlijk',2:'eerlijk'},uitleg:'27,0 : 10 = 2,7 g en 54,0 : 20 = 2,7 g. Dezelfde dichtheid: waarschijnlijk dezelfde stof (aluminium).'},
 {id:'e3',rtti:'R',ld:'eerlijk',type:'mc',q:'Je wilt eerlijk vergelijken welke stof zwaarder is. Wat moet dan gelijk zijn?',opts:['het volume','de massa','de kleur','de vorm'],a:0,ftag:'eerlijk',uitleg:'Vergelijk even grote stukjes, bijvoorbeeld van 1 cm³.'},
 {id:'e4',rtti:'I',ld:'eerlijk',type:'open',q:'Een grote balk hout is zwaarder dan een ijzeren spijker. Toch zeggen we: ijzer is zwaarder dan hout. Leg uit.',model:'Je moet even grote stukjes vergelijken. 1 cm³ ijzer is veel zwaarder dan 1 cm³ hout: ijzer heeft een grotere dichtheid.',punten:[['even grote stukjes (gelijk volume) vergelijken',1],['1 cm³ ijzer is zwaarder / ijzer heeft een grotere dichtheid',1]],p:2},
 /* ---------- dichtheid ---------- */
 {id:'d1',rtti:'T1',ld:'dicht',type:'bereken',p:3,q:'Een blokje heeft een massa van 54 g en een volume van 20 cm³. Bereken de dichtheid.',formule:[['ρ','=','m',':','V']],extra:['×','+'],vars:{m:54,V:20},doel:'ρ',a:2.7,tol:.01,eenheid:'g/cm³',eenheden:['g/cm³','g','cm³'],afl:[74],fouten:[[0.37,'Je hebt V : m gedaan.','invullen']],uitleg:'ρ = 54 : 20 = 2,7 g/cm³.'},
 {id:'d2',ctx:DICHTTABEL,rtti:'T1',ld:'dicht',type:'mc',q:'Een blokje heeft een dichtheid van 7,87 g/cm³. Van welke stof is het?',opts:['ijzer','koper','aluminium','lood'],a:0,uitleg:'Zoek 7,87 g/cm³ op in de tabel: ijzer.'},
 {id:'d3',ctx:DICHTTABEL,rtti:'T2',ld:'dicht',type:'jo',q:'Drijft het op water?',rij:[['kurk',true],['eikenhout',true],['aluminium',false],['lood',false]],p:2,uitleg:'Kleinere dichtheid dan water (1,00 g/cm³): drijven. Groter: zinken.'},
 {id:'d4',rtti:'R',ld:'dicht',type:'mc',q:'Een voorwerp heeft precies dezelfde dichtheid als water. Wat doet het in water?',opts:['zweven','drijven','zinken'],a:0,uitleg:'Gelijke dichtheid: het voorwerp blijft zweven.'},
 /* ---------- uitzetten (PLUS) ---------- */
 {id:'u1',rtti:'R',ld:'uitzet',type:'koppel',q:'PLUS. Je verwarmt een ijzeren kogel. Wat gebeurt er?',paren:[['massa','blijft gelijk'],['volume','wordt groter'],['dichtheid','wordt kleiner']],p:2,uitleg:'Er komt niets bij, maar de kogel zet uit. Dezelfde massa in een groter volume: kleinere dichtheid.'},
 {id:'u2',rtti:'T2',ld:'uitzet',type:'mc',q:'PLUS. Waarom zitten er naden in een lange brug?',opts:['Het metaal kan dan uitzetten als het warm is.','Regenwater kan dan weg.','De brug wordt dan lichter.','Zo kan de brug open.'],a:0,uitleg:'Als het warm is, zet het metaal uit. De naden geven daar ruimte voor.'},
 {id:'u3',rtti:'I',ld:'uitzet',type:'mc',q:'PLUS. Warm water blijft bovenop koud water liggen. Waarom?',opts:['Warm water heeft een kleinere dichtheid.','Warm water heeft een grotere massa.','Koud water lost op in warm water.','Warm water is lichter van kleur.'],a:0,uitleg:'Warm water is uitgezet: kleinere dichtheid. Het drijft op het koude water.'},
 ]
});
})();
