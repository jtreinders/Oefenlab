// Voetbal: het spel en de spelregels. De werkvormen komen uit lo/sportapp.js, het speelbord uit Tactiek bij teamsporten.
import {startSportApp} from '../sportapp.js';
import {VELD, inGebied, balUit, vrijeTrap, buitenspel, redenTekst, vrijeLijnen, kleurNaam} from './regels.js';
import {modules, kaarten, vragen, rondes, bronnen, TACTIEK} from './inhoud.js';
import {HULP} from './uitleghulp.js';
import {extraVoor} from './bord.js';

const L = VELD.lengte, W = VELD.breedte;
const afstand = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const hoofd = s => s[0].toUpperCase() + s.slice(1);
const naam = id => `${kleurNaam(id[0])} ${id.slice(1)}`;

const plekken = [
  ['Strafschopgebied van blauw', {x: 10, y: 22}], ['Doelgebied van blauw', {x: 3, y: 34}], ['Strafschopstip van blauw', {x: 11, y: 34}],
  ['Middencirkel', {x: 52.5, y: 34}], ['Middenveld, langs de zijlijn', {x: 52.5, y: 4}],
  ['Strafschopgebied van oranje', {x: 95, y: 22}], ['Doelgebied van oranje', {x: 102, y: 34}], ['Strafschopstip van oranje', {x: 94, y: 34}],
  ['Hoek rechtsboven', {x: 104, y: 1}], ['Hoek rechtsonder', {x: 104, y: 67}]
];
function plekNaam(p) {
  if (afstand(p, {x: L - 11, y: 34}) <= 2.2) return 'de strafschopstip van oranje';
  if (afstand(p, {x: 11, y: 34}) <= 2.2) return 'de strafschopstip van blauw';
  for (const t of ['A', 'B']) {
    if (inGebied(p, t, 'doel')) return `het doelgebied van ${kleurNaam(t)}`;
    if (inGebied(p, t)) return `het strafschopgebied van ${kleurNaam(t)}`;
  }
  if (afstand(p, {x: L / 2, y: 34}) <= 9.15) return 'de middencirkel';
  if (afstand(p, {x: L, y: 0}) <= 4) return 'de hoek rechtsboven';
  if (afstand(p, {x: L, y: W}) <= 4) return 'de hoek rechtsonder';
  if (p.y < 0 || p.y > W) return 'buiten de zijlijn';
  if (p.x < 0 || p.x > L) return 'achter de doellijn';
  return p.x < L / 2 ? 'de helft van blauw' : 'de helft van oranje';
}
function tekenGebied(ctx, g, from, scale) {
  const diep = g.soort === 'doel' ? VELD.doelgebiedDiep : VELD.strafschopDiep, half = g.soort === 'doel' ? VELD.doelgebiedHalf : VELD.strafschopHalf;
  const [x, y] = from({x: g.team === 'A' ? 0 : L - diep, y: W / 2 - half});
  ctx.fillStyle = g.soort === 'doel' ? '#ffe9a866' : '#ffe9a840';
  ctx.fillRect(x, y, diep * scale, 2 * half * scale);
}
const passer = actors => Object.keys(actors).filter(id => id[0] === 'A').sort((a, b) => afstand(actors[a], actors.bal) - afstand(actors[b], actors.bal))[0];

const tools = {
  uit: {naam: 'Bal uit', start: {A9: [.8, .38], B4: [.88, .45], B1: [.98, .5], bal: [.86, .3]},
    uitleg: 'Sleep de bal over een lijn: de zijlijn, de doellijn of in het doel. Kies wie de bal het laatst raakte.',
    keuzes: [{id: 'laatst', label: 'Laatst geraakt door', opties: [['A', 'blauw'], ['B', 'oranje']]}],
    uitkomst(actors, k) {
      const r = balUit(actors.bal, k.laatst);
      return {kop: hoofd(r.hervatting === 'doorspelen' ? 'bal in het spel' : r.hervatting + (r.voor ? ' voor ' + kleurNaam(r.voor) : '')), tekst: r.tekst};
    }},
  overtreding: {naam: 'Overtreding', start: {A9: [.85, .45], B4: [.86, .48], B1: [.98, .5], bal: [.86, .47]},
    uitleg: 'Sleep de bal naar de plek van de overtreding. Kies wie de overtreding maakt en wat voor overtreding het is.',
    keuzes: [{id: 'door', label: 'Overtreding door', opties: [['B', 'oranje'], ['A', 'blauw']]},
      {id: 'soort', label: 'Soort overtreding', opties: [['direct', 'tegen de tegenstander of hands (direct)'], ['indirect', 'gevaarlijk spel, versperren, keeperfout (indirect)']]}],
    uitkomst(actors, k) {
      const r = vrijeTrap(actors.bal, k.door, k.soort);
      const overlay = {gebieden: [{team: 'A', soort: 'strafschop'}, {team: 'B', soort: 'strafschop'}]};
      if (r.hervatting.includes('vrije trap')) overlay.cirkel = {...actors.bal, r: 9.15};
      if (r.hervatting === 'strafschop') overlay.punt = {x: k.door === 'B' ? L - 11 : 11, y: W / 2, kleur: '#3f245d'};
      return {kop: hoofd(r.hervatting === 'geen' ? 'buiten het veld' : r.hervatting + ' voor ' + kleurNaam(r.voor)), tekst: r.tekst, overlay,
        noot: 'De cirkel is 9,15 meter: zo ver blijven tegenstanders van de bal.'};
    }},
  buitenspel: {naam: 'Buitenspel', start: {A6: [.55, .5], bal: [.565, .5], A9: [.84, .4], A10: [.76, .65], A11: [.72, .2], B1: [.98, .5], B3: [.8, .42], B4: [.79, .6], B2: [.78, .2], B6: [.66, .48]},
    uitleg: 'Sleep spelers en de bal. De blauwe speler die het dichtst bij de bal staat, geeft de pass. Het bord tekent de buitenspellijn.',
    uitkomst(actors) {
      const p = passer(actors), b = buitenspel(actors, 'A', p);
      const extra = {lijnen: b.lijn > L / 2 ? [{x: b.lijn / L, label: 'buitenspellijn'}] : [],
        spelerMarks: Object.fromEntries(Object.entries(b.spelers).filter(([, s]) => s.positie).map(([id]) => [id, 'fout']))};
      const n = Object.values(b.spelers).filter(s => s.positie).length;
      return {extra, kop: n ? `${n} speler${n > 1 ? 's' : ''} in buitenspelpositie` : 'Niemand in buitenspelpositie',
        tekst: `${hoofd(naam(p))} geeft de pass. De lijn ligt bij ${b.balBepaalt ? 'de bal' : 'de voorlaatste tegenstander'}.`,
        lijst: Object.entries(b.spelers).map(([id, s]) => `<li class="${s.positie ? 'fout' : ''}">${hoofd(naam(id))} ${redenTekst[s.reden]}.</li>`).join('')};
    }},
  passlijnen: {naam: 'Passlijnen', start: {A6: [.45, .5], bal: [.46, .5], A8: [.62, .48], A7: [.55, .18], A10: [.6, .78], A9: [.75, .45], B6: [.54, .49], B8: [.6, .3], B4: [.72, .55]},
    uitleg: 'Sleep spelers. Groen: vrij aanspeelbaar. Rood: een tegenstander staat binnen 3 meter van de passlijn.',
    uitkomst(actors) {
      const p = passer(actors), r = vrijeLijnen(actors, p);
      return {extra: {spelerMarks: Object.fromEntries(r.map(x => [x.id, x.vrij ? 'goed' : 'fout'])), passen: r.map(x => ({van: p, naar: x.id, vrij: x.vrij}))},
        kop: `${r.filter(x => x.vrij).length} van ${r.length} medespelers vrij`, tekst: `${hoofd(naam(p))} heeft de bal.`,
        lijst: r.map(x => `<li class="${x.vrij ? '' : 'fout'}">${hoofd(naam(x.id))}: ${x.vrij ? 'vrij' : 'niet vrij'} (${Math.round(Math.min(x.ruimte, 99))} m ruimte).</li>`).join('')};
    }}
};

const docent = `
  <p><strong>Doel.</strong> Leerlingen leren voetbal vanaf het begin: het doel van het spel, het veld en de posities, wanneer de bal uit is en wie hem krijgt, overtredingen en kaarten, buitenspel en eenvoudig samenspelen (aanspeelbaar zijn, breed en diep, verdedigen). Tactiek (opstellingen, overtal, druk zetten) staat als verdieping in <a href="${TACTIEK}">Tactiek bij teamsporten</a>.</p>
  <p><strong>Opbouw.</strong> Vijf onderdelen, elk met een Uitleg in stappen op het speelbord en een leerpad van twee rondes (Basis en Verder, ${Object.values(vragen).flat().length} vragen samen). Vragen die beginnen met <em>Fluit jij?</em> laten een situatie zien waarin de leerling als scheidsrechter beslist. In Vrij proberen sleept de leerling de bal of spelers en ziet direct de beslissing: bal uit, vrije trap of strafschop, buitenspelpositie, vrije passlijnen.</p>
  <p><strong>Leerdoelen.</strong> Vmbo LO1/K/4 Spel (doelspelen, regelende taken zoals scheidsrechteren). Conceptkerndoel 43A beweegthema doelspelen (SLO 2025, nog niet vastgesteld). Welk niveau en examenprogramma de sectie aanhoudt, is nog niet vastgesteld.</p>
  <p><strong>Spelregels.</strong> Volgens de spelregels veldvoetbal van de KNVB en de IFAB voor seizoen 2026/’27, inclusief de nieuwe regels: de keeper die de bal langer dan acht seconden vasthoudt geeft een hoekschop (sinds 2025/26), en bij talmen bij een ingooi of doelschop kan de scheidsrechter vijf seconden aftellen (sinds 2026/27). Op school spreek je vaak eenvoudigere regels af; de app noemt de officiële regel. Dat staat ook voor de leerling onder de titel. Direct of indirect hangt niet af van contact: ook een poging tot trappen of laten struikelen is direct, protesteren is indirect. Uitleg en vragen zijn op 27 december 2026 door een AI-assistent naast de officiële spelregels gelegd.</p>
  <p><strong>Modelgrenzen.</strong> Het bord kijkt naar het midden van de bal en van de speler. "Helemaal over de lijn" betekent op het bord: het midden van de bal ligt voorbij de lijn. Een speler binnen 25 cm van de buitenspellijn geldt als gelijk. Volgens de regels staat een speler al op de helft van de tegenstander als een deel van zijn hoofd, romp of voeten over de middenlijn is; het bord kijkt naar het midden van de speler. Het bord weet niet of een speler "meedoet"; dat is een beslissing van de scheidsrechter en komt aan bod in de vragen. Een passlijn is vrij als geen tegenstander binnen 3 meter van de rechte lijn staat; dat zegt niets over snelheid of de hoogte van de bal.</p>
  <p><strong>Beeld.</strong> Op een smal scherm zoomt het bord in op de spelers waar de vraag over gaat; de knop <em>Heel veld</em> zet dat uit. <em>Groot beeld</em> laat het bord schermvullend zien; rechtop op een telefoon staat het een kwartslag gedraaid. Liggend staan bord en vragen naast elkaar.</p>
  <p><strong>Voortgang.</strong> Alleen in deze browser (localStorage), niets gaat naar een server.</p>
  <p><strong>Bronnen.</strong> Alle teksten zijn eigen formulering.</p>
  <ul>${bronnen.map(([t, u]) => `<li><a href="${u}">${t}</a></li>`).join('')}</ul>`;

// De reden bij een foute speler in een buitenspelvraag, uit hetzelfde model als het goede antwoord.
function reden(q, actors, id) {
  if (!q.passer) return null;
  if (id === q.passer) return `${naam(id)} speelt de bal. De passer zelf kan niet buitenspel staan.`;
  const r = buitenspel(actors, id[0], q.passer).spelers[id]?.reden;
  return r ? `${naam(id)} ${redenTekst[r]}.` : null;
}

startSportApp({
  reden,
  sportId: 'voetbal', naam: 'Voetbal', store: 'lovoetbal_', hulp: HULP, modules, kaarten, vragen, rondes, extraVoor, plekken, plekNaam, tekenGebied, tools, docent,
  stap: 2, rustbord: {opstelling: '4-4-2', B: '4-3-3'},
  pijlLegenda: 'Doorgetrokken pijl = looproute, stippelpijl = pass, rode pijl = druk zetten.',
  oplosNoot: bord => [bord.buitenspel && 'De stippellijn is de buitenspellijn; een rode ring = buitenspelpositie.', bord.toonLijnen && 'Groen = vrije passlijn, rood = een tegenstander staat in de weg.'].filter(Boolean).join(' '),
  verdieping: {href: TACTIEK, tekst: 'Ken je de regels? Dan kun je verder met opstellingen, overtal en druk zetten.'}
});
