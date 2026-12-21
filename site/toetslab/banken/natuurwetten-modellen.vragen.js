/* Vragenbank: Natuurwetten en modellen (natuurkunde, vwo bovenbouw)
   Eigen vragen bij het lab Natuurwetten en modellen (natuurkunde/natuurwetten-modellen/), één leerdoel per onderdeel van Oefenen.
   Velden: zie banken/LEESMIJ.txt. Geen hoofdstuknummers en geen tekst uit een methode. */
(function(){
const L=['../natuurkunde/natuurwetten-modellen/index.html?tab=uitleg','Oefen dit bij Natuurwetten en modellen'];
TOETSLAB.add({
 id:'natuurwetten-modellen', vak:'natuurkunde', titel:'Natuurwetten en modellen', jaren:[5,6], niveaus:['vwo'],
 omschrijving:'Evenredigheden en schaalwetten, vergelijkingen en eenheden, grafieken rechtmaken, raaklijn en afgeleide, behoudswetten, computermodellen en de grenzen van een model.',
 leerdoelen:[
  {id:'verband',t:'Je kunt redeneren met recht en omgekeerd evenredige verbanden, de kwadratenwet en schaalwetten.',lab:L},
  {id:'vergelijking',t:'Je kunt een grootheid vrijmaken, ook in een wortel of een exponent, en de SI-eenheid van een grootheid afleiden.',lab:L},
  {id:'rechtmaken',t:'Je kunt een grafiek rechtmaken en uit de richtingscoëfficiënt een grootheid bepalen.',lab:L},
  {id:'afgeleide',t:'Je kunt een snelheid bepalen met een raaklijn en berekenen met de afgeleide.',lab:L},
  {id:'behoud',t:'Je kunt behoud van energie en lading gebruiken, ook in de regels voor stroom en spanning.',lab:L},
  {id:'model',t:'Je kunt modelregels van een computermodel lezen en aanvullen, en een voorwaarde en een tijdstap kiezen.',lab:L},
  {id:'grenzen',t:'Je kunt aannamen en geldigheid van een model benoemen, atoommodellen vergelijken en de rekentijd bij veel deeltjes schatten.',lab:L},
 ],
 vragen:[
 {id:'nw01',rtti:'T1',ld:'verband',type:'mc',q:'Voor een slinger geldt T = 2π√(l/g). Je maakt de slinger vier keer zo lang. Wat gebeurt er met de slingertijd?',opts:['Die wordt twee keer zo groot.','Die wordt vier keer zo groot.','Die wordt zestien keer zo groot.','Die blijft gelijk.'],a:0,uitleg:'T is evenredig met √l. √4 = 2, dus T wordt twee keer zo groot.'},
 {id:'nw02',rtti:'T1',ld:'verband',type:'mc',q:'Een massieve kubus wordt in alle richtingen drie keer zo groot. Hoeveel keer zo groot wordt de massa?',opts:['27 keer','9 keer','3 keer','6 keer'],a:0,uitleg:'Het volume schaalt met l³: 3³ = 27. Bij dezelfde dichtheid wordt de massa ook 27 keer zo groot.'},
 {id:'nw03',rtti:'T2',ld:'verband',type:'getal',q:'Een dier wordt in alle richtingen twee keer zo groot. Het gewicht schaalt met l³, de doorsnede van de botten met l². Hoeveel keer zo groot wordt de druk op de botten (gewicht per oppervlakte)?',a:2,tol:0.001,eenheid:'keer',uitleg:'2³/2² = 8/4 = 2. Grote dieren hebben daarom naar verhouding dikkere botten nodig.'},
 {id:'nw04',rtti:'T1',ld:'verband',type:'mc',q:'De intensiteit van licht volgt de kwadratenwet. Je staat drie keer zo ver van de lamp. Wat gebeurt er met de intensiteit?',opts:['Die wordt negen keer zo klein.','Die wordt drie keer zo klein.','Die wordt zes keer zo klein.','Die wordt negen keer zo groot.'],a:0,uitleg:'I ~ 1/r². 3² = 9, dus negen keer zo klein.'},
 {id:'nw05',rtti:'T1',ld:'vergelijking',type:'getal',q:'Een voorwerp van 4,0 kg heeft 450 J bewegingsenergie. Bereken de snelheid met v = √(2E<sub>k</sub>/m).',a:15,tol:0.01,eenheid:'m/s',uitleg:'v = √(2 × 450 / 4,0) = √225 = 15 m/s.'},
 {id:'nw06',rtti:'T2',ld:'vergelijking',type:'mc',q:'Uit F = G·m·M/r² volgt de eenheid van G. Welke eenheid is dat, uitgedrukt in kg, m en s?',opts:['kg⁻¹ m³ s⁻²','kg m s⁻²','kg² m⁻² s²','kg⁻² m² s⁻¹'],a:0,uitleg:'G = F·r²/(m·M): N m² kg⁻² = kg m s⁻² · m² · kg⁻² = kg⁻¹ m³ s⁻².'},
 {id:'nw07',rtti:'T2',ld:'vergelijking',type:'getal',q:'Van een radioactieve stof is nog 1/16 deel over. De halveringstijd is 8,0 dagen. Hoeveel dagen zijn er verstreken?',a:32,tol:0.01,eenheid:'dagen',uitleg:'(½)ⁿ = 1/16 geeft n = 4 halveringstijden: 4 × 8,0 = 32 dagen.'},
 {id:'nw08',rtti:'R',ld:'vergelijking',type:'mc',q:'Je wilt x oplossen uit 2ˣ = 10. Welke methode gebruik je?',opts:['Logaritme nemen: x = log 10 / log 2','Wortel trekken: x = √10','Delen door 2: x = 5','Kwadrateren: x = 100'],a:0,uitleg:'Als de onbekende in de exponent staat, neem je de logaritme. x ≈ 3,3.'},
 {id:'nw09',rtti:'T1',ld:'rechtmaken',type:'mc',q:'Voor een slinger geldt T = 2π√(l/g). Welke grafiek geeft een rechte lijn door de oorsprong?',opts:['T² tegen l','T tegen l','T tegen l²','√T tegen l'],a:0,uitleg:'T² = (4π²/g)·l: T² is recht evenredig met l.'},
 {id:'nw10',rtti:'T2',ld:'rechtmaken',type:'getal',q:'In een grafiek van T² tegen l is de richtingscoëfficiënt 4,03 s²/m. Bereken g. (T² = 4π²/g · l)',a:9.80,tol:0.02,eenheid:'m/s²',uitleg:'rc = 4π²/g, dus g = 4π²/4,03 = 9,80 m/s².'},
 {id:'nw11',rtti:'T2',ld:'rechtmaken',type:'getal',q:'Je zet het vermogen P van een weerstand uit tegen U². De richtingscoëfficiënt is 0,050 W/V². Hoe groot is de weerstand? (P = U²/R)',a:20,tol:0.01,eenheid:'Ω',uitleg:'P = (1/R)·U², dus rc = 1/R en R = 1/0,050 = 20 Ω.'},
 {id:'nw12',rtti:'R',ld:'afgeleide',type:'mc',q:'Hoe bepaal je de snelheid op één moment uit een (x,t)-diagram?',opts:['Met de helling van de raaklijn op dat moment','Met de oppervlakte onder de grafiek','Door x te delen door t vanaf de oorsprong','Door de hoogste waarde af te lezen'],a:0,uitleg:'De snelheid is de afgeleide dx/dt: de helling van de raaklijn.'},
 {id:'nw13',rtti:'T1',ld:'afgeleide',type:'getal',q:'Voor een beweging geldt x(t) = 3t² (x in m, t in s). Bereken de snelheid op t = 2,0 s.',a:12,tol:0.01,eenheid:'m/s',uitleg:'v = dx/dt = 6t = 6 × 2,0 = 12 m/s.'},
 {id:'nw14',rtti:'T1',ld:'afgeleide',type:'getal',q:'Een raaklijn aan een (x,t)-diagram gaat door (1,0 s ; 2,0 m) en (3,0 s ; 10 m). Hoe groot is de snelheid?',a:4,tol:0.01,eenheid:'m/s',uitleg:'v = Δx/Δt = (10 − 2,0)/(3,0 − 1,0) = 4,0 m/s.'},
 {id:'nw15',rtti:'T1',ld:'behoud',type:'getal',q:'Een bal valt zonder wrijving van 1,8 m hoogte. Bereken met energiebehoud de snelheid onderaan (g = 9,81 m/s²).',a:5.94,tol:0.02,eenheid:'m/s',uitleg:'m·g·h = ½·m·v² geeft v = √(2gh) = √(2 × 9,81 × 1,8) = 5,9 m/s.'},
 {id:'nw16',rtti:'R',ld:'behoud',type:'mc',q:'De stroomwet van Kirchhoff (wat een knooppunt in gaat, komt eruit) volgt uit behoud van …',opts:['lading','energie','impuls','massa'],a:0,uitleg:'Er verdwijnt geen lading in een knooppunt. De spanningswet volgt uit behoud van energie.'},
 {id:'nw17',rtti:'T1',ld:'behoud',type:'getal',q:'Drie weerstanden staan in serie op 12 V. Over de eerste staat 5,0 V, over de tweede 4,0 V. Hoeveel spanning staat er over de derde?',a:3,tol:0.01,eenheid:'V',uitleg:'Spanningswet (energiebehoud): 12 − 5,0 − 4,0 = 3,0 V.'},
 {id:'nw18',rtti:'T1',ld:'model',type:'mc',q:'In een computermodel staat: a := F/m en v := v + a*dt. Welke regel komt daarna?',opts:['x := x + v*dt','x := v*dt','v := a*dt','t := t − dt'],a:0,uitleg:'De nieuwe plaats is de oude plaats plus de verplaatsing in één tijdstap.'},
 {id:'nw19',rtti:'T2',ld:'model',type:'mc',q:'Je maakt de tijdstap dt van een model veel groter. Wat is het risico?',opts:['De uitkomst wordt onnauwkeurig of zelfs onzin.','Het model rekent nauwkeuriger.','Er verandert niets aan de uitkomst.','Het model stopt nooit meer.'],a:0,uitleg:'Binnen één tijdstap neemt het model aan dat a en v constant zijn. Bij een grote stap klopt dat niet meer.'},
 {id:'nw20',rtti:'R',ld:'model',type:'mc',q:'In een model van een vallende bal staat: Als x < 0 Dan Stop EindAls. Wat doet deze regel?',opts:['Het model stopt als de bal de grond bereikt.','De bal kaatst terug.','De snelheid wordt nul gemaakt.','De tijdstap wordt kleiner.'],a:0,uitleg:'Stop beëindigt de berekening zodra de voorwaarde waar is.'},
 {id:'nw21',rtti:'T2',ld:'grenzen',type:'mc',q:'Een model rekent de krachten tussen alle paren deeltjes uit. Je neemt tien keer zoveel deeltjes. Hoeveel keer zo lang duurt één tijdstap ongeveer?',opts:['100 keer','10 keer','20 keer','1000 keer'],a:0,uitleg:'Het aantal paren groeit met N²: 10² = 100.'},
 {id:'nw22',rtti:'R',ld:'grenzen',type:'mc',q:'Welk experiment liet zien dat een atoom een kleine, zware kern heeft?',opts:['Het goudfolie-experiment van Rutherford','Het oliedruppelexperiment van Millikan','De proef van Michelson en Morley','Het dubbelespleetexperiment'],a:0,uitleg:'De meeste alfadeeltjes gingen rechtdoor, een paar kaatsten terug: er is een kleine, zware kern.'},
 {id:'nw23',rtti:'I',ld:'grenzen',type:'mc',q:'Een model zonder luchtwrijving voorspelt de val van een knikker goed, maar van een veertje slecht. Wat is de beste conclusie?',opts:['De aanname "geen luchtwrijving" geldt niet voor het veertje.','Het model bevat een rekenfout.','Bij een veertje werkt de zwaartekracht anders.','Het model is altijd fout.'],a:0,uitleg:'Een model is zo goed als zijn aannamen. Bij een veertje is de luchtwrijving groot ten opzichte van het gewicht.'},
 ]
});
})();
