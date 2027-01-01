/* Vragenbank: Maxwell en elektromagnetische golven (hoger onderwijs, eerste jaar hbo/wo)
   Eigen vragen bij het lab Maxwell en elektromagnetische golven (hoger-onderwijs/maxwell-en-golven/).
   Velden: zie banken/LEESMIJ.txt. */
(function(){
const L=['../hoger-onderwijs/maxwell-en-golven/index.html?tab=uitleg','Oefen dit bij Maxwell en elektromagnetische golven'];
TOETSLAB.add({
 id:'maxwell-en-golven', vak:'hoger-onderwijs', titel:'Maxwell en elektromagnetische golven', jaren:[6], niveaus:['vwo'],
 omschrijving:'De verplaatsingsstroom, de vier wetten van Maxwell, de vlakke golf, intensiteit, stralingsdruk en licht in een stof.',
 leerdoelen:[
  {id:'verplaatsing',t:'Je kunt uitleggen wat de verplaatsingsstroom is en ermee rekenen.',lab:L},
  {id:'wetten',t:'Je kunt situaties koppelen aan de vier wetten van Maxwell.',lab:L},
  {id:'golf',t:'Je kunt rekenen aan golflengte en velden van een elektromagnetische golf.',lab:L},
  {id:'energie',t:'Je kunt intensiteit en veldsterkte van een golf berekenen.',lab:L},
  {id:'druk',t:'Je kunt de stralingsdruk en de kracht van licht berekenen.',lab:L},
  {id:'medium',t:'Je kunt uitleggen wat er met een golf gebeurt in een stof of een polarisatiefilter.',lab:L},
 ],
 vragen:[
 {id:'mg01',rtti:'R',ld:'verplaatsing',type:'mc',q:'Waardoor ontstaat de verplaatsingsstroom tussen de platen van een condensator?',opts:['door een elektrisch veld dat verandert','door elektronen die overspringen','door een constant elektrisch veld','door ionen in de lucht'],a:0,uitleg:'De term is ε₀·dΦ/dt. Er beweegt geen lading tussen de platen.'},
 {id:'mg02',rtti:'T1',ld:'verplaatsing',type:'getal',q:'Een condensator wordt geladen met een stroom van 1,5 A. Hoe groot is de totale verplaatsingsstroom tussen de platen, in A?',a:1.5,tol:0.03,eenheid:'A',uitleg:'De verplaatsingsstroom is precies gelijk aan de stroom in de draad.'},
 {id:'mg03',rtti:'T2',ld:'verplaatsing',type:'mc',q:'Een condensator is vol en de stroom is gestopt. Hoe groot is het magnetische veld tussen de platen?',opts:['nul, want het elektrische veld verandert niet meer','maximaal, want het elektrische veld is maximaal','even groot als tijdens het laden','half zo groot als tijdens het laden'],a:0,uitleg:'Het magnetische veld hangt af van de verandering van E, niet van E zelf.'},
 {id:'mg04',rtti:'R',ld:'wetten',type:'mc',q:'Welke wet zegt dat er geen losse magnetische polen zijn?',opts:['∮ B · dA = 0','∮ E · dA = Q/ε₀','∮ E · dℓ = −dΦ/dt','∮ B · dℓ = μ₀·I'],a:0,uitleg:'Door elk gesloten vlak gaan evenveel magnetische veldlijnen in als uit.'},
 {id:'mg05',rtti:'T1',ld:'wetten',type:'mc',q:'Een veranderend magnetisch veld wekt een elektrisch veld op. Welke wet beschrijft dat?',opts:['de wet van Faraday','de wet van Gauss','de wet van Ampère','de wet van Coulomb'],a:0,uitleg:'∮ E · dℓ = −dΦ/dt.'},
 {id:'mg06',rtti:'T2',ld:'wetten',type:'mc',q:'Wat zou er ontbreken zonder de term van Maxwell in de wet van Ampère?',opts:['Er zouden geen elektromagnetische golven mogelijk zijn.','Een stroomdraad zou geen magnetisch veld hebben.','Een generator zou niet werken.','Ladingen zouden geen elektrisch veld hebben.'],a:0,uitleg:'In de lege ruimte zou een veranderend E dan geen B maken.'},
 {id:'mg07',rtti:'T1',ld:'golf',type:'getal',q:'Een zender werkt op 150 MHz. Hoe groot is de golflengte, in m? Gebruik c = 2,998 × 10⁸ m/s.',a:2,tol:0.04,eenheid:'m',fouten:[[0.5,'λ = c/f, niet f/c.','formule']],uitleg:'λ = c/f = 2,998 × 10⁸/1,50 × 10⁸ = 2,0 m.'},
 {id:'mg08',rtti:'T1',ld:'golf',type:'getal',q:'De top van het elektrische veld van een golf is 90 V/m. Hoe groot is de top van het magnetische veld, in nT? Gebruik c = 2,998 × 10⁸ m/s.',a:300,tol:6,eenheid:'nT',fouten:[[0.3,'Dat is in µT.','omrekenen']],uitleg:'B = E/c = 90/2,998 × 10⁸ = 3,0 × 10⁻⁷ T = 300 nT.'},
 {id:'mg09',rtti:'T2',ld:'golf',type:'mc',q:'In een golf die naar rechts gaat, wijst E op een plek omhoog. Welke kant wijst B daar op?',opts:['naar je toe','van je af','omlaag','naar rechts'],a:0,uitleg:'E × B wijst langs de golf. Omhoog × naar je toe = naar rechts.'},
 {id:'mg10',rtti:'T1',ld:'energie',type:'getal',q:'Een bron straalt 60 W uit, gelijk naar alle kanten. Hoe groot is de intensiteit op 2,0 m, in W/m²?',a:1.19,tol:0.0238,eenheid:'W/m²',fouten:[[15,'Het oppervlak van een bol is 4π·r².','formule'],[2.39,'De afstand staat in het kwadraat.','formule']],uitleg:'I = P/(4π·r²) = 60/(4π × 2,0²) = 1,2 W/m².'},
 {id:'mg11',rtti:'T2',ld:'energie',type:'getal',q:'De intensiteit van een golf is 100 W/m². Hoe groot is de top van het elektrische veld, in V/m? Gebruik ε₀·c = 2,654 × 10⁻³ A/V.',a:274,tol:5.48,eenheid:'V/m',fouten:[[194,'Dat is de effectieve waarde.','formule'],[75300,'Neem nog de wortel.','formule']],uitleg:'I = ½·ε₀·c·E², dus E = √(2 × 100/2,654 × 10⁻³) = 275 V/m.'},
 {id:'mg12',rtti:'T2',ld:'energie',type:'mc',q:'Je gaat drie keer zo ver van een zender staan. Wat gebeurt er met de top van het elektrische veld?',opts:['Die wordt drie keer zo klein.','Die wordt negen keer zo klein.','Die blijft gelijk.','Die wordt √3 keer zo klein.'],a:0,uitleg:'De intensiteit wordt negen keer zo klein. Het veld gaat met de wortel daarvan.'},
 {id:'mg13',rtti:'T1',ld:'druk',type:'getal',q:'Zonlicht van 1361 W/m² valt loodrecht op een perfecte spiegel. Hoe groot is de stralingsdruk, in µPa? Gebruik c = 2,998 × 10⁸ m/s.',a:9.08,tol:0.182,eenheid:'µPa',fouten:[[4.54,'Bij terugkaatsen komt er een factor 2 bij.','formule']],uitleg:'p = 2·I/c = 2 × 1361/2,998 × 10⁸ = 9,1 × 10⁻⁶ Pa.'},
 {id:'mg14',rtti:'R',ld:'druk',type:'mc',q:'Waarom duwt licht harder tegen een spiegel dan tegen een zwart vlak?',opts:['Bij terugkaatsen verandert de impuls van het licht twee keer zoveel.','Een spiegel krijgt meer licht.','Een zwart vlak laat het licht door.','Een spiegel wordt warmer.'],a:0,uitleg:'Het licht wordt eerst gestopt en daarna teruggestuurd.'},
 {id:'mg15',rtti:'T2',ld:'druk',type:'getal',q:'Op een zonnezeil van 200 m² werkt een stralingsdruk van 9,0 µPa. Het ruimteschip is 10 kg. Hoe groot is de versnelling, in mm/s²?',a:0.18,tol:0.0036,eenheid:'mm/s²',fouten:[[1.8,'Deel nog door de massa.','formule'],[0.00018,'Dat is in m/s².','omrekenen']],uitleg:'F = 9,0 × 10⁻⁶ × 200 = 1,8 mN. a = F/m = 0,18 mm/s².'},
 {id:'mg16',rtti:'R',ld:'medium',type:'mc',q:'Licht gaat van lucht naar glas. Welke grootheid blijft gelijk?',opts:['de frequentie','de golflengte','de snelheid','de golflengte en de snelheid'],a:0,uitleg:'Aan de grens trillen de velden aan beide kanten even snel.'},
 {id:'mg17',rtti:'T1',ld:'medium',type:'getal',q:'Licht van 600 nm gaat water in, met n = 1,33. Hoe groot is de golflengte in het water, in nm?',a:451,tol:9.02,eenheid:'nm',fouten:[[798,'De golflengte wordt korter, niet langer.','formule']],uitleg:'λ = 600/1,33 = 451 nm.'},
 {id:'mg18',rtti:'T2',ld:'medium',type:'getal',q:'Gepolariseerd licht valt op een filter onder een hoek van 30° met de trilrichting. Hoeveel procent van de intensiteit komt erdoor?',a:75,tol:1.5,eenheid:'%',fouten:[[86.6,'De intensiteit gaat met het kwadraat van de cosinus.','formule'],[25,'Gebruik de cosinus, niet de sinus.','formule']],uitleg:'I/I₀ = cos² 30° = 0,75.'},
 ]
});
})();
