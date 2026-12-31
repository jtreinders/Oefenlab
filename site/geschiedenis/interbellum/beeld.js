/* Interbellum en nazi-Duitsland – beelden: kaarten, straffen van Versailles, cijfers, pijlers van de democratie, vergelijking, Nederland en foto's.
   Bruin = Duitsland (of het ding waar het om gaat), blauw = de tweede partij in hetzelfde beeld. */
import {tx, lijn, pijl, klem, INKT, ZACHT} from '../../gedeeld/tekenbouw.js';
import {kaart, opKaart, foto, regels, vak, pop, PLEK, BRUIN, BLAUW, LICHTBRUIN, LICHTBLAUW, GEEL, LAND} from '../labbouw.js';
import {FOTO, PUNT} from './fotos.js';
import {STATEN, NIEUW, BROOD, WERKLOOS, STEMMEN, PIJLERS, STAP33, UITBREIDING, VERGELIJK, NSB, GULDEN, pondPrijs} from './kern.js';

const Z = [236, 160, 1.75];
const N14 = {dr: [203, 142, 'Duitsland'], oh: [245, 194, 'Oostenrijk-Hongarije'], ru: [330, 140, 'Rusland'], fr: [131, 188, 'Frankrijk'], it: [192, 234, 'Italië'], nl: [146, 136, 'Nederland'], sr: [265, 230, 'Servië']};
const N23 = {dr: [196, 148, 'Duitsland'], pl: [260, 150, 'Polen'], cs: [246, 176, 'Tsjecho-Slowakije'], at: [213, 188, 'Oostenrijk'], hu: [252, 194, 'Hongarije'], jo: [243, 222, 'Joegoslavië'], ru: [330, 140, 'Sovjet-Unie'], fr: [131, 188, 'Frankrijk'], nl: [146, 136, 'Nederland'], it: [192, 234, 'Italië'], lt: [277, 113, 'Litouwen'], lv: [283, 100, 'Letland'], ee: [285, 82, 'Estland']};
function kaartbeeld(B) {
  const j = B.jaar || 1914, N = j === 1923 ? N23 : N14, kleur = {dr: LICHTBRUIN}, z = B.zoom || Z;
  if (j === 1923 && B.nieuw !== false) for (const c of NIEUW) kleur[c] = GEEL;
  const kies = j === 1923 && B.kies === 'oh' ? null : j === 1914 && ['pl', 'at', 'cs'].includes(B.kies) ? null : B.kies === 'ru' && j === 1923 ? 'su' : B.kies;
  if (kies && kies !== 'dr') kleur[kies] = LICHTBLAUW;
  const naam = Object.fromEntries(Object.entries(STATEN).map(([c, s]) => [c === 'ru' && j === 1923 ? 'su' : c, s.naam]));
  return {vast: kaart({jaar: j, zoom: z, kleur, klik: B.klik, naam}),
    boven: `<g pointer-events="none">${Object.values(N).map(([x, y, t]) => { const [p, q] = opKaart([x, y], z); return tx(p, q, t, 'middle', 13); }).join('')}${vak(4, 4, 84, 30) + tx(46, 25, String(j), 'middle', 18)}</g>`,
    label: j === 1923 ? 'Kaart van Europa in 1923. Tussen Duitsland en de Sovjet-Unie liggen nieuwe staten: Finland, Estland, Letland, Litouwen, Polen, Tsjecho-Slowakije, Oostenrijk, Hongarije en Joegoslavië.' : 'Kaart van Europa in 1914. In het midden en oosten liggen drie grote rijken: Duitsland, Oostenrijk-Hongarije en Rusland.',
    legenda: [[LICHTBRUIN, 'Duitsland'], ...(j === 1923 && B.nieuw !== false ? [[GEEL, 'nieuwe staten']] : []), ...(kies && kies !== 'dr' ? [[LICHTBLAUW, 'gekozen land']] : [])]};
}

const PUNTEN = [['Schuld', 'Duitsland krijgt de schuld van de oorlog.'], ['Herstelbetalingen', 'Duitsland moet heel veel geld betalen.'], ['Gebied afstaan', 'Ongeveer 13% van het land gaat weg.'], ['Klein leger', 'Hoogstens 100.000 soldaten.'], ['Rijnland zonder leger', 'Geen Duitse soldaten bij Frankrijk.']];
function straf(B, niv) {
  const L = PUNTEN.filter((_, i) => i < 4 || niv !== 'basis' || B.alleen === 4), n = B.n ?? 5;
  return {vast: vak(40, 6, 400, 318, '#fffdf6') + tx(240, 34, 'Verdrag van Versailles, 1919', 'middle', 18) + lijn([[60, 46], [420, 46]], ZACHT, 1.5) + L.map(([k, t], i) => { const y = 58 + i * 53, aan = B.alleen === undefined || B.alleen === i; return `<g opacity="${aan ? 1 : .3}">` + `<circle cx="74" cy="${y + 18}" r="14" fill="${LICHTBRUIN}" stroke="${INKT}" stroke-width="1.8"/>` + tx(74, y + 24, i + 1, 'middle', 16) + tx(100, y + 14, k, 'start', 16) + tx(100, y + 34, t, 'start', 14, ZACHT) + '</g>'; }).join(''),
    label: `Het Verdrag van Versailles met ${L.length} straffen: ${L.map(([k, t]) => `${k}: ${t}`).join(' ')}`};
}

/* Volkenbond: landen rond een tafel. */
function bond() {
  const L = ['Groot-Brittannië', 'Frankrijk', 'Italië', 'Nederland', 'Japan', 'België'];
  return {vast: `<ellipse cx="240" cy="176" rx="128" ry="56" fill="${LICHTBRUIN}" stroke="${INKT}" stroke-width="2.5"/>` + tx(240, 172, 'Volkenbond') + tx(240, 192, 'eerst praten, niet vechten', 'middle', 13) + L.map((t, i) => { const h = Math.PI * (i / 3 + 1 / 6), x = 240 + 178 * Math.cos(h), y = 172 - 104 * Math.sin(h); return pop(x, y + 16, BLAUW) + tx(x, y + 34, t, 'middle', 13); }).join('') + vak(8, 4, 168, 48, '#fff', ZACHT, 'stroke-dasharray="6 5"') + tx(92, 24, 'Verenigde Staten:', 'middle', 13) + tx(92, 42, 'geen lid', 'middle', 13),
    label: 'Zes landen zitten rond een tafel: de Volkenbond. De Verenigde Staten staan erbuiten.'};
}

/* Zo werkt een parlementaire democratie. */
function democratie(B) {
  const los = t => { const u = (t % 6) / 2, k = Math.floor(u), f = klem((u - k) * 1.3, 0, 1); return [[[132, 236], [180, 168]], [[238, 122], [300, 90]], [[300, 128], [238, 162]]].map(([a, b], i) => i === k ? pijl(a[0], a[1], (b[0] - a[0]) * f, (b[1] - a[1]) * f, BRUIN, 6) : '').join(''); };
  return {vast: Array.from({length: 5}, (_, i) => pop(40 + 24 * i, 286, i % 2 ? BRUIN : BLAUW)).join('') + tx(88, 312, B.nl ? 'mannen én vrouwen' : 'burgers') + vak(116, 118, 122, 48, LICHTBRUIN) + tx(177, 147, 'parlement') + vak(302, 76, 130, 48, LICHTBLAUW) + tx(367, 105, 'regering') + tx(52, 200, 'kiezen', 'middle', 14) + tx(236, 88, 'steunt', 'middle', 14) + tx(318, 160, 'controleert', 'middle', 14) + (B.nl ? tx(240, 30, 'Nederland sinds 1919', 'middle', 18) : tx(240, 30, 'Parlementaire democratie', 'middle', 18)) + lijn([[132, 236], [180, 168]], ZACHT, 2) + lijn([[238, 122], [300, 90]], ZACHT, 2) + lijn([[300, 128], [238, 162]], ZACHT, 2),
    los, eind: 1.6, label: 'Schema: burgers kiezen het parlement. Het parlement steunt en controleert de regering.'};
}

/* Broodprijs: de wagen met geld wordt steeds voller. */
function brood(B) {
  const n = B.n ?? 0, [d, , t] = BROOD[n], stapel = [1, 4, 10, 20, 34, 52][n];
  return {vast: tx(240, 32, d, 'middle', 19) + `<path d="M36 236Q30 170 92 164Q154 170 148 236Z" fill="#d9a35c" stroke="${INKT}" stroke-width="2.5"/><path d="M66 182l12 20M88 178l12 20M110 182l12 20" stroke="${INKT}" stroke-width="2.5"/>` + tx(92, 262, 'één brood') + `<path d="M206 250l-14-66M192 184h210l-26 66H206z" fill="#fff" stroke="${INKT}" stroke-width="3"/><circle cx="232" cy="268" r="17" fill="#fff" stroke="${INKT}" stroke-width="4"/><circle cx="352" cy="268" r="17" fill="#fff" stroke="${INKT}" stroke-width="4"/>` + Array.from({length: stapel}, (_, i) => `<rect x="${204 + 23.5 * (i % 8)}" y="${172 - 15 * Math.floor(i / 8)}" width="22" height="11" rx="2" fill="${GEEL}" stroke="${INKT}" stroke-width="1.2"/>`).join('') + tx(240, 314, `Prijs: ${t}`, 'middle', 21, BRUIN),
    label: `Een brood kost in ${d} in Berlijn ${t}. De wagen met geld ernaast wordt steeds voller. De hoeveelheid geld is niet op schaal.`};
}

/* Twee grafieken onder elkaar: werklozen per jaar en stemmen bij verkiezingen. */
function stemmen(B) {
  const n = B.n ?? 4, tot = STEMMEN[n], X = j => 96 + (j - 1928) * 66, eind = Math.floor(tot[1] + .6);
  const w = Object.entries(WERKLOOS).map(([j, m]) => (+j <= eind ? `<rect x="${X(+j) - 17}" y="${(140 - m * 16).toFixed(1)}" width="34" height="${(m * 16).toFixed(1)}" fill="${LICHTBLAUW}" stroke="${INKT}" stroke-width="1.5"/>` + tx(X(+j), 134 - m * 16, String(m).replace('.', ','), 'middle', 13) : '') + tx(X(+j), 157, j, 'middle', 13)).join('');
  const s = STEMMEN.map(([d, j, ns], i) => i > n ? '' : `<rect x="${(X(j) - 14).toFixed(1)}" y="${(298 - ns * 2.1).toFixed(1)}" width="28" height="${(ns * 2.1).toFixed(1)}" fill="${i === n ? BRUIN : LICHTBRUIN}" stroke="${INKT}" stroke-width="1.5"/>` + tx(X(j), 292 - ns * 2.1, `${ns}%`, 'middle', 13)).join('');
  return {vast: tx(10, 18, 'Werklozen in Duitsland (miljoenen)', 'start', 14) + lijn([[70, 140], [460, 140]], INKT, 2) + w + tx(10, 184, 'Stemmen op de NSDAP', 'start', 14) + lijn([[70, 298], [460, 298]], INKT, 2) + s + tx(Math.min(400, X(tot[1])), 318, tot[0], 'middle', 14),
    label: `Twee staafdiagrammen. Werklozen: ${Object.entries(WERKLOOS).filter(([j]) => +j <= eind).map(([j, m]) => `${j}: ${String(m).replace('.', ',')} miljoen`).join(', ')}. Stemmen op de NSDAP: ${STEMMEN.slice(0, n + 1).map(([d, , ns]) => `${d}: ${ns}%`).join(', ')}.`, legenda: [[LICHTBLAUW, 'werklozen'], [LICHTBRUIN, 'NSDAP']]};
}

/* Voorspel de verkiezingen: de staven zijn te verslepen. raad = [%, …] voor de vier verkiezingen na 1928; echt = laat de uitslag zien. */
export const VOORSPEL = {y0: 268, sch: 3.4, x: i => 54 + 84 * i};
function voorspel(B) {
  const {y0, sch, x} = VOORSPEL, L = STEMMEN.map((r, i) => [r[0].split(' '), i ? B.raad[i - 1] : r[2], r[2]]);
  const staaf = (X, b, p, k, e = '') => `<rect x="${X}" y="${(y0 - p * sch).toFixed(1)}" width="${b}" height="${(p * sch).toFixed(1)}" fill="${k}" stroke="${INKT}" stroke-width="1.8" ${e}/>`;
  const vast = [0, 20, 40, 60].map(p => lijn([[44, y0 - p * sch], [470, y0 - p * sch]], p ? '#c9c2b6' : INKT, p ? 1 : 2.5) + tx(38, y0 - p * sch + 5, `${p}%`, 'end', 13, ZACHT)).join('') + lijn([[44, y0 - 50 * sch], [470, y0 - 50 * sch]], ZACHT, 2, 'stroke-dasharray="7 6"') + tx(468, y0 - 50 * sch - 6, 'de helft', 'end', 13, ZACHT) + tx(240, 24, 'Stemmen op de NSDAP', 'middle', 17)
    + L.map(([[m, j], r, e], i) => tx(x(i) + 32, y0 + 20, m, 'middle', 14) + tx(x(i) + 32, y0 + 37, j, 'middle', 14) + (B.echt || !i ? (i ? staaf(x(i), 30, r, LICHTBLAUW) + tx(x(i) + 13, y0 - r * sch - 6, r, 'middle', 13) : '') + staaf(x(i) + (i ? 34 : 6), i ? 30 : 52, e, BRUIN) + tx(x(i) + (i ? 51 : 32), y0 - e * sch - 6, i ? e : `${e}%`, 'middle', 14) : '')).join('');
  const los = B.echt ? '' : L.slice(1).map(([[m, j], r], k) => { const i = k + 1, y = y0 - r * sch; return `<g data-sleep="v${i}">${staaf(x(i) + 6, 52, r, LICHTBLAUW)}<rect x="${x(i)}" y="${(y - 22).toFixed(1)}" width="64" height="44" fill="transparent"/><rect x="${x(i) + 16}" y="${(y - 4).toFixed(1)}" width="32" height="8" rx="4" fill="${GEEL}" stroke="${INKT}" stroke-width="1.6"/></g>` + tx(x(i) + 32, y - 10, `${r}%`, 'middle', 15); }).join('');
  return {vast: vast + los, label: B.echt ? `Staafdiagram met jouw voorspelling naast de uitslag. ${STEMMEN.map(([d, , e], i) => `${d}: ${i ? `jij ${B.raad[i - 1]}%, uitslag ` : ''}${e}%`).join('; ')}.` : `Staafdiagram. Mei 1928: 3%. Jouw voorspelling: ${STEMMEN.slice(1).map(([d], i) => `${d} ${B.raad[i]}%`).join(', ')}.`,
    legenda: B.echt ? [[LICHTBLAUW, 'jouw voorspelling'], [BRUIN, 'de uitslag']] : [[BRUIN, 'uitslag'], [LICHTBLAUW, 'jouw voorspelling']]};
}

/* De pijlers van de democratie vallen één voor één om. */
function pijlers(B) {
  const n = B.om ?? B.n ?? 0, weg = PIJLERS.map(([, s], i) => B.om === undefined ? s <= n : i < n), over = weg.filter(x => !x).length, zak = [0, 0, 6, 12, 22, 116][n], hel = [0, 0, -2, -3, -5, 0][n];
  const P = PIJLERS.map(([t, s], i) => { const x = 48 + 84 * i; return weg[i]
    ? `<g transform="translate(${x + 24} 262) rotate(${i % 2 ? -84 : 84})" opacity=".6"><rect x="-11" y="-74" width="22" height="74" fill="#d5d0c6" stroke="${INKT}" stroke-width="1.8"/></g>` + tx(x + 24, 288 + (i % 2) * 17, t, 'middle', 13, ZACHT)
    : `<rect x="${x + 8}" y="${120 + zak * .6}" width="32" height="${142 - zak * .6}" fill="${LICHTBRUIN}" stroke="${INKT}" stroke-width="2"/><rect x="${x + 2}" y="${112 + zak * .6}" width="44" height="10" fill="#fff" stroke="${INKT}" stroke-width="2"/>` + tx(x + 24, 288 + (i % 2) * 17, t, 'middle', 13); }).join('');
  const knop = B.klik ? PIJLERS.map(([t], i) => weg[i] ? '' : `<rect x="${50 + 84 * i}" y="112" width="44" height="152" rx="4" fill="${B.kies === i ? GEEL : 'transparent'}" fill-opacity=".45" ${B.kies === i ? `stroke="${INKT}" stroke-width="4"` : ''} data-klik="z${i}" role="button" tabindex="0" aria-label="Pijler: ${t}"/><rect x="${36 + 84 * i}" y="${276 + (i % 2) * 17}" width="72" height="16" fill="transparent" data-klik="z${i}" aria-hidden="true"/>`).join('') : B.kies === undefined || weg[B.kies] ? '' : `<rect x="${50 + 84 * B.kies}" y="112" width="44" height="152" rx="4" fill="${GEEL}" fill-opacity=".45" stroke="${INKT}" stroke-width="4"/>`;
  const dak = `<g transform="translate(240 ${108 + zak}) rotate(${hel})"><path d="M-218 0L0-56L218 0Z" fill="${n === 5 ? '#d5d0c6' : LICHTBLAUW}" stroke="${INKT}" stroke-width="2.5"/>${tx(0, -14, n === 5 ? 'dictatuur' : 'democratie', 'middle', 18)}</g>`;
  const kop = B.kop || STAP33[n].d;
  return {vast: tx(240, 26, kop, 'middle', 18) + P + dak + lijn([[16, 263], [464, 263]], INKT, 3) + knop,
    label: `Een gebouw met het woord ${n === 5 ? 'dictatuur' : 'democratie'} op het dak. ${kop}. Er staan nog ${over} van de 5 pijlers. ${weg.some(Boolean) ? `Omgevallen: ${PIJLERS.filter((_, i) => weg[i]).map(p => p[0]).join(', ')}.` : ''}`};
}

/* Uitbreiding van Duitsland op de kaart van na 1919. */
function expansie(B) {
  const U = UITBREIDING[B.n ?? 0], heeft = c => U.bij.includes(c), z = [225, 160, 2.3], kleur = {dr: LICHTBRUIN}, p = q => opKaart(q, z);
  if (heeft('at')) kleur.at = BRUIN; if (heeft('verdrag')) kleur.su = LICHTBLAUW;
  const boog = (l, k, b) => `<path d="M${l.map(q => p(q).map(x => x.toFixed(1)).join(' ')).join('L')}" fill="none" stroke="${k}" stroke-width="${b}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const N = [[196, 144, 'Duitsland'], [213, 190, 'Oostenrijk', heeft('at')], [238, 171, 'Tsjecho-Slowakije', 0], [262, 146, 'Polen', 0], [303, 140, 'Sovjet-Unie', 0], [140, 182, 'Frankrijk', 0]];
  return {vast: kaart({jaar: 1923, zoom: z, kleur}), boven: (heeft('rijn') ? boog([[166, 149], [169, 156], [168, 163], [171, 170], [168, 177]], BRUIN, 13) : '') + (heeft('sudeten') ? boog([[205, 175], [204, 168], [209, 162], [217, 158], [226, 161], [233, 165]], BRUIN, 11) : '') + (heeft('cs') ? `<path d="M${[[204, 168], [217, 158], [237, 166], [240, 172], [224, 179], [210, 179]].map(q => p(q).map(x => x.toFixed(1)).join(' ')).join('L')}Z" fill="${BRUIN}" stroke="${INKT}" stroke-width="1"/>` : '')
      + N.map(([x, y, t]) => tx(...p([x, y]), t, 'middle', 13)).join('') + (heeft('rijn') ? tx(...p([166, 163]), 'Rijnland', 'middle', 13) : '') + (heeft('sudeten') ? tx(...p([214, 156]), 'Sudetenland', 'middle', 13) : '') + vak(4, 4, 158, 30) + tx(83, 25, U.d, 'middle', 16),
    label: `Kaart van Midden-Europa, ${U.d}. ${U.t}`, legenda: [[LICHTBRUIN, 'Duitsland'], ...(U.bij.length ? [[BRUIN, 'erbij gekomen of bezet']] : []), ...(heeft('verdrag') ? [[LICHTBLAUW, 'verdrag met Duitsland']] : [])]};
}

function vergelijk(B) {
  const [k, d, s, z] = VERGELIJK[B.k ?? 0];
  return {vast: tx(240, 32, k[0].toUpperCase() + k.slice(1), 'middle', 22) + [[12, LICHTBRUIN, 'nazi-Duitsland', d], [246, LICHTBLAUW, 'Sovjet-Unie', s]].map(([x, c, t, q]) => vak(x, 50, 222, 206, '#fff') + `<rect x="${x}" y="50" width="222" height="42" rx="8" fill="${c}" stroke="${INKT}" stroke-width="2"/>` + tx(x + 111, 77, t, 'middle', 17) + regels(x + 111, 124, q, 22, 'middle', 16)).join('') + vak(140, 274, 200, 40, z ? GEEL : '#fff') + tx(240, 300, z ? '= bijna hetzelfde' : '≠ verschillend', 'middle', 17),
    label: `Vergelijking, ${k}. Nazi-Duitsland: ${d} Sovjet-Unie: ${s} ${z ? 'Dit is bijna hetzelfde.' : 'Dit is verschillend.'}`};
}

/* De dolkstootlegende naast de feiten. */
function legende(B) {
  return {vast: [[12, LICHTBRUIN, 'Het verhaal', 'Ons leger was niet verslagen. Politici en Joden hebben ons verraden.'], [246, LICHTBLAUW, 'De feiten', B.geheim ? '?' : 'Het leger was uitgeput. De generaals vroegen zelf om een wapenstilstand.']].map(([x, c, t, q]) => vak(x, 34, 222, 226, '#fff') + `<rect x="${x}" y="34" width="222" height="42" rx="8" fill="${c}" stroke="${INKT}" stroke-width="2"/>` + tx(x + 111, 61, t, 'middle', 17) + regels(x + 111, 108, q, 22, 'middle', 16)).join('') + tx(240, 294, 'Een legende is een verhaal dat niet klopt.', 'middle', 15),
    label: `Links het verhaal: ons leger was niet verslagen, politici en Joden hebben ons verraden. ${B.geheim ? 'Rechts staat een vraagteken bij de feiten.' : 'Rechts de feiten: het leger was uitgeput en de generaals vroegen zelf om een wapenstilstand.'}`};
}

/* Duitsland en Italië: fascisme en nationaalsocialisme. */
function fascisme() {
  const L = ['één sterke leider', 'nationalisme', 'tegen democratie', 'tegen communisme'];
  return {vast: `<circle cx="172" cy="172" r="138" fill="${LICHTBLAUW}" fill-opacity=".55" stroke="${INKT}" stroke-width="2"/><circle cx="308" cy="172" r="138" fill="${LICHTBRUIN}" fill-opacity=".55" stroke="${INKT}" stroke-width="2"/>` + tx(96, 100, 'fascisme', 'middle', 15) + tx(384, 100, 'nationaal-', 'middle', 15) + tx(384, 118, 'socialisme', 'middle', 15) + regels(98, 160, 'Mussolini, Italië, vanaf 1922', 12, 'middle', 14) + regels(384, 160, 'Hitler, Duitsland, rassenleer vanaf het begin', 13, 'middle', 14) + L.map((t, i) => tx(240, 132 + 28 * i, t, 'middle', 14)).join(''),
    label: `Twee cirkels die elkaar overlappen: het fascisme van Mussolini in Italië en het nationaalsocialisme van Hitler in Duitsland. In de overlap staat: ${L.join(', ')}. Alleen bij het nationaalsocialisme staat: rassenleer vanaf het begin.`};
}

function nsb() {
  return {vast: tx(240, 32, 'Stemmen op de NSB', 'middle', 18) + lijn([[70, 262], [430, 262]], INKT, 2.5) + NSB.map(([j, p, w], i) => { const x = 130 + 110 * i, h = p * 22; return `<rect x="${x - 32}" y="${262 - h}" width="64" height="${h}" fill="${LICHTBRUIN}" stroke="${INKT}" stroke-width="2"/>` + tx(x, 252 - h, `${p}%`, 'middle', 18) + tx(x, 284, j, 'middle', 16) + tx(x, 304, w, 'middle', 13, ZACHT); }).join(''),
    label: 'Staafdiagram van de NSB, afgerond: 8% in 1935 bij de provincies, 4% in 1937 bij de Tweede Kamer en 4% in 1939 bij de provincies.'};
}

function gulden(B) {
  const G = GULDEN[B.jaar || 1930], p = pondPrijs(B.jaar || 1930);
  return {vast: tx(240, 32, String(B.jaar || 1930), 'middle', 22) + `<path d="M40 200a66 30 0 0 1 132 0v28a66 30 0 0 1-132 0z" fill="#f3c64b" stroke="${INKT}" stroke-width="2.5"/><path d="M40 200a66 30 0 0 0 132 0" fill="none" stroke="${INKT}" stroke-width="2.5"/>` + tx(106, 144, 'Kaas uit Nederland') + tx(106, 284, '12 gulden', 'middle', 18) + pijl(190, 210, 66, 0, INKT, 4) + tx(222, 192, 'naar Engeland', 'middle', 13) + Array.from({length: Math.ceil(p - .05)}, (_, i) => { const deel = klem(p - i, 0, 1), x = 312 + 84 * i; return `<clipPath id="pd${i}"><rect x="${x - 38}" y="160" width="${(76 * deel).toFixed(1)}" height="80"/></clipPath><circle cx="${x}" cy="200" r="36" fill="${LICHTBLAUW}" stroke="${INKT}" stroke-width="2.5" clip-path="url(#pd${i})"/>` + (deel > .45 ? tx(x - (deel < 1 ? 17 : 0), 209, '£', 'middle', 26) : ''); }).join('') + tx(360, 144, 'Prijs voor de Brit') + tx(360, 284, `${p.toFixed(1).replace('.', ',').replace(',0', '')} pond`, 'middle', 18),
    label: `In ${B.jaar || 1930} kost een Nederlandse kaas van 12 gulden in Engeland ongeveer ${p.toFixed(1).replace('.', ',')} pond.`};
}

export function teken(B, niv) {
  if (B.scene === 'foto') return foto(FOTO[B.f], PUNT[B.f], B);
  return ({kaart: kaartbeeld, straf, bond, democratie, brood, stemmen, pijlers, expansie, vergelijk, legende, fascisme, nsb, gulden, voorspel})[B.scene](B, niv);
}
