const sensor = (id, name, part, explanation, lag, resolution) => ({ id, name, part, explanation, lag, resolution });
export const modules = [
  {
    id: 'druk', name: 'Drukmeting', tag: 'PT-101', unit: 'kPa', range: 300, keys: ['speed', 'valve', 'level', 'atmosphere'],
    intro: 'Meet aan de zuig- of perszijde van de pomp. Kies waar je de druk mee vergelijkt.',
    sensors: [
      sensor('mano', 'U-buismanometer', 'Vloeistofkolom', 'Het hoogteverschil tussen de twee vloeistofspiegels geeft Δp = ρ × g × Δh. De schaal toont kPa.', 0.9, 0.5),
      sensor('bourdon', 'Bourdonmanometer', 'Gebogen buis en hefboom', 'De ovale buis wil rechter worden bij overdruk. Een hefboom en tandwielen draaien de wijzer.', 0.45, 1),
      sensor('membrane', 'Membraansensor', 'Gegolfd membraan', 'Druk aan beide kanten buigt het membraan. Een omzetter maakt van die vervorming een meetsignaal.', 0.18, 0.1)
    ],
    formula: 'p absoluut = p overdruk + p atmosfeer. Bij drukverschil geldt Δp = p hoog − p laag. Wissel de poorten om en het teken draait om.',
    task: 'Houd het toerental vast. Vergelijk zuigdruk, persdruk en het drukverschil bij drie klepstanden. Verklaar waarom de absolute druk mee verandert met de luchtdruk.',
    limits: 'De U-buis heeft in het model een zware meetvloeistof. Mechanische slag, schaal en membraanvervorming zijn uitvergroot.',
    source: ['OpenStax · Measuring Pressure', 'https://openstax.org/books/college-physics-2e/pages/11-6-gauge-pressure-absolute-pressure-and-pressure-measurement']
  },
  {
    id: 'temperatuur', name: 'Temperatuurmeting', tag: 'TT-101', unit: '°C', range: 100, keys: ['temp'],
    intro: 'Meet het water in de tank of bekijk het modeloppervlak met een IR-meter.',
    sensors: [
      sensor('tc', 'Thermokoppel type K', 'Las tussen twee metalen', 'De meetlas en de referentielas hebben verschillende temperaturen. De meter compenseert de temperatuur van de aansluitklemmen.', 0.7, 0.1),
      sensor('pt', 'Pt100', 'Platina-element', 'Platina wordt bij verwarmen minder geleidend. De Pt100 is 100 Ω bij 0 °C. Vierdradig meten elimineert in dit model de leidingweerstand.', 2.5, 0.1),
      sensor('ntc', 'NTC-thermistor', 'Halfgeleiderparel', 'Bij verwarmen daalt de weerstand van de NTC sterk. De meter rekent deze kromme om naar temperatuur.', 1.15, 0.1),
      sensor('ir', 'Infraroodmeter', 'Lens en detector', 'De lens richt warmtestraling op een detector. De meter gebruikt de ingestelde emissiviteit om een oppervlaktetemperatuur te berekenen.', 0.16, 0.1)
    ],
    formula: 'Type K gebruikt hier 0,041 mV/°C rond kamertemperatuur. Na één tijdconstante τ heeft een eerste-ordesensor circa 63% van een temperatuurstap afgelegd.',
    task: 'Vergelijk een Pt100 en een thermokoppel. Maak een temperatuurstap van 30 °C, bepaal voor beide de 63%-tijd en herhaal met een grotere tijdconstante. Voeg een nulafwijking toe en vergelijk de aanwijzing vóór en na nul bijstellen.',
    limits: 'Typische voorbeeldtijden. Pt100 volgens de Callendar–Van Dusen-kromme boven 0 °C. De IR-meter ziet een grijs modeloppervlak op watertemperatuur met uniforme achtergrond.',
    source: ['NIST · ITS-90 Thermocouple Database', 'https://srdata.nist.gov/its90/main/']
  },
  {
    id: 'debiet', name: 'Debietmeting', tag: 'FT-101', unit: 'L/s', range: 4, keys: ['speed', 'valve', 'density'],
    intro: 'Vergelijk vijf meetprincipes in dezelfde persleiding.',
    sensors: [
      sensor('venturi', 'Venturimeter', 'Geleidelijke vernauwing en twee aftappen', 'In de keel stroomt water sneller. De druk daalt. De zender gebruikt het drukverschil om debiet te bepalen.', 0.38, 0.01),
      sensor('flange', 'Meetflens', 'Plaat met scherpe opening', 'De plaat dwingt de vloeistof door een klein gat. Een drukverschil tussen beide aftappen verraadt het debiet.', 0.5, 0.01),
      sensor('rota', 'Rotameter', 'Vlotter in taps toelopende buis', 'Meer stroming tilt de vlotter op. Hoger in de buis kan meer vloeistof langs de vlotter stromen.', 0.65, 0.02),
      sensor('mag', 'Elektromagnetische meter', 'Spoelen en twee elektroden', 'Bewegende, geleidende vloeistof wekt spanning tussen de elektroden op. De spanning volgt de gemiddelde stroomsnelheid.', 0.18, 0.005),
      sensor('coriolis', 'Coriolisdebietmeter', 'Trilbuizen en opnemers', 'De vloeistof veroorzaakt een faseverschil tussen de opnemers op de trillende buis. Dit geeft het massadebiet.', 0.3, 0.005)
    ],
    formula: 'Bij vaste geometrie en dichtheid geldt Q ∝ √Δp voor venturi en meetflens. Voor Coriolis geldt Q = ṁ / ρ.',
    task: 'Verdubbel het toerental met vaste klepstand. Leg het verband tussen debiet en drukverschil vast. Zet daarna de geleidbaarheid onder 5 µS/cm en vergelijk de meters.',
    limits: 'Vaste leidingdiameter, afvoercoëfficiënten en rotameterkalibratie. Montageverliezen worden niet aan de installatie teruggekoppeld. De geleidbaarheidsgrens hoort bij dit lesmodel.',
    source: ['Endress+Hauser · Flow measurement', 'https://www.endress.com/en/field-instruments-overview/flow-measurement-product-overview']
  },
  {
    id: 'niveau', name: 'Niveaumeting', tag: 'LT-101', unit: 'm', range: 2, keys: ['level', 'density', 'temp'],
    intro: 'Meet het peil van de open tank met contact, bodemdruk of een echo.',
    sensors: [
      sensor('float', 'Vlotter', 'Vlotter op geleidestang', 'De vlotter drijft mee met het water. Het instrument volgt zijn hoogte.', 0.7, 0.01),
      sensor('hydro', 'Hydrostatische sensor', 'Bodemaftap', 'De druk onderin de open tank volgt het gewicht van de vloeistofkolom. De zender gebruikt een ingestelde dichtheid.', 0.35, 0.005),
      sensor('ultra', 'Ultrasoonsensor', 'Zend- en ontvangkop', 'De kop meet hoe lang een geluidspuls heen en terug reist. De geluidssnelheid hangt af van de temperatuur boven het water.', 0.75, 0.01),
      sensor('radar', 'Radarsensor', 'Antenne en reflectie', 'De radarkop meet de afstand tot de vloeistofspiegel met elektromagnetische golven.', 0.38, 0.005)
    ],
    formula: 'h = Δp/(ρg) of h = tankhoogte − v × echotijd/2. De meetkop hangt 2,00 m boven de bodem.',
    task: 'Vergelijk radar met hydrostatisch meten. Verhoog alleen de dichtheid van de vloeistof. Verhoog daarna het peil tot in de blinde zone van ultrasoon.',
    limits: 'Open tank, vlakke spiegel en ideale echo. De temperatuur van de luchtlaag volgt in dit model het water. Schuim, stoom en meervoudige reflecties ontbreken.',
    source: ['Endress+Hauser · Level measurement', 'https://www.endress.com/en/field-instruments-overview/level-measurement']
  },
  {
    id: 'kracht', name: 'Kracht- en massameting', tag: 'WT-101', unit: 'N', range: 400, keys: ['load'],
    intro: 'Belast de meetbalk onder de tank. Reken de kracht om naar massa.',
    sensors: [
      sensor('strain', 'Rekstrookje', 'Gevouwen geleider op de balk', 'Het metaal rekt uit. De geleider wordt langer en dunner. Daardoor stijgt zijn elektrische weerstand.', 0.2, 0.1),
      sensor('cell', 'Loadcell', 'Buigbalk met meetstroken', 'Rekstrookjes zitten op plaatsen waar de balk het meest rekt of indrukt. Vier strookjes geven samen een sterker signaal.', 0.32, 0.1),
      sensor('bridge', 'Wheatstonebrug', 'Vier weerstanden en twee meetpunten', 'Twee weerstanden stijgen en twee dalen bij belasting. De brug zet die verandering om in een verschilspanning.', 0.15, 0.1)
    ],
    formula: 'F = m × g. In de volledige brug geldt bij kleine rek Vuit ≈ Vvoeding × rekfactor × rek.',
    task: 'Zet een massa van 10 kg op de balk en verdubbel de brugvoeding. Vergelijk kracht, millivolt en millivolt per volt. Stel de nul daarna opnieuw in.',
    limits: 'Elastisch model met vier actieve stroken. De belasting is een instelbare proefmassa, onafhankelijk van het tankpeil. Temperatuurcompensatie is ideaal.',
    source: ['HBK · Wheatstone bridge circuit', 'https://www.hbkworld.com/en/knowledge/resource-center/articles/strain-measurement-basics/strain-gauge-fundamentals/wheatstone-bridge-circuit']
  },
  {
    id: 'positie', name: 'Positiemeting', tag: 'ZT-101', unit: 'mm', range: 100, keys: ['position'],
    intro: 'Verplaats het doel bij de klepstandopnemer. Zoek per sensor de schakelafstand.',
    sensors: [
      sensor('pot', 'Potentiometer', 'Weerstandsbaan en loper', 'De loper verdeelt de spanning over de baan. De uitgang volgt de stand van de loper.', 0.17, 0.1),
      sensor('inductive', 'Inductieve sensor', 'Spoel en metalen doel', 'Metaal veroorzaakt wervelstromen en dempt het wisselveld van de spoel.', 0.12, 0.25),
      sensor('capacitive', 'Capacitieve sensor', 'Elektroden en elektrisch veld', 'Een voorwerp beïnvloedt het elektrisch veld. Ook bepaalde kunststoffen veranderen de capaciteit.', 0.14, 0.25),
      sensor('hall', 'Hall-sensor', 'Hallplaat en magneet', 'Het magneetveld buigt bewegende ladingen af. Daardoor ontstaat een dwarsspanning.', 0.09, 0.2),
      sensor('reflective', 'Optische reflectiesensor', 'Led, venster en fotodiode', 'De led belicht het doel. De fotodiode vangt gereflecteerd licht op. Donkere of matte doelen kunnen minder licht terugsturen.', 0.08, 0.25)
    ],
    formula: 'Voor de lineaire potentiometer geldt Vuit = Vvoeding × x / 100 mm. De naderingssensor schakelt wanneer het veldsignaal zijn drempel bereikt.',
    task: 'Meet met hetzelfde doelmateriaal de maximale schakelafstand voor elke sensor. Herhaal met kunststof en met een magneet.',
    limits: 'Naderingssensoren zijn schakelaars. De veld- en lichtsterkte en materiaalreflectie zijn onderwijswaarden. De proefstand is instelbaar naast de werkelijke klepstand.',
    source: ['OMRON · Proximity Sensors', 'https://www.ia.omron.com/support/guide/41/introduction.html']
  },
  {
    id: 'encoders', name: 'Encoders', tag: 'ST-101', unit: '°', range: 360, keys: ['speed', 'direction'],
    intro: 'Volg de draaias van de motor. Lees pulsen en stand af.',
    sensors: [
      sensor('incremental', 'Incrementele encoder', 'Sleufschijf en optische poorten', 'Kanalen A en B liggen een kwart periode uit elkaar. Aan de flankvolgorde zie je de draairichting. Z indexeert één keer per omwenteling.', 0, 0),
      sensor('absolute', 'Absolute encoder', 'Codeerschijf met meerdere sporen', 'Elke sector heeft zijn eigen code. Bij graycode verandert tussen buursectoren één bit.', 0, 0),
      sensor('magnetic', 'Magnetische encoder', 'Tweepolige magneet en Hall-chip', 'De magneet draait mee met de as. De Hall-chip meet de richting van het veld. Bij te grote luchtspleet valt het signaal weg.', 0, 0)
    ],
    formula: 'Per kanaal geldt f = n × N/60. Tellen van vier flanken per periode geeft een resolutie van 360°/(4N). Absoluut geldt 360°/N per sector.',
    task: 'Kies 32 pulsen per omwenteling. Keer de draairichting om en beschrijf de volgorde van A en B. Stop de motor en vergelijk wat de encoders aangeven.',
    limits: 'De schijf en A/B-traces zijn vergrotingen. De animatie van de snelle as gebruikt vertraagde weergave. Telwaarden volgen de volle simulatiesnelheid.',
    source: ['NI · Encoder measurements', 'https://www.ni.com/docs/en-US/bundle/ni-daqmx/page/encoder-measurements.html']
  },
  {
    id: 'trilling', name: 'Trillingsmeting', tag: 'VT-101', unit: 'm/s²', range: 25, keys: ['speed'],
    intro: 'Monteer een accelerometer op het lagerhuis. Zoek de grootste trillingspiek.',
    sensors: [
      sensor('accelerometer', 'Accelerometer', 'Massa met veer en demper', 'De behuizing versnelt met de machine. De meetmassa beweegt ten opzichte van de behuizing. Daaruit leidt de sensor de versnelling af.', 0.25, 0.01)
    ],
    formula: 'De grondfrequentie is n/60. Bij resonantie kan onbalans de trilling sterk vergroten. In het spectrum geeft elke piek de bijdrage van een frequentie aan.',
    task: 'Sweep het toerental rondom de eigenfrequentie. Vergelijk de piekamplitude bij twee dempingen. Vergroot de tweede harmonische en controleer waar de nieuwe piek ligt.',
    limits: 'Stationaire éénmassarespons op onbalans en een ingestelde tweede harmonische. DFT over 128 punten bij 128 Hz met een rechthoekig venster. Een niet-gehele periode kan spectrale lekkage veroorzaken.',
    source: ['NI · FFT and Power Spectrum', 'https://www.ni.com/docs/en-US/bundle/labview/page/fft-and-power-spectrum.html']
  },
  {
    id: 'scope', name: 'Oscilloscoop', tag: 'CH A/B', unit: 'V', range: 10, keys: [],
    intro: 'Sluit twee signalen aan. Zet het beeld stil met de trigger en lees het raster af.',
    sensors: [
      sensor('scope', 'Tweekanaalsoscilloscoop', 'Raster, kanalen en trigger', 'De tijdbasis bepaalt de tijd per vak. V/div bepaalt de spanning per vak. Het gekozen kanaal start de veeg als het door een ingesteld niveau gaat.', 0, 0)
    ],
    formula: 'T = aantal horizontale vakken per periode × tijd/div. f = 1/T. Faseverschil φ = 360° × Δt/T.',
    task: 'Geef kanaal B een fasevoorsprong van 90°. Meet één periode en de tijd tussen twee stijgende nuldoorgangen. Stel de trigger boven de piek en herstel een stabiele weergave.',
    limits: 'Ideale periodieke generator, gelijke frequenties op beide kanalen en beperkte tekenresolutie. Een ongeldige trigger toont een vrijlopende veeg.',
    source: ['Tektronix · Oscilloscope Basics', 'https://www.tek.com/en/documents/primer/xyzs-oscilloscopes-primer']
  },
  {
    id: 'signaal', name: 'Industriële meetsignalen', tag: 'AI-101', unit: 'mA', range: 16, keys: ['level'],
    intro: 'Sluit de niveautransmitter aan op een ingang. Schaal hetzelfde tankpeil naar stroom, spanning of een digitale stand.',
    sensors: [
      sensor('ma', '4–20 mA', 'Stroomlus met voeding en AI', 'De zender stuurt de lusstroom. Bij geldig nulpunt loopt nog 4 mA. Een open draad kan zo worden onderscheiden van nul niveau.', 0.3, 0.01),
      sensor('volt', '0–10 V', 'Spanningsingang en gemeenschappelijke nul', 'De ontvanger vergelijkt de signaaldraad met de gemeenschappelijke nul. 0 V kan zowel een geldige nul als een storing zijn.', 0.3, 0.01),
      sensor('digital', 'Digitale ingang', 'Drempel, schakelcontact en PLC', 'Een drempel zet het analoge niveau om in 0 of 1. De PLC leest die toestand en zet de uitgang in dit voorbeeld gelijk aan de ingang.', 0, 0),
      sensor('convert', 'Stroom naar spanning', 'Meetweerstand over de ingang', 'De lusstroom geeft over een meetweerstand een spanning. Met 250 Ω wordt 4–20 mA omgezet naar 1–5 V.', 0.3, 0.01)
    ],
    formula: 'Fractie = (niveau − ondergrens)/(bovengrens − ondergrens). I = 4 mA + 16 mA × fractie. U = I × R met I in ampère.',
    task: 'Stel 0–2 m in. Noteer I en U bij 0, 1 en 2 m. Onderbreek de stroomlus en vergelijk met het geldige nulpunt.',
    limits: 'Ideale voeding en ingangsbelasting, behalve de gekozen meetweerstand. Digitale toestand is een enkele bit; er is geen veldbusprotocol.',
    source: ['NI · 4–20 mA Current Loop Fundamentals', 'https://www.ni.com/en/shop/data-acquisition/fundamentals--system-design--and-setup-for-the-4-to-20-ma-curren.html']
  },
  {
    id: 'kalibratie', name: 'Meetonzekerheid en kalibratie', tag: 'REF-101', unit: 'kPa', range: 200, keys: [],
    intro: 'Vergelijk een drukzender met een referentie. Registreer herhalingen bij hetzelfde punt.',
    sensors: [
      sensor('calibrator', 'Drukkalibrator', 'Referentiebron en drukzender', 'De referentie geeft een bekende druk. Vergelijk die met de aanwijzing. Een kalibratie legt het verschil vast. De knop Nul bijstellen corrigeert de offset afzonderlijk.', 0.4, 0.1)
    ],
    formula: 'Afwijking = aanwijzing − referentie. Bij onafhankelijke bijdragen is hier U ≈ 2 × √(s² + (resolutie/√12)²). s is de gepoolde spreiding binnen herhaalseries.',
    task: 'Meet minstens drie keer bij 50, 100 en 150 kPa. Herhaal de reeks aflopend. Vergelijk bias, herhaalbaarheid en hysterese. Leg vast wat verandert na nul bijstellen.',
    limits: 'De referentie is ideaal. De onzekerheid geldt voor één individuele aanwijzing in dit model. Bias, drift en hysterese moeten apart worden onderzocht en zitten niet in de getoonde U.',
    source: ['BIPM · JCGM 100 (GUM)', 'https://www.bipm.org/en/committees/jc/jcgm/publications']
  },
  {
    id: 'pid', name: 'P&ID en meetkringen', tag: 'FIC-101', unit: 'L/s', range: 4, keys: ['speed', 'valve', 'level', 'temp', 'setpoint', 'automatic'],
    intro: 'Volg de leiding van tank naar pomp en terug. Kies tags om de instrumenten en signaallijnen te volgen.',
    sensors: [
      sensor('loop', 'Debietregelkring', 'FT, FIC en FV', 'FT meet debiet. FIC vergelijkt de meting met de gewenste waarde. FV verandert de doorlaat van de retourleiding.', 0.4, 0.01)
    ],
    formula: 'In automatisch bedrijf stuurt de regelaar de klep met het verschil tussen setpoint en meting. In handbedrijf kies je zelf de klepstand.',
    task: 'Volg FT → FIC → FV. Zet de kring op automatisch en kies een haalbaar setpoint. Verlaag het toerental. Voorspel wat de regelklep doet en simuleer daarna een draadbreuk.',
    limits: 'Lesweergave geïnspireerd op ISA-tagconventies. Stippellijnen zijn instrumentsignalen. De regelkring sluit de klep bij een signaalonderbreking en begrenst de opdracht tussen 0 en 100%.',
    source: ['ISA · Instrumentation Symbols and Identification', 'https://www.isa.org/standards-and-publications/isa-standards/isa-standards-committees/isa5-1']
  },
  {
    id: 'analyse', name: 'Analyse en optische afstand', tag: 'AT-101', unit: '', range: 14, keys: [],
    intro: 'Kies een methode voor het monster uit dezelfde werkplaats, of lees optisch de afstand tot een doel af.',
    sensors: [
      sensor('spectro', 'Spectrofotometer', 'Lichtbron, cuvet en detector', 'De oplossing absorbeert een deel van het licht. Hoe groter de concentratie of weglengte, hoe groter de absorbantie.', 0.35, 0.001),
      sensor('ph', 'pH-meter', 'Glaselektrode en referentie', 'Het membraan geeft een spanning die afhangt van pH. De temperatuur verandert de helling in mV per pH.', 2, 0.01),
      sensor('ec', 'Geleidbaarheidsmeter', 'Elektroden in vloeistof', 'Mobiele ionen geleiden stroom. Het instrument kan de meting herleiden naar 25 °C.', 0.6, 0.1),
      sensor('optical', 'Optische afstandsmeter', 'Laserdiode, lens en fotodiode', 'Een lichtpuls gaat naar het doel en terug. Halveer de totale weglengte om de afstand te vinden.', 0.1, 0.001)
    ],
    formula: 'Beer–Lambert: A = ε × l × c. Voor looptijdmeting geldt afstand = c licht × t / 2.',
    task: 'Halveer de optische weglengte en verdubbel de concentratie. Vergelijk de absorbantie. Verwarm daarna het geleidbaarheidsmonster bij gelijk ionengehalte en schakel compensatie om.',
    limits: 'Ideale standaarden, één absorptiepiek, lineaire temperatuurcorrectie voor geleidbaarheid en een perfect reflecterend doel. Gebruik geen modelwaarden als echte meetkalibratie.',
    source: ['IUPAC Gold Book · Beer–Lambert law', 'https://goldbook.iupac.org/terms/view/B00626']
  }
];

export const settings = {
  reference: 'gauge', port: 'discharge', ambient: 20, compensate: true, leads: 1.2,
  emissivity: 0.72, irSetting: 0.95, rhoSet: 1000, conductivity: 250,
  excite: 5, targetMaterial: 'metaal', threshold: 40, lines: 32, gap: 1, natural: 22, damping: 0.16,
  unbalance: 1.3, harmonic: 25, shape: 'sine', frequency: 100, amplitude: 2, phase: 90,
  timebase: 2, volts: 1, triggerLevel: 0, triggerChannel: 'a', falling: false, channelB: true,
  low: 0, high: 2, shunt: 250, referencePoint: 100, concentration: 4, path: 1,
  wavelength: 540, ph: 7, sampleTemp: 25, distance: 0.75
};

export const plantFields = {
  speed: ['Pomptoerental', 0, 2400, 30, 'omw/min'],
  valve: ['Handmatige klepstand', 0, 100, 1, '%'],
  level: ['Waterpeil', 0, 1.99, 0.01, 'm'],
  temp: ['Watertemperatuur', 0, 100, 1, '°C'],
  density: ['Vloeistofdichtheid', 750, 1350, 5, 'kg/m³'],
  atmosphere: ['Luchtdruk', 80, 110, 0.1, 'kPa'],
  load: ['Proefmassa', 0, 40, 0.1, 'kg'],
  position: ['Proefstand', 0, 100, 1, 'mm'],
  direction: ['Draairichting', [[1, 'Rechtsom'], [-1, 'Linksom']]],
  setpoint: ['Gewenst debiet', 0, 4, 0.05, 'L/s'],
  automatic: ['Automatische debietregeling']
};
export const sensorFields = {
  reference: ['Drukreferentie', [['gauge', 'Overdruk'], ['absolute', 'Absoluut'], ['difference', 'Drukverschil']]],
  port: ['Meetpoort', [['discharge', 'Perszijde'], ['suction', 'Zuigzijde']]],
  ambient: ['Referentie- of luchttemperatuur', 0, 100, 1, '°C'],
  compensate: ['Compensatie aan'], leads: ['Weerstand per meetdraad', 0, 5, 0.1, 'Ω'],
  emissivity: ['Emissiviteit oppervlak', 0.1, 1, 0.01, ''],
  irSetting: ['Emissiviteit op de IR-meter', 0.1, 1, 0.01, ''],
  rhoSet: ['Dichtheid op de meter', 750, 1350, 5, 'kg/m³'],
  conductivity: ['Geleidbaarheid bij 25 °C', 0, 1500, 1, 'µS/cm'],
  excite: ['Voedingsspanning', 1, 12, 0.1, 'V'],
  targetMaterial: ['Doelmateriaal', [['metaal', 'Staal'], ['kunststof', 'Kunststof'], ['magneet', 'Ferrietmagneet']]],
  threshold: ['Schakeldrempel', 5, 100, 1, '%'],
  lines: ['Pulsen/sectoren per omwenteling', [[8, '8'], [16, '16'], [32, '32'], [64, '64'], [128, '128'], [256, '256']]],
  gap: ['Luchtspleet tussen magneet en chip', .5, 6, .1, 'mm'],
  natural: ['Eigenfrequentie', 8, 40, 1, 'Hz'], damping: ['Dempingsverhouding', 0.04, 0.8, 0.01, ''],
  unbalance: ['Onbalansschaal', 0.1, 4, 0.1, 'm/s²'], harmonic: ['Tweede harmonische', 0, 100, 1, '%'],
  shape: ['Signaalvorm', [['sine', 'Sinus'], ['block', 'Blok'], ['triangle', 'Driehoek'], ['saw', 'Zaagtand'], ['uart', 'UART 8N1']]],
  frequency: ['Generatorfrequentie', 10, 500, 5, 'Hz'], amplitude: ['Amplitude A', 0.5, 5, 0.1, 'V'],
  phase: ['Voorsprong kanaal B', -180, 180, 5, '°'],
  timebase: ['Tijdbasis', [0.2, 0.5, 1, 2, 5, 10, 20].map(v => [v, v.toLocaleString('nl-NL') + ' ms/div'])],
  volts: ['Spanningsschaal', [0.2, 0.5, 1, 2, 5].map(v => [v, v.toLocaleString('nl-NL') + ' V/div'])],
  triggerLevel: ['Triggerniveau', -6, 6, 0.1, 'V'],
  triggerChannel: ['Triggerbron', [['a', 'Kanaal A'], ['b', 'Kanaal B']]],
  falling: ['Trigger op dalende flank'], channelB: ['Kanaal B aansluiten'],
  low: ['Ondergrens transmitter', 0, 2, 0.05, 'm'], high: ['Bovengrens transmitter', 0, 2, 0.05, 'm'],
  shunt: ['Meetweerstand', 50, 500, 10, 'Ω'], referencePoint: ['Referentiedruk', 0, 200, 1, 'kPa'],
  concentration: ['Concentratie', 0, 12, 0.1, 'mmol/L'], path: ['Cuvetlengte', 0.25, 2, 0.05, 'cm'],
  wavelength: ['Golflengte', 400, 700, 5, 'nm'], ph: ['pH van monster', 1, 13, 0.1, ''],
  sampleTemp: ['Monstertemperatuur', 5, 65, 1, '°C'], distance: ['Afstand tot doel', 0.05, 2, 0.01, 'm']
};

export const bySensor = {
  mano: ['reference', 'port'], bourdon: ['reference', 'port'], membrane: ['reference', 'port'],
  tc: ['ambient', 'compensate'], pt: ['leads', 'compensate'], ir: ['emissivity', 'irSetting', 'ambient'],
  venturi: ['rhoSet'], flange: ['rhoSet'], rota: ['rhoSet'], mag: ['conductivity'], coriolis: ['rhoSet'],
  hydro: ['rhoSet'], ultra: ['ambient'], strain: ['excite'], cell: ['excite'], bridge: ['excite'],
  pot: ['excite'], inductive: ['targetMaterial', 'threshold'], capacitive: ['targetMaterial', 'threshold'],
  hall: ['targetMaterial', 'threshold'], reflective: ['targetMaterial', 'threshold'],
  incremental: ['lines'], absolute: ['lines'], magnetic: ['lines', 'gap'],
  accelerometer: ['natural', 'damping', 'unbalance', 'harmonic'],
  scope: ['shape', 'frequency', 'amplitude', 'phase', 'timebase', 'volts', 'triggerLevel', 'triggerChannel', 'falling', 'channelB'],
  ma: ['low', 'high'], volt: ['low', 'high'], digital: ['low', 'high', 'threshold'], convert: ['low', 'high', 'shunt'],
  calibrator: ['referencePoint'], spectro: ['wavelength', 'concentration', 'path'], ph: ['ph', 'sampleTemp'],
  ec: ['conductivity', 'sampleTemp', 'compensate'], optical: ['distance']
};

// Vaste ID's van de uitlegstappen: eerst elke sensor, dan de formule en het onderzoek. Ze horen bij uitleghulp.js en de volgorde van uitlegStappen.
for (const m of modules) m.stapIds = [...m.sensors.map(s => `${m.id}-${s.id}`), `${m.id}-formule`, `${m.id}-onderzoek`];

/** De uitlegstappen van een module: [titel, tekst, sensor in beeld]. */
export const uitlegStappen = m => [...m.sensors.map(s => [s.name, s.explanation, s.id]),
  ['Van meting naar waarde', m.formula, m.sensors[0].id],
  ['Zelf onderzoeken', m.task, m.sensors[0].id]];
