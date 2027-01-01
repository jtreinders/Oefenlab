/* Vragenbank: Besturen met een PLC (techniek)
   Eigen vragen bij het PLC-lab (techniek/plclab/): ingangen en uitgangen, maak- en verbreekcontacten,
   EN, OF en NIET in een contactplan, zelfhouding, de timer TON, een programma lezen en storingen
   zoeken met de LED's. Velden: zie banken/LEESMIJ.txt. */
(function(){
const LAB=['../techniek/plclab/#uitleg','Oefen dit in het PLC-lab'];

TOETSLAB.add({
 id:'plc', vak:'techniek', titel:'Besturen met een PLC', jaren:[3,4], niveaus:['vmbo-gt','havo'],
 omschrijving:'Een transportband, een tank met pomp en een pers met een PLC: ingangen, uitgangen, contactplan, zelfhouding, timers en storingen.',
 foutsoorten:{
  contact:{t:'Je haalt de knop en het contact in het programma door elkaar',tip:'Kijk eerst naar het ingangssignaal (0 of 1). Een maakcontact | | in het programma is dicht bij 1, een verbreekcontact |/| is dicht bij 0.'},
 },
 leerdoelen:[
  {id:'io',t:'Je kunt zeggen of een onderdeel een ingang of een uitgang van de PLC is.',lab:LAB},
  {id:'contact',t:'Je kunt bepalen of een maak- of verbreekcontact in het programma geleidt.',lab:LAB},
  {id:'logica',t:'Je kunt EN, OF en NIET herkennen in een contactplan (serie, parallel, verbreekcontact).',lab:LAB},
  {id:'zelfhouding',t:'Je kunt uitleggen hoe een zelfhouding een motor aan houdt na het loslaten van de startknop.',lab:LAB},
  {id:'timer',t:'Je kunt uitleggen hoe een inschakelvertraging (TON) werkt.',lab:LAB},
  {id:'lezen',t:'Je kunt in een programma aflezen welke uitgangen aan zijn bij gegeven ingangen.',lab:LAB},
  {id:'storing',t:'Je kunt met de LED\'s van de ingangen en uitgangen een storing zoeken.',lab:LAB},
 ],
 vragen:[
 /* ---------- io ---------- */
 {id:'pl01',rtti:'R',ld:'io',type:'mm',q:'Welke onderdelen zijn ingangen van de PLC? Kies alle goede antwoorden.',opts:['startknop','fotocel','niveausensor','motor van de band','lamp','pomp'],a:[0,1,2],uitleg:'Een ingang geeft een signaal aan de PLC (drukken, voelen, meten). Een uitgang doet iets (bewegen, licht).'},
 {id:'pl02',rtti:'R',ld:'io',type:'mc',q:'Is een zoemer een ingang of een uitgang van de PLC?',opts:['een uitgang','een ingang','allebei','geen van beide'],a:0,uitleg:'De zoemer maakt geluid: hij doet iets. Dat is een uitgang.'},
 {id:'pl03',rtti:'T1',ld:'io',type:'koppel',q:'Koppel elk onderdeel aan ingang of uitgang.',paren:[['lichtscherm van de pers','ingang'],['pers omlaag','uitgang']],uitleg:'Het lichtscherm voelt of er iemand in de weg staat. De pers beweegt.'},

 /* ---------- contact ---------- */
 {id:'pl04',rtti:'R',ld:'contact',type:'mc',q:'Het ingangssignaal is 1. Geleidt een maakcontact | | in het programma?',opts:['ja','nee','alleen als de timer af is','dat hangt af van de uitgang'],a:0,ftag:{1:'contact'},uitleg:'Een maakcontact in het programma is dicht als de ingang 1 is.'},
 {id:'pl05',rtti:'T1',ld:'contact',type:'mc',q:'Het ingangssignaal is 1. Geleidt een verbreekcontact |/| in het programma?',opts:['nee','ja','alleen bij een zelfhouding','alleen als de uitgang 1 is'],a:0,ftag:{1:'contact'},uitleg:'Een verbreekcontact in het programma is dicht bij 0 en open bij 1.'},
 {id:'pl06',rtti:'T2',ld:'contact',type:'mc',q:'De stopknop is als verbreekcontact (NC) aangesloten. Hij is niet ingedrukt. Wat ziet de PLC op die ingang?',opts:['een 1: in rust loopt er stroom naar de ingang','een 0: de knop is niet ingedrukt','een 1, maar alleen als de motor draait','dat kan de PLC niet zien'],a:0,ftag:{1:'contact'},uitleg:'Een verbreekcontact is in rust gesloten. Er loopt stroom, dus de ingang is 1. Indrukken maakt de ingang 0.'},
 {id:'pl07',rtti:'I',ld:'contact',type:'mc',q:'Waarom sluit je een stopknop aan als verbreekcontact (NC)?',opts:['Bij een draadbreuk wordt de ingang 0 en stopt de machine, net als bij indrukken. Dat is veilig.','Een verbreekcontact is goedkoper.','Dan hoeft de PLC geen programma te hebben.','Dan kun je de machine niet meer stoppen.'],a:0,uitleg:'Een kapotte draad geeft hetzelfde signaal als een ingedrukte stopknop. De machine stopt dus vanzelf.'},

 /* ---------- logica ---------- */
 {id:'pl08',rtti:'R',ld:'logica',type:'koppel',q:'Koppel de schakeling aan de logische functie.',paren:[['twee maakcontacten in serie','EN'],['twee maakcontacten parallel','OF'],['één verbreekcontact','NIET']],uitleg:'Serie: alle contacten moeten dicht. Parallel: één tak is genoeg. Een verbreekcontact keert het signaal om.'},
 {id:'pl09',rtti:'T1',ld:'logica',type:'mc',q:'De pers mag alleen omlaag als knop links én knop rechts zijn ingedrukt. Hoe zet je de twee maakcontacten in het programma?',opts:['in serie','parallel','als verbreekcontacten parallel','één van de twee is genoeg'],a:0,uitleg:'EN = serie. De stroom moet door beide contacten.'},
 {id:'pl10',rtti:'T1',ld:'logica',type:'jo',q:'Juist of onjuist? Twee maakcontacten staan parallel, de ingangen zijn A en B.',rij:[['A = 1 en B = 0: de uitgang is aan.',true],['A = 0 en B = 0: de uitgang is aan.',false],['A = 1 en B = 1: de uitgang is aan.',true]],p:2,uitleg:'Parallel is OF: de uitgang is aan als minstens één ingang 1 is.'},

 /* ---------- zelfhouding ---------- */
 {id:'pl11',rtti:'R',ld:'zelfhouding',type:'mc',q:'Wat is een zelfhouding?',opts:['Een contact van de uitgang zelf, parallel aan de startknop, dat de uitgang aan houdt.','Een knop die vastklikt als je hem indrukt.','Een timer die de motor na een tijd uitzet.','Een sensor die meet of de motor draait.'],a:0,uitleg:'Na het loslaten van start loopt de stroom via het contact Q0.0 van de motor zelf. Zo blijft hij aan.'},
 {id:'pl12',rtti:'T1',ld:'zelfhouding',type:'mc',q:'Een band met zelfhouding draait. De fotocel ziet een pakket en verbreekt de zelfhouding. Daarna is het pakket weg. Wat doet de band?',opts:['Hij blijft uit tot je weer op start drukt.','Hij gaat vanzelf weer aan.','Hij draait achteruit.','Hij stopt pas als je op stop drukt.'],a:0,uitleg:'De zelfhouding is verbroken. Alleen een nieuwe start zet de motor weer aan.'},
 {id:'pl13',rtti:'T2',ld:'zelfhouding',type:'mc',q:'In een programma met zelfhouding staat het stopcontact verkeerd: parallel aan de start in plaats van in serie. Wat gebeurt er?',opts:['De motor gaat aan zonder start en de stopknop werkt niet.','Alles werkt gewoon.','De motor gaat nooit aan.','De motor stopt na een paar seconden.'],a:0,uitleg:'De stop moet in serie: dan onderbreekt hij de hele tak. Parallel maakt hij juist een extra weg voor de stroom.'},

 /* ---------- timer ---------- */
 {id:'pl14',rtti:'R',ld:'timer',type:'mc',q:'Wat doet een TON-timer?',opts:['De uitgang van de timer wordt pas 1 als de ingang een ingestelde tijd 1 is.','De uitgang gaat meteen aan en na een tijd uit.','De timer telt hoe vaak je op een knop drukt.','De timer onthoudt de tijd als de ingang 0 wordt.'],a:0,uitleg:'TON = inschakelvertraging. Na de ingestelde tijd wordt de timer 1.'},
 {id:'pl15',rtti:'T1',ld:'timer',type:'mc',q:'Een TON van 3 s telt. Na 2 s wordt de ingang even 0 en dan weer 1. Wat doet de timer?',opts:['Hij begint weer helemaal opnieuw bij 0.','Hij telt door vanaf 2 s.','Hij is meteen af.','Hij stopt voorgoed.'],a:0,uitleg:'Een TON onthoudt niets als de ingang 0 wordt.'},
 {id:'pl16',rtti:'T2',ld:'timer',type:'mc',q:'Bij de pers met tweehandsbediening start T1 (0,5 s) bij de eerste knop. In het programma staat een verbreekcontact van T1. Waarom?',opts:['De pers mag alleen starten als je de tweede knop binnen 0,5 s indrukt.','De pers gaat na 0,5 s vanzelf omlaag.','De pers stopt na 0,5 s.','Dan hoef je maar één knop in te drukken.'],a:0,uitleg:'Is T1 af, dan opent het verbreekcontact. Dan helpt de tweede knop niet meer. Zo kun je één knop niet vastzetten.'},

 /* ---------- lezen ---------- */
 {id:'pl17',rtti:'T1',ld:'lezen',type:'mc',q:'Een regel in het programma: maakcontact I0.0 in serie met verbreekcontact I0.1, naar uitgang Q0.0. I0.0 = 1 en I0.1 = 0. Is Q0.0 aan?',opts:['ja','nee','alleen met zelfhouding','dat valt niet te zeggen'],a:0,ftag:{1:'contact'},uitleg:'I0.0 = 1: het maakcontact is dicht. I0.1 = 0: het verbreekcontact is ook dicht. Q0.0 is aan.'},
 {id:'pl18',rtti:'T1',ld:'lezen',type:'mc',q:'Een regel in een PLC-programma: maakcontact I0.0 in serie met verbreekcontact I0.1, naar Q0.0. Nu is I0.0 = 1 en I0.1 = 1. Is Q0.0 aan?',opts:['nee','ja','alleen na 3 seconden','alleen als I0.0 ook 0 is'],a:0,ftag:{1:'contact'},uitleg:'I0.1 = 1 opent het verbreekcontact. De stroom kan niet door: Q0.0 is uit.'},
 {id:'pl19',rtti:'T2',ld:'lezen',type:'mc',q:'De tank: de pomp gaat aan als sensor laag 0 is (water te laag) en stopt bij sensor hoog = 1. Sensor laag = 1 en sensor hoog = 0, en de pomp liep al. Wat doet de pomp?',opts:['Hij blijft aan tot sensor hoog 1 wordt.','Hij stopt meteen.','Hij gaat aan en uit.','Hij start opnieuw.'],a:0,uitleg:'De pomp heeft een zelfhouding: pas bij sensor hoog stopt hij. Zo pendelt hij niet steeds rond het lage niveau.'},

 /* ---------- storing ---------- */
 {id:'pl20',rtti:'T1',ld:'storing',type:'mc',q:'Je drukt op de startknop, maar de LED van ingang I0.0 gaat niet aan. Waar zit de storing waarschijnlijk?',opts:['bij de knop of de bedrading naar de ingang','in het programma','in de motor','in de uitgang Q0.0'],a:0,uitleg:'De LED laat zien wat de PLC op de ingang krijgt. Geen signaal: kijk bij de knop en de draad.'},
 {id:'pl21',rtti:'T1',ld:'storing',type:'mc',q:'De LED van uitgang Q0.0 (motor) brandt, maar de band draait niet. Waar zoek je de storing?',opts:['tussen de uitgang en de motor: bedrading, zekering of de motor zelf','bij de startknop','in het programma','bij de fotocel'],a:0,uitleg:'De PLC stuurt de uitgang aan. Het probleem zit dus na de uitgang.'},
 {id:'pl22',rtti:'T2',ld:'storing',type:'mc',q:'De band wil niet starten. De LED van de stopknop (NC) is uit, terwijl niemand op stop drukt. Wat is de oorzaak?',opts:['een draadbreuk in de kabel van de stopknop','de startknop is kapot','de motor is kapot','de fotocel ziet een pakket'],a:0,uitleg:'Een niet-ingedrukte NC-stopknop hoort 1 te geven. Een LED die uit is, wijst op een onderbreking: de draad is stuk.'},
 {id:'bij1',rtti:"T1",ld:"io",type:"mc",q:"Een fotocel ziet of er een pakket ligt. Waar sluit je die op aan?",opts:["op een ingang", "op een uitgang", "op de motor", "op de netspanning van de lamp"],a:0,uitleg:"De fotocel geeft informatie aan de PLC."},
 {id:'bij2',rtti:"T2",ld:"io",type:"mc",q:"Waarom sluit je een grote motor niet direct aan op een uitgang van de PLC, maar via een relais?",opts:["De uitgang kan maar een kleine stroom schakelen.", "De motor is een ingang.", "De PLC werkt alleen met lampen.", "Een relais maakt de motor sneller."],a:0,uitleg:"De uitgang bedient de spoel van het relais. Het contact schakelt de grote stroom."},
 {id:'bij3',rtti:"T2",ld:"contact",type:"mc",q:"Je wilt dat een lamp brandt zolang een deur open is. De deurschakelaar geeft 1 als de deur dicht is. Welk contact gebruik je in het programma?",opts:["een verbreekcontact |/|", "een maakcontact | |", "twee maakcontacten in serie", "geen contact"],a:0,uitleg:"Bij een open deur is het signaal 0. Een verbreekcontact geleidt bij 0."},
 {id:'bij4',rtti:"T1",ld:"logica",type:"mc",q:"Een alarm moet afgaan als raam 1 óf raam 2 open is. Hoe zet je de twee contacten in het programma?",opts:["parallel", "in serie", "allebei aan de uitgang", "achter een timer"],a:0,uitleg:"Parallelle contacten geven een OF-functie."},
 {id:'bij5',rtti:"T2",ld:"logica",type:"mc",q:"Een ventilator draait als het warm is (A) en het raam niet open is (B). Welke schakeling klopt?",opts:["maakcontact A in serie met verbreekcontact B", "maakcontact A parallel aan maakcontact B", "verbreekcontact A in serie met maakcontact B", "maakcontact A in serie met maakcontact B"],a:0,uitleg:"Serie is EN. Het verbreekcontact geeft NIET B."},
 {id:'bij6',rtti:"T1",ld:"zelfhouding",type:"mc",q:"Waarmee verbreek je een zelfhouding?",opts:["met een stopcontact in serie", "met een tweede startknop", "door nog een keer op start te drukken", "met een lamp"],a:0,uitleg:"Als de keten even onderbroken is, valt ook het contact van de uitgang weg."},
 {id:'bij7',rtti:"T2",ld:"zelfhouding",type:"mc",q:"Een motor loopt alleen zolang je de startknop ingedrukt houdt. Wat ontbreekt er in het programma?",opts:["een contact van de uitgang parallel aan de startknop", "een contact van de uitgang in serie met de startknop", "een tweede motor", "een langere timer"],a:0,uitleg:"Dat contact neemt de taak van de startknop over als je loslaat."},
 {id:'bij8',rtti:"T1",ld:"timer",type:"mc",q:"Een lamp moet 5 s nadat je de schakelaar omzet aangaan. Welke timer gebruik je?",opts:["een TON van 5 s", "een teller tot 5", "een verbreekcontact", "geen timer"],a:0,uitleg:"De TON wacht 5 s en maakt dan zijn uitgang 1."},
 {id:'bij9',rtti:"T2",ld:"timer",type:"mc",q:"Een doos moet 2 s onder de vuller stilstaan. De timer staat op 2 s, maar loopt al als de doos nog rijdt. Wat verander je?",opts:["de timer pas starten als de sensor de doos ziet én de band stilstaat", "de timer op 0 s zetten", "de band sneller laten lopen", "een tweede vuller plaatsen"],a:0,uitleg:"De voorwaarde vóór de timer bepaalt wanneer het tellen begint."},
 {id:'bij10',rtti:"T1",ld:"lezen",type:"mc",q:"Een regel heeft drie maakcontacten in serie naar een lamp. Wanneer brandt de lamp?",opts:["als alle drie de ingangen 1 zijn", "als één ingang 1 is", "als alle ingangen 0 zijn", "altijd"],a:0,uitleg:"Lees van links naar rechts: er moet een gesloten weg zijn."},
 {id:'bij11',rtti:"T2",ld:"lezen",type:"mc",q:"In één regel staat (A parallel aan B) in serie met C. A = 0, B = 1 en C = 0. Wat is de uitgang?",opts:["0", "1", "eerst 1 en dan 0", "dat kun je niet weten"],a:0,uitleg:"B geeft een weg door het parallelle deel, maar C onderbreekt de serie."},
 {id:'bij12',rtti:"T1",ld:"storing",type:"mc",q:"Alle lampjes van de PLC zijn uit. Wat controleer je eerst?",opts:["de voedingsspanning", "de startknop", "de timerwaarde", "de lampen aan het plafond"],a:0,uitleg:"Zonder voeding kan de PLC niets doen."},
 {id:'bij13',rtti:"T2",ld:"storing",type:"mc",q:"De LED van de ingang brandt, maar de uitgang wordt niet 1. De bedrading is goed. Waar zoek je?",opts:["in het programma: welke voorwaarde in de regel is niet waar", "in de motor", "in de sensor", "in de netspanning"],a:0,uitleg:"Met de PC kun je live zien welk contact in de regel niet geleidt."}
 ]
});
})();
