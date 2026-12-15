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
      ['Van stip naar patroon', 'Eén detectie levert één stip op een onvoorspelbare plek op. Na veel herhalingen zie je waar de kans groter is.', {}],
      ['Twee doorgangen', 'Bij coherente spleten is het faseverschil op elk punt van het scherm stabiel. Het verschilt van punt tot punt door het verschil in weglengte. De amplitudes kunnen elkaar versterken of opheffen.', { d: .7 }],
      ['Breedte en afstand', 'De verreveldverdeling per hoek is evenredig met sinc²(πa sin θ/λ) · cos²(πd sin θ/λ). Dicht bij het midden geldt Δy ≈ λL/d voor de afstand tussen faseordes. Het brede diffractieprofiel kan de werkelijke pieken iets verschuiven.', { a: .17 }],
      ['Padinformatie', 'Bij volledig onderscheidbare paden tel je de twee afzonderlijke kansen op. Het snelle interferentiepatroon verdwijnt. Diffractie door de eindige breedte van elke spleet blijft.', { modus: 'pad' }]
    ],
    vragen: [
      kies('Voorspel', 'Je vergroot λ en houdt d en L vast. Wat gebeurt er dicht bij het midden met de afstand tussen faseordes?',
        ['Groter', 'Kleiner', 'Gelijk'], 0, 'λ staat in de teller van λL/d.', 'Een grotere golflengte vergroot Δy als d en L gelijk blijven.'),
      kies('Vergelijk', 'A heeft een bredere spleet dan B. Beide hebben één spleet, dezelfde golflengte en dezelfde schermafstand. Welk centraal diffractiemaximum is breder?',
        ['A', 'B', 'Even breed'], 1, 'Het eerste minimum voldoet aan a sin θ = λ.', 'Bij een kleinere spleetbreedte moet sin θ groter zijn voor het eerste minimum.'),
      kies('Verklaar', 'Wat blijft over bij twee spleten met perfecte padinformatie?',
        ['De snelle strepen', 'De diffractie-envelop', 'Een overal gelijke kans'], 1, 'Elke afzonderlijke spleet blijft een eindige breedte houden.', 'Interferentie verdwijnt wanneer de paden volledig onderscheidbaar zijn. De afzonderlijke diffractieprofielen blijven bestaan.'),
      kies('Lees een meting', 'Bekijk het histogram van drie even brede positievakken. Wat betekent het hoogste vak?',
        ['De deeltjes volgen daar dezelfde baan', 'In dat positiegebied vielen de meeste detecties', 'Elk toekomstig deeltje valt daar'], 1, 'Een vak telt waarnemingen binnen een positiegebied.', 'Het histogram schat de kansverdeling uit een eindig aantal afzonderlijke detecties.'),
      reken('Bereken Δy bij λ = 500 nm, L = 2,0 m en d = 0,50 mm. Gebruik de kleine-hoekbenadering.', 2, 'mm',
        'Zet λ en d eerst om naar meter. Reken het resultaat daarna om naar mm.', 'λL/d = 0,002 m = 2,0 mm.'),
      kies('Modelgrens', 'Wanneer is Δy ≈ λL/d bruikbaar?',
        ['Ook bij zeer grote hoeken', 'Dicht bij het midden, waar sin θ ≈ tan θ', 'Alleen als er één spleet openstaat'], 1,
        'Schermpositie y = L tan θ. Het faseverschil hangt af van sin θ.', 'Voor kleine θ in radialen zijn tan θ en sin θ bijna gelijk.')
    ]
  },
  onbepaaldheid: {
    verdieping: 'De spreidingen zijn standaardafwijkingen. Voor elke golf in de tijd geldt Δt·Δf ≥ 1/(4π). Voor elke golf in de ruimte geldt hetzelfde voor Δx en de spreiding in 1/λ. Met p = h/λ volgt Δx·Δp ≥ h/(4π). Een Gaussische golf haalt precies de kleinste waarde. Andere vormen zitten erboven.',
    doel: 'Ontdek waarom een golf niet tegelijk een scherpe plaats en een scherpe golflengte heeft.',
    hulp: 'Kies een deel en werk van 1 naar 4. Je begint met geluid. Daarna kijk je naar golven van elektronen.',
    grenzen: 'Dit onderdeel is verdieping. In de syllabus natuurkunde vwo 2026 staat de onbepaaldheidsrelatie alleen in de algemene eindterm van F1, zonder formule. Buiging bij één spleet, de golflengte van De Broglie en het deeltje in een put horen wel bij de specificaties. Controleer de syllabus van het examenjaar van je leerlingen. Model: alle spreidingen zijn standaardafwijkingen. De tonen en elektronen hebben een Gaussische verdeling met de kleinst mogelijke spreiding. Het geluid is een vergelijking: ook daar komt de grens uit het golfkarakter, maar er is geen kansverdeling. Een som van een eindig aantal golven herhaalt zich. De metingen zijn willekeurige trekkingen. Een gemeten product kan daardoor iets onder h/(4π) uitkomen. De stofkorrel heeft een gekozen massa van 10⁻¹² kg.',
    stappen: [
      ['Klap en toon', 'Een klap heeft een duidelijk tijdstip, maar geen duidelijke toonhoogte. Een lange toon heeft een duidelijke toonhoogte, maar geen scherp tijdstip. Een kort geluid bevat namelijk veel verschillende frequenties.', { deel: 'toon', dt: 2 }],
      ['Een piek uit golven', 'Een smalle piek maak je door veel golven met verschillende golflengtes op te tellen. Volgens De Broglie hoort bij elke golflengte een impuls: p = h/λ. Een scherpe plaats geeft dus een grote spreiding in impuls.', { deel: 'golven', aantal: 15, breed: 16 }],
      ['Geen meetfout', 'Je meet bij de ene helft van de elektronen de plaats en bij de andere helft de impuls. Geen enkel elektron wordt twee keer gemeten. Toch geeft een kleine Δx een grote Δp. De spreiding hoort bij de toestand van het elektron.', { deel: 'meten', dx: .15, metingen: 1000 }],
      ['Elektron of voetbal', 'Er geldt Δx · Δp ≥ h/(4π). Met Δv = Δp/m zie je het verschil. Een elektron is heel licht en krijgt een grote Δv. Bij een voetbal is Δv te klein om te merken.', { deel: 'deeltje', deeltje: 'voetbal' }]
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
      ['De vorm van het pakket', 'De golffunctie Ψ heeft een reëel en een imaginair deel. Tel hun kwadraten op om de kansdichtheid |Ψ|² te krijgen. De oppervlakte onder die grafiek tussen twee posities geeft de kans op een detectie in dat interval.', {}],
      ['Het midden beweegt', 'Het midden verplaatst zich met p₀/m. Keer het teken van p₀ om en de bewegingsrichting draait om.', { k: -3 }],
      ['Het pakket wordt breder', 'De impulscomponenten hebben verschillende snelheden. Een kleinere beginbreedte Δx₀ geeft een grotere Δp. Voor dit pakket geldt Δp = ℏ/(2Δx₀).', { sigma: .5 }],
      ['Een grens aan spreidingen', 'De standaardafwijkingen voldoen aan Δx·Δp ≥ ℏ/2. Dit gaat over de kansen in een quantumtoestand. De relatie geldt ook voor ideale metingen aan identiek voorbereide deeltjes.', { sigma: .8, k: 0 }]
    ],
    vragen: [
      kies('Voorspel', 'Je halveert Δx₀ en houdt de massa en gemiddelde impuls gelijk. Wat gebeurt er met Δp?',
        ['Halveert', 'Verdubbelt', 'Blijft gelijk'], 1, 'Vermenigvuldig Δx₀ met Δp.', 'Bij dit Gaussische beginpakket is Δp = ℏ/(2Δx₀).'),
      kies('Vergelijk', 'Twee Gaussische pakketten in dit model beginnen even breed. Welk pakket spreidt het snelst?',
        ['Het lichte deeltje', 'Het zware deeltje', 'Beide even snel'], 0, 'Bij dezelfde Δp geeft Δv = Δp/m de snelheidsspreiding.', 'Voor het lichte deeltje hoort bij dezelfde impulsverdeling een grotere spreiding in snelheid.'),
      kies('Verklaar', 'Waarom blijft Δp bij een vrij golfpakket gelijk?',
        ['Omdat het pakket niet beweegt', 'Omdat de vrije evolutie alleen de fases van impulscomponenten verandert', 'Omdat positie en impuls dezelfde eenheid hebben'], 1,
        'Er werkt geen kracht op het vrije deeltje.', 'De impulsverdeling blijft gelijk. De toenemende Δx verandert Δp niet.'),
      kies('Lees de grafiek', 'Bekijk Re Ψ en Im Ψ bij de verticale lijn. Welke uitspraak over |Ψ|² klopt daar?',
        ['|Ψ|² = 0', '|Ψ|² is positief', '|Ψ|² is negatief'], 1, '|Ψ|² = (Re Ψ)² + (Im Ψ)².', 'Het imaginaire deel levert hier de volledige kansdichtheid.'),
      reken('Bereken Δp/ℏ als Δx₀ = 2,0 nm.', .25, 'nm⁻¹', 'Gebruik 1/(2Δx₀).', '1/(2 × 2,0 nm) = 0,25 nm⁻¹.'),
      kies('Duid het model', 'Wat meet Δx bij dit model?', ['De fout van een meetlat', 'De standaardafwijking van mogelijke positiewaarnemingen', 'De golflengte van het hele pakket'], 1,
        'Denk aan veel metingen aan identiek voorbereide deeltjes.', 'De spreiding is een eigenschap van de quantumtoestand.')
    ]
  },
  tunneling: {
    verdieping: 'Onder de barrière gebruik je κ = √(2m(V₀−E))/ℏ. Met breedte b is T = [1 + V₀² sinh²(κb)/(4E(V₀−E))]⁻¹. Boven de barrière gebruik je sin² in plaats van sinh² en E−V₀ in plaats van V₀−E. Precies bij E = V₀ volgt uit de limiet T = [1 + mb²V₀/(2ℏ²)]⁻¹.',
    doel: 'Volg een golfpakket bij een barrière. Vergelijk het met een klassiek deeltje.',
    hulp: 'Wacht tot het pakket berekend is en speel af. Lees de kansen links, in en rechts van de barrière. Vergelijk ze met de stationaire R en T.',
    grenzen: 'Niet-relativistisch, één dimensie, rechthoekige verliesvrije barrière. Het golfpakket volgt Crank–Nicolson op een eindig rooster. De grafiek toont een uitsnede. Gemeten pakketkansen omvatten het hele rooster, inclusief kleine staarten.',
    stappen: [
      ['Een klassiek deeltje', 'Onder de barrièrehoogte keert het klassieke deeltje om. Bij een hogere energie kan het deeltje over de barrière.', { klassiek: true }],
      ['De golf bij de barrière', 'Bij E < V₀ dooft de stationaire golf in een brede barrière snel uit. Bij een eindige breedte kan een doorgelaten golf ontstaan.', { energie: 1.7, hoogte: 2.4, breedte: .45 }],
      ['Reflectie en transmissie', 'Voor één invallende energie zijn R en T de fracties van de invallende kansstroom. Voor de verliesvrije barrière geldt R + T = 1.', { energie: 3.4, hoogte: 2.2 }],
      ['Een pakket in de tijd', 'Een golfpakket bevat een reeks impulsen en energieën. Tijdens de botsing kan er kans in de barrière zitten. Vergelijk na de botsing de linker- en rechterkans met R en T bij de centrale energie.', { sigma: .9 }]
    ],
    vragen: [
      kies('Voorspel', 'Houd E < V₀ vast en maak de barrière breder. Wat gebeurt er met de stationaire T?',
        ['Wordt kleiner', 'Wordt groter', 'Blijft gelijk'], 0, 'Het uitdovende deel van de golf moet verder reiken.', 'Onder de barrièrehoogte daalt T met de breedte. Bij een brede barrière is die daling nagenoeg exponentieel.'),
      kies('Vergelijk', 'Een klassiek deeltje en een quantumtoestand hebben dezelfde energie onder V₀. Wat kan bij een eindige barrière alleen in het quantummodel?',
        ['Volledige terugkeer van een klassiek deeltje', 'Een positieve transmissiekans', 'Behoud van energie'], 1,
        'De stationaire quantumgolf kan ook rechts een amplitude hebben.', 'De quantumtoestand kan zonder energieverlies een doorgelaten deel hebben.'),
      kies('Verklaar', 'Waarom is de rechterkans van een uitgegaan pakket niet precies T bij de centrale energie?',
        ['Het pakket bevat meerdere energieën', 'De barrière verliest kans', 'De massa verandert tijdens de proef'], 0,
        'Een golfpakket is opgebouwd uit meerdere impulsen.', 'Elke impulscomponent ondervindt een eigen transmissie.'),
      kies('Lees een momentopname', 'De grafiek toont de kansen tijdens de botsing. Wat betekent de rechter staaf?',
        ['Stationair T = 15%', 'Op dit tijdstip ligt 15% van de kans rechts', '25% van de kans is verloren'], 1,
        'De waarden horen bij één tijdstip tijdens de botsing.', 'De rechterkans kan verder veranderen als de golf de barrière verlaat.'),
      reken('Bij één invallende energie is T = 0,24. Bereken R voor een verliesvrije barrière.', .76, '',
        'De uitgaande kansstromen moeten samen de invallende kansstroom geven.', 'R = 1 − 0,24 = 0,76.'),
      kies('Modelgrens', 'Kan er stationaire reflectie zijn als E > V₀?',
        ['Ja, behalve bij onder meer transmissieresonanties', 'Nee, nooit', 'Alleen als E gelijk is aan nul'], 0,
        'Een abrupte sprong verandert het golfgetal.', 'De golf moet aan beide randen aansluiten. Ook boven de barrière kan daardoor een gereflecteerde golf ontstaan.')
    ]
  },
  put: {
    verdieping: 'Binnen de wanden is Ψₙ(x) = √(2/L) sin(nπx/L). De factor √(2/L) maakt de integraal van |Ψₙ|² gelijk aan één. De tijdfactor van een enkele toestand verandert de fase en laat |Ψₙ|² gelijk.',
    doel: 'Onderzoek de mogelijke energieën in een put en vergelijk twee golffuncties.',
    hulp: 'Kies n en tel nulpunten binnen de wanden. Verander daarna de putbreedte. Vergelijk de energiewaarden in eV.',
    grenzen: 'Oneindig hoge wanden, nul potentiaal binnen de put en geen interacties. De drie grafieken tonen afzonderlijke stationaire toestanden. De vergelijking telt de golffuncties niet bij elkaar op.',
    stappen: [
      ['Vaste wanden', 'De golffunctie is nul op beide wanden. In de put past daardoor alleen een geheel aantal halve golflengten.', { n: 1 }],
      ['Energie in niveaus', 'De energie volgt Eₙ = n²h²/(8mL²). Met een grotere n groeit de energie kwadratisch.', { n: 2, ander: 4 }],
      ['Knopen en buiken', 'In een knoop is Ψ nul. De buiken zijn plekken waar |Ψ| het grootst is. De toestand met n = 3 heeft twee knopen binnen de put.', { n: 3 }],
      ['Een bredere put', 'Een bredere put heeft minder ver uit elkaar liggende energieniveaus. De energie wordt vier keer zo klein als L verdubbelt.', { lengte: 2, n: 2 }]
    ],
    vragen: [
      kies('Voorspel', 'Wat gebeurt met Eₙ als je L verdubbelt?', ['Eₙ wordt vier keer zo groot', 'Eₙ wordt vier keer zo klein', 'Eₙ halveert'], 1,
        'In de noemer staat L².', 'Verdubbelen van L vermenigvuldigt de noemer met 4.'),
      kies('Vergelijk', 'Bij dezelfde n en L heeft A twee keer de massa van B. Welke energie is groter?', ['A', 'B', 'Gelijk'], 1,
        'Eₙ is omgekeerd evenredig met m.', 'B is lichter en heeft daardoor een twee keer zo hoge energie.'),
      kies('Verklaar', 'Waarom kan n in deze put geen nul zijn?', ['Dan zou Ψ overal nul zijn', 'Dan past precies één hele golf', 'De massa zou nul zijn'], 0,
        'Vul n = 0 in in sin(nπx/L).', 'Een overal nul zijnde golffunctie heeft norm nul en kan geen deeltje beschrijven.'),
      kies('Lees de grafiek', 'Bekijk de golffunctie tussen de twee wanden. Welke n hoort erbij?', ['n = 2', 'n = 3', 'n = 5'], 1,
        'Het aantal buiken is gelijk aan n.', 'Bij n = 3 passen drie halve golflengten in de put.'),
      reken('Bereken E₂/E₁ voor één put.', 4, '', 'Neem het kwadraat van de verhouding tussen de quantumgetallen.', 'E₂/E₁ = 2²/1² = 4.'),
      kies('Duid het model', 'Wat betekent een negatieve waarde van Ψ in een buik?',
        ['Een negatieve kans', 'Een positieve kansdichtheid na kwadrateren', 'Een node'], 1,
        'De kansdichtheid is |Ψ|².', 'Zowel een positieve als een negatieve uiterste amplitude geeft na kwadrateren een maximum.')
    ]
  },
  orbitalen: {
    verdieping: 'Het model gebruikt Ψₙₗ(x,y,z) = Rₙₗ(r) Yₗ(θ,φ). De radiale functie bevat een Laguerre-polynoom. In de 3D-wolk en de faseweergave geeft het teken van Ψ de relatieve fase aan. Het radiale deel en het hoekdeel kunnen allebei van teken wisselen.',
    doel: 'Vergelijk kanswolken, doorsneden en radiale verdelingen van waterstofachtige orbitalen.',
    hulp: 'Draai met slepen of de schuifregelaars. Zet knoopoppervlakken aan en wissel naar een doorsnede. Vergelijk twee orbitalen op dezelfde ruimtelijke schaal.',
    grenzen: 'Exacte radiale en reële hoekfuncties voor één elektron in een niet-relativistisch Coulombveld met een vaste kern. De wolk is een herhaalbare steekproef uit |Ψ|². In doorsneden maakt een relatieve, niet-lineaire kleurschaal zwakke lagen zichtbaar. De ruimtelijke schaal is gelijk bij vergelijken.',
    stappen: [
      ['Wolk als kansverdeling', 'Elke stip is een getrokken positie uit |Ψ|². Waar in 3D meer stippen per klein volume vallen, is de kansdichtheid groter. Op het scherm kunnen punten uit verschillende dieptes over elkaar vallen. Draai de wolk om diepte te zien.', { selectie: 0 }],
      ['Hoekknopen', 'Een p-orbitaal heeft één knoopvlak. Aan weerszijden heeft de reële golffunctie een tegengesteld teken.', { selectie: 2, variant: 2, knopen: true }],
      ['Radiale knopen', 'Bij een 2s-orbitaal is Ψ nul op een bol rond de kern. Kijk in de doorsnede naar de cirkel met straal 2a₀ voor Z = 1.', { selectie: 1, modus: 'fase', knopen: true }],
      ['Plaats en afstand', 'De radiale kansdichtheid P(r) telt alle richtingen op een bolschil samen. Voor genormeerde hoekfuncties is P(r) = r²|Rₙₗ(r)|². Een dunne bolschil vlak bij de kern heeft weinig volume.', { selectie: 0, modus: 'snede' }]
    ],
    vragen: [
      kies('Voorspel', 'Wat gebeurt er met een waterstofachtig orbitaal als Z verdubbelt bij hetzelfde n en l?',
        ['De karakteristieke afstanden halveren', 'Ze verdubbelen', 'Ze blijven gelijk'], 0,
        'De lengteschaal is a₀/Z.', 'De grotere kernlading trekt de kansverdeling samen.'),
      kies('Vergelijk', 'Welke toestand heeft een radiale knoop en geen hoekknopen?', ['1s', '2s', '2p'], 1,
        'Gebruik n − l − 1 voor radiale knopen en l voor hoekknopen.', 'Een 2s-orbitaal heeft n = 2 en l = 0, dus één radiale knoop.'),
      kies('Verklaar', 'Waarom is P(r) nul bij r = 0, ook al is |Ψ(0)|² voor 1s positief?',
        ['De bolschil heeft daar nul oppervlak', 'De elektronlading is daar nul', 'De kern houdt alle metingen tegen'], 0,
        'P(r) bevat de factor r².', 'De ruimtelijke dichtheid bij één punt en kans per afstandsinterval zijn verschillende grootheden.'),
      kies('Lees de doorsnede', 'In een Ψ-doorsnede liggen oranje en blauwe gebieden aan weerszijden van een lijn waar Ψ = 0. Wat geeft die lijn aan?',
        ['Een klassieke baan', 'Een knoop in het getoonde vlak', 'Een maximum van |Ψ|²'], 1,
        'Bij welke amplitude is het kwadraat nul?', 'De doorsnede snijdt een oppervlak waarop Ψ en |Ψ|² nul zijn.'),
      reken('Hoeveel radiale knopen heeft een 3p-orbitaal?', 1, '', 'Voor p geldt l = 1.', 'n − l − 1 = 3 − 1 − 1 = 1.'),
      kies('Duid het model', 'Wat stellen de stippen in de 3D-wolk samen voor?',
        ['Een tijdreeks van één elektron', 'Een steekproef uit de ruimtelijke kansverdeling', 'Een verzameling vaste elektronen'], 1,
        'Je neemt telkens een positie uit dezelfde verdeling.', 'De dichtheid van de stippen geeft aan waar positiemetingen in deze toestand vaker uitkomen.')
    ]
  },
  quantumgetallen: {
    verdieping: 'Er zijn 2l + 1 mogelijke waarden voor mₗ. Inclusief twee spinprojecties geeft een schil met hoofdquantumgetal n samen 2n² toestanden. Een reële pₓ- of pᵧ-vorm is een combinatie van de mₗ = −1- en +1-eigentoestanden.',
    doel: 'Vind toegestane combinaties en vergelijk energieniveaus voor één en meerdere elektronen.',
    hulp: 'Kies alle vier quantumgetallen. De toelichting vertelt welke regel geldt als een combinatie niet kan.',
    grenzen: 'Het waterstofachtige model heeft een vaste kern en laat fijnstructuur, Lambverschuiving en externe velden weg. De heliumgrafiek heeft een eigen energienulpunt in de grondtoestand en toont een selectie van gemeten niveaus.',
    stappen: [
      ['Schil en vorm', 'n geeft de schil. Bij een gekozen n mag l lopen van 0 tot n − 1. De letters s, p, d en f horen bij l = 0, 1, 2 en 3.', { n: 3, l: 2 }],
      ['Richting en spinprojectie', 'mₗ geeft de projectie van het baanimpulsmoment in een gekozen richting, in eenheden ℏ. mₛ geeft de spinprojectie en is +½ of −½.', { n: 3, l: 2, ml: -2 }],
      ['Eén elektron', 'In het eenvoudige Coulombmodel is Eₙ ≈ −13,606 Z²/n² eV. Verschillende l-waarden bij hetzelfde n hebben hierin dezelfde energie.', { n: 3, l: 0, Z: 1 }],
      ['Meerdere elektronen', 'In helium beïnvloeden de twee elektronen elkaars energie. De getoonde 1s2s- en 1s2p-toestanden hebben verschillende gemeten excitatie-energieën. Voor de bezetting van andere atomen is de opbouwregel een vuistregel.', { model: 'helium' }]
    ],
    vragen: [
      kies('Voorspel', 'Welke l-waarden kun je kiezen bij n = 3?', ['0 tot en met 2', '1 tot en met 3', '0 tot en met 3'], 0,
        'De grootste toegestane l is n − 1.', 'Voor n = 3 zijn s, p en d toegestaan.'),
      kies('Vergelijk', 'Hoe verhouden de energieën van 2s en 2p zich in het eenvoudige waterstofmodel?', ['2s', '2p', 'Ze hebben dezelfde energie'], 2,
        'Bekijk van welke quantumgetallen de formule afhangt.', 'Beide orbitalen hebben n = 2. In dit model bepaalt n bij vaste Z de energie.'),
      kies('Verklaar', 'Waarom mag je de waterstofformule niet zomaar gebruiken voor helium met twee elektronen?',
        ['n is bij helium geen getal', 'Elektronen beïnvloeden elkaar', 'Helium heeft geen kernlading'], 1,
        'Welke interactie komt erbij als er een tweede elektron is?', 'In helium werken zowel de aantrekkende kernkracht als de afstoting tussen de elektronen op de elektronen.'),
      kies('Lees een niveaudiagram', 'Lees in het diagram de twee gekozen excitatie-energieën van helium. Welke conclusie klopt?',
        ['De gemeten toestanden hebben dezelfde energie', 'De getoonde 1s2p-toestand ligt hoger', 'De ionisatie-energie is gelijk aan 19,82 eV'], 1,
        'Vergelijk de twee excitatie-energieën bij hetzelfde nulpunt.', '20,96 eV is 1,14 eV hoger dan 19,82 eV.'),
      reken('Hoeveel paren (mₗ, mₛ) zijn er bij l = 2 voor één gekozen n?', 10, '',
        'Tel mₗ van −2 tot +2 en gebruik voor elke waarde twee spinprojecties.', 'Vijf waarden voor mₗ maal twee waarden voor mₛ is tien.'),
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
      return reken(`Bereken Δy bij λ = 600 nm, L = ${format(L)} m en d = 0,60 mm. Gebruik de kleine-hoekbenadering.`,
        L, 'mm', vragen[4].hint, `λL/d = ${format(L)} mm.`);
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
        'Tel alle gehele mₗ van −l tot +l.', `${2 * l + 1} waarden voor mₗ maal twee spinprojecties.`);
    }
  };
  if (vervolg) vragen[4] = andereBerekening[onderdeel]();
  return vragen;
}
