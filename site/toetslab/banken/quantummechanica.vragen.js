/* Vragenbank: Quantummechanica (natuurkunde, 6 vwo en hoger onderwijs)
   Eigen vragen bij het lab Quantummechanica (natuurkunde/quantummechanicalab.html), één leerdoel per onderdeel:
   dubbelespleet, foto-elektrisch effect, golflengte van een deeltje, onbepaaldheid, golfpakket, tunneling, deeltje in een put, atomaire orbitalen en quantumgetallen.
   Velden: zie banken/LEESMIJ.txt. */
(function(){
const L=o=>['../natuurkunde/quantummechanicalab.html?onderdeel='+o+'&tab=uitleg','Oefen dit in het lab Quantummechanica'];

TOETSLAB.add({
 id:'quantummechanica', vak:'natuurkunde', titel:'Quantummechanica', jaren:[6], niveaus:['vwo'],
 omschrijving:'Dubbelespleetexperiment, foto-elektrisch effect, golflengte van De Broglie, onbepaaldheid, golfpakket, tunneling, deeltje in een put, orbitalen als kansverdeling en quantumgetallen.',
 foutsoorten:{
  baan:{t:'Je denkt aan een klassieke baan',tip:'In de quantummechanica beschrijft Ψ een kansverdeling. |Ψ|² geeft de kansdichtheid; een deeltje volgt geen vaste baan.'},
  evenredig:{t:'Je haalt evenredig en omgekeerd evenredig door elkaar',tip:'Kijk in de formule of de grootheid in de teller of in de noemer staat, en of er een kwadraat in zit.'},
 },
 leerdoelen:[
  {id:'spleten',t:'Je kunt het interferentiepatroon bij twee spleten uitleggen als kansverdeling en rekenen met Δy ≈ λL/d.',lab:L('spleten')},
  {id:'fotoelektrisch',t:'Je kunt het foto-elektrisch effect uitleggen met fotonen en rekenen met Eₖ = h·f − W.',lab:L('fotoelektrisch')},
  {id:'materiegolf',t:'Je kunt rekenen met de golflengte van De Broglie, λ = h/p, en uitleggen wanneer je het golfgedrag van deeltjes ziet.',lab:L('materiegolf')},
  {id:'onbepaaldheid',t:'Je kunt uitleggen waarom een golf niet tegelijk een scherpe plaats en een scherpe impuls heeft, en rekenen met Δx·Δp ≥ h/(4π).',lab:L('onbepaaldheid')},
  {id:'golfpakket',t:'Je kunt uitleggen wat |Ψ|² betekent, waarom een golfpakket breder wordt en wat Δx·Δp ≥ ℏ/2 zegt.',lab:L('golfpakket')},
  {id:'tunneling',t:'Je kunt uitleggen wat tunneling is, en hoe de transmissie afhangt van de breedte en hoogte van de barrière.',lab:L('tunneling')},
  {id:'put',t:'Je kunt rekenen met de energieniveaus Eₙ = n²h²/(8mL²) van een deeltje in een put, en knopen tellen.',lab:L('put')},
  {id:'orbitalen',t:'Je kunt een orbitaal lezen als kansverdeling, met hoekknopen en radiale knopen.',lab:L('orbitalen')},
  {id:'quantumgetallen',t:'Je kunt toegestane combinaties van n, l, mₗ en mₛ bepalen en rekenen met Eₙ ≈ −13,6 Z²/n² eV.',lab:L('quantumgetallen')},
 ],
 vragen:[
 /* ---------- foto-elektrisch effect ---------- */
 {id:'qm29',rtti:'R',ld:'fotoelektrisch',type:'mc',q:'Wat is de uittree-energie van een metaal?',opts:['De energie die minstens nodig is om een elektron los te maken.','De energie van één foton.','De energie van het snelste losse elektron.','De energie om een atoomkern te splijten.'],a:0,uitleg:'Heeft een foton minder energie dan de uittree-energie, dan komt er niets los.'},
 {id:'qm30',rtti:'T1',ld:'fotoelektrisch',type:'getal',q:'Licht van 250 nm valt op een metaal met een uittree-energie van 4,31 eV. Gebruik h·c = 1240 eV·nm. Bereken de energie van het snelste elektron in eV.',a:0.65,tol:0.015,eenheid:'eV',fouten:[[4.96,'Dat is de energie van het foton. Trek de uittree-energie er nog af.','stap vergeten']],uitleg:'Ef = 1240/250 = 4,96 eV. Eₖ = 4,96 − 4,31 = 0,65 eV.'},
 {id:'qm31',rtti:'T2',ld:'fotoelektrisch',type:'mc',q:'Groen licht maakt elektronen los uit een metaal. Je vervangt het door feller groen licht van dezelfde golflengte. Wat verandert er aan de remspanning waarbij de stroom nul wordt?',opts:['Niets, want de energie per foton is gelijk.','Die wordt groter, want er komt meer energie binnen.','Die wordt kleiner, want er zijn meer elektronen.','Die wordt nul.'],a:0,uitleg:'Meer fotonen geven meer elektronen, maar elk elektron krijgt nog steeds hoogstens h·f − W.'},

 /* ---------- golflengte van een deeltje ---------- */
 {id:'qm32',rtti:'R',ld:'materiegolf',type:'mc',q:'Welke formule geeft de golflengte die bij een deeltje hoort?',opts:['λ = h/(m·v)','λ = m·v/h','λ = h·m·v','λ = h·f'],a:0,ftag:{1:'evenredig'},uitleg:'λ = h/p met p = m·v.'},
 {id:'qm33',rtti:'T1',ld:'materiegolf',type:'getal',q:'Een elektron (m = 9,11·10⁻³¹ kg) heeft een snelheid van 2,0·10⁶ m/s. h = 6,63·10⁻³⁴ J·s. Bereken de golflengte in nm.',a:0.364,tol:0.006,eenheid:'nm',uitleg:'p = 9,11·10⁻³¹ · 2,0·10⁶ = 1,82·10⁻²⁴ kg·m/s. λ = 6,63·10⁻³⁴/1,82·10⁻²⁴ = 3,6·10⁻¹⁰ m = 0,36 nm.'},
 {id:'qm34',rtti:'T2',ld:'materiegolf',type:'mc',q:'Je maakt de spanning waarmee elektronen worden versneld 9 keer zo groot. Wat gebeurt er met hun golflengte?',opts:['Die wordt 3 keer zo klein.','Die wordt 9 keer zo klein.','Die wordt 3 keer zo groot.','Die wordt 81 keer zo klein.'],a:0,ftag:{2:'evenredig'},uitleg:'De kinetische energie wordt 9 keer zo groot, de snelheid √9 = 3 keer. λ = h/(m·v) wordt dus 3 keer zo klein.'},

 /* ---------- spleten ---------- */
 {id:'qm01',rtti:'R',ld:'spleten',type:'mc',q:'Er gaat één elektron tegelijk door een dubbele spleet. Wat zie je na heel veel elektronen?',opts:['Een interferentiepatroon, opgebouwd uit losse stippen.','Twee strepen achter de spleten.','Eén vlek in het midden.','Niets: één elektron kan niet interfereren.'],a:0,ftag:{1:'baan'},uitleg:'Elke detectie is één stip. Samen vormen de stippen het patroon van |Ψ|².'},
 {id:'qm02',rtti:'T1',ld:'spleten',type:'getal',q:'Bij een dubbele spleet is de afstand tussen twee maxima Δy = λL/d. Bereken Δy bij λ = 600 nm, L = 1,5 m en d = 0,30 mm. Geef je antwoord in mm.',a:3,tol:0.01,eenheid:'mm',uitleg:'Δy = λL/d = 600·10⁻⁹ × 1,5 / 0,30·10⁻³ = 3,0·10⁻³ m = 3,0 mm.'},
 {id:'qm03',rtti:'T2',ld:'spleten',type:'mc',q:'Je maakt de afstand d tussen de spleten twee keer zo groot. Wat gebeurt er met Δy?',opts:['Die wordt twee keer zo klein.','Die wordt twee keer zo groot.','Die blijft gelijk.','Die wordt vier keer zo klein.'],a:0,ftag:{1:'evenredig'},uitleg:'d staat in de noemer van λL/d.'},
 {id:'qm04',rtti:'T2',ld:'spleten',type:'mc',q:'Je meet bij welke spleet elk elektron doorgaat (padinformatie). Wat gebeurt er met het patroon?',opts:['De interferentiestrepen verdwijnen; de diffractie van elke spleet blijft.','Het patroon blijft precies gelijk.','Er komen meer strepen bij.','Er komen helemaal geen elektronen meer aan.'],a:0,uitleg:'Met onderscheidbare paden tel je de kansen op in plaats van de amplitudes.'},

 /* ---------- onbepaaldheid ---------- */
 {id:'qm25',rtti:'R',ld:'onbepaaldheid',type:'mc',q:'Een geluid duurt heel kort, zoals een klap. Wat weet je over het toonspectrum?',opts:['Het is breed: het geluid bevat veel verschillende frequenties.','Het is smal: het geluid bevat bijna één frequentie.','Het is leeg: een klap heeft geen frequenties.','Het hangt niet af van de duur van het geluid.'],a:0,uitleg:'Hoe korter het geluid, hoe groter de spreiding in frequentie. Daarom heeft een klap geen duidelijke toonhoogte.'},
 {id:'qm26',rtti:'T1',ld:'onbepaaldheid',type:'mc',q:'Je wilt een golf maken met een smalle piek op één plaats. Wat heb je nodig?',opts:['Golven met veel verschillende golflengtes.','Eén golf met een heel precieze golflengte.','Golven met allemaal dezelfde golflengte.','Een golf met een zo klein mogelijke amplitude.'],a:0,uitleg:'Golven met verschillende golflengtes versterken elkaar op één plaats en doven elkaar daarbuiten uit. Met p = h/λ betekent dat ook een grote spreiding in impuls.'},
 {id:'qm27',rtti:'T2',ld:'onbepaaldheid',type:'mc',q:'Van 1000 gelijk voorbereide elektronen meet je bij 500 de plaats en bij de andere 500 de impuls. Je bereidt ze daarna smaller voor (kleinere Δx, met de kleinst mogelijke Δp). Wat zie je?',opts:['De impulsmetingen liggen verder uit elkaar, ook al is geen elektron twee keer gemeten.','De impulsmetingen liggen dichter bij elkaar.','De impulsmetingen veranderen niet, want de plaatsmeting stoort ze niet.','Alle impulsmetingen geven dezelfde waarde.'],a:0,ftag:{1:'evenredig',3:'baan'},uitleg:'De spreiding hoort bij de toestand van de elektronen. Ze ontstaat niet door een storing van een eerdere meting.'},
 {id:'qm28',rtti:'T1',ld:'onbepaaldheid',type:'getal',q:'Een elektron heeft Δx = 0,10 nm. Bereken de kleinst mogelijke Δp met Δx·Δp ≥ h/(4π) en h = 6,63·10⁻³⁴ J·s. Geef je antwoord als getal × 10⁻²⁵ kg·m/s.',a:5.28,tol:0.05,eenheid:'× 10⁻²⁵ kg·m/s',uitleg:'Δp = 6,63·10⁻³⁴ / (4π × 0,10·10⁻⁹) = 5,3·10⁻²⁵ kg·m/s.'},

 /* ---------- golfpakket ---------- */
 {id:'qm05',rtti:'R',ld:'golfpakket',type:'mc',q:'Wat geeft |Ψ|² aan?',opts:['De kansdichtheid om het deeltje op die plek te vinden.','De snelheid van het deeltje.','De energie van het deeltje.','De lading van het deeltje.'],a:0,ftag:{1:'baan'},uitleg:'De oppervlakte onder |Ψ|² tussen twee posities is de kans op een detectie daar.'},
 {id:'qm06',rtti:'T1',ld:'golfpakket',type:'mc',q:'Je maakt een golfpakket aan het begin smaller (kleinere Δx₀). Wat gebeurt er?',opts:['Δp wordt groter, en het pakket spreidt daarna sneller.','Δp wordt kleiner.','Het pakket blijft altijd smal.','Het pakket beweegt niet meer.'],a:0,ftag:{1:'evenredig'},uitleg:'Bij dit pakket geldt Δp = ℏ/(2Δx₀). Een grotere spreiding in impuls laat het pakket sneller breder worden.'},
 {id:'qm07',rtti:'R',ld:'golfpakket',type:'mc',q:'Wat zegt Δx·Δp ≥ ℏ/2?',opts:['Plaats en impuls kunnen niet allebei tegelijk een willekeurig kleine spreiding hebben.','Je meetinstrument is altijd te onnauwkeurig.','Een deeltje staat nooit stil.','Impuls en plaats zijn altijd even groot.'],a:0,uitleg:'Het is een eigenschap van de quantumtoestand, niet van een slecht meetinstrument.'},
 {id:'qm08',rtti:'T2',ld:'golfpakket',type:'getal',q:'Een Gaussisch pakket heeft Δx₀ = 0,50 nm. Bereken Δp/ℏ met Δp = ℏ/(2Δx₀). Geef je antwoord in nm⁻¹.',a:1,tol:0.01,eenheid:'nm⁻¹',uitleg:'1/(2 × 0,50 nm) = 1,0 nm⁻¹.'},

 /* ---------- tunneling ---------- */
 {id:'qm09',rtti:'R',ld:'tunneling',type:'mc',q:'Wat is tunneling?',opts:['Een deeltje heeft een kans om door een barrière te komen, ook als zijn energie lager is dan de barrière.','Een deeltje gaat altijd over de barrière heen.','Een deeltje boort een gat in de barrière.','Een deeltje wordt altijd teruggekaatst.'],a:0,uitleg:'Klassiek keert het deeltje om. Quantummechanisch is de transmissiekans T groter dan 0.'},
 {id:'qm10',rtti:'T1',ld:'tunneling',type:'mc',q:'De barrière wordt breder. Wat gebeurt er met de transmissiekans T (bij E < V₀)?',opts:['T wordt veel kleiner.','T wordt groter.','T blijft gelijk.','T wordt precies nul.'],a:0,uitleg:'In de barrière dooft de golf uit. Hoe breder de barrière, hoe minder er aan de andere kant overblijft.'},
 {id:'qm11',rtti:'T1',ld:'tunneling',type:'getal',q:'Bij een verliesvrije barrière is de reflectiekans R = 0,82. Hoe groot is de transmissiekans T?',a:0.18,tol:0.005,uitleg:'R + T = 1, dus T = 1 − 0,82 = 0,18.'},
 {id:'qm12',rtti:'T2',ld:'tunneling',type:'mc',q:'De energie van het deeltje is iets hoger dan de barrière (E > V₀). Wordt het deeltje dan altijd doorgelaten?',opts:['Nee, er is ook dan een kans op reflectie.','Ja, altijd.','Nee, het wordt altijd teruggekaatst.','Dat hangt alleen van de massa af.'],a:0,uitleg:'Ook boven de barrière is R meestal groter dan 0, behalve bij transmissieresonanties.'},

 /* ---------- put ---------- */
 {id:'qm13',rtti:'R',ld:'put',type:'mc',q:'Waarom zijn in een put met vaste wanden alleen bepaalde energieën mogelijk?',opts:['Ψ moet op beide wanden nul zijn, dus er past alleen een geheel aantal halve golflengten.','Het deeltje botst tegen de wanden.','De wanden geven energie af.','Er past maar één deeltje in de put.'],a:0,uitleg:'L = n · λ/2. Bij elke n hoort één golflengte en dus één energie.'},
 {id:'qm14',rtti:'T1',ld:'put',type:'mc',q:'Hoe verhoudt E₃ zich tot E₁ in een put met vaste wanden?',opts:['E₃ = 9 E₁','E₃ = 3 E₁','E₃ = 6 E₁','E₃ = E₁'],a:0,ftag:{1:'evenredig'},uitleg:'Eₙ is evenredig met n². 3² = 9.'},
 {id:'qm15',rtti:'T2',ld:'put',type:'mc',q:'De put wordt twee keer zo breed. Wat gebeurt er met E₁?',opts:['Die wordt vier keer zo klein.','Die wordt twee keer zo klein.','Die wordt vier keer zo groot.','Die blijft gelijk.'],a:0,ftag:{1:'evenredig',2:'evenredig'},uitleg:'Eₙ = n²h²/(8mL²): L staat in het kwadraat in de noemer.'},
 {id:'qm16',rtti:'T1',ld:'put',type:'getal',q:'Hoeveel knopen heeft de toestand n = 4 binnen de put (de wanden niet meegerekend)?',a:3,tol:0,uitleg:'De toestand n heeft n − 1 knopen binnen de put.'},

 /* ---------- orbitalen ---------- */
 {id:'qm17',rtti:'R',ld:'orbitalen',type:'mc',q:'Wat stelt een stip in de kanswolk van een orbitaal voor?',opts:['Een getrokken mogelijke positie uit de kansverdeling |Ψ|².','De plek van het elektron op één moment in een baan.','Een proton.','Een tweede elektron.'],a:0,ftag:{1:'baan'},uitleg:'Waar veel stippen per volume liggen, is de kansdichtheid groot.'},
 {id:'qm18',rtti:'T1',ld:'orbitalen',type:'mc',q:'Wat is een radiale knoop?',opts:['Een bolschil rond de kern waar Ψ nul is.','Een vlak door de kern waar Ψ nul is.','De kern zelf.','Het punt met de grootste kans.'],a:0,uitleg:'Een 2s-orbitaal heeft één radiale knoop: een bol rond de kern.'},
 {id:'qm19',rtti:'T2',ld:'orbitalen',type:'mc',q:'Waarom is de radiale kansdichtheid P(r) vlak bij de kern klein, terwijl |Ψ|² daar voor 1s juist het grootst is?',opts:['Een bolschil vlak bij de kern heeft heel weinig volume.','Het elektron wordt door de kern afgestoten.','Er is daar geen lading.','|Ψ|² is daar nul.'],a:0,uitleg:'P(r) = r²|R(r)|². De factor r² komt van de oppervlakte van de bolschil.'},
 {id:'qm20',rtti:'T2',ld:'orbitalen',type:'mc',q:'Wat gebeurt er met de afmetingen van een orbitaal als de kernlading Z twee keer zo groot wordt (waterstofachtig ion)?',opts:['Ze worden twee keer zo klein.','Ze worden twee keer zo groot.','Ze blijven gelijk.','Ze worden vier keer zo klein.'],a:0,uitleg:'De karakteristieke lengte schaalt met a₀/Z. Een sterkere kern trekt het elektron dichterbij.'},

 /* ---------- quantumgetallen ---------- */
 {id:'qm21',rtti:'T1',ld:'quantumgetallen',type:'mc',q:'Welke combinatie (n, l, mₗ, mₛ) is toegestaan?',opts:['(3, 1, −1, +½)','(3, 1, −2, +½)','(2, 2, 0, −½)','(1, 0, 0, 0)'],a:0,uitleg:'l ≤ n − 1, |mₗ| ≤ l en mₛ = ±½. Alleen (3, 1, −1, +½) voldoet.'},
 {id:'qm22',rtti:'T1',ld:'quantumgetallen',type:'getal',q:'Bereken de energie van het waterstofatoom (Z = 1) in de toestand n = 2 met Eₙ ≈ −13,6 Z²/n² eV.',a:-3.4,tol:0.01,eenheid:'eV',uitleg:'−13,6 × 1/4 = −3,4 eV.'},
 {id:'qm23',rtti:'T2',ld:'quantumgetallen',type:'getal',q:'Hoeveel energie (in eV) is nodig om een waterstofatoom van n = 1 naar n = 2 te brengen?',a:10.2,tol:0.05,eenheid:'eV',uitleg:'E₂ − E₁ = −3,4 − (−13,6) = 10,2 eV.'},
 {id:'qm24',rtti:'T2',ld:'quantumgetallen',type:'mc',q:'In waterstof hebben 2s en 2p dezelfde energie. Waarom is dat in helium niet zo?',opts:['De elektronen beïnvloeden elkaar; het eenvoudige één-elektronmodel geldt dan niet meer.','Helium heeft geen 2p.','In helium is n geen geheel getal.','Omdat helium een edelgas is.'],a:0,uitleg:'Bij meer elektronen schermen ze elkaar af. Dan hangt de energie ook af van l.'},
 ]
});
})();
