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
 ]
});
})();
