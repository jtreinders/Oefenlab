// Handbal: het spel en de spelregels. De werkvormen komen uit lo/sportapp.js, het speelbord uit Tactiek bij teamsporten.
import {startSportApp} from '../sportapp.js';
import {VELD, inDoelgebied, binnenNegen, balUit, vrijeWorp, vrijeLijnen, kleurNaam} from './regels.js';
import {modules, kaarten, vragen, rondes, bronnen, TACTIEK} from './inhoud.js';
import {HULP} from './uitleghulp.js';
import {extraVoor, SPELER_MARGE} from './bord.js';

const L = VELD.lengte, W = VELD.breedte;
const afstand = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const hoofd = s => s[0].toUpperCase() + s.slice(1);
const naam = id => `${kleurNaam(id[0])} ${id.slice(1)}`;

const plekken = [
  ['Doelgebied van oranje (rechts)', {x: 37, y: 10}], ['Doelgebied van blauw (links)', {x: 3, y: 10}], ['Net buiten het doelgebied van oranje', {x: 33.5, y: 10}],
  ['Op de vrijeworplijn van oranje', {x: 31, y: 10}], ['De 7 meter voor het doel van oranje', {x: 33, y: 10}], ['Middenlijn', {x: 20, y: 10}], ['Hoek rechtsboven', {x: 39.5, y: .5}]
];
function plekNaam(p) {
  if (p.x < 0 || p.x > L || p.y < 0 || p.y > W) return 'buiten het veld';
  if (Math.hypot(p.x - 33, p.y - 10) <= 1.5) return 'de 7 meter voor het doel van oranje';
  for (const t of ['A', 'B']) {
    if (inDoelgebied(p, t)) return `het doelgebied van ${kleurNaam(t)}`;
    if (binnenNegen(p, t)) return `tussen de 6 en de 9 meter bij het doel van ${kleurNaam(t)}`;
  }
  return p.x < L / 2 ? 'de helft van blauw' : 'de helft van oranje';
}
function tekenGebied(ctx, g, from) {
  // Het doelgebied (6 m) als D-vorm: twee kwartcirkels rond de palen en een rechte lijn ertussen.
  const pts = [], my = W / 2, r = VELD.doelgebied, half = VELD.paal;
  for (let i = 0; i <= 12; i++) { const t = -Math.PI / 2 - i / 12 * Math.PI / 2; pts.push({x: L + r * Math.cos(t), y: my - half + r * Math.sin(t)}); }
  for (let i = 0; i <= 12; i++) { const t = Math.PI - i / 12 * Math.PI / 2; pts.push({x: L + r * Math.cos(t), y: my + half + r * Math.sin(t)}); }
  const vorm = g.team === 'A' ? pts.map(p => ({x: L - p.x, y: p.y})) : pts;
  ctx.beginPath();
  vorm.forEach((p, i) => i ? ctx.lineTo(...from(p)) : ctx.moveTo(...from(p)));
  ctx.closePath();
  ctx.fillStyle = '#ffe9a866';
  ctx.fill();
}
const passer = actors => Object.keys(actors).filter(id => id[0] === 'A').sort((a, b) => afstand(actors[a], actors.bal) - afstand(actors[b], actors.bal))[0];

const tools = {
  uit: {naam: 'Bal uit', start: {A4: [.78, .4], B3: [.9, .3], B1: [.985, .5], bal: [.92, .25]},
    uitleg: 'Sleep de bal over de zijlijn, de achterlijn of in het doel. Kies wie de bal het laatst raakte.',
    keuzes: [{id: 'laatst', label: 'Laatst geraakt door', opties: [['A', 'blauw (veldspeler)'], ['B', 'oranje (veldspeler)'], ['Bk', 'de keeper van oranje'], ['Ak', 'de keeper van blauw']]}],
    uitkomst(actors, k) { const r = balUit(actors.bal, k.laatst); return {kop: hoofd(r.hervatting === 'doorspelen' ? 'bal in het spel' : r.hervatting + (r.voor ? ' voor ' + kleurNaam(r.voor) : '')), tekst: r.tekst}; }},
  vrijeworp: {naam: 'Vrije worp', start: {A4: [.82, .45], B4: [.84, .48], B1: [.985, .5], bal: [.83, .46]},
    uitleg: 'Sleep de bal naar de plek van de overtreding door oranje. Het bord laat zien waar blauw de worp neemt.',
    keuzes: [{id: 'kans', label: 'Werd een vrije doelkans verhinderd?', opties: [['nee', 'nee'], ['ja', 'ja']]}],
    uitkomst(actors, k) {
      if (!inBinnen(actors.bal)) return {kop: 'Buiten het veld', tekst: 'Leg de plek van de overtreding in het veld.'};
      const r = vrijeWorp(actors.bal, 'B', k.kans === 'ja');
      return {kop: hoofd(r.hervatting) + ' voor blauw', tekst: r.tekst, overlay: {punt: {...r.plek, kleur: '#3f245d'}, cirkel: r.hervatting === '7-meterworp' ? null : {...r.plek, r: 3}},
        noot: 'Het kruisje is de plek van de worp. De cirkel is 3 meter: zo ver blijven tegenstanders weg.'};
    }},
  doelgebied: {naam: 'Doelgebied', start: {A7: [.84, .5], B4: [.81, .45], B5: [.81, .58], B1: [.985, .5], bal: [.85, .47]},
    uitleg: 'Sleep blauw 7 of oranje 4. Het bord zegt of de speler in het doelgebied staat en wat dat betekent.',
    uitkomst(actors) {
      const ov = {gebieden: [{team: 'B'}]};
      const a = Object.keys(actors).filter(id => id[0] === 'A' && inDoelgebied(actors[id], 'B'));
      const v = Object.keys(actors).filter(id => id[0] === 'B' && id !== 'B1' && inDoelgebied(actors[id], 'B'));
      const lijst = [...a.map(id => `<li class="fout">${hoofd(naam(id))} (aanval) staat in het doelgebied. Heeft hij de bal of voordeel: uitworp voor oranje.</li>`),
        ...v.map(id => `<li class="fout">${hoofd(naam(id))} (verdediging) staat in het doelgebied. Verdedigt hij zo: vrije worp voor blauw, bij een verhinderde doelkans een 7-meterworp.</li>`)].join('');
      return {kop: a.length || v.length ? 'Iemand staat in het doelgebied' : 'Niemand staat in het doelgebied', tekst: 'Alleen de keeper mag in het doelgebied.', lijst, overlay: ov,
        extra: {spelerMarks: Object.fromEntries([...a, ...v].map(id => [id, 'fout']))}};
    }},
  passlijnen: {naam: 'Passlijnen', start: {A2: [.93, .06], A3: [.7, .25], A4: [.68, .5], A5: [.7, .75], A6: [.93, .94], A7: [.84, .5], B1: [.985, .5], B2: [.83, .12], B3: [.81, .32], B4: [.81, .45], B5: [.81, .58], B6: [.81, .72], B7: [.83, .9], bal: [.69, .52]},
    uitleg: 'Sleep spelers. Groen: vrij aanspeelbaar. Rood: een tegenstander staat binnen 1,5 meter van de passlijn.',
    uitkomst(actors) {
      const p = passer(actors), r = vrijeLijnen(actors, p, 1.5);
      return {extra: {spelerMarks: Object.fromEntries(r.map(x => [x.id, x.vrij ? 'goed' : 'fout'])), passen: r.map(x => ({van: p, naar: x.id, vrij: x.vrij}))},
        kop: `${r.filter(x => x.vrij).length} van ${r.length} medespelers vrij`, tekst: `${hoofd(naam(p))} heeft de bal.`,
        lijst: r.map(x => `<li class="${x.vrij ? '' : 'fout'}">${hoofd(naam(x.id))}: ${x.vrij ? 'vrij' : 'niet vrij'}</li>`).join('')};
    }}
};
const inBinnen = p => p.x >= 0 && p.x <= L && p.y >= 0 && p.y <= W;

const docent = `
  <p><strong>Doel.</strong> Leerlingen leren handbal vanaf het begin: het veld (doelgebied, vrijeworplijn, 7 meter), speeltijd en beginworp, bal uit (inworp, uitworp, inworp vanuit de hoek), drie passen en drie seconden, dubbel dribbelen, niet met de voet, het doelgebied en de keeper, overtredingen, de vrije worp (ook binnen 9 meter), de 7-meterworp, straffen, passief spel en eenvoudig samenspelen. Tactiek (6-0, 5-1, 3-2-1, kruisen) staat als verdieping in <a href="${TACTIEK}">Tactiek bij teamsporten</a>.</p>
  <p><strong>Opbouw.</strong> Vijf onderdelen met een Uitleg in stappen en een leerpad van twee rondes (${Object.values(vragen).flat().length} vragen). In Vrij proberen: bal uit, waar neem je de vrije worp (ook de verschuiving naar de stippellijn), wie staat er in het doelgebied, en passlijnen.</p>
  <p><strong>Leerdoelen.</strong> Vmbo LO1/K/4 Spel (doelspelen, regelende taken). Conceptkerndoel 43A beweegthema doelspelen (SLO 2025, nog niet vastgesteld).</p>
  <p><strong>Spelregels.</strong> Volgens de NHV-spelregels zaal (uitgave 1 juli 2025, afgeleid van de IHF-regels). Het beginworp-gebied (cirkel van 4 m) geldt in Nederland alleen in de hoogste divisies; de app spreekt daarom van een beginworp vanaf het midden. Uitleg en vragen zijn op 27 december 2026 door een AI-assistent naast de officiële spelregels gelegd.</p>
  <p><strong>Modelgrenzen.</strong> Het bord kijkt naar het midden van de bal en van de speler. Of iemand voordeel heeft of meedoet, beslist de scheidsrechter; dat komt aan bod in de vragen. Een passlijn is vrij als geen tegenstander binnen 1,5 meter van de rechte lijn staat.</p>
  <p><strong>Beeld.</strong> Op een smal scherm zoomt het bord in; de knop <em>Heel veld</em> zet dat uit. <em>Groot beeld</em> laat het bord schermvullend zien.</p>
  <p><strong>Voortgang.</strong> Alleen in deze browser (localStorage), niets gaat naar een server.</p>
  <p><strong>Bronnen.</strong> Alle teksten zijn eigen formulering.</p>
  <ul>${bronnen.map(([t, u]) => `<li><a href="${u}">${t}</a></li>`).join('')}</ul>`;

startSportApp({
  sportId: 'handbal', naam: 'Handbal', store: 'lohandbal_', hulp: HULP, modules, kaarten, vragen, rondes, extraVoor, plekken, plekNaam, tekenGebied, tools, docent,
  stap: 1, balMarge: 2, spelerMarge: SPELER_MARGE,
  rustbord: {stand: {A2: [.93, .06], A3: [.7, .25], A4: [.68, .5], A5: [.7, .75], A6: [.93, .94], A7: [.84, .5], B1: [.985, .5], B2: [.83, .12], B3: [.81, .32], B4: [.81, .45], B5: [.81, .58], B6: [.81, .72], B7: [.83, .9]}},
  legenda: 'Blauw valt aan op het doel rechts, oranje op het doel links.',
  pijlLegenda: 'Stippelpijl = pass of schot, doorgetrokken pijl = looproute, rode pijl = verdedigen.',
  oplosNoot: bord => bord.toonLijnen ? 'Groen = vrije passlijn, rood = een tegenstander staat in de weg.' : '',
  verdieping: {href: TACTIEK, tekst: 'Ken je de regels? Dan kun je verder met 6-0, 5-1 en 3-2-1 en met kruisen in de aanval.'}
});
