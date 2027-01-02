/* Vragenbank: Gassen en druk (natuurkunde)
   Eigen vragen bij het lab Gassen en druk (natuurkunde/gaslab.html): gas en druk in het deeltjesmodel,
   de gaswetten (p/T, p·V en p/n constant, temperatuur in kelvin) en de algemene gaswet p·V = n·R·T
   (R = 8,314 J/(mol·K)). Velden: zie banken/LEESMIJ.txt. */
(function(){
const LAB=['../natuurkunde/gaslab.html?tab=uitleg','Oefen dit in het lab Gassen en druk'];

TOETSLAB.add({
 id:'gassen', soorten:true, vak:'natuurkunde', titel:'Gassen en druk', jaren:[3,4], niveaus:['havo','vwo'],
 omschrijving:'Gas en druk in het deeltjesmodel, de gaswetten van Boyle en Gay-Lussac en de algemene gaswet.',
 foutsoorten:{
  kelvin:{t:'Je rekent met graden Celsius',tip:'In de gaswetten staat T altijd in kelvin: T = t + 273.'},
 },
 leerdoelen:[
  {id:'deeltjes',t:'Je kunt met het deeltjesmodel uitleggen hoe gasdruk ontstaat en wanneer de druk stijgt.',lab:LAB},
  {id:'wetten',t:'Je kunt rekenen met p/T, p · V en p/n constant als de rest gelijk blijft.',lab:LAB},
  {id:'algemeen',t:'Je kunt rekenen met de algemene gaswet p · V = n · R · T.',lab:LAB},
 ],
 vragen:[
 /* ---------- deeltjes ---------- */
 {id:'ga01',rtti:'R',ld:'deeltjes',type:'mc',q:'Hoe ontstaat de druk van een gas in een afgesloten fles?',opts:['De gasdeeltjes botsen steeds tegen de wand.','De gasdeeltjes zijn zwaar en drukken op de bodem.','De deeltjes zetten uit als je verwarmt.','De wand duwt tegen het gas.'],a:0,uitleg:'Elke botsing geeft een klein duwtje tegen de wand. Samen is dat de druk.'},
 {id:'ga02',rtti:'R',ld:'deeltjes',type:'jo',q:'Juist of onjuist? Het gaat over een afgesloten fles met gas.',rij:[['Verwarm je de fles, dan bewegen de deeltjes sneller en stijgt de druk.',true],['Pomp je er gas bij, dan botsen er meer deeltjes tegen de wand en stijgt de druk.',true],['Verwarm je de fles, dan worden de deeltjes groter.',false]],p:2,uitleg:'Deeltjes zelf veranderen niet van grootte. Ze bewegen sneller of er zijn er meer.'},
 {id:'ga03',rtti:'R',ld:'deeltjes',type:'mc',q:'Je perst een gas samen tot de helft van het volume, bij gelijke temperatuur. Waarom stijgt de druk?',opts:['De deeltjes hebben minder ruimte en botsen vaker tegen de wand.','De deeltjes gaan sneller bewegen.','Er komen deeltjes bij.','De deeltjes worden kleiner.'],a:0,uitleg:'Evenveel deeltjes met dezelfde snelheid, maar minder ruimte: meer botsingen per seconde op elke cm² wand.'},
 {id:'ga04',rtti:'T2',ld:'deeltjes',type:'mc',q:'Een dichte zak chips gaat mee de berg op. Boven is de zak bol. Hoe komt dat?',opts:['Buiten is de luchtdruk lager; de lucht in de zak duwt de zak bol.','In de zak ontstaat extra gas.','De chips worden groter.','Boven is het warmer.'],a:0,uitleg:'Binnen blijft de druk ongeveer gelijk, buiten wordt hij lager. Het drukverschil duwt de zak naar buiten.'},

 /* ---------- wetten ---------- */
 {id:'ga05',rtti:'T1',ld:'wetten',type:'getal',q:'Reken 20 °C om naar kelvin.',a:293,tol:0.5,eenheid:'K',uitleg:'T = 20 + 273 = 293 K.'},
 {id:'ga06',rtti:'T1',ld:'wetten',type:'getal',q:'Een gasfles van 20 °C heeft een druk van 2,0 bar. Je verwarmt hem tot 300 °C. Hoe groot wordt de druk in bar? Rond af op één decimaal.',a:3.9,tol:0.05,eenheid:'bar',ftag:'kelvin',fouten:[[30,'Je rekende met graden Celsius. Reken eerst om naar kelvin.']],uitleg:'p/T is constant: p₂ = 2,0 × 573 : 293 ≈ 3,9 bar.'},
 {id:'ga07',rtti:'T1',ld:'wetten',type:'getal',q:'Een gas heeft bij 100 kPa een volume van 6,0 L. Je perst het samen tot 2,0 L, bij gelijke temperatuur. Hoe groot wordt de druk in kPa?',a:300,tol:1,eenheid:'kPa',fouten:[[33.3,'Andersom: kleiner volume geeft een grotere druk. p · V is constant.']],uitleg:'p₁ · V₁ = p₂ · V₂: 100 × 6,0 = p₂ × 2,0, dus p₂ = 300 kPa.'},
 {id:'ga08',rtti:'T2',ld:'wetten',type:'getal',q:'Een fietsband heeft 3,0 bar. Je pompt er nog eens de helft van de hoeveelheid lucht bij, bij gelijk volume en gelijke temperatuur. Hoe groot wordt de druk in bar?',a:4.5,tol:0.05,eenheid:'bar',uitleg:'p/n is constant. 1,5 keer zoveel deeltjes geeft 1,5 keer de druk: 4,5 bar.'},

 /* ---------- algemeen ---------- */
 {id:'ga09',rtti:'R',ld:'algemeen',type:'mc',q:'In welke eenheden vul je de algemene gaswet p · V = n · R · T in, met R = 8,314 J/(mol·K)?',opts:['p in Pa, V in m³, n in mol en T in K','p in bar, V in L, n in mol en T in °C','p in kPa, V in mL, n in g en T in K','p in atm, V in m³, n in mol en T in °C'],a:0,ftag:{1:'kelvin',3:'kelvin'},uitleg:'Met R = 8,314 J/(mol·K) moet alles in SI-eenheden: Pa, m³, mol en K.'},
 {id:'ga10',rtti:'T1',ld:'algemeen',type:'getal',q:'Hoeveel mol gas zit er in 24,0 L bij 1,013·10⁵ Pa en 293 K? Rond af op twee decimalen.',a:1.00,tol:0.01,eenheid:'mol',fouten:[[998,'Reken V om naar m³: 24,0 L = 0,0240 m³.']],uitleg:'n = p · V : (R · T) = 1,013·10⁵ × 0,0240 : (8,314 × 293) ≈ 1,00 mol.'},
 {id:'ga11',rtti:'T1',ld:'algemeen',type:'getal',q:'0,50 mol gas zit in een vat van 10 L bij 300 K. Bereken de druk in kPa. Rond af op een geheel getal.',a:125,tol:1,eenheid:'kPa',uitleg:'p = n · R · T : V = 0,50 × 8,314 × 300 : 0,010 ≈ 124 710 Pa ≈ 125 kPa.'},
 {id:'ga12',rtti:'T2',ld:'algemeen',type:'getal',q:'Een ballon bevat 0,20 mol gas bij 100 kPa en 20 °C. Bereken het volume in L. Rond af op één decimaal.',a:4.9,tol:0.05,eenheid:'L',ftag:'kelvin',fouten:[[0.3,'Je rekende met 20 in plaats van 293 K.']],uitleg:'V = n · R · T : p = 0,20 × 8,314 × 293 : 100 000 ≈ 0,00487 m³ ≈ 4,9 L.'},
 {id:'bij1',rtti:"R",ld:"deeltjes",type:"mc",q:"Je verwarmt een gas in een vat met een vast volume. Waarom stijgt de druk?",opts:["De deeltjes gaan sneller en botsen vaker en harder tegen de wand.", "Er komen meer deeltjes bij.", "De deeltjes worden groter.", "De deeltjes gaan dichter bij elkaar zitten."],a:0,uitleg:"Het aantal deeltjes en het volume veranderen niet."},
 {id:'bij2',rtti:"T2",ld:"wetten",type:"getal",q:"Een luchtbel heeft op 30 m diepte een volume van 2,0 cm³ bij 4,0 bar. Hoe groot is hij vlak onder het oppervlak, bij 1,0 bar en gelijke temperatuur?",a:8,tol:0.08,eenheid:"cm³",fouten:[[0.5, "De druk wordt kleiner, dus het volume wordt groter."]],uitleg:"p·V is constant: 4,0 × 2,0 = 1,0 × V, dus V = 8,0 cm³."},
 {id:'bij3',rtti:"T2",ld:"algemeen",type:"getal",q:"In een fles van 5,0 L zit 1,0 mol gas bij 200 kPa. Bereken de temperatuur in K. (R = 8,314 J/(mol·K))",a:120.279,tol:1.20279,eenheid:"K",fouten:[[120279, "Reken liter om naar m³: 5,0 L = 0,0050 m³."]],uitleg:"T = pV/(nR) = 200 000 × 0,0050 / (1,0 × 8,314) = 120 K."},
 {id:'bij4',rtti:"I",ld:"wetten",type:"mc",q:"Een leerling zegt: “Ik verwarm een dichte fles van 20 °C tot 40 °C. De temperatuur is twee keer zo hoog, dus de druk ook.” Wat klopt hier niet?",opts:["In kelvin is de temperatuur veel minder dan twee keer zo hoog.", "Bij een vast volume verandert de druk helemaal niet.", "De druk wordt twee keer zo klein in plaats van groot."],a:0,uitleg:"Van 293 K naar 313 K is maar 7% erbij. De druk stijgt dus ook 7%."},
 {id:'bij5',rtti:"I",ld:"wetten",type:"mc",q:"Je meet de bandenspanning na een lange rit. De druk is iets hoger dan het voorschrift voor koude banden. Wat kun je het best doen?",opts:["Niets, want de druk daalt weer als de band afkoelt.", "Lucht eruit laten, want er is lucht bij gekomen.", "Lucht erbij doen, want een warme band verliest druk."],a:0,uitleg:"Door het rijden wordt de lucht in de band warm. Bij bijna hetzelfde volume stijgt dan de druk."},
 {id:'bij6',rtti:"I",ld:"deeltjes",type:"mc",q:"In een vat zit 1 mol helium en 1 mol zuurstof. Een zuurstofmolecuul is 8 keer zo zwaar als een heliumatoom. Welk gas geeft de meeste druk? Gebruik p · V = n · R · T.",opts:["Ze geven evenveel druk.", "Zuurstof, want de deeltjes zijn zwaarder.", "Helium, want de deeltjes zijn kleiner."],a:0,uitleg:"In de gaswet staat alleen het aantal mol, niet de massa. De lichte heliumatomen bewegen gemiddeld sneller."},
 {id:'bij7',rtti:"I",ld:"algemeen",type:"open",q:"De ballon van een luchtballon is aan de onderkant open. Een brander verwarmt de lucht erin. Leg met de gaswet uit waarom de lucht in de ballon lichter wordt.",model:"De druk blijft gelijk aan die van de buitenlucht, want de ballon is open. Ook het volume blijft gelijk. Stijgt T, dan moet n kleiner worden. Er stroomt dus lucht uit de ballon.",punten:[["De druk en het volume blijven gelijk.", 1], ["Bij een hogere T hoort dan een kleinere n: er gaat lucht uit, dus de massa wordt kleiner.", 1]],p:2,uitleg:"n = p · V : (R · T). De dichtheid van de warme lucht is kleiner dan die van de koude lucht buiten."},
 {id:'bij8',rtti:"I",ld:"algemeen",type:"mc",q:"Je draait een gasfles met helium open. Na een tijd stroomt er niets meer uit. De temperatuur is gelijk gebleven. Wat zit er nu in de fles?",opts:["gas met dezelfde druk als de buitenlucht", "een vacuüm", "gas met een druk die lager is dan die van de buitenlucht"],a:0,uitleg:"Gas stroomt pas naar buiten als de druk binnen groter is dan buiten. Bij gelijke druk stopt dat."}
 ]
});
})();
