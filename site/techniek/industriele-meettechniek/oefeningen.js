const choice = (prompt, correct, other, hint, feedback) => ({ prompt, correct, other, hint, feedback });
const number = (prompt, correct, unit, hint, feedback) => ({ prompt, correct, unit, hint, feedback });
const concepts = {
  druk: [
    choice('Welke druk meet je ten opzichte van de lucht?', 'Overdruk', ['Absolute druk', 'Drukverschil over de pomp'], 'Denk aan een fietsbandmeter.', 'Een overdrukmeter vergelijkt met de atmosfeer.'),
    choice('De H- en L-aftap worden verwisseld. Wat doet Δp?', 'Het teken draait om', ['Δp verdubbelt', 'Δp wordt altijd nul'], 'Trek nu de oude H-waarde af van de oude L-waarde.', 'Beide aftappen houden hun druk. De volgorde in H − L keert om.')
  ],
  temperatuur: [
    choice('Welk onderdeel vormt de meetlas van een thermokoppel?', 'De verbinding van twee verschillende metalen', ['De platinaweerstand', 'De IR-lens'], 'De letter K duidt op een combinatie van metalen.', 'Twee verschillende metalen geven samen een temperatuurafhankelijke thermospanning.'),
    choice('Waarom gebruik je vier draden bij een Pt100?', 'Om de leidingweerstand uit de meting te halen', ['Om emissiviteit te verhogen', 'Om zonder voeding te meten'], 'Twee aparte draden meten de spanning over de sensor.', 'De aparte spanningsdraden voeren vrijwel geen stroom. Hun eigen spanningsval is daarom verwaarloosbaar.')
  ],
  debiet: [
    choice('Waarom heeft een venturimeter twee aftappen?', 'Om het drukverschil te meten', ['Om de geleidbaarheid te meten', 'Om de vlotter te wegen'], 'Eén aftap zit voor de vernauwing en één in de keel.', 'De vernauwing versnelt de vloeistof en verlaagt de statische druk.'),
    choice('Welke meter levert direct massadebiet?', 'Coriolisdebietmeter', ['Rotameter', 'Elektromagnetische meter'], 'Denk aan twee opnemers op een trilbuis.', 'Het faseverschil in de trillende buis volgt de massastroom.')
  ],
  niveau: [
    choice('Welke meter hoeft het water niet aan te raken?', 'Radarsensor', ['Hydrostatische sensor', 'Vlotter'], 'Denk aan een antenne boven in de tank.', 'Radar meet op afstand met een elektromagnetische echo.'),
    choice('Het niveau blijft gelijk. De dichtheid stijgt. Wat doet de bodemdruk?', 'De bodemdruk neemt toe', ['De bodemdruk daalt', 'De bodemdruk blijft gelijk'], 'Een even hoge kolom wordt zwaarder.', 'Volgens p = ρgh is de bodemdruk bij gelijke h recht evenredig met ρ.')
  ],
  kracht: [
    choice('Wat verandert in een belast rekstrookje?', 'De elektrische weerstand', ['De voedingsspanning', 'De zwaarteversnelling'], 'De geleider wordt langer en dunner bij trek.', 'Vervorming verandert de afmetingen en de elektrische weerstand van het meetrooster.'),
    choice('Wat gebeurt er met mV/V als je alleen de voeding verdubbelt?', 'De waarde blijft gelijk', ['De waarde verdubbelt', 'De waarde halveert'], 'Denk aan uitgangsspanning per volt voeding.', 'Uitgangsspanning en voeding verdubbelen tegelijk. Hun verhouding blijft gelijk.')
  ],
  positie: [
    choice('Welke sensor hoort bij een beweegbare loper?', 'Potentiometer', ['Hall-sensor', 'Capacitieve sensor'], 'De loper raakt een weerstandsbaan.', 'De loper neemt een deel van de voedingsspanning af.'),
    choice('Welk doel kan een capacitieve sensor zien terwijl een inductieve sensor het mist?', 'Kunststof', ['Geleidend staal', 'Aluminium'], 'Het doel hoeft geen wervelstromen op te wekken.', 'Een diëlektrisch materiaal verandert de capaciteit en geleidt vrijwel geen wervelstroom.')
  ],
  encoders: [
    choice('Wat vertelt de volgorde van de A- en B-flanken?', 'De draairichting', ['De voedingsspanning', 'Het aantal tracks op een absolute schijf'], 'Volg welk kanaal zijn flank als eerste geeft.', 'Als de draairichting omkeert, wisselen A en B van volgorde.'),
    choice('Welke encoder kent zijn stand na uitschakelen zonder opnieuw te refereren?', 'Een absolute encoder', ['Een incrementele encoder zonder geheugen', 'Een toerenteller met één puls'], 'Elke sector heeft een eigen patroon.', 'Het codewoord van de absolute schijf hoort direct bij de huidige sector.')
  ],
  trilling: [
    choice('Wat meet een accelerometer?', 'Versnelling', ['Massa', 'Druk'], 'Kijk naar de eenheid m/s².', 'De relatieve beweging van de meetmassa vertelt hoe sterk de behuizing versnelt.'),
    choice('Welke wijziging drukt de resonantiepiek omlaag?', 'Meer demping', ['Minder demping', 'Meer onbalans'], 'Demping voert trillingsenergie af.', 'Meer demping verlaagt de stationaire piek rondom de eigenfrequentie.')
  ],
  scope: [
    choice('Welke instelling verandert de tijd per horizontaal vak?', 'Tijdbasis', ['Spanningsschaal', 'Triggerniveau'], 'De eenheid is ms/div.', 'De tijdbasis zet tijd om naar horizontale afstand.'),
    choice('Het triggerniveau staat boven de hoogste signaalwaarde. Wat gebeurt er?', 'Er is geen geldige triggerdoorgang', ['Het signaal krijgt een hogere frequentie', 'De tijdbasis halveren gebeurt automatisch'], 'De trace moet de ingestelde spanning kruisen.', 'Een signaal kan buiten zijn spanningsbereik geen triggerflank leveren.')
  ],
  signaal: [
    choice('Hoeveel mA loopt er bij een geldig nulpunt van een 4–20 mA-zender?', '4 mA', ['0 mA', '20 mA'], 'De lus heeft een levend nulpunt.', 'De ontvanger kan 4 mA onderscheiden van een onderbreking met 0 mA.'),
    choice('Wat is een ingang met alleen de waarden 0 en 1?', 'Een digitale ingang', ['Een continue stroomlus', 'Een analoge spanningsingang'], 'Tel het aantal mogelijke toestanden.', 'Een digitale ingang in dit practicum leest één bit.')
  ],
  kalibratie: [
    choice('Alle metingen liggen ongeveer 2 kPa te hoog. Welk effect zie je?', 'Een systematische afwijking', ['Een blinde zone', 'Een te lage bemonsteringssnelheid'], 'De fout heeft steeds hetzelfde teken.', 'Een bias verschuift de metingen gemiddeld in een vaste richting.'),
    choice('Welke proef maakt hysterese zichtbaar?', 'Meet dezelfde punten oplopend én aflopend', ['Meet één keer op het middenpunt', 'Vergelijk alleen de nulpunten van twee meters'], 'Vergelijk dezelfde referentie bij twee benaderrichtingen.', 'Bij hysterese hangt de aanwijzing af van de richting waaruit je het meetpunt bereikt.')
  ],
  pid: [
    choice('Welke tag hoort bij de debiettransmitter?', 'FT-101', ['FV-101', 'LT-101'], 'F staat voor flow. T staat voor transmitter.', 'FT zet de debietmeting om in een signaal naar de regelaar.'),
    choice('De gemeten stroming daalt onder het setpoint. Wat doet de regelaar bij ruimte om bij te sturen?', 'De klep verder openen', ['De klep verder sluiten', 'De transmitter loskoppelen'], 'Meer doorlaat verhoogt bij gelijk toerental het debiet.', 'De regelaar maakt de positieve fout kleiner door de klep verder te openen.')
  ],
  analyse: [
    choice('Welk instrument meet hoeveel licht door de oplossing komt?', 'Spectrofotometer', ['pH-meter', 'Geleidbaarheidsmeter'], 'Denk aan een cuvet tussen lichtbron en detector.', 'De spectrofotometer vergelijkt doorgelaten licht met een referentie.'),
    choice('Waarom corrigeert de geleidbaarheidsmeter voor temperatuur?', 'De beweging van ionen verandert met temperatuur', ['De celconstante is altijd nul', 'Het aantal ionen verdubbelt bij elke graad'], 'Warmer water geleidt bij gelijk ionengehalte doorgaans beter.', 'Temperatuurcompensatie maakt metingen vergelijkbaar op een gelijke referentietemperatuur.')
  ]
};

const prompts = {
  druk: [
    (i) => number(`De overdruk is ${20 * i} kPa. De luchtdruk is 100 kPa. Bereken de absolute druk.`, 100 + 20 * i, 'kPa', 'Tel de luchtdruk bij de overdruk op.', 'p absoluut = p overdruk + p atmosfeer.'),
    (i) => number(`Poort H staat op ${80 + 20 * i} kPa en poort L op 130 kPa. Wat wijst de verschilzender aan?`, 20 * i - 50, 'kPa', 'Trek L af van H. Een negatieve uitkomst is mogelijk.', 'Δp = H − L.'),
    (i) => number(`Een U-buis met water geeft ${5 * i} cm hoogteverschil. Gebruik ρ = 1000 kg/m³ en g = 10 m/s². Bereken Δp.`, 0.5 * i, 'kPa', 'Reken cm om naar m en Pa naar kPa.', 'Δp = ρ × g × Δh.')
  ],
  temperatuur: [
    (i) => number(`De watertemperatuur stijgt van 20 °C naar ${20 + 10 * i} °C. Hoe groot is de temperatuurstap?`, 10 * i, '°C', 'Trek de beginwaarde af.', 'De stap is de eindtemperatuur min de begintemperatuur.'),
    (i) => number(`De referentieklem is 20 °C. Het thermokoppel meet ${41 * i / 100} mV. De gevoeligheid is 0,041 mV/°C. Bereken de temperatuur van de las.`, 20 + 10 * i, '°C', 'Deel eerst mV door gevoeligheid en tel dan 20 °C op.', 'De millivolts geven het temperatuurverschil tussen las en referentie.'),
    (i) => number(`Een Pt100 begint op 20 °C. De eindwaarde na een stap is ${20 + 20 * i} °C. Welke waarde bereikt hij na één tijdconstante? Gebruik 63%.`, 20 + 12.6 * i, '°C', 'Neem 63% van de stap en tel 20 °C op.', 'Een eerste-ordesensor legt na τ ongeveer 63% van de stap af.')
  ],
  debiet: [
    (i) => number(`In 5 s stroomt ${5 * i} L door de leiding. Bereken het volumedebiet.`, i, 'L/s', 'Deel het volume door de tijd.', 'Q = V/t.'),
    (i) => number(`Een venturi wijst bij 1 L/s een drukverschil van ${i} kPa aan. Welk verschil hoort bij 2 L/s?`, 4 * i, 'kPa', 'Drukverschil gaat met het kwadraat van het debiet.', 'Een verdubbeling van Q verviervoudigt Δp.'),
    (i) => number(`Een Coriolismeter meet ${0.8 * i} kg/s bij 800 kg/m³. Bereken het volumedebiet.`, i, 'L/s', 'Deel massadebiet door dichtheid en vermenigvuldig m³/s met 1000.', 'Q = ṁ/ρ. Eén kubieke meter is duizend liter.')
  ],
  niveau: [
    (i) => number(`De tankbodem ligt op 0 m. De vlotter ligt ${20 * i} cm hoger. Wat is het peil in meter?`, 0.2 * i, 'm', 'Eén meter is 100 centimeter.', 'De vlotter volgt de hoogte van de spiegel.'),
    (i) => number(`Een open tank met water heeft onderin ${2 * i} kPa overdruk. Gebruik ρ = 1000 kg/m³ en g = 10 m/s². Bereken het peil.`, 0.2 * i, 'm', 'Gebruik Pa en deel door ρ × g.', 'Hydrostatische druk is het gewicht per oppervlakte van de kolom.'),
    (i) => number(`De ultrasoonkop hangt op 2 m. De echo reist ${2 * i} ms bij 340 m/s. Bereken het peil.`, 2 - 0.34 * i, 'm', 'Reken ms om naar s. Deel de afgelegde weg door twee.', 'Peil = montagehoogte − halve echoweg.')
  ],
  kracht: [
    (i) => number(`De proefmassa is ${2 * i} kg. Gebruik g = 10 N/kg. Hoe groot is de kracht?`, 20 * i, 'N', 'Vermenigvuldig de massa met g.', 'F = m × g.'),
    (i) => number(`Een loadcell levert ${i} mV/V. De brugvoeding is 5 V. Bereken de bruguitgang.`, 5 * i, 'mV', 'Vermenigvuldig mV/V met de voeding in volt.', 'Bruguitgang = gevoeligheid × voedingsspanning.'),
    (i) => number(`Vier actieve rekstrookjes hebben elk rekfactor 2. De rek is ${100 * i} µm/m en de brug krijgt 5 V. Bereken de uitgang.`, i, 'mV', 'Vermenigvuldig rek in m/m met 2 en 5 V. Reken V om naar mV.', 'Voor deze volledige brug geldt Vuit ≈ Vvoeding × rekfactor × rek.')
  ],
  positie: [
    (i) => number(`Een loper staat op ${20 * i}% van een baan van 100 mm. Hoe ver staat hij vanaf nul?`, 20 * i, 'mm', 'Neem het gekozen deel van de totale baan.', 'De baan is lineair over het hele bereik.'),
    (i) => number(`De loper staat op ${20 * i} mm van een baan van 100 mm met 5 V voeding. Bereken de uitgang.`, i, 'V', 'Bereken eerst positie gedeeld door baanlengte.', 'Vuit = 5 × x/100.'),
    (i) => number(`Een 12-bits omzetter gebruikt een bereik van ${2 * i} mm met 4096 stappen. Hoe groot is één stap in micrometer?`, 2000 * i / 4096, 'µm', 'Deel het bereik door 4096 en reken mm om naar µm.', 'De resolutie is het bereik gedeeld door het aantal stappen.')
  ],
  encoders: [
    (i) => number(`De encoder geeft 16 pulsen per omwenteling. Hoeveel pulsen volgen uit ${i} hele omwentelingen?`, 16 * i, 'pulsen', 'Vermenigvuldig omwentelingen met pulsen per omwenteling.', 'Elke volledige draai bevat 16 pulsen op kanaal A.'),
    (i) => number(`Kanaal A meet ${32 * i} Hz bij 32 pulsen per omwenteling. Bereken het toerental.`, 60 * i, 'omw/min', 'Deel de frequentie door 32 en ga van seconden naar minuten.', 'n = 60f/N.'),
    (i) => number(`Een schijf met ${2 ** (i + 2)} pulsen wordt in ×4-methode uitgelezen. Wat is de hoekresolutie?`, 360 / (4 * 2 ** (i + 2)), '°', 'Tel vier flanken per pulsperiode en deel 360° door het aantal flanken.', 'Δθ = 360°/(4N).')
  ],
  trilling: [
    (i) => number(`De machine trilt ${6 * i} keer in 2 s. Bereken de frequentie.`, 3 * i, 'Hz', 'Deel het aantal trillingen door de tijd.', 'Hertz betekent trillingen per seconde.'),
    (i) => number(`Een pomp draait ${480 * i} omw/min. Wat is de frequentie van één trilling per omwenteling?`, 8 * i, 'Hz', 'Deel het toerental door 60.', 'De grondfrequentie volgt de rotatiesnelheid in omwentelingen per seconde.'),
    (i) => number(`Je analyseert 128 monsters bij ${64 * i} Hz. Bereken de afstand tussen frequentiebins.`, i / 2, 'Hz', 'Deel de bemonsteringsfrequentie door het aantal monsters.', 'Δf = fs/N.')
  ],
  scope: [
    (i) => number(`De top ligt ${i} vakken boven 0 V bij 2 V/div. Wat is de topamplitude?`, 2 * i, 'V', 'Vermenigvuldig verticale vakken met V/div.', 'De amplitude loopt vanaf nul tot de top.'),
    (i) => number(`Eén periode beslaat ${i} vakken met 5 ms/div. Bereken de frequentie.`, 200 / i, 'Hz', 'Bereken de periode in seconden. Neem dan 1/T.', 'De tijdbasis maakt van een horizontale afstand een tijd.'),
    (i) => number(`De periode is 16 ms. De stijgende nuldoorgang van B ligt ${i} ms voor die van A. Bereken de fasevoorsprong.`, 22.5 * i, '°', 'Deel de voorsprong door de periode en vermenigvuldig met 360°.', 'Eén volledige periode komt overeen met 360°. ')
  ],
  signaal: [
    (i) => number(`De uitgang is 0–10 V. Het peil geeft ${i * 20}% van het bereik. Bereken de spanning.`, 2 * i, 'V', 'Vermenigvuldig de fractie van het bereik met 10 V.', 'Bij deze ingang is er geen offset boven nul.'),
    (i) => number(`De 4–20 mA-zender staat op ${i * 20}% van het bereik. Hoe groot is I?`, 4 + 3.2 * i, 'mA', 'Het bereik is 16 mA. Tel na het schalen 4 mA op.', 'De 4 mA blijft ook bij nul niveau lopen.'),
    (i) => number(`Een lusstroom van ${4 + 4 * i} mA loopt door 250 Ω. Welke spanning meet je?`, (4 + 4 * i) / 4, 'V', 'Zet mA om naar A en gebruik U = I × R.', 'De spanning is evenredig met de stroom en de meetweerstand.')
  ],
  kalibratie: [
    (i) => number(`Een referentie staat op 100 kPa. De zender geeft ${100 + i} kPa aan. Hoe groot is de afwijking?`, i, 'kPa', 'Trek de referentie af van de aanwijzing.', 'De fout is positief als de zender te hoog wijst.'),
    (i) => number(`Bij dezelfde referentie meet je oplopend 99 kPa en aflopend ${99 + i} kPa. Hoe groot is het verschil door hysterese?`, i, 'kPa', 'Vergelijk de twee aanwijzingen.', 'Hysterese beschrijft het verschil tussen beide benaderrichtingen.'),
    (i) => number(`De resolutie is ${i} kPa. Neem alleen de resolutiebijdrage mee en gebruik dekkingsfactor 2. Bereken U.`, 2 * i / Math.sqrt(12), 'kPa', 'Gebruik 2 × resolutie / √12.', 'Met een rechthoekige verdeling is de standaardonzekerheid resolutie/√12.')
  ],
  pid: [
    (i) => number(`FIC vraagt ${i} L/s. FT meet ${i * 0.5} L/s. Hoe groot is de regelafwijking?`, i * 0.5, 'L/s', 'Gewenst min gemeten.', 'Een positieve fout vraagt om meer doorlaat.'),
    (i) => number(`De klep staat op ${10 * i}%. De opdracht stijgt 15 procentpunt. Wat is de nieuwe stand?`, 15 + 10 * i, '%', 'Tel 15 direct bij de stand op.', 'Een verandering in procentpunt is het verschil tussen twee procentstanden.'),
    (i) => number(`De huidige klepstand is 40%. De gemeten waarde is ${i * 0.2} L/s lager dan het setpoint. Vermenigvuldig de fout met 18 procentpunt per L/s en tel hem bij de stand. Wat is de opdracht?`, 40 + 3.6 * i, '%', 'Fout × 18 geeft de correctie in procentpunten.', 'De klepopdracht combineert de huidige stand met de regelcorrectie.')
  ],
  analyse: [
    (i) => number(`Van 100 lichteenheden gaan er ${20 * i} door het monster. Bereken de transmissie.`, 20 * i, '%', 'Deel doorgelaten door invallend licht en neem procenten.', 'Transmissie is hier het doorgelaten deel van de bundel.'),
    (i) => number(`Een oplossing heeft absorbantie 0,${i} in een cuvet van 1 cm. Wat is de absorbantie met 2 cm weglengte?`, i * 0.2, '', 'Absorbantie is recht evenredig met cuvetlengte.', 'In het Beer–Lambert-model zorgt dubbel zoveel weglengte voor dubbele absorbantie.'),
    (i) => number(`Een lichtpuls gaat heen en terug in ${2 * i} ns. Gebruik 0,30 m/ns. Bereken de afstand tot het doel.`, 0.3 * i, 'm', 'Vermenigvuldig tijd met snelheid en deel door twee.', 'De looptijd bevat de heenweg én de terugweg.')
  ]
};

// Terugrekenen of een eenheid omzetten: een andere denkstap dan de rekenvragen hierboven (#1408).
const extra = {
  druk: i => number(`Een sensor meet ${100 + 30 * i} kPa absolute druk. De luchtdruk is 100 kPa. Hoe groot is de overdruk?`, 30 * i, 'kPa', 'Reken terug: trek de luchtdruk eraf.', 'p overdruk = p absoluut − p atmosfeer.'),
  temperatuur: i => number(`Een sensor geeft ${283 + 10 * i} K. Hoeveel °C is dat?`, 10 + 10 * i, '°C', 'Trek 273 af van de temperatuur in kelvin.', 'T in °C = T in K − 273.'),
  debiet: i => number(`Het debiet is ${i} L/s. Hoeveel m³ per uur is dat?`, 3.6 * i, 'm³/h', 'Een uur heeft 3600 s. 1000 L is 1 m³.', 'Q = L/s × 3600 / 1000 = L/s × 3,6.'),
  niveau: i => number(`Het water in een open tank staat ${(0.3 * i).toFixed(1)} m hoog. Gebruik ρ = 1000 kg/m³ en g = 10 m/s². Hoeveel kPa overdruk meet de sensor onderin?`, 3 * i, 'kPa', 'p = ρ × g × h geeft Pa. Deel door 1000 voor kPa.', 'p = 1000 × 10 × h. Elke meter water geeft 10 kPa.'),
  kracht: i => number(`Een weegcel meet ${30 * i} N. Gebruik g = 10 N/kg. Hoe groot is de massa?`, 3 * i, 'kg', 'Reken terug met m = F / g.', 'm = F / g.'),
  positie: i => number(`Een potentiometer van 100 mm geeft ${i} V bij 5 V voeding. Waar staat de loper?`, 20 * i, 'mm', 'Welk deel van 5 V is dat? Neem hetzelfde deel van 100 mm.', 'x = Vuit / 5 V × 100 mm.'),
  encoders: i => number(`Een as draait ${60 * i} omw/min. De encoder geeft 16 pulsen per omwenteling. Welke frequentie meet je op kanaal A?`, 16 * i, 'Hz', 'Reken eerst om naar omwentelingen per seconde.', 'f = n/60 × N.'),
  trilling: i => number(`Een trilling heeft een frequentie van ${5 * i} Hz. Hoe lang duurt één periode in ms?`, 200 / i, 'ms', 'T = 1/f geeft seconden. Vermenigvuldig met 1000.', 'T = 1/f.'),
  scope: i => number(`Een signaal heeft ${50 * i} Hz. Hoeveel ms duurt één periode?`, 20 / i, 'ms', 'T = 1/f in seconden. Reken om naar ms.', 'T = 1/f.'),
  signaal: i => number(`Een 4–20 mA-zender geeft ${4 + 4 * i} mA. Hoeveel procent van het bereik is dat?`, 25 * i, '%', 'Trek eerst 4 mA af. Het bereik is 16 mA.', '(I − 4) / 16 × 100%.'),
  kalibratie: i => number(`Een drukzender met een bereik van 200 kPa wijkt ${i} kPa af. Hoeveel procent van het bereik is dat?`, i / 2, '%', 'Deel de afwijking door het bereik en vermenigvuldig met 100.', 'Afwijking / bereik × 100%.'),
  pid: i => number(`FIC vraagt 2 L/s. De regelafwijking is ${(0.2 * i).toFixed(1)} L/s. Wat meet FT?`, 2 - 0.2 * i, 'L/s', 'Reken terug: regelafwijking = gewenst − gemeten.', 'gemeten = gewenst − regelafwijking.'),
  analyse: i => number(`De transmissie is ${10 * i}%. Er vallen 200 lichteenheden op het monster. Hoeveel komen erdoor?`, 20 * i, 'lichteenheden', 'Neem het percentage van 200.', 'Doorgelaten = transmissie × invallend licht.')
};

// Een ronde: twee begripsvragen en vier rekenvragen van drie soorten. Nooit twee keer dezelfde soort na elkaar.
// Basis: eenvoudige berekening, terugrekenen/omzetten, nog een eenvoudige en één stap moeilijker.
// Gevorderd en Verdieping: eerst één niveau lager, dan het eigen niveau, terugrekenen en weer het eigen niveau.
export function roundFor(id, level, rotation = 0) {
  const values = [1, 2, 3, 4].map((_, i) => (i + rotation) % 4 + 1);
  const [a, b] = concepts[id];
  const t = prompts[id];
  const rekensoorten = level === 0 ? [t[0], extra[id], t[0], t[1]] : [t[level - 1], t[level], extra[id], t[level]];
  return [a, rekensoorten[0](values[0]), rekensoorten[1](values[1]), b, rekensoorten[2](values[2]), rekensoorten[3](values[3])].map((q, index) => {
    if (!q.other) return q;
    const options = [...q.other];
    options.splice((index + rotation + level) % 3, 0, q.correct);
    return { ...q, options };
  });
}
