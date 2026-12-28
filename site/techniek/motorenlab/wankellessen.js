import {les, metric as m, range as r, choice as k} from '../productietechniek/les.js';
import {keuzeStap} from '../oefenen/motor.js';
import {wankel} from './wankelmodel.js';
import {wankelView} from './wankelbeeld.js';

const VEREN = ['Goed', 'Versleten'];
const oefenen = {
  reken: [
    {id: 'wa-rotor', niveau: 0, doel: 'Toerental rotor', eenheid: 'omw/min', digits: 0, gegeven: ['rpm'],
      vraag: () => 'Bereken het toerental van de rotor.',
      formule: {juist: 'n(rotor) = n(as) : 3', fout: [['n(rotor) = 3 × n(as)', 'De as draait sneller dan de rotor, niet langzamer.'], ['n(rotor) = n(as) : 2', 'Delen door 2 hoort bij de nokkenas van een viertaktmotor.']]},
      bereken: g => g.rpm / 3, fouten: [[g => g.rpm * 3, 'De rotor draait langzamer dan de as. Je moet delen.']]},
    {id: 'wa-vermogen', niveau: 1, doel: 'Vermogen van het gas', eenheid: 'kW', digits: 1, gegeven: ['Gemiddeld koppel', 'rpm'], geldig: g => g['Gemiddeld koppel'] > 5,
      vraag: () => 'Bereken het vermogen dat het gas aan de as levert. Wrijving telt niet mee.',
      formule: {juist: 'P = M × 2π × n : 60 000', fout: [['P = M × n : 60 000', 'Je mist 2π. Eén omwenteling is 2π radialen.'], ['P = M : (2π × n)', 'Meer toeren bij hetzelfde koppel geeft meer vermogen.']]},
      bereken: g => g['Gemiddeld koppel'] * 2 * Math.PI * g.rpm / 60000}
  ],
  vragen: [{
    id: 'wa-storing', stap: 'voorspel', soort: 'eigen', niveau: 1,
    maak: (_r, {module, standaard}) => {
      const p = {...standaard, veren: 'Versleten'}, teken = q => module.draw(q, module.model(q, 1.7), 1.7, {overlay: 'Doorsnede', flow: true, labels: false});
      return {tag: 'storing zoeken', vraag: 'Een wankelmotor start slecht en trekt zwak. De bougies vonken goed. De compressiemeting is in alle drie de kamers te laag.',
        groot: 'Waar zoek je de oorzaak?', svg: teken({...p, veren: 'Goed'}), params: p, t: 1.7, na: {svg: teken(p), tekst: 'Versleten topveren laten gas door naar de kamer ernaast.'},
        stappen: [
          keuzeStap('Wat zegt de meting?', 'De druk is al laag vóór de vonk.', 'Er lekt gas weg uit de kamers', [['De ontsteking is te laat', 'De ontsteking werkt pas na het samenpersen. De druk is daarvóór al te laag.'], ['De as draait te langzaam', 'Een lekke kamer is hier waarschijnlijker: ook tijdens het rijden is de motor zwak.']], {hint: 'Lage compressie betekent dat er lucht ontsnapt.'}),
          keuzeStap('Welk onderdeel?', 'Alle drie de kamers hebben het. Zoek dus iets dat bij elke kamer hoort.', 'De topveren op de punten van de rotor', [['Eén van de twee bougies', 'De bougies vonken goed.'], ['Het vaste tandwiel', 'Dat stuurt de stand van de rotor. Het dicht niets af.']], {hint: 'Wat schuift er langs de huiswand en scheidt twee kamers van elkaar?'})]};
    }
  }]
};

export const lessen = [les({
  id: 'wankel', title: 'Wankelmotor',
  summary: 'Een driehoekige rotor maakt drie draaiende kamers. Elke kamer doorloopt inlaat, compressie, arbeid en uitlaat.',
  overlays: ['Doorsnede', 'Druk in de kamer', 'Koppel op de as'], resetOnInput: false, speed: p => .12 + p.rpm / 40000,
  inputs: [r('rpm', 'Toerental van de as', 'omw/min', 3000, 1000, 8000, 250), r('gas', 'Gaspedaal', '%', 80, 10, 100, 5), k('kamer', 'Volg kamer', ['A', 'B', 'C']), k('veren', 'Topveren', VEREN)],
  model: wankel,
  metrics: s => [m('Fase van deze kamer', s.volg.fase), m('Volume van de kamer', s.volg.V, 'cm³', 0), m('Druk in de kamer', s.volg.p, 'bar', 1),
    m('Toerental rotor', s.rotor, 'omw/min', 0), m('Gemiddeld koppel', s.gemiddeld, 'Nm', 1), m('Vermogen van het gas', s.vermogen, 'kW', 1)],
  draw: wankelView, stapIds: ['wa-kamers', 'wa-inlaat', 'wa-compressie', 'wa-arbeid', 'wa-as', 'wa-veren'],
  steps: [
    ['Drie kamers', 'De <strong>rotor</strong> heeft drie punten. Alle punten raken steeds de wand van het huis. Zo ontstaan drie kamers: A, B en C. Ze draaien samen rond en worden steeds groter en kleiner.', .1, 'Doorsnede', {veren: VEREN[0], kamer: 'A'}],
    ['Inlaat', 'Volg kamer A. Hij gaat langs de <strong>inlaatpoort</strong> en wordt groter. Daardoor stroomt er lucht met brandstof naar binnen. Er zijn geen kleppen. De rotor maakt de poort zelf open en dicht.', .65, 'Doorsnede', {veren: VEREN[0], kamer: 'A'}],
    ['Compressie en ontsteking', 'De kamer schuift naar de smalle kant van het huis. Het mengsel wordt samengeperst. Daar zitten twee <strong>bougies</strong>, want de kamer is lang en smal. Zo brandt het mengsel sneller op.', 1.7, 'Doorsnede', {veren: VEREN[0], kamer: 'A'}],
    ['Arbeid en uitlaat', 'Het hete gas zet uit en duwt tegen de flank van de rotor. Aan het eind komt de <strong>uitlaatpoort</strong> vrij. Het gas stroomt weg.', 2.0, 'Doorsnede', {veren: VEREN[0], kamer: 'A'}],
    ['Van rotor naar as', 'De rotor draait om een schijf die niet in het midden zit: de <strong>excenter</strong>. Het gas duwt de excenter rond. Het ringtandwiel in de rotor rolt over een vast tandwiel met 51 en 34 tanden. Daardoor draait de as drie keer als de rotor één keer rondgaat.', 2.35, 'Koppel op de as', {veren: VEREN[0], kamer: 'A'}],
    ['Topveren', 'Op elke punt zit een <strong>topveer</strong>. Die sluit de kamers van elkaar af. Hij schuift snel over de wand en krijgt een beetje olie. Slijt hij, dan lekt er gas naar de kamer ernaast. Druk en koppel dalen.', 1.85, 'Doorsnede', {veren: VEREN[1], kamer: 'A'}]
  ],
  oefenen,
  onderzoek: {vraag: 'Hoe hangt het gemiddelde koppel af van de stand van het gaspedaal?', invoer: 'gas', uitvoer: 'Gemiddeld koppel', punten: [20, 40, 60, 80, 100], constant: 'Houd het toerental gelijk en gebruik goede topveren.', tijd: .3}
}, `
Hoeveel kamers heeft een wankelmotor per rotor?|Drie|Eén|Vier|Tussen elke twee punten van de rotor zit een kamer.
Wat maakt de inlaat- en uitlaatpoort open en dicht?|De rotor|Kleppen met een nokkenas|Een schuif met een excentriek|De punten van de rotor schuiven langs de poorten in de wand.
Wat scheidt twee kamers van elkaar?|De topveer|De bougie|Het vaste tandwiel|De topveer drukt tegen de wand van het huis.
De as draait 6000 omw/min. Hoe snel draait de rotor?|#2000|omw/min|1|De rotor draait drie keer zo langzaam als de as: 6000 : 3 = 2000.
Hoeveel arbeidsslagen krijgt de as per omwenteling bij één rotor?|Eén|Een halve|Drie|De rotor geeft per rondje drie arbeidsslagen. In die tijd draait de as drie keer rond.
Waarom zitten er vaak twee bougies per rotor?|De kamer is lang en smal, zo brandt het mengsel sneller op|Eén bougie is voor de inlaat|De tweede is alleen reserve|De vlam hoeft bij twee vonken een minder lange weg af te leggen.
Een viertaktmotor met één cilinder geeft één arbeidsslag per twee omwentelingen. Wat doet een wankelmotor met één rotor in twee omwentelingen van de as?|Twee arbeidsslagen|Eén arbeidsslag|Zes arbeidsslagen|Er komt bij elke omwenteling van de as één kamer langs de bougies.
Waarom verbruikt een wankelmotor vaak meer brandstof dan een zuigermotor met hetzelfde vermogen?|De lange, smalle kamer heeft veel koele wand en de afdichting lekt sneller|De as draait drie keer zo snel als de rotor|Er zijn geen kleppen die energie kosten|Er gaat veel warmte naar de wand en niet al het mengsel brandt op. Geen kleppen is juist een voordeel.
`)];
