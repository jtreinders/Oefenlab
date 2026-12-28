// Volleybal: het spel en de spelregels. De werkvormen komen uit lo/sportapp.js, het speelbord uit Tactiek bij teamsporten.
import {startSportApp} from '../sportapp.js';
import {VELD, POS, landing, naRally, setKlaar, opstellingsfouten, kleurNaam} from './regels.js';
import {spelerOp} from '../../natuurkunde/tactieklab/opstellingen.js';
import {modules, kaarten, vragen, rondes, bronnen, TACTIEK} from './inhoud.js';
import {HULP} from './uitleghulp.js';
import {extraVoor, bordVoor, SPELER_MARGE} from './bord.js';

const L = VELD.lengte, W = VELD.breedte;
const hoofd = s => s[0].toUpperCase() + s.slice(1);
const A = Object.fromEntries(Object.entries(POS).map(([i, p]) => ['A' + i, p]));
const B = Object.fromEntries(Object.entries(POS).map(([i, [x, y]]) => ['B' + i, [1 - x, 1 - y]]));

const plekken = [
  ['Veld van blauw, achterin', {x: 2, y: 4.5}], ['Voorzone van blauw', {x: 7.5, y: 4.5}], ['Voorzone van oranje', {x: 10.5, y: 4.5}],
  ['Veld van oranje, achterin', {x: 16, y: 4.5}], ['Achter het veld van oranje (uit)', {x: 18.8, y: 4.5}], ['Naast het veld (uit)', {x: 13, y: -1}],
  ['Midden van het net, kant blauw', {x: 8, y: 4.5}]
];
function plekNaam(p) {
  if (p.x < 0 || p.x > L || p.y < 0 || p.y > W) return 'buiten het veld';
  const kant = p.x < 9 ? 'blauw' : 'oranje';
  const voor = p.x >= 6 && p.x <= 12;
  return `${voor ? 'de voorzone' : 'het achterveld'} van ${kant}`;
}

// Punten en rotatie: een kleine wedstrijd op het bord. Het bord wordt steeds opnieuw opgebouwd uit het aantal rotaties.
const stand = {A: 0, B: 0, serveert: 'B', sets: {A: 0, B: 0}, rot: {A: 0, B: 0}, laatste: ''};
function wedstrijdBord() {
  const pos = {};
  for (const t of ['A', 'B']) for (let p = 1; p <= 6; p++) {
    const [fx, fy] = POS[p], id = t + spelerOp(p, stand.rot[t]);
    pos[id] = t === 'A' ? [fx, fy] : [1 - fx, 1 - fy];
    if (p === 1 && t === stand.serveert) pos[id] = t === 'A' ? [-.015, fy] : [1.015, 1 - fy];
  }
  pos.bal = stand.serveert === 'A' ? [-.008, POS[1][1] - .05] : [1.008, 1 - POS[1][1] + .05];
  return bordVoor({stand: pos});
}
const punt = winnaar => () => {
  const {draait} = naRally(winnaar, stand.serveert);
  stand[winnaar]++;
  if (draait) stand.rot[winnaar] = (stand.rot[winnaar] + 1) % 6;
  stand.laatste = draait ? `${hoofd(kleurNaam(winnaar))} wint de opslag terug en draait door.` : `${hoofd(kleurNaam(winnaar))} houdt de opslag. Dezelfde speler slaat weer op.`;
  stand.serveert = winnaar;
  const klaar = setKlaar(stand.A, stand.B);
  if (klaar) { stand.sets[klaar]++; stand.laatste += ` Set voor ${kleurNaam(klaar)} (${stand.A}–${stand.B})! De volgende set begint.`; stand.A = 0; stand.B = 0; }
  return wedstrijdBord();
};
const nieuweSet = () => { Object.assign(stand, {A: 0, B: 0, serveert: 'B', sets: {A: 0, B: 0}, rot: {A: 0, B: 0}, laatste: ''}); return wedstrijdBord(); };

const tools = {
  bal: {naam: 'Waar valt de bal?', start: {...A, ...B, bal: [.8, .3]},
    uitleg: 'Sleep de bal naar de plek waar hij op de grond valt. Kies wie hem het laatst raakte.',
    keuzes: [{id: 'laatst', label: 'Laatst geraakt door', opties: [['A', 'blauw'], ['B', 'oranje']]}],
    uitkomst(actors, k) { const r = landing(actors.bal, k.laatst); return {kop: `Punt voor ${kleurNaam(r.punt)}`, tekst: r.tekst}; }},
  punten: {naam: 'Punten en rotatie', beginBord: nieuweSet,
    uitleg: 'Speel een set na. Kies steeds wie de rally wint. Kijk wie er opslaat en wanneer een team doordraait.',
    knoppen: [{id: 'puntA', naam: 'Rally voor blauw', doe: punt('A')}, {id: 'puntB', naam: 'Rally voor oranje', doe: punt('B')},
      {id: 'nieuw', naam: 'Opnieuw beginnen', doe: nieuweSet}],
    uitkomst(actors) {
      const id = stand.serveert + spelerOp(1, stand.rot[stand.serveert]);
      return {kop: `Stand ${stand.A}–${stand.B} · sets ${stand.sets.A}–${stand.sets.B}`, extra: {nadruk: [id]},
        tekst: `${stand.laatste ? stand.laatste + ' ' : ''}${hoofd(kleurNaam(stand.serveert))} ${id.slice(1)} slaat op.`};
    }},
  opstelling: {naam: 'Opstellingsfout', start: {...A, ...B, B1: [1.015, .19], bal: [1.02, .22]},
    uitleg: 'Oranje slaat op, blauw ontvangt. Sleep spelers van blauw. Het bord zegt of blauw goed staat op het moment van de opslag.',
    uitkomst(actors) {
      const f = opstellingsfouten(actors, 'A', 0);
      return {kop: f.length ? `${f.length} opstellingsfout${f.length > 1 ? 'en' : ''}` : 'Blauw staat goed', extra: {spelerMarks: Object.fromEntries(f.flatMap(x => x.spelers).map(id => [id, 'fout']))},
        tekst: 'Blauw 1 hoort op positie 1, blauw 2 op positie 2, enzovoort.', lijst: f.map(x => `<li class="fout">${x.tekst}</li>`).join('')};
    }}
};

function tekenGebied() {}

const docent = `
  <p><strong>Doel.</strong> Leerlingen leren volleybal vanaf het begin: het veld en de posities, punten tellen, opslag en rotatie, de opstellingsfout, de bal spelen (drie keer, dubbel raken, vangen), regels aan het net (net, middenlijn, antenne, blok, achterspelers) en eenvoudig samenspelen. Tactiek (5-1, 6-2, 4-2, vaste plekken, verdedigingszones) staat als verdieping in <a href="${TACTIEK}">Tactiek bij teamsporten</a>.</p>
  <p><strong>Opbouw.</strong> Vijf onderdelen met een Uitleg in stappen en een leerpad van twee rondes (${Object.values(vragen).flat().length} vragen). In Vrij proberen: waar valt de bal (wie krijgt het punt), een set naspelen met punten en rotatie, en de opstellingsfout van het ontvangende team.</p>
  <p><strong>Leerdoelen.</strong> Vmbo LO1/K/4 Spel (terugslagspelen, regelende taken). Conceptkerndoel 43A beweegthema terugslagspelen (SLO 2025, nog niet vastgesteld).</p>
  <p><strong>Spelregels.</strong> Volgens de Nevobo-spelregels (FIVB 2025-2028). Nieuw sinds 2025: het serverende team mag bij de opslag op elke plek in het eigen veld staan (regel 7.4). Alleen het ontvangende team kan nog een opstellingsfout maken. De serveervolgorde blijft wel gelden. De app laat de opstellingsfout daarom steeds zien bij het ontvangende team. Op school speel je vaak met eenvoudigere regels; de app noemt de officiële regel. Uitleg en vragen zijn op 27 december 2026 door een AI-assistent naast de officiële spelregels gelegd.</p>
  <p><strong>Modelgrenzen.</strong> Het bord kijkt naar het midden van de speler, niet naar de voeten. Hoogte (boven de netrand, het blok) kan het bord niet tonen; dat komt aan bod in de vragen. In <em>Punten en rotatie</em> gaan de spelers na elke rally terug naar hun positie.</p>
  <p><strong>Beeld.</strong> Op een smal scherm zoomt het bord in; de knop <em>Heel veld</em> zet dat uit. <em>Groot beeld</em> laat het bord schermvullend zien.</p>
  <p><strong>Voortgang.</strong> Alleen in deze browser (localStorage), niets gaat naar een server.</p>
  <p><strong>Bronnen.</strong> Alle teksten zijn eigen formulering.</p>
  <ul>${bronnen.map(([t, u]) => `<li><a href="${u}">${t}</a></li>`).join('')}</ul>`;

startSportApp({
  sportId: 'volleybal', naam: 'Volleybal', store: 'lovolleybal_', hulp: HULP, modules, kaarten, vragen, rondes, extraVoor, plekken, plekNaam, tekenGebied, tools, docent,
  stap: .5, balMarge: 2, spelerMarge: SPELER_MARGE, rustbord: {stand: {...A, ...B}},
  legenda: 'Blauw staat links, oranje rechts. Het net staat in het midden.',
  pijlLegenda: 'Stippelpijl = de bal, doorgetrokken pijl = looproute, groene pijl = doordraaien.',
  oplosNoot: bord => bord.fouten ? 'Een rode ring = opstellingsfout.' : '',
  vrijTitel: 'Scheidsrechter op het bord',
  verdieping: {href: TACTIEK, tekst: 'Ken je de regels? Dan kun je verder met spelsystemen, vaste plekken en verdedigingszones.'}
});
