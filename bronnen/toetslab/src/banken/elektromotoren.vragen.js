/* Vragenbank: Elektromotoren (techniek)
   Eigen vragen bij het lab Elektromotoren (techniek/elektromotorlab/): de rechterhandregel, de draairichting,
   commutator en koolborstels, vermogen en rendement, stroom bij belasting, de borstelloze motor,
   de draaistroommotor (draaiveld, slip, ster en driehoek) en storingen. Velden: zie banken/LEESMIJ.txt. */
(function(){
const LAB=['../techniek/elektromotorlab/#uitleg','Oefen dit bij Elektromotoren'];

TOETSLAB.add({
 id:'elektromotoren', vak:'techniek', titel:'Elektromotoren', jaren:[3,4], niveaus:['vmbo-gt','havo'],
 omschrijving:'De gelijkstroommotor met commutator, de borstelloze motor en de draaistroommotor: krachten, draairichting, vermogen, rendement en storingen.',
 foutsoorten:{
  regel:{t:'Je past de rechterhandregel verkeerd toe',tip:'Vingers langs het veld B (van N naar S), duim langs de stroom I. De kracht komt uit je handpalm.'},
  tegen:{t:'Je vergeet de tegenspanning',tip:'Een draaiende motor werkt ook als dynamo. Draait hij langzamer, dan is de tegenspanning kleiner en loopt er meer stroom.'},
 },
 leerdoelen:[
  {id:'regel',t:'Je kunt met de rechterhandregel de richting van de kracht op een stroomdraad in een magneetveld bepalen.',lab:LAB},
  {id:'draai',t:'Je kunt de draairichting van een gelijkstroommotor bepalen en zeggen wat ompolen doet.',lab:LAB},
  {id:'commutator',t:'Je kunt uitleggen wat de commutator en de koolborstels doen, en wat het dode punt is.',lab:LAB},
  {id:'vermogen',t:'Je kunt rekenen met P = U · I, het rendement en E = P · t.',lab:LAB},
  {id:'belasting',t:'Je kunt uitleggen waarom de stroom stijgt als een motor zwaarder belast wordt of vastloopt.',lab:LAB},
  {id:'borstelloos',t:'Je kunt uitleggen hoe een borstelloze motor werkt en wat de voordelen zijn.',lab:LAB},
  {id:'draaistroom',t:'Je kunt het draaiveld, de slip en de aansluiting in ster of driehoek van een draaistroommotor uitleggen.',lab:LAB},
  {id:'storingen',t:'Je kunt bij een storing aan een elektromotor de oorzaak zoeken.',lab:LAB},
 ],
 vragen:[
 /* ---------- regel ---------- */
 {id:'em01',rtti:'R',ld:'regel',type:'mc',q:'Bij de rechterhandregel voor de kracht op een stroomdraad wijzen je vingers langs het magneetveld. Waar wijst je duim?',opts:['in de richting van de stroom I','in de richting van de kracht F','van zuid naar noord','naar de noordpool'],a:0,ftag:{1:'regel'},uitleg:'Vingers langs B, duim langs I. De kracht komt uit je handpalm.'},
 {id:'em02',rtti:'T1',ld:'regel',type:'mc',q:'Het magneetveld wijst naar rechts. De stroom komt naar je toe, uit het papier (⊙). Welke kant op werkt de kracht op de draad?',opts:['omhoog','omlaag','naar links','naar rechts'],a:0,ftag:{1:'regel',2:'regel'},uitleg:'Vingers naar rechts, duim naar je toe: je handpalm wijst omhoog.'},
 {id:'em03',rtti:'T1',ld:'regel',type:'mc',q:'Je draait de stroom door de draad om. Wat gebeurt er met de kracht?',opts:['De kracht draait om.','De kracht blijft gelijk.','De kracht wordt nul.','De kracht wordt twee keer zo groot.'],a:0,uitleg:'Stroom omdraaien of veld omdraaien: de kracht draait om. Allebei omdraaien: de kracht blijft gelijk.'},
 {id:'em04',rtti:'T2',ld:'regel',type:'mc',q:'Een stroomdraad loopt evenwijdig aan de veldlijnen van een magneet. Hoe groot is de kracht op de draad?',opts:['nul','maximaal','half zo groot','dat hangt af van de stroomrichting'],a:0,uitleg:'Er is alleen een kracht als de stroom het veld kruist. Evenwijdig: geen kracht.'},

 /* ---------- draai ---------- */
 {id:'em05',rtti:'R',ld:'draai',type:'mc',q:'Hoe laat je een gelijkstroommotor de andere kant op draaien?',opts:['Plus en min van de spanning omwisselen.','De spanning hoger maken.','De belasting verhogen.','De motor even uitzetten.'],a:0,uitleg:'Ompolen keert de stroom om. Dan draaien de krachten om.'},
 {id:'em06',rtti:'T1',ld:'draai',type:'mc',q:'Een gelijkstroommotor draait met de klok mee. Je poolt de spanning om én draait de magneet om. Hoe draait de motor nu?',opts:['met de klok mee','tegen de klok in','hij staat stil','afwisselend heen en weer'],a:0,uitleg:'Twee keer omdraaien heft elkaar op: de kracht werkt weer dezelfde kant op.'},
 {id:'em07',rtti:'T1',ld:'draai',type:'jo',q:'Juist of onjuist? Het gaat over een gelijkstroommotor.',rij:[['Een hogere spanning geeft een hoger toerental.',true],['Een hogere spanning laat hem de andere kant op draaien.',false],['De twee zijden van de spoel krijgen krachten in tegengestelde richting.',true]],p:2,uitleg:'Meer spanning: sneller, maar dezelfde kant op. De tegengestelde krachten op de zijden geven samen een draaiing.'},

 /* ---------- commutator ---------- */
 {id:'em08',rtti:'R',ld:'commutator',type:'mc',q:'Wat doet de commutator van een gelijkstroommotor?',opts:['Hij keert elke halve omwenteling de stroom in de spoel om.','Hij maakt van gelijkspanning wisselspanning voor het net.','Hij maakt het magneetveld sterker.','Hij remt de motor af.'],a:0,uitleg:'Zo blijft de kracht de spoel steeds dezelfde kant op draaien.'},
 {id:'em09',rtti:'T1',ld:'commutator',type:'mc',q:'Wat is het dode punt van een motor met één spoel?',opts:['De stand waarin de krachten de spoel uit elkaar trekken maar niet laten draaien.','De stand waarin er geen stroom loopt.','Het moment dat de borstels versleten zijn.','De hoogste snelheid van de motor.'],a:0,uitleg:'In het dode punt staan de zijden boven en onder. De krachten werken in het vlak van de spoel.'},
 {id:'em10',rtti:'T2',ld:'commutator',type:'mc',q:'Waarom heeft een echte gelijkstroommotor veel spoelen en een commutator met veel lamellen?',opts:['Er staat altijd een spoel goed: geen dood punt en een gelijkmatig koppel.','Dan zijn er geen koolborstels nodig.','Dan is er geen magneet nodig.','Om de motor zwaarder te maken.'],a:0,uitleg:'Met veel spoelen werkt er altijd een flinke kracht. De motor start in elke stand.'},
 {id:'em11',rtti:'T1',ld:'commutator',type:'mc',q:'Waarom zijn de borstels van koolstof gemaakt?',opts:['Koolstof geleidt, glijdt soepel en slijt in plaats van de koperen commutator.','Koolstof is magnetisch.','Koolstof isoleert goed.','Koolstof maakt geen contact.'],a:0,uitleg:'Een versleten borstel is goedkoop te vervangen. Een versleten commutator niet.'},

 /* ---------- vermogen ---------- */
 {id:'em12',rtti:'R',ld:'vermogen',type:'getal',q:'Een motor werkt op 12 V en er loopt 2,5 A. Bereken het opgenomen vermogen in W.',a:30,tol:0.1,eenheid:'W',uitleg:'P = U · I = 12 × 2,5 = 30 W.'},
 {id:'em13',rtti:'T1',ld:'vermogen',type:'getal',q:'Een motor neemt 200 W op en levert 150 W aan bewegingsenergie. Bereken het rendement in procent.',a:75,tol:0.5,eenheid:'%',uitleg:'η = 150 / 200 × 100% = 75%. De rest wordt warmte.'},
 {id:'em14',rtti:'T1',ld:'vermogen',type:'getal',q:'Een pomp met een motor van 1,5 kW draait 4 uur. Hoeveel elektrische energie gebruikt hij in kWh?',a:6,tol:0.05,eenheid:'kWh',uitleg:'E = P · t = 1,5 kW × 4 h = 6 kWh.'},
 {id:'em15',rtti:'T2',ld:'vermogen',type:'getal',q:'Op een motor staat 2,3 kW. Hij werkt op 230 V (reken alsof het gelijkspanning is). Bereken de stroom in A.',a:10,tol:0.1,eenheid:'A',uitleg:'I = P / U = 2300 / 230 = 10 A. Let op: 2,3 kW = 2300 W.'},

 /* ---------- belasting ---------- */
 {id:'em16',rtti:'R',ld:'belasting',type:'mc',q:'Je belast een draaiende gelijkstroommotor zwaarder. Wat gebeurt er met de stroom?',opts:['De stroom wordt groter.','De stroom wordt kleiner.','De stroom blijft gelijk.','De stroom keert om.'],a:0,ftag:{1:'tegen',2:'tegen'},uitleg:'De motor draait langzamer. De tegenspanning daalt, dus er loopt meer stroom.'},
 {id:'em17',rtti:'T1',ld:'belasting',type:'getal',q:'Een gelijkstroommotor van 12 V heeft een wikkeling van 1,5 Ω. De as zit vast. Bereken de stroom in A.',a:8,tol:0.05,eenheid:'A',ftag:'tegen',uitleg:'Stilstaand is er geen tegenspanning: I = U / R = 12 / 1,5 = 8 A.'},
 {id:'em18',rtti:'T2',ld:'belasting',type:'mc',q:'Waarom loopt er bij het starten van een motor kort een grote stroom?',opts:['Bij stilstand is er nog geen tegenspanning.','De koolborstels moeten opwarmen.','De magneet moet eerst sterker worden.','Dat is een storing.'],a:0,ftag:{1:'tegen',2:'tegen'},uitleg:'Pas als de motor draait, werkt hij ook als dynamo en wekt hij een tegenspanning op die de stroom beperkt.'},
 {id:'em19',rtti:'T1',ld:'belasting',type:'mc',q:'Waarom wordt een te zwaar belaste motor heet?',opts:['Er loopt meer stroom en de wikkeling zet die om in warmte.','De magneet wordt heet door wrijving.','De spanning stijgt.','Hij draait te snel.'],a:0,uitleg:'De warmte in de wikkeling groeit met het kwadraat van de stroom: P = I² · R.'},

 /* ---------- borstelloos ---------- */
 {id:'em20',rtti:'R',ld:'borstelloos',type:'mc',q:'Wat draait er bij een borstelloze motor?',opts:['een magneet op de rotor','de spoelen','de koolborstels','de elektronica'],a:0,uitleg:'De spoelen zitten vast in de stator. De magneet draait.'},
 {id:'em21',rtti:'T1',ld:'borstelloos',type:'mc',q:'Hoe weet de elektronica van een borstelloze motor welke spoel aan moet?',opts:['Een sensor meet de stand van de rotor.','De koolborstels geven dat door.','Dat gaat op de klok, steeds even lang.','De gebruiker kiest het.'],a:0,uitleg:'Met de stand van de rotor zet de elektronica het spoelpaar aan dat de rotor verder trekt.'},
 {id:'em22',rtti:'T1',ld:'borstelloos',type:'mm',q:'Welke voordelen heeft een borstelloze motor? Kies er twee.',opts:['Geen borstels die slijten.','Geen vonken bij de commutator.','Er is geen stroom nodig.','Er is geen magneet nodig.'],a:[0,1],p:2,uitleg:'Geen sleepcontacten: minder onderhoud en geen vonken. Daarom zit hij in drones en elektrische auto’s.'},

 /* ---------- draaistroom ---------- */
 {id:'em23',rtti:'R',ld:'draaistroom',type:'mc',q:'Hoe ontstaat het draaiveld in een draaistroommotor?',opts:['Drie spoelparen op drie fasen bereiken na elkaar hun maximum.','Een magneet op de as draait rond.','De koolborstels draaien rond.','Door de wind van een ventilator.'],a:0,uitleg:'Samen maken de drie fasen een magneetveld dat ronddraait.'},
 {id:'em24',rtti:'T1',ld:'draaistroom',type:'mc',q:'Hoe keer je de draairichting van een draaistroommotor om?',opts:['Twee fasen omwisselen.','Plus en min omwisselen.','Van ster naar driehoek gaan.','De nul loskoppelen.'],a:0,uitleg:'Dan draait het veld de andere kant op en volgt de rotor.'},
 {id:'em25',rtti:'T1',ld:'draaistroom',type:'mc',q:'Op het motorplaatje staat 230/400 V Δ/Y. Het net is 400 V. Hoe sluit je de motor aan?',opts:['in ster','in driehoek','het maakt niet uit','op één fase'],a:0,uitleg:'Het hoge getal hoort bij ster. In ster krijgt elke wikkeling 400 / √3 ≈ 230 V.'},
 {id:'em26',rtti:'T2',ld:'draaistroom',type:'getal',q:'Een draaiveld draait 3000 omw/min. De rotor draait 2880 omw/min. Bereken de slip in procent.',a:4,tol:0.05,eenheid:'%',uitleg:'Slip = (3000 − 2880) / 3000 × 100% = 4%.'},

 /* ---------- storingen ---------- */
 {id:'em27',rtti:'T1',ld:'storingen',type:'mc',q:'Een gelijkstroommotor hapert en vonkt veel bij de commutator. Wat is de meest waarschijnlijke oorzaak?',opts:['versleten koolborstels','een te lage belasting','twee fasen omgewisseld','een te sterke magneet'],a:0,uitleg:'Versleten borstels maken slecht contact. Telkens als het contact wegvalt, ontstaat een vonk.'},
 {id:'em28',rtti:'T1',ld:'storingen',type:'mc',q:'Er staat spanning op een motor, maar er loopt 0 A en de as draait niet. Wat is er aan de hand?',opts:['De wikkeling of een aansluiting is onderbroken.','Het lager zit vast.','De motor is te zwaar belast.','De koolborstels zijn nieuw.'],a:0,uitleg:'Zonder gesloten stroomkring loopt er geen stroom. Bij een vast lager loopt juist een grote stroom.'},
 {id:'em29',rtti:'T2',ld:'storingen',type:'mc',q:'Een draaistroommotor bromt en start niet. In één lijn loopt geen stroom. Wat is de oorzaak?',opts:['Een lijnonderbreking: één fase valt weg.','Twee fasen zijn omgewisseld.','Hij staat in ster in plaats van driehoek.','De motor is nieuw.'],a:0,uitleg:'Met twee fasen ontstaat geen draaiveld maar een wisselveld. Dat geeft geen aanloopkoppel.'},
 {id:'em30',rtti:'T2',ld:'storingen',type:'mc',q:'Een borstelloze motor schokt heen en weer en komt niet op gang. Wat is een logische oorzaak?',opts:['De positiesensor is defect.','De koolborstels zijn versleten.','De commutator is vuil.','Er is een lijnonderbreking.'],a:0,uitleg:'Zonder goede meting van de rotorstand zet de elektronica de verkeerde spoelen aan.'},
 ]
});
})();
