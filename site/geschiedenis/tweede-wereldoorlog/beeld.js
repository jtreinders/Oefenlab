/* Tweede Wereldoorlog en Holocaust – beeld: kaarten, foto's en eenvoudige grafieken. Alles staat stil: hier beweegt bewust niets. */
import * as M from './kaarten.js';
import {FOTO, PUNT} from './fotos.js';
import {punten} from '../doebouw.js';
import {EUROPA_TIJD, AZIE_TIJD, NL_TIJD, MAATREGELEN, RANTSOEN, MENSEN} from './kern.js';
const INKT = '#16233b', VAK = '#8a4826', GRIJS = '#4a5568', LICHT = '#f6f1ea';
export const KLEUR = {d: '#8a4826', b: '#dfae86', g: '#7fb0d6', n: '#e9e6df', s: '#b9b3d6', x: '#eeeeee'};
const n1 = x => +(+x).toFixed(1);
/** Tekst; halo houdt hem leesbaar op een kaart. */
const T = (x, y, t, {m = 15, k = INKT, a = 'start', dik, halo} = {}) => `<text x="${n1(x)}" y="${n1(y)}" font-size="${m}" text-anchor="${a}" fill="${k}"${dik ? ' font-weight="700"' : ''}${halo ? ' stroke="#fff" stroke-width="3.5" stroke-linejoin="round" paint-order="stroke"' : ''}>${t}</text>`;
const R = (x, y, b, h, k, r = 'none', rx = 0, d = 1.5) => `<rect x="${n1(x)}" y="${n1(y)}" width="${n1(b)}" height="${n1(h)}" rx="${rx}" fill="${k}" stroke="${r}" stroke-width="${d}"/>`;
export function regels(t, max) { const uit = ['']; for (const w of t.split(' ')) { if ((uit.at(-1) + ' ' + w).trim().length > max) uit.push(w); else uit[uit.length - 1] = (uit.at(-1) + ' ' + w).trim(); } return uit; }
const blok = (x, y, t, max, o = {}, h = 19) => regels(t, max).map((r, i) => T(x, y + i * h, r, o)).join('');

/* ---------- kaarten ---------- */
/** Bij klik wordt elk land één groep die je kunt aanklikken. */
const landen = (kaart, m, klik, kies) => { if (!klik && !kies) return land(kaart, m); const L = [...new Set(kaart.map(x => x[0]))].filter(n => n !== 'grens').sort((a, b) => (a === kies) - (b === kies));
  return L.map(n => { const D = kaart.filter(x => x[0] === n), g = land(D, m), rand = n === kies ? `<g fill="none" stroke="${INKT}" stroke-width="5" stroke-linejoin="round" pointer-events="none">${D.map(x => `<path d="${x[2]}"/>`).join('')}</g>` : ''; return rand + (klik ? `<g data-klik="${n}" role="button" tabindex="0" aria-label="${n}">${g}</g>` : g); }).join('') + land(kaart.filter(x => x[0] === 'grens'), m).replace('<path', '<path pointer-events="none"'); };
const land = (kaart, m) => kaart.map(([naam, st, d]) => naam === 'grens' ? `<path d="${d}" fill="none" stroke="#fff" stroke-width=".7"/>` : `<path d="${d}" fill="${KLEUR[st[m]]}" stroke="${KLEUR[st[m]]}" stroke-width=".7"/>`).join('');
const NAAM = {PearlHarbor: 'Pearl Harbor', Birmaspoor: 'Birmaspoorweg', DenHaag: 'Den Haag', Bergen: 'Bergen-Belsen', Normandie: 'Normandië'};
/* Plaats van de naam bij de stip: links, als de naam anders over een andere stip valt. */
const LINKS = new Set(['Londen', 'Westerbork', 'PearlHarbor', 'DenHaag', 'Rotterdam', 'Parijs', 'Eindhoven', 'Nijmegen', 'Moskou', 'Leningrad', 'Stalingrad', 'Amsterdam']);
const breed = (t, m = 15) => t.length * m * .56 + 10, kaart = (x, y, t, t2) => R(x, y, Math.max(breed(t), t2 ? breed(t2) - 4 : 0), t2 ? 38 : 20, '#fff', 'none', 4) + T(x + 5, y + 15, t, {dik: true}) + (t2 ? T(x + 5, y + 33, t2) : '');
const plek = (P, id, toon) => { const [x, y] = P[id], l = LINKS.has(id) || (id === 'Berlijn' && toon.includes('Warschau')); const t = NAAM[id] || id; return `<circle cx="${x}" cy="${y}" r="4" fill="${INKT}" stroke="#fff" stroke-width="1.5"/>${kaart(x + (l ? -8 - breed(t) : 8), y - 10, t)}`; };
const bordje = (t, x = 8, y = 8) => R(x, y, t.length * 8.6 + 20, 28, '#fff', VAK, 6) + T(x + 10, y + 20, t, {m: 16, dik: true});
const zee = '<rect width="480" height="330" fill="#dcebf0"/>';
const LEG = {d: [KLEUR.d, 'Duitsland en bondgenoten'], b: [KLEUR.b, 'bezet gebied'], g: [KLEUR.g, 'Geallieerden'], n: [KLEUR.n, 'neutraal of niet bezet'], s: [KLEUR.s, 'Sovjet-Unie, nog niet in oorlog met Duitsland']};
const zinnen = (naam, tijd, toon) => `${naam}, ${tijd[0].toLowerCase()}. ${tijd[1]}${toon.length ? ' Aangegeven: ' + toon.map(x => NAAM[x] || x).join(', ') + '.' : ''}`;

const BEELD = {
  europa: ({m, toon = [], klik, kies}) => ({vast: zee + landen(M.EUROPA, m, klik, kies) + `<g pointer-events="none">${toon.map(x => plek(M.P_EUROPA, x, toon)).join('')}</g>` + bordje(EUROPA_TIJD[m][0]), label: zinnen('Kaart van Europa', EUROPA_TIJD[m], toon), legenda: [LEG.d, LEG.b, LEG.g, ...(m < 4 ? [LEG.s] : []), LEG.n]}),
  azie: ({m, toon = []}) => ({vast: zee + land(M.AZIE, m) + toon.map(x => plek(M.P_AZIE, x, toon)).join('') + bordje(AZIE_TIJD[m][0]), label: zinnen('Kaart van Azië', AZIE_TIJD[m], toon), legenda: [[KLEUR.d, 'Japan en bondgenoot Thailand'], [KLEUR.b, 'door Japan bezet'], [KLEUR.g, 'Geallieerden'], [KLEUR.n, 'niet in oorlog met Japan']]}),
  nederland: ({m, toon = [], stand = NL_TIJD[m]}) => ({vast: zee + land(M.NEDERLAND, m) + toon.map(x => plek(M.P_NL, x, toon)).join('') + bordje(stand[0]), label: zinnen('Kaart van Nederland', stand, toon), legenda: [[KLEUR.b, 'bezet door Duitsland'], [KLEUR.g, 'bevrijd'], [KLEUR.x, 'buurlanden']]}),
  foto: ({id, punten: P, kies, zien}) => { const f = FOTO[id], s = Math.min(480 / f.b, 330 / f.h), b = f.b * s, h = f.h * s;
    return {vast: `<rect width="480" height="330" fill="#eceae6"/><image href="beeld/${f.bestand}" x="${n1((480 - b) / 2)}" y="${n1((330 - h) / 2)}" width="${n1(b)}" height="${n1(h)}"/>` + (P && PUNT[id] ? punten({x: (480 - b) / 2, y: (330 - h) / 2, b, h}, PUNT[id], kies, zien) : ''), label: `Foto: ${f.alt}`, legenda: [['transparent', `Maker: ${f.maker}. Licentie: ${f.licentie}`]]}; },
  /* 60 vakjes: 15 miljoen soldaten en 45 miljoen burgers (National WWII Museum, afgerond). */
  doden: () => ({vast: T(20, 30, 'Doden in de Tweede Wereldoorlog', {m: 18, dik: true}) + [...Array(60).keys()].map(i => { const x = 20 + (i % 15) * 29.5, y = 74 + Math.floor(i / 15) * 29.5 + (i > 14 ? 44 : 0); return R(x, y, 25, 25, i < 15 ? GRIJS : VAK) + (i < 15 ? '' : `<path d="M${x + 5} ${y + 20}L${x + 20} ${y + 5}" stroke="#fff" stroke-width="2"/>`); }).join('') + T(20, 64, 'Soldaten: ongeveer 15 miljoen', {m: 16}) + T(20, 137, 'Burgers: ongeveer 45 miljoen', {m: 16}) + T(20, 262, 'Eén vakje is een miljoen mensen.', {m: 16, k: GRIJS}) + T(20, 284, 'Andere schattingen komen hoger uit.', {m: 16, k: GRIJS}),
    label: 'Zestig vakjes, elk voor een miljoen doden. Vijftien vakjes zijn soldaten, vijfenveertig vakjes zijn burgers.', legenda: [[GRIJS, 'soldaten'], [VAK, 'burgers (vakjes met een streep)']]}),
  rechtsstaat({dicht}) {
    const L = [['Parlement', 'maakt wetten', 'komt niet meer bijeen'], ['Partijen', 'je kunt kiezen', 'alleen de NSB'], ['Kranten', 'schrijven vrij', 'censuur'], ['Rechters', 'onafhankelijk', 'onder druk'], ['Burgers', 'gelijke rechten', 'Joden: steeds minder']];
    return {vast: R(8, 8, 464, 314, '#fff', '#d8dee8', 8) + T(120, 36, 'Vóór mei 1940', {m: 16, dik: true}) + T(292, 36, dicht ? 'Daarna: ?' : 'Tijdens de bezetting', {m: 16, dik: true, k: VAK}) + L.map(([a, v, n], i) => { const y = 78 + i * 50; return `<path d="M20 ${y - 26}H460" stroke="#d8dee8"/>` + T(20, y, a, {m: 16, dik: true}) + T(120, y, v, {m: 16}) + (dicht ? '' : T(292, y, n, {m: 16, k: VAK})); }).join(''),
      label: `Vóór mei 1940: ${L.map(x => x[0].toLowerCase() + ' ' + x[1]).join(', ')}.${dicht ? '' : ` Tijdens de bezetting: ${L.map(x => x[0].toLowerCase() + ' ' + x[2]).join(', ')}.`}`};
  },
  kampen({dicht, klik}) {
    const s = 3, dx = -372, dy = -232, P = id => [M.P_EUROPA[id][0] * s + dx, M.P_EUROPA[id][1] * s + dy], W = P('Westerbork');
    const D = [['Bergen', 'ongeveer 3.750', 8, -44], ['Theresienstadt', 'ongeveer 4.900', -118, 10], ['Auschwitz', 'meer dan 60.000', -30, 12], ['Sobibor', 'ruim 34.000', -60, -50]];
    return {vast: zee + `<g transform="translate(${dx} ${dy}) scale(${s})">${land(M.EUROPA, 5)}</g>` + D.map(([id]) => { const [x, y] = P(id); return `<path d="M${n1(W[0])} ${n1(W[1])}L${n1(x)} ${n1(y)}" stroke="${INKT}" stroke-width="2" stroke-dasharray="5 5" opacity=".75"/>`; }).join('') + D.map(([id, t, ox, oy]) => { const [x, y] = P(id); return `<circle cx="${n1(x)}" cy="${n1(y)}" r="5" fill="${INKT}" stroke="#fff" stroke-width="1.5"/>` + kaart(x + ox, y + oy + (dicht && oy < 0 ? 16 : 0), NAAM[id] || id, dicht ? '' : t); }).join('') + `<circle cx="${n1(W[0])}" cy="${n1(W[1])}" r="6" fill="${VAK}" stroke="#fff" stroke-width="2"/>` + kaart(6, W[1] + 10, 'Westerbork') + bordje('Weggevoerd uit Nederland, 1942–1944') + kaart(6, 304, 'Stippellijn: van waar naar waar. Geen spoorlijn.') + (klik ? [...D, ['Westerbork', 'x', 6 - W[0], 10]].map(([id, t, ox, oy]) => { const [x, y] = P(id), t1 = NAAM[id] || id; return `<rect x="${n1(x + ox - 3)}" y="${n1(y + oy - 3)}" width="${n1(Math.max(breed(t1), id === 'Westerbork' ? 0 : breed(t) - 4) + 6)}" height="44" fill="transparent" data-klik="${id}" role="button" tabindex="0" aria-label="${t1}"/>`; }).join('') : ''),
      label: `Kaart met kamp Westerbork en vier kampen waar mensen heen werden gebracht: ${D.map(([id, t]) => (NAAM[id] || id) + (dicht ? '' : ' ' + t)).join(', ')}.`, legenda: [LEG.d, LEG.b]};
  },
  onderduik: () => ({vast: T(20, 34, 'Joodse onderduikers in Nederland', {m: 18, dik: true}) + T(20, 60, 'Elke stip staat voor duizend mensen.', {m: 16, k: GRIJS}) + [...Array(25).keys()].map(i => { const x = 48 + (i % 9) * 48, y = 100 + Math.floor(i / 9) * 48; return i < 8 ? `<circle cx="${x}" cy="${y}" r="16" fill="${GRIJS}"/><path d="M${x - 7} ${y - 7}l14 14m0 -14l-14 14" stroke="#fff" stroke-width="3"/>` : `<circle cx="${x}" cy="${y}" r="15" fill="#fff" stroke="${VAK}" stroke-width="3"/>`; }).join('') + T(20, 262, '✕ ongeveer 8.000 mensen werden gevonden', {m: 16}) + T(20, 286, '○ ongeveer 17.000 mensen werden niet gevonden', {m: 16}),
    label: 'Vijfentwintig stippen, elk voor duizend Joodse onderduikers. Acht stippen hebben een kruis: ongeveer 8.000 mensen werden gevonden.'}),
  keuzes({i}) {
    const V = [['Collaboratie', 'uit jezelf meewerken'], ['Aanpassing', 'gewoon doorleven'], ['Verzet', 'de bezetter tegenwerken']], x = [8, 164, 320], aan = {0: 1, 1: 0}[i];
    let t = V.map(([a, b], k) => R(x[k], 12, 152, 92, k === aan ? VAK : LICHT, VAK, 8, 2) + T(x[k] + 76, 42, a, {m: 17, a: 'middle', dik: true, k: k === aan ? '#fff' : INKT}) + regels(b, 16).map((r, j) => T(x[k] + 76, 66 + j * 19, r, {a: 'middle', k: k === aan ? '#fff' : INKT})).join('')).join('');
    const VB = {0: ['Je gaat naar je werk.', 'Je zorgt voor eten voor je gezin.', 'Je vult in wat de bezetter vraagt.', 'Je praat er liever niet over.'], 1: ['Je wordt lid van de NSB.', 'Je vecht bij de Waffen-SS.', 'Je verraadt onderduikers voor geld.', 'Je verdient graag aan Duitse bunkers.']}[i];
    if (VB) t += T(16, 140, 'Voorbeelden', {m: 17, dik: true}) + VB.map((r, k) => T(16, 170 + k * 27, '• ' + r, {m: 17})).join('') + (i === 0 ? '' : '');
    if (i === 2) t += T(16, 136, 'Eén ambtenaar, drie momenten (bedacht voorbeeld)', {m: 16, dik: true}) + [[1, '1941', 'geeft lijsten met namen door'], [1, '1942', 'zwijgt over een vals bewijs'], [2, '1943', 'verbergt een onderduiker']].map(([k, j, r], n) => { const X = [84, 240, 396][n]; return `<circle cx="${X}" cy="172" r="10" fill="${VAK}"/>` + (n < 2 ? `<path d="M${X + 14} 172H${X + 142}" stroke="${VAK}" stroke-width="3"/>` : '') + T(X, 206, j, {m: 17, a: 'middle', dik: true}) + regels(r, 17).map((q, z) => T(X, 230 + z * 19, q, {a: 'middle'})).join(''); }).join('') + T(16, 312, 'Wat zou jij van elk moment vinden?', {m: 16, k: GRIJS});
    return {vast: '<rect width="480" height="330" fill="#fff"/>' + t, label: 'Drie vakken naast elkaar: collaboratie, aanpassing en verzet.' + (VB ? ` Voorbeelden van ${V[aan][0].toLowerCase()}: ${VB.join(' ')}` : i === 2 ? ' Een bedacht voorbeeld: een ambtenaar geeft in 1941 lijsten door, zwijgt in 1942 over een vals bewijs en verbergt in 1943 een onderduiker.' : '')};
  },
  rantsoen({m}) {
    const y0 = 262, H = k => k * .088, ref = y0 - H(2000);
    return {vast: T(12, 26, 'Eten op de bon in het westen, per dag', {m: 17, dik: true}) + `<path d="M20 ${ref}H468" stroke="${INKT}" stroke-width="2" stroke-dasharray="7 5"/>` + T(20, ref - 8, 'nodig: 2.000 kcal voor een vrouw, 2.500 voor een man', {m: 15}) + RANTSOEN.map(([t, k], i) => { const x = 28 + i * 90, toon = m === undefined || i <= m; return toon ? R(x, y0 - H(k), 60, H(k), i === m ? VAK : KLEUR.b, VAK, 2) + T(x + 30, k > 1800 ? y0 - H(k) + 22 : y0 - H(k) - 7, k.toLocaleString('nl-NL'), {a: 'middle', dik: true, halo: k < 1800}) + '' : ''; }).join('') + `<path d="M20 ${y0}H468" stroke="${INKT}" stroke-width="2"/>` + RANTSOEN.map(([t], i) => regels(t, 11).map((r, j) => T(58 + i * 90, y0 + 18 + j * 16, r, {m: 14, a: 'middle'})).join('')).join(''),
      label: `Staafgrafiek van het eten op de bon per dag: ${RANTSOEN.slice(0, (m ?? 4) + 1).map(([t, k]) => `${t} ${k} kilocalorie`).join(', ')}. Een vrouw heeft ongeveer 2000 nodig.`};
  },
  /* De dagportie als sneetjes brood. Eén sneetje is ongeveer 80 kcal. */
  sneetjes({m}) {
    const [t, k] = RANTSOEN[m], n = Math.round(k / 80), snee = (x, y, vol) => `<path d="M${x} ${y + 30}V${y + 12}q-5 -12 10 -12h14q15 0 10 12v18z" fill="${vol ? KLEUR.b : '#fff'}" stroke="${vol ? VAK : GRIJS}" stroke-width="2"${vol ? '' : ' stroke-dasharray="4 4"'}/>`;
    return {vast: '<rect width="480" height="330" fill="#fff"/>' + T(12, 28, `${t[0].toUpperCase() + t.slice(1)}: ongeveer ${n} sneetjes per dag`, {m: 18, dik: true}) + [...Array(25).keys()].map(i => snee(26 + (i % 9) * 48, 56 + Math.floor(i / 9) * 56, i < n)).join('') + T(12, 246, `Alle bonnen samen gaven zoveel energie als ${n} sneetjes brood.`, {m: 16}) + T(12, 270, 'Gestippeld: wat een vrouw per dag nog meer nodig had.', {m: 16}) + T(12, 300, 'Eén sneetje is ongeveer 80 kcal. In het echt was het ook aardappel en biet.', {m: 14, k: GRIJS}),
      label: `Vijfentwintig sneetjes brood, samen ongeveer 2000 kilocalorie. ${t}: ${n} sneetjes zijn gekleurd, de andere zijn gestippeld.`};
  },
  maatregelen({m}) {
    const vanaf = Math.max(0, m - 5), L = MAATREGELEN.slice(vanaf, m + 1);
    return {vast: '<rect width="480" height="330" fill="#fff"/>' + T(12, 26, `Maatregel ${m + 1} van ${MAATREGELEN.length}`, {m: 17, dik: true}) + MAATREGELEN.map((_, i) => R(216 + i * 18, 13, 14, 14, i <= m ? VAK : '#fff', VAK, 2)).join('') + L.map(([d, t], i) => { const y = 46 + i * 47, nu = i === L.length - 1; return R(8, y, 464, 43, nu ? VAK : LICHT, 'none', 6) + T(16, y + 17, d, {m: 14, k: nu ? '#fff' : GRIJS, dik: true}) + T(16, y + 35, t, {m: 16, k: nu ? '#fff' : INKT, dik: nu}); }).join(''),
      label: `Maatregelen tegen Joden tot en met ${MAATREGELEN[m][0]}: ${L.map(x => x[1]).join(' ')}`};
  },
  mens({id}) {
    const [naam, wie, L] = MENSEN[id]; let y = 92;
    return {vast: '<rect width="480" height="330" fill="#fff"/>' + T(16, 34, naam, {m: 21, dik: true}) + T(16, 58, wie, {m: 16, k: GRIJS}) + L.map(([d, t], i) => { const r = regels(t, 47), q = `<circle cx="22" cy="${y - 5}" r="6" fill="${VAK}"/>${i < L.length - 1 ? `<path d="M22 ${y + 4}V${y + 16 + r.length * 20}" stroke="${VAK}" stroke-width="3"/>` : ''}` + T(40, y, d, {m: 16, dik: true, k: VAK}) + r.map((z, j) => T(40, y + 21 + j * 20, z, {m: 16})).join(''); y += 36 + r.length * 20; return q; }).join(''),
      label: `${naam}, ${wie}. ${L.map(([d, t]) => `${d}: ${t}`).join(' ')}`};
  }
};
/* Alles wat buiten het vlak valt, wordt weggeknipt. */
export const teken = B => { const uit = BEELD[B.scene](B); return {...uit, vast: `<defs><clipPath id="vlak"><rect width="480" height="330"/></clipPath></defs><g clip-path="url(#vlak)">${uit.vast}</g>`}; };
