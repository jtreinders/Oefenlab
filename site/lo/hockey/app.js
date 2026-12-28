// Hockey: het spel en de spelregels. De werkvormen komen uit lo/sportapp.js, het speelbord uit Tactiek bij teamsporten.
import {startSportApp} from '../sportapp.js';
import {VELD, inCirkel, in23, doelpuntTelt, balUit, straf, vrijeLijnen, kleurNaam} from './regels.js';
import {modules, kaarten, vragen, rondes, bronnen, TACTIEK} from './inhoud.js';
import {HULP} from './uitleghulp.js';
import {extraVoor, SPELER_MARGE} from './bord.js';

const L = VELD.lengte, W = VELD.breedte;
const afstand = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const hoofd = s => s[0].toUpperCase() + s.slice(1);
const naam = id => `${kleurNaam(id[0])} ${id.slice(1)}`;

const plekken = [
  ['Cirkel van oranje (rechts)', {x: 84, y: 27.5}], ['Cirkel van blauw (links)', {x: 7, y: 27.5}], ['23-metergebied van oranje, buiten de cirkel', {x: 72, y: 8}],
  ['Middenveld', {x: 45.7, y: 27.5}], ['Strafbalstip van oranje', {x: 85, y: 27.5}], ['Op de 23-meterlijn van oranje, boven', {x: 68.5, y: 11}]
];
function plekNaam(p) {
  if (p.x < 0 || p.x > L || p.y < 0 || p.y > W) return 'buiten het veld';
  if (afstand(p, {x: L - VELD.stip, y: W / 2}) <= 2.5) return 'de strafbalstip van oranje';
  for (const t of ['A', 'B']) {
    if (inCirkel(p, t)) return `de cirkel van ${kleurNaam(t)}`;
    if (in23(p, t)) return `het 23-metergebied van ${kleurNaam(t)}, buiten de cirkel`;
  }
  return 'het middenveld';
}
const passer = actors => Object.keys(actors).filter(id => id[0] === 'A').sort((a, b) => afstand(actors[a], actors.bal) - afstand(actors[b], actors.bal))[0];

const tools = {
  doelpunt: {naam: 'Telt het doelpunt?', start: {A9: [.82, .45], bal: [.83, .48], B1: [.985, .5], B2: [.92, .55]},
    uitleg: 'Sleep de bal naar de plek waar blauw schiet. Het bord zegt of een doelpunt telt.',
    uitkomst(actors) { const r = doelpuntTelt(actors.bal, 'A'); return {kop: r.telt ? 'Telt' : 'Telt niet', tekst: r.tekst}; }},
  uit: {naam: 'Bal uit', start: {A9: [.9, .3], B2: [.95, .27], B1: [.985, .5], bal: [.96, .22]},
    uitleg: 'Sleep de bal over de zijlijn of de achterlijn. Kies wie de bal het laatst raakte en of het bewust was.',
    keuzes: [{id: 'laatst', label: 'Laatst geraakt door', opties: [['A', 'blauw'], ['B', 'oranje']]}, {id: 'opzet', label: 'Bewust over de eigen achterlijn?', opties: [['nee', 'nee'], ['ja', 'ja']]}],
    uitkomst(actors, k) {
      const r = balUit(actors.bal, k.laatst, k.opzet === 'ja');
      const ov = r.hervatting === 'lange corner' ? {punt: {x: actors.bal.x < 0 ? VELD.drieentwintig : L - VELD.drieentwintig, y: Math.min(W, Math.max(0, actors.bal.y)), kleur: '#3f245d'}} : {};
      return {kop: hoofd(r.hervatting === 'doorspelen' ? 'bal in het spel' : r.hervatting === 'controle' ? 'in het doel' : r.hervatting + ' voor ' + kleurNaam(r.voor)), tekst: r.tekst, overlay: ov};
    }},
  overtreding: {naam: 'Overtreding', start: {A9: [.88, .45], B2: [.9, .48], B1: [.985, .5], bal: [.885, .47]},
    uitleg: 'Sleep de bal naar de plek van een overtreding door oranje. Kies of hij opzettelijk was, of blauw de bal had of kon spelen, en of hij een doelpunt voorkwam.',
    keuzes: [{id: 'opzet', label: 'Opzettelijk?', opties: [['nee', 'nee'], ['ja', 'ja']]}, {id: 'bal', label: 'Had blauw de bal of kon hij hem spelen?', opties: [['ja', 'ja'], ['nee', 'nee']]}, {id: 'doel', label: 'Voorkwam hij een doelpunt?', opties: [['nee', 'nee'], ['ja', 'ja']]}],
    uitkomst(actors, k) {
      const p = actors.bal;
      if (p.x < 0 || p.x > L || p.y < 0 || p.y > W) return {kop: 'Buiten het veld', tekst: 'Leg de plek van de overtreding in het veld.'};
      const r = straf(p, 'B', {opzet: k.opzet === 'ja', metBal: k.bal !== 'nee', doelVoorkomen: k.doel === 'ja'});
      const ov = r.hervatting === 'vrije slag' ? {cirkel: {...p, r: 5}} : r.hervatting === 'strafbal' ? {punt: {x: L - VELD.stip, y: W / 2, kleur: '#3f245d'}} : {};
      return {kop: hoofd(r.hervatting) + ' voor blauw', tekst: r.tekst, overlay: ov};
    }},
  passlijnen: {naam: 'Passlijnen', start: {A8: [.62, .5], bal: [.63, .53], A7: [.7, .15], A11: [.72, .85], A9: [.8, .38], A10: [.82, .62], B1: [.985, .5], B2: [.9, .4], B3: [.9, .6], B5: [.78, .2], B4: [.78, .8], B6: [.7, .5]},
    uitleg: 'Sleep spelers. Groen: vrij aanspeelbaar. Rood: een tegenstander staat binnen 2 meter van de passlijn.',
    uitkomst(actors) {
      const p = passer(actors), r = vrijeLijnen(actors, p, 2);
      return {extra: {spelerMarks: Object.fromEntries(r.map(x => [x.id, x.vrij ? 'goed' : 'fout'])), passen: r.map(x => ({van: p, naar: x.id, vrij: x.vrij}))},
        kop: `${r.filter(x => x.vrij).length} van ${r.length} medespelers vrij`, tekst: `${hoofd(naam(p))} heeft de bal.`,
        lijst: r.map(x => `<li class="${x.vrij ? '' : 'fout'}">${hoofd(naam(x.id))}: ${x.vrij ? 'vrij' : 'niet vrij'}</li>`).join('')};
    }}
};

const docent = `
  <p><strong>Doel.</strong> Leerlingen leren hockey vanaf het begin: het veld (cirkel, 23-meterlijn, stip), wanneer een doelpunt telt, geen buitenspel, de platte kant, voetfout, afhouden, op de stick slaan, gevaarlijk spel, bal uit (inslaan, vrije slag, lange corner), de vrije slag (5 meter, self-pass, 23-metergebied), strafcorner en strafbal, kaarten en eenvoudig samenspelen. Tactiek (K-1-3-3-3, druk zetten naar de forehand, uitverdedigen) staat als verdieping in <a href="${TACTIEK}">Tactiek bij teamsporten</a>.</p>
  <p><strong>Opbouw.</strong> Vijf onderdelen met een Uitleg in stappen en een leerpad van twee rondes (${Object.values(vragen).flat().length} vragen). In Vrij proberen: telt het doelpunt, bal uit (met de plek van de lange corner), wat volgt na een overtreding van de verdediging, en passlijnen.</p>
  <p><strong>Leerdoelen.</strong> Vmbo LO1/K/4 Spel (doelspelen, regelende taken). Conceptkerndoel 43A beweegthema doelspelen (SLO 2025, nog niet vastgesteld).</p>
  <p><strong>Spelregels.</strong> Volgens de FIH Rules of Hockey 2026. Internationaal geldt sinds 1 november 2026 de editie 2027; volgens de FIH verandert die de kern van het spel niet, maar de persoonlijke straffen (kaarten) zijn opnieuw ingedeeld. Wanneer de KNHB de editie 2027 invoert, is niet nagegaan. De duur van groen (2 minuten) en geel (minstens 5 minuten) volgt de editie 2026. Opzettelijk in de cirkel volgt regel 12.4 en 12.5: een strafbal alleen tegen een tegenstander die de bal heeft of kan spelen, anders een strafcorner. Uitleg en vragen zijn op 27 december 2026 door een AI-assistent naast de officiële spelregels gelegd.</p>
  <p><strong>Modelgrenzen.</strong> Het bord kijkt naar het midden van de bal en van de speler. De stick, de hoogte van de bal en opzet kan het bord niet zien; die komen aan bod in de vragen. Een passlijn is vrij als geen tegenstander binnen 2 meter van de rechte lijn staat.</p>
  <p><strong>Beeld.</strong> Op een smal scherm zoomt het bord in; de knop <em>Heel veld</em> zet dat uit. <em>Groot beeld</em> laat het bord schermvullend zien.</p>
  <p><strong>Voortgang.</strong> Alleen in deze browser (localStorage), niets gaat naar een server.</p>
  <p><strong>Bronnen.</strong> Alle teksten zijn eigen formulering.</p>
  <ul>${bronnen.map(([t, u]) => `<li><a href="${u}">${t}</a></li>`).join('')}</ul>`;

startSportApp({
  sportId: 'hockey', naam: 'Hockey', store: 'lohockey_', hulp: HULP, modules, kaarten, vragen, rondes, extraVoor, plekken, plekNaam, tools, docent,
  stap: 2, balMarge: 3, spelerMarge: SPELER_MARGE, rustbord: {stand: tools.passlijnen.start},
  legenda: 'Blauw valt aan op het doel rechts, oranje op het doel links.',
  pijlLegenda: 'Stippelpijl = pass of schot, doorgetrokken pijl = looproute, rode pijl = druk of verdedigen.',
  oplosNoot: bord => bord.toonLijnen ? 'Groen = vrije passlijn, rood = een tegenstander staat in de weg.' : '',
  verdieping: {href: TACTIEK, tekst: 'Ken je de regels? Dan kun je verder met opstellingen, druk zetten naar de forehand en uitverdedigen.'}
});
