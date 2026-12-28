// Korfbal: het spel en de spelregels. De werkvormen komen uit lo/sportapp.js, het speelbord uit Tactiek bij teamsporten.
import {startSportApp} from '../sportapp.js';
import {VELD, ARM, verdedigd, balUit, sanctie, vrijeLijnen, kleurNaam, geslacht, geslachtNaam, paalVan, puntVan} from './regels.js';
import {modules, kaarten, vragen, rondes} from './inhoud.js';
import {HULP} from './uitleghulp.js';
import {extraVoor, SPELER_MARGE} from './bord.js';

const L = VELD.lengte, W = VELD.breedte;
const afstand = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const hoofd = s => s[0].toUpperCase() + s.slice(1);
const naam = id => `${kleurNaam(id[0])} ${id.slice(1)}`;

const plekken = [
  ['Bij de paal rechts', {x: L - VELD.paal + .3, y: W / 2}], ['Op het strafworppunt rechts', puntVan('A')], ['In het vrije-worpgebied rechts', {x: L - VELD.paal - 4, y: W / 2 + .5}],
  ['Achter de paal rechts', {x: L - 3, y: W / 2}], ['Middellijn', {x: L / 2, y: W / 2}], ['Het vak links', {x: 10, y: 5}], ['Het vak rechts', {x: 28, y: 5}], ['Strafworppunt links', puntVan('B')]
];
function plekNaam(p) {
  if (p.x <= 0 || p.x >= L || p.y <= 0 || p.y >= W) return 'buiten het veld (de lijn is uit)';
  for (const [team, kant] of [['A', 'rechts'], ['B', 'links']]) {
    if (afstand(p, paalVan(team)) <= .8) return `de paal ${kant}`;
    if (afstand(p, puntVan(team)) <= .8) return `het strafworppunt ${kant}`;
    if (afstand(p, puntVan(team)) <= VELD.gebied) return `het vrije-worpgebied ${kant}`;
  }
  if (Math.abs(p.x - L / 2) < .3) return 'de middellijn';
  return p.x > L / 2 ? 'het vak rechts (blauw valt aan)' : 'het vak links (oranje valt aan)';
}
const geslachtVan = actors => Object.fromEntries(Object.keys(actors).filter(id => id !== 'bal').map(id => [id, geslacht(id)]));
const passer = actors => Object.keys(actors).filter(id => id[0] === 'A').sort((a, b) => afstand(actors[a], actors.bal) - afstand(actors[b], actors.bal))[0];

const tools = {
  uit: {naam: 'Bal uit', start: {A2: [.7, .88], B2: [.72, .84], bal: [.71, .95]},
    uitleg: 'Sleep de bal naar de zijlijn of de eindlijn, of eroverheen. Kies wie de bal het laatst raakte.',
    keuzes: [{id: 'laatst', label: 'Laatst geraakt door', opties: [['A', 'blauw'], ['B', 'oranje']]}],
    uitkomst(actors, k) { const r = balUit(actors.bal, k.laatst); return {kop: r.uit ? `Uit: spelhervatting voor ${kleurNaam(r.voor)}` : 'Bal in het spel', tekst: r.tekst}; }},
  verdedigd: {naam: 'Verdedigd?', start: {A1: [.7, .36], B1: [.718, .385], B3: [.66, .62], bal: [.697, .33]},
    uitleg: 'Blauw 1 (dame) wil schieten op de paal rechts. Sleep blauw 1, oranje 1 (dame) of oranje 3 (heer). Kies wie verdedigt en wat die verdediger doet.',
    keuzes: [{id: 'v', label: 'Wie verdedigt?', opties: [['B1', 'oranje 1 (dame)'], ['B3', 'oranje 3 (heer)']]},
      {id: 'actief', label: 'Probeert het schot te blokkeren?', opties: [['ja', 'ja'], ['nee', 'nee']]},
      {id: 'kijkt', label: 'Kijkt de schutter aan?', opties: [['ja', 'ja'], ['nee', 'nee']]}],
    uitkomst(actors, k) {
      const r = verdedigd(actors, 'A1', k.v, {actief: k.actief === 'ja', kijkt: k.kijkt === 'ja'}), v = r.voorwaarden;
      const regel = (ok, t) => `<li class="${ok ? '' : 'fout'}">${ok ? '✓' : '✗'} ${t}</li>`;
      return {kop: r.verdedigd ? 'Verdedigd: niet schieten' : 'Niet verdedigd: schieten mag', tekst: r.tekst,
        lijst: [regel(v.zelfde, `${hoofd(naam(k.v))} is een ${geslachtNaam(k.v)}, net als de schutter`), regel(v.actief, 'probeert het schot te blokkeren'),
          regel(v.arm, 'staat binnen armlengte'), regel(v.dichter, 'staat dichter bij de paal dan de schutter'), regel(v.kijkt, 'kijkt de schutter aan')].join(''),
        overlay: {cirkel: {...actors.A1, r: ARM}}, noot: 'De cirkel is een armlengte (ongeveer 1 meter) rond blauw 1.',
        extra: {spelerMarks: {[k.v]: r.verdedigd ? 'fout' : 'goed'}, lijnen: [{van: 'A1', naar: [1 - VELD.paal / L, .5]}]}};
    }},
  sanctie: {naam: 'Welke straf?', start: {A2: [.76, .6], B2: [.73, .63], A1: [.66, .28], B1: [.69, .32], A4: [.86, .4], B4: [.85, .45], bal: [.765, .57]},
    uitleg: 'Kies wie de overtreding maakt en hoe. Het bord laat zien wat er volgt en waar.',
    keuzes: [{id: 'door', label: 'Wie maakt de overtreding?', opties: [['verdediging', 'de verdediging (oranje)'], ['aanval', 'de aanval (blauw)']]},
      {id: 'zwaar', label: 'Expres of met ongecontroleerd contact?', opties: [['nee', 'nee'], ['ja', 'ja']]},
      {id: 'kans', label: 'Gaat er een kans op een doelpunt verloren?', opties: [['nee', 'nee'], ['ja', 'ja']]},
      {id: 'voordeel', label: 'Heeft het andere team de bal al?', opties: [['nee', 'nee'], ['ja', 'ja']]}],
    uitkomst(actors, k) {
      const verd = k.door === 'verdediging';
      const r = sanctie({door: k.door, zwaar: verd && k.zwaar === 'ja', kans: verd && k.kans === 'ja', balBijAnder: k.voordeel === 'ja'});
      const punt = puntVan('A'), bijPunt = r.soort === 'vrije worp' || r.soort === 'strafworp';
      const noot = !verd && (k.zwaar === 'ja' || k.kans === 'ja') ? 'Een vrije worp of strafworp krijgt alleen de aanval. Bij een fout van de aanval is het altijd een spelhervatting.' :
        bijPunt ? 'Het kruisje is het strafworppunt. De cirkel is het vrije-worpgebied (2,5 meter).' : r.soort === 'spelhervatting' ? 'De cirkel is 2,5 meter: zo ver blijven tegenstanders weg.' : '';
      return {kop: hoofd(r.soort), tekst: r.tekst, noot,
        overlay: bijPunt ? {punt: {...punt, kleur: '#3f245d'}, cirkel: {...punt, r: VELD.gebied}} : r.soort === 'spelhervatting' ? {cirkel: {...actors.bal, r: 2.5}} : {}};
    }},
  passlijnen: {naam: 'Passlijnen', start: {A1: [.66, .28], A2: [.68, .74], A3: [.62, .55], A4: [.86, .6], B1: [.69, .32], B2: [.71, .71], B3: [.655, .55], B4: [.85, .56], bal: [.625, .52]},
    uitleg: 'Sleep spelers. Groen: vrij aanspeelbaar. Rood: een tegenstander staat binnen 1 meter van de passlijn.',
    uitkomst(actors) {
      const p = passer(actors), r = vrijeLijnen(actors, p, 1);
      return {extra: {spelerMarks: Object.fromEntries(r.map(x => [x.id, x.vrij ? 'goed' : 'fout'])), passen: r.map(x => ({van: p, naar: x.id, vrij: x.vrij}))},
        kop: `${r.filter(x => x.vrij).length} van ${r.length} medespelers vrij`, tekst: `${hoofd(naam(p))} heeft de bal.`,
        lijst: r.map(x => `<li class="${x.vrij ? '' : 'fout'}">${hoofd(naam(x.id))}: ${x.vrij ? 'vrij' : 'niet vrij'}</li>`).join('')};
    }}
};

const bronnen = [
  ['IKF / KNKV, Spelregels korfbal (geldig vanaf 1 september 2024)', 'https://www.knkv.nl/competitie/regelgeving/spelregels/'],
  ['KNKV, 4Korfbal: een gids voor spelleiders (E- en F-jeugd)', 'https://www.knkv.nl/app/uploads/2023/09/4Korfbal_update-CP2.0.pdf'],
  ['B. Crum, The Art of Korfball Coaching (taken in de aanval, voor- en achterverdedigen)', 'https://fpcorfebol.pt/wp-content/uploads/2023/11/Book_The-Art-of-Korfball-coaching-by-Ben-Crum.pdf']
];

const docent = `
  <p><strong>Doel.</strong> Leerlingen leren korfbal vanaf het begin: het veld met twee vakken, vier dames en vier heren, vakwissel, speeltijd en uitworp, bal uit (de lijn is uit), niet lopen met de bal, niet alleen spelen, niet uit handen slaan, verdedigd schieten (de vier voorwaarden, dame tegen dame en heer tegen heer), de paal en de schotklok, spelhervatting, vrije worp, strafworp en kaarten, en eenvoudig samenspelen (schutter, aangever, rebounder, doorloopbal, voor- en achterverdedigen).</p>
  <p><strong>Opbouw.</strong> Vijf onderdelen met een Uitleg in stappen en een leerpad van twee rondes (${Object.values(vragen).flat().length} vragen). In Vrij proberen: bal uit, staat de schutter verdedigd, welke straf volgt, en passlijnen.</p>
  <p><strong>Leerdoelen.</strong> Vmbo LO1/K/4 Spel (doelspelen, regelende taken). Conceptkerndoel 43A beweegthema doelspelen (SLO 2025, nog niet vastgesteld).</p>
  <p><strong>Spelregels.</strong> Volgens de IKF/KNKV-spelregels (geldig vanaf 1 september 2024). Bij de jeugd (4Korfbal: 4 tegen 4 in één vak, lagere paal, 10-secondenregel) gelden andere regels; die staan hier niet. Uitleg en vragen zijn op 27 december 2026 door een AI-assistent naast de officiële spelregels gelegd.</p>
  <p><strong>Tactiek.</strong> Korfbal staat (nog) niet in Tactiek bij teamsporten: de gevonden bronnen over opstellingen (4-0, 3-1, 2-2) en verdedigingssystemen zijn te dun om er net zo'n onderdeel van te maken als bij de andere sporten. De basis staat in onderdeel 5.</p>
  <p><strong>Modelgrenzen.</strong> Het bord rekent een armlengte als 1 meter. Of een verdediger actief verdedigt en de schutter aankijkt, kies je zelf; dat ziet het bord niet. Een passlijn is vrij als geen tegenstander binnen 1 meter van de rechte lijn staat. D en H bij een speler betekenen dame en heer.</p>
  <p><strong>Beeld.</strong> Op een smal scherm zoomt het bord in; de knop <em>Heel veld</em> zet dat uit. <em>Groot beeld</em> laat het bord schermvullend zien.</p>
  <p><strong>Voortgang.</strong> Alleen in deze browser (localStorage), niets gaat naar een server.</p>
  <p><strong>Bronnen.</strong> Alle teksten zijn eigen formulering.</p>
  <ul>${bronnen.map(([t, u]) => `<li><a href="${u}">${t}</a></li>`).join('')}</ul>`;

startSportApp({
  sportId: 'korfbal', naam: 'Korfbal', store: 'lokorfbal_', hulp: HULP, modules, kaarten, vragen, rondes, extraVoor, plekken, plekNaam, tools, docent,
  stap: 1, balMarge: 2, zoomAltijd: true, spelerMarge: SPELER_MARGE,
  versier: actors => ({geslacht: geslachtVan(actors)}),
  rustbord: {stand: {A1: [.66, .28], A2: [.68, .74], A3: [.62, .55], A4: [.86, .6], B1: [.69, .32], B2: [.71, .71], B3: [.655, .55], B4: [.85, .56]}},
  legenda: 'Blauw valt aan op de paal rechts, oranje op de paal links. D = dame, H = heer.',
  pijlLegenda: 'Stippelpijl = pass of schot, doorgetrokken pijl = looproute, rode pijl = verdedigen.',
  oplosNoot: bord => bord.toonLijnen ? 'Groen = vrije passlijn, rood = een tegenstander staat in de weg.' : ''
});
