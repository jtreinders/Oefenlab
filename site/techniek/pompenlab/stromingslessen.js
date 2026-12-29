import {range as R, choice as C, metric as M, bank} from '../machines/gegevens.js';
import {hammerExperiment, vaporPressure} from './waterslag-demping.js';
import {dempingOefenen} from './waterslag-oefenen.js';
import {centrifugalView} from './beeld.js';
import {bernoulli, reynolds, lineLoss, parallelNetwork, reservoirDischarge, waterHammer, waveSpeed, rhoWater, g} from './stromingsmodel.js';
import {venturiView, reynoldsView, lossView, networkView, dischargeView, hammerView} from './stromingsbeeld.js';

const debit = R('debiet', 'Volumestroom', 'L/s', 2, 0, 3, 0.1);
const time = () => 1;
const port = 'ABC';

const questions = bank(
`Waar beweegt het water het snelst bij hetzelfde debiet?|In de nauwste doorsnede|In de grootste doorsnede|Overal even snel|Door elk vlak gaat per seconde hetzelfde volume.
Wat gebeurt er met het debiet onderweg?|Het blijft gelijk|Het neemt in de keel toe|Het valt in de keel weg|Het water kan zich in stationaire toestand niet ophopen.
Welke grootheid lees je af aan de blauwe drukbuis?|Statische drukhoogte|Dynamische druk|Volumestroom|De opening staat dwars op de stroming.
Hoeveel maal groter wordt v bij halvering van de diameter?|Vier maal|Twee maal|Anderhalf maal|Doorsnede A groeit met het kwadraat van de diameter.
Waarom ligt de pitotkolom hoger dan de statische kolom?|De vloeistof komt bij het pitotmondje tot stilstand|De hoogte-energie in de buis verdubbelt|De pitot meet een groter debiet|Het drukverschil is lokaal gelijk aan ½ρv².
Wat doet toevoerhoogte met statische druk bij gelijke snelheid en zonder verlies?|Hoger in de leiding is de druk lager|Hoger in de leiding is de druk hoger|De druk is onafhankelijk van hoogte|De term ρgz stijgt bij grotere hoogte.
Waar is de som p + ½ρv² + ρgz bij verlies het laagst?|Bij de uitlaat|Bij de inlaat|Steeds exact in de keel|In deze proef trekt het model onderweg verlies van de energielijn af.
Hoe bereken je de lokale snelheid met een pitotmeting?|v = √(2Δp/ρ)|v = Δp/ρ|v = √(Δp×ρ)|Neem het drukverschil tussen totale en statische druk in pascal.`,
`Welke vorm heeft het laminaire profiel?|Een parabool|Een rechthoek|Een driehoek|De vloeistof staat bij de wand stil en is bij de as het snelst.
Wat doen turbulente wervels?|Ze mengen naburige stroomlagen|Ze bevriezen de stroming|Ze maken de wand poreus|De wervels verplaatsen stof ook dwars op de hoofdstroom.
Waar is de vloeistofsnelheid nul bij een stilstaande buis?|Direct aan de wand|Op de buisas|Overal bij turbulentie|Aan de wand geldt de voorwaarde zonder slip.
Wat gebeurt met Re als de dynamische viscositeit verdubbelt?|Het halveert|Het verdubbelt|Het verviervoudigt|Re = ρvD/μ. De viscositeit staat in de noemer.
Waarom kan opwarming van water bij gelijkblijvende snelheid Re verhogen?|De viscositeit daalt sterk|De buis wordt altijd twee keer zo breed|De dichtheid stijgt sterk|De dichtheid daalt hier licht. De afname van viscositeit overheerst.
Wat is de dimensie van Re?|Dimensieloos|Pascal|m/s|De SI-eenheden in ρvD en μ zijn gelijk.
Geldt Re = 2300 als vaste overgang voor elke stroming?|Nee, geometrie en verstoringen spelen mee|Ja, voor elk kanaal en elke vorm|Ja, behalve voor water|De waarden bij deze proef zijn gebruikelijke richtwaarden voor ronde buizen.
Welk profiel heeft bij gelijk debiet de hoogste snelheid op de as?|Het laminaire profiel|Het turbulente profiel in deze proef|Beide hebben dezelfde topsnelheid|In een laminaire buis is de snelheid op de as twee maal het gemiddelde.`,
`Waar daalt de totale druk in een rechte leiding met stroming?|Over de hele lengte|Alleen aan het uiteinde|Alleen aan het begin|Wrijving langs de wand neemt energie uit de stroming.
Welk onderdeel geeft hier een plaatselijk verlies?|Een bochtgroep|Het meetinstrument|Een deel van het scherm|Het model telt bij de bocht een sprong bij het wrijvingsverlies op.
Wat is het drukverlies als de volumestroom nul is?|Nul|Maximaal|Gelijk aan de atmosferische druk|Er is dan geen verlies door stromingsweerstand.
Waarom geeft een kleinere diameter bij vast debiet meer drukverlies?|Het water stroomt sneller en L/D stijgt|Het water stroomt langzamer|Een kleine leiding heeft altijd een grotere K|Beide factoren versterken het verlies.
Hoe vind je het verlies over de afsluiter in de grafiek?|Meet het verschil over de sprong bij 75%|Lees de horizontale as af|Gebruik de eerste helling|De twee punten bij 75% liggen net vóór en na de afsluiter.
Hoe werkt verdubbeling van de rechte lengte bij gelijke D, Q en ruwheid?|Recht verlies verdubbelt, lokaal verlies blijft gelijk|Alle verliezen verdubbelen|Alleen de bocht verdubbelt|De lengte staat alleen in Darcy–Weisbach.
Wat stelt f in Darcy–Weisbach voor?|Een dimensieloze Darcy-wrijvingsfactor|Een absolute ruwheid in millimeter|Dezelfde waarde als een Fanning-factor|Voor dezelfde situatie is de Darcy-factor vier maal de Fanning-factor.
Waarom kan statische druk na een verwijding stijgen terwijl totale druk daalt?|Snelheidsdruk daalt meer dan het mengverlies|De verbreding voegt mechanische arbeid toe|Het water verliest massa|De daling van ½ρv² geeft deels drukherstel en deels dissipatie.`,
`Hoe splitst de hoofdstroom bij het T-stuk?|De twee takdebieten tellen op tot het hoofddebiet|Elke tak krijgt het hele debiet|De volumestroom verdwijnt in het T-stuk|Er wordt geen vloeistof opgeslagen bij het T-stuk.
Waar stroomt het water bij een gesloten B-tak?|Alleen in A|Alleen in B|Nergens, ook A is dicht|A is een afzonderlijke open route.
Hoeveel routes zijn er als A en B in serie staan?|Eén|Twee|Drie|Hetzelfde water bereikt eerst A en daarna B.
Wat is bij twee gelijke open parallelle takken waar?|De volumestromen zijn gelijk|B krijgt altijd meer|De drukverschillen zijn tegengesteld|Beide takken hebben dezelfde weerstand en dezelfde eindpunten.
Welke parallelle tak krijgt meer water bij hetzelfde drukverschil?|De tak met de laagste weerstand|De tak met de hoogste weerstand|Beide blijven altijd gelijk|Bij ΔH = RQ² neemt Q af wanneer R toeneemt.
Hoe tel je kwadratische weerstanden in serie op?|Tel de R-waarden op|Tel de wortels van de R-waarden op|Tel de omgekeerde drukhoogtes op|Q is voor beide leidingen gelijk.
Wat gebeurt er als de statische hoogte groter is dan de pomphoogte bij nul debiet?|Er is geen voorwaartse stroming|Het debiet is maximaal|De pomp keert om|Een ideale terugslagklep blokkeert terugstroming in dit model.
Hoe bereken je het debiet door tak A bij een bekende drukhoogteval?|Q A = √(ΔH/R A)|Q A = ΔH × R A|Q A = ΔH/R A|Het model is kwadratisch in het volumetrisch debiet.`,
`Waar begint de drukgolf?|Bij de sluitende klep|In het reservoir|Midden in de leiding|De vloeistof wordt eerst bij de klep afgeremd.
Wat is sneller in deze proef?|De drukgolf|Een deeltje water|Beide even snel|In dit model loopt de golf met 1.000 m/s en het water aanvankelijk met enkele m/s.
Wanneer reageert een meetpunt vlak bij de klep?|Vóór een meetpunt dicht bij het reservoir|Later dan het reservoir|Op hetzelfde moment als alle punten|De golf moet de afstand tot het meetpunt afleggen.
Wat doet een reservoir met vaste druk met de drukgolf?|Het reflecteert een drukstijging als drukdaling|Het verdubbelt de druk bij het reservoir|Het laat zijn grensdruk schommelen|In de som blijft de drukverandering bij het reservoir nul.
Wat is de heen-en-terugtijd in een buis van 200 m bij a = 1.000 m/s?|0,4 s|0,2 s|5 s|Reken 2L/a uit.
Wat gebeurt met de eerste drukstijging bij sneller sluiten?|Die bouwt sneller op|Die bouwt langzamer op|Die wisselt direct van teken|De opgelegde snelheidsdaling stuurt de drukstijging.
Wat ontbreekt in deze herhaalde reflecties?|Demping en eventuele kolomscheiding|De invloed van de vaste reservoirdruk|Een golfsnelheid|In echte leidingen verliezen golven energie en kan bij zeer lage druk dampvorming optreden.
Waarom vergelijk je de sluitingstijd met 2L/a?|De gereflecteerde golf kan terugkeren terwijl de klep nog sluit|Het water moet helemaal door de leiding naar het reservoir lopen|De drukgolf gaat dan sneller dan a|Bij lange sluitingstijd overlappen sluiting en reflectie.`,
`Wat drijft water uit een open reservoir?|Het hoogteverschil tussen waterspiegel en vrije uitlaat|De lengte van de uitlaatbuis alleen|De diameter alleen|Beide uiteinden staan onder atmosferische druk.
Welk onderdeel van de hevel bepaalt de laagste druk?|De kruin|De uitgang|De reservoirbodem|De kruin ligt het hoogst.
Waarom moet een eenvoudige hevel vooraf gevuld zijn?|Er moet een doorlopende waterkolom zijn|Anders draait de pomp verkeerd om|Het uiteinde moet dan hoger liggen dan het reservoir|Een luchtprop onderbreekt de waterkolom.
Wat gebeurt met de ideale uitlaatsnelheid bij een viermaal zo grote valhoogte?|Die verdubbelt|Die verviervoudigt|Die halveert|De wortel van de hoogte staat in de formule van Torricelli.
Wat doet groter leidingverlies bij hetzelfde hoogteverschil?|De volumestroom daalt|De volumestroom stijgt|De snelheid blijft gelijk|Een groter deel van de beschikbare hoogte gaat verloren.
Waarom kan de hevel bij hoge kruin breken?|De absolute druk kan bij de kruin onder de dampdruk komen|De waterdichtheid wordt nul aan de mond|De atmosfeer drukt nergens meer|Waterdamp onderbreekt de doorlopende vloeistofkolom.
Waar komt de maximale hoogte zonder verlies bij benadering vandaan?|Uit het verschil tussen atmosferische druk en dampdruk gedeeld door ρg|Uit leidingdiameter maal snelheid|Uit de hoogte van de uitlaat alleen|De dynamische druk en aanloopverliezen verkleinen in bedrijf de beschikbare marge.
Waarom kan een bredere uitlaat bij gelijke valhoogte en vaste K meer volume leveren?|Het oppervlak neemt toe en de modelsnelheid blijft gelijk|De snelheid is altijd evenredig met diameter|De zwaartekracht wordt groter in de buis|Gebruik Q = A v en neem de aangenomen K als vast.`
);

let advancedParameters, advancedCase;
function advancedHammer(p, t) {
  const key = [p.lengte,p.sluit,p.snelheid,p.begindruk,p.demping].join('/');
  if (key !== advancedParameters) {
    advancedParameters = key;
    advancedCase = hammerExperiment(p);
  }
  const {at,duration,limit} = advancedCase;
  const seconds = Math.min(duration,t/4);
  return {...at(seconds,p.meet/4),at,duration,seconds,limit,finished:t/4 >= duration,advancing:t/4 < duration+.05};
}

export const stromingslessen = [
  {
    id: 'bernoulli', title: 'Continuïteit en Bernoulli',
    summary: 'Volg water van een brede leiding naar de verhoogde keel en terug. Vergelijk drie meetpunten.',
    inputs: [debit, R('ratio', 'Keeldiameter / inlaatdiameter', '−', .55, .4, 1, .05),
      R('hoogte', 'Hoogte van de keel', 'm', .3, 0, .8, .05),
      R('inlaat', 'Statische inlaatdruk', 'kPa overdruk', 20, 17, 26),
      R('verlies', 'Verliesfactor K op keelsnelheid', '−', 0, 0, 1, .05),
      R('meet', 'Meetpunt A (0), B (1), C (2)', '−', 1, 0, 2), C('meter', 'Drukmeting', ['Piëzometers', 'Pitot + statisch'])],
    overlays: ['Doorsnede', 'Energie langs de buis', 'Totale druk en verlies'],
    stapIds:['volg-het-water','drukbuizen','energietermen'],
    steps: [
      ['Volg het water', 'Q = A × v. Door elk vlak stroomt per seconde hetzelfde watervolume. Als A kleiner wordt, stijgt v. De deeltjes bewegen op basis van deze lokale snelheid door een afgebeelde buis van 4 m.', .2],
      ['Lees de druk af', 'De open buis toont z + p/(ρg). Dit heet de piëzometrische hoogte. Een buis die naar de stroom toe wijst, telt bij dit niveau de dynamische drukhoogte v²/(2g) op.', .4],
      ['Vergelijk de energietermen', 'Zonder verlies is p + ½ρv² + ρgz overal gelijk. Druk in pascal is energie per kubieke meter. Met verlies daalt deze som. Het onderwijsmodel verdeelt K × ½ρvkeel² gelijkmatig over de buislengte.', .6, 'Energie langs de buis']
    ],
    model: bernoulli, speed: p => p.debiet > 0 ? 1 : 0,
    metrics: (r, p) => {
      const m = r.at([.07, .5, .93][p.meet]);
      return [M('Meetpunt', port[p.meet]), M('Doorsnede', m.a * 1e4, 'cm²', 2), M('Snelheid', m.v, 'm/s', 3),
        M('Volumestroom', r.q * 1000, 'L/s', 2), M('Statische druk', m.pressure / 1000, 'kPa', 2),
        M('Dynamische druk', m.dynamic / 1000, 'kPa', 2), M('Hoogteterm', m.elevation / 1000, 'kPa', 2),
        M('Som van de drie termen', m.total / 1000, 'kPa', 2), M('Cumulatief verlies', m.loss / 1000, 'kPa', 2)];
    },
    oefenen: {vast: ['meet', 'meter'], reken: [{
      id: 'continuiteit', niveau: 1, doel: 'Snelheid', eenheid: 'm/s', digits: 3,
      gegeven: ['Volumestroom', 'Doorsnede'], vraag: () => 'Bereken de snelheid in de keel.',
      formule: {juist: 'v = Q/A', fout: [['v = Q × A', 'Bij hetzelfde debiet neemt de snelheid juist toe in een kleinere doorsnede.']]},
      bereken: v => v.Volumestroom * 10 / v.Doorsnede,
      invullen: () => 'Zet L/s om naar m³/s en cm² naar m².'
    }]},
    draw: venturiView
  },
  {
    id: 'reynolds', title: 'Stromingsregimes en Reynoldsgetal',
    summary: 'Verander snelheid, diameter of vloeistof en vergelijk de wandlaag en het snelheidsprofiel.',
    inputs: [C('medium', 'Medium', ['Water', 'Lucht', 'Eigen waarden']), R('temp', 'Temperatuur (water en lucht)', '°C', 20, 10, 60),
      R('snelheid', 'Gemiddelde axiale snelheid', 'm/s', .12, 0, 1, .005), R('diameter', 'Buisdiameter', 'mm', 20, 3, 100),
      R('rho', 'Dichtheid (eigen waarden)', 'kg/m³', 900, 1, 1300), R('mu', 'Dynamische viscositeit (eigen waarden)', 'mPa·s', 2, .01, 50, .01)],
    overlays: ['Doorsnede', 'Snelheidsprofiel'],
    stapIds:['laminair','turbulent','reynoldsgetal'],
    steps: [
      ['Laminair', 'Lagen glijden langs elkaar. De vloeistof staat direct aan de wand stil. Het ontwikkelde profiel in een rechte ronde buis is parabolisch.', .2, 'Snelheidsprofiel', {medium:'Water', temp:20, snelheid:.08, diameter:20}],
      ['Turbulent', 'Wervels zorgen voor menging dwars op de hoofdrichting. Het gemiddelde axiale profiel is vlakker. Je ziet samenhangende wervels en gebogen banen als schematische weergave.', .7, 'Doorsnede', {medium:'Water', temp:20, snelheid:.55, diameter:20}],
      ['Reynoldsgetal', 'Re = ρvD/μ. Gebruik kg/m³, m/s, m en Pa·s. Rond 2.300 tot 4.000 ligt vaak een overgang voor ronde buizen. De precieze overgang hangt ook af van verstoringen en geometrie.', .9]
    ],
    model: reynolds, speed: p => p.snelheid > 0 ? 1 : 0,
    metrics: (r, p) => [M('Stromingsregime', p.snelheid ? r.regime : 'Stilstaand'), M('Reynoldsgetal', r.re, '−', 0),
      M('Dichtheid', r.rho, 'kg/m³', 3), M('Dynamische viscositeit', r.mu, 'mPa·s', 4),
      M('Snelheid op de as', profileAtCenter(p.snelheid, r.blend), 'm/s', 3)],
    oefenen: {reken: [{
      id: 'reynolds', niveau: 1, doel: 'Reynoldsgetal', eenheid: '−', digits: 0,
      gegeven: ['Dichtheid', 'Dynamische viscositeit', 'snelheid', 'diameter'], vraag: () => 'Bereken het Reynoldsgetal.',
      formule: {juist: 'Re = ρvD/μ', fout: [['Re = μ/(ρvD)', 'De viscositeit remt ontwikkeling van turbulentie.']]},
      bereken: a => a.Dichtheid * a.snelheid * a.diameter / a['Dynamische viscositeit'],
      invullen: () => 'De factoren 1/1000 uit mm en mPa·s vallen tegen elkaar weg.'
    }]},
    draw: reynoldsView
  },
  {
    id: 'drukverlies', title: 'Drukverlies in een leiding',
    summary: 'Meet leidingwrijving en plaatselijk verlies bij bochten en een schuifafsluiter.',
    inputs: [debit, R('lengte', 'Rechte leidinglengte', 'm', 25, 5, 120), R('diameter', 'Leidingdiameter', 'mm', 56, 35, 100),
      R('ruwheid', 'Absolute ruwheid', 'mm', .05, .01, 1, .01), R('klep', 'Verliesfactor schuif K', '−', 4, .2, 24, .2),
      R('vernauwing', 'Smalle diameter / brede diameter', '−', .7, .55, 1, .05),
      R('uitlaat', 'Statische uitlaatdruk', 'kPa overdruk', 80, 60, 120, 5),
      R('meet', 'Meetpunt 0 (inlaat) t/m 9 (uitlaat)', '−', 4, 0, 9)],
    overlays: ['Doorsnede', 'Drukverliesprofiel', 'Statisch drukprofiel'],
    stapIds:['wandwrijving','bochten-schuif','wrijvingsfactor','drukherstel'],
    steps: [
      ['Wandwrijving', 'In een leidingsysteem met vaste doorsnede daalt de druk door wrijving: Δp = f × L/D × ½ρv². Verdubbel L om de bijdrage van de rechte leiding te vergelijken.', .3, 'Drukverliesprofiel'],
      ['Bochten en schuif', 'Bij hulpstukken komt er lokaal een term K × ½ρv² bij. Dit model gebruikt K = 0,9 voor de bochtgroep en stelt de stroming met een externe bron in stand.', .5, 'Doorsnede'],
      ['Wrijvingsfactor', 'Bij laminaire stroming gebruikt het model f = 64/Re. Bij turbulentie gebruikt het Swamee–Jain voor een volle buis. Tussen 2.300 en 4.000 mengt het model beide schattingen.', .8, 'Drukverliesprofiel'],
      ['Drukherstel', 'Bij de verwijding vertraagt het water en kan de statische druk herstellen. Tegelijk daalt de totale druk door mengverlies: Δp = ½ρ(vsmal − vbreed)². Vergelijk daarvoor de twee grafieken.', 1, 'Statisch drukprofiel']
    ],
    model: lineLoss, speed: p => p.debiet > 0 ? 1 : 0,
    metrics: (r, p) => [M('Verlies bij meetpunt', r.taps[p.meet].loss / 1000, 'kPa', 3), M('Wandwrijving', r.straight / 1000, 'kPa', 3),
      M('Bochtverlies', r.bend / 1000, 'kPa', 3), M('Schuifverlies', r.valve / 1000, 'kPa', 3),
      M('Vernauwingsverlies', r.contraction / 1000, 'kPa', 3), M('Verwijdingsverlies', r.expansion / 1000, 'kPa', 3),
      M('Statische druk bij meetpunt', r.taps[p.meet].pressure / 1000, 'kPa', 3), M('Totaal drukverlies', r.total / 1000, 'kPa', 3), M('Reynoldsgetal', r.re, '−', 0), M('Darcy-factor', r.f, '−', 4)],
    oefenen: {vast: ['meet'], meetniveaus: {'Darcy-factor': 2, Reynoldsgetal: 1}},
    draw: lossView
  },
  {
    id: 'leidingnet', title: 'Serie en parallel in een leidingnet',
    summary: 'Vergelijk twee leidingen in serie of parallel, aangedreven door een pomp tussen twee open reservoirs.',
    inputs: [C('schakeling', 'Leidingschakeling', ['Parallel', 'Serie']), C('klep', 'Afsluiter B (parallel)', ['Open', 'Dicht']),
      R('toeren', 'Pomptoerental', 'omw/min', 1500, 0, 2200, 50), R('hoogte', 'Hoogteverschil reservoirs', 'm', 5, 0, 15),
      R('aanvoer', 'Weerstand hoofdleiding', 'm/(m³/h)²', .025, .005, .09, .005),
      R('takA', 'Weerstand A', 'm/(m³/h)²', .055, .02, .2, .005), R('takB', 'Weerstand B', 'm/(m³/h)²', .08, .02, .2, .005)],
    overlays: ['Leidingnet', 'Pompdoorsnede'],
    stapIds:['splitsing','weerstanden-serie','pomp-reservoirs'],
    steps: [
      ['Splitsing in parallel', 'In het eerste T-stuk gaat een deel van het water naar A en een deel naar B. De meetwaarden geven Q totaal = Q A + Q B. Beide open takken hebben dezelfde drukhoogteval.', .2, 'Leidingnet', {schakeling:'Parallel', klep:'Open'}],
      ['Twee weerstanden in serie', 'Al het water gaat na elkaar door A en B. Het debiet is hetzelfde en de leidingverliezen tellen op.', .5, 'Leidingnet', {schakeling:'Serie'}],
      ['Pomp en reservoirs', 'De pomphoogte volgt H = 26(n/1500)² − 0,016Q². Bij voorwaartse stroming is de som van het hoogteverschil en de verliezen gelijk aan die hoogte. Een ideale terugslagklep blokkeert terugstroming als de pomp te weinig hoogte levert.', .65, 'Pompdoorsnede']
    ],
    model: parallelNetwork, speed: p => p.toeren > 0 ? 1 : 0,
    metrics: (r, p) => [M('Hoofddebiet', r.q, 'm³/h', 2), M('Debiet A', r.qa, 'm³/h', 2), M('Debiet B', r.qb, 'm³/h', 2),
      M('Pomphoogte', r.head, 'm', 2), M('Verlies hoofdleiding', r.supply, 'm', 2),
      M('Verlies A', r.dropA, 'm', 2), M('Verlies B', r.dropB, 'm', 2),
      M('Drukverschil over open tak A', r.dropA * rhoWater * g / 1000, 'kPa', 2),
      M('Rest bij splitsing of verbinding', Math.abs(r.residual), 'm³/h', 6),
      M('Klep B', p.schakeling === 'Serie' ? 'B in serie' : p.klep)],
    oefenen: {uitsluiten:['Rest bij splitsing of verbinding']},
    draw: (p, r, t, view) => view.overlay === 'Pompdoorsnede'
      ? centrifugalView({n:p.toeren}, r, t * p.toeren / 1500 * .58, {...view, overlay:'Geen'})
      : networkView(p, r, t, view)
  },
  {
    id: 'waterslag', title: 'Waterslag bij een afsluiter',
    summary: 'Volg de drukgolf van klep naar reservoir. Kies één van vier meetpunten en bekijk diens druk-tijdgrafiek.',
    inputs: [R('lengte', 'Leidinglengte', 'm', 160, 50, 350, 5), R('sluit', 'Sluitingstijd', 's', .08, .02, 1.2, .01),
      R('snelheid', 'Beginsnelheid water', 'm/s', .65, 0, 2, .05), R('meet', 'Meetpunt A (1) t/m D (4)', '−', 3, 1, 4)],
    overlays: ['Leiding en golf', 'Grafiek bij meetpunt'],
    stapIds:['klep-remt','golf-terug','meetvenster'],
    steps: [
      ['De klep remt de vloeistof', 'De klep legt een lineaire afname van de uitstroomsnelheid op. Bij snelle sluiting kan de drukstijging bij de klep ρaΔv bereiken. Gebruik Reset om opnieuw te starten.', .45],
      ['De golf loopt terug', 'Het drukgebied reist met a = 1.000 m/s. Dat is veel sneller dan de vloeistof. Ver weg van de klep zie je pas later een verandering: de golf moet daar eerst naartoe. Bij het open reservoir keert het teken van de drukgolf om.', 1.1],
      ['Het meetvenster', 'De grafiek toont drukverandering ten opzichte van vóór de sluiting. De tijd in beeld loopt vier keer trager. Het lineaire model heeft geen demping, cavitatie of kolomscheiding. Grote negatieve uitslagen kunnen in echte installaties dampvorming geven.', 2.2, 'Grafiek bij meetpunt']
    ],
    resetOnInput: true,
    model: (p, t) => {
      const duration = p.sluit + 8 * p.lengte / waveSpeed;
      const seconds = Math.min(duration, t / 4);
      return {...waterHammer(p, seconds, p.lengte * p.meet / 4), seconds, duration, finished: t / 4 > duration + .05};
    },
    speed: (_p, r) => r.finished ? 0 : 1,
    metrics: (r, p) => [M('Tijd na start', r.seconds, 's', 3), M('Klepopening', r.opening * 100, '%', 0),
      M('Lokale drukverandering', r.dp / 1000, 'kPa', 1), M('Lokale vloeistofsnelheid', r.v, 'm/s', 3),
      M('Eerste aankomst', p.lengte * (1 - p.meet / 4) / waveSpeed, 's', 3),
      M('Heen en terug', 2 * p.lengte / waveSpeed, 's', 3), M('Joukowsky-grens', rhoWater * waveSpeed * p.snelheid / 1000, 'kPa', 1)],
    oefenen: {
      tijd: 0,
      metingen: ['Eerste aankomst', 'Heen en terug', 'Joukowsky-grens'],
      reken: [
        {
          id:'aankomst-drukgolf', niveau:0, doel:'Eerste aankomst', eenheid:'s', digits:3, gegeven:['lengte','meet'],
          vraag: () => 'Bereken wanneer de eerste drukgolf het gekozen meetpunt bereikt. De klep zit aan het eind van de buis.',
          formule: {juist:'t = (L − x)/a', fout:[['t = x/a', 'De drukgolf vertrekt bij de klep. x begint bij het reservoir.']]},
          bereken: g => g.lengte * (1 - g.meet / 4) / waveSpeed,
          invullen: () => 'Bereken x = L × meetpunt/4 en deel de afstand vanaf de klep door 1.000 m/s.'
        },
        {
          id:'terugkeer-drukgolf', niveau:1, doel:'Heen en terug', eenheid:'s', digits:3, gegeven:['lengte'],
          vraag: () => 'Bereken de tijd van de klep naar het reservoir en terug.',
          formule: {juist:'t = 2L/a', fout:[['t = L/a', 'Voor een heen- en terugweg legt de golf de leidinglengte tweemaal af.']]},
          bereken: g => 2 * g.lengte / waveSpeed,
          invullen: () => 'Vermenigvuldig de lengte met twee en deel door 1.000 m/s.'
        },
        {
          id:'joukowsky', niveau:2, doel:'Joukowsky-grens', eenheid:'kPa', digits:1, gegeven:['snelheid'],
          vraag: () => 'Bereken met ρ = 998 kg/m³ en a = 1.000 m/s de drukstijging bij plots wegvallen van de uitstroomsnelheid.',
          formule: {juist:'Δp = ρaΔv', fout:[['Δp = ½ρ(Δv)²', 'Bij deze drukgolf speelt de golfsnelheid een rol.']]},
          bereken: g => rhoWater * waveSpeed * g.snelheid / 1000,
          invullen: () => 'Bereken eerst in pascal met de afname van de vloeistofsnelheid. Deel door 1.000 voor kPa.'
        }
      ]
    },
    draw: hammerView
  },
  {
    id:'reservoir-en-hevel', title:'Uitstroming en sifon',
    summary:'Onderzoek uitstroom onder een open waterspiegel en ontdek wanneer een gehevelde waterkolom onderbreekt.',
    inputs:[C('type','Opstelling',['Uitstroming','Sifon']), C('vulling','Begintoestand sifon',['Gevuld','Lucht in de slang']),
      R('valhoogte','Uitlaat onder waterspiegel','m',2,.2,6,.1), R('kruin','Kruin boven waterspiegel','m',3,1,10.5,.1),
      R('diameter','Uitlaatdiameter','mm',32,10,75), R('verlies','Totale verliesfactor K','−',.5,0,6,.1)],
    overlays:['Doorsnede'],
    stapIds:['open-vat','hevel-vullen','hevel-dampdruk'],
    steps:[
      ['Uitstroming uit een open vat','De vrije waterspiegel en uitlaat staan beide onder atmosferische druk. Uit Bernoulli volgt v = √(2gΔz/(1+K)). De waterspiegel blijft in deze proef op peil door een aansluitende toevoer buiten het beeld.',.25,'Doorsnede',{type:'Uitstroming'}],
      ['Hevel vullen','Een gevulde hevel kan over een rand stromen als de uitlaat lager is dan de waterspiegel. De druk in de kruin daalt. De hoogte van de kruin beïnvloedt in dit model vooral of de waterkolom intact blijft.',.6,'Doorsnede',{type:'Sifon',vulling:'Gevuld'}],
      ['Vergelijk met de dampdruk','Onder ongeveer 2,34 kPa absoluut kan water bij 20 °C lokaal verdampen. Het stationaire vloeistofmodel schakelt dan het debiet uit. Het toont de voorspelde kruindruk alsof de kolom nog intact is. De details van luchtinslag en herstart vallen buiten de proef.',1.1,'Doorsnede',{type:'Sifon',vulling:'Gevuld',kruin:10}]
    ],
    model:reservoirDischarge, speed:(_p,r)=>r.speed>0?1:0,
    metrics:r=>[M('Uitlaatsnelheid',r.speed,'m/s',2),M('Volumestroom',r.q*1000,'L/s',2),
      M('Voorspelde druk bij gevulde kruin',r.siphon?r.crestPressure/1000:'Geen kruin','kPa abs.',2),
      M('Sifonstatus',!r.siphon?'Uitstroming':!r.primed?'Lucht in leiding':r.breaks?'Hevel breekt':'Kolom intact')],
    oefenen:{uitsluiten:['Voorspelde druk bij gevulde kruin']},
    draw:dischargeView
  },
  {
    id:'waterslag-demping', title:'Waterslag met demping',
    summary:'Sluit de schuif. Volg de reflecties en bepaal waar de druk de dampdruk bereikt.',
    inputs:[R('lengte','Leidinglengte','m',160,50,350,5), R('sluit','Sluitingstijd','s',.18,.02,1.2,.01),
      R('snelheid','Beginsnelheid','m/s',.40,0,2,.05), R('begindruk','Reservoirdruk','kPa abs.',520,80,900,10),
      R('demping','Lineaire wrijving','1/s',2,0,5,.25), R('meet','Meetpunt A (1) t/m D (4)','−',4,1,4)],
    overlays:['Leiding en golf','Grafiek bij meetpunt'],
    stapIds:['schuif-sluit','reflecties','dampdruk-grens'],
    steps:[
      ['De schuif sluit','De schuif remt het water. Eerst loopt een drukgolf naar het reservoir. De snelheid van de golf is 1.000 m/s.',.38],
      ['Reflecties doven uit','De druk bij het reservoir ligt vast. De drukgolf keert daar van teken om. Met wandwrijving worden de uitslagen na meerdere reflecties kleiner.',4,'Grafiek bij meetpunt'],
      ['Dampdruk is de grens','Bij circa 2,34 kPa absoluut kan water bij 20 °C plaatselijk verdampen. De proef stopt bij de eerste voorspelde passage. Na kolomscheiding geldt dit model voor één aaneengesloten waterkolom niet meer.',4,'Leiding en golf',{begindruk:160}]
    ],
    resetOnInput:true, model:advancedHammer, speed:(_p,r)=>r.advancing?1:0,
    metrics:(r,p)=>[M('Tijd na start',r.seconds,'s',3), M('Gemeten absolute druk',r.absolute/1000,'kPa abs.',1),
      M('Drukverandering',r.dp/1000,'kPa',1), M('Vloeistofsnelheid',r.v,'m/s',3),
      M('Drukval vóór sluiten',rhoWater*p.demping*p.snelheid*p.lengte*p.meet/4/1000,'kPa',1), M('Looptijd heen en terug',2*p.lengte/waveSpeed,'s',3),
      M('Dampdruk bij 20 °C',vaporPressure/1000,'kPa abs.',2),
      M('Toestand',r.limit && r.finished ? `Modelgrens bij ${Math.round(p.lengte*r.limit.fraction)} m vanaf reservoir` : 'Volle leiding')],
    oefenen:dempingOefenen,
    draw:hammerView
  }
];
stromingslessen.forEach((module, i) => { module.questions = questions[i] ?? bank(`
Waar zie je het effect van demping?|In de afnemende uitslagen na reflectie|In een lagere golfsnelheid|In een gesloten reservoir|Wandwrijving haalt energie uit de golf.
Welke druk bepaal je voor dampvorming?|Absolute druk|Overdruk ten opzichte van de start|Alleen dynamische druk|Vergelijk de absolute druk met de dampdruk.
Waarom stopt de proef bij de dampdruk?|Omdat de waterkolom kan onderbreken|Omdat de schuif dan vanzelf opengaat|Omdat de golfsnelheid oneindig wordt|Dampvorming valt buiten het vloeistofmodel.
Wat blijft vast aan de reservoirzijde?|De druk|De snelheid|De afsluiterstand|De drukgolf kan de voorwaarde aan het reservoir niet veranderen.
Waar komt de eerste drukverandering aan?|Bij de schuif|Overal tegelijk|Bij het reservoir|De golf begint op de plaats waar water wordt afgeremd.
Welk effect heeft een trage sluiting?|De drukstijging wordt doorgaans kleiner|De drukgolf verdwijnt altijd|Het water verandert meteen in damp|Tijdens trager sluiten kaatsen de eerste golven al terug.
Wat modelleert deze proef na dampvorming?|Alleen het bereiken van de grens|Het dichtklappen van de dampbel|De drukstoot bij het opnieuw sluiten van de kolom|Een aaneengesloten waterkolom is voor dit model vereist.
De meetplek ligt 120 m van de schuif. De drukgolf gaat 600 m per seconde. Wanneer komt de eerste drukverandering daar aan?|Na 0,2 s|Na 5 s|Na 0,4 s|De eerste golf legt de afstand één keer af. Deel 120 m door 600 m per seconde.`)[0]; });

function profileAtCenter(speed, blend) {
  return speed * (2 * (1 - blend) + (60 / 49) * blend);
}
