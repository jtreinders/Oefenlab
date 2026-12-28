const kies = (type, vraag, keuzes, goed, hint, uitleg) => ({ type, vraag, keuzes, goed, hint, uitleg });
const reken = (vraag, goed, eenheid, hint, uitleg, tolerantie = .01) =>
  ({ type: 'Bereken', vraag, goed, eenheid, hint, uitleg, tolerantie });

export const lesstof = {
  spleten: {
    verdieping: 'Hier is sinc(u) = sin(u)/u, met sinc(0) = 1. De faseordes voldoen aan d sin θ = jλ. Voor een vlak scherm geldt y = L tan θ. Om van kans per hoek naar kans per positie te gaan gebruiken we dθ/dy.',
    doel: 'Bouw met losse detecties een patroon op. Verander één instelling en leg twee metingen over elkaar.',
    hulp: 'Start de meting of voeg één detectie toe. Na een wijziging aan de opstelling begint een nieuwe meting. Bewaar de vorige om te vergelijken.',
    grenzen: 'Een monochromatische, gelijkmatig belichte spleetplaat in het verre veld. Het kansprofiel geldt voor detecties binnen ±15 mm en negeert de verticale structuur. De stand met padinformatie neemt volkomen onderscheidbare paden aan. Bij een Fresnelgetal A²/(λL) vanaf 0,15 (A is de halve totale opening) waarschuwt het lab dat directe voortplanting kan afwijken. De schets is niet op schaal.',
    stappen: [
      ['Van stip naar patroon', 'Eén detectie levert één stip op een onvoorspelbare plek op. Na veel herhalingen zie je waar de kans groter is.', {}, 'sp-stip'],
      ['Twee doorgangen', 'Staan er twee spleten open, dan komen er twee golven bij het scherm aan. Op sommige plekken versterken ze elkaar: daar komen veel deeltjes aan. Op andere plekken doven ze elkaar uit: daar komt bijna niets. Dat komt door het verschil in weglengte (faseverschil).', { d: .7 }, 'sp-twee'],
      ['Breedte en afstand', 'Dicht bij het midden is de afstand tussen twee maxima Δy ≈ λL/d. Staan de spleten dichter bij elkaar, dan liggen de maxima verder uit elkaar. De breedte a van een spleet bepaalt hoe breed het hele patroon is (buiging of diffractie). Daardoor zijn de maxima aan de rand zwakker.', { a: .17 }, 'sp-breedte'],
      ['Padinformatie', 'Meet je door welke spleet elk deeltje gaat (padinformatie), dan verdwijnen de smalle strepen. Je telt dan de kansen van de twee spleten gewoon op. De brede vlek door buiging bij elke spleet blijft.', { modus: 'pad' }, 'sp-pad']
    ],
    vragen: [
      kies('Voorspel', 'Je vergroot λ en houdt d en L vast. Wat gebeurt er dicht bij het midden met de afstand tussen twee maxima?',
        ['Groter', 'Kleiner', 'Gelijk'], 0, 'λ staat in de teller van λL/d.', 'Een grotere golflengte vergroot Δy als d en L gelijk blijven.'),
      kies('Vergelijk', 'A heeft een bredere spleet dan B. Beide hebben één spleet, dezelfde golflengte en dezelfde schermafstand. Bij welke is het middelste maximum (diffractiemaximum) breder?',
        ['A', 'B', 'Even breed'], 1, 'Het eerste minimum voldoet aan a sin θ = λ.', 'Bij een kleinere spleetbreedte moet sin θ groter zijn voor het eerste minimum.'),
      kies('Verklaar', 'Wat blijft over bij twee spleten met perfecte padinformatie?',
        ['De smalle strepen', 'De brede vlek door buiging (diffractie)', 'Een overal gelijke kans'], 1, 'Elke spleet heeft nog steeds een breedte.', 'Weet je welk pad elk deeltje nam, dan verdwijnt de interferentie. De buiging bij elke spleet blijft.'),
      kies('Lees een meting', 'Bekijk het histogram van drie even brede positievakken. Wat betekent het hoogste vak?',
        ['De deeltjes volgen daar dezelfde baan', 'In dat positiegebied vielen de meeste detecties', 'Elk toekomstig deeltje valt daar'], 1, 'Een vak telt waarnemingen binnen een positiegebied.', 'Het histogram laat zien waar de kans groot is. Het is een schatting, want je hebt maar een beperkt aantal detecties.'),
      reken('Bereken Δy bij λ = 500 nm, L = 2,0 m en d = 0,50 mm. Gebruik Δy ≈ λL/d (dat mag bij kleine hoeken).', 2, 'mm',
        'Zet λ en d eerst om naar meter. Reken het resultaat daarna om naar mm.', 'λL/d = 0,002 m = 2,0 mm.'),
      kies('Modelgrens', 'Wanneer is Δy ≈ λL/d bruikbaar?',
        ['Ook bij zeer grote hoeken', 'Dicht bij het midden, waar sin θ ≈ tan θ', 'Alleen als er één spleet openstaat'], 1,
        'De plaats op het scherm is y = L tan θ. Het verschil in weglengte hangt af van sin θ.', 'Bij een kleine hoek θ zijn tan θ en sin θ bijna gelijk.')
    ]
  },
  fotoelektrisch: {
    verdieping: 'De lijn in de grafiek is Eₖ = h·f − W. De helling is voor elk metaal gelijk aan de constante van Planck. Het snijpunt met de frequentie-as is de grensfrequentie W/h. De remspanning waarbij de stroom precies nul wordt, volgt uit e·U = Eₖ. In eV en V zijn de getallen dus gelijk.',
    doel: 'Zoek uit wanneer licht elektronen losmaakt uit een metaal.',
    hulp: 'Druk op Afspelen. Verander eerst alleen het aantal fotonen, daarna alleen de golflengte. Zet tot slot de remspanning aan.',
    grenzen: 'Controleer in de syllabus van het examenjaar of het foto-elektrisch effect bij de examenstof hoort. De uittree-energieën zijn typische waarden uit OpenStax. Binas kan iets andere waarden geven, want ze hangen af van het oppervlak. In het beeld maakt elk foton met genoeg energie een elektron los. In het echt gebeurt dat maar bij een klein deel van de fotonen. De snelheden zijn sterk vertraagd. Niet elk elektron krijgt de maximale energie; de grafiek en de uitlezing gaan over de snelste. Contactspanning tussen de platen is weggelaten.',
    stappen: [
      ['Licht maakt elektronen los', 'Schijn met ultraviolet licht op een metaal. Er springen elektronen uit. Dat heet het foto-elektrisch effect. Elk elektron zit vast in het metaal. De energie die minstens nodig is om het los te maken, heet de uittree-energie W.', { metaal: 'natrium', nm: 300 }, 'fe-los'],
      ['Meer licht helpt niet altijd', 'Neem rood licht op natrium. Er gebeurt niets, ook niet als je de lamp feller zet. Licht komt in pakketjes: fotonen. Eén foton geeft zijn energie aan één elektron. De energie van een foton is E = h·f = h·c/λ. Is die kleiner dan W, dan komt er niets los.', { metaal: 'natrium', nm: 650, sterkte: 6 }, 'fe-drempel'],
      ['Wat blijft er over?', 'Heeft het foton meer energie dan nodig is, dan houdt het elektron de rest als kinetische energie: Eₖ = h·f − W. Bij natrium is W = 2,46 eV. Een foton van 300 nm heeft 4,13 eV. Het snelste elektron krijgt dus 4,13 − 2,46 = 1,67 eV.', { metaal: 'natrium', nm: 300 }, 'fe-rest'],
      ['Meten met een remspanning', 'Zet een spanning tussen de platen die de elektronen afremt. Bij een bepaalde spanning haalt zelfs het snelste elektron de overkant niet meer. Dan is de stroom nul. Is die spanning 1,67 V, dan was Eₖ gelijk aan 1,67 eV.', { metaal: 'natrium', nm: 300, rem: 1.8 }, 'fe-rem']
    ],
    vragen: [
      kies('Voorspel', 'Rood licht maakt geen elektronen los uit zink. Je zet de lamp 10 keer zo fel. Wat gebeurt er?',
        ['Er komen nog steeds geen elektronen los', 'Er komen 10 keer zoveel elektronen los', 'Er komen na een tijdje elektronen los'], 0, 'Eén elektron krijgt de energie van één foton.', 'Er komen meer fotonen, maar elk foton heeft nog steeds te weinig energie.'),
      kies('Vergelijk', 'Je beschijnt één metaal met violet licht en met ultraviolet licht. Beide maken elektronen los. Bij welk licht zijn de snelste elektronen sneller?',
        ['Violet', 'Ultraviolet', 'Even snel'], 1, 'Welk foton heeft de meeste energie?', 'Ultraviolet heeft een kleinere golflengte, dus meer energie per foton. De uittree-energie is gelijk.'),
      kies('Verklaar', 'Bij dezelfde golflengte zet je de lamp feller. Er komen al elektronen los. Wat verandert er?',
        ['Er komen meer elektronen los, met dezelfde maximale energie', 'Er komen evenveel elektronen los, met meer energie', 'Er verandert niets'], 0, 'Feller licht betekent meer fotonen per seconde.', 'Het aantal fotonen bepaalt het aantal elektronen. De energie per foton bepaalt de energie per elektron.'),
      kies('Lees een grafiek', 'De grafiek toont twee metalen, A en B. Voor welk metaal is de uittree-energie het grootst?',
        ['Metaal A', 'Metaal B', 'Dat kun je niet zien'], 1, 'Kijk bij welke frequentie elke lijn begint.', 'De lijn van B begint bij een hogere frequentie. Er is dus meer energie nodig: W = h·f op dat punt.'),
      reken('Een foton heeft een energie van 5,2 eV. De uittree-energie van een metaal is 4,3 eV. Bereken de energie van het snelste elektron.', .9, 'eV', 'Trek de uittree-energie af van de energie van het foton.', '5,2 − 4,3 = 0,9 eV.'),
      kies('Modelgrens', 'Welk verschijnsel kun je alleen verklaren als licht uit fotonen bestaat?',
        ['Onder een bepaalde frequentie komt er niets los, hoe fel het licht ook is', 'Licht buigt om een smalle spleet heen', 'Twee lichtgolven kunnen elkaar uitdoven'], 0,
        'Buiging en uitdoving passen bij golven.', 'Een golf zou genoeg energie kunnen opbouwen als je lang wacht. Dat gebeurt niet.')
    ]
  },
  materiegolf: {
    verdieping: 'Uit e·U = ½mv² en p = mv volgt p = √(2meU). Met λ = h/p wordt dat λ = h/√(2meU). Bij elektronen is λ ≈ 1,226 nm/√U, met U in volt. In grafiet kaatsen de golven op lagen atomen. Ze versterken elkaar als 2d·sin θ = λ. De bundel buigt dan over een hoek 2θ.',
    doel: 'Ontdek dat deeltjes een golflengte hebben, en waar die van afhangt.',
    hulp: 'Druk op Afspelen en bouw het patroon op uit losse stippen. Verander daarna de spanning. Kies tot slot een proton.',
    grenzen: 'De golflengte is niet-relativistisch berekend. Bij 10 kV is de fout ongeveer 0,5 %. De ringen ontstaan doordat het grafiet uit heel veel kleine kristallen bestaat, die alle kanten op liggen. Hoe helder elke ring is en hoe breed, is een schets. Alleen de eerste orde van twee lagen is getekend. Het proton is een gedachte-experiment: in het echt komt een proton met deze energie niet goed door het grafiet.',
    stappen: [
      ['Deeltjes met een golflengte', 'Licht gedraagt zich soms als deeltje. Louis de Broglie bedacht in 1924 het omgekeerde: een deeltje gedraagt zich soms als golf. Bij elk deeltje hoort een golflengte: λ = h/p, met p = m·v. Hoe groter de massa of de snelheid, hoe kleiner de golflengte.', { n: 60 }, 'mg-golf'],
      ['Het bewijs: ringen', 'Schiet elektronen door heel dun grafiet. De lagen atomen werken als een tralie. Op het scherm verschijnen ringen. Zo’n patroon ontstaat alleen bij golven. Toch komt elk elektron als één stip aan.', { n: 2500 }, 'mg-ring'],
      ['Sneller geeft kleinere ringen', 'Een hogere spanning geeft de elektronen meer snelheid. De impuls wordt groter en de golflengte kleiner. Een kleinere golflengte buigt minder af. De ringen krimpen. Wordt U 4 keer zo groot, dan wordt λ 2 keer zo klein.', { U: 9000, n: 2500 }, 'mg-sneller'],
      ['Waarom merk je er niets van?', 'Een proton is 1836 keer zo zwaar als een elektron. Bij dezelfde spanning is zijn golflengte 43 keer zo klein. De ringen vallen dan bijna samen met de middenvlek. Een voetbal heeft een golflengte van ongeveer 10⁻³⁴ m. Daar bestaat geen tralie voor.', { deeltje: 'proton', n: 2500 }, 'mg-zwaar']
    ],
    vragen: [
      kies('Voorspel', 'Je verhoogt de versnelspanning. Wat gebeurt er met de ringen op het scherm?',
        ['Ze worden kleiner', 'Ze worden groter', 'Ze blijven even groot'], 0, 'Een hogere spanning geeft een grotere impuls. Wat doet λ = h/p dan?', 'De golflengte wordt kleiner. De golven buigen minder af.'),
      kies('Vergelijk', 'Een elektron en een proton hebben dezelfde snelheid. Welk deeltje heeft de grootste golflengte?',
        ['Het proton', 'Het elektron', 'Ze zijn gelijk'], 1, 'λ = h/(m·v).', 'De massa van het elektron is veel kleiner. De impuls is dan ook kleiner en de golflengte groter.'),
      kies('Verklaar', 'De elektronen gaan één voor één door het grafiet. Wat zie je na heel veel elektronen?',
        ['Losse stippen zonder patroon', 'Ringen, opgebouwd uit losse stippen', 'Eén stip in het midden'], 1, 'Denk aan het dubbelespleetexperiment.', 'Elk elektron geeft één stip. De golf bepaalt waar de kans groot is.'),
      kies('Lees een grafiek', 'De grafiek toont λ tegen de versnelspanning. Je gaat van 1000 V naar 4000 V. Wat gebeurt er met λ?',
        ['λ wordt 4 keer zo klein', 'λ wordt 2 keer zo klein', 'λ wordt 2 keer zo groot'], 1, 'Lees λ af bij beide spanningen.', 'λ gaat van 38,8 pm naar 19,4 pm. λ is omgekeerd evenredig met √U.'),
      reken('Een elektron heeft een impuls van 3,3 × 10⁻²⁴ kg·m/s. Bereken de golflengte. Gebruik h = 6,6 × 10⁻³⁴ J·s.', .2, 'nm', 'λ = h/p. Reken daarna om van m naar nm.', '6,6 × 10⁻³⁴ / 3,3 × 10⁻²⁴ = 2,0 × 10⁻¹⁰ m = 0,20 nm.', .004),
      kies('Modelgrens', 'Waarom zie je geen buiging als je een voetbal door een deur schiet?',
        ['Een voetbal heeft geen golflengte', 'De golflengte is onvoorstelbaar veel kleiner dan de deur', 'Een voetbal gaat te langzaam'], 1,
        'Buiging zie je alleen als de opening ongeveer zo groot is als de golflengte.', 'De golflengte is ongeveer 10⁻³⁴ m. Elke opening is daarbij vergeleken reusachtig.')
    ]
  },
  onbepaaldheid: {
    verdieping: 'De spreidingen zijn standaardafwijkingen. Voor elke golf in de tijd geldt Δt·Δf ≥ 1/(4π). Voor elke golf in de ruimte geldt hetzelfde voor Δx en de spreiding in 1/λ. Met p = h/λ volgt Δx·Δp ≥ h/(4π). Een Gaussische golf haalt precies de kleinste waarde. Andere vormen zitten erboven.',
    doel: 'Ontdek waarom een golf niet tegelijk een scherpe plaats en een scherpe golflengte heeft.',
    hulp: 'Kies een deel en werk van 1 naar 4. Je begint met geluid. Daarna kijk je naar golven van elektronen.',
    grenzen: 'Dit onderdeel is verdieping. In de syllabi natuurkunde vwo 2026 en 2027 staat de onbepaaldheidsrelatie alleen in de algemene eindterm van F1, zonder formule. De algemene formulering hoeft een leerling niet te kennen. Buiging bij één spleet, de golflengte van De Broglie en het deeltje in een put horen wel bij de specificaties. Controleer de syllabus van het examenjaar van je leerlingen. Model: alle spreidingen zijn standaardafwijkingen. De tonen en elektronen hebben een Gaussische verdeling met de kleinst mogelijke spreiding. Het geluid is een vergelijking: ook daar komt de grens uit het golfkarakter, maar er is geen kansverdeling. Een som van een eindig aantal golven herhaalt zich. De metingen zijn willekeurige trekkingen. Een gemeten product kan daardoor iets onder h/(4π) uitkomen. De stofkorrel heeft een gekozen massa van 10⁻¹² kg.',
    stappen: [
      ['Klap en toon', 'Een klap heeft een duidelijk tijdstip, maar geen duidelijke toonhoogte. Een lange toon heeft een duidelijke toonhoogte, maar geen scherp tijdstip. Een kort geluid bevat namelijk veel verschillende frequenties.', { deel: 'toon', dt: 2 }, 'ob-klap'],
      ['Een piek uit golven', 'Een smalle piek maak je door veel golven met verschillende golflengtes op te tellen. Volgens De Broglie hoort bij elke golflengte een impuls: p = h/λ. Een scherpe plaats geeft dus een grote spreiding in impuls.', { deel: 'golven', aantal: 15, breed: 16 }, 'ob-piek'],
      ['Geen meetfout', 'Je meet bij de ene helft van de elektronen de plaats en bij de andere helft de impuls. Geen enkel elektron wordt twee keer gemeten. Toch geeft een kleine Δx een grote Δp. De spreiding hoort bij de toestand van het elektron.', { deel: 'meten', dx: .15, metingen: 1000 }, 'ob-meetfout'],
      ['Elektron of voetbal', 'Er geldt Δx · Δp ≥ h/(4π). Met Δv = Δp/m zie je het verschil. Een elektron is heel licht en krijgt een grote Δv. Bij een voetbal is Δv te klein om te merken.', { deel: 'deeltje', deeltje: 'voetbal' }, 'ob-voetbal']
    ],
    vragen: [
      kies('Voorspel', 'Een geluid wordt tien keer zo kort. Wat gebeurt er met de kleinst mogelijke Δf?',
        ['Tien keer zo groot', 'Tien keer zo klein', 'Blijft gelijk'], 0, 'Het product van Δt en Δf heeft een vaste ondergrens.', 'Δf is minstens 1/(4πΔt). Een tien keer zo kleine Δt geeft een tien keer zo grote ondergrens.'),
      kies('Vergelijk', 'Golfpakket A is smal en golfpakket B is breed. Beide hebben de kleinst mogelijke Δp. Welk pakket heeft de grootste Δp?',
        ['Pakket A', 'Pakket B', 'Even groot'], 0, 'Voor een smalle piek heb je veel verschillende golflengtes nodig.', 'Pakket A heeft de kleinste Δx. Daar hoort de grootste Δp bij.'),
      kies('Verklaar', 'Waarom heeft een golf met precies één golflengte geen bepaalde plaats?',
        ['De golf is overal even sterk', 'De golf beweegt te snel om te meten', 'De meetapparatuur is niet nauwkeurig genoeg'], 0, 'Zet bij Golven optellen het aantal golven op 1.', 'Zo’n golf gaat overal even sterk door. Er is geen plek waar het deeltje vooral zit.'),
      kies('Lees het beeld', 'Je ziet het toonspectrum van geluid A (vol) en geluid B (streep). Welk geluid duurt het kortst?',
        ['Geluid A', 'Geluid B', 'Even lang'], 0, 'Een kort geluid bevat veel verschillende frequenties.', 'Geluid A heeft het breedste spectrum. Het duurt dus het kortst.'),
      reken('Een elektron heeft Δx = 0,20 nm. Bereken de kleinst mogelijke Δp. Gebruik h = 6,63 × 10⁻³⁴ J·s.', 2.64, '× 10⁻²⁵ kg·m/s',
        'Gebruik Δp = h/(4πΔx). Zet Δx eerst om naar meter. Vul alleen het getal vóór × 10⁻²⁵ in.', '6,63 × 10⁻³⁴ / (4π × 0,20 × 10⁻⁹) = 2,6 × 10⁻²⁵ kg·m/s.', .05),
      kies('Beoordeel', '“Met een beter meetinstrument kom je onder de grens h/(4π).” Wat vind je van deze uitspraak?',
        ['Onjuist, want de grens hoort bij de toestand van het deeltje', 'Juist, want de grens komt door meetfouten', 'Juist, maar alleen als je niet tegen het deeltje botst'], 0, 'Denk aan de elektronen die maar één keer gemeten zijn.', 'De spreiding is een eigenschap van de quantumtoestand. Een beter instrument verandert dat niet.')
    ]
  },
  golfpakket: {
    verdieping: 'Voor een vrij deeltje geldt iℏ ∂Ψ/∂t = −(ℏ²/2m) ∂²Ψ/∂x². Een impulscomponent met k = p/ℏ heeft hoeksnelheid ω(k) = ℏk²/(2m). Het Gaussische pakket groeit volgens Δx(t) = Δx₀√(1 + (ℏt/(2mΔx₀²))²).',
    doel: 'Volg de beweging en spreiding van een vrij golfpakket.',
    hulp: 'Pauzeer en kies een tijd. Vergelijk dan een smal en breed beginpakket bij dezelfde impuls en massa.',
    grenzen: 'Een vrij, niet-relativistisch deeltje in één dimensie. Bij t = 0 is het pakket Gaussisch zonder kwadratische beginfase. De grafiek toont een eindig interval. De norm op de hele lijn blijft één.',
    stappen: [
      ['De vorm van het pakket', 'De golffunctie Ψ heeft twee delen: een reëel deel (Re Ψ) en een imaginair deel (Im Ψ). Tel de kwadraten van die twee op. Dan krijg je |Ψ|²: de kansdichtheid. De oppervlakte onder die grafiek tussen twee plaatsen is de kans dat je het deeltje daar meet.', {}, 'gp-vorm'],
      ['Het midden beweegt', 'Het midden van het pakket beweegt met de snelheid p₀/m. Draai je het teken van p₀ om, dan beweegt het pakket de andere kant op.', { k: -3 }, 'gp-midden'],
      ['Het pakket wordt breder', 'Het pakket bestaat uit golven met verschillende impulsen. Die bewegen niet even snel, dus het pakket loopt uit elkaar. Een smal beginpakket (kleine Δx₀) heeft een grote spreiding in impuls: Δp = ℏ/(2Δx₀).', { sigma: .5 }, 'gp-breder'],
      ['Een grens aan spreidingen', 'Voor de spreidingen (standaardafwijkingen) geldt Δx·Δp ≥ ℏ/2. Dat is geen meetfout: het hoort bij de toestand van het deeltje. Het geldt ook als je perfect meet aan deeltjes die steeds op dezelfde manier zijn gemaakt.', { sigma: .8, k: 0 }, 'gp-grens']
    ],
    vragen: [
      kies('Voorspel', 'Je halveert Δx₀ en houdt de massa en gemiddelde impuls gelijk. Wat gebeurt er met Δp?',
        ['Halveert', 'Verdubbelt', 'Blijft gelijk'], 1, 'Vermenigvuldig Δx₀ met Δp.', 'Bij dit Gaussische beginpakket is Δp = ℏ/(2Δx₀).'),
      kies('Vergelijk', 'Twee Gaussische pakketten in dit model beginnen even breed. Welk pakket spreidt het snelst?',
        ['Het lichte deeltje', 'Het zware deeltje', 'Beide even snel'], 0, 'Bij dezelfde Δp geeft Δv = Δp/m de snelheidsspreiding.', 'Bij dezelfde spreiding in impuls heeft het lichte deeltje een grotere spreiding in snelheid.'),
      kies('Verklaar', 'Waarom blijft Δp bij een vrij golfpakket gelijk?',
        ['Omdat het pakket niet beweegt', 'Omdat er geen kracht werkt: de verdeling van de impulsen verandert niet', 'Omdat positie en impuls dezelfde eenheid hebben'], 1,
        'Er werkt geen kracht op het vrije deeltje.', 'De verdeling van de impulsen blijft gelijk. Dat Δx groter wordt, verandert Δp niet.'),
      kies('Lees de grafiek', 'Bekijk Re Ψ en Im Ψ bij de verticale lijn. Welke uitspraak over |Ψ|² klopt daar?',
        ['|Ψ|² = 0', '|Ψ|² is positief', '|Ψ|² is negatief'], 1, '|Ψ|² = (Re Ψ)² + (Im Ψ)².', 'Re Ψ is hier nul, maar Im Ψ niet. Het kwadraat van Im Ψ geeft dan de hele kansdichtheid.'),
      reken('Bereken Δp/ℏ als Δx₀ = 2,0 nm.', .25, 'nm⁻¹', 'Gebruik 1/(2Δx₀).', '1/(2 × 2,0 nm) = 0,25 nm⁻¹.'),
      kies('Duid het model', 'Wat meet Δx bij dit model?', ['De fout van een meetlat', 'De standaardafwijking van mogelijke positiewaarnemingen', 'De golflengte van het hele pakket'], 1,
        'Denk aan veel metingen aan deeltjes die steeds op dezelfde manier zijn gemaakt.', 'De spreiding is een eigenschap van de quantumtoestand.')
    ]
  },
  tunneling: {
    verdieping: 'Onder de barrière gebruik je κ = √(2m(V₀−E))/ℏ. Met breedte b is T = [1 + V₀² sinh²(κb)/(4E(V₀−E))]⁻¹. Boven de barrière gebruik je sin² in plaats van sinh² en E−V₀ in plaats van V₀−E. Precies bij E = V₀ volgt uit de limiet T = [1 + mb²V₀/(2ℏ²)]⁻¹.',
    doel: 'Volg een golfpakket bij een barrière. Vergelijk het met een klassiek deeltje.',
    hulp: 'Wacht tot het pakket berekend is en speel af. Lees de kansen links, in en rechts van de barrière. Vergelijk ze met R en T.',
    grenzen: 'Niet-relativistisch, één dimensie, rechthoekige verliesvrije barrière. Het golfpakket volgt Crank–Nicolson op een eindig rooster. De grafiek toont een uitsnede. Gemeten pakketkansen omvatten het hele rooster, inclusief kleine staarten.',
    stappen: [
      ['Een klassiek deeltje', 'Heeft een gewoon (klassiek) deeltje minder energie dan de hoogte van de barrière, dan keert het om. Met meer energie gaat het eroverheen.', { klassiek: true }, 'tu-klassiek'],
      ['De golf bij de barrière', 'Is E kleiner dan V₀, dan wordt de golf in de barrière snel zwakker. Is de barrière smal genoeg, dan komt er aan de andere kant toch een zwakke golf uit. Dat heet tunneling.', { energie: 1.7, hoogte: 2.4, breedte: .45 }, 'tu-golf'],
      ['Reflectie en transmissie', 'R is het deel dat terugkaatst (reflectie). T is het deel dat doorgaat (transmissie). Gaat er niets verloren, dan geldt R + T = 1.', { energie: 3.4, hoogte: 2.2 }, 'tu-rt'],
      ['Een pakket in de tijd', 'Een golfpakket bestaat uit golven met verschillende energieën. Tijdens de botsing zit een deel van de kans in de barrière. Vergelijk na de botsing de kans links en rechts met R en T bij de gemiddelde energie.', { sigma: .9 }, 'tu-pakket']
    ],
    vragen: [
      kies('Voorspel', 'Houd E < V₀ vast en maak de barrière breder. Wat gebeurt er met T (het deel dat doorgaat)?',
        ['Wordt kleiner', 'Wordt groter', 'Blijft gelijk'], 0, 'De golf wordt in de barrière steeds zwakker en moet nu verder komen.', 'Door een bredere barrière komt minder. Bij een brede barrière daalt T heel snel (bijna exponentieel).'),
      kies('Vergelijk', 'Een klassiek deeltje en een quantumdeeltje hebben dezelfde energie, lager dan V₀. Wat kan alleen in het quantummodel?',
        ['Dat het deeltje helemaal terugkaatst', 'Dat het deeltje een kans heeft om door de barrière te komen', 'Dat de energie behouden blijft'], 1,
        'De quantumgolf kan ook rechts van de barrière voorkomen.', 'Een deel van de golf komt door de barrière, zonder dat het deeltje energie verliest.'),
      kies('Verklaar', 'Na de botsing is de kans rechts niet precies T bij de gemiddelde energie. Waarom niet?',
        ['Het pakket bevat meerdere energieën', 'De barrière verliest kans', 'De massa verandert tijdens de proef'], 0,
        'Een golfpakket bestaat uit golven met verschillende impulsen.', 'Elke energie in het pakket heeft een eigen T.'),
      kies('Lees een momentopname', 'De grafiek toont de kansen tijdens de botsing. Wat betekent de rechter staaf?',
        ['T is altijd 15%', 'Op dit tijdstip ligt 15% van de kans rechts', '25% van de kans is verloren'], 1,
        'De waarden horen bij één tijdstip tijdens de botsing.', 'De kans rechts kan nog veranderen zolang de golf de barrière niet uit is.'),
      reken('Bij één invallende energie is T = 0,24. Bereken R voor een verliesvrije barrière.', .76, '',
        'Wat terugkaatst en wat doorgaat is samen alles.', 'R = 1 − 0,24 = 0,76.'),
      kies('Modelgrens', 'Kan een deel van de golf terugkaatsen als E > V₀?',
        ['Ja, behalve bij een paar bijzondere energieën (resonanties)', 'Nee, nooit', 'Alleen als E gelijk is aan nul'], 0,
        'Bij de rand van de barrière verandert de golflengte plotseling.', 'De golf moet aan beide randen goed aansluiten. Daardoor kaatst ook boven de barrière een deel terug.')
    ]
  },
  put: {
    verdieping: 'Binnen de wanden is Ψₙ(x) = √(2/L) sin(nπx/L). De factor √(2/L) maakt de integraal van |Ψₙ|² gelijk aan één. De tijdfactor van een enkele toestand verandert de fase en laat |Ψₙ|² gelijk.',
    doel: 'Onderzoek de mogelijke energieën in een put en vergelijk twee golffuncties.',
    hulp: 'Kies n en tel de nulpunten tussen de wanden. Verander daarna de putbreedte. Vergelijk de energiewaarden in eV.',
    grenzen: 'Oneindig hoge wanden, nul potentiaal binnen de put en geen interacties. De drie grafieken tonen afzonderlijke stationaire toestanden. De vergelijking telt de golffuncties niet bij elkaar op.',
    stappen: [
      ['Vaste wanden', 'De golffunctie is nul op beide wanden. In de put past daardoor alleen een geheel aantal halve golflengten.', { n: 1 }, 'put-wanden'],
      ['Energie in niveaus', 'De energie is Eₙ = n²h²/(8mL²). Bij n = 2 is de energie vier keer zo groot als bij n = 1, bij n = 3 negen keer.', { n: 2, ander: 4 }, 'put-niveaus'],
      ['Knopen en buiken', 'In een knoop is Ψ nul. De buiken zijn plekken waar |Ψ| het grootst is. De toestand met n = 3 heeft twee knopen binnen de put.', { n: 3 }, 'put-knopen'],
      ['Een bredere put', 'In een bredere put liggen de energieniveaus dichter bij elkaar. Maak je L twee keer zo groot, dan wordt de energie vier keer zo klein.', { lengte: 2, n: 2 }, 'put-breder']
    ],
    vragen: [
      kies('Voorspel', 'Wat gebeurt met Eₙ als je L verdubbelt?', ['Eₙ wordt vier keer zo groot', 'Eₙ wordt vier keer zo klein', 'Eₙ halveert'], 1,
        'In de noemer staat L².', 'Verdubbelen van L vermenigvuldigt de noemer met 4.'),
      kies('Vergelijk', 'Bij dezelfde n en L heeft A twee keer de massa van B. Welke energie is groter?', ['A', 'B', 'Gelijk'], 1,
        'Eₙ is omgekeerd evenredig met m.', 'B is lichter en heeft daardoor een twee keer zo hoge energie.'),
      kies('Verklaar', 'Waarom kan n in deze put geen nul zijn?', ['Dan zou Ψ overal nul zijn', 'Dan past precies één hele golf', 'De massa zou nul zijn'], 0,
        'Vul n = 0 in in sin(nπx/L).', 'Is Ψ overal nul, dan is de kans om het deeltje te vinden overal nul. Zo’n golffunctie beschrijft geen deeltje.'),
      kies('Lees de grafiek', 'Bekijk de golffunctie tussen de twee wanden. Welke n hoort erbij?', ['n = 2', 'n = 3', 'n = 5'], 1,
        'Het aantal buiken is gelijk aan n.', 'Bij n = 3 passen drie halve golflengten in de put.'),
      reken('Bereken E₂/E₁ voor één put.', 4, '', 'Neem het kwadraat van de verhouding tussen de quantumgetallen.', 'E₂/E₁ = 2²/1² = 4.'),
      kies('Duid het model', 'Wat betekent een negatieve waarde van Ψ in een buik?',
        ['Een negatieve kans', 'Een positieve kansdichtheid na kwadrateren', 'Een knoop'], 1,
        'De kansdichtheid is |Ψ|².', 'Een positieve piek en een negatieve piek geven na kwadrateren allebei een maximum.')
    ]
  },
  orbitalen: {
    verdieping: 'Het model gebruikt Ψₙₗ(x,y,z) = Rₙₗ(r) Yₗ(θ,φ). De radiale functie bevat een Laguerre-polynoom. In de 3D-wolk en de faseweergave geeft het teken van Ψ de relatieve fase aan. Het radiale deel en het hoekdeel kunnen allebei van teken wisselen.',
    doel: 'Vergelijk orbitalen van waterstof: de kanswolk, een doorsnede en de kans per afstand tot de kern.',
    hulp: 'Draai met slepen of met de schuifregelaars. Zet de knoopoppervlakken aan en wissel naar een doorsnede. Vergelijk twee orbitalen op dezelfde schaal.',
    grenzen: 'Exacte radiale en reële hoekfuncties voor één elektron in een niet-relativistisch Coulombveld met een vaste kern. De wolk is een herhaalbare steekproef uit |Ψ|². In doorsneden maakt een relatieve, niet-lineaire kleurschaal zwakke lagen zichtbaar. De ruimtelijke schaal is gelijk bij vergelijken.',
    stappen: [
      ['Wolk als kansverdeling', 'Elke stip is één mogelijke plaats van het elektron, getrokken uit |Ψ|². Waar veel stippen dicht bij elkaar staan, is de kans groot. Op het scherm vallen stippen van voor en achter over elkaar. Draai de wolk om de diepte te zien.', { selectie: 0 }, 'orb-wolk'],
      ['Hoekknopen', 'Een p-orbitaal heeft één knoopvlak: een vlak waar Ψ nul is. Aan de ene kant is Ψ positief, aan de andere kant negatief.', { selectie: 2, variant: 2, knopen: true }, 'orb-hoek'],
      ['Radiale knopen', 'Bij een 2s-orbitaal is Ψ nul op een bol rond de kern. Dat heet een radiale knoop. Kijk in de doorsnede naar de cirkel met straal 2a₀ (bij Z = 1).', { selectie: 1, modus: 'fase', knopen: true }, 'orb-radiaal'],
      ['Plaats en afstand', 'P(r) is de kans om het elektron op afstand r van de kern te vinden, in welke richting dan ook (radiale kansdichtheid). Vlak bij de kern is P(r) klein, want een dunne bolschil heeft daar weinig volume. Er geldt P(r) = r²|Rₙₗ(r)|².', { selectie: 0, modus: 'snede' }, 'orb-afstand']
    ],
    vragen: [
      kies('Voorspel', 'De kernlading Z wordt twee keer zo groot. n en l blijven gelijk. Wat gebeurt er met het orbitaal?',
        ['Het wordt twee keer zo klein', 'Het wordt twee keer zo groot', 'Het blijft even groot'], 0,
        'De afstanden in het orbitaal zijn evenredig met a₀/Z.', 'De grotere kernlading trekt het elektron dichter naar de kern.'),
      kies('Vergelijk', 'Welke toestand heeft een radiale knoop en geen hoekknopen?', ['1s', '2s', '2p'], 1,
        'Gebruik n − l − 1 voor radiale knopen en l voor hoekknopen.', 'Een 2s-orbitaal heeft n = 2 en l = 0, dus één radiale knoop.'),
      kies('Verklaar', 'Waarom is P(r) nul bij r = 0, ook al is |Ψ(0)|² voor 1s positief?',
        ['De bolschil heeft daar nul oppervlak', 'De elektronlading is daar nul', 'De kern houdt alle metingen tegen'], 0,
        'P(r) bevat de factor r².', 'De kans in één punt is iets anders dan de kans op een bepaalde afstand van de kern.'),
      kies('Lees de doorsnede', 'In een Ψ-doorsnede liggen oranje en blauwe gebieden aan weerszijden van een lijn waar Ψ = 0. Wat geeft die lijn aan?',
        ['Een klassieke baan', 'Een knoop in het getoonde vlak', 'Een maximum van |Ψ|²'], 1,
        'Bij welke amplitude is het kwadraat nul?', 'Op die lijn snijdt de doorsnede een oppervlak waar Ψ en |Ψ|² nul zijn.'),
      reken('Hoeveel radiale knopen heeft een 3p-orbitaal?', 1, '', 'Voor p geldt l = 1.', 'n − l − 1 = 3 − 1 − 1 = 1.'),
      kies('Duid het model', 'Wat stellen de stippen in de 3D-wolk samen voor?',
        ['Een tijdreeks van één elektron', 'Een steekproef uit de ruimtelijke kansverdeling', 'Een verzameling vaste elektronen'], 1,
        'Je neemt telkens een positie uit dezelfde verdeling.', 'Waar veel stippen staan, meet je het elektron vaker.')
    ]
  },
  quantumgetallen: {
    verdieping: 'Er zijn 2l + 1 mogelijke waarden voor mₗ. Inclusief twee spinprojecties geeft een schil met hoofdquantumgetal n samen 2n² toestanden. Een reële pₓ- of pᵧ-vorm is een combinatie van de mₗ = −1- en +1-eigentoestanden.',
    doel: 'Vind toegestane combinaties en vergelijk energieniveaus voor één en meerdere elektronen.',
    hulp: 'Kies alle vier quantumgetallen. De toelichting vertelt welke regel geldt als een combinatie niet kan.',
    grenzen: 'Het waterstofachtige model heeft een vaste kern en laat fijnstructuur, Lambverschuiving en externe velden weg. De heliumgrafiek heeft een eigen energienulpunt in de grondtoestand en toont een selectie van gemeten niveaus.',
    stappen: [
      ['Schil en vorm', 'n geeft de schil. Bij een gekozen n mag l lopen van 0 tot n − 1. De letters s, p, d en f horen bij l = 0, 1, 2 en 3.', { n: 3, l: 2 }, 'qg-schil'],
      ['Richting en spin', 'mₗ zegt hoe het orbitaal in de ruimte gericht is (de projectie van het baanimpulsmoment, in eenheden ℏ). mₛ zegt welke kant de spin op staat: +½ of −½ (spinprojectie).', { n: 3, l: 2, ml: -2 }, 'qg-richting'],
      ['Eén elektron', 'Bij één elektron hangt de energie alleen af van n: Eₙ ≈ −13,606 Z²/n² eV. Orbitalen met dezelfde n hebben dan dezelfde energie, welke l ze ook hebben.', { n: 3, l: 0, Z: 1 }, 'qg-een'],
      ['Meerdere elektronen', 'In helium stoten de twee elektronen elkaar af. Daardoor hebben de toestanden 1s2s en 1s2p een verschillende energie. Bij andere atomen gebruik je de opbouwregel als vuistregel voor de volgorde.', { model: 'helium' }, 'qg-meer']
    ],
    vragen: [
      kies('Voorspel', 'Welke l-waarden kun je kiezen bij n = 3?', ['0 tot en met 2', '1 tot en met 3', '0 tot en met 3'], 0,
        'De grootste toegestane l is n − 1.', 'Voor n = 3 zijn s, p en d toegestaan.'),
      kies('Vergelijk', 'Hoe verhouden de energieën van 2s en 2p zich in het eenvoudige waterstofmodel?', ['2s', '2p', 'Ze hebben dezelfde energie'], 2,
        'Bekijk van welke quantumgetallen de formule afhangt.', 'Beide orbitalen hebben n = 2. In dit model bepaalt n bij vaste Z de energie.'),
      kies('Verklaar', 'Waarom mag je de waterstofformule niet zomaar gebruiken voor helium met twee elektronen?',
        ['n is bij helium geen getal', 'Elektronen beïnvloeden elkaar', 'Helium heeft geen kernlading'], 1,
        'Welke interactie komt erbij als er een tweede elektron is?', 'In helium trekt de kern aan de elektronen, en de twee elektronen stoten elkaar af.'),
      kies('Lees een niveaudiagram', 'Lees in het diagram de twee gekozen excitatie-energieën van helium. Welke conclusie klopt?',
        ['De gemeten toestanden hebben dezelfde energie', 'De getoonde 1s2p-toestand ligt hoger', 'De ionisatie-energie is gelijk aan 19,82 eV'], 1,
        'Vergelijk de twee excitatie-energieën bij hetzelfde nulpunt.', '20,96 eV is 1,14 eV hoger dan 19,82 eV.'),
      reken('Hoeveel paren (mₗ, mₛ) zijn er bij l = 2 voor één gekozen n?', 10, '',
        'Tel mₗ van −2 tot +2. Bij elke waarde horen twee waarden van mₛ.', 'Vijf waarden voor mₗ maal twee waarden voor mₛ is tien.'),
      kies('Controleer regels', 'Welke combinatie (n, l, mₗ, mₛ) is toegestaan?', ['(2, 2, 0, +½)', '(3, 1, −2, +½)', '(3, 2, −2, −½)'], 2,
        'Controleer eerst l, dan |mₗ| en als laatste mₛ.', 'l = 2 kan bij n = 3. |mₗ| = 2 is toegestaan en mₛ = −½ ook.')
    ]
  }
};

// De eerste ronde start met de vaste instapgetallen. Na een afgeronde
// ronde verandert de berekening. De antwoordvolgorde wisselt per ronde.
export function oefenvragen(onderdeel, vervolg) {
  const vragen = lesstof[onderdeel].vragen.map(vraag => {
    if (!vraag.keuzes) return vraag;
    const items = vraag.keuzes.map((tekst, i) => ({ tekst, juist: i === vraag.goed }));
    for (let i = items.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [items[i], items[j]] = [items[j], items[i]];
    }
    return { ...vraag, keuzes: items.map(item => item.tekst), goed: items.findIndex(item => item.juist) };
  });
  const format = waarde => String(waarde).replace('.', ',');
  const i = Math.floor(Math.random() * 3);
  const andereBerekening = {
    spleten() {
      const L = [1, 1.5, 3][i];
      return reken(`Bereken Δy bij λ = 600 nm, L = ${format(L)} m en d = 0,60 mm. Gebruik Δy ≈ λL/d (dat mag bij kleine hoeken).`,
        L, 'mm', vragen[4].hint, `λL/d = ${format(L)} mm.`);
    },
    fotoelektrisch() {
      const [E, W, k] = [[4.1, 2.5, 1.6], [6.2, 4.7, 1.5], [7, 4.3, 2.7]][i];
      return reken(`Een foton heeft een energie van ${format(E.toFixed(1))} eV. De uittree-energie is ${format(W.toFixed(1))} eV. Bereken de energie van het snelste elektron.`,
        k, 'eV', vragen[4].hint, `${format(E.toFixed(1))} − ${format(W.toFixed(1))} = ${format(k.toFixed(1))} eV.`);
    },
    materiegolf() {
      const [p, golf] = [['1,1', .6], ['6,6', .1], ['2,2', .3]][i];
      return reken(`Een elektron heeft een impuls van ${p} × 10⁻²⁴ kg·m/s. Bereken de golflengte. Gebruik h = 6,6 × 10⁻³⁴ J·s.`,
        golf, 'nm', vragen[4].hint, `6,6 × 10⁻³⁴ / ${p} × 10⁻²⁴ = ${format(golf)} × 10⁻⁹ m = ${format(golf)} nm.`, .004);
    },
    onbepaaldheid() {
      const [dx, dp] = [['0,10', 5.28], ['0,25', 2.11], ['0,50', 1.06]][i];
      return reken(`Een elektron heeft Δx = ${dx} nm. Bereken de kleinst mogelijke Δp. Gebruik h = 6,63 × 10⁻³⁴ J·s.`,
        dp, '× 10⁻²⁵ kg·m/s', vragen[4].hint, `6,63 × 10⁻³⁴ / (4π × ${dx} × 10⁻⁹) = ${format(dp)} × 10⁻²⁵ kg·m/s.`, .05);
    },
    golfpakket() {
      const sigma = [0.5, 1, 2.5][i];
      return reken(`Bereken Δp/ℏ als Δx₀ = ${format(sigma)} nm.`, 1 / (2 * sigma), 'nm⁻¹',
        vragen[4].hint, `1/(2 × ${format(sigma)} nm) = ${format(1 / (2 * sigma))} nm⁻¹.`);
    },
    tunneling() {
      const T = [.12, .42, .83][i];
      const R = Math.round((1 - T) * 100) / 100;
      return reken(`Bij één invallende energie is T = ${format(T)}. Bereken R voor een verliesvrije barrière.`,
        R, '', vragen[4].hint, `R = 1 − ${format(T)} = ${format(R)}.`);
    },
    put() {
      const n = [3, 4, 5][i];
      return reken(`Bereken de verhouding Eₙ/E₁ voor n = ${n} in één put.`, n ** 2, '',
        vragen[4].hint, `Eₙ/E₁ = ${n}²/1² = ${n ** 2}.`);
    },
    orbitalen() {
      const [n, l] = [[2, 0], [3, 2], [3, 0]][i];
      return reken(`Hoeveel radiale knopen heeft een ${n + 'spd'[l]}-orbitaal?`, n - l - 1, '',
        `Gebruik n − l − 1 met l = ${l}.`, `${n} − ${l} − 1 = ${n - l - 1}.`);
    },
    quantumgetallen() {
      const l = [0, 1, 3][i];
      return reken(`Hoeveel paren (mₗ, mₛ) zijn er bij l = ${l} voor één gekozen n?`, 2 * (2 * l + 1), '',
        'Tel alle gehele mₗ van −l tot +l.', `${2 * l + 1} waarden voor mₗ maal twee waarden van mₛ.`);
    }
  };
  if (vervolg) vragen[4] = andereBerekening[onderdeel]();
  return vragen;
}
