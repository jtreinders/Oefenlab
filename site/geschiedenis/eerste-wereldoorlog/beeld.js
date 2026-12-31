/* Eerste Wereldoorlog – beelden: kaart, kruitvat, wapenwedloop, loopgraaf, front, slachtoffers, neutraal Nederland en foto's.
   Blauw = Geallieerden, bruin = Centralen, in elk beeld. */
import {tx, lijn, pijl, klem, INKT, ZACHT, stip} from '../../gedeeld/tekenbouw.js';
import {kaart, opKaart, foto, regels, vak, pop, PLEK, BRUIN, BLAUW, LICHTBRUIN, LICHTBLAUW, GEEL, LAND} from '../labbouw.js';
import {FOTO, PUNT} from './fotos.js';
import {TIJD, standVan, LANDEN, DODEN, DELEN, OORZAKEN} from './kern.js';

const LEG = [[LICHTBLAUW, 'Geallieerden'], [LICHTBRUIN, 'Centralen'], [LAND, 'neutraal']];
const NAAMPLEK = {dr: [203, 152], oh: [246, 199], tr: [394, 268], fr: [124, 190], gb: [88, 118], ru: [350, 118], it: [186, 232], sr: [262, 232], be: [128, 154], nl: [146, 136], bg: [297, 238], ro: [300, 214]};
const veraf = (x, y, t, k) => vak(x, y, 92, 44, k) + tx(x + 46, y + 19, t[0], 'middle', 13) + tx(x + 46, y + 35, t[1], 'middle', 13);

function kaartbeeld(B) {
  const n = B.n ?? 0, S = B.stand || standVan(n), T = B.stand ? {d: B.kop, t: '', pijl: B.pijl} : TIJD[n], z = B.zoom || [240, 165, 1], kleur = {};
  if (!B.geheim) for (const [c, k] of Object.entries(S)) kleur[c] = k === 'g' ? LICHTBLAUW : k === 'c' ? LICHTBRUIN : LAND;
  if (B.kies) kleur[B.kies] = B.geheim ? GEEL : kleur[B.kies] || LAND;
  const P = c => opKaart(NAAMPLEK[c], z), toon = B.namen || ['dr', 'oh', 'tr', 'fr', 'gb', 'ru'], nieuw = !B.geheim && T.nieuw || [];
  const namen = [...new Set([...toon, ...(B.namen ? [] : nieuw)])].filter(c => NAAMPLEK[c]).map(c => { const [x, y] = P(c), t = LANDEN[c].kaart || LANDEN[c].naam; return Array.isArray(t) ? t.map((q, i) => tx(x, y + i * 14, q, 'middle', 13)).join('') : tx(x, y, t, 'middle', 13); }).join('');
  const sar = B.sarajevo || T.id === 'moord' ? (([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="${INKT}"/>` + tx(x - 8, y + 18, 'Sarajevo', 'middle', 13))(opKaart(PLEK.Sarajevo, z)) : '';
  const vs = S.vs && !B.geheim ? veraf(4, 180, ['Verenigde', 'Staten'], LICHTBLAUW) : '';
  const los = !B.geheim && T.pijl?.length ? t => { const u = klem((t % 4) / 1.6, 0, 1); return T.pijl.map(([a, b]) => { const [x, y] = Array.isArray(a) ? opKaart(a, z) : P(a), [p, q] = P(b); return pijl(x, y - 14, (p - x) * u, (q - y) * u, INKT, 5); }).join(''); } : null;
  const groter = B.klik && z[2] < 3 ? ['be', 'sr', 'nl'].map(c => { const [x, y] = P(c); return `<circle cx="${x.toFixed(1)}" cy="${(y - 5).toFixed(1)}" r="10" fill="transparent" data-klik="${c}" aria-hidden="true"/>`; }).join('') : '';   // kleine landen zijn lastig te raken
  return {
    vast: kaart({kleur, zoom: z, naam: Object.fromEntries(Object.entries(LANDEN).map(([c, l]) => [c, l.naam])), klik: B.klik}) + (B.kies === 'vs' && B.geheim ? veraf(4, 180, ['Verenigde', 'Staten'], GEEL) : '') + groter,
    los, eind: 2, boven: `<g pointer-events="none">${vs}${B.zonderNaam ? '' : namen}${sar}${B.titel === false ? '' : vak(4, 4, 168, 28, '#fff') + tx(88, 23, B.kop || T.d, 'middle', 15)}</g>`,
    label: B.geheim ? `Kaart van Europa in 1914.${B.kies ? ` Eén land is geel: ${B.kies === 'vs' ? 'een land buiten Europa' : LANDEN[B.kies].waar}.` : ''}` : `Kaart van Europa, ${T.d}. ${T.t} Geallieerden: ${lijst(S, 'g')}. Centralen: ${lijst(S, 'c')}.`,
    legenda: B.geheim ? [[GEEL, 'het land van de vraag']] : LEG
  };
}
const lijst = (S, k) => Object.entries(S).filter(([, x]) => x === k).map(([c]) => LANDEN[c]?.naam).filter(Boolean).join(', ') || 'nog niet in oorlog';

/* Een kruitvat: de oorzaken zijn het kruit, de aanleiding is de vonk. */
function kruitvat(B) {
  const L = OORZAKEN.slice(0, 4).filter(o => !B.basis || o.id !== 'imperialisme'), n = B.n ?? L.length, h = 172 / L.length;
  const lagen = L.map((o, i) => i < n ? `<rect x="134" y="${(280 - (i + 1) * h).toFixed(1)}" width="212" height="${h.toFixed(1)}" fill="${i % 2 ? '#edcdb4' : LICHTBRUIN}" stroke="${INKT}" stroke-width="1.5"/>` + tx(240, 280 - (i + .5) * h + 5, o.naam, 'middle', 16) : '').join('');
  const vonk = t => { if (!B.vonk) return ''; const u = klem((t % 6) / 3, 0, 1), x = 396 - 106 * u, y = 46 + 50 * u; return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${((t * 90) % 360).toFixed(0)})"><path d="M0-13L4-4L13 0L4 4L0 13L-4 4L-13 0L-4-4Z" fill="${GEEL}" stroke="${BRUIN}" stroke-width="2"/></g>`; };
  return {vast: `<path d="M130 104Q112 192 130 284H350Q368 192 350 104Z" fill="#fff" stroke="${INKT}" stroke-width="3"/>${lagen}<path d="M120 140H360M120 250H360" stroke="${ZACHT}" stroke-width="3" opacity=".35"/>${lijn([[290, 104], [300, 92], [396, 46]], INKT, 3)}` + tx(240, 312, 'De oorzaken: het kruit', 'middle', 16) + (B.vonk ? tx(396, 26, 'De aanleiding: de vonk', 'middle', 15) : ''),
    los: B.vonk ? vonk : null, eind: 1.5, label: `Een kruitvat. In het vat zitten de oorzaken: ${L.slice(0, n).map(o => o.naam).join(', ')}.${B.vonk ? ' Een vonk gaat langs de lont naar het vat. De vonk is de aanleiding.' : ''}`};
}

/* Wapenwedloop: twee landen bouwen om de beurt een schip. */
function wedloop(B) {
  const schip = (x, y, k) => `<path d="M${x} ${y}h54l-8 14h-38z" fill="${k}" stroke="${INKT}" stroke-width="1.8"/><path d="M${x + 14} ${y}v-9h22v9M${x + 22} ${y - 9}v-9h7v9M${x + 36} ${y - 3}h14" fill="none" stroke="${INKT}" stroke-width="3"/>`;
  const los = t => { const n = Math.min(10, 1 + Math.floor((t % 14) / 1.1)), a = Math.ceil(n / 2), b = Math.floor(n / 2);
    return [[30, a, LICHTBLAUW], [270, b, LICHTBRUIN]].map(([x, m, k]) => Array.from({length: m}, (_, i) => schip(x + 62 * (i % 3), 118 + 56 * Math.floor(i / 3), k)).join('')).join('') + (n < 10 ? tx(n % 2 ? 360 : 120, 268, n % 2 ? '“Wij moeten er ook meer!”' : '“Dan bouwen wij er nog een!”', 'middle', 15) : tx(240, 268, 'Iedereen heeft meer wapens. Niemand voelt zich veiliger.', 'middle', 15)); };
  return {vast: `<rect y="84" width="480" height="160" fill="#eaf3fb"/>${lijn([[240, 40], [240, 244]], ZACHT, 2, stip)}` + tx(120, 50, 'Groot-Brittannië') + tx(360, 50, 'Duitsland') + tx(240, 312, 'Aantallen zijn een voorbeeld', 'middle', 13, ZACHT), los, eind: 13, label: 'Groot-Brittannië en Duitsland bouwen om de beurt een oorlogsschip. Zo groeien beide vloten steeds verder.'};
}

/* Koloniën: vierkanten op schaal, in miljoen vierkante kilometer (1914, afgerond). */
function kolonien() {
  const V = [['Groot-Brittannië', 33, LICHTBLAUW, 26], ['Frankrijk', 11, LICHTBLAUW, 232], ['Duitsland', 3, LICHTBRUIN, 374]];
  return {vast: tx(240, 28, 'Grootte van de koloniën in 1914') + V.map(([n, a, k, x]) => { const z = Math.sqrt(a) * 30; return `<rect x="${x}" y="${(262 - z).toFixed(1)}" width="${z.toFixed(1)}" height="${z.toFixed(1)}" fill="${k}" stroke="${INKT}" stroke-width="2"/>` + tx(x + z / 2, 284, n, 'middle', 15) + tx(x + z / 2, 304, `${a} miljoen km²`, 'middle', 13, ZACHT); }).join(''), label: 'Drie vierkanten op schaal. De Britse koloniën zijn ongeveer 33 miljoen vierkante kilometer, de Franse 11 miljoen en de Duitse 3 miljoen.'};
}

/* Doorsnede van het front. De onderdelen zijn aan te klikken in Vrij proberen. */
function loopgraaf(B) {
  const K = B.kies, vlakBij = {loopgraaf: [82, 176, 48, 86], schuilplaats: [10, 226, 78, 58], mitrailleur: [70, 144, 66, 38], prikkeldraad: [146, 148, 62, 34], niemandsland: [208, 120, 74, 64], artillerie: [4, 120, 66, 60]};
  const draad = x => `<g stroke="${INKT}" stroke-width="1.6" fill="none"><path d="M${x} 180V152M${x + 26} 180V152M${x + 52} 180V152" stroke-width="3"/><path d="M${x - 4} 176Q${x + 13} 146 ${x + 26} 172T${x + 56} 158M${x - 4} 160Q${x + 13} 184 ${x + 26} 156T${x + 56} 174"/></g>`;
  const kant = (s, k) => `<g transform="${s ? 'translate(480 0) scale(-1 1)' : ''}"><path d="M14 176l34-22 5 7-32 20z" fill="${ZACHT}" stroke="${INKT}" stroke-width="2"/><circle cx="26" cy="176" r="9" fill="#fff" stroke="${INKT}" stroke-width="3"/>${pop(104, 252, k, .95)}<path d="M108 166l26-6" stroke="${INKT}" stroke-width="5"/><path d="M112 164l-5 14M112 164l6 14" stroke="${INKT}" stroke-width="2.5"/>${pop(44, 279, k, .7)}${draad(150)}</g>`;
  const los = t => { const u = (t % 5) / 2.2; if (u > 1) return u < 1.5 ? `<path d="M236 180l-12-20 14 8 4-18 6 18 14-8-12 20z" fill="${GEEL}" stroke="${INKT}" stroke-width="1.5"/>` : ''; const x = 52 + 192 * u, y = 156 - 400 * u * (1 - u) * .32 + 22 * u; return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="5" fill="${INKT}"/>`; };
  const pl = K && !B.geheim && vlakBij[K], knop = B.klik ? Object.entries(vlakBij).map(([n, [x, y, b, h]]) => `<rect x="${x}" y="${y}" width="${b}" height="${h}" fill="transparent" data-klik="${n}" role="button" tabindex="0" aria-label="${DELEN[n].naam}"/>`).join('') : '';
  const wijs = B.geheim && K ? vlakBij[K] : pl;
  return {vast: `<rect width="480" height="330" fill="#f3f6f8"/><path d="M0 182H86V262H126V182H354V262H394V182H480V330H0Z" fill="#c9a983" stroke="${INKT}" stroke-width="2.5"/><path d="M86 236H22V282H86" fill="#5b4a3a" stroke="${INKT}" stroke-width="2"/><path d="M394 236H458V282H394" fill="#5b4a3a" stroke="${INKT}" stroke-width="2"/><path d="M226 182q14 16 28 0M286 182q9 10 18 0" fill="#a98a66" stroke="${INKT}" stroke-width="2"/>${kant(false, LICHTBLAUW)}${kant(true, LICHTBRUIN)}`
      + (B.namen === false ? '' : tx(106, 42, 'Geallieerden') + tx(374, 42, 'Duitsers')),
    los, eind: 1.1, boven: (wijs ? `<rect x="${wijs[0]}" y="${wijs[1]}" width="${wijs[2]}" height="${wijs[3]}" rx="8" fill="none" stroke="${INKT}" stroke-width="4" stroke-dasharray="${B.geheim ? '8 6' : 'none'}"/>` : '') + (pl ? tx(240, 100, DELEN[K].naam, 'middle', 20) : '') + knop,
    label: `Doorsnede van het front. Links en rechts ligt een loopgraaf, met daarachter kanonnen. Ertussen liggen prikkeldraad en een strook kapotte grond.${K && !B.geheim ? ` Aangewezen: ${DELEN[K].naam}.` : ''}`, legenda: LEG.slice(0, 2)};
}

/* West-Europa: het plan van 1914 en het front dat daarna ontstond (vereenvoudigd). */
const FRONT = [[138.5, 151.9], [139.5, 155.2], [138, 161.8], [137.8, 168.5], [141.3, 170.3], [145.4, 172.3], [154.1, 174.1], [154.1, 177.4], [158.2, 177.6], [163.6, 186.4], [163.8, 192.6]], ZW = [148, 171, 6.2];
function front(B) {
  const z = ZW, q = p => opKaart(p, z), plan = [[166, 156], [156, 157], [146, 157.5], [134, 163], [127, 171], [128, 179], [135, 182.5], [143, 181]].map(q), F = FRONT.map(q);
  const deel = u => { const L = plan.slice(1).map((p, i) => Math.hypot(p[0] - plan[i][0], p[1] - plan[i][1])), tot = L.reduce((a, b) => a + b, 0) * u; let s = 0; const uit = [plan[0]]; for (let i = 0; i < L.length; i++) { if (s + L[i] >= tot) { const f = (tot - s) / L[i]; uit.push([plan[i][0] + f * (plan[i + 1][0] - plan[i][0]), plan[i][1] + f * (plan[i + 1][1] - plan[i][1])]); break; } s += L[i]; uit.push(plan[i + 1]); } return uit; };
  const los = B.plan ? t => { const p = deel(klem((t % 7) / 4, .02, 1)), [a, b] = p.slice(-2), l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return lijn(p, BRUIN, 7) + pijl(b[0] - 14 * (b[0] - a[0]) / l, b[1] - 14 * (b[1] - a[1]) / l, 22 * (b[0] - a[0]) / l, 22 * (b[1] - a[1]) / l, BRUIN, 7); } : null;
  const plek = (n, p, a = 'middle', dx = 0, dy = -9) => { const [x, y] = q(p); return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4.5" fill="${INKT}"/>` + tx(x + dx, y + dy, n, a, 13); };
  return {vast: kaart({zoom: z, kleur: {fr: LICHTBLAUW, gb: LICHTBLAUW, be: LICHTBLAUW, dr: LICHTBRUIN}}), los, eind: 4.5,
    boven: (B.linie ? lijn(F, INKT, 6) + lijn(F, GEEL, 2.5, 'stroke-dasharray="7 6"') : '') + plek('Parijs', PLEK.Parijs, 'middle', -4, 20) + (B.linie ? plek('Verdun', PLEK.Verdun, 'start', 9, 14) + plek('Ieper', PLEK.Ieper, 'end', -10, 5) : '') + tx(332, 34, 'Nederland', 'middle', 14) + tx(...q([150, 156.6]), 'België', 'middle', 14) + tx(350, 150, 'Duitsland', 'middle', 15) + tx(180, 310, 'Frankrijk', 'middle', 15) + (B.linie ? tx(...q([146.5, 170]), 'het front', 'start', 14) : ''),
    label: B.plan ? 'Kaart van West-Europa. Een pijl gaat van Duitsland door België en met een boog om Parijs heen.' : 'Kaart van West-Europa. Het front loopt van de Belgische kust door Noord-Frankrijk naar Zwitserland.', legenda: LEG};
}

/* Eén stip = 100.000 gesneuvelde soldaten. */
function doden(B) {
  const y = i => 40 + i * 37;
  return {vast: DODEN.map(([n, c, k], i) => tx(146, y(i) + 13, n, 'end', 14, B.kies === c ? BRUIN : INKT) + Array.from({length: Math.round(k * 10)}, (_, j) => `<circle cx="${160 + 13.2 * j}" cy="${y(i) + 8}" r="5.4" fill="${['dr', 'oh', 'tr'].includes(c) ? BRUIN : BLAUW}"/>`).join('') + (B.geheim ? '' : tx(160 + 13.2 * Math.round(k * 10), y(i) + 13, String(k).replace('.', ',') + (k >= 1 ? ' miljoen' : ' mln'), 'start', 13))).join('') + tx(240, 22, 'Eén stip is ongeveer 100.000 gesneuvelde soldaten', 'middle', 14), legenda: [[BLAUW, 'Geallieerden'], [BRUIN, 'Centralen']],
    label: `Stippendiagram van gesneuvelde soldaten. ${B.geheim ? '' : DODEN.map(([n, , k]) => `${n} ongeveer ${String(k).replace('.', ',')} miljoen`).join(', ')}.`};
}

/* Nederland tussen twee partijen: een weegschaal. kant: -1 (Duitsland) tot 1 (Groot-Brittannië). */
function schaal(B) {
  const brood = (x, y, vol) => `<path d="M${x} ${y}q-2-15 13-16q15 1 13 16z" fill="${vol ? '#d9a35c' : '#fff'}" stroke="${INKT}" stroke-width="1.8" ${vol ? '' : 'stroke-dasharray="3 3"'}/>`;
  const a = (B.kant || 0) * 13, c = Math.cos(a * Math.PI / 180) * 150, s = Math.sin(a * Math.PI / 180) * 150;
  const bak = (x, y, t, k) => lijn([[x, y], [x - 46, y + 62]], INKT, 2) + lijn([[x, y], [x + 46, y + 62]], INKT, 2) + `<path d="M${(x - 56).toFixed(1)} ${(y + 62).toFixed(1)}h112q-10 26-56 26t-56-26z" fill="${k}" stroke="${INKT}" stroke-width="2"/>` + tx(x, y + 52, t[0], 'middle', 14) + tx(x, y + 112, t[1], 'middle', 14);
  return {vast: lijn([[240, 94], [240, 268]], INKT, 6) + `<path d="M186 286h108l-18-20h-72z" fill="${GEEL}" stroke="${INKT}" stroke-width="2"/>` + lijn([[240 - c, 94 + -s], [240 + c, 94 + s]], INKT, 6) + bak(240 - c, 94 - s, ['handel', 'Duitsland'], LICHTBRUIN) + bak(240 + c, 94 + s, ['handel', 'Groot-Brittannië'], LICHTBLAUW) + `<circle cx="240" cy="94" r="9" fill="${GEEL}" stroke="${INKT}" stroke-width="2"/>` + tx(240, 312, B.eten !== undefined && B.kant ? 'Nederland kiest partij' : 'Nederland is neutraal', 'middle', 16) + (B.eten !== undefined ? tx(150, 34, 'eten in het land', 'end', 15) + Array.from({length: 5}, (_, i) => brood(166 + 34 * i, 36, i < B.eten)).join('') : B.gevolg ? tx(240, 34, B.gevolg, 'middle', 16, INKT) : ''),
    label: `Een weegschaal met aan de ene kant handel met Duitsland en aan de andere kant handel met Groot-Brittannië. ${B.kant ? 'De weegschaal hangt scheef.' : 'De weegschaal is in evenwicht.'} ${B.gevolg || ''}${B.eten !== undefined ? ` Voorraad eten: ${B.eten} van de 5 broden.` : ''}`};
}

/* Wie mocht stemmen? Tien poppetjes staan voor alle volwassen Nederlanders; de verdeling voor 1917 is afgerond. */
function stem() {
  const R = [['voor 1917', 3, 0], ['1917', 5, 0], ['1919', 5, 5]], y = i => 104 + i * 92;
  return {vast: tx(240, 28, 'Wie mocht stemmen in Nederland?') + R.map(([j, m, w], i) => tx(56, y(i) - 12, j, 'middle', 15) + Array.from({length: 10}, (_, k) => pop(126 + 34 * k + (k > 4 ? 14 : 0), y(i), (k < 5 ? k < m : k - 5 < w) ? BRUIN : '#fff')).join('')).join('') + tx(194, 312, 'mannen', 'middle', 14) + tx(378, 312, 'vrouwen', 'middle', 14), legenda: [[BRUIN, 'mocht stemmen'], ['#fff;border:1.5px solid #16233b', 'mocht niet stemmen']],
    label: 'Tien poppetjes: vijf mannen en vijf vrouwen. Voor 1917 mochten ongeveer drie van de vijf mannen stemmen, in 1917 alle mannen en vanaf 1919 ook alle vrouwen.'};
}

export function teken(B, niv) {
  if (B.scene === 'foto') return foto(FOTO[B.f], PUNT[B.f], B);
  return ({kaart: kaartbeeld, kruitvat: b => kruitvat({basis: niv === 'basis', ...b}), wedloop, kolonien, loopgraaf, front, doden, schaal, stem})[B.scene](B);
}
