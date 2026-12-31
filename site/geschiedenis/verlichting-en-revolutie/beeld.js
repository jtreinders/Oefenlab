/* Verlichting en Franse Revolutie – beelden: standen, brood, stemmen, salon, machten, tijdlijn, regeringen, rechten, tocht naar Moskou en bronnen. */
import {tx, lijn, INKT, ZACHT} from '../../gedeeld/tekenbouw.js';
import {foto, regels, vak, BRUIN, GEEL} from '../labbouw.js';
import {pop, POP, IC} from './poppen.js';
import {FOTO} from './fotos.js';
import {STAND, WIE, LOON, STEM, DENKER, uitslag, MACHTEN, GEVAL, MOMENT, regering, GROEP, RECHT, JAREN, TOCHT, NL} from './kern.js';

const f1 = x => (+x).toFixed(1), GROEN = '#17703f', ROOD = '#b3261e';
const klikbaar = (id, naam, inhoud, aan) => aan ? `<g data-klik="${id}" role="button" tabindex="0" aria-label="${naam}">${inhoud}</g>` : inhoud;
const kader = (x, y, b, h, aan) => `<rect x="${f1(x)}" y="${f1(y)}" width="${b}" height="${h}" rx="9" fill="${aan ? GEEL : '#fff'}" fill-opacity="${aan ? .55 : 0}" stroke="${aan ? BRUIN : 'none'}" stroke-width="3"/>`;
/** Goed, half of niet: altijd een teken én een kleur. */
const merk = (x, y, s, m = 1) => `<g transform="translate(${f1(x)} ${f1(y)}) scale(${m})"><circle r="11" fill="${s === 2 ? GROEN : s === 1 ? '#8a5a00' : ROOD}" stroke="#fff" stroke-width="2"/><path d="${s === 2 ? 'M-5 0L-1 5L6 -5' : s === 1 ? 'M-5 0H5' : 'M-4.500 -4.500L4.500 4.500M4.500 -4.500L-4.500 4.500'}" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/></g>`;

/* ---------- drie standen, met rechts honderd vakjes ---------- */
function standen(B) {
  const vakken = STAND.map((s, i) => { const y = 6 + 108 * i; return `<rect x="6" y="${y}" width="${B.toon ? 300 : 468}" height="102" rx="10" fill="${s.licht}" stroke="${s.kleur}" stroke-width="2.5"/>` + tx(16, y + 20, `${s.nr} stand: ${s.naam}`, 'start', 14.5); }).join('');
  const W = Object.entries(WIE), br = B.toon ? 74 : 112;
  const mens = W.map(([k, w]) => { const rij = W.filter(q => q[1].stand === w.stand), j = rij.findIndex(q => q[0] === k), x = (B.toon ? 156 : 240) + br * (j - (rij.length - 1) / 2), y = 102 + 108 * w.stand; return klikbaar(k, w.naam, kader(x - 30, y - 73, 60, 78, B.kies === k) + pop(k, x, y, .92), B.klik); }).join('');
  let zij = '';
  if (B.toon === 'mensen' || B.toon === 'land') { const T = B.toon === 'mensen' ? [1, 1, 98] : [10, 25, 65], kl = STAND.flatMap((s, i) => Array(T[i]).fill(s.kleur));
    zij = regels(393, 24, B.toon === 'mensen' ? 'Van elke 100 mensen' : 'Van elke 100 stukken land', 18, 'middle', 15) + kl.map((k, i) => `<rect x="${f1(318 + 15 * (i % 10))}" y="${62 + 15 * Math.floor(i / 10)}" width="13" height="13" rx="2" fill="${k}" stroke="${INKT}" stroke-width=".8"/>`).join('') + STAND.map((s, i) => `<rect x="318" y="${224 + 30 * i}" width="16" height="16" rx="3" fill="${s.kleur}" stroke="${INKT}"/>` + tx(341, 237 + 30 * i, `${s.kort}: ${T[i]}`, 'start', 14)).join(''); }
  if (B.toon === 'betalen') zij = tx(393, 24, 'Wie betaalt?', 'middle', 15) + STAND.map((s, i) => { const y = 34 + 96 * i; return `<rect x="314" y="${y}" width="160" height="90" rx="8" fill="#fff" stroke="${s.kleur}" stroke-width="2"/>` + merk(332, y + 19, [0, 1, 2][i], .85) + tx(348, y + 24, s.kort, 'start', 14) + regels(322, y + 46, ['geeft de koning af en toe een gift', 'betaalt bijna niets', 'betaalt de koning, de kerk en de heer'][i], 21, 'start', 13); }).join('');
  return {vast: vakken + zij, boven: mens, label: `De drie standen in Frankrijk. ${STAND.map(s => `${s.nr} stand, ${s.naam}: ${W.filter(q => q[1].stand === STAND.indexOf(s)).map(q => q[1].naam).join(', ')}`).join('. ')}.${B.toon === 'mensen' ? ' Van elke honderd mensen horen er ongeveer 98 bij de derde stand.' : B.toon === 'land' ? ' De kerk heeft ongeveer 10 van de 100 stukken land, de adel 25.' : ''}${B.kies ? ` Gekozen: ${WIE[B.kies].naam}.` : ''}`};
}

/* ---------- het loon van één dag in achttien munten ---------- */
function brood(B) {
  const n = B.prijs, over = LOON - n;
  const munt = Array.from({length: LOON}, (_, i) => { const x = 176 + 48 * (i % 6), y = 92 + 48 * Math.floor(i / 6), b = i < n; return `<circle cx="${x}" cy="${y}" r="19" fill="${b && !B.geheim ? '#c98d4f' : GEEL}" stroke="${INKT}" stroke-width="2"/>` + (B.geheim ? '' : b ? `<path d="M${x - 10} ${y + 5}Q${x - 11} ${y - 7} ${x} ${y - 7}T${x + 10} ${y + 5}Z" fill="#f0d9b0" stroke="${INKT}" stroke-width="1.5"/>` : ''); }).join('');
  return {vast: `<rect x="6" y="6" width="468" height="318" rx="10" fill="#fdf9ef" stroke="${INKT}" stroke-width="1.5"/>` + pop('dagloner', 70, 200, 1.9) + `<path d="M20 268Q18 226 72 226T124 268Z" fill="#c98d4f" stroke="${INKT}" stroke-width="2"/><path d="M44 240l10 14M66 234l10 16M90 238l9 14" stroke="#f0d9b0" stroke-width="3.500" stroke-linecap="round"/>` + tx(72, 294, `brood: ${n} sous`, 'middle', 16) + tx(296, 40, `Loon van één dag: ${LOON} sous`, 'middle', 17) + munt + regels(296, 248, B.geheim ? 'Hoeveel sous blijven er over?' : `${n} munten voor brood, ${over} voor al het andere: huur, brandhout, kleren, zeep`, 34, 'middle', 16),
    label: `Achttien munten: het loon van een dagloner voor één dag. Een brood van vier pond kost ${n} sous.${B.geheim ? '' : ` Er blijven ${over} munten over.`}`, legenda: B.geheim ? [] : [['#c98d4f', 'voor brood'], [GEEL, 'blijft over']]};
}

/* ---------- stemmen in de Staten-Generaal: één stip is tien afgevaardigden ---------- */
function stem(B) {
  const U = STEM.tel(B.mee), hoofd = B.wijze === 'hoofd', kv = v => v ? '#7fb08f' : '#e2a39b';
  const blok = STAND.map((s, i) => { const x = 6 + 158 * i, n = Math.round(STEM.leden[i] / 10), voor = Math.round(U.voor[i] / 10), stand = U.stand[i];
    return `<rect x="${x}" y="8" width="152" height="196" rx="10" fill="${s.licht}" stroke="${s.kleur}" stroke-width="2.500"/>` + tx(x + 76, 28, s.kort, 'middle', 15) + tx(x + 76, 46, `${STEM.leden[i]} mensen`, 'middle', 13, ZACHT)
      + Array.from({length: n}, (_, k) => `<circle cx="${x + 13 + 14 * (k % 10)}" cy="${64 + 14 * Math.floor(k / 10)}" r="5.500" fill="${B.geheim ? '#fff' : kv(k < voor)}" stroke="${INKT}" stroke-width="1.200"/>`).join('')
      + (B.geheim ? '' : hoofd ? tx(x + 76, 172, `${U.voor[i]} voor`, 'middle', 15, GROEN) + tx(x + 76, 192, `${STEM.leden[i] - U.voor[i]} tegen`, 'middle', 15, ROOD) : merk(x + 34, 178, stand ? 2 : 0, 1.2) + tx(x + 54, 184, stand ? '1 stem voor' : '1 stem tegen', 'start', 14)); }).join('');
  const voor = hoofd ? U.totaal : U.standen, som = hoofd ? STEM.som : 3, ja = voor > som / 2, X = q => 20 + 440 * q / som;
  const balk = B.geheim ? tx(240, 262, 'Gaat het voorstel door?', 'middle', 20) : `<rect x="20" y="236" width="440" height="30" fill="#e2a39b" stroke="${INKT}" stroke-width="1.500"/><rect x="20" y="236" width="${f1(440 * voor / som)}" height="30" fill="#7fb08f" stroke="${INKT}" stroke-width="1.500"/>` + lijn([[240, 226], [240, 276]], INKT, 3, 'stroke-dasharray="5 4"') + tx(240, 220, 'de helft', 'middle', 13, ZACHT) + tx(28, 257, `${voor} voor`, 'start', 15) + tx(452, 257, `${som - voor} tegen`, 'end', 15) + tx(240, 306, ja ? '✓ De adel en de kerk gaan ook belasting betalen' : '✗ Alles blijft zoals het was', 'middle', 18, ja ? GROEN : ROOD);
  return {vast: blok + balk, label: `Drie groepen afgevaardigden: ${STAND.map((s, i) => `${s.kort} ${STEM.leden[i]}`).join(', ')}. ${B.geheim ? 'De uitslag is nog niet bekend.' : `Er wordt gestemd per ${hoofd ? 'hoofd' : 'stand'}. Uitslag: ${voor} voor en ${som - voor} tegen. Het voorstel ${ja ? 'gaat door' : 'gaat niet door'}.`}`, legenda: B.geheim ? [] : [['#7fb08f', 'voor'], ['#e2a39b', 'tegen']]};
}

/* ---------- salon met vijf denkers ---------- */
function salon(B) {
  const k = B.kies && DENKER[B.kies], namen = Object.entries(DENKER);
  const kamer = `<rect width="480" height="330" fill="#f1e4d3"/><rect y="236" width="480" height="94" fill="#d6b48c"/><path d="M0 236H480" stroke="${INKT}" stroke-width="1.500"/>` + [70, 410].map(x => `<rect x="${x - 34}" y="122" width="68" height="52" fill="#b9cfdd" stroke="#8a5b33" stroke-width="5"/><path d="M${x - 30} 168Q${x - 8} 146 ${x + 6} 160T${x + 31} 152V171H${x - 31}Z" fill="#8fb56c"/>`).join('') + `<path d="M240 104V124M206 140Q240 156 274 140M206 140V130M240 150V128M274 140V130" fill="none" stroke="#c79a1c" stroke-width="4"/><path d="M206 128l-3 -8 3 -6 3 6ZM240 126l-3 -8 3 -6 3 6ZM274 128l-3 -8 3 -6 3 6Z" fill="${GEEL}" stroke="${INKT}"/>`;
  const wolk = k ? `<path d="M${k.x - 12} 92L${k.x} 154L${k.x + 12} 92" fill="#fff" stroke="${INKT}" stroke-width="2"/><rect x="8" y="8" width="464" height="88" rx="14" fill="#fff" stroke="${INKT}" stroke-width="2"/><path d="M${k.x - 10} 96H${k.x + 10}" stroke="#fff" stroke-width="5"/>` + tx(240, 30, k.naam, 'middle', 17, BRUIN) + regels(240, 54, `‘${k.zegt}’`, 54, 'middle', 16) : tx(240, 50, B.open ? 'Wie zou dit zeggen?' : 'Wie wil je horen?', 'middle', 20);
  return {vast: kamer + wolk, boven: namen.map(([id, d]) => klikbaar(id, d.naam, kader(d.x - 43, 160, 86, 156, B.kies === id) + pop(id, d.x, 292, 1.7) + tx(d.x, 312, d.kort, 'middle', 14), B.klik)).join(''),
    label: `Een kamer waarin vijf denkers praten: ${namen.map(q => q[1].naam).join(', ')}.${k ? ` ${k.naam} zegt: ${k.zegt}` : ''}`};
}

/* ---------- drie machten verdelen ---------- */
const HX = {koning: 90, parlement: 240, rechter: 390};
function macht(B) {
  const V = {wet: B.wet, uit: B.uit, recht: B.recht}, G = GEVAL[B.geval], U = B.geheim ? null : uitslag(V, B.geval);
  const wie = Object.keys(HX).map(k => { const n = Object.values(V).filter(x => x === k).length; return klikbaar(k, POP[k].naam, kader(HX[k] - 66, 108, 132, 110, B.kies === k) + pop(k, HX[k], 194, 1.1) + tx(HX[k], 212, POP[k].naam, 'middle', 14.5) + (n > 1 && !B.geheim ? tx(HX[k], 104, n === 3 ? 'alle macht!' : 'veel macht!', 'middle', 13.5, ROOD) : ''), B.klik && !B.kaarten); }).join('');
  const kaart = Object.entries(MACHTEN).map(([m, M]) => { const h = V[m], zelfde = Object.keys(MACHTEN).filter(q => V[q] === h), j = zelfde.indexOf(m), x = HX[h], y = 92 - 30 * (zelfde.length - j); return klikbaar(m, `${M.naam}: nu bij ${POP[h].naam}. Klik om te verplaatsen.`, `<rect x="${x - 68}" y="${y}" width="136" height="27" rx="7" fill="${M.kleur}" stroke="${INKT}" stroke-width="1.800"/>` + tx(x, y + 18.5, M.naam, 'middle', 14), B.kaarten); }).join('');
  return {vast: `<rect width="480" height="330" fill="#fbf7f0"/>` + (G ? `<rect x="8" y="226" width="464" height="98" rx="10" fill="#fff" stroke="${U ? U.ok ? GROEN : ROOD : INKT}" stroke-width="2.500"/>` + tx(240, 246, G.naam, 'middle', 15.5) + (U ? merk(32, 285, U.ok ? 2 : 0, 1.2) + regels(54, 270, U.tekst, 53, 'start', 14.5, INKT, 18) : regels(240, 274, G.vraag, 54, 'middle', 15)) : ''), boven: wie + kaart,
    label: `${Object.entries(MACHTEN).map(([m, M]) => `${M.naam}: ${POP[V[m]].naam}`).join('. ')}.${G ? ` ${G.naam} ${U ? U.tekst : G.vraag}` : ''}`};
}

/* ---------- tijdlijn met tien momenten ---------- */
export const SLOT = i => [5 + 94.5 * (i % 5), 24 + 72 * Math.floor(i / 5)], KAARTJE = i => [5 + 94.5 * (i % 5), 186 + 72 * Math.floor(i / 5)];
const symbool = (k, x, y, m = 1) => `<g transform="translate(${f1(x)} ${f1(y)}) scale(${m})">${IC[k]}</g>`;
function bouw(B) {
  const kaart = (m, x, y, aan, jaar) => `<g transform="translate(${f1(x)} ${f1(y)})"><rect width="91" height="68" rx="8" fill="${jaar ? '#f1dccb' : '#fff'}" stroke="${aan ? BRUIN : INKT}" stroke-width="${aan ? 4.5 : 1.8}"/>${symbool(m.ic, jaar ? 24 : 45, 18, .8)}${jaar ? tx(62, 23, m.jaar, 'middle', 14, BRUIN) : ''}${m.kort.map((w, i) => tx(45.5, 47 + 15 * i, w, 'middle', 12.5)).join('')}</g>`;
  const slots = B.leg.map((n, i) => { const [x, y] = SLOT(i); return n ? kaart(MOMENT[n - 1], x, y, false, true) : klikbaar(`plek${i + 1}`, `Plek ${i + 1}, leeg`, `<rect x="${x}" y="${y}" width="91" height="68" rx="8" fill="#eef1f5" stroke="${ZACHT}" stroke-width="1.800" stroke-dasharray="6 5"/>` + tx(x + 45.5, y + 41, i + 1, 'middle', 20, ZACHT), true); }).join('');
  const los = B.stapel.map((n, i) => { if (B.leg[n - 1]) return null; const s = B.sleep?.n === n, [x, y] = s ? [B.sleep.x - 45, B.sleep.y - 33] : KAARTJE(i), m = MOMENT[n - 1]; return [s, `<g data-sleep="k${n}" data-klik="k${n}" role="button" tabindex="0" aria-pressed="${B.kies === n}" aria-label="${m.naam}">${kaart(m, x, y, B.kies === n, false)}</g>`]; }).filter(Boolean).sort((a, b) => a[0] - b[0]).map(q => q[1]).join('');
  const klaar = B.leg.every(Boolean);
  return {vast: tx(8, 17, 'eerst', 'start', 13, ZACHT) + tx(472, 17, 'later', 'end', 13, ZACHT) + (klaar ? tx(240, 236, '✓ De tijdlijn is klaar!', 'middle', 22, GROEN) + tx(240, 264, 'Van koning naar keizer in vijftien jaar', 'middle', 16) : tx(240, 181, 'Leg de kaartjes op hun plek', 'middle', 13.5, ZACHT)), boven: slots + los,
    label: `Tien genummerde plekken. ${klaar ? 'Alle kaartjes liggen goed.' : `Er liggen ${B.leg.filter(Boolean).length} kaartjes goed.`}`};
}
/** Dezelfde tien momenten als vaste rij. kaal: alleen de datum is te zien. */
function lijst(B) {
  return {vast: tx(240, 20, B.kaal ? 'Wat gebeurde wanneer?' : 'Tien momenten op volgorde', 'middle', 16), boven: MOMENT.map((m, i) => { const x = 5 + 94.5 * (i % 5), y = 34 + 146 * Math.floor(i / 5), aan = B.kies === m.id; return klikbaar(m.id, B.kaal ? `${m.maand} ${m.jaar}` : `${m.maand} ${m.jaar}, ${m.naam}`, `<rect x="${x}" y="${y}" width="91" height="136" rx="8" fill="${aan ? GEEL : '#f1dccb'}" stroke="${aan ? BRUIN : INKT}" stroke-width="${aan ? 4.500 : 1.800}"/>` + tx(x + 45.5, y + 24, m.jaar, 'middle', 19, BRUIN) + tx(x + 45.5, y + 42, m.maand, 'middle', 13, ZACHT) + (B.kaal && !aan ? tx(x + 45.5, y + 92, '?', 'middle', 26, ZACHT) : symbool(m.ic, x + 45.5, y + 70) + m.kort.map((w, j) => tx(x + 45.5, y + 108 + 16 * j, w, 'middle', 13)).join('')), B.klik); }).join(''),
    label: `Tijdlijn van 1789 tot 1815. ${MOMENT.map(m => `${m.maand} ${m.jaar}${B.kaal ? '' : `: ${m.naam}`}`).join('; ')}.`};
}

/* ---------- wie is de baas? schuif van 1774 tot 1815 ---------- */
export const JX = j => 20 + 440 * (j - 1774) / 41, XJ = x => Math.max(1774, Math.min(1815, Math.round(1774 + 41 * (x - 20) / 440)));
function jaar(B) {
  const R = regering(B.jaar), x = JX(B.jaar), volk = (n, y = 236) => Array.from({length: n}, (_, i) => pop(['boer', 'vrouw', 'ambachtsman', 'dagloner'][i % 4], 240 + 44 * (i - (n - 1) / 2), y, .62)).join('');
  const kist = (b, h, k = '#e3b697') => `<rect x="${240 - b / 2}" y="${182 - h}" width="${b}" height="${h}" fill="${k}" stroke="${INKT}" stroke-width="2"/>`;
  const boek = '<g transform="translate(300 150) scale(1.300)">' + IC.grondwet + '</g>';
  const TEK = {koning: () => kist(120, 40) + pop('koning', 240, 142, 1.35) + volk(9), grondwet: () => kist(260, 14) + pop('koning', 170, 168, 1.1) + pop('parlement', 238, 168, 1.1) + boek + volk(9), republiek: () => kist(260, 14) + pop('parlement', 200, 168, 1.2) + `<g transform="translate(290 146) scale(1.800)">${IC.vlag}</g>` + volk(9),
    schrik: () => kist(260, 14) + pop('parlement', 180, 168, 1.2) + `<g transform="translate(290 138) scale(2)">${IC.schaduw}</g>` + volk(9), vijf: () => kist(260, 14) + [0, 1, 2, 3, 4].map(i => pop('koopman', 150 + 45 * i, 168, 1)).join('') + volk(9), consul: () => kist(120, 28) + pop('napoleon', 240, 154, 1.35) + volk(9),
    keizer: () => kist(120, 40) + pop('napoleon', 240, 142, 1.35) + `<g transform="translate(300 92) scale(1.300)">${IC.kroon}</g>` + volk(9), terug: () => kist(260, 14) + pop('koning', 200, 168, 1.2) + boek + volk(9)};
  return {vast: `<rect width="480" height="330" fill="#eef3f7"/><rect y="182" width="480" height="60" fill="#cfd9bb"/>` + tx(240, 26, B.geheim ? B.jaar : `${B.jaar}: ${R.naam}`, 'middle', 19) + TEK[R.id]() + `<rect y="244" width="480" height="86" fill="#fff"/><rect x="20" y="276" width="440" height="14" rx="4" fill="#e6dccf" stroke="${INKT}" stroke-width="1.500"/>` + [1774, 1789, 1799, 1815].map(j => lijn([[JX(j), 290], [JX(j), 298]], INKT, 1.6) + tx(JX(j), 316, j, j === 1774 ? 'start' : j === 1815 ? 'end' : 'middle', 13)).join(''),
    boven: `<g ${B.sleep ? 'data-sleep="jaar"' : ''}><rect x="${f1(x - 24)}" y="246" width="48" height="60" fill="#fff" fill-opacity="0"/><circle cx="${f1(x)}" cy="283" r="13" fill="${BRUIN}" stroke="#fff" stroke-width="3"/></g>`,
    label: `Frankrijk in ${B.jaar}.${B.geheim ? ' De vraag is wie er regeert.' : ` ${R.naam}. ${R.tekst}`}`};
}

/* ---------- voor wie geldt het? ---------- */
function gelijk(B) {
  const j = JAREN.indexOf(B.jaar), ids = Object.keys(GROEP);
  return {vast: `<rect width="480" height="330" fill="#f7f3ec"/>` + JAREN.map((q, i) => `<rect x="${24 + 110 * i}" y="8" width="102" height="28" rx="14" fill="${i === j ? BRUIN : '#fff'}" stroke="${BRUIN}" stroke-width="1.800"/>` + `<text x="${75 + 110 * i}" y="27" font-size="16" font-weight="700" text-anchor="middle" fill="${i === j ? '#fff' : BRUIN}">${q}</text>`).join(''),
    boven: ids.map((k, i) => { const rij = i < 4 ? 0 : 1, x = rij ? 90 + 150 * (i - 4) : 66 + 116 * i, y = 146 + 140 * rij, s = RECHT[k][j][0]; return klikbaar(k, `${GROEP[k]}${B.geheim ? '' : `: ${['geen gelijke rechten', 'een deel van de rechten', 'gelijke rechten'][s]}`}`, kader(x - 56, y - 100, 112, 134, B.kies === k) + pop(k, x, y, 1.15) + (B.geheim ? '' : merk(x + 34, y - 72, s, 1.1)) + regels(x, y + 16, GROEP[k], 15, 'middle', 13, INKT, 15), B.klik); }).join(''),
    label: `Zeven mensen in ${B.jaar}. ${ids.map(k => `${GROEP[k]}${B.geheim ? '' : `: ${['geen gelijke rechten', 'een deel', 'gelijke rechten'][RECHT[k][j][0]]}`}`).join('; ')}.`, legenda: B.geheim ? [] : [[GROEN, '✓ gelijke rechten'], ['#8a5a00', '– een deel'], [ROOD, '✗ niet']]};
}

/* ---------- de tocht naar Moskou; breedte van de lijn = aantal soldaten (Minard, 1869) ---------- */
const TX = l => 34 + 412 * (l - 24) / 13.6, TY = b => 150 - 62 * (b - 54.9);
function tocht(B) {
  const i = B.stap, S = TOCHT[i], br = n => Math.max(2.5, n / 422 * 62), HEEN = 4;
  const stuk = TOCHT.slice(1).map((s, j) => { const a = TOCHT[j], aan = j < i; return `<path d="M${f1(TX(a.l))} ${f1(TY(a.b))}L${f1(TX(s.l))} ${f1(TY(s.b))}" stroke="${aan ? j < HEEN ? '#d9a06a' : '#2b2f3a' : '#ddd8cf'}" stroke-width="${f1(aan ? br(s.n) : 2.5)}" ${aan ? '' : 'stroke-dasharray="4 6"'} stroke-linecap="round"/>`; });
  const stad = [['Kowno', 24, 55, 0, -42], ['Smolensk', 32, 54.8, 0, -30], ['Moskou', 37.6, 55.8, -6, -22], ['Berezina', 28.5, 54.2, 0, 26]].map(([n, l, b, dx, dy]) => `<circle cx="${f1(TX(l))}" cy="${f1(TY(b))}" r="4.500" fill="#fff" stroke="${INKT}" stroke-width="2"/>` + tx(Math.max(36, Math.min(446, TX(l) + dx)), TY(b) + dy, n, 'middle', 14)).join('');
  const k = Math.round(S.n / 10), mannen = Array.from({length: 42}, (_, q) => `<g transform="translate(${f1(18 + 21.6 * (q % 21))} ${284 + 26 * Math.floor(q / 21)})" opacity="${q < k ? 1 : .16}"><path d="M-5 0Q-5 -11 0 -11T5 0Z" fill="${q < k ? '#22406e' : '#8b95a5'}"/><circle cy="-15" r="3.600" fill="#f0c9a4"/><path d="M-7 -16Q0 -23 7 -16Z" fill="#2b2f3a"/></g>`).join('');
  return {vast: `<rect width="480" height="250" fill="${S.min ? '#e9f0f6' : '#f2eee2'}"/>` + tx(12, 24, S.maand, 'start', 17) + tx(468, 24, S.min || '', 'end', 15, '#2f5f8f') + tx(12, 46, `${B.geheim ? '?' : S.n + '.000'} soldaten`, 'start', 17, BRUIN) + stuk.slice(HEEN).join('') + stuk.slice(0, HEEN).reverse().join('') + stad + `<circle cx="${f1(TX(S.l))}" cy="${f1(TY(S.b))}" r="9" fill="${GEEL}" stroke="${INKT}" stroke-width="2.500"/>` + mannen,
    label: `Kaart van de tocht van Napoleon naar Moskou en terug. ${S.maand}, ${S.plek}: ${B.geheim ? 'hoeveel soldaten zijn er nog?' : `${S.n}.000 soldaten`}. De lijn wordt steeds dunner.`, legenda: [['#d9a06a', 'heen'], ['#2b2f3a', 'terug'], ['#22406e', 'één poppetje is 10.000 soldaten']]};
}

/* ---------- Nederland van 1780 tot 1820: even brede vakken, met jaartallen ---------- */
function nederland(B) {
  return {vast: tx(240, 24, 'Wie bestuurt Nederland?', 'middle', 17) + (B.kies ? regels(240, 292, NL.find(n => n.id === B.kies).kern, 58, 'middle', 15) : ''),
    boven: NL.map((n, i) => { const x = 5 + 94.5 * i, aan = B.kies === n.id; return klikbaar(n.id, `${n.naam}, ${n.van} tot ${n.tot}`, `<rect x="${x}" y="38" width="91" height="230" rx="8" fill="${aan ? GEEL : n.kleur}" stroke="${aan ? BRUIN : INKT}" stroke-width="${aan ? 4.5 : 1.8}"/>` + tx(x + 45.5, 60, `${n.van}–${n.tot}`, 'middle', 14, BRUIN) + pop(n.pop, x + 45.5, 172, 1.2) + n.kort.map((w, j) => tx(x + 45.5, 200 + 18 * j, w, 'middle', 13.5)).join(''), B.klik); }).join(''),
    label: `Tijdbalk van Nederland. ${NL.map(n => `${n.van} tot ${n.tot}: ${n.naam}`).join('; ')}.`};
}

/* ---------- oorzaken als stapel hout, aanleiding als vonk ---------- */
function vuur(B) {
  const hout = ['ongelijke standen', 'verlichte ideeën', 'lege schatkist', 'duur brood'], n = B.n ?? 3;
  const vlam = (x, y, m) => `<g transform="translate(${x} ${y}) scale(${m})"><path d="M0 0Q-34 -20 -20 -56Q-12 -44 -8 -48Q-10 -80 10 -96Q8 -70 22 -56Q30 -44 26 -30Q22 -8 0 0Z" fill="#e8833a" stroke="${INKT}" stroke-width="2"/><path d="M2 -2Q-16 -14 -8 -36Q-2 -30 0 -34Q4 -52 10 -56Q10 -40 16 -32Q20 -10 2 -2Z" fill="${GEEL}"/></g>`;
  return {vast: `<rect width="480" height="330" fill="#f7f3ec"/><path d="M0 292H480" stroke="${INKT}" stroke-width="2"/>` + hout.map((t, i) => `<rect x="${40 + 14 * (i % 2)}" y="${258 - 38 * i}" width="210" height="34" rx="16" fill="#b98350" stroke="${INKT}" stroke-width="2"/><circle cx="${57 + 14 * (i % 2)}" cy="${275 - 38 * i}" r="10" fill="#e6c294" stroke="${INKT}" stroke-width="1.500"/>` + tx(156 + 14 * (i % 2), 281 - 38 * i, t, 'middle', 15)).join('') + tx(146, 318, n > 1 ? 'oorzaken' : 'het hout ligt klaar', 'middle', 16, BRUIN)
      + (n > 1 ? lijn([[300, 250], [345, 188]], '#8a5b33', 6) + `<circle cx="347" cy="185" r="8" fill="${ROOD}" stroke="${INKT}" stroke-width="1.500"/>` + `<path d="M347 172v-14M360 178l11 -8M335 176l-10 -9" stroke="#e8833a" stroke-width="3" stroke-linecap="round"/>` + tx(330, 280, 'soldaten rond Parijs', 'middle', 14) + tx(330, 318, 'aanleiding', 'middle', 16, BRUIN) : '')
      + (n > 2 ? vlam(146, 148, 1.15) + tx(380, 60, '14 juli 1789', 'middle', 18) + regels(380, 84, 'de Bastille valt', 18, 'middle', 16) : ''),
    label: `Vier blokken hout zijn de oorzaken: ${hout.join(', ')}. ${n > 1 ? 'Een brandende lucifer is de aanleiding: soldaten rond Parijs.' : ''} ${n > 2 ? 'Het hout brandt: de revolutie begint.' : ''}`};
}
function bron(B) { const F = FOTO[B.f]; return foto(B.geheim ? {...F, bron: 'Kijk goed naar deze bron'} : F); }

const SCENE = {standen, brood, stem, salon, macht, bouw, lijst, jaar, gelijk, tocht, nederland, vuur, foto: bron};
export const teken = (B, niv) => SCENE[B.scene](B, niv);
