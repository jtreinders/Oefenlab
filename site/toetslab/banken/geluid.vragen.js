/* Vragenbank: Geluid (natuurkunde, onderbouw)
   Eigen vragen bij het lab Geluid (natuurkunde/geluidlab.html): trilling, frequentie, amplitude,
   golfvorm en klankkleur, trillingstijd, golflengte (v = 340 m/s in lucht) en het gehoor.
   Velden: zie banken/LEESMIJ.txt. Geen tekst uit een methode. */
(function(){
const LAB=['../natuurkunde/geluidlab.html?tab=uitleg','Oefen dit in het lab Geluid'];

TOETSLAB.add({
 id:'geluid', vak:'natuurkunde', titel:'Geluid', jaren:[2,3], niveaus:['vmbo-bk','vmbo-gt','havo'],
 omschrijving:'Trillingen en geluid: frequentie en toonhoogte, amplitude en geluidssterkte, klankkleur, trillingstijd, golflengte, het gehoor en antigeluid.',
 foutsoorten:{
  heenterug:{t:'Je vergeet dat een echo heen en terug gaat',tip:'Bij een echo legt het geluid de afstand twee keer af. Deel de totale weg door 2.'},
  hoogsterk:{t:'Je haalt toonhoogte en geluidssterkte door elkaar',tip:'Frequentie bepaalt hoe hoog een toon klinkt. Amplitude bepaalt hoe hard hij klinkt.'},
  eenheid:{t:'Je vergeet om te rekenen tussen s en ms',tip:'1 s = 1000 ms. Reken eerst om naar seconden, dan pas de formule gebruiken.'},
  meebewegen:{t:'Je denkt dat de lucht met het geluid meereist',tip:'De luchtdeeltjes trillen heen en weer rond hun plek. Alleen de trilling (de golf) verplaatst zich.'},
 },
 leerdoelen:[
  {id:'trilling',t:'Je kunt uitleggen dat geluid ontstaat door een trilling, en dat geluid een stof (zoals lucht) nodig heeft.',lab:LAB},
  {id:'frequentie',t:'Je kunt uitleggen wat frequentie is (in Hz) en dat een hogere frequentie een hogere toon geeft.',lab:LAB},
  {id:'amplitude',t:'Je kunt uitleggen wat amplitude is en dat een grotere amplitude een harder geluid geeft.',lab:LAB},
  {id:'klankkleur',t:'Je kunt uitleggen dat de golfvorm de klankkleur bepaalt: een sinus is een zuivere toon.',lab:LAB},
  {id:'trillingstijd',t:'Je kunt rekenen met de trillingstijd: T = 1/f en f = 1/T, ook in milliseconden.',lab:LAB},
  {id:'golflengte',t:'Je kunt de golflengte berekenen met λ = v/f, met v = 340 m/s in lucht.',lab:LAB},
  {id:'gehoor',t:'Je weet dat mensen ongeveer 20 Hz tot 20 kHz kunnen horen, en dat dit per persoon verschilt.',lab:LAB},
  {id:'oor',t:'Je kunt de delen van het oor noemen en uitleggen hoe een trilling van het trommelvlies naar de gehoorzenuw gaat.',lab:LAB},
  {id:'snelheid',t:'Je kunt rekenen met de geluidssnelheid (s = v · t), ook bij echo en een echolood, waar het geluid heen en terug gaat.',lab:LAB},
  {id:'oscilloscoop',t:'Je kunt op een oscilloscoop de trillingstijd aflezen en daaruit de frequentie berekenen.',lab:LAB},
  {id:'decibel',t:'Je kunt geluidsniveaus in dB vergelijken: gehoordrempel, pijngrens, en wat er gebeurt bij twee keer zoveel bronnen of twee keer zo ver weg.',lab:LAB},
  {id:'schade',t:'Je kunt uitleggen hoe gehoorschade ontstaat en hoe je je gehoor beschermt tegen geluidshinder.',lab:LAB},
  {id:'antigeluid',t:'Je kunt uitleggen hoe antigeluid werkt en bij welke geluiden het goed helpt.',lab:LAB},
 ],
 vragen:[
 /* ---------- trilling ---------- */
 {id:'ge01',rtti:'R',ld:'trilling',type:'mc',q:'Hoe ontstaat geluid?',opts:['Doordat iets trilt.','Doordat iets warm wordt.','Doordat licht weerkaatst.','Doordat lucht wegstroomt.'],a:0,uitleg:'Een snaar, een stemband of een luidspreker trilt. Die trilling geeft geluid.'},
 {id:'ge02',rtti:'T2',ld:'trilling',type:'mc',q:'Waarom hoor je in de ruimte (vacuüm) geen geluid?',opts:['Er is geen stof die de trilling kan doorgeven.','Het is er te koud.','Er is geen licht.','Geluid gaat daar te snel.'],a:0,uitleg:'Geluid heeft een stof nodig, zoals lucht, water of een vaste stof. In vacuüm is er niets dat kan trillen.'},
 {id:'ge03',rtti:'T1',ld:'trilling',type:'mc',q:'Wat doen de luchtdeeltjes als er geluid door de lucht gaat?',opts:['Ze trillen heen en weer rond hun plek.','Ze vliegen mee met het geluid naar je oor.','Ze staan helemaal stil.','Ze draaien rondjes.'],a:0,ftag:{1:'meebewegen'},uitleg:'De deeltjes trillen rond hun evenwichtsstand. De trilling gaat door, de lucht zelf niet.'},
 {id:'ge04',rtti:'R',ld:'trilling',type:'jo',q:'Juist of onjuist?',rij:[['Geluid kan door water gaan.',true],['Geluid is een golf van verdichtingen en verdunningen in de lucht.',true],['Bij geluid stroomt de lucht van de bron naar je oor.',false]],p:3,ftag:{2:'meebewegen'},uitleg:'Geluid in lucht is een drukgolf. De lucht stroomt niet mee.'},

 /* ---------- frequentie ---------- */
 {id:'ge05',rtti:'R',ld:'frequentie',type:'mc',q:'Wat is de frequentie van een trilling?',opts:['Het aantal trillingen per seconde.','De grootste uitwijking van de trilling.','De tijd van één trilling.','De snelheid van het geluid.'],a:0,uitleg:'Frequentie = aantal trillingen per seconde. De eenheid is hertz (Hz).'},
 {id:'ge06',rtti:'T1',ld:'frequentie',type:'mc',q:'Je zet de toongenerator van 440 Hz op 880 Hz. Wat hoor je?',opts:['Een hogere toon.','Een hardere toon.','Een lagere toon.','Een zachtere toon.'],a:0,ftag:{1:'hoogsterk',3:'hoogsterk'},uitleg:'Een hogere frequentie geeft een hogere toon.'},
 {id:'ge07',rtti:'T1',ld:'frequentie',type:'getal',q:'Een snaar trilt 300 keer in 2 seconden. Bereken de frequentie.',a:150,tol:0.5,eenheid:'Hz',uitleg:'Frequentie = aantal trillingen per seconde: 300 : 2 = 150 Hz.'},
 {id:'ge08',rtti:'T2',ld:'frequentie',type:'mc',q:'Een bromvlieg en een mug vliegen langs. De mug klinkt hoger. Wat weet je dan?',opts:['De vleugels van de mug trillen vaker per seconde.','De mug is groter.','De vleugels van de mug trillen met een grotere uitwijking.','De mug vliegt sneller.'],a:0,ftag:{2:'hoogsterk'},uitleg:'Een hogere toon betekent een hogere frequentie: meer trillingen per seconde.'},

 /* ---------- amplitude ---------- */
 {id:'ge09',rtti:'R',ld:'amplitude',type:'mc',q:'Wat is de amplitude van een trilling?',opts:['De grootste uitwijking.','Het aantal trillingen per seconde.','De tijd van één trilling.','De lengte van de golf.'],a:0,uitleg:'De amplitude is de grootste uitwijking vanuit de evenwichtsstand.'},
 {id:'ge10',rtti:'T1',ld:'amplitude',type:'mc',q:'Je tokkelt een gitaarsnaar harder aan. Wat verandert er?',opts:['De amplitude wordt groter: je hoort een harder geluid.','De frequentie wordt groter: je hoort een hogere toon.','De amplitude wordt kleiner.','Er verandert niets.'],a:0,ftag:{1:'hoogsterk'},uitleg:'Harder aantokkelen geeft een grotere uitwijking. De toonhoogte blijft gelijk.'},
 {id:'ge11',rtti:'T2',ld:'amplitude',type:'mc',q:'Twee golven op het scherm van een oscilloscoop zijn even breed, maar golf B is twee keer zo hoog als golf A. Wat klopt?',opts:['B klinkt harder, even hoog.','B klinkt hoger, even hard.','B klinkt hoger en harder.','A en B klinken hetzelfde.'],a:0,ftag:{1:'hoogsterk',2:'hoogsterk'},uitleg:'Hoogte op het scherm = amplitude (hardheid). Even breed = dezelfde frequentie (toonhoogte).'},
 {id:'ge12',rtti:'R',ld:'amplitude',type:'koppel',q:'Koppel de grootheid aan wat je hoort.',paren:[['frequentie','toonhoogte'],['amplitude','geluidssterkte'],['golfvorm','klankkleur']],p:2,uitleg:'Frequentie: hoog of laag. Amplitude: hard of zacht. Golfvorm: hoe het klinkt (klankkleur).'},

 /* ---------- klankkleur ---------- */
 {id:'ge13',rtti:'R',ld:'klankkleur',type:'mc',q:'Een fluit en een viool spelen dezelfde toon even hard. Toch hoor je het verschil. Waardoor?',opts:['De golfvorm is anders: een andere klankkleur.','De frequentie is anders.','De amplitude is anders.','De geluidssnelheid is anders.'],a:0,uitleg:'Dezelfde toon en even hard: alleen de golfvorm (klankkleur) verschilt.'},
 {id:'ge14',rtti:'T1',ld:'klankkleur',type:'mc',q:'Welke golfvorm geeft een zuivere toon met maar één frequentie?',opts:['sinus','blok','zaagtand','ruis'],a:0,uitleg:'Een sinus bevat één frequentie. Blok- en zaagtandgolven hebben ook hogere boventonen.'},
 {id:'ge15',rtti:'T2',ld:'klankkleur',type:'mc',q:'Waarom klinkt een blokgolf scherper dan een sinus met dezelfde frequentie?',opts:['Er zitten ook hogere frequenties (boventonen) in.','De amplitude is altijd groter.','De frequentie is lager.','Geluid gaat dan sneller.'],a:0,uitleg:'Een blokgolf heeft naast de grondtoon ook hogere boventonen. Die maken het geluid scherper.'},
 {id:'ge16',rtti:'R',ld:'klankkleur',type:'jo',q:'Juist of onjuist?',rij:[['Klankkleur hangt af van de golfvorm.',true],['Twee tonen met dezelfde frequentie klinken altijd precies hetzelfde.',false],['Een stemvork geeft bijna een zuivere sinustoon.',true]],p:3,uitleg:'Dezelfde frequentie kan met verschillende golfvormen heel anders klinken.'},

 /* ---------- trillingstijd ---------- */
 {id:'ge17',rtti:'T1',ld:'trillingstijd',type:'getal',q:'Een toon heeft een frequentie van 500 Hz. Bereken de trillingstijd in milliseconden.',a:2,tol:0.01,eenheid:'ms',fouten:[[0.002,'Dat is in seconden. Reken om naar ms: × 1000.']],ftag:'eenheid',uitleg:'T = 1/f = 1/500 = 0,002 s = 2 ms.'},
 {id:'ge18',rtti:'T1',ld:'trillingstijd',type:'getal',q:'Eén trilling duurt 5 ms. Bereken de frequentie.',a:200,tol:0.5,eenheid:'Hz',fouten:[[0.2,'Reken eerst 5 ms om naar 0,005 s.']],ftag:'eenheid',uitleg:'5 ms = 0,005 s. f = 1/T = 1/0,005 = 200 Hz.'},
 {id:'ge19',rtti:'R',ld:'trillingstijd',type:'mc',q:'Welke formule hoort bij de trillingstijd?',opts:['T = 1/f','T = f × λ','T = v/f','T = f/1000'],a:0,uitleg:'De trillingstijd is de tijd van één trilling: T = 1/f.'},
 {id:'ge20',rtti:'T2',ld:'trillingstijd',type:'getal',q:'Een toon heeft een frequentie van 50 Hz. Bereken de trillingstijd in milliseconden.',a:20,tol:0.05,eenheid:'ms',fouten:[[0.02,'Dat is in seconden. Reken om naar ms.']],ftag:'eenheid',uitleg:'T = 1/50 = 0,02 s = 20 ms.'},

 /* ---------- golflengte ---------- */
 {id:'ge21',rtti:'T1',ld:'golflengte',type:'getal',q:'Een toon in lucht heeft een frequentie van 340 Hz. Bereken de golflengte. Gebruik v = 340 m/s.',a:1,tol:0.01,eenheid:'m',uitleg:'λ = v/f = 340 : 340 = 1 m.'},
 {id:'ge22',rtti:'T1',ld:'golflengte',type:'getal',q:'Een toon in lucht heeft een frequentie van 85 Hz. Bereken de golflengte. Gebruik v = 340 m/s.',a:4,tol:0.01,eenheid:'m',fouten:[[0.25,'Je hebt f : v gedaan. Het is v : f.']],uitleg:'λ = v/f = 340 : 85 = 4 m.'},
 {id:'ge23',rtti:'T2',ld:'golflengte',type:'getal',q:'Een geluidsgolf in lucht heeft een golflengte van 0,2 m. Bereken de frequentie. Gebruik v = 340 m/s.',a:1700,tol:1,eenheid:'Hz',uitleg:'f = v/λ = 340 : 0,2 = 1700 Hz.'},
 {id:'ge24',rtti:'T2',ld:'golflengte',type:'mc',q:'De frequentie van een toon wordt twee keer zo groot. Wat gebeurt er met de golflengte in lucht?',opts:['Die wordt twee keer zo klein.','Die wordt twee keer zo groot.','Die blijft gelijk.','Die wordt vier keer zo groot.'],a:0,uitleg:'λ = v/f. De snelheid blijft 340 m/s. Een twee keer zo grote f geeft een twee keer zo kleine λ.'},

 /* ---------- gehoor ---------- */
 {id:'ge25',rtti:'R',ld:'gehoor',type:'mc',q:'Welk bereik kan een jong mens ongeveer horen?',opts:['20 Hz tot 20 000 Hz','2 Hz tot 2000 Hz','200 Hz tot 200 000 Hz','20 Hz tot 2000 Hz'],a:0,uitleg:'Ongeveer 20 Hz tot 20 kHz. Het verschilt per persoon en wordt kleiner als je ouder wordt.'},
 {id:'ge26',rtti:'T1',ld:'gehoor',type:'mc',q:'Een hondenfluitje maakt een toon van 30 000 Hz. Waarom hoor jij die niet?',opts:['De frequentie is hoger dan wat mensen kunnen horen.','De toon is te zacht.','De frequentie is te laag.','Geluid van een fluitje gaat niet door lucht.'],a:0,ftag:{1:'hoogsterk'},uitleg:'30 000 Hz ligt boven de ongeveer 20 000 Hz die mensen kunnen horen. Dat heet ultrasoon geluid.'},
 {id:'ge27',rtti:'T2',ld:'gehoor',type:'mc',q:'Je test je gehoor met een website en de luidspreker van je laptop. Waarom is dat geen echte gehoortest?',opts:['Luidspreker en volume zijn niet gekalibreerd.','De website gebruikt geen geluid.','Je kunt maar één toon horen.','De computer kan geen hoge tonen maken.'],a:0,uitleg:'Zonder gekalibreerde apparatuur weet je niet hoe hard een toon echt is. Een echte gehoortest doe je bij een audioloog.'},
 {id:'ge28',rtti:'R',ld:'gehoor',type:'jo',q:'Juist of onjuist?',rij:[['Oudere mensen horen hoge tonen vaak minder goed.',true],['Lang naar hard geluid luisteren kan je gehoor beschadigen.',true],['Iedereen hoort precies van 20 Hz tot 20 000 Hz.',false]],p:3,uitleg:'Het gehoorbereik verschilt per persoon en per leeftijd. Hard geluid kan blijvende schade geven.'},
 /* ---------- het oor ---------- */
 {id:'ge29',rtti:'R',ld:'oor',type:'mc',q:'Welk deel van het oor gaat als eerste trillen als er geluid binnenkomt?',opts:['Het trommelvlies.','Het slakkenhuis.','De gehoorzenuw.','De oorschelp.'],a:0,uitleg:'Het geluid gaat door de gehoorgang naar het trommelvlies. Dat gaat meetrillen.'},
 {id:'ge30',rtti:'T1',ld:'oor',type:'mc',q:'Wat doen de gehoorbeentjes (hamer, aambeeld en stijgbeugel)?',opts:['Ze geven de trilling van het trommelvlies door aan het slakkenhuis.','Ze zetten geluid om in een elektrisch signaal.','Ze vangen het geluid op.','Ze zorgen voor je evenwicht.'],a:0,uitleg:'De gehoorbeentjes geven de trilling door, en versterken hem. In het slakkenhuis zetten haarcellen de trilling om in signalen voor de gehoorzenuw.'},
 {id:'ge31',rtti:'T1',ld:'oor',type:'mc',q:'Waar wordt de trilling omgezet in een signaal voor de hersenen?',opts:['In het slakkenhuis, door de haarcellen.','In het trommelvlies.','In de gehoorgang.','In de gehoorbeentjes.'],a:0,uitleg:'De haarcellen in het slakkenhuis zetten de trilling om. De gehoorzenuw brengt het signaal naar de hersenen.'},
 /* ---------- geluidssnelheid en echo ---------- */
 {id:'ge32',rtti:'T1',ld:'snelheid',type:'getal',q:'Je ziet een bliksemflits. 3 seconden later hoor je de donder. Het geluid gaat 340 m/s. Hoe ver weg was de bliksem?',a:1020,tol:5,eenheid:'m',uitleg:'Het licht komt bijna meteen aan. Het geluid doet 3 s over de afstand: s = v · t = 340 × 3 = 1020 m, ongeveer 1 km.'},
 {id:'ge33',rtti:'T2',ld:'snelheid',type:'getal',ftag:'heenterug',q:'Een echolood stuurt een geluidspuls naar de zeebodem. Na 0,4 s komt de echo terug. Geluid gaat in zeewater 1510 m/s. Hoe diep is de zee daar?',a:302,tol:1,eenheid:'m',fouten:[[604,'Het geluid gaat heen en terug. Deel de totale weg door 2.']],uitleg:'Totale weg: 1510 × 0,4 = 604 m. Heen en terug, dus de diepte is 604 : 2 = 302 m.'},
 {id:'ge34',rtti:'T2',ld:'snelheid',type:'getal',ftag:'heenterug',q:'Je roept tegen een rotswand. Na 1,5 s hoor je de echo. Het geluid gaat 340 m/s. Hoe ver staat de wand?',a:255,tol:1,eenheid:'m',fouten:[[510,'De echo gaat heen en terug. Deel door 2.']],uitleg:'340 × 1,5 = 510 m heen en terug. De wand staat 510 : 2 = 255 m ver.'},
 {id:'ge35',rtti:'R',ld:'snelheid',type:'mc',q:'In welke stof gaat geluid het snelst?',opts:['In staal.','In water.','In lucht.','In vacuüm.'],a:0,uitleg:'Geluid gaat in lucht ongeveer 340 m/s, in water ongeveer 1480 m/s en in staal nog sneller. In vacuüm gaat geluid helemaal niet.'},
 /* ---------- oscilloscoop ---------- */
 {id:'ge36',rtti:'T1',ld:'oscilloscoop',type:'getal',q:'Op een oscilloscoop duurt één trilling 4 hokjes. De tijdbasis staat op 0,5 ms per hokje. Bereken de frequentie.',a:500,tol:1,eenheid:'Hz',fouten:[[0.5,'Reken T eerst om naar seconden: 2 ms = 0,002 s.'],[2,'Dat is de trillingstijd in ms. Bereken f = 1 / T.']],uitleg:'T = 4 × 0,5 ms = 2 ms = 0,002 s. f = 1 / 0,002 = 500 Hz.'},
 {id:'ge37',rtti:'T1',ld:'oscilloscoop',type:'mc',q:'Op een oscilloscoop zie je twee tonen. Bij toon A passen meer trillingen in het beeld dan bij toon B. Wat weet je?',opts:['Toon A klinkt hoger.','Toon A klinkt harder.','Toon B klinkt hoger.','Ze klinken even hoog.'],a:0,ftag:{1:'hoogsterk'},uitleg:'Meer trillingen in dezelfde tijd betekent een hogere frequentie: een hogere toon. Hoe hoog de golf is (amplitude) zegt iets over hoe hard.'},
 {id:'ge38',rtti:'R',ld:'oscilloscoop',type:'mc',q:'Wat kun je op een oscilloscoop aflezen aan de hoogte van de golf?',opts:['De amplitude: hoe hard het geluid is.','De frequentie: hoe hoog de toon is.','De golflengte.','De geluidssnelheid.'],a:0,ftag:{1:'hoogsterk'},uitleg:'Hoe hoger de golf, hoe groter de amplitude en hoe harder het geluid.'},
 /* ---------- decibel ---------- */
 {id:'ge39',rtti:'R',ld:'decibel',type:'mc',q:'Wat is de gehoordrempel?',opts:['Het zachtste geluid dat je net kunt horen: 0 dB.','Het hardste geluid dat je kunt verdragen.','De hoogste toon die je kunt horen.','Het geluid waarbij je gehoorschade krijgt.'],a:0,uitleg:'De gehoordrempel is 0 dB. De pijngrens ligt rond 140 dB(A).'},
 {id:'ge40',rtti:'T1',ld:'decibel',type:'mc',q:'Eén leerling zingt met 55 dB. Een tweede leerling zingt even hard mee. Hoe hard is het samen?',opts:['58 dB','110 dB','55 dB','61 dB'],a:0,uitleg:'Twee keer zoveel geluidsbronnen geeft 3 dB erbij, niet het dubbele aantal dB.'},
 {id:'ge41',rtti:'T2',ld:'decibel',type:'mc',q:'Je staat 2 m van een luidspreker: 90 dB. Je loopt naar 4 m. Wat meet je ongeveer?',opts:['84 dB','45 dB','87 dB','90 dB'],a:0,uitleg:'Twee keer zo ver van een bron die naar alle kanten geluid geeft: ongeveer 6 dB minder.'},
 {id:'ge42',rtti:'R',ld:'decibel',type:'mc',q:'Waarom meet je geluid vaak in dB(A)?',opts:['De meting houdt rekening met hoe gevoelig ons oor is voor verschillende frequenties.','Dan is het getal altijd kleiner.','Dat is de eenheid voor heel hard geluid.','Dan meet je alleen lage tonen.'],a:0,uitleg:'Ons oor hoort lage en heel hoge tonen minder goed. dB(A) weegt de frequenties zoals ons oor dat doet.'},
 /* ---------- gehoorschade en hinder ---------- */
 {id:'ge43',rtti:'R',ld:'schade',type:'mc',q:'Hoe ontstaat blijvende gehoorschade door hard geluid?',opts:['De haarcellen in het slakkenhuis raken beschadigd en groeien niet terug.','Het trommelvlies wordt dikker.','De gehoorgang raakt verstopt.','De gehoorbeentjes groeien vast.'],a:0,uitleg:'Hard geluid beschadigt de haarcellen. Die herstellen niet: de schade blijft.'},
 {id:'ge44',rtti:'T1',ld:'schade',type:'jo',p:2,q:'Juist of onjuist?',rij:[['Hoe harder het geluid, hoe korter je het veilig kunt horen.',true],['Oordopjes op een concert verminderen de kans op gehoorschade.',true],['Een piep in je oor na een feest is altijd onschuldig.',false],['Afstand houden van de luidspreker helpt.',true]],uitleg:'Bij 80–85 dB kun je ongeveer 8 uur veilig luisteren; bij harder geluid veel korter. Een piep (oorsuizen) is een waarschuwing.'},
 {id:'ge45',rtti:'T2',ld:'schade',type:'mc',q:'Een buurman klaagt over een bladblazer van 75 dB. Op welke drie plekken kun je geluidshinder aanpakken?',opts:['Bij de bron, onderweg en bij de ontvanger.','Alleen bij de bron.','Alleen bij de ontvanger, met oordopjes.','Dat kan niet: geluid gaat overal doorheen.'],a:0,uitleg:'Bij de bron: een stillere machine. Onderweg: een muur of afstand. Bij de ontvanger: dubbel glas of oordopjes.'},
 /* ---------- antigeluid ---------- */
 {id:'ge58',rtti:'R',ld:'antigeluid',type:'mc',q:'Wat is antigeluid?',opts:['Geluid dat precies omgekeerd is aan het lawaai.','Geluid dat harder is dan het lawaai.','Geluid met een veel hogere toon dan het lawaai.','Een laag schuim die geluid opneemt.'],a:0,uitleg:'Waar het lawaai een top heeft, heeft het antigeluid een dal. Samen heffen ze elkaar bijna op.'},
 {id:'ge59',rtti:'T1',ld:'antigeluid',type:'mc',q:'Bij welk geluid helpt een koptelefoon met antigeluid het best?',opts:['het gebrom van een vliegtuigmotor','een plotselinge gil','een hoog fluitje','brekend glas'],a:0,uitleg:'Lage, gelijkmatige geluiden zijn goed na te maken. Hoge en plotselinge geluiden gaan te snel.'},
 {id:'ge60',rtti:'T2',ld:'antigeluid',type:'jo',q:'Een luidspreker speelt een toon. Een tweede luidspreker speelt antigeluid. Juist of onjuist?',rij:[['Waar het lawaai een top heeft, moet het antigeluid een dal hebben.',true],['Is het antigeluid half zo sterk, dan is het helemaal stil.',false],['Komt het antigeluid een halve trilling te laat, dan wordt het geluid harder.',true],['Antigeluid maakt de toon hoger.',false]],uitleg:'Bij een halve trilling te laat vallen de toppen samen. Dan versterken de golven elkaar.'},
 ]
});
})();
