/* Vragenbank: Energiebanden en halfgeleiders (natuurkunde, vwo bovenbouw)
   Eigen vragen bij het lab Energiebanden en halfgeleiders (natuurkunde/energiebanden/), één leerdoel per onderdeel van Oefenen.
   Velden: zie banken/LEESMIJ.txt. */
(function(){
const L=['../natuurkunde/energiebanden/index.html?tab=uitleg','Oefen dit bij Energiebanden en halfgeleiders'];
const C='h = 6,63 × 10⁻³⁴ J s, c = 3,00 × 10⁸ m/s, e = 1,60 × 10⁻¹⁹ C';
TOETSLAB.add({
 id:'energiebanden', vak:'natuurkunde', titel:'Energiebanden en halfgeleiders', jaren:[6], niveaus:['vwo'],
 omschrijving:'Fotonen en elektronen tellen, energiebanden, geleiders, halfgeleiders en isolatoren, NTC en LDR, zonnecel, led en Planck bepalen.',
 leerdoelen:[
  {id:'tellen',t:'Je kunt rekenen met de energie van een foton in J en eV en met het aantal fotonen of elektronen per seconde.',lab:L},
  {id:'banden',t:'Je kunt uitleggen hoe uit discrete toestanden van atomen energiebanden ontstaan.',lab:L},
  {id:'soort',t:'Je kunt met de band-gap geleiders, halfgeleiders en isolatoren onderscheiden en de bijbehorende golflengte berekenen.',lab:L},
  {id:'ntcldr',t:'Je kunt de werking van een NTC en een LDR uitleggen met het bandenmodel en ermee rekenen in een schakeling.',lab:L},
  {id:'zonnecel',t:'Je kunt uitleggen wat een zonnecel en een led met de band-gap doen, en h bepalen uit een meting aan leds.',lab:L},
 ],
 vragen:[
 {id:'eb01',rtti:'T1',ld:'tellen',type:'getal',q:'Bereken de energie van een foton van 620 nm in eV. '+C+'.',a:2.00,tol:0.02,eenheid:'eV',uitleg:'E = hc/λ = 3,2 × 10⁻¹⁹ J; delen door 1,60 × 10⁻¹⁹ geeft 2,0 eV.'},
 {id:'eb02',rtti:'T2',ld:'tellen',type:'getal',q:'Een led zendt 0,10 W uit aan licht van 500 nm. Hoeveel fotonen per seconde zijn dat? '+C+'. Geef het getal vóór × 10¹⁷.',a:2.52,tol:0.02,eenheid:'× 10¹⁷ per s',uitleg:'E<sub>f</sub> = hc/λ = 3,98 × 10⁻¹⁹ J. N = P/E<sub>f</sub> = 0,10/3,98 × 10⁻¹⁹ = 2,5 × 10¹⁷ per seconde.'},
 {id:'eb03',rtti:'T1',ld:'tellen',type:'getal',q:'Door een draad loopt een stroom van 2,0 A. Hoeveel elektronen gaan er per seconde door de draad? Geef het getal vóór × 10¹⁹.',a:1.25,tol:0.02,eenheid:'× 10¹⁹ per s',uitleg:'Q = 2,0 C per seconde; N = Q/e = 2,0/1,60 × 10⁻¹⁹ = 1,25 × 10¹⁹.'},
 {id:'eb04',rtti:'R',ld:'banden',type:'mc',q:'Je brengt N gelijke atomen dicht bij elkaar. Wat gebeurt er met één energieniveau van de losse atomen?',opts:['Het splitst in N toestanden die dicht bij elkaar liggen.','Er blijft één toestand over.','Het splitst in twee toestanden.','Het niveau verdwijnt.'],a:0,uitleg:'Elektronen kunnen tussen de atomen tunnelen. Bij heel veel atomen liggen de N toestanden zo dicht dat het een band is.'},
 {id:'eb05',rtti:'T1',ld:'banden',type:'mc',q:'De atomen in een vaste stof komen dichter bij elkaar. Wat gebeurt er met de banden?',opts:['Ze worden breder; de gap wordt kleiner of verdwijnt.','Ze worden smaller; de gap wordt groter.','Ze veranderen niet.','Er komen elektronen bij.'],a:0,uitleg:'Hoe dichter bij elkaar, hoe sterker de koppeling en hoe breder de banden.'},
 {id:'eb06',rtti:'T2',ld:'banden',type:'mc',q:'Natrium heeft één valentie-elektron per atoom. Waarom geleidt natrium goed?',opts:['De valentieband is maar half vol: vlak boven de bezette toestanden zijn vrije toestanden.','De valentieband is helemaal vol.','Natrium heeft een grote band-gap.','Natrium heeft geen valentieband.'],a:0,uitleg:'Elke toestand heeft plaats voor 2 elektronen; met 1 per atoom is de band half vol.'},
 {id:'eb07',rtti:'R',ld:'soort',type:'mc',q:'Diamant heeft een volle valentieband en een band-gap van 5,5 eV. Wat voor stof is diamant?',opts:['een isolator','een halfgeleider','een geleider','een supergeleider'],a:0,uitleg:'Een gap van enkele eV is te groot om door warmte of zichtbaar licht over te steken.'},
 {id:'eb08',rtti:'T2',ld:'soort',type:'getal',q:'Silicium heeft een band-gap van 1,10 eV. Bereken de grootste golflengte die een elektron nog naar de geleidingsband kan brengen. Gebruik hc = 1240 eV nm.',a:1127,tol:0.02,eenheid:'nm',uitleg:'λ = hc/E = 1240/1,10 = 1,13 × 10³ nm (infrarood).'},
 {id:'eb09',rtti:'T1',ld:'soort',type:'mc',q:'Silicium heeft een volle valentieband, maar geleidt toch een beetje. Waarom?',opts:['De gap is klein: door warmte komen er wat elektronen in de geleidingsband.','De valentieband is half vol.','Silicium heeft geen gap.','Er zitten vrije ionen in silicium.'],a:0,uitleg:'Een halfgeleider is een isolator met een kleine gap.'},
 {id:'eb10',rtti:'R',ld:'ntcldr',type:'mc',q:'De temperatuur van een NTC stijgt. Wat gebeurt er met de weerstand?',opts:['Die daalt.','Die stijgt.','Die blijft gelijk.','Die wordt nul.'],a:0,uitleg:'Meer elektronen krijgen genoeg energie om de gap over te steken: de weerstand daalt.'},
 {id:'eb11',rtti:'T1',ld:'ntcldr',type:'mc',q:'Waarom daalt de weerstand van een LDR als er meer licht op valt?',opts:['Fotonen brengen elektronen naar de geleidingsband.','Het licht verwarmt de draden.','Het licht maakt de gap groter.','Er komen protonen vrij.'],a:0,uitleg:'Meer licht: meer elektronen in de geleidingsband, dus kleinere weerstand.'},
 {id:'eb12',rtti:'T2',ld:'ntcldr',type:'getal',q:'Een NTC van 5,0 kΩ staat in serie met een vaste weerstand van 10 kΩ op 12 V. Bereken de spanning over de vaste weerstand.',a:8,tol:0.01,eenheid:'V',uitleg:'I = 12/15 000 = 0,80 mA; U = 0,80 mA × 10 kΩ = 8,0 V.'},
 {id:'eb13',rtti:'T1',ld:'zonnecel',type:'getal',q:'Een foton van 2,5 eV valt op een siliciumzonnecel (gap 1,1 eV). Hoeveel energie wordt warmte?',a:1.4,tol:0.01,eenheid:'eV',uitleg:'Alleen de gap is bruikbaar. 2,5 − 1,1 = 1,4 eV wordt warmte.'},
 {id:'eb14',rtti:'T2',ld:'zonnecel',type:'mc',q:'Je stapelt drie lagen met verschillende band-gaps op een zonnecel. Welke volgorde (van boven naar beneden) geeft het hoogste rendement?',opts:['grootste gap bovenaan, kleinste onderaan','kleinste gap bovenaan, grootste onderaan','de volgorde maakt niet uit','de middelste gap bovenaan'],a:0,uitleg:'Bovenaan pakt de grote gap de energierijke fotonen; de andere gaan door naar de lagen eronder.'},
 {id:'eb15',rtti:'T1',ld:'zonnecel',type:'getal',q:'De halfgeleider in een led heeft een band-gap van 1,97 eV. Bereken de golflengte van het licht. Gebruik hc = 1240 eV nm.',a:629,tol:0.02,eenheid:'nm',uitleg:'λ = 1240/1,97 = 629 nm: rood licht.'},
 {id:'eb16',rtti:'T2',ld:'zonnecel',type:'getal',q:'In een grafiek van de kniespanning van leds tegen de frequentie is de richtingscoëfficiënt 4,1 × 10⁻¹⁵ V s. Bereken h. Geef het getal vóór × 10⁻³⁴.',a:6.57,tol:0.02,eenheid:'× 10⁻³⁴ J s',uitleg:'e·U = h·f, dus rc = h/e en h = 4,1 × 10⁻¹⁵ × 1,60 × 10⁻¹⁹ = 6,6 × 10⁻³⁴ J s.'},
 ]
});
})();
