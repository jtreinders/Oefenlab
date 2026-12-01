/* Vragenbank: Geluid (natuurkunde, onderbouw)
   Eigen vragen bij het lab Geluid (natuurkunde/geluidlab.html): trilling, frequentie, amplitude,
   golfvorm en klankkleur, trillingstijd, golflengte (v = 340 m/s in lucht) en het gehoor.
   Velden: zie banken/LEESMIJ.txt. Geen tekst uit een methode. */
(function(){
const LAB=['../natuurkunde/geluidlab.html?tab=uitleg','Oefen dit in het lab Geluid'];

TOETSLAB.add({
 id:'geluid', vak:'natuurkunde', titel:'Geluid', jaren:[2,3], niveaus:['vmbo-bk','vmbo-gt','havo'],
 omschrijving:'Trillingen en geluid: frequentie en toonhoogte, amplitude en geluidssterkte, klankkleur, trillingstijd, golflengte en het gehoor.',
 foutsoorten:{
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
 {id:'ge11',rtti:'T2',ld:'amplitude',type:'mc',q:'Twee golven op het scherm zijn even breed, maar golf B is twee keer zo hoog als golf A. Wat klopt?',opts:['B klinkt harder, even hoog.','B klinkt hoger, even hard.','B klinkt hoger en harder.','A en B klinken hetzelfde.'],a:0,ftag:{1:'hoogsterk',2:'hoogsterk'},uitleg:'Hoogte op het scherm = amplitude (hardheid). Even breed = dezelfde frequentie (toonhoogte).'},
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
 {id:'ge27',rtti:'T2',ld:'gehoor',type:'mc',q:'Waarom is de gehoorcheck in het lab geen echte gehoortest?',opts:['Luidspreker en volume zijn niet gekalibreerd.','Het lab gebruikt geen geluid.','Je kunt maar één toon horen.','De computer kan geen hoge tonen maken.'],a:0,uitleg:'Zonder gekalibreerde apparatuur weet je niet hoe hard een toon echt is. Een echte gehoortest doe je bij een audioloog.'},
 {id:'ge28',rtti:'R',ld:'gehoor',type:'jo',q:'Juist of onjuist?',rij:[['Oudere mensen horen hoge tonen vaak minder goed.',true],['Lang naar hard geluid luisteren kan je gehoor beschadigen.',true],['Iedereen hoort precies van 20 Hz tot 20 000 Hz.',false]],p:3,uitleg:'Het gehoorbereik verschilt per persoon en per leeftijd. Hard geluid kan blijvende schade geven.'},
 ]
});
})();
