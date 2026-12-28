import { solar, pv, wind, electrolysis, storage, system, STORE, H2_LHV } from './model.js';

export const fmt = (n, digits = 2) => n.toLocaleString('nl-NL', { maximumFractionDigits: digits });
const slider = (key, label, unit, min, max, step = 1) => ({ key, label, unit, min, max, step });
const choices = (key, label, options) => ({ key, label, options });
const technologies = Object.entries(STORE).map(([key, spec]) => [key, spec.label]);
export const modules = {
  zonnepanelen: {
    title: 'Zonnepanelen', goal: 'Onderzoek waarom hetzelfde paneel niet altijd evenveel levert.',
    defaults: { sun: 850, temperature: 35, shade: 0, area: 2, hours: 4, tilt: 35, facing: 'zuid' },
    settings: [slider('sun', 'Instraling op het paneel', 'W/m²', 0, 1200, 25), slider('temperature', 'Celtemperatuur', '°C', -10, 85),
      slider('shade', 'Volledig beschaduwd oppervlak', '%', 0, 100, 5), slider('area', 'Paneeloppervlak', 'm²', 1, 25, 0.5),
      slider('hours', 'Aantal uren bij deze instraling', 'h', 0, 12, 0.5),
      slider('tilt', 'Hellingshoek van het dak', '°', 0, 90, 5),
      choices('facing', 'Richting van het dak', [['zuid', 'Zuid'], ['zuidoost', 'Zuidoost'], ['zuidwest', 'Zuidwest'], ['oost', 'Oost'], ['west', 'West'],
        ['noordoost', 'Noordoost'], ['noordwest', 'Noordwest'], ['noord', 'Noord']])],
    examples: [['Koele zon', { sun: 1000, temperature: 15 }], ['Heet dak', { sun: 1000, temperature: 65 }],
      ['Halve schaduw', { sun: 1000, temperature: 25, shade: 50 }], ['Plat dak', { tilt: 0 }], ['Dak op het oosten', { facing: 'oost' }]],
    stapIds: ['zon-licht', 'zon-stroom', 'zon-uren', 'zon-dak', 'zon-oost'],   // horen bij uitleghulp.js, in dezelfde volgorde als steps
    steps: [
      ['Vang zonlicht op', 'Instraling geeft aan hoeveel stralingsvermogen één vierkante meter ontvangt. Het blauwe vlak stelt de zonnecellen voor. Het donkere vlak krijgt in dit model geen licht.', { sun: 1000, temperature: 25, shade: 25 }],
      ['Zet licht om in stroom', 'Bij 25 °C zet het model 21% van het licht op het onbeschaduwde deel om in elektrisch vermogen. De rest verlaat het paneel vooral als warmte of weerkaatst licht. Bij een warmere cel daalt het rendement.', { sun: 1000, temperature: 65 }],
      ['Tel de uren mee', 'kW is vermogen. kWh is energie. Een paneel dat vier uur lang 0,4 kW levert, geeft 1,6 kWh. In de grafiek blijft de helling gelijk zolang het vermogen gelijk blijft.', { sun: 1000, temperature: 25, hours: 4 }],
      ['Kies de stand van het dak', 'De hellingshoek is hoe schuin het dak is. De richting is de kant waar het dak naar wijst. In Nederland vangt een dak op het zuiden met een helling van ongeveer 35° over een heel jaar het meeste licht. Een plat dak geeft ongeveer 13% minder, een dak op het oosten of westen ongeveer 15 tot 20% minder. Op het noorden is het verlies veel groter. Kijk naar de jaaropbrengst.', { sun: 1000, temperature: 25, tilt: 35, facing: 'zuid' }],
      ['Vergelijk een ander dak', 'Hetzelfde paneel ligt nu op een dak op het oosten. Het paneel is gelijk, maar de jaaropbrengst is lager. De richtingsfactor zegt welk deel van de beste stand je haalt.', { sun: 1000, temperature: 25, tilt: 35, facing: 'oost' }],
    ],
    formula: 'P = G × A × (1 − schaduwfractie) × η. Bij constante P geldt E = P × t. Per jaar: E = P piek × 900 kWh/kWp × richtingsfactor.',
    limits: 'Constante instraling per proef, afzonderlijk ingestelde celtemperatuur en uniform omzettingsrendement. Schaduw is een oppervlaktemodel zonder elektrische mismatch: in het echt kost een beetje schaduw vaak meer dan je denkt. Onderzoek groepsschaduw en bypassdiodes bij PV-installaties. De jaaropbrengst gebruikt 900 kWh per kWp voor de beste stand en een eenvoudige richtingsfactor (een benadering die tot ongeveer 10% kan afwijken). Hellingshoek en richting veranderen de instraling van één moment niet: die stel je apart in.',
    sources: [['NREL, PVWatts Version 8', 'https://developer.nrel.gov/docs/solar/pvwatts/v8/'],
      ['CBS, Het schatten van zonnestroomproductie (kWh/kWp per oriëntatie)', 'https://www.cbs.nl/nl-nl/longread/diversen/2023/onderzoek-naar-productiefactoren-zonnestroom-in-2022/2-het-schatten-van-zonnestroomproductie'],
      ['Leefmilieu Brussel, Productiefactoren zonnepanelen (hellingshoek en oriëntatie)', 'https://document.environnement.brussels/opac_css/elecfile/IF%20ENERGIE%20Mod4%20Facteurs%20production%20NL']],
    run: solar,
  },
  'pv-installaties': {
    title: 'PV-installaties', goal: 'Sluit twee panelen aan en zoek hun beste werkpunt.',
    defaults: { sun: 1000, temperature: 25, shade: 65, wiring: 'serie', bypass: 'aan', tracking: 'mppt', voltage: 26 },
    settings: [choices('wiring', 'Schakeling van twee panelen', [['serie', 'Serie'], ['parallel', 'Parallel']]),
      choices('bypass', 'Bypassdiodes per celgroep', [['aan', 'Aan'], ['uit', 'Uit']]),
      choices('tracking', 'Werkpuntregeling', [['mppt', 'MPPT'], ['vast', 'Vaste spanning']]),
      slider('voltage', 'Vaste DC-spanning', 'V', 0, 90, 0.5), slider('shade', 'Minder licht op één celgroep', '%', 0, 100, 5),
      slider('sun', 'Instraling overige groepen', 'W/m²', 0, 1200, 25), slider('temperature', 'Celtemperatuur', '°C', -10, 85)],
    examples: [['Serie zonder schaduw', { shade: 0 }], ['Parallel met schaduw', { wiring: 'parallel' }],
      ['Vast werkpunt', { tracking: 'vast', voltage: 26 }]],
    stapIds: ['pv-serie', 'pv-bypass', 'pv-mppt'],   // horen bij uitleghulp.js, in dezelfde volgorde als steps
    steps: [
      ['Tel op in serie en parallel', 'In serie loopt dezelfde stroom door alle celgroepen en tel je de spanningen op. Parallel hebben beide panelen dezelfde spanning en tel je hun stromen op. Vergelijk de spannings- en stroomcurve.', { shade: 0, wiring: 'parallel' }],
      ['Leid stroom om bij schaduw', 'Een donkere celgroep kan de stroom begrenzen. Een bypassdiode kan de stroom om die groep leiden. De groep levert dan geen spanning en de diode kost ongeveer 0,5 V.', { shade: 80, bypass: 'aan' }],
      ['Zoek het maximum', 'MPPT kiest de spanning waar spanning × stroom het grootst is. Bij schaduw kunnen twee toppen ontstaan. De omvormer maakt wisselstroom en begrenst de AC-uitgang op 800 W.', { shade: 65, tracking: 'mppt' }],
    ],
    formula: 'Pdc = U × I. Pac = min(800 W, 0,96 × Pdc).',
    limits: 'Illustratieve monotoon dalende groepscurven, twee gelijke panelen met elk drie celgroepen, één groep in schaduw. De diodeknie is benaderd. Parallelle terugstroom en hotspottemperatuur ontbreken. MPPT zoekt een globaal maximum in het berekende spanningsbereik. Bij begrenzing verdeelt de energieweergave het beschikbare DC-vermogen boekhoudkundig; een echte omvormer kan zijn werkpunt verleggen.',
    sources: [['Sandia PVPMC, I–V-modellen', 'https://pvpmc.sandia.gov/modeling-guide/2-dc-module-iv/'],
      ['NREL, PVWatts omvormermodel', 'https://pvpmc.sandia.gov/modeling-guide/dc-to-ac-conversion/pvwatts-inverter/']],
    run: pv,
  },
  windenergie: {
    title: 'Windenergie', goal: 'Zie hoe wind, rotorgrootte en bladhoek het vermogen bepalen.',
    defaults: { speed: 9, diameter: 60, pitch: 0 },
    settings: [slider('speed', 'Windsnelheid', 'm/s', 0, 30, 0.5), slider('diameter', 'Rotordiameter', 'm', 10, 160, 2),
      slider('pitch', 'Ingestelde bladhoek', '°', 0, 60)],
    examples: [['Matige wind', { speed: 8 }], ['Boven nominaal', { speed: 17 }], ['Stormstop', { speed: 26 }]],
    stapIds: ['wind-rotor', 'wind-vermogen', 'wind-regelen'],   // horen bij uitleghulp.js, in dezelfde volgorde als steps
    steps: [
      ['Vang wind met de rotor', 'Het rotoroppervlak is de cirkel die de bladen bestrijken. Maak de diameter twee keer zo groot. Het oppervlak en het windvermogen gaan dan maal vier bij dezelfde windsnelheid.', { speed: 7, diameter: 80 }],
      ['Vergelijk windvermogen en asvermogen', 'In de luchtstroom zit vermogen dat evenredig is met windsnelheid tot de derde macht. De rotor haalt daar een deel uit. Als de bladen uit de wind draaien, neemt dat deel af.', { speed: 9, pitch: 30 }],
      ['Regel af bij harde wind', 'Boven het nominale punt draait de regeling de bladen verder uit de wind als dat nodig is. Het vermogen blijft daardoor begrensd. Vanaf 25 m/s zet de beveiliging de rotor stil.', { speed: 19, pitch: 0 }],
    ],
    formula: 'A = π × (D/2)². Pwind = ½ × ρ × A × v³. Pelek = Pwind × Cp × ηgenerator.',
    limits: 'Constante luchtdichtheid, vereenvoudigde Cp = 0,44 × cos³(bladhoek), nominale grens geschaald per rotordiameter. Zonder turbulentie, tipverlieskaart, traagheid of hysterese. Toerental volgt onder nominaal een vaste tipsnelheidsverhouding. Beeldsnelheid is vertraagd.',
    sources: [['U.S. DOE, How Do Wind Turbines Work?', 'https://www.energy.gov/eere/wind/how-do-wind-turbines-work'],
      ['NREL, 5 MW-referentieturbine', 'https://www.nrel.gov/docs/fy09osti/38060.pdf']],
    run: wind,
  },
  elektrolyse: {
    title: 'Elektrolyse', goal: 'Meet hoeveel waterstof een PEM-elektrolyser produceert.',
    defaults: { current: 80, faradaic: 98, hours: 4 },
    settings: [slider('current', 'Gelijkstroom door de stack', 'A', 0, 160), slider('faradaic', 'Ladingsrendement', '%', 85, 100),
      slider('hours', 'Bedrijfstijd', 'h', 0, 24, 0.5)],
    examples: [['Lage stroom', { current: 30 }], ['Volle belasting', { current: 150 }], ['Minder lading benut', { faradaic: 85 }]],
    stapIds: ['elek-anode', 'elek-kathode', 'elek-rendement'],   // horen bij uitleghulp.js, in dezelfde volgorde als steps
    steps: [
      ['Splits water aan de anode', 'De positieve anode geeft zuurstof af. Waterstofionen gaan door het protongeleidende membraan. Elektronen volgen de buitenkring via de voeding.', { current: 50 }],
      ['Vang waterstof op aan de kathode', 'Aan de negatieve kathode vormen waterstofionen en elektronen H₂. Per mol H₂ is twee mol elektronen nodig. In twintig cellen loopt dezelfde stroom en telt de productie van alle cellen samen.', { current: 100, faradaic: 100 }],
      ['Vergelijk energie in en uit', 'Het ladingsrendement geeft aan welk deel van de stroom bijdraagt aan de reactie. Het energierendement vergelijkt de chemische energie van het gas met de elektrische invoer. Extra celspanning kost energie zonder evenredig extra gas te leveren.', { current: 150, faradaic: 98 }],
    ],
    formula: 'n(H₂) = N × I × t × ηlading / (2F), met t in s. Pelek = N × Ucel × I / 0,95. H₂-onderwaarde ≈ 33,33 kWh/kg.',
    limits: 'Twintig gelijke PEM-cellen in serie. Illustratieve lineaire polarisatiecurve en constant voedingsrendement. Gas- en watercijfers betreffen de gewenste reactie. Geen druk, temperatuurregeling, gaszuivering of compressie. Verlies op onderwaardebasis omvat onbenutte energie; het is geen warmtemeting.',
    sources: [['U.S. DOE, Hydrogen Production: Electrolysis', 'https://www.energy.gov/eere/fuelcells/hydrogen-production-electrolysis'],
      ['NIST, Faraday constant', 'https://physics.nist.gov/cgi-bin/cuu/Value?f'],
      ['Elektrochemielab, PEM en chemische energie', '../../scheikunde/elektrochemielab/energiebronnen.html']],
    run: electrolysis,
  },
  energieopslag: {
    title: 'Energieopslag', goal: 'Vergelijk wat vier opslagroutes teruggeven na dezelfde wachttijd.',
    defaults: { technology: 'accu', phase: 'laden', input: 100, hours: 24, head: 75, temperatureLift: 40 },
    settings: [choices('technology', 'Opslag in de doorsnede', technologies),
      choices('phase', 'Fase in de doorsnede', [['laden', 'Laden'], ['bewaren', 'Bewaren'], ['ontladen', 'Ontladen']]), slider('input', 'Toegevoerde elektriciteit', 'kWh', 0, 500, 5),
      slider('hours', 'Wachttijd', 'h', 0, 720, 1), slider('head', 'Hoogteverschil pompaccumulatie', 'm', 10, 500, 5),
      slider('temperatureLift', 'Temperatuurverschil warmtevat', '°C', 10, 70)],
    examples: [['Kort in een accu', { hours: 6 }], ['Een week waterstof', { technology: 'waterstof', hours: 168 }],
      ['Warm water bewaren', { technology: 'warmte', hours: 168 }], ['Water omhoog pompen', { technology: 'pomp', hours: 24 }]],
    stapIds: ['opslag-laden', 'opslag-verlies', 'opslag-ontladen'],   // horen bij uitleghulp.js, in dezelfde volgorde als steps
    steps: [
      ['Laad de opslag', 'Opslag zet elektriciteit om in een andere vorm. Het waterstofpad gebruikt elektrolyse en compressie. Bij pompaccumulatie pompt een motor water omhoog naar een bassin.', { technology: 'pomp', hours: 0 }],
      ['Wacht en meet het verlies', 'Een warm vat koelt langzaam af. In dit voorbeeld blijft na ieder etmaal 97% van de resterende warmte over. Dat maakt wachten zichtbaar in de verliesgrafiek.', { technology: 'warmte', phase: 'bewaren', hours: 168 }],
      ['Ontlaad voor het juiste doel', 'Een brandstofcel kan uit H₂ weer elektriciteit leveren. Een warmtevat levert bruikbare warmte. Kijk eerst welke uitvoer je nodig hebt voordat je percentages vergelijkt.', { technology: 'waterstof', phase: 'ontladen', hours: 24 }],
    ],
    formula: 'Euit = Ein × ηladen × behoud^(wachttijd/24 h) × ηontladen. Voor pompaccumulatie geldt Eopslag = ρ × g × V × h.',
    limits: 'Illustratieve vaste rendementen en exponentiële bewaarverliezen. Geen vermogensgrenzen, kosten, levensduur, drukvatvolume of batterijmanagement. Het warmtevat gebruikt elektrische weerstandsverwarming en levert warmte. Vergelijking geldt voor dezelfde invoer en wachttijd, met verschillende uitvoervormen.',
    sources: [['U.S. DOE, Pumped Storage Hydropower', 'https://www.energy.gov/eere/water/pumped-storage-hydropower'],
      ['NREL, Storage Futures Study', 'https://www.nrel.gov/analysis/storage-futures.html']],
    run: storage,
  },
  energiesysteem: {
    title: 'Energiesysteem', goal: 'Breng productie, opslag en verbruik per uur in balans.',
    defaults: { day: 'helder', pvSize: 14, windSize: 5, load: 8, peak: 70, capacity: 34, limit: 6, initial: 40, technology: 'accu', hour: 12 },
    settings: [choices('day', 'Weerprofiel', [['helder', 'Zonnig'], ['bewolkt', 'Bewolkt en winderig'], ['windstil', 'Weinig wind']]),
      choices('technology', 'Elektrische opslagroute', technologies.filter(([key]) => key !== 'warmte')),
      slider('hour', 'Uur van de dag', 'uur', 0, 23), slider('pvSize', 'Piekvermogen zon', 'kW', 0, 35),
      slider('windSize', 'Nominaal vermogen wind', 'kW', 0, 25), slider('load', 'Schaal van de basisvraag', 'kW', 0, 20),
      slider('peak', 'Extra avondpiek (% van vraagschaal)', '%', 0, 150, 5), slider('capacity', 'Opslagcapaciteit', 'kWh', 0, 180, 1),
      slider('limit', 'Laad- en ontlaadlimiet', 'kW', 0, 25), slider('initial', 'Opslag bij aanvang', '%', 0, 100, 5)],
    examples: [['Avondtekort', { technology: 'accu', hour: 19 }], ['Vol rond de middag', { capacity: 12, hour: 13 }],
      ['Geen opslag', { capacity: 0, hour: 12 }], ['Meer wind', { day: 'bewolkt', windSize: 15 }]],
    stapIds: ['systeem-uur', 'systeem-overschot', 'systeem-avond'],   // horen bij uitleghulp.js, in dezelfde volgorde als steps
    steps: [
      ['Meet per uur', 'De lijnen tonen het gemiddelde vermogen per uur. De brede gele pijl toont productie. De blauwe pijl naar de verbruikers toont de vraag die werkelijk wordt geleverd.', { hour: 10 }],
      ['Laad van het overschot', 'Direct verbruik gaat voor. Alleen wat overblijft gaat naar de opslag. Een volle opslag of een lage laadlimiet geeft ongebruikte productie.', { hour: 13, capacity: 12, pvSize: 22 }],
      ['Ontlaad als de vraag stijgt', 'Na zonsondergang kan de opslag bijspringen. Een energietekort ontstaat zodra productie en mogelijke ontlading samen onder de vraag blijven. Vergelijk ook de begin- en eindvoorraad.', { hour: 19, capacity: 24 }],
    ],
    formula: 'Evoorraad,eind = Evoorraad,begin − bewaarverlies + ηladen × Eladen − Egeleverd,opslag / ηontladen.',
    limits: 'Lokaal systeem met fictieve uurprofielen en greedy opslagsturing. Binnen een uur zijn de vermogens constant. Geen netmodel, handel, noodgenerator, laadpaal, voorspelling of seizoensverloop. Beginvoorraad is gegeven en de eindvoorraad hoeft niet gelijk te zijn.',
    sources: [['NREL, System Advisor Model, batterijdispatch', 'https://samrepo.nrelcloud.org/help/battery_dispatch_fom.html']],
    run: system,
  },
};

function question(params, concept, options, correct, prompt, answer, unit, hint, explain, digits = 2) {
  return { params, concept, options, correct, prompt, answer, unit, hint, explain, digits };
}

// Three distinct skills per module. Repeated skills use a different input set.
const conceptFeedback = {
  zonnepanelen: ['Vermenigvuldig het vermogen per vierkante meter met het oppervlak.', 'Alleen het onbeschaduwde deel vangt hier licht op.', 'Een kilowattuur is de energie van één kilowatt gedurende één uur.'],
  'pv-installaties': ['In een serieschakeling is er één route voor stroom.', 'Bij parallelle takken tel je stroom op bij dezelfde spanning.', 'De diode geeft stroom een pad buiten de beschaduwde groep om.'],
  windenergie: ['Het doorlopen vlak is een cirkel met de rotordiameter.', 'De windsnelheid zit tot de derde macht in het windvermogen.', 'Door de bladhoek te vergroten vangt de rotor minder vermogen uit de wind.'],
  elektrolyse: ['Waterstofionen nemen aan de negatieve kathode elektronen op.', 'Vermogen is energie per tijd. Eén kW levert in één uur één kWh.', 'Rendement deelt het nuttige resultaat, de energie in H₂, door de energie die je toevoert.'],
  energieopslag: ['Warm water is nuttig voor een warmtevraag.', 'Door warmteoverdracht koelt de voorraad af.', 'Nuttige uitvoer meet wat er na alle verliezen nog naar de gebruiker gaat.'],
  energiesysteem: ['Rechtstreeks verbruik vermijdt laad- en ontlaadverlies.', 'Vul de eigen productie zo nodig aan met energie uit de opslag.', 'Wat per uur bij de voorraad komt en eruit gaat verschilt met productie en vraag.'],
};

export function makeQuestion(id, index, variant) {
  return { ...buildQuestion(id, index, variant), conceptFeedback: conceptFeedback[id][index % 3] };
}

function buildQuestion(id, index, variant) {
  const skill = index % 3;
  const n = (variant + index * 3) % 8;
  const base = modules[id].defaults;
  if (id === 'zonnepanelen') {
    const params = { ...base, area: 2 + n, sun: 650 + 50 * n, shade: 10 + n * 5, hours: 2 + n / 2 };
    const r = solar(params);
    const cases = [
      ['Welke maat bepaalt het licht dat op het hele paneel valt?', ['Celtemperatuur', 'Instraling × oppervlak', 'Aantal uren'], 1,
        'Bereken het invallende vermogen vóór schaduw', r.incident, 'W', 'Vermenigvuldig W/m² met m².', 'De oppervlakte zet instraling per m² om in totaal invallend vermogen.'],
      ['Wat betekent de schaduwfractie in deze proef?', ['De celspanning daalt precies evenveel', 'Het beschaduwde deel ontvangt geen licht', 'De celtemperatuur halveert'], 1,
        'Bereken elektrisch vermogen met schaduw', r.power, 'W', 'Gebruik P = G × A × (1 − schaduwfractie) × η. Gebruik η = 0,20202.', 'Pas de schaduw toe op het lichtvermogen en zet daarna een deel om in stroom.'],
      ['Welke eenheid geeft energie aan?', ['W', 'kW', 'kWh'], 2,
        'Bereken de energie bij constant vermogen. Reken met de gegeven meterstand', r.energy, 'kWh',
        `Gebruik ${fmt(r.power, 3)} W en deel door 1000 vóór je met de uren vermenigvuldigt.`,
        `De meter geeft ${fmt(r.power, 3)} W. Zet om naar kW en vermenigvuldig met de bedrijfstijd.`],
    ];
    const [concept, options, correct, prompt, answer, unit, hint, explain] = cases[skill];
    return question(params, concept, options, correct, skill === 2 ? `${prompt} van ${fmt(r.power, 3)} W.` : prompt, answer, unit, hint, explain);
  }
  if (id === 'pv-installaties') {
    const params = { ...base, wiring: skill === 1 ? 'parallel' : 'serie', shade: skill === 2 ? 80 : 0,
      tracking: 'vast', voltage: skill === 1 ? 18 + n : 30 + 2 * n };
    const r = pv(params);
    const cases = [
      ['Wat is in serie voor beide panelen gelijk?', ['Spanning', 'Stroom', 'Vermogen'], 1],
      ['Wat tel je op bij parallel aangesloten panelen?', ['Paneelspanningen', 'Celtemperaturen', 'Takstromen'], 2],
      ['Waarom kan de stroom bij stevige schaduw toch lopen?', ['De schaduw maakt meer stroom', 'De bypassdiode leidt stroom om', 'De omvormer verhoogt de instraling'], 1],
    ];
    if (skill === 2) return question(params, ...cases[skill],
      `Het gekozen werkpunt levert ${fmt(r.work.power)} W DC. Bereken het AC-vermogen zonder begrenzing.`,
      r.ac, 'W', 'De omvormer heeft 96% rendement.', 'Vermenigvuldig het DC-vermogen met 0,96.');
    return question(params, ...cases[skill],
      `De meter leest ${fmt(r.work.current)} A bij deze spanning. Bereken het totale DC-vermogen.`,
      r.work.power, 'W', 'Vermenigvuldig de ingestelde spanning met de totale stroom.',
      'Het product U × I geeft elektrisch vermogen in watt.');
  }
  if (id === 'windenergie') {
    const params = { ...base, speed: skill === 2 ? 12 + n / 2 : 5 + n / 2, diameter: 20 + 4 * n };
    const r = wind(params);
    if (skill === 0) return question(params, 'Welke vorm doorlopen de uiteinden van de bladen?', ['Rechthoek', 'Bol', 'Cirkel'], 2,
      'Bereken het rotoroppervlak.', r.area, 'm²', 'Gebruik de straal D/2 en A = π × straal².', 'Kwadrateer de halve diameter en vermenigvuldig met π.');
    if (skill === 1) return question(params, 'Wat gebeurt er met windvermogen bij verdubbeling van de snelheid?',
      ['Het verdubbelt', 'Het verviervoudigt', 'Het gaat maal acht'], 2, `Bereken het windvermogen bij A = ${fmt(r.area)} m² en ρ = 1,225 kg/m³.`,
      r.available, 'kW', 'Gebruik ½ × ρ × A × v³. Deel door 1000 voor kW.', 'Gebruik de derde macht van de windsnelheid en reken watt om naar kilowatt.');
    return question(params, 'Waarom vlakt de curve boven de nominale snelheid af?', ['Bladen draaien verder uit de wind', 'Lucht staat stil', 'Het rotoroppervlak groeit'], 0,
      `De rotor geeft ${fmt(r.shaft, 3)} kW aan de as. Bereken de elektrische uitvoer bij 92% generatorrendement.`,
      r.power, 'kW', 'Vermenigvuldig het asvermogen met 0,92.', 'Slechts 92% van het asvermogen wordt elektrisch vermogen.');
  }
  if (id === 'elektrolyse') {
    const params = { ...base, current: 35 + 15 * n, hours: 2 + n, faradaic: 90 + n };
    const r = electrolysis(params);
    if (skill === 0) return question(params, 'Waar ontstaat H₂?', ['Positieve anode', 'Negatieve kathode', 'Voeding'], 1,
      `De productie is ${fmt(r.hydrogenRate, 5)} kg per uur. Hoeveel gram H₂ ontstaat in de ingestelde tijd?`,
      r.hydrogen * 1000, 'g', 'Vermenigvuldig kg per uur met uren en daarna met 1000.', 'Productie per uur × tijd geeft kg. Eén kg is 1000 g.');
    if (skill === 1) return question(params, 'Welke waarde zegt hoeveel energie binnenkomt per uur?', ['Elektrisch vermogen', 'Gasvoorraad', 'Ladingsrendement'], 0,
      `De installatie trekt ${fmt(r.input, 3)} kW. Bereken het energieverbruik.`, r.energy, 'kWh', 'Gebruik P × t.', 'Vermenigvuldig het elektrische vermogen met de tijd.');
    return question(params, 'Wat staat boven de breuk bij energierendement?', ['Stroom in A', 'Chemische energie in H₂', 'Waterverbruik'], 1,
      `Er ontstaat ${fmt(r.hydrogen, 5)} kg H₂ uit ${fmt(r.energy, 3)} kWh. Bereken het rendement met ${fmt(H2_LHV)} kWh/kg.`,
      r.eta * 100, '%', 'Bereken eerst de chemische energie. Deel door elektrische energie en vermenigvuldig met 100.',
      'Het energierendement op onderwaarde is chemische energie gedeeld door elektrische invoer.');
  }
  if (id === 'energieopslag') {
    const params = { ...base, technology: ['accu', 'waterstof', 'warmte', 'pomp'][n % 4], input: 60 + 15 * n, hours: 12 + 12 * n };
    const r = storage(params);
    if (skill === 0) return question(params, 'Welke uitvoer levert het warmtevat?', ['Elektriciteit', 'Waterstof', 'Warmte'], 2,
      `Het laadrendement van deze route is ${fmt(r.spec.charge * 100)}%. Bereken de voorraad direct na laden.`,
      r.charged, 'kWh', 'Vermenigvuldig invoer met het laadrendement als breuk.', 'Wat bij laden verloren gaat, komt niet in de voorraad terecht.');
    if (skill === 1) return question(params, 'Waar blijft bewaarverlies bij het warmtevat?', ['Als warmte in de omgeving', 'Als elektriciteit aan de uitgang', 'Als extra watermassa'], 0,
      `Na wachten resteert ${fmt(r.stored, 5)} kWh. Direct na laden was er ${fmt(r.charged, 5)} kWh. Bereken het bewaarverlies.`,
      r.idleLoss, 'kWh', 'Trek de eindvoorraad af van de voorraad na laden.', 'Het verschil tussen beide voorraden is het bewaarverlies.', 3);
    return question(params, 'Welke energie deel je door de invoer voor het ketenrendement?', ['Nuttige uitvoer', 'Nog aanwezige voorraad vóór ontladen', 'Alleen het laadverlies'], 0,
      `Er komt ${fmt(r.useful, 3)} kWh nuttig uit. Bereken het ketenrendement.`, r.eta * 100, '%', 'Gebruik 100 × Euit / Ein.',
      'Gebruik de uitvoer na laden, wachten én ontladen.');
  }
  const params = { ...base, hour: skill === 0 ? 11 : 19, pvSize: 17 + n, capacity: 10 + 3 * n, limit: 2 + n };
  const day = system(params);
  const r = day.rows[params.hour];
  if (skill === 0) return question(params, 'Wat krijgt als eerste de geproduceerde stroom?', ['Opslag', 'Directe vraag', 'Ongebruikte uitvoer'], 1,
    `Productie is ${fmt(r.generation, 3)} kW en de vraag is ${fmt(r.demand, 3)} kW. Bereken het overschot vóór laden in dit uur.`,
    r.generation - r.demand, 'kWh', 'Trek de vraag af van productie en vermenigvuldig met één uur.', 'Het uurvermogen × 1 h levert de energie voor dit tijdvak.');
  if (skill === 1) return question(params, 'Welke twee stromen kunnen de vraag samen dekken?', ['Productie en ontlading', 'Productie en laden', 'Bewaarverlies en vraag'], 0,
    `In dit uur is de vraag ${fmt(r.demand, 3)} kWh. Productie is ${fmt(r.generation, 3)} kWh en uit opslag komt ${fmt(r.discharge, 3)} kWh. Bereken het tekort.`,
    r.shortage, 'kWh', 'Trek productie en uitvoer uit opslag van de vraag af. Gebruik nul als de vraag volledig is gedekt.',
    'Een tekort is het deel van de vraag dat na directe productie en ontlading nog overblijft.');
  return question(params, 'Waarom kan de eindvoorraad van de beginvoorraad verschillen?', ['In elk uur moet de voorraad gelijk blijven', 'Laden en ontladen verschillen per uur', 'De vraag staat in kWh'], 1,
    `De vraag over het etmaal is ${fmt(day.total.demand, 3)} kWh. Het tekort is ${fmt(day.total.shortage, 3)} kWh. Hoeveel is er geleverd?`,
    day.delivered, 'kWh', 'Geleverd = vraag − tekort.', 'Trek het hele etmaaltekort af van de hele etmaalvraag.');
}
