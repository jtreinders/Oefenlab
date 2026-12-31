/* Stemrecht en grondwet – de beelden. Geen DOM. Elk beeld is 480 bij 330; bouwstenen uit gedeeld/scenebeeld.js. */
import '../../gedeeld/scenebeeld.js';
import {punten} from '../doebouw.js';
import {mag, RIJ, kenmerk, PUNT, regelVan, STAND, BEROEP, PLAATS, TELLING, kiezers, zetels, RECHTEN, BOTSING, MACHT, ZAKEN, FOTO, LIJN} from './kern.js';
const {T, P, L, R, C, G, pijl, vink, kruis, mens, kaartje, klem, glad, n1, INKT, GRIJS} = globalThis.SceneBeeld;
const VAK = '#8a4826', ORANJE = '#f4b03c', ZACHT = '#f6ebe2', STIL = '#5b6779', M = 16;
const t0 = (x, y, t, o = {}) => T(x, y, t, {m: M, halo: false, ...o});
/** Verdeelt tekst over regels van hoogstens n tekens. */
const regels = (t, n) => t.split(' ').reduce((a, w) => { const l = a.at(-1); (l + ' ' + w).trim().length <= n ? a[a.length - 1] = (l + ' ' + w).trim() : a.push(w); return a; }, ['']);
const blok = (x, y, t, n, o = {}) => regels(t, n).map((r, i) => t0(x, y + i * ((o.m || M) + 5), r, o)).join('');
const loopt = (t, a, b) => glad(klem((t - a) / (b - a)));

/* ---------- een mens met kleren die bij stand en tijd passen ---------- */
function figuur(x, y, p, {loop = 0, m = 1.25, oud = true, k = VAK} = {}) {
  const v = p.sexe === 'v', s = loop ? 24 * Math.sin(loop) : 8; let uit = mens({x, y, m, k, arm: [-s, s], been: [-s, s], haar: p.leeftijd > 50 ? '#9aa3b0' : '#4a3426'});
  if (v && oud) uit += P(`M${x - 8 * m} ${y - 34 * m}L${x - 17 * m} ${y - 5 * m}H${x + 17 * m}L${x + 8 * m} ${y - 34 * m}Z`, {k, d: 1.5});
  if (v) uit += C(x - 9 * m, y - 72 * m, 4.5 * m, {k: p.leeftijd > 50 ? '#9aa3b0' : '#4a3426', r: false});
  if (oud && !v && p.stand >= 2) uit += R(x - 7 * m, y - 91 * m, 14 * m, 14 * m, {k: INKT, r: false, rx: 1}) + R(x - 12 * m, y - 78 * m, 24 * m, 3 * m, {k: INKT, r: false, rx: 1});
  if (oud && !v && p.stand < 2) uit += P(`M${x - 9 * m} ${y - 75 * m}q${9 * m} ${-10 * m} ${18 * m} 0h${6 * m}v${3 * m}h${-24 * m}z`, {k: '#6b7280', r: INKT, d: 1});
  return uit;
}
const stembus = (x, y) => R(x - 37, y - 50, 74, 50, {k: ZACHT}) + R(x - 14, y - 45, 28, 5, {k: INKT, r: false, rx: 1}) + t0(x, y - 16, 'stembus', {m: 15});

function persoon(B) {
  const {p, jaar} = B, m = mag(p, jaar), oud = jaar === 1850 || jaar === 1900, y = 314, weg = !B.open;
  const vast = T(16, 42, jaar === 'nu' ? 'nu' : String(jaar), {m: 32, a: 'start', k: VAK, halo: false})
    + t0(104, 26, `${p.sexe === 'm' ? 'man' : 'vrouw'}, ${p.leeftijd} jaar`, {a: 'start'}) + (oud ? t0(104, 47, BEROEP[p.sexe][p.stand] + (jaar === 1850 ? ` in een ${PLAATS[p.plaats].naam}: ${STAND[p.stand].belasting} gulden` : ''), {a: 'start'}) : '')
    + L(8, y, 472, y, {d: 3}) + stembus(418, y);
  const tijd = 1.4, per = .7, klaar = tijd + m.eisen.length * per;
  const los = t => {
    const open = weg && m.stem ? loopt(t, klaar, klaar + .7) : 0, naar = weg && m.stem ? loopt(t, klaar + .7, klaar + 2.4) : 0, x = 46 + 164 * loopt(t, 0, tijd) + 150 * naar, stapt = t < tijd || naar > 0 && naar < 1;
    let s = '';
    if (weg) m.eisen.forEach((e, i) => { const v = klem((t - tijd - i * per) / .3), yy = 82 + i * 30; s += t0(44, yy + 5, e.t, {a: 'start'}) + (v > .02 ? (e.ok ? vink : kruis)(24, yy, v) : ''); });
    else s += T(270, 170, '?', {m: 60, k: VAK, halo: false});
    s += figuur(x, y, p, {loop: stapt ? t * 9 : 0, oud: jaar !== 'nu' && jaar !== 1967});
    s += R(262, y - 78, 9, 78, {k: '#6b7280'}) + G(1, R(0, -5, 84, 10, {k: ORANJE}), `translate(266 ${y - 62}) rotate(${n1(-82 * open)})`);
    if (naar >= 1) { const v = loopt(t, klaar + 2.4, klaar + 3); s += R(408, y - 76 + 26 * v, 20, 16, {k: '#fff', v: 1 - Math.max(0, v - .8) * 5}); }
    if (weg && t > klaar) s += kaartje(378, 172, m.stem ? 'mag stemmen' : 'mag niet stemmen', {m: 17, k: ZACHT, r: VAK, b: m.stem ? 134 : 172});
    return s; };
  const lbl = `${jaar}. Een ${p.sexe === 'm' ? 'man' : 'vrouw'} van ${p.leeftijd} jaar${oud ? ', ' + BEROEP[p.sexe][p.stand] : ''} loopt naar de stembus.`;
  return {vast, los, eind: 9, label: B.open ? lbl : `${lbl} ${m.eisen.map(e => `${e.t}: ${e.ok ? 'ja' : 'nee'}`).join('. ')}. ${m.stem ? 'Deze persoon mag stemmen.' : 'Deze persoon mag niet stemmen.'}`, legenda: []};
}

/* ---------- honderd volwassenen ---------- */
const poppetje = (x, y, aan) => C(x, y - 9, 4.6, {k: aan ? VAK : '#fff', r: aan ? VAK : '#7b8798', d: 1.4}) + P(`M${x - 6} ${y + 9}v-7q0 -5 6 -5t6 5v7z`, {k: aan ? VAK : '#fff', r: aan ? VAK : '#7b8798', d: 1.4});
function telling(B) {
  const T1 = TELLING.find(x => x.jaar === B.jaar), {m, v} = kiezers(T1);
  const vast = T(16, 44, String(B.jaar), {m: 34, a: 'start', k: VAK, halo: false}) + t0(464, 28, `${m + v} van de 100 volwassenen`, {a: 'end'}) + t0(464, 48, m + v === 1 ? 'mag stemmen' : 'mogen stemmen', {a: 'end'}) + t0(122, 78, '50 mannen') + t0(358, 78, '50 vrouwen') + L(240, 66, 240, 322, {r: '#b8c2d0', d: 1.5});
  const los = t => { let s = ''; for (let i = 0; i < 50; i++) { const k = i % 10, r = Math.floor(i / 10), y = 104 + r * 47; s += poppetje(23 + k * 22, y, i < m && t > .3 + i * .03) + poppetje(259 + k * 22, y, i < v && t > .3 + i * .03); } return s; };
  return {vast, los, eind: 5, label: `${B.jaar}: van 50 mannen mogen er ${m} stemmen, van 50 vrouwen ${v}.`, legenda: [[VAK, 'mag stemmen'], ['#fff;border:1.5px solid #7b8798', 'mag niet stemmen']]};
}

/* ---------- 1848: wie kiest en benoemt wie? ---------- */
const VAKKEN = {koning: [80, 40, 118, 'koning'], ministers: [80, 150, 118, 'ministers'], TK: [250, 150, 122, 'Tweede Kamer'], EK: [404, 40, 122, 'Eerste Kamer'], PS: [396, 236, 156, 'Provinciale Staten'], kiezers: [170, 304, 150, 'kiezers']};
const PIJLEN = {
  voor: [['KM', 'koning', 34, 64, 34, 126, 'benoemt', 42, 90, 'start'], ['MK', 'ministers', 126, 126, 126, 64, 'gehoorzamen', 134, 112, 'start'], ['KEK', 'koning', 142, 40, 338, 40, 'benoemt', 240, 30, 'middle'], ['kiezersPS', 'kiezers', 248, 298, 336, 262, 'kiezen, met tussenstap', 252, 322, 'start'], ['PSTK', 'PS', 344, 210, 296, 178, 'kiezen', 336, 186, 'start']],
  na: [['KM', 'koning', 80, 64, 80, 126, 'benoemt', 90, 100, 'start'], ['verantwoording', 'ministers', 142, 150, 184, 150, 'leggen uit', 164, 194, 'middle'], ['kiezersTK', 'kiezers', 186, 278, 236, 178, 'kiezen rechtstreeks', 196, 238, 'end'], ['kiezersPS', 'kiezers', 248, 298, 336, 262, 'kiezen', 306, 300, 'start'], ['PSEK', 'PS', 404, 210, 404, 66, 'kiezen', 398, 118, 'end']]
};
function bestuur(B) {
  const rij = PIJLEN[B.na ? 'na' : 'voor'], sterk = B.na ? 'TK' : 'koning', doel = {KM: 'ministers', MK: 'koning', KEK: 'EK', kiezersPS: 'PS', PSTK: 'TK', verantwoording: 'TK', kiezersTK: 'TK', PSEK: 'EK'};
  const licht = B.kies ? [B.kies, ...rij.filter(a => a[0] === B.kies).flatMap(a => [a[1], doel[a[0]]])] : [];
  let vast = t0(B.na ? 254 : 300, 92, B.na ? 'vanaf 1848' : 'vóór 1848', {m: 22, k: VAK});
  for (const [id, , x1, y1, x2, y2, t, tx, ty, a] of rij) { const l = licht.includes(id); vast += pijl(x1, y1, x2, y2, {r: l ? VAK : '#6b7280', d: l ? 5 : 3}) + t0(tx, ty, t, {a, m: 15, k: l ? VAK : INKT}); }
  for (const [id, [x, y, b, t]] of Object.entries(VAKKEN)) { const vol = id === sterk && !B.open; vast += R(x - b / 2, y - 23, b, 46, {k: vol ? VAK : ZACHT, r: licht.includes(id) ? VAK : INKT, d: licht.includes(id) ? 5 : 2, rx: 8}) + t0(x, y + 6, t, {k: vol ? '#fff' : INKT}); }
  if (B.klik) {
    if (!B.open) for (const [id, , x1, y1, x2, y2, t, tx, ty, a] of rij) { const l = t.length * 8; vast += `<g data-klik="${id}" role="button" tabindex="0" aria-label="pijl: ${t}">${`<path d="M${x1} ${y1}L${x2} ${y2}" stroke="#fff" stroke-opacity="0" stroke-width="24" pointer-events="stroke"/>`}<rect x="${a === 'start' ? tx - 4 : a === 'end' ? tx - l - 4 : tx - l / 2 - 4}" y="${ty - 18}" width="${l + 8}" height="26" fill="transparent"/></g>`; }
    for (const [id, [x, y, b, t]] of Object.entries(VAKKEN)) vast += `<rect x="${x - b / 2}" y="${y - 23}" width="${b}" height="46" rx="8" fill="transparent" data-klik="${id}" role="button" tabindex="0" aria-label="${t}"/>`;
  }
  const los = t => rij.map(([id, , x1, y1, x2, y2]) => { if (B.kies && !licht.includes(id)) return ''; const u = (t * .55) % 1; return C(x1 + (x2 - x1) * u, y1 + (y2 - y1) * u, 6, {k: ORANJE, d: 1.5}); }).join('');
  const lbl = B.na ? 'Vanaf 1848. De koning benoemt de ministers. De ministers leggen uitleg af aan de Tweede Kamer. De kiezers kiezen de Tweede Kamer en de Provinciale Staten. De Provinciale Staten kiezen de Eerste Kamer.' : 'Vóór 1848. De koning benoemt de ministers en de Eerste Kamer. De ministers gehoorzamen de koning. De kiezers kiezen met een tussenstap de Provinciale Staten, en die kiezen de Tweede Kamer.';
  return {vast, los, eind: .9, label: lbl, legenda: B.open ? [] : [[VAK, 'hier ligt de meeste macht']]};
}

/* ---------- drie machten ---------- */
const TEKEN = {
  wet: (x, y) => R(x - 17, y - 24, 34, 46, {rx: 2}) + [0, 1, 2, 3].map(i => L(x - 10, y - 13 + i * 9, x + 10 - (i === 3 ? 8 : 0), y - 13 + i * 9, {d: 2.5, r: VAK})).join(''),
  doe: (x, y) => P(`M${x - 24} ${y + 4}q0 -22 24 -22t24 22z`, {k: '#3d4d68'}) + P(`M${x - 27} ${y + 4}h54l-6 11h-42z`, {k: INKT}) + C(x, y - 6, 5, {k: ORANJE, d: 1.5}),
  recht: (x, y, h = 0) => L(x, y - 24, x, y + 18, {d: 4}) + L(x - 13, y + 19, x + 13, y + 19, {d: 4}) + L(x - 24, y - 18 + h, x + 24, y - 18 - h, {d: 3}) + [-1, 1].map(k => P(`M${x + 24 * k - 11} ${n1(y + 2 - h * k)}q11 13 22 0zM${x + 24 * k - 11} ${n1(y + 2 - h * k)}L${x + 24 * k} ${n1(y - 18 - h * k)}l11 20`, {k: ORANJE, d: 1.8})).join('')
};
const PLEK = {wet: 82, doe: 240, recht: 398};
function trias(B) {
  const Z = ZAKEN.find(z => z.id === B.zaak), ks = ['wet', 'doe', 'recht'];
  const kaart = (k, aan) => { const x = PLEK[k]; return R(x - 74, 34, 148, 146, {k: aan ? ZACHT : '#fff', r: aan ? VAK : INKT, d: aan ? 5 : 2, rx: 10}) + TEKEN[k](x, 72) + t0(x, 122, MACHT[k][0].split(' ')[0]) + t0(x, 141, 'macht') + t0(x, 167, {wet: 'maakt de wet', doe: 'voert uit', recht: 'oordeelt'}[k], {m: 15, k: STIL}); };
  const kop = B.apart ? '' : R(4, 16, 472, 174, {k: '#fff', r: INKT, d: 3, s: true, rx: 14}) + kaartje(240, 16, 'alles bij één leider', {k: INKT, tk: '#fff', m: 17});
  const actief = t => Z ? Math.min(2, Math.floor(t / 4)) : -1;
  const vast = kop + (Z ? '' : ks.map(k => kaart(k, B.kies === k)).join('')) + (Z ? '' : B.apart ? pijl(120, 214, 202, 214, {}) + pijl(202, 214, 120, 214, {}) + pijl(278, 214, 360, 214, {}) + pijl(360, 214, 278, 214, {}) + t0(240, 252, 'De machten controleren elkaar.') + t0(240, 276, 'Niemand is de baas over alles.') : t0(240, 226, 'Niemand controleert de leider.') + t0(240, 250, 'Wie kritiek heeft, kan nergens heen.'));
  const los = Z && (t => { const i = actief(t); return ks.map((k, j) => kaart(k, j === i)).join('') + (B.apart ? '' : kaartje(240, 16, 'alles bij één leider', {k: INKT, tk: '#fff', m: 17})) + P(`M${PLEK[ks[i]] - 12} 204l12 -14 12 14z`, {k: VAK, r: false}) + R(8, 204, 464, 110, {k: ZACHT, r: false, rx: 10}) + T(24, 232, `${i + 1}`, {m: 22, k: VAK, halo: false}) + blok(44, 232, Z[B.apart ? 'st' : 'een'][i], 50, {a: 'start', m: 17}); });
  return {vast, los, eind: 9, label: (B.apart ? 'Drie aparte machten: wetgevend, uitvoerend en rechterlijk.' : 'Alle drie de machten zijn in handen van één leider.') + (Z ? ' ' + Z[B.apart ? 'st' : 'een'].join(' ') : ''), legenda: []};
}

/* ---------- grondrechten ---------- */
const overheid = (x, y) => P(`M${x - 52} ${y - 72}L${x} ${y - 104}L${x + 52} ${y - 72}Z`, {k: ORANJE}) + R(x - 46, y - 72, 92, 72, {k: ZACHT, rx: 0}) + [-30, -10, 10, 30].map(d => L(x + d, y - 64, x + d, y - 8, {d: 5, r: VAK})).join('') + t0(x, y + 22, 'overheid');
const schild = (x, y) => P(`M${x - 18} ${y - 30}h36v24q0 24 -18 36q-18 -12 -18 -36z`, {k: VAK, d: 2.5}) + P(`M${x - 8} ${y - 2}l6 8l11 -16`, {r: '#fff', d: 4});
function recht(B) {
  const a = RECHTEN.find(r => r.id === B.id), kl = a.soort === 'klassiek', dicht = B.open && !B.klaar, y = 270;
  let vast = overheid(76, y) + L(8, y, 472, y, {d: 3}) + mens({x: 396, y, m: 1.5, k: VAK}) + t0(396, y + 22, 'burger');
  if (dicht) return {vast: vast + T(240, 200, '?', {m: 64, k: VAK, halo: false}), label: 'De overheid en een burger, met een vraagteken ertussen.', legenda: []};
  vast += T(240, 34, a.naam[0].toUpperCase() + a.naam.slice(1), {m: 20, halo: false}) + kaartje(240, 66, `${a.soort} grondrecht`, {k: VAK, tk: '#fff', r: VAK, m: 17}) + t0(240, 312, kl ? 'blijft op afstand' : 'zorgt ervoor', {k: STIL}) + (kl ? schild(322, 196) + kaartje(396, 116, a.kaart, {m: 16}) : '');
  const los = kl ? t => { const u = Math.sin(Math.min(Math.PI / 2, (t % 4) * 1.2)), x = 140 + 154 * u; return pijl(132, 196, x, 196, {r: '#6b7280', d: 6, kop: 14}); }
    : t => { const u = loopt(t % 5, .4, 2.6); return pijl(134, 206, 350, 206, {r: '#6b7280', d: 3}) + kaartje(140 + 176 * u, 180, a.kaart, {m: 17, k: ZACHT, r: VAK}); };
  return {vast, los, eind: 3, label: kl ? `${a.naam}: een schild beschermt de burger tegen de overheid.` : `${a.naam}: de overheid zorgt voor de burger.`, legenda: []};
}
function bots(B) {
  const b = BOTSING.find(x => x.id === B.id), y = 262, [na, nb] = B.gewicht || [0, 0], zwaar = na + nb > 0, kant = klem(nb - na, -3, 3);
  const blokjes = (x, n) => Array.from({length: n}, (_, i) => R(x - 13, 176 - i * 17, 26, 15, {k: VAK, rx: 3})).join('');
  const vast = L(8, y, 472, y, {d: 3}) + mens({x: 78, y, m: 1.4, k: VAK}) + mens({x: 402, y, m: 1.4, k: '#3d4d68'}) + [[78, b.a], [402, b.b]].map(([x, t]) => R(x - 74, 58, 148, 70, {k: ZACHT, r: VAK, rx: 8}) + blok(x, regels(t, 16).length > 1 ? 88 : 98, t, 16)).join('') + T(240, 34, 'Twee grondrechten botsen', {m: 20, halo: false}) + (B.gewicht ? blokjes(160, na) + blokjes(320, nb) + t0(240, 288, zwaar ? (kant ? `Bij jou weegt ${kant < 0 ? 'links' : 'rechts'} zwaarder.` : 'Bij jou is het in evenwicht.') : 'Leg argumenten op de weegschaal.') : t0(240, 288, 'De rechter weegt de rechten af.')) + t0(240, 311, B.gewicht ? 'Een rechter kan anders beslissen.' : 'Hij kijkt naar de hele situatie.', {k: STIL});
  return {vast, los: t => `<g transform="translate(240 190) scale(2.1)">${TEKEN.recht(0, 0, B.gewicht && zwaar ? -3.6 * kant * loopt(t, 0, .8) : 7 * Math.sin(t * 1.3))}</g>`, eind: B.gewicht && zwaar ? 1 : 0, label: `Aan de ene kant ${b.a}, aan de andere kant ${b.b}. ${B.gewicht ? `Op de weegschaal liggen ${na} argumenten links en ${nb} rechts.` : 'Een weegschaal ertussen gaat op en neer.'}`, legenda: []};
}
function artikel() {
  const r = ['Allen die zich in Nederland bevinden,', 'worden in gelijke gevallen gelijk behandeld.', 'Discriminatie wegens godsdienst,', 'levensovertuiging, politieke gezindheid,', 'ras, geslacht, handicap, seksuele', 'gerichtheid of op welke grond dan ook,', 'is niet toegestaan.'];
  return {vast: R(34, 10, 412, 310, {k: ZACHT, rx: 6}) + T(60, 52, 'Artikel 1', {m: 26, a: 'start', k: VAK, halo: false}) + r.map((t, i) => t0(60, 92 + i * 31 + (i > 1 ? 10 : 0), t, {a: 'start', m: 18})).join(''), label: 'Artikel 1 van de Grondwet. ' + r.join(' '), legenda: []};
}

/* ---------- districten of evenredig ---------- */
function stelsel(B) {
  const Z = zetels(B.n, B.verdeeld), dicht = B.open && B.dicht, ev = B.open && B.evdicht; let vast = '';
  Z.d.forEach((a, i) => { const x = 8 + (i % 5) * 94, y = 6 + Math.floor(i / 5) * 84, w = a > 2;
    vast += R(x, y, 88, 76, {k: dicht ? '#fff' : w ? ZACHT : '#fff', r: INKT, rx: 6}) + t0(x + 44, y + 19, `district ${i + 1}`, {m: 15}) + Array.from({length: 5}, (_, j) => stem(x + 14 + j * 15, y + 34, j < a)).join('') + (dicht ? '' : t0(x + 44, y + 66, `zetel: ${w ? 'A' : 'B'}`, {k: w ? VAK : INKT})); });
  const balk = (y, t, a, weg) => t0(8, y, t, {a: 'start'}) + (weg ? T(300, y + 34, '?', {m: 28, k: VAK, halo: false}) : t0(472, y, `A ${a} · B ${10 - a}`, {a: 'end'}) + Array.from({length: 10}, (_, i) => stoel(20 + i * 47, y + 28, i < a)).join(''));
  vast += balk(196, 'zetels met districten', Z.district, dicht) + balk(266, 'zetels evenredig verdeeld', Z.evenredig, ev);
  return {vast, label: `Tien districten met elk vijf kiezers. Partij A krijgt ${B.n} van de 50 stemmen.${dicht ? '' : ` Met districten: ${Z.district} zetels voor A.`}${ev ? '' : ` Evenredig: ${Z.evenredig} zetels voor A.`}`, legenda: [[VAK, 'partij A'], [ORANJE, 'partij B']]};
}
/* A is een vierkant, B een rondje: niet alleen kleur. */
const stem = (x, y, a) => a ? R(x - 5.5, y - 5.5, 11, 11, {k: VAK, rx: 1, d: 1.2}) : C(x, y, 5.8, {k: ORANJE, d: 1.2});
const stoel = (x, y, a) => P(`M${x - 9} ${y - 16}v30M${x - 9} ${y}h20v14`, {d: 3}) + R(x - 7, y - 14, 18, 14, {k: a ? VAK : ORANJE, rx: a ? 1 : 7, d: 1.4});

/* ---------- tijdlijn, foto en portretten ---------- */
function lijn(B) {
  const L1 = LIJN.filter(p => B.punten.includes(p.jaar)), h = 300 / Math.max(1, L1.length);
  if (B.open || !L1.length) return {vast: L(130, 14, 130, 316, {d: 5, r: VAK}) + [40, 100, 160, 220, 280].map(y => C(130, y, 9, {k: '#fff', r: VAK, d: 3})).join('') + t0(110, 46, 'eerst', {a: 'end'}) + t0(110, 286, 'laatst', {a: 'end'}) + T(300, 180, '?', {m: 60, k: VAK, halo: false}), label: 'Een lege tijdlijn, van eerst naar laatst.', legenda: []};
  return {vast: L(118, 8, 118, 322, {d: 5, r: VAK}) + L1.map((p, i) => { const y = 15 + h * (i + .5), a = p.jaar === B.kies; return C(118, y, a ? 12 : 9, {k: a ? ORANJE : '#fff', r: VAK, d: 3}) + T(98, y + 8, String(p.jaar), {m: 23, a: 'end', k: VAK, halo: false}) + t0(144, y + 7, p.kort, {a: 'start', m: 20}); }).join(''), label: 'Tijdlijn. ' + L1.map(p => `${p.jaar}: ${p.kort}`).join('. '), legenda: []};
}
const foto = (src, x, y, b, h, e = '') => `<image href="beeld/${src}.webp" x="${x}" y="${y}" width="${b}" height="${h}" ${e}/>`;
const HOOFDEN = [['troelstra', 'Troelstra', 'arbeiders'], ['kuyper', 'Kuyper', 'protestanten'], ['schaepman', 'Schaepman', 'katholieken'], ['aletta-jacobs', 'Aletta Jacobs', 'vrouwen']];
const portretten = () => ({vast: HOOFDEN.map(([src, n, g], i) => { const x = 4 + i * 120; return R(x, 34, 112, 160, {k: ZACHT, rx: 4}) + foto(src, x + 1, 35, 110, 158, 'preserveAspectRatio="xMidYMin slice"') + t0(x + 56, 222, n) + kaartje(x + 56, 252, g, {b: 112, m: 16, k: VAK, tk: '#fff', r: VAK}); }).join('') + t0(240, 304, 'Elke groep wilde gelijke rechten.', {m: 18}), label: 'Vier portretten. Troelstra voor de arbeiders, Kuyper voor de protestanten, Schaepman voor de katholieken en Aletta Jacobs voor de vrouwen.', legenda: []});
function fotobeeld(B) { const F = FOTO[B.foto], s = Math.min(480 / F.b, 330 / F.h), b = F.b * s, h = F.h * s; return {vast: foto(F.src, 0, 0, 480, 330, 'preserveAspectRatio="xMidYMid meet"') + (B.punten && PUNT[B.foto] ? punten({x: (480 - b) / 2, y: (330 - h) / 2, b, h}, PUNT[B.foto], B.kies, B.zien) : ''), label: F.alt, legenda: []}; }

/* Zes mensen in de rij voor de stembus. mee = nummers die van jou mogen stemmen; klaar = laat zien wat er klopt. */
function rij(B) {
  const y = 226, oud = B.jaar === 1850 || B.jaar === 1900 || B.jaar === 1918 || B.jaar === 1922;
  return {vast: T(16, 40, B.jaar === 'nu' ? 'nu' : String(B.jaar), {m: 30, a: 'start', k: VAK, halo: false}) + t0(108, 38, 'Wie mag stemmen?', {a: 'start', m: 18}) + L(4, y, 476, y, {d: 3}) + RIJ.map((p, i) => {
      const x = 40 + i * 80, aan = B.mee.includes(i), goed = mag(p, B.jaar).stem === aan, tekst = [p.naam, `${p.leeftijd} jaar`, ...kenmerk(p, B.jaar)];
      const s = R(x - 38, 54, 76, 250, {k: aan ? ZACHT : '#fff', r: aan ? VAK : '#b8c2d0', d: aan ? 4 : 1.5, rx: 8}) + figuur(x, y, p, {oud, m: 1.15}) + (aan ? R(x + 8, y - 52, 22, 17, {k: '#fff', d: 2}) + L(x + 12, y - 46, x + 26, y - 46, {d: 2, r: VAK}) : '') + tekst.map((r, j) => r ? t0(x, 246 + j * 18, r, {m: 15}) : '').join('') + (B.klaar ? (goed ? vink : kruis)(x, 78, 1) : '');
      return B.klik ? `<g data-klik="m${i}" role="button" tabindex="0" aria-pressed="${aan}" aria-label="${p.naam}, ${p.leeftijd} jaar">${s}</g>` : s; }).join('') + t0(240, 324, 'Met een stembriefje: mag stemmen', {k: STIL}),
    label: `Zes mensen in ${B.jaar === 'nu' ? 'deze tijd' : B.jaar}: ${RIJ.map(p => `${p.naam} van ${p.leeftijd} jaar`).join(', ')}. ${B.mee.length} van hen hebben een stembriefje.`, legenda: []};
}

const S = {rij, persoon, telling, bestuur, trias, recht, bots, artikel, stelsel, lijn, foto: fotobeeld, portretten};
export function teken(B) { return S[B.s](B); }
