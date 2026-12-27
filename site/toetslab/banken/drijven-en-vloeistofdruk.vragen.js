/* Vragenbank: Drijven en vloeistofdruk (natuurkunde/NaSk1, vmbo)
   Eigen vragen bij het lab Drijven en zinken (natuurkunde/drijvenlab/): dichtheid, drijven, zweven en zinken,
   hoe diep iets zakt, de duikboot, druk en diepte, en kracht door druk.
   Rekenen met p = ρ · g · h is verdieping (geen examenstof NaSk1): die formule staat in de vraag, alleen KB/TL.
   Dichtheden staan in de vraag. Velden: zie banken/LEESMIJ.txt. */
(function(){
const LAB=n=>[`../natuurkunde/drijvenlab/index.html?tab=uitleg${n?'&stap='+n:''}`,'Bekijk dit bij Drijven en zinken'];
const KT=['vmbo-kgt','vmbo-gt'];
const t=(x,y,s,a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" font-size="15" font-family="Atkinson Hyperlegible,sans-serif" fill="#16233b">${s}</text>`;
const blok=(x,y,l)=>`<rect x="${x}" y="${y}" width="50" height="50" fill="#fdba74" stroke="#16233b" stroke-width="2"/>${t(x+25,y+30,l)}`;
const BLOKKEN='svg:<svg viewBox="0 0 340 200" role="img" aria-label="Drie even grote blokken in water. Blok A steekt voor de helft boven water uit. Blok B hangt stil midden in het water. Blok C ligt op de bodem."><rect x="20" y="70" width="300" height="115" fill="#bfdbfe"/><path d="M20 40V185H320V40" fill="none" stroke="#16233b" stroke-width="3"/>'+blok(50,45,'A')+blok(145,95,'B')+blok(245,133,'C')+'</svg>';
const VAT='svg:<svg viewBox="0 0 340 210" role="img" aria-label="Een vat met water met drie dichte plekken in de wand: 1 bovenaan, 2 in het midden en 3 onderaan."><rect x="90" y="40" width="130" height="150" fill="#bfdbfe"/><path d="M90 20V190H220V20" fill="none" stroke="#16233b" stroke-width="3"/>'+[[65,1],[115,2],[165,3]].map(([y,n])=>`<circle cx="220" cy="${y}" r="6" fill="#c2410c"/>${t(240,y+5,n,'start')}`).join('')+'</svg>';

TOETSLAB.add({
 id:'drijven-en-vloeistofdruk', vak:'natuurkunde', titel:'Drijven en vloeistofdruk', jaren:[2,3,4], niveaus:['vmbo-bk','vmbo-kgt','vmbo-gt'],
 niveauNamen:{'vmbo-bk':'vmbo BB','vmbo-kgt':'vmbo KB','vmbo-gt':'vmbo TL'},
 omschrijving:'Dichtheid, drijven, zweven en zinken, de duikboot, en de druk in een vloeistof op verschillende dieptes.',
 foutsoorten:{
  massa:{t:'Je kijkt naar de massa in plaats van de dichtheid',tip:'Een zware boomstam drijft en een lichte spijker zinkt. Alleen de dichtheid telt: is die kleiner dan die van de vloeistof?'},
  delen:{t:'Je draait massa en volume om',tip:'Dichtheid = massa : volume. Je rekent uit hoeveel gram er in 1 cm³ zit.'},
  diepte:{t:'Je denkt dat de vorm van het water de druk bepaalt',tip:'De druk in een vloeistof hangt af van de diepte en van de soort vloeistof. Een breed vat geeft op dezelfde diepte evenveel druk als een smal vat.'},
 },
 leerdoelen:[
  {id:'dichtheid',rekenminimum:true,t:'Je kunt de dichtheid berekenen met massa : volume.',lab:LAB(1)},
  {id:'drijven',t:'Je kunt met de dichtheid voorspellen of iets drijft, zweeft of zinkt.',lab:LAB(2)},
  {id:'diep',t:'Je kunt uitleggen hoe diep een drijvend voorwerp in een vloeistof ligt.',lab:LAB(3)},
  {id:'duikboot',t:'Je kunt uitleggen hoe een duikboot daalt en stijgt.',lab:LAB(5)},
  {id:'druk',t:'Je kunt uitleggen hoe de druk in een vloeistof afhangt van de diepte.',lab:LAB(6)},
  {id:'kracht',t:'Je kunt uitleggen welke kracht waterdruk op een oppervlak geeft.',lab:LAB()},
 ],
 vragen:[
 /* ---------- dichtheid ---------- */
 {id:'dv01',rtti:'R',ld:'dichtheid',type:'mc',q:'De dichtheid van een stof is 0,7 g/cm³. Wat betekent dat?',opts:['1 cm³ van de stof heeft een massa van 0,7 g.','1 g van de stof heeft een volume van 0,7 cm³.','Elk blok van de stof weegt 0,7 g.'],a:0,vast:1,ftag:'delen',uitleg:'g/cm³ lees je als: gram per kubieke centimeter.'},
 {id:'dv02',rtti:'R',ld:'dichtheid',type:'getal',q:'Een blokje heeft een massa van 45 g en een volume van 50 cm³. Bereken de dichtheid.',a:0.9,tol:0.005,eenheid:'g/cm³',fouten:[[1.11,'Je hebt V : m gedaan. Dichtheid is massa : volume.']],uitleg:'ρ = 45 : 50 = 0,9 g/cm³.'},
 {id:'dv03',rtti:'T1',ld:'dichtheid',type:'getal',q:'In een maatglas zit 60 mL water. Je laat een steen van 75 g erin zakken. Het water staat nu op 90 mL. Hoeveel g/cm³ is de dichtheid van de steen?',a:2.5,tol:0.01,eenheid:'g/cm³',ftag:'delen',fouten:[[0.83,'Je deelde door 90. Het volume van de steen is het verschil: 30 cm³.'],[0.4,'Je hebt V : m gedaan.']],p:2,uitleg:'Volume: 90 − 60 = 30 mL = 30 cm³. ρ = 75 : 30 = 2,5 g/cm³.'},
 {id:'dv04',rtti:'T2',ld:'dichtheid',type:'getal',niv:KT,q:'Een plank heeft een volume van 2000 cm³. De dichtheid van het hout is 0,65 g/cm³. Hoeveel gram is de massa van de plank?',a:1300,tol:1,eenheid:'g',ftag:'delen',fouten:[[3077,'Je hebt gedeeld. m = ρ × V.']],uitleg:'m = ρ × V = 0,65 × 2000 = 1300 g.'},
 /* ---------- drijven ---------- */
 {id:'dv05',rtti:'R',ld:'drijven',type:'koppel',q:'Een voorwerp ligt in water (1,00 g/cm³). Koppel elke dichtheid aan wat het voorwerp doet.',paren:[['0,75 g/cm³','drijven'],['1,00 g/cm³','zweven'],['1,20 g/cm³','zinken']],p:3,ftag:'massa',uitleg:'Kleinere dichtheid dan water: drijven. Even groot: zweven. Groter: zinken.'},
 {id:'dv06',rtti:'T1',ld:'drijven',type:'mc',fig:BLOKKEN,q:'De blokken A, B en C zijn even groot en liggen stil in water. Welk blok heeft de grootste dichtheid?',opts:['blok A','blok B','blok C','Dat kun je niet weten.'],a:2,vast:1,ftag:'massa',uitleg:'A drijft, B zweeft en C ligt op de bodem. C heeft dus een grotere dichtheid dan water.'},
 {id:'dv07',rtti:'T1',ld:'drijven',type:'mc',q:'Een boomstam van 400 kg drijft in een rivier. Een kiezelsteen van 5 g zinkt. Hoe kan dat?',opts:['Hout heeft een kleinere dichtheid dan water en steen een grotere.','De boomstam is langer dan de kiezelsteen.','Zware dingen drijven beter dan lichte dingen.','De rivier duwt alleen tegen grote dingen.'],a:0,ftag:'massa',uitleg:'Het gaat niet om de massa maar om de dichtheid.'},
 {id:'dv08',rtti:'T1',ld:'drijven',type:'mc',q:'Een kunststof heeft een dichtheid van 0,95 g/cm³. Je legt het in spiritus (0,85 g/cm³) en in water (1,00 g/cm³). Wat gebeurt er?',opts:['Het zinkt in spiritus en drijft in water.','Het drijft in spiritus en zinkt in water.','Het drijft in allebei.','Het zinkt in allebei.'],a:0,ftag:'massa',uitleg:'0,95 is groter dan 0,85, dus zinken in spiritus. 0,95 is kleiner dan 1,00, dus drijven in water.'},
 {id:'dv09',rtti:'T2',ld:'drijven',type:'mc',q:'Een schip is van staal. Staal heeft een veel grotere dichtheid dan water. Waarom drijft het schip toch?',opts:['Er zit veel lucht in, dus de dichtheid van het hele schip is kleiner dan die van water.','Staal wordt in water lichter van massa.','Een schip vaart, en daarom zinkt het niet.','Zeewater heeft een grotere dichtheid dan staal.'],a:0,ftag:'massa',uitleg:'Je kijkt naar het hele schip, dus staal en lucht samen. Loopt het schip vol water, dan zinkt het.'},
 /* ---------- hoe diep ---------- */
 {id:'dv10',rtti:'T1',ld:'diep',type:'mc',q:'Drie even grote blokken drijven in water. Kurk: 0,25 g/cm³. Hout: 0,60 g/cm³. Kaarsvet: 0,90 g/cm³. Welk blok ligt het diepst in het water?',opts:['het blok kaarsvet','het blok hout','het blok kurk','Ze liggen even diep.'],a:0,uitleg:'Hoe dichter de dichtheid bij die van water ligt, hoe dieper het blok ligt.'},
 {id:'dv11',rtti:'T1',ld:'diep',type:'mc',q:'Een schip vaart van een rivier (zoet water) naar de zee (zout water). Wat gebeurt er?',opts:['Het schip komt iets hoger te liggen.','Het schip zakt iets dieper.','Het schip blijft precies even diep liggen.'],a:0,uitleg:'Zout water heeft een grotere dichtheid. Het schip hoeft dan minder water weg te duwen.'},
 {id:'dv12',rtti:'T2',ld:'diep',type:'mc',q:'Een schip ligt stil in de haven. Er komen zware containers aan boord. Het schip zakt een stuk en ligt dan weer stil. Wat klopt nu?',opts:['De opwaartse kracht is groter geworden en weer even groot als de zwaartekracht.','De opwaartse kracht is kleiner dan de zwaartekracht.','De opwaartse kracht is gelijk gebleven.','Er werkt geen zwaartekracht meer op het schip.'],a:0,uitleg:'Het schip ligt dieper en duwt meer water weg. Daardoor is de opwaartse kracht groter. Het ligt stil, dus de krachten zijn weer even groot.'},
 /* ---------- duikboot ---------- */
 {id:'dv13',rtti:'R',ld:'duikboot',type:'mc',q:'Wat doet een duikboot om te dalen?',opts:['Hij laat water in de ballasttanks.','Hij pompt lucht in de ballasttanks.','Hij maakt zijn romp kleiner.'],a:0,uitleg:'Met water in de tanks wordt de massa groter. Het volume blijft gelijk, dus de dichtheid wordt groter.'},
 {id:'dv14',rtti:'T1',ld:'duikboot',type:'jo',q:'Juist of onjuist? Een duikboot pompt water uit zijn ballasttanks.',rij:[['De massa van de duikboot wordt kleiner.',true],['Het volume van de duikboot wordt kleiner.',false],['De duikboot gaat omhoog.',true]],p:2,uitleg:'De massa daalt en het volume blijft gelijk. De dichtheid wordt kleiner dan die van water, dus de boot stijgt.'},
 {id:'dv15',rtti:'T1',ld:'duikboot',type:'mc',q:'Een duikboot hangt stil op 50 m diepte. Hoe groot is de gemiddelde dichtheid van de duikboot?',opts:['even groot als die van het water','groter dan die van het water','kleiner dan die van het water'],a:0,uitleg:'De boot zweeft. Dan is de dichtheid gelijk aan die van het water om hem heen.'},
 /* ---------- druk en diepte ---------- */
 {id:'dv16',rtti:'R',ld:'druk',type:'mc',fig:VAT,q:'Een vat is gevuld met water. Bij welk punt is de druk van het water het grootst?',opts:['punt 1','punt 2','punt 3','overal even groot'],a:2,vast:1,ftag:'diepte',uitleg:'Hoe dieper, hoe meer water erboven en hoe groter de druk.'},
 {id:'dv17',rtti:'T1',ld:'druk',type:'mc',q:'Waarom is een stuwdam onderaan dikker dan bovenaan?',opts:['Onderaan is de druk van het water het grootst.','Onderaan is het water kouder.','Bovenaan is de druk van het water het grootst.','Dan past er meer water achter de dam.'],a:0,ftag:'diepte',uitleg:'De druk neemt toe met de diepte. De dam moet onderaan dus het sterkst zijn.'},
 {id:'dv18',rtti:'T2',ld:'druk',type:'mc',q:'Je duikt 2 m diep in een smal zwembad. Daarna duik je 2 m diep in een groot meer. Beide keren is het zoet water. Waar is de waterdruk op je oren het grootst?',opts:['In allebei even groot.','In het meer, want daar is meer water.','In het zwembad, want dat is smaller.'],a:0,ftag:'diepte',uitleg:'Alleen de diepte en de vloeistof tellen. Hoe breed het water is, maakt niet uit.'},
 {id:'dv19',rtti:'T1',ld:'druk',type:'getal',niv:KT,q:'De druk van water op een bepaalde diepte is p = ρ × g × h. Neem ρ = 1000 kg/m³ en g = 10 m/s². Hoeveel pascal is de waterdruk op 4 m diepte?',a:40000,tol:100,eenheid:'Pa',fouten:[[40,'Gebruik ρ = 1000 kg/m³, niet 1.']],uitleg:'p = 1000 × 10 × 4 = 40 000 Pa. Deze formule is verdieping, geen examenstof NaSk1.'},
 /* ---------- kracht ---------- */
 {id:'dv20',rtti:'R',ld:'kracht',type:'mc',q:'Twee ramen zitten op dezelfde diepte in een groot aquarium. Raam 1 is twee keer zo groot als raam 2. Op welk raam werkt de grootste kracht van het water?',opts:['op raam 1','op raam 2','op allebei even veel'],a:0,vast:1,uitleg:'De druk is bij beide ramen gelijk. Op een groter oppervlak geeft dezelfde druk een grotere kracht.'},
 {id:'dv21',rtti:'T1',ld:'kracht',type:'mc',q:'Een duiker gaat dieper. Wat gebeurt er met de kracht van het water op zijn duikbril?',opts:['Die wordt groter, want de druk wordt groter.','Die wordt kleiner, want er is minder licht.','Die blijft gelijk, want de bril blijft even groot.'],a:0,ftag:'diepte',uitleg:'De oppervlakte van de bril blijft gelijk, maar de druk neemt toe. De kracht wordt dus groter.'},
 {id:'dv22',rtti:'T1',ld:'kracht',type:'getal',q:'Op een luik drukt water met 3 N op elke cm². Het luik heeft een oppervlakte van 400 cm². Hoeveel newton is de totale kracht?',a:1200,tol:1,eenheid:'N',fouten:[[133,'Je hebt gedeeld. Op elke cm² werkt 3 N, dus vermenigvuldig.']],uitleg:'F = p × A = 3 × 400 = 1200 N.'},
 {id:'dv23',rtti:'T2',ld:'kracht',type:'getal',niv:KT,q:'Op 5 m diepte is de waterdruk 50 000 Pa. Een patrijspoort van een duikboot heeft een oppervlakte van 0,08 m². Hoeveel newton is de kracht van het water op de patrijspoort?',a:4000,tol:10,eenheid:'N',fouten:[[625000,'Je hebt gedeeld. F = p × A.']],uitleg:'F = p × A = 50 000 × 0,08 = 4000 N.'},
 ]
});
})();
