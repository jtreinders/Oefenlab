/* Vragenbank: Verbrandingsmotoren (techniek)
   Eigen vragen bij het Motorenlab (techniek/motorenlab/): van verbranding naar beweging, onderdelen,
   de vier slagen, kleppen en nokkenas, de dieselmotor, de tweetakt, rekenen aan de cilinder en storingen.
   BDP = bovenste dode punt, ODP = onderste dode punt. Velden: zie banken/LEESMIJ.txt. */
(function(){
const LAB=['../techniek/motorenlab/index.html?tab=uitleg','Oefen dit in het Motorenlab'];

TOETSLAB.add({
 id:'motoren', vak:'techniek', titel:'Verbrandingsmotoren', jaren:[3,4], niveaus:['vmbo-bk','vmbo-gt','havo'],
 omschrijving:'De viertakt-benzinemotor, de dieselmotor en de tweetakt: onderdelen, slagen, kleppen, slagvolume, compressieverhouding en storingen.',
 foutsoorten:{
  slagen:{t:'Je haalt de volgorde van de slagen door elkaar',tip:'Viertakt: inlaat – compressie – arbeid – uitlaat. Alleen bij de arbeidsslag levert de motor kracht.'},
  diesel:{t:'Je haalt benzine- en dieselmotor door elkaar',tip:'Een benzinemotor ontsteekt met een vonk van de bougie. Een diesel ontsteekt doordat de lucht door compressie heel heet wordt.'},
 },
 leerdoelen:[
  {id:'beweging',t:'Je kunt uitleggen hoe een motor chemische energie uit brandstof omzet in beweging.',lab:LAB},
  {id:'onderdelen',t:'Je kunt de onderdelen van een cilinder noemen: zuiger, cilinder, drijfstang, krukas, kleppen en bougie.',lab:LAB},
  {id:'slagen',t:'Je kunt de vier slagen van een viertaktmotor in de goede volgorde noemen en uitleggen wat er gebeurt.',lab:LAB},
  {id:'kleppen',t:'Je kunt uitleggen hoe de nokkenas de kleppen opent en waarom die half zo snel draait als de krukas.',lab:LAB},
  {id:'diesel',t:'Je kunt uitleggen hoe een dieselmotor ontsteekt en hoe die verschilt van een benzinemotor.',lab:LAB},
  {id:'tweetakt',t:'Je kunt uitleggen hoe een tweetaktmotor werkt en hoe die verschilt van een viertakt.',lab:LAB},
  {id:'rekenen',t:'Je kunt het slagvolume en de compressieverhouding berekenen.',lab:LAB},
  {id:'storingen',t:'Je kunt bij een storing de oorzaak zoeken en zeggen wat je merkt.',lab:LAB},
 ],
 vragen:[
 /* ---------- beweging ---------- */
 {id:'mo01',rtti:'R',ld:'beweging',type:'mc',q:'Welke energieomzetting vindt plaats in een verbrandingsmotor?',opts:['chemische energie → warmte → bewegingsenergie','bewegingsenergie → chemische energie','elektrische energie → warmte','warmte → chemische energie'],a:0,uitleg:'De brandstof verbrandt. Het hete gas zet uit en duwt de zuiger: zo ontstaat beweging.'},
 {id:'mo02',rtti:'T1',ld:'beweging',type:'mc',q:'Wat duwt de zuiger naar beneden tijdens de arbeidsslag?',opts:['Het hete, uitzettende gas na de verbranding.','De veer van de klep.','De nokkenas.','Verse lucht van buiten.'],a:0,uitleg:'Door de verbranding stijgen druk en temperatuur. Het gas duwt de zuiger omlaag.'},
 {id:'mo03',rtti:'T1',ld:'beweging',type:'mc',q:'Welk onderdeel zet de op-en-neer-beweging van de zuiger om in een draaiende beweging?',opts:['de krukas (via de drijfstang)','de nokkenas','de bougie','de inlaatklep'],a:0,uitleg:'De drijfstang verbindt de zuiger met de krukas. De krukas draait.'},
 {id:'mo04',rtti:'T2',ld:'beweging',type:'mc',q:'Waarom wordt een motor warm, ook als hij goed werkt?',opts:['Een groot deel van de energie uit de brandstof wordt warmte en geen beweging.','Omdat de bougie warm wordt.','Omdat de olie brandt.','Dat gebeurt alleen bij een storing.'],a:0,uitleg:'Een motor heeft een beperkt rendement. Veel energie gaat als warmte naar het koelsysteem en de uitlaat.'},

 /* ---------- onderdelen ---------- */
 {id:'mo05',rtti:'R',ld:'onderdelen',type:'koppel',q:'Koppel het onderdeel aan zijn taak.',paren:[['bougie','geeft een vonk die het mengsel ontsteekt'],['inlaatklep','laat vers mengsel of lucht binnen'],['uitlaatklep','laat verbrand gas naar buiten'],['drijfstang','verbindt de zuiger met de krukas']],p:3,uitleg:'Elk onderdeel heeft één duidelijke taak in de cilinder.'},
 {id:'mo06',rtti:'R',ld:'onderdelen',type:'mc',q:'Wat is het BDP?',opts:['Het bovenste dode punt: de hoogste stand van de zuiger.','Het onderste dode punt.','De plek van de bougie.','De stand waarin beide kleppen open zijn.'],a:0,uitleg:'BDP = bovenste dode punt, ODP = onderste dode punt. Daar keert de zuiger om.'},
 {id:'mo07',rtti:'T1',ld:'onderdelen',type:'mc',q:'Wat is de slag van een motor?',opts:['De afstand die de zuiger aflegt van BDP naar ODP.','De diameter van de cilinder.','Het aantal omwentelingen per minuut.','De lengte van de drijfstang.'],a:0,uitleg:'De slag is de weg van de zuiger tussen de twee dode punten. De boring is de diameter.'},
 {id:'mo08',rtti:'T1',ld:'onderdelen',type:'mc',q:'Wat dichten de zuigerveren af?',opts:['De ruimte tussen zuiger en cilinderwand.','De uitlaat.','De bougie.','De brandstoftank.'],a:0,uitleg:'Zuigerveren houden de druk boven de zuiger en de olie onder de zuiger.'},

 /* ---------- slagen ---------- */
 {id:'mo09',rtti:'R',ld:'slagen',type:'mc',q:'Wat is de goede volgorde van de slagen van een viertaktmotor?',opts:['inlaat – compressie – arbeid – uitlaat','compressie – inlaat – arbeid – uitlaat','inlaat – arbeid – compressie – uitlaat','arbeid – inlaat – uitlaat – compressie'],a:0,ftag:{1:'slagen',2:'slagen',3:'slagen'},uitleg:'Zuigen, persen, werken, uitblazen.'},
 {id:'mo10',rtti:'T1',ld:'slagen',type:'mc',q:'Tijdens welke slag zijn beide kleppen dicht en gaat de zuiger omhoog?',opts:['compressieslag','inlaatslag','arbeidsslag','uitlaatslag'],a:0,ftag:{2:'slagen'},uitleg:'Bij de compressieslag wordt het mengsel samengeperst. Beide kleppen zijn dicht.'},
 {id:'mo11',rtti:'T1',ld:'slagen',type:'mc',q:'Wat gebeurt er tijdens de inlaatslag?',opts:['De zuiger gaat omlaag en de inlaatklep is open: vers mengsel stroomt in.','De zuiger gaat omhoog en duwt gas naar buiten.','Het mengsel ontbrandt.','Beide kleppen zijn dicht.'],a:0,uitleg:'De dalende zuiger zuigt vers mengsel (of lucht bij een diesel) aan.'},
 {id:'mo12',rtti:'T2',ld:'slagen',type:'getal',q:'Hoeveel omwentelingen maakt de krukas voor één volledige cyclus van een viertaktmotor?',a:2,tol:0,eenheid:'omwentelingen',uitleg:'Vier slagen van een halve omwenteling: 2 omwentelingen (720°).'},

 /* ---------- kleppen ---------- */
 {id:'mo13',rtti:'R',ld:'kleppen',type:'mc',q:'Welk onderdeel duwt de kleppen open?',opts:['de nokkenas','de krukas','de zuiger','de bougie'],a:0,uitleg:'Een nok op de nokkenas duwt de klep open. Een veer sluit hem weer.'},
 {id:'mo14',rtti:'T2',ld:'kleppen',type:'mc',q:'Waarom draait de nokkenas half zo snel als de krukas?',opts:['Elke klep moet maar één keer open per cyclus van twee krukasomwentelingen.','Omdat de nokkenas zwaarder is.','Om brandstof te besparen.','Zodat de bougie vaker vonkt.'],a:0,uitleg:'Een viertaktcyclus duurt twee krukasomwentelingen. Elke klep gaat één keer open: één nokkenasomwenteling.'},
 {id:'mo15',rtti:'T2',ld:'kleppen',type:'mc',q:'Wat is klepoverlap?',opts:['Een kort moment rond het BDP waarop inlaat- en uitlaatklep allebei een beetje open zijn.','Als beide kleppen de hele tijd dicht zijn.','Als de kleppen tegen elkaar aan zitten.','Een storing van de nokkenas.'],a:0,uitleg:'Aan het eind van de uitlaatslag gaat de inlaat al open en de uitlaat nog niet helemaal dicht. Dat helpt bij het verversen van het gas.'},
 {id:'mo16',rtti:'T1',ld:'kleppen',type:'getal',q:'Een motor draait 3000 omwentelingen per minuut. Hoeveel omwentelingen per minuut maakt de nokkenas?',a:1500,tol:0,eenheid:'omw/min',uitleg:'De nokkenas draait half zo snel: 3000 : 2 = 1500.'},

 /* ---------- diesel ---------- */
 {id:'mo17',rtti:'R',ld:'diesel',type:'mc',q:'Hoe ontsteekt de brandstof in een dieselmotor?',opts:['De lucht wordt door compressie zo heet dat de ingespoten diesel vanzelf ontbrandt.','Door een vonk van de bougie.','Door een vlam in de uitlaat.','Door de nokkenas.'],a:0,ftag:{1:'diesel'},uitleg:'Een diesel heeft geen bougie. Hij gebruikt compressieontsteking.'},
 {id:'mo18',rtti:'T1',ld:'diesel',type:'mc',q:'Wat zuigt een dieselmotor aan tijdens de inlaatslag?',opts:['alleen lucht','een mengsel van lucht en benzine','alleen diesel','uitlaatgas'],a:0,ftag:{1:'diesel'},uitleg:'De diesel wordt pas aan het eind van de compressieslag ingespoten.'},
 {id:'mo19',rtti:'T2',ld:'diesel',type:'mc',q:'Waarom heeft een dieselmotor een hogere compressieverhouding dan een benzinemotor?',opts:['De lucht moet zo heet worden dat de brandstof vanzelf ontbrandt.','Dan is er minder brandstof nodig voor de bougie.','Anders past de verstuiver niet.','Omdat diesel lichter is.'],a:0,uitleg:'Hoe meer de lucht wordt samengeperst, hoe heter hij wordt. Een diesel heeft ongeveer 16–20, een benzinemotor ongeveer 10.'},
 {id:'mo20',rtti:'R',ld:'diesel',type:'koppel',q:'Koppel de motor aan het onderdeel dat de brandstof laat ontbranden.',paren:[['benzinemotor','bougie'],['dieselmotor','verstuiver en hete samengeperste lucht']],p:2,ftag:'diesel',uitleg:'Benzine: vonkontsteking. Diesel: compressieontsteking.'},

 /* ---------- tweetakt ---------- */
 {id:'mo21',rtti:'R',ld:'tweetakt',type:'mc',q:'Hoeveel krukasomwentelingen duurt één cyclus van een tweetaktmotor?',opts:['één','twee','vier','een halve'],a:0,uitleg:'Bij een tweetakt is er bij elke omwenteling een arbeidsslag.'},
 {id:'mo22',rtti:'T1',ld:'tweetakt',type:'mc',q:'Waardoor gaan bij een tweetakt de poorten open en dicht?',opts:['door de zuiger zelf, die de poorten vrijgeeft en afdekt','door een nokkenas','door de bougie','door de uitlaatklep'],a:0,uitleg:'Een tweetakt heeft geen kleppen in de cilinderkop. De zuiger opent en sluit de uitlaat- en spoelpoort.'},
 {id:'mo23',rtti:'T2',ld:'tweetakt',type:'mc',q:'Waarom moet er olie in de benzine van een tweetakt (mengsmering)?',opts:['Het mengsel gaat door het carter en smeert zo de krukas en de zuiger.','Om de benzine goedkoper te maken.','Om de bougie te koelen.','Dat hoeft niet.'],a:0,uitleg:'Bij een tweetakt is het carter deel van de gasstroom. Er staat geen oliebad; de olie komt mee met de brandstof.'},
 {id:'mo24',rtti:'T2',ld:'tweetakt',type:'mc',q:'Wat is een nadeel van een tweetakt ten opzichte van een viertakt?',opts:['Er gaat wat vers mengsel onverbrand de uitlaat in: meer uitstoot.','Hij heeft minder arbeidsslagen.','Hij is altijd zwaarder.','Hij heeft meer kleppen.'],a:0,uitleg:'Bij het spoelen ontsnapt wat vers mengsel. De olie verbrandt ook mee. Daardoor is de uitstoot hoger.'},

 /* ---------- rekenen ---------- */
 {id:'mo25',rtti:'R',ld:'rekenen',type:'mc',q:'Met welke formule bereken je het slagvolume van één cilinder?',opts:['Vs = π/4 · D² · S','Vs = D · S','Vs = π · D · S','Vs = (D + S) : 2'],a:0,uitleg:'Het slagvolume is de oppervlakte van de zuiger (π/4 · D²) maal de slag S.'},
 {id:'mo26',rtti:'T1',ld:'rekenen',type:'getal',q:'Een cilinder heeft een boring van 8,0 cm en een slag van 8,0 cm. Bereken het slagvolume in cm³. Rond af op een heel getal.',a:402,tol:1.5,eenheid:'cm³',uitleg:'Vs = π/4 · 8,0² · 8,0 = 0,785 · 64 · 8,0 ≈ 402 cm³.'},
 {id:'mo27',rtti:'T1',ld:'rekenen',type:'getal',q:'Een motor heeft een slagvolume Vs = 450 cm³ en een compressievolume Vc = 50 cm³. Bereken de compressieverhouding ε.',a:10,tol:0.05,uitleg:'ε = (Vs + Vc) : Vc = (450 + 50) : 50 = 10.'},
 {id:'mo28',rtti:'T2',ld:'rekenen',type:'getal',q:'Een viercilindermotor heeft per cilinder een slagvolume van 400 cm³. Hoe groot is de cilinderinhoud van de hele motor?',a:1600,tol:0,eenheid:'cm³',uitleg:'4 × 400 = 1600 cm³ (1,6 liter).'},

 /* ---------- storingen ---------- */
 {id:'mo29',rtti:'T1',ld:'storingen',type:'mc',q:'Een benzinemotor slaat niet aan. Er komt wel brandstof in de cilinder. Wat is een logische oorzaak?',opts:['De bougie geeft geen vonk.','De uitlaat is te lang.','Er zit te veel lucht in de banden.','De nokkenas draait te langzaam.'],a:0,uitleg:'Zonder vonk ontbrandt het mengsel niet.'},
 {id:'mo30',rtti:'T2',ld:'storingen',type:'mc',q:'Iemand tankt per ongeluk benzine in een dieselauto. Wat is het probleem?',opts:['Benzine smeert niet en ontbrandt niet goed bij compressie; de motor loopt slecht en kan beschadigen.','Benzine is te zwaar voor de tank.','De bougie raakt vervuild.','Er gebeurt niets.'],a:0,ftag:{2:'diesel'},uitleg:'Een diesel is gemaakt voor diesel. Benzine smeert de pomp niet en ontsteekt anders.'},
 {id:'mo31',rtti:'T2',ld:'storingen',type:'mc',q:'De zuigerveren zijn versleten. Wat merk je?',opts:['Minder vermogen en de motor verbruikt olie (blauwe rook).','De motor wordt sneller.','De kleppen gaan niet meer open.','De bougie vonkt niet meer.'],a:0,uitleg:'Bij lekkende zuigerveren ontsnapt druk en komt olie in de verbrandingsruimte.'},
 {id:'mo32',rtti:'T1',ld:'storingen',type:'mc',q:'Wat gebeurt er als een motor te weinig olie heeft?',opts:['Er ontstaat veel wrijving en slijtage; de motor kan vastlopen.','De motor gaat zuiniger rijden.','De uitlaat wordt koud.','De compressieverhouding stijgt.'],a:0,uitleg:'Olie smeert de bewegende delen. Zonder olie slijten ze snel en kan de motor vastlopen.'},
 {id:'bij1',rtti:"T1",ld:"beweging",type:"mc",q:"Waar blijft in een benzinemotor de energie die niet in beweging wordt omgezet?",opts:["vooral in warmte van de uitlaatgassen en het koelwater", "in de banden", "in de accu", "in de tank"],a:0,uitleg:"Ongeveer twee derde van de energie gaat als warmte verloren."},
 {id:'bij2',rtti:"T1",ld:"onderdelen",type:"mc",q:"Waar zit de bougie in een benzinemotor?",opts:["boven in de cilinderkop", "aan de krukas", "in de uitlaat", "onder in het carter"],a:0,uitleg:"De vonk ontstaat in de verbrandingsruimte."},
 {id:'bij3',rtti:"T2",ld:"slagen",type:"mc",q:"In een viertaktmotor gaat de zuiger omhoog en is de uitlaatklep open. Welke slag is dit?",opts:["de uitlaatslag", "de inlaatslag", "de compressieslag", "de arbeidsslag"],a:0,uitleg:"De zuiger duwt de verbrande gassen naar buiten."},
 {id:'bij4',rtti:"T2",ld:"kleppen",type:"mc",q:"De distributieriem breekt terwijl de motor draait. Wat kan er gebeuren?",opts:["De zuigers raken kleppen die open blijven staan.", "De motor gaat zuiniger lopen.", "De krukas stopt meteen zonder schade.", "De bougies geven extra vonken."],a:0,uitleg:"De nokkenas staat stil, maar de krukas draait nog door. Bij veel motoren geeft dat grote schade."},
 {id:'bij5',rtti:"T2",ld:"diesel",type:"mc",q:"Een oude dieselmotor start op een koude dag slecht. Welk onderdeel helpt bij het starten?",opts:["de gloeibougie", "de gewone bougie", "de carburateur", "de uitlaatklep"],a:0,uitleg:"De gloeibougie verwarmt de verbrandingsruimte. Een diesel heeft hete lucht nodig om te ontsteken."},
 {id:'bij6',rtti:"T1",ld:"tweetakt",type:"mc",q:"Waarom geeft een tweetaktmotor veel vermogen voor zijn gewicht?",opts:["Hij heeft elke omwenteling een arbeidsslag en weinig onderdelen.", "Hij heeft extra grote kleppen.", "Hij draait zonder brandstof.", "Hij heeft vier zuigers per cilinder."],a:0,uitleg:"Daarom zit hij in kettingzagen en bromfietsen."},
 {id:'bij7',rtti:"T1",ld:"rekenen",type:"getal",q:"Een motor heeft vier cilinders van elk 400 cm³ slagvolume. Hoe groot is de cilinderinhoud in liter?",reken:true,a:1.6,tol:0.016,eenheid:"L",uitleg:"4 × 400 = 1600 cm³ = 1,6 L."},
 {id:'bij8',rtti:"T2",ld:"storingen",type:"mc",q:"Een motor wordt veel te heet en er komt stoom uit. Wat doe je?",opts:["stoppen en laten afkoelen voordat je de dop opent", "de dop van de koeler direct openen", "sneller gaan rijden", "koud water over de motor gooien"],a:0,uitleg:"In het koelsysteem staat heet water onder druk. Dat kan eruit spuiten."}
 ]
});
})();
