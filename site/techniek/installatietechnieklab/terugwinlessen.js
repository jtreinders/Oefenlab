import {les, metric as m, range as r} from '../productietechniek/les.js';
import {keuzeStap} from '../oefenen/motor.js';
import {plan} from './warmteplan.js';
import {terugwinView} from './terugwinbeeld.js';

export function terugwinnen(p) {
  const {q, verlies} = plan(p.ntu, p.minimaal), opp = 80 * p.ntu / (1 + p.ntu);
  return {q, verlies, rest: 60 - q, warmUit: 100 - q, koudUit: 20 + q, verschil: 80 - q, eff: q / .8,
    grens: q >= 60 - 1e-9 ? 'Beide doelen zijn gehaald' : opp <= 80 - p.minimaal ? 'De wisselaar is te klein' : 'Het verschil mag niet kleiner'};
}
const teken = (module, p) => module.draw(p, module.model(p, .5), .5, {overlay: module.overlays[0], flow: true, labels: false});

const oefenen = {
  tijd: .5,
  waarom: {
    'ntu:Teruggewonnen warmte': 'Er is meer oppervlak waar warmte doorheen kan.',
    'minimaal:Teruggewonnen warmte': 'De stromen moeten verder uit elkaar blijven. Er kan minder warmte over.',
    'ntu:Bijverwarmen': 'Wat je terugwint, hoef je niet meer bij te verwarmen.'
  },
  hints: {ntu: 'Een grotere wisselaar heeft meer oppervlak. Wat betekent dat voor de warmte die door de wand gaat?', minimaal: 'De stromen mogen niet te dicht bij elkaar komen in temperatuur. Wanneer moet de overdracht dan stoppen?'},
  voorbeelden: {kijk: 'Waar gaat de warmte doorheen?', voorspel: 'De wisselaar wordt groter. Hoeveel moet je nog bijverwarmen?', stel: 'Kies de wisselaar die bij een vermogen hoort.', reken: 'Hoeveel warmte win je terug?'},
  reken: [
    {id: 'tw-warmte', niveau: 0, doel: 'Teruggewonnen warmte', eenheid: 'kW', digits: 1, gegeven: ['Warme stroom eruit'], dek: ['Bijverwarmen', 'Deel van het maximum', 'Koude stroom eruit', 'Temperatuurverschil'],
      vraag: () => 'De warme stroom komt binnen op 100 °C. Elke graad afkoelen levert 1 kW. Bereken de warmte die hij afgeeft.',
      formule: {juist: 'Q = 1 × (T(in) − T(uit))', fout: [['Q = 1 × (T(in) + T(uit))', 'Alleen het verschil in temperatuur telt.'], ['Q = T(in) : T(uit)', 'Je zoekt hoeveel graden hij afkoelt. Dat is een verschil.']]},
      invullen: g => `1 × (100 − ${g['Warme stroom eruit'].toLocaleString('nl-NL')})`, bereken: g => 100 - g['Warme stroom eruit']},
    {id: 'tw-bij', niveau: 0, doel: 'Bijverwarmen', eenheid: 'kW', digits: 1, gegeven: ['Teruggewonnen warmte'], dek: ['Nakoelen'], absTol: .1, geldig: (_g, _p, a) => a > 1,
      vraag: () => 'De koude stroom moet van 20 naar 80 °C. Daar is in totaal 60 kW voor nodig. Bereken wat de bijverwarmer nog moet leveren.',
      formule: {juist: 'bijverwarmen = 60 − teruggewonnen', fout: [['bijverwarmen = 60 + teruggewonnen', 'De teruggewonnen warmte heb je al. Die hoef je niet nog eens te maken.'], ['bijverwarmen = teruggewonnen', 'De bijverwarmer levert alleen wat er nog ontbreekt.']]},
      bereken: g => 60 - g['Teruggewonnen warmte']},
    {id: 'tw-deel', niveau: 1, doel: 'Deel van het maximum', eenheid: '%', digits: 1, gegeven: ['Teruggewonnen warmte'],
      vraag: () => 'Een oneindig grote wisselaar kan hier hoogstens 80 kW overdragen. Bereken welk deel deze wisselaar haalt. Dit heet de effectiviteit.',
      formule: {juist: 'effectiviteit = Q : 80 × 100%', fout: [['effectiviteit = 80 : Q × 100%', 'Je deelt het werkelijke door het maximum, niet andersom.'], ['effectiviteit = Q : 60 × 100%', '60 kW is wat je nodig hebt. Het maximum van de wisselaar is 80 kW.']]},
      bereken: g => g['Teruggewonnen warmte'] / 80 * 100},
    {id: 'tw-exergie', niveau: 2, doel: 'Exergieverlies', eenheid: 'kW', digits: 1, gegeven: ['Warme stroom eruit', 'Koude stroom eruit'], absTol: .15, geldig: (_g, _p, a) => a > 1,
      vraag: () => 'De omgeving is 293,15 K. Elke stroom vervoert 1 kW per kelvin. Bereken het exergieverlies in de wisselaar. Reken met kelvin: 100 °C = 373,15 K en 20 °C = 293,15 K.',
      formule: {juist: 'verlies = T(omg) × [ln(T(warm uit) : T(warm in)) + ln(T(koud uit) : T(koud in))]', fout: [['verlies = Q(warm) − Q(koud)', 'De twee stromen wisselen evenveel energie uit. Dit verschil is altijd nul.'], ['verlies = T(omg) × (T(warm uit) − T(koud uit))', 'Voor de entropie heb je de verhouding van temperaturen nodig, in een logaritme.']]},
      bereken: g => 293.15 * (Math.log((g['Warme stroom eruit'] + 273.15) / 373.15) + Math.log((g['Koude stroom eruit'] + 273.15) / 293.15))}
  ],
  vragen: [
    {id: 'tw-grens', stap: 'voorspel', soort: 'eigen', niveau: 1,
      maak: (_r, {module, standaard}) => {
        const van = {...standaard, ntu: 2, minimaal: 40}, p = {...van, ntu: 6};
        return {tag: 'voorspel en test', vraag: 'Het temperatuurverschil mag niet kleiner worden dan 40 °C. De wisselaar draagt nu 40 kW over. Je bouwt een drie keer zo grote wisselaar.', groot: 'Win je nu meer warmte terug?', svg: teken(module, van), params: van, t: .5, na: {svg: teken(module, p), tekst: 'De teruggewonnen warmte blijft 40 kW.'},
          stappen: [
            keuzeStap('Voorspel', 'Bekijk het verschil tussen de twee stromen.', 'Nee, het verschil is al zo klein als het mag', [['Ja, drie keer zoveel', 'De wisselaar is hier niet de grens. Bovendien zou je dan boven het maximum uitkomen.'], ['Ja, een klein beetje', 'Dan komt het verschil onder 40 °C. Dat mag hier niet.']], {hint: '100 − 60 = 40. Hoeveel ruimte is er nog?'}),
            keuzeStap('Wat helpt wel?', 'Je wilt meer dan 40 kW terugwinnen.', 'Een kleiner verschil toestaan', [['De warme stroom eerder afkoelen', 'Dan heeft hij juist minder warmte om af te geven.'], ['De stromen dezelfde kant op laten gaan', 'Bij gelijke richting komen de temperaturen nog eerder bij elkaar.']], {hint: 'Welke van de twee schuiven is nu de grens?'})]};
      }},
    {id: 'tw-nul', stap: 'voorspel', soort: 'eigen', niveau: 0,
      maak: (_r, {module, standaard}) => {
        const van = {...standaard, ntu: 2, minimaal: 10}, p = {...van, ntu: 0};
        return {tag: 'storing voorspellen', vraag: 'De wisselaar is zo vervuild dat er geen warmte meer door de wand gaat. De stromen lopen gewoon door.', groot: 'Hoeveel moet de bijverwarmer nu leveren?', svg: teken(module, van), params: p, t: .5, na: {svg: teken(module, p), tekst: 'Er gaat 0 kW door de wand. De bijverwarmer levert 60 kW.'},
          stappen: [keuzeStap('Voorspel', 'De koude stroom moet van 20 naar 80 °C. Elke graad kost 1 kW.', 'De volle 60 kW', [['Niets', 'De koude stroom moet nog steeds 80 °C worden. Die warmte moet ergens vandaan komen.'], ['80 kW', '80 °C is de eindtemperatuur. Hij begint niet bij nul maar bij 20 °C.']], {hint: 'Hoeveel graden moet de koude stroom omhoog?'})]};
      }}
  ]
};

export const lessen = [les({
  id: 'terugwinnen', title: 'Warmte terugwinnen',
  summary: 'Een warme stroom moet afkoelen en een koude stroom moet opwarmen. Een warmtewisselaar laat de ene stroom de andere verwarmen.',
  overlays: ['Wisselaar', 'Temperatuurlijnen'], resetOnInput: false, speed: () => .2,
  inputs: [r('ntu', 'Grootte van de wisselaar (NTU)', '', 2, 0, 6, .25), r('minimaal', 'Kleinste toegestane verschil', '°C', 30, 5, 60, 5)],
  model: terugwinnen,
  metrics: s => [m('Teruggewonnen warmte', s.q, 'kW', 1), m('Bijverwarmen', s.rest, 'kW', 1), m('Nakoelen', s.rest, 'kW', 1), m('Warme stroom eruit', s.warmUit, '°C', 1), m('Koude stroom eruit', s.koudUit, '°C', 1), m('Temperatuurverschil', s.verschil, '°C', 1), m('Grens', s.grens), m('Deel van het maximum', s.eff, '%', 1), m('Exergieverlies', s.verlies, 'kW', 1)],
  draw: terugwinView, stapIds: ['tw-twee', 'tw-wand', 'tw-tegen', 'tw-pinch', 'tw-groter', 'tw-exergie'],
  steps: [
    ['Warmte die je al hebt', 'Een fabriek moet een stroom van 100 naar 40 °C koelen. Een andere stroom moet van 20 naar 80 °C. Zonder wisselaar koel je 60 kW weg en maak je ergens anders 60 kW nieuwe warmte.', .5, 'Wisselaar', {ntu: 0, minimaal: 10}],
    ['Door de wand', 'De twee stromen raken elkaar niet. Alleen <strong>warmte</strong> gaat door de wand. De paarse pijlen laten dat zien. Wat de warme stroom afgeeft, neemt de koude stroom op.', .5, 'Wisselaar', {ntu: 1, minimaal: 10}],
    ['Tegen elkaar in', 'De warme stroom gaat naar rechts, de koude naar links. Dit heet <strong>tegenstroom</strong>. Zo is er overal in de wisselaar een temperatuurverschil. De koude stroom kan zelfs warmer worden dan de warme stroom aan het eind is.', .5, 'Temperatuurlijnen', {ntu: 2, minimaal: 10}],
    ['De pinch', 'Hoe meer warmte je overdraagt, hoe dichter de lijnen bij elkaar komen. Het kleinste verschil heet de <strong>pinch</strong>. Een ontwerper kiest een ondergrens. Bij een heel klein verschil is een enorme wisselaar nodig. Hier is het verschil overal even groot.', .5, 'Temperatuurlijnen', {ntu: 2, minimaal: 40}],
    ['Groter helpt steeds minder', 'De grootte geven we aan met <strong>NTU</strong>. Een wisselaar van NTU 1 draagt de helft van het maximum over: 40 kW. Bij NTU 2 is dat 53 kW. De tweede stap levert dus veel minder op.', .5, 'Wisselaar', {ntu: 2, minimaal: 10}],
    ['Energie blijft, kwaliteit daalt', 'Er gaat geen energie verloren. Toch kun je met water van 60 °C minder dan met water van 100 °C. Het deel van de energie waar je arbeid mee kunt doen, heet <strong>exergie</strong>. Bij een groot temperatuurverschil verlies je daar meer van.', .5, 'Wisselaar', {ntu: 1, minimaal: 10}]
  ],
  oefenen,
  onderzoek: {vraag: 'Hoeveel warmte win je terug als de wisselaar groter wordt?', invoer: 'ntu', uitvoer: 'Teruggewonnen warmte', punten: [0, .5, 1, 2, 3], constant: 'Laat het kleinste toegestane verschil op 10 °C staan.', vast: {minimaal: 10}, tijd: .5}
}, `
Wat gaat er door de wand van de wisselaar?|Alleen warmte|Warm water|Warmte en water|De wand houdt de twee stromen gescheiden.
Aan welke kant komt de koude stroom binnen?|Rechts, waar de warme stroom naar buiten gaat|Links, waar de warme stroom binnenkomt|In het midden|Bij tegenstroom gaan de stromen tegen elkaar in.
Er gaat 40 kW door de wand. Hoeveel neemt de koude stroom op?|40 kW|20 kW|80 kW|Wat de warme stroom afgeeft, neemt de koude stroom op.
De koude stroom moet 60 kW hebben. De wisselaar levert 45 kW. Hoeveel moet je bijverwarmen?|#15|kW|0.2|60 − 45 = 15 kW.
Waarom lopen de twee temperatuurlijnen hier evenwijdig?|Beide stromen veranderen per kW evenveel graden|De wand is overal even dik|De stromen zijn even warm|Elke stroom vervoert 1 kW per graad.
Waarom helpt een grotere wisselaar niet als het verschil al op de ondergrens zit?|Meer warmte overdragen maakt het verschil te klein|Een grotere wisselaar lekt|De stromen gaan dan langzamer|Elke extra kW brengt de temperaturen dichter bij elkaar.
Een wisselaar van NTU 3 haalt NTU : (1 + NTU) van het maximum van 80 kW. Hoeveel kW is dat?|#60|kW|0.5|3 : 4 = 0,75 en 0,75 × 80 = 60 kW.
Er is exergieverlies. Is er dan energie verdwenen?|Nee, maar je kunt met de energie minder arbeid doen|Ja, die energie is weg|Ja, die is in de wand blijven zitten|De hoeveelheid energie blijft gelijk. De temperatuur waarbij je haar hebt, is lager.
`)];
