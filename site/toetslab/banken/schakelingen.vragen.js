/* Vragenbank: Schakelingen (natuurkunde/NaSk, onderbouw en bovenbouw vmbo)
   Eigen vragen bij Schakelingen bouwen (natuurkunde/schakelingenlab/schakelingenlab.html) en het
   Practicum elektriciteit (natuurkunde/schakelingenlab/practicum.html): schema's, gesloten kring, serie en parallel,
   schakelaars, meten met A- en V-meter, stroom en spanning in serie en parallel, rekenen en sensoren.
   Het bouwen zelf oefen je in de labs. Velden: zie banken/LEESMIJ.txt. */
(function(){
const BOUW=['../natuurkunde/schakelingenlab/schakelingenlab.html','Probeer het uit in Schakelingen bouwen'];
const PRAC=['../natuurkunde/schakelingenlab/practicum.html','Oefen dit in het Practicum elektriciteit'];

TOETSLAB.add({
 id:'schakelingen', vak:'natuurkunde', titel:'Schakelingen', jaren:[2,3,4], niveaus:['vmbo-bk','vmbo-gt','havo'],
 omschrijving:'Schakelschema’s, serie en parallel, schakelaars, meten met stroom- en spanningsmeter, U = I · R, P = U · I en sensoren.',
 foutsoorten:{
  meter:{t:'Je sluit een meter verkeerd aan',tip:'Een stroommeter (A) zet je in serie, in de kring. Een spanningsmeter (V) zet je parallel, over het onderdeel.'},
  serpar:{t:'Je haalt serie en parallel door elkaar',tip:'Serie: één route, de stroom is overal gelijk en de spanning wordt verdeeld. Parallel: meer routes, de spanning is gelijk en de stroom wordt verdeeld.'},
 },
 leerdoelen:[
  {id:'symbolen',t:'Je kunt de symbolen in een schakelschema herkennen en een schakeling volgens een schema bouwen.',lab:BOUW},
  {id:'kring',t:'Je kunt uitleggen dat er alleen stroom loopt in een gesloten kring.',lab:BOUW},
  {id:'serieparallel',t:'Je kunt een serieschakeling en een parallelschakeling herkennen en hun eigenschappen noemen.',lab:BOUW},
  {id:'schakelaars',t:'Je kunt een schakeling ontwerpen die aan eisen voldoet, zoals twee lampjes met één schakelaar.',lab:PRAC},
  {id:'meten',t:'Je kunt een stroommeter en een spanningsmeter goed aansluiten en aflezen.',lab:PRAC},
  {id:'verdeling',t:'Je kunt uitleggen hoe stroom en spanning zich verdelen in serie en parallel.',lab:PRAC},
  {id:'rekenen',t:'Je kunt rekenen met R = U / I en P = U · I.',lab:PRAC},
  {id:'sensoren',t:'Je kunt uitleggen hoe een LDR, een NTC en een relais werken in een schakeling.',lab:BOUW},
 ],
 vragen:[
 /* ---------- symbolen ---------- */
 {id:'sc01',rtti:'R',ld:'symbolen',type:'koppel',q:'Koppel het symbool aan het onderdeel.',paren:[['cirkel met een kruis erin','lampje'],['cirkel met een A erin','stroommeter'],['cirkel met een V erin','spanningsmeter'],['rechthoekje','weerstand']],p:3,uitleg:'Lampje: ⊗. Stroommeter: Ⓐ. Spanningsmeter: Ⓥ. Weerstand: een rechthoekje.'},
 {id:'sc02',rtti:'R',ld:'symbolen',type:'mc',q:'Hoe teken je een batterij in een schakelschema?',opts:['Een lange en een korte streep naast elkaar.','Een cirkel met een kruis.','Een rechthoekje.','Een zigzaglijn met een pijl.'],a:0,uitleg:'De lange streep is de pluspool, de korte streep de minpool.'},
 {id:'sc03',rtti:'T1',ld:'symbolen',type:'mc',q:'Welke lijnen teken je in een schakelschema voor de snoeren?',opts:['rechte lijnen met hoeken van 90°','schuine, gebogen lijnen','stippellijnen','die teken je niet'],a:0,uitleg:'Een schema is netjes en overzichtelijk: rechte lijnen, alleen hoeken van 90°.'},
 {id:'sc04',rtti:'T1',ld:'symbolen',type:'mc',q:'Wat is het verschil tussen een schakelschema en een tekening van de echte schakeling?',opts:['Een schema gebruikt vaste symbolen en laat alleen de verbindingen zien.','Een schema is altijd groter.','Een schema heeft geen batterij.','Er is geen verschil.'],a:0,uitleg:'In een schema gaat het om de verbindingen, niet om hoe de onderdelen er echt uitzien.'},

 /* ---------- kring ---------- */
 {id:'sc05',rtti:'R',ld:'kring',type:'mc',q:'Wanneer loopt er stroom door een lampje?',opts:['Als er een gesloten kring is van de pluspool, door het lampje, naar de minpool.','Als het lampje aan één pool vastzit.','Als de batterij vol is, ook zonder snoeren.','Als de schakelaar open staat.'],a:0,uitleg:'Stroom loopt alleen rond in een gesloten kring.'},
 {id:'sc06',rtti:'T1',ld:'kring',type:'mc',q:'Wat doet een schakelaar die open staat?',opts:['Hij onderbreekt de kring: er loopt geen stroom.','Hij laat extra stroom door.','Hij maakt de spanning groter.','Niets.'],a:0,uitleg:'Open = onderbroken kring. Dicht = gesloten kring.'},
 {id:'sc07',rtti:'T2',ld:'kring',type:'mc',q:'Wat is kortsluiting?',opts:['De stroom gaat via een draad zonder weerstand direct van + naar −; de stroom wordt heel groot.','Een snoer dat te kort is.','Een lampje dat te zwak brandt.','Een open schakelaar.'],a:0,uitleg:'Bij kortsluiting gaat de stroom buiten de lampjes om. Draden en batterij worden heet. Een zekering beschermt daartegen.'},
 {id:'sc08',rtti:'T1',ld:'kring',type:'jo',q:'Juist of onjuist?',rij:[['Een zekering smelt door als de stroom te groot wordt.',true],['Een lampje brandt ook als het maar aan één pool vastzit.',false],['Met een schakelaar kun je de kring openen en sluiten.',true]],p:3,uitleg:'Stroom heeft een gesloten kring nodig. Een zekering beschermt tegen een te grote stroom.'},

 /* ---------- serie en parallel ---------- */
 {id:'sc09',rtti:'R',ld:'serieparallel',type:'mc',q:'Drie lampjes staan achter elkaar in één kring. Hoe heet deze schakeling?',opts:['serieschakeling','parallelschakeling','kortsluiting','gemengde schakeling'],a:0,ftag:{1:'serpar'},uitleg:'Achter elkaar = in serie. Er is maar één route voor de stroom.'},
 {id:'sc10',rtti:'T1',ld:'serieparallel',type:'mc',q:'In een serieschakeling gaat één lampje kapot. Wat gebeurt er met de andere lampjes?',opts:['Die gaan ook uit.','Die blijven branden.','Die branden feller.','Alleen het volgende lampje gaat uit.'],a:0,ftag:{1:'serpar'},uitleg:'De enige route is onderbroken, dus er loopt nergens meer stroom.'},
 {id:'sc11',rtti:'T1',ld:'serieparallel',type:'mc',q:'Waarom zijn de lampen in een huis parallel geschakeld?',opts:['Dan kun je elke lamp los aan- en uitzetten, en krijgt elke lamp de volle spanning.','Dan zijn er minder snoeren nodig.','Dan gaan alle lampen tegelijk uit.','Dan is de stroom overal gelijk.'],a:0,ftag:{1:'serpar'},uitleg:'Parallel: elke lamp heeft een eigen route en dezelfde spanning.'},
 {id:'sc12',rtti:'T2',ld:'serieparallel',type:'mc',q:'Je zet een tweede lampje in serie met het eerste. Wat zie je?',opts:['Beide lampjes branden zwakker.','Beide branden even fel als eerst.','Het eerste lampje gaat uit.','Het eerste lampje brandt feller.'],a:0,ftag:{1:'serpar'},uitleg:'De spanning wordt verdeeld over twee lampjes. Elk lampje krijgt minder.'},

 /* ---------- schakelaars ---------- */
 {id:'sc13',rtti:'T1',ld:'schakelaars',type:'mc',q:'Twee lampjes moeten met één schakelaar tegelijk aan en uit. De lampjes staan parallel. Waar zet je de schakelaar?',opts:['In het deel van de kring waar de stroom van beide lampjes doorheen gaat.','In de tak van één lampje.','Parallel aan de batterij.','Het maakt niet uit.'],a:0,uitleg:'Zet de schakelaar vóór het splitsingspunt, bij de batterij. Dan onderbreekt hij beide takken.'},
 {id:'sc14',rtti:'T2',ld:'schakelaars',type:'mc',q:'Lampje 3 moet los van lampje 1 en 2 aan en uit kunnen. Wat is nodig?',opts:['Lampje 3 in een eigen parallelle tak, met een eigen schakelaar.','Lampje 3 in serie met lampje 1 en 2.','Geen schakelaar bij lampje 3.','Alle lampjes in serie met één schakelaar.'],a:0,uitleg:'Een eigen tak met een eigen schakelaar maakt een lampje onafhankelijk.'},
 {id:'sc15',rtti:'T2',ld:'schakelaars',type:'mc',q:'Een lamp mag alleen branden als schakelaar A én schakelaar B dicht zijn. Hoe zet je A en B?',opts:['in serie','parallel','A in serie en B parallel aan de lamp','dat kan niet'],a:0,uitleg:'In serie: de kring is pas gesloten als beide schakelaars dicht zijn (EN).'},
 {id:'sc16',rtti:'T2',ld:'schakelaars',type:'mc',q:'Een lamp moet branden als schakelaar A óf schakelaar B dicht is. Hoe zet je A en B?',opts:['parallel','in serie','allebei parallel aan de lamp','dat kan niet'],a:0,uitleg:'Parallel: één gesloten schakelaar is genoeg om de kring te sluiten (OF).'},

 /* ---------- meten ---------- */
 {id:'sc17',rtti:'R',ld:'meten',type:'mc',q:'Hoe sluit je een stroommeter aan?',opts:['In serie, in de kring.','Parallel, over het lampje.','Los van de schakeling.','Direct over de batterij.'],a:0,ftag:{1:'meter',3:'meter'},uitleg:'De stroom moet door de meter heen. Daarom zet je hem in serie.'},
 {id:'sc18',rtti:'R',ld:'meten',type:'mc',q:'Hoe sluit je een spanningsmeter aan om de spanning over een lampje te meten?',opts:['Parallel, met de draden aan beide kanten van het lampje.','In serie met het lampje.','Alleen aan de pluspool.','Tussen twee batterijen.'],a:0,ftag:{1:'meter'},uitleg:'Je meet het verschil tussen de twee kanten van het lampje: parallel.'},
 {id:'sc19',rtti:'T1',ld:'meten',type:'koppel',q:'Koppel de grootheid aan de eenheid.',paren:[['stroomsterkte','ampère (A)'],['spanning','volt (V)'],['weerstand','ohm (Ω)'],['vermogen','watt (W)']],p:3,uitleg:'I in A, U in V, R in Ω, P in W.'},
 {id:'sc20',rtti:'T2',ld:'meten',type:'mc',q:'Je zet per ongeluk een stroommeter parallel over een lampje. Wat gebeurt er?',opts:['Het lampje gaat (bijna) uit en er loopt een grote stroom door de meter.','Je meet gewoon de spanning.','Het lampje brandt feller.','Er gebeurt niets.'],a:0,ftag:{1:'meter'},uitleg:'Een stroommeter heeft bijna geen weerstand. Parallel over het lampje maakt hij bijna kortsluiting.'},

 /* ---------- verdeling ---------- */
 {id:'sc21',rtti:'T1',ld:'verdeling',type:'getal',q:'Twee gelijke lampjes staan in serie op een batterij van 6 V. Hoe groot is de spanning over één lampje?',a:3,tol:0,eenheid:'V',ftag:'serpar',uitleg:'In serie wordt de spanning verdeeld: 6 : 2 = 3 V.'},
 {id:'sc22',rtti:'T1',ld:'verdeling',type:'getal',q:'Twee lampjes staan parallel op een batterij van 4,5 V. Hoe groot is de spanning over één lampje?',a:4.5,tol:0,eenheid:'V',ftag:'serpar',uitleg:'Parallel is de spanning over elke tak gelijk aan die van de bron: 4,5 V.'},
 {id:'sc23',rtti:'T2',ld:'verdeling',type:'getal',q:'Door lampje 1 loopt 0,20 A en door lampje 2 loopt 0,30 A. Ze staan parallel. Hoe groot is de stroom bij de batterij?',a:0.5,tol:0.001,eenheid:'A',ftag:'serpar',uitleg:'Parallel tel je de stromen op: 0,20 + 0,30 = 0,50 A.'},
 {id:'sc24',rtti:'T2',ld:'verdeling',type:'mc',q:'In een serieschakeling meet je vóór het eerste lampje 0,25 A. Wat meet je na het laatste lampje?',opts:['0,25 A','minder dan 0,25 A','meer dan 0,25 A','0 A'],a:0,ftag:{1:'serpar'},uitleg:'In serie is de stroom overal even groot. Stroom raakt niet op in een lampje.'},

 /* ---------- rekenen ---------- */
 {id:'sc25',rtti:'T1',ld:'rekenen',type:'getal',q:'Over een lampje staat 6,0 V. Er loopt 0,30 A door. Bereken de weerstand.',a:20,tol:0.05,eenheid:'Ω',uitleg:'R = U / I = 6,0 : 0,30 = 20 Ω.'},
 {id:'sc26',rtti:'T1',ld:'rekenen',type:'getal',q:'Over een lampje staat 12 V. Er loopt 0,50 A door. Bereken het vermogen.',a:6,tol:0.01,eenheid:'W',uitleg:'P = U · I = 12 × 0,50 = 6,0 W.'},
 {id:'sc27',rtti:'T2',ld:'rekenen',type:'getal',q:'Een weerstand van 100 Ω staat op 4,5 V. Bereken de stroomsterkte.',a:0.045,tol:0.0005,eenheid:'A',uitleg:'I = U / R = 4,5 : 100 = 0,045 A.'},
 {id:'sc28',rtti:'T2',ld:'rekenen',type:'mc',q:'Je wilt de weerstand van een onbekende weerstand bepalen. Wat meet je?',opts:['De spanning over de weerstand en de stroom erdoor; dan R = U / I.','Alleen de spanning van de batterij.','Alleen de stroom bij de batterij.','De lengte van de snoeren.'],a:0,uitleg:'Met U en I bereken je R. Zo werkt de opdracht met de geheime weerstand in het practicum.'},

 /* ---------- sensoren ---------- */
 {id:'sc29',rtti:'R',ld:'sensoren',type:'mc',q:'Wat doet een LDR?',opts:['De weerstand wordt kleiner als er meer licht op valt.','De weerstand wordt groter als het warmer wordt.','Hij geeft licht als er stroom door gaat.','Hij laat stroom maar één kant op door.'],a:0,uitleg:'LDR = lichtgevoelige weerstand: veel licht, kleine weerstand.'},
 {id:'sc30',rtti:'R',ld:'sensoren',type:'mc',q:'Wat doet een NTC?',opts:['De weerstand wordt kleiner als hij warmer wordt.','De weerstand wordt groter als hij warmer wordt.','De weerstand hangt af van licht.','Hij is een schakelaar met een magneet.'],a:0,uitleg:'NTC: Negatieve Temperatuur-Coëfficiënt. Warmer betekent minder weerstand.'},
 {id:'sc31',rtti:'T1',ld:'sensoren',type:'mc',q:'Wat doet een relais?',opts:['Met een kleine stroom door een spoel schakel je een tweede kring aan of uit.','Het meet de stroom.','Het maakt de spanning hoger.','Het geeft licht in het donker.'],a:0,uitleg:'De spoel wordt een elektromagneet. Die trekt een schakelaar in de tweede kring dicht.'},
 {id:'sc32',rtti:'T2',ld:'sensoren',type:'mc',q:'Een nachtlampje moet aangaan als het donker wordt. Welke sensor gebruik je?',opts:['een LDR','een NTC','een zekering','een reedcontact'],a:0,uitleg:'Een LDR reageert op licht. Met een relais of transistor schakel je dan het lampje.'},
 {id:'bij1',rtti:"T1",ld:"symbolen",type:"mc",q:"Je ziet in een schema een rechthoekje met twee pijltjes die ernaartoe wijzen. Welk onderdeel is dit?",opts:["een LDR", "een lampje", "een zekering", "een spanningsmeter"],a:0,uitleg:"De pijltjes stellen licht voor dat op de weerstand valt."},
 {id:'bij2',rtti:"T2",ld:"kring",type:"mc",q:"Een lampje brandt niet. De batterij is vol en de snoeren zijn goed. Wat kan de oorzaak zijn?",opts:["De gloeidraad is kapot, dus de kring is open.", "De stroom is op bij het lampje.", "Het lampje staat te ver van de pluspool.", "Er zit te veel stroom in de batterij."],a:0,uitleg:"Ergens in de kring zit een onderbreking. Dan loopt er nergens stroom."},
 {id:'bij3',rtti:"R",ld:"serieparallel",type:"jo",q:"Juist of onjuist?",rij:[["In een serieschakeling is er maar één weg voor de stroom.", true], ["In een parallelschakeling heeft elk lampje een eigen kring.", true], ["In een parallelschakeling gaan alle lampjes uit als er één kapotgaat.", false]],p:2,uitleg:"De andere lampjes houden hun eigen weg naar de batterij."},
 {id:'bij4',rtti:"T2",ld:"schakelaars",type:"mc",q:"Een verwarming mag alleen aan als de thermostaat dicht is én het raam dicht is. Er zit een schakelaar op het raam. Hoe zet je de thermostaat en de raamschakelaar?",opts:["in serie", "parallel", "de raamschakelaar los van de kring", "dat maakt niet uit"],a:0,uitleg:"In serie moeten allebei de schakelaars dicht zijn. Zo werkt EN."},
 {id:'bij5',rtti:"T2",ld:"meten",type:"mc",q:"Een stroommeter staat op het bereik 10 A. De stroom is ongeveer 0,2 A. Wat kun je het best doen?",opts:["een kleiner bereik kiezen dat net groot genoeg is", "een groter bereik kiezen", "de meter parallel zetten", "de batterij omdraaien"],a:0,uitleg:"Op een passend bereik lees je nauwkeuriger af. Begin wel altijd op het grootste bereik."},
 {id:'bij6',rtti:"T1",ld:"verdeling",type:"getal",q:"Drie gelijke lampjes staan in serie op 9 V. Hoe groot is de spanning over één lampje?",a:3,tol:0.03,eenheid:"V",fouten:[[9, "Dat geldt bij een parallelschakeling."], [27, "De spanning wordt verdeeld, niet vermenigvuldigd."]],uitleg:"In serie wordt de spanning verdeeld: 9 : 3 = 3 V."},
 {id:'bij7',rtti:"T1",ld:"rekenen",type:"getal",q:"Een lampje van 3,0 W brandt op 6,0 V. Bereken de stroomsterkte.",a:0.5,tol:0.005,eenheid:"A",fouten:[[18, "Je vermenigvuldigde. Gebruik I = P / U."], [2, "Je deelde andersom."]],uitleg:"I = P / U = 3,0 / 6,0 = 0,50 A."},
 {id:'bij8',rtti:"R",ld:"sensoren",type:"koppel",q:"Waar reageert het onderdeel op? Koppel.",paren:[["LDR", "licht"], ["NTC", "temperatuur"], ["relais", "stroom door een spoel"]],p:2,extra:["geluid"],uitleg:"Een LDR en een NTC veranderen van weerstand. Een relais is een schakelaar die door een elektromagneet werkt."}
 ]
});
})();
