import {les, metric as m, range as r, choice as k} from '../productietechniek/les.js';
import {keuzeStap} from '../oefenen/motor.js';
import {compound, CONDENSOR} from './compoundmodel.js';
import {compoundView} from './compoundbeeld.js';

const UIT = Object.keys(CONDENSOR);
const FASE = {stoom: 'stoom erin', expansie: 'uitzetten', uitlaat: 'stoom eruit', compressie: 'samenpersen'};
const oefenen = {
  reken: [
    {id: 'cs-vermogen', niveau: 0, doel: 'Totaal vermogen', eenheid: 'kW', digits: 1, gegeven: ['Arbeid hoge druk', 'Arbeid lage druk', 'rpm'],
      vraag: () => 'Bereken het vermogen van beide cilinders samen. De arbeid is per omwenteling.',
      formule: {juist: 'P = (W(hoog) + W(laag)) × n : 60 000', fout: [['P = W(hoog) × W(laag) × n : 60 000', 'De twee cilinders helpen elkaar. Je telt hun arbeid op.'], ['P = (W(hoog) + W(laag)) : n', 'Meer omwentelingen geven meer vermogen.']]},
      bereken: g => (g['Arbeid hoge druk'] + g['Arbeid lage druk']) * g.rpm / 60000},
    {id: 'cs-oppervlak', niveau: 2, doel: 'Kracht op grote zuiger', eenheid: 'kN', digits: 1, gegeven: ['Druk in de receiver', 'ratio', 'uitlaat'],
      vraag: g => `De kleine zuiger heeft een oppervlak van 78,5 cm². Aan de ene kant van de grote zuiger staat de receiverdruk, aan de andere kant ${CONDENSOR[g.uitlaat].toLocaleString('nl-NL')} bar. Bereken de grootste kracht op de grote zuiger.`,
      formule: {juist: 'F = (p(receiver) − p(uit)) × verhouding × A(klein) : 100', fout: [['F = p(receiver) × A(klein) : 100', 'De grote zuiger is groter dan de kleine en er drukt ook stoom tegen de andere kant.'], ['F = (p(receiver) + p(uit)) × verhouding × A(klein) : 100', 'De drukken werken tegen elkaar in. Je trekt ze af.']]},
      bereken: g => (g['Druk in de receiver'] - CONDENSOR[g.uitlaat]) * g.ratio * 78.54 / 100}
  ],
  vragen: [{
    id: 'cs-storing', stap: 'voorspel', soort: 'eigen', niveau: 1,
    maak: (_r, {module, standaard}) => {
      const goed = {...standaard, uitlaat: UIT[0]}, p = {...goed, uitlaat: UIT[1]}, teken = q => module.draw(q, module.model(q, .2), .2, {overlay: 'pV-diagram', flow: false, labels: false});
      return {tag: 'storing zoeken', vraag: 'Een compoundmachine verliest vermogen. De keteldruk is goed. In de lagedrukcilinder zakt de druk aan het eind niet verder dan 1 bar.',
        groot: 'Waar zoek je de oorzaak?', svg: teken(goed), params: p, t: .2, na: {svg: teken(p), tekst: 'De onderkant van de blauwe lus ligt nu op 1 bar. De lus is kleiner geworden.'},
        stappen: [
          keuzeStap('Welke cilinder heeft er het meeste last van?', 'Kijk waar de druk niet klopt.', 'De lagedrukcilinder', [['De hogedrukcilinder', 'De keteldruk is goed en de hogedrukcilinder krijgt dus normale stoom.'], ['Geen van beide', 'De tegendruk werkt direct op een zuiger.']], {hint: 'Welke cilinder laat zijn stoom naar de condensor gaan?'}),
          keuzeStap('Wat is de waarschijnlijke oorzaak?', 'In een goede condensor is de druk ongeveer 0,2 bar.', 'De condensor houdt geen onderdruk meer', [['De ketel levert te weinig druk', 'De keteldruk is gemeten en goed.'], ['De krukken staan 90° uit elkaar', 'Zo hoort het. Dan start de machine in elke stand.']], {hint: 'Een druk van 1 bar is de druk van de buitenlucht.'})]};
    }
  }]
};

export const lessen = [les({
  id: 'compound', title: 'Compound-stoommachine',
  summary: 'De stoom werkt twee keer: eerst in een kleine cilinder met hoge druk, daarna in een grote cilinder met lage druk.',
  overlays: ['Doorsnede', 'pV-diagram', 'Temperatuurwisseling'], resetOnInput: false, speed: p => .08 + p.rpm / 1800,
  inputs: [r('ketel', 'Keteldruk (absoluut)', 'bar', 10, 8, 15, 1), r('vulling', 'Vulling hogedrukcilinder', '%', 45, 30, 70, 5), r('ratio', 'Oppervlak grote : kleine zuiger', '', 3, 2, 4, .5), k('uitlaat', 'Stoom gaat naar', UIT), r('rpm', 'Toerental', 'omw/min', 150, 60, 300, 10)],
  model: compound,
  metrics: s => [m('Druk in de receiver', s.pr, 'bar', 1), m('Hogedrukcilinder, links', FASE[s.H.links.fase]), m('Arbeid hoge druk', s.arbeidH, 'J', 0), m('Arbeid lage druk', s.arbeidL, 'J', 0),
    m('Kracht op grote zuiger', (s.pr - s.pc) * s.ratio * .7854, 'kN', 1), m('Totaal vermogen', s.vermogen, 'kW', 1), m('Temperatuurverschil hoge druk', s.swingH, '°C', 0), m('Temperatuurverschil bij één cilinder', s.swingEen, '°C', 0)],
  draw: compoundView, stapIds: ['cs-weg', 'cs-schuif', 'cs-receiver', 'cs-groot', 'cs-warmte', 'cs-krukken'],
  steps: [
    ['De stoom werkt twee keer', 'Verse stoom komt links binnen. Hij duwt eerst de kleine zuiger in de <strong>hogedrukcilinder</strong>. Daarna gaat dezelfde stoom naar de grote zuiger in de <strong>lagedrukcilinder</strong>.', .06, 'Doorsnede'],
    ['Schuiven regelen de stoom', 'De <strong>zuigerschuif</strong> gaat heen en weer. Hij opent om de beurt de poort links en rechts. Zo duwt de stoom de zuiger heen én terug. Een <strong>excentriek</strong> op de as beweegt de schuif.', .3, 'Doorsnede'],
    ['De receiver', 'Tussen de cilinders zit een ruimte: de <strong>receiver</strong>. Daar wacht de stoom op de volgende slag. De druk wordt vanzelf zo hoog dat er evenveel stoom in gaat als eruit.', .55, 'Doorsnede'],
    ['Lage druk vraagt een grote zuiger', 'De stoom is uitgezet. De druk is lager en hij neemt meer ruimte in. Een groter oppervlak geeft toch genoeg kracht: F = p × A. In het diagram zie je de twee lussen naast elkaar liggen.', .7, 'pV-diagram'],
    ['Minder afkoelen', 'In één cilinder wisselt de wand steeds tussen heel heet en koel. Verse stoom <strong>condenseert</strong> dan tegen de koele wand en doet geen werk. Met twee cilinders is het verschil per cilinder kleiner. Dat scheelt stoom.', .8, 'Temperatuurwisseling'],
    ['Krukken een kwartslag uit elkaar', 'Beide krukken zitten op één as, 90° verdraaid. Staat de ene zuiger stil aan het eind van zijn slag, dan duwt de andere volop. De machine kan zo in elke stand starten als ook de receiver stoom krijgt.', 1, 'Doorsnede']
  ],
  oefenen,
  onderzoek: {vraag: 'Hoe verandert de druk in de receiver als je de vulling van de hogedrukcilinder groter maakt?', invoer: 'vulling', uitvoer: 'Druk in de receiver', punten: [30, 40, 50, 60, 70], constant: 'Houd de keteldruk, de verhouding van de zuigers en de condensor gelijk.', tijd: .3}
}, `
In welke cilinder komt de verse stoom het eerst?|De hogedrukcilinder|De lagedrukcilinder|In beide tegelijk|De stoom doet eerst werk bij hoge druk en daarna bij lage druk.
Welke zuiger is het grootst?|De zuiger van de lagedrukcilinder|De zuiger van de hogedrukcilinder|Ze zijn even groot|Bij lagere druk is meer oppervlak nodig voor een flinke kracht.
Wat is de receiver?|De ruimte waar de stoom tussen de twee cilinders wacht|De ketel|De bak met koelwater|De receiver vangt de stoom op tussen twee slagen.
Een zuiger heeft een oppervlak van 0,025 m². Het drukverschil is 200 000 Pa. Bereken de kracht in newton.|#5000|N|1|F = p × A = 200 000 × 0,025 = 5000 N.
Waarom verliest een compoundmachine minder stoom aan condensatie op de cilinderwand?|Het temperatuurverschil per cilinder is kleiner|De stoom is kouder dan de wand|Er zit geen wand om de cilinder|De wand koelt per slag minder af. Er slaat dan minder verse stoom neer.
Waarom staan de krukken 90° uit elkaar?|Dan levert er altijd minstens één zuiger koppel|Dan is er maar één excentriek nodig|Dan blijft de stoom warmer|In een dood punt geeft een zuiger geen koppel. De andere zuiger staat dan halverwege.
Stoom zet uit van 10 bar naar 2,5 bar in de eerste cilinder en van 2,5 naar 0,5 bar in de tweede. Hoeveel keer daalt de druk in totaal?|#20|keer|0.1|4 keer en daarna 5 keer: 4 × 5 = 20.
Waarom levert een condensor extra vermogen?|De tegendruk op de grote zuiger wordt lager|De keteldruk wordt hoger|De stoom wordt in de cilinder opnieuw verwarmd|Het drukverschil over de grote zuiger wordt groter.
`)];
