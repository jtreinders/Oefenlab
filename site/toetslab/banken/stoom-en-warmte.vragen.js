/* Vragenbank: Stoom en warmte (techniek)
   Eigen vragen bij het lab Stoom en warmte (techniek/stoomlab/): warmtemotoren, stoom en kookpunt, de stoommachine,
   vulling en expansie, dode punt en vliegwiel, de condensor, arbeid W = p · ΔV, de Stirlingmotor,
   rendement en Carnot, en de stoomturbine in een centrale. 1 bar · 1 L = 100 J. Velden: zie banken/LEESMIJ.txt. */
(function(){
const LAB=['../techniek/stoomlab/#uitleg','Oefen dit bij Stoom en warmte'];

TOETSLAB.add({
 id:'stoom-en-warmte', vak:'techniek', titel:'Stoom en warmte', jaren:[3,4], niveaus:['vmbo-gt','havo'],
 omschrijving:'De stoommachine, de Stirlingmotor en de stoomturbine: van warmte naar arbeid, druk en kookpunt, arbeid en rendement.',
 foutsoorten:{
  kelvin:{t:'Je rekent met graden Celsius in plaats van kelvin',tip:'In de formule van Carnot moeten de temperaturen in kelvin: T = t + 273.'},
  eenheid:{t:'Je vergeet bar en liter om te rekenen',tip:'1 bar · 1 L = 10⁵ Pa · 10⁻³ m³ = 100 J.'},
 },
 leerdoelen:[
  {id:'warmtemotor',t:'Je kunt uitleggen dat een warmtemotor een deel van de warmte omzet in arbeid en de rest afstaat: Qin = W + Quit.',lab:LAB},
  {id:'stoom',t:'Je kunt uitleggen wat er met water gebeurt in een ketel en hoe het kookpunt van de druk afhangt.',lab:LAB},
  {id:'stoommachine',t:'Je kunt de onderdelen van een stoommachine noemen en uitleggen hoe hij werkt.',lab:LAB},
  {id:'vulling',t:'Je kunt vulling, expansie, het dode punt en de condensor uitleggen.',lab:LAB},
  {id:'arbeid',t:'Je kunt de arbeid berekenen met W = p · ΔV en aflezen in een pV-diagram.',lab:LAB},
  {id:'stirling',t:'Je kunt uitleggen hoe een Stirlingmotor werkt.',lab:LAB},
  {id:'rendement',t:'Je kunt het rendement en het Carnot-rendement berekenen.',lab:LAB},
  {id:'centrale',t:'Je kunt uitleggen hoe een stoomturbine in een centrale elektrische energie levert.',lab:LAB},
 ],
 vragen:[
 /* ---------- warmtemotor ---------- */
 {id:'sw01',rtti:'R',ld:'warmtemotor',type:'mc',q:'Wat doet een warmtemotor?',opts:['Hij zet een deel van de warmte om in arbeid (beweging).','Hij maakt warmte uit niets.','Hij zet alle warmte om in arbeid.','Hij koelt iets af zonder energie.'],a:0,uitleg:'Er gaat altijd ook warmte naar iets kouds, zoals koelwater of de buitenlucht.'},
 {id:'sw02',rtti:'T1',ld:'warmtemotor',type:'getal',q:'Een warmtemotor krijgt 500 J warmte en levert 150 J arbeid. Hoeveel warmte staat hij af aan de koude kant (in J)?',a:350,tol:0.5,eenheid:'J',uitleg:'Qin = W + Quit, dus Quit = 500 − 150 = 350 J.'},
 {id:'sw03',rtti:'T1',ld:'warmtemotor',type:'mc',q:'Waarom heeft elke warmtemotor iets kouds nodig, zoals koelwater of de buitenlucht?',opts:['Er moet altijd warmte weg naar iets kouds; anders levert hij geen arbeid.','Om roest te voorkomen.','Om de brandstof te bewaren.','Dat is niet nodig.'],a:0,uitleg:'Warmte stroomt van heet naar koud. Alleen onderweg kan een motor er een deel van als arbeid uithalen.'},

 /* ---------- stoom ---------- */
 {id:'sw04',rtti:'R',ld:'stoom',type:'mc',q:'Hoeveel keer zo veel ruimte neemt stoom van 1 bar ongeveer in als het water waar hij uit komt?',opts:['ongeveer 1700 keer','ongeveer 2 keer','ongeveer 17 keer','ongeveer 17 000 keer'],a:0,uitleg:'1 g water wordt bij 1 bar ongeveer 1,67 L stoom.'},
 {id:'sw05',rtti:'T1',ld:'stoom',type:'mc',q:'Wat gebeurt er met het kookpunt van water als de druk in de ketel stijgt?',opts:['Het kookpunt stijgt.','Het kookpunt daalt.','Het kookpunt blijft 100 °C.','Het water kookt niet meer.'],a:0,uitleg:'Bij 1 bar kookt water bij 100 °C, bij 8 bar pas bij ongeveer 170 °C.'},
 {id:'sw06',rtti:'T1',ld:'stoom',type:'mc',q:'Waarvoor dient de veiligheidsklep op een stoomketel?',opts:['Hij laat stoom ontsnappen als de druk te hoog wordt, zodat de ketel niet ontploft.','Hij laat water in de ketel.','Hij meet de temperatuur.','Hij regelt de snelheid van de machine.'],a:0,uitleg:'Een gewicht aan een hefboom houdt de klep dicht tot de stoom hard genoeg duwt.'},

 /* ---------- stoommachine ---------- */
 {id:'sw07',rtti:'R',ld:'stoommachine',type:'koppel',q:'Koppel het onderdeel van de stoommachine aan zijn taak.',paren:[['schuif','stuurt de stoom naar de goede kant van de zuiger'],['drijfstang','brengt de beweging naar de kruk'],['vliegwiel','houdt de draaiing gelijkmatig'],['manometer','laat de druk zien']],p:3,uitleg:'Ketel → schuifkast → zuiger → kruishoofd → drijfstang → krukas met vliegwiel.'},
 {id:'sw08',rtti:'T1',ld:'stoommachine',type:'mc',q:'Wat betekent dubbelwerkend bij een stoommachine?',opts:['De stoom duwt afwisselend aan beide kanten van de zuiger.','Er zijn twee ketels.','De machine draait twee keer zo snel.','Er zijn twee vliegwielen.'],a:0,uitleg:'Zo levert hij twee arbeidsslagen per omwenteling.'},
 {id:'sw09',rtti:'T2',ld:'stoommachine',type:'mc',q:'Wat beweegt de schuif heen en weer?',opts:['de excentriek op de as','de veiligheidsklep','de manometer','de stoom in de ketel'],a:0,uitleg:'De excentriek is een schijf die niet in het midden van de as zit. Hij loopt ongeveer een kwart omwenteling vóór op de kruk.'},

 /* ---------- vulling ---------- */
 {id:'sw10',rtti:'R',ld:'vulling',type:'mc',q:'Wat is de vulling bij een stoommachine?',opts:['Het deel van de slag waarin verse stoom binnenstroomt.','De hoeveelheid water in de ketel.','De olie in de cilinder.','De kolen in de vuurhaard.'],a:0,uitleg:'Daarna sluit de schuif en zet de stoom uit: de expansie.'},
 {id:'sw11',rtti:'T1',ld:'vulling',type:'mc',q:'Wat doet het vliegwiel bij het dode punt?',opts:['Het draait door en neemt de kruk mee over het dode punt.','Het remt de machine af.','Het laat stoom ontsnappen.','Het koelt de stoom.'],a:0,uitleg:'In het dode punt kan de stoom de kruk niet laten draaien. Het zware vliegwiel helpt erover.'},
 {id:'sw12',rtti:'T2',ld:'vulling',type:'mc',q:'Waarom levert een stoommachine met een condensor meer arbeid?',opts:['Achter de zuiger is de druk lager dan de buitenlucht, dus het drukverschil is groter.','De stoom wordt heter.','De ketel wordt groter.','De zuiger wordt lichter.'],a:0,uitleg:'De condensor koelt de stoom tot water. Daardoor daalt de druk achter de zuiger en wordt de lus in het pV-diagram groter.'},

 /* ---------- arbeid ---------- */
 {id:'sw13',rtti:'R',ld:'arbeid',type:'mc',q:'Met welke formule bereken je de arbeid van stoom die met een vaste druk een zuiger wegduwt?',opts:['W = p · ΔV','W = p / ΔV','W = m · g','W = F / A'],a:0,uitleg:'Met p in Pa en ΔV in m³ krijg je joule.'},
 {id:'sw14',rtti:'T1',ld:'arbeid',type:'getal',q:'Stoom van 4 bar duwt een zuiger weg. Het volume neemt 2 L toe. Bereken de arbeid in J.',a:800,tol:1,eenheid:'J',ftag:'eenheid',uitleg:'1 bar · 1 L = 100 J, dus 4 × 2 × 100 = 800 J.'},
 {id:'sw15',rtti:'T2',ld:'arbeid',type:'mc',q:'Waar lees je in een pV-diagram de arbeid van één kringloop af?',opts:['de oppervlakte binnen de lus','de hoogste druk','het grootste volume','de lengte van de lijn'],a:0,uitleg:'De arbeid is de oppervlakte onder de lijn; bij een kringloop de oppervlakte binnen de lus.'},

 /* ---------- stirling ---------- */
 {id:'sw16',rtti:'R',ld:'stirling',type:'mc',q:'Wat is bijzonder aan het gas in een Stirlingmotor?',opts:['Het blijft altijd in de motor; de motor wordt van buiten verwarmd.','Het wordt elke slag ververst.','Het verbrandt in de cilinder.','Het is altijd stoom.'],a:0,uitleg:'Een Stirlingmotor heeft een vaste hoeveelheid gas. De warmte komt van buiten: een brander, de zon of iets anders heets.'},
 {id:'sw17',rtti:'T1',ld:'stirling',type:'mc',q:'Waarom levert een Stirlingmotor netto arbeid?',opts:['Het hete gas zet uit met een hoge druk; het koude gas samenpersen kost minder.','Het gas wordt steeds meer.','De zuigers zijn van verschillend metaal.','Hij gebruikt elektriciteit.'],a:0,uitleg:'Uitzetten (heet) levert meer arbeid dan samenpersen (koud) kost.'},
 {id:'sw18',rtti:'T2',ld:'stirling',type:'mc',q:'Wat doet de regenerator in een Stirlingmotor?',opts:['Hij bewaart warmte van het gas dat afkoelt en geeft die terug als het gas weer opwarmt.','Hij maakt het gas schoon.','Hij laat nieuw gas binnen.','Hij smeert de zuigers.'],a:0,uitleg:'Zo hoeft er minder warmte van buiten bij en stijgt het rendement.'},

 /* ---------- rendement ---------- */
 {id:'sw19',rtti:'R',ld:'rendement',type:'getal',q:'Een motor krijgt 2000 J warmte en levert 500 J arbeid. Bereken het rendement in procent.',a:25,tol:0.1,eenheid:'%',uitleg:'η = W / Qin × 100% = 500 / 2000 × 100% = 25%.'},
 {id:'sw20',rtti:'T1',ld:'rendement',type:'getal',q:'De hete kant van een motor is 527 °C, de koude kant 27 °C. Bereken het Carnot-rendement in procent.',a:62.5,tol:0.6,eenheid:'%',ftag:'kelvin',uitleg:'Th = 800 K en Tk = 300 K. ηmax = 1 − 300 / 800 = 0,625 ≈ 63%.'},
 {id:'sw21',rtti:'T2',ld:'rendement',type:'mc',q:'Hoe kun je het maximale (Carnot-)rendement van een warmtemotor verhogen?',opts:['De hete kant heter maken of de koude kant kouder.','De motor groter maken.','Meer zuigers gebruiken.','De motor sneller laten draaien.'],a:0,uitleg:'ηmax = 1 − Tk / Th: hoe groter het verschil tussen heet en koud, hoe hoger.'},

 /* ---------- centrale ---------- */
 {id:'sw22',rtti:'R',ld:'centrale',type:'mc',q:'Welk onderdeel van een centrale wordt door de turbine aangedreven?',opts:['de generator','de condensor','de koeltoren','de pomp'],a:0,uitleg:'Stoom zet de turbine in beweging. De turbine drijft de generator aan, die elektrische energie levert.'},
 {id:'sw23',rtti:'T1',ld:'centrale',type:'mc',q:'Wat gebeurt er in de condensor van een centrale?',opts:['De stoom wordt weer water.','Het water wordt stoom.','De spanning wordt hoger.','De brandstof verbrandt.'],a:0,uitleg:'De pomp brengt het water terug naar de ketel. De warmte gaat met koelwater naar een rivier of koeltoren.'},
 {id:'sw24',rtti:'T2',ld:'centrale',type:'mc',q:'Waarom moet ook een perfecte centrale veel warmte kwijt aan koelwater?',opts:['Een warmtemotor kan nooit alle warmte omzetten in arbeid; dat zegt het Carnot-rendement.','Omdat de turbine lekt.','Omdat de generator te klein is.','Dat hoeft bij een perfecte centrale niet.'],a:0,uitleg:'Ook bij het maximale rendement gaat een deel van de warmte naar de koude kant.'},
 {id:'bij1',rtti:"T1",ld:"warmtemotor",type:"mc",q:"Welke van deze machines is een warmtemotor?",opts:["een benzinemotor", "een fietsdynamo", "een elektrische kachel", "een windmolen"],a:0,uitleg:"Een warmtemotor zet een deel van de toegevoerde warmte om in arbeid."},
 {id:'bij2',rtti:"T2",ld:"warmtemotor",type:"mc",q:"Een uitvinder zegt dat een motor alle warmte omzet in arbeid, zonder restwarmte. Wat klopt?",opts:["Dat kan niet: er gaat altijd warmte naar de koude kant.", "Dat kan als de motor groot genoeg is.", "Dat kan alleen met stoom.", "Dat kan als er geen wrijving is."],a:0,uitleg:"Ook zonder wrijving is het rendement hoogstens het Carnot-rendement."},
 {id:'bij3',rtti:"T1",ld:"stoom",type:"mc",q:"Waarom kan stoom een zuiger wegduwen?",opts:["Stoom wil veel meer ruimte innemen dan het water en geeft druk.", "Stoom is zwaarder dan water.", "Stoom trekt aan de zuiger.", "Stoom is magnetisch."],a:0,uitleg:"In een afgesloten ketel loopt de druk daardoor op."},
 {id:'bij4',rtti:"T2",ld:"stoom",type:"mc",q:"In een snelkookpan wordt eten sneller gaar. Waarom?",opts:["Door de hogere druk kookt het water bij ongeveer 120 °C.", "Het water kookt bij een lagere temperatuur.", "Er zit geen water in de pan.", "De pan maakt zelf warmte."],a:0,uitleg:"In een stoomketel werkt hetzelfde: hoe hoger de druk, hoe hoger het kookpunt."},
 {id:'bij5',rtti:"T1",ld:"stoommachine",type:"mc",q:"Wat doet de drijfstang van een stoommachine?",opts:["Hij verbindt de zuiger met de kruk van het wiel.", "Hij maakt het water warm.", "Hij opent de veiligheidsklep.", "Hij meet de druk."],a:0,uitleg:"Zo wordt de heen-en-weerbeweging een draaibeweging."},
 {id:'bij6',rtti:"T2",ld:"stoommachine",type:"mc",q:"De schuif blijft vastzitten in één stand. Wat gebeurt er met de machine?",opts:["De zuiger gaat naar één kant en blijft daar.", "De machine draait sneller.", "De machine draait gewoon door.", "De ketel koelt direct af."],a:0,uitleg:"De stoom komt dan steeds aan dezelfde kant van de zuiger binnen."},
 {id:'bij7',rtti:"T1",ld:"vulling",type:"mc",q:"Wat doet de stoom in de cilinder nadat de schuif de toevoer heeft gesloten?",opts:["Hij zet uit en duwt de zuiger verder, terwijl de druk daalt.", "Hij verdwijnt meteen.", "Hij wordt direct ijs.", "Hij stroomt terug naar de ketel."],a:0,uitleg:"Zo haal je meer arbeid uit dezelfde stoom."},
 {id:'bij8',rtti:"T2",ld:"vulling",type:"mc",q:"Een machinist maakt de vulling groter om een zware trein op gang te brengen. Wat is het nadeel?",opts:["Het stoomverbruik per arbeid wordt groter.", "De kracht wordt kleiner.", "De trein kan niet remmen.", "De ketel krijgt te veel water."],a:0,uitleg:"De stoom gaat met een hogere druk de schoorsteen uit en is minder goed gebruikt."},
 {id:'bij9',rtti:"T1",ld:"arbeid",type:"getal",q:"Stoom duwt met een vaste kracht van 3000 N een zuiger 0,4 m weg. Hoeveel arbeid levert de stoom?",reken:true,a:1200,tol:12,eenheid:"J",uitleg:"W = F · s = 3000 × 0,4 = 1200 J."},
 {id:'bij10',rtti:"T2",ld:"arbeid",type:"getal",q:"Gas met een vaste druk van 200 000 Pa zet uit van 0,003 m³ naar 0,008 m³. Bereken de arbeid.",reken:true,a:1000,tol:10,eenheid:"J",fouten:[[1600, "Gebruik de toename van het volume, niet het eindvolume."]],uitleg:"W = p · ΔV = 200 000 × 0,005 = 1000 J."},
 {id:'bij11',rtti:"T1",ld:"stirling",type:"mc",q:"Waar komt bij een stirlingmotor de warmte vandaan?",opts:["van buiten de cilinder, bijvoorbeeld een vlam of de zon", "van een explosie in de cilinder", "van de wrijving van de zuiger", "van een bougie"],a:0,uitleg:"Daarom kan hij op bijna elke warmtebron lopen en is hij stil."},
 {id:'bij12',rtti:"T2",ld:"stirling",type:"mc",q:"Je zet een kleine stirlingmotor op een kop hete thee. Na een tijd stopt hij. Waarom?",opts:["Het temperatuurverschil tussen onder en boven is te klein geworden.", "Het gas is op.", "De thee is verdampt tot gas in de motor.", "De zuiger is gesmolten."],a:0,uitleg:"De thee koelt af en de bovenplaat wordt warm. Zonder temperatuurverschil is er geen arbeid."},
 {id:'bij13',rtti:"T1",ld:"rendement",type:"getal",q:"Een motor heeft een rendement van 30% en krijgt 4000 J warmte. Hoeveel arbeid levert hij?",reken:true,a:1200,tol:12,eenheid:"J",uitleg:"0,30 × 4000 = 1200 J."},
 {id:'bij14',rtti:"T2",ld:"rendement",type:"getal",q:"De hete kant van een motor is 400 K en de koude kant 300 K. Bereken het Carnot-rendement in procent.",reken:true,a:25,tol:0.25,eenheid:"%",uitleg:"1 − 300 / 400 = 0,25, dus 25%."},
 {id:'bij15',rtti:"T1",ld:"centrale",type:"mc",q:"Welke energieomzettingen zijn er in een gascentrale?",opts:["chemische energie → warmte → beweging → elektriciteit", "elektriciteit → warmte → gas", "beweging → chemische energie → licht", "licht → elektriciteit → warmte"],a:0,uitleg:"De ketel, de turbine en de generator doen elk één stap."},
 {id:'bij16',rtti:"T2",ld:"centrale",type:"mc",q:"Waarom staat een centrale vaak aan een rivier of aan zee?",opts:["Daar is veel koelwater voor de condensor.", "Daar is de stroom goedkoper.", "Het water wordt als brandstof gebruikt.", "De stoom komt uit de rivier."],a:0,uitleg:"Zonder genoeg koelwater is een koeltoren nodig."}
 ]
});
})();
