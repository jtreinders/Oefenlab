// Basketbal: het spel en de spelregels. De werkvormen komen uit lo/sportapp.js, het speelbord uit Tactiek bij teamsporten.
import {startSportApp} from '../sportapp.js';
import {VELD, schotWaarde, balUit, inBucket, opVoorhelft, foutGevolg, vrijeLijnen, kleurNaam} from './regels.js';
import {modules, kaarten, vragen, rondes, bronnen, TACTIEK} from './inhoud.js';
import {HULP} from './uitleghulp.js';
import {extraVoor, SPELER_MARGE} from './bord.js';

const L = VELD.lengte, W = VELD.breedte;
const afstand = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const hoofd = s => s[0].toUpperCase() + s.slice(1);
const naam = id => `${kleurNaam(id[0])} ${id.slice(1)}`;

const plekken = [
  ['Bucket rechts (waar blauw aanvalt)', {x: 26, y: 7.5}], ['Bucket links', {x: 2, y: 7.5}], ['Middencirkel', {x: 14, y: 7.5}],
  ['Vlak voor de driepuntslijn rechts', {x: 20.5, y: 7.5}], ['Ver achter de driepuntslijn rechts', {x: 17, y: 7.5}], ['Hoek rechtsboven, achter de lijn', {x: 27, y: .4}],
  ['Eigen helft van blauw', {x: 7, y: 7.5}]
];
function plekNaam(p) {
  if (p.x <= 0 || p.x >= L || p.y <= 0 || p.y >= W) return 'de lijn of buiten het veld';
  if (inBucket(p, 'A')) return 'de bucket rechts';
  if (inBucket(p, 'B')) return 'de bucket links';
  if (afstand(p, {x: 14, y: 7.5}) <= 1.8) return 'de middencirkel';
  if (!opVoorhelft(p, 'A')) return 'de eigen helft van blauw';
  return schotWaarde(p, 'A') === 3 ? 'achter de driepuntslijn' : 'binnen de driepuntslijn';
}
const passer = actors => Object.keys(actors).filter(id => id[0] === 'A').sort((a, b) => afstand(actors[a], actors.bal) - afstand(actors[b], actors.bal))[0];

const tools = {
  schot: {naam: 'Schot: 2 of 3?', start: {A1: [.66, .5], B1: [.7, .5], bal: [.67, .53]},
    uitleg: 'Sleep de bal naar de plek waar blauw schiet. Het bord zegt hoeveel punten een raak schot waard is.',
    uitkomst(actors) {
      const p = actors.bal;
      if (!opVoorhelft(p, 'A')) return {kop: 'Eigen helft', tekst: 'Blauw valt aan op de basket rechts. Schiet je van hier, dan is het een driepunter, maar wel van heel ver.'};
      const v = schotWaarde(p, 'A');
      return {kop: `${v} punten`, tekst: v === 3 ? 'Achter de driepuntslijn: een raak schot telt 3 punten.' : 'Binnen of óp de driepuntslijn: een raak schot telt 2 punten.'};
    }},
  uit: {naam: 'Bal uit', start: {A2: [.7, .1], B2: [.72, .2], bal: [.71, .05]},
    uitleg: 'Sleep de bal naar een lijn of eroverheen. Kies wie de bal het laatst raakte. Let op: bij basketbal is de lijn al uit.',
    keuzes: [{id: 'laatst', label: 'Laatst geraakt door', opties: [['A', 'blauw'], ['B', 'oranje']]}],
    uitkomst(actors, k) { const r = balUit(actors.bal, k.laatst); return {kop: r.uit ? `Inbrengen voor ${kleurNaam(r.voor)}` : 'Bal in het spel', tekst: r.tekst}; }},
  fout: {naam: 'Fout: wat volgt?', start: {A5: [.86, .45], B5: [.89, .47], bal: [.87, .42]},
    uitleg: 'Oranje 5 maakt een fout op blauw 5. Sleep de bal naar de plek van de actie en kies wat er gebeurde.',
    keuzes: [{id: 'schot', label: 'Was blauw 5 aan het schieten?', opties: [['nee', 'nee'], ['ja', 'ja']]},
      {id: 'raak', label: 'Ging het schot erin?', opties: [['nee', 'nee'], ['ja', 'ja']]},
      {id: 'teamfouten', label: 'Teamfouten van oranje in deze periode (zonder deze fout)', opties: [['0', '0'], ['1', '1'], ['2', '2'], ['3', '3'], ['4', '4 of meer']]}],
    uitkomst(actors, k) {
      const schot = k.schot === 'ja' ? String(schotWaarde(actors.bal, 'A')) : 'geen';
      const r = foutGevolg({schot, raak: k.raak === 'ja', teamfouten: +k.teamfouten});
      return {kop: hoofd(r.soort) + ' voor blauw', tekst: r.tekst + (schot !== 'geen' ? ` Het schot was ${schot} punten waard.` : ''), extra: {nadruk: ['B5']}};
    }},
  passlijnen: {naam: 'Passlijnen', start: {A1: [.66, .5], A2: [.78, .12], A3: [.78, .88], A4: [.92, .08], A5: [.88, .68], B1: [.7, .5], B2: [.81, .2], B3: [.81, .8], B4: [.92, .2], B5: [.9, .6], bal: [.67, .53]},
    uitleg: 'Sleep spelers. Groen: vrij aanspeelbaar. Rood: een tegenstander staat binnen 1 meter van de passlijn.',
    uitkomst(actors) {
      const p = passer(actors), r = vrijeLijnen(actors, p, 1);
      return {extra: {spelerMarks: Object.fromEntries(r.map(x => [x.id, x.vrij ? 'goed' : 'fout'])), passen: r.map(x => ({van: p, naar: x.id, vrij: x.vrij}))},
        kop: `${r.filter(x => x.vrij).length} van ${r.length} medespelers vrij`, tekst: `${hoofd(naam(p))} heeft de bal.`,
        lijst: r.map(x => `<li class="${x.vrij ? '' : 'fout'}">${hoofd(naam(x.id))}: ${x.vrij ? 'vrij' : 'niet vrij'}</li>`).join('')};
    }}
};

const docent = `
  <p><strong>Doel.</strong> Leerlingen leren basketbal vanaf het begin: het veld, punten (1, 2 en 3), begin en speeltijd, dribbelen, lopen, de pivot, dubbel dribbelen, uit (de lijn is uit), de tijdregels (3, 5, 8, 24 en 14 seconden), terugspelen, persoonlijke fouten, teamfouten, vrije worpen en eenvoudig samenspelen. Tactiek (5-out, backdoor, 2-3 zone, helpverdediging) staat als verdieping in <a href="${TACTIEK}">Tactiek bij teamsporten</a>.</p>
  <p><strong>Opbouw.</strong> Vijf onderdelen met een Uitleg in stappen en een leerpad van twee rondes (${Object.values(vragen).flat().length} vragen). In Vrij proberen: is een schot 2 of 3 punten, bal uit, wat volgt na een fout (inbrengen, vrije worpen, doelpunt + 1), en passlijnen.</p>
  <p><strong>Leerdoelen.</strong> Vmbo LO1/K/4 Spel (doelspelen, regelende taken). Conceptkerndoel 43A beweegthema doelspelen (SLO 2025, nog niet vastgesteld).</p>
  <p><strong>Spelregels.</strong> Volgens de FIBA Official Basketball Rules 2026 (geldig vanaf 1 oktober 2026), die de NBB volgt. Nieuw in 2026: de onsportieve fout is vervangen door de verstorende fout en de flagrante fout. Voor de basisregels in deze app is verder niets veranderd. De NBB wijkt bij de jeugd (U10, U12) op punten af; de app noemt de officiële regel. Uitleg en vragen zijn op 27 december 2026 door een AI-assistent naast de officiële spelregels gelegd.</p>
  <p><strong>Modelgrenzen.</strong> Het bord kijkt naar het midden van de bal en van de speler. Binnen 10 cm van de driepuntslijn geldt "op de lijn" (2 punten). Tijd, passen en contact kan het bord niet meten; die komen aan bod in de vragen. Een passlijn is vrij als geen tegenstander binnen 1 meter van de rechte lijn staat.</p>
  <p><strong>Beeld.</strong> Op een smal scherm zoomt het bord in; de knop <em>Heel veld</em> zet dat uit. <em>Groot beeld</em> laat het bord schermvullend zien.</p>
  <p><strong>Voortgang.</strong> Alleen in deze browser (localStorage), niets gaat naar een server.</p>
  <p><strong>Bronnen.</strong> Alle teksten zijn eigen formulering.</p>
  <ul>${bronnen.map(([t, u]) => `<li><a href="${u}">${t}</a></li>`).join('')}</ul>`;

startSportApp({
  sportId: 'basketbal', naam: 'Basketbal', store: 'lobasketbal_', hulp: HULP, modules, kaarten, vragen, rondes, extraVoor, plekken, plekNaam, tools, docent,
  stap: .7, balMarge: 1.5, spelerMarge: SPELER_MARGE, rustbord: {stand: {A1: [.66, .5], A2: [.78, .12], A3: [.78, .88], A4: [.92, .08], A5: [.88, .68], B1: [.7, .5], B2: [.81, .2], B3: [.81, .8], B4: [.92, .2], B5: [.9, .6]}},
  legenda: 'Blauw valt aan op de basket rechts, oranje op de basket links.',
  pijlLegenda: 'Stippelpijl = pass of schot, doorgetrokken pijl = looproute of dribbel, rode pijl = verdedigen.',
  oplosNoot: bord => bord.toonLijnen ? 'Groen = vrije passlijn, rood = een tegenstander staat in de weg.' : '',
  verdieping: {href: TACTIEK, tekst: 'Ken je de regels? Dan kun je verder met de 5-out-aanval, de 2-3 zone en helpverdediging.'}
});
