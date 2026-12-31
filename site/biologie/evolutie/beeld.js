/* Evolutie – de beelden (canvas). Silhouetten: ../silhouet.js. Tekenvlak: 460 × 404, met een balk onder het beeld. */
import * as M from './model.js';
import { sil } from '../silhouet.js';
import { PROCES, proces } from '../processen.js';
import { klem, F, meng, INK, TAU, ovaal, vlak, label, doorzicht, rond, ran } from '../tekenhulp.js';
import { balk, inRand } from '../ordening/beeld.js';

const C2 = '#c2410c', BLAUW = '#1d5fb8', BRUIN = '#8a5a2b', mix = (a, b, f) => '#' + [1, 3, 5].map(i => Math.round(meng(parseInt(a.slice(i, i + 2), 16), parseInt(b.slice(i, i + 2), 16), f)).toString(16).padStart(2, '0')).join('');
export const keverKleur = k => mix('#e9d3a4', '#3f2b1c', klem(k));
const grondKleur = b => b === 'donker' ? '#5d4632' : '#e6d3ac';
/** Lijngrafiek onder een beeld: waarde per generatie. */
function lijntje(g, L, { min, max, yl, xl = 'generatie', yt, n = 10, kleur = C2, top = 246, h = 48 }) {
  vlak(g, '#fff', 0, top - 26, 460, 330 - top + 26); g.lijn([[0, top - 26], [460, top - 26]], g.K.line, 2);
  const N = Math.max(n, L.length - 1), X = i => 74 + i / N * 360, Y = v => top + h - (v - min) / (max - min) * h;
  yt.forEach(([v, t]) => { g.lijn([[74, Y(v)], [434, Y(v)]], '#e3e8ee', 1.5); g.tekst(t, 68, Y(v) + 5, { uitlijn: 'right', grootte: 13, vet: false }); });
  g.lijn([[74, top - 4], [74, top + h], [438, top + h]], INK, 1.6); g.tekst(yl, 80, top - 9, { grootte: 13 }); g.tekst(xl, 438, top + h + 30, { uitlijn: 'right', grootte: 13 });
  for (let i = 0; i <= N; i += N > 20 ? 10 : 2) g.tekst(String(i), X(i), top + h + 16, { uitlijn: 'center', grootte: 13, vet: false });
  if (L.length > 1) g.lijn(L.map((v, i) => [X(i), Y(v)]), kleur, 3); L.forEach((v, i) => (L.length < 14 || i === L.length - 1) && g.bol(X(i), Y(v), i === L.length - 1 ? 5.5 : 3.5, kleur, '#fff', 1.2));
}
/** Welke stap is nu te zien? In de uitleg loopt het vanzelf (auto), bij Vrij proberen staat de stap vast. */
const stand = (g, S, n, duur) => { if (!S.auto) return { i: n, t: S.stil || g.RM ? 9 : g.t }; const T = S.stil || g.RM ? n * duur + 9 : g.t % (n * duur + 5), i = Math.min(n, Math.floor(T / duur)); return { i, t: T - i * duur }; };

/* ---------- kevers ---------- */
export const plaatsKever = i => [42 + (i % 8) * 53.5 + (ran(i, 3) - .5) * 20, 52 + Math.floor(i / 8) * 64 + (ran(i, 5) - .5) * 20];
export const raakKever = (x, y) => { for (let i = 0; i < M.KEVERS; i++) { const [a, b] = plaatsKever(i); if (Math.hypot(x - a, y - b + 2) < 27) return i; } return -1; };
function kevers(g, S) {
  const V = M.verloop(S.k), { i, t } = stand(g, S, S.k.length, 3.2), nu = V[i], voor = V[i - 1], wis = voor && !S.vraag && t < 1.5, b = (wis ? voor.b : S.auto ? (S.k[i] || S.k.at(-1))?.b : S.b) || S.b || 'licht'; g.kader(460, 404, () => {
    inRand(g, () => {
      vlak(g, grondKleur(b), 0, 0, 460, 222); for (let k = 0; k < 60; k++) ovaal(g, ran(k) * 460, ran(k, 2) * 222, 3 + ran(k, 4) * 5, 2, b === 'donker' ? '#6d543d' : '#d8c294', null);
      const pop = wis ? voor.pop : nu.pop; pop.forEach((k, q) => {
        const [x, y] = plaatsKever(q), weg = wis && voor.weg.includes(q), tik = !wis && S.tik?.includes(q);
        doorzicht(g, weg ? 1 - F(t, .5, 1.3) : wis ? 1 : S.stil || i === 0 ? 1 : F(t, 1.5, 2.1), () => sil(g, 'kever', x, y + 21, 42, { kleur: keverKleur(k), rand: b === 'donker' ? '#c9b08a' : '#6b5232', dik: 1 }));
        if (weg || tik) doorzicht(g, tik ? 1 : F(t, 0, .4) * (1 - F(t, .9, 1.4)), () => { [[-1, 1], [1, 1]].forEach(([p, r]) => { g.lijn([[x - 13 * p, y - 13 * r], [x + 13 * p, y + 13 * r]], '#fff', 7); g.lijn([[x - 13 * p, y - 13 * r], [x + 13 * p, y + 13 * r]], C2, 4); }); });
      });
      if (S.vraag) { vlak(g, '#fff', 0, 222, 460, 108); [0, .25, .5, .75, 1].forEach((k, q) => { sil(g, 'kever', 90 + q * 70, 292, 44, { kleur: keverKleur(k), rand: '#6b5232', dik: 1 }); }); g.tekst('licht', 90, 316, { uitlijn: 'center' }); g.tekst('donker', 370, 316, { uitlijn: 'center' }); return; }
      lijntje(g, V.slice(0, wis ? i : i + 1).map(v => M.gem(v.pop)), { min: 0, max: 1, yl: 'gemiddelde kleur', yt: [[0, 'licht'], [1, 'donker']] });
    });
    if (!S.vraag) balk(g, wis ? `Generatie ${i - 1}: een deel verdwijnt` : `Generatie ${i}`, S.zin || (wis ? 'De kevers met een kruis krijgen geen jongen. De andere wel.' : i ? 'Dit zijn de jongen. Ze lijken op hun ouders.' : 'De kevers verschillen in kleur. Dat heet variatie.'));
  });
}

/* ---------- fokken ---------- */
function honden(g, S) {
  const V = M.fok(S.k), { i, t } = stand(g, S, S.k.length, 2.6), nu = V[i], kies = S.auto && nu.ouders && t > 1.4; g.kader(460, 404, () => {
    inRand(g, () => {
      vlak(g, '#eaf5fb', 0, 0, 460, 222); vlak(g, '#d9e8c4', 0, 74, 460, 32); vlak(g, '#d9e8c4', 0, 180, 460, 42);
      nu.pop.forEach((h, q) => { const x = 42 + (q % 6) * 75, y = q < 6 ? 98 : 204, o = kies && nu.ouders.includes(q); if (o) { g.vak(x - 34, y - 88, 68, 94, 8, '#cdebd6', g.K.groen, 2.5); } doorzicht(g, kies && !o ? .45 : 1, () => sil(g, 'hond', x, y, h * .92, { kleur: BRUIN, breed: 72 })); });
      if (S.vraag) { vlak(g, '#fff', 0, 222, 460, 108); g.tekst('Honden met verschillende hoogte', 230, 280, { uitlijn: 'center', grootte: 16 }); return; }
      lijntje(g, V.slice(0, i + 1).map(v => M.gem(v.pop)), { min: 10, max: 90, yl: 'gemiddelde schofthoogte (cm)', yt: [[10, '10'], [50, '50'], [90, '90']], kleur: BRUIN });
    });
    if (!S.vraag) balk(g, `Generatie ${i}: gemiddeld ${Math.round(M.gem(nu.pop))} cm`, kies ? 'Groen: de fokker kiest deze vier honden als ouders.' : 'De mens kiest de ouders. Dat heet kunstmatige selectie.');
  });
}

/* ---------- resistentie ---------- */
function bacterien(g, S) {
  const V = M.kuren(S.k), { i, t } = stand(g, S, S.k.length, 4), voor = V[i - 1], wis = voor && !S.vraag && t < 1.8, nu = wis ? voor : V[i], kuur = wis && S.k[i - 1] === 'ja'; g.kader(460, 404, () => {
    inRand(g, () => {
      vlak(g, '#f6f9f3', 0, 0, 460, 222); ovaal(g, 160, 111, 146, 104, '#fff', '#8fa0b5', 3);
      const rang = [...Array(M.BAC).keys()].sort((a, b) => ran(a, 9) - ran(b, 9)), res = new Set(rang.slice(0, nu.res)), over = new Set(rang.filter(q => !res.has(q)).slice(0, nu.na?.gewoon ?? 0));
      for (let q = 0; q < M.BAC; q++) { const r = Math.sqrt((q + .5) / M.BAC) * .88, a = q * 2.39996, x = 160 + Math.cos(a) * r * 138, y = 111 + Math.sin(a) * r * 96, R = res.has(q), weg = kuur && !R && !over.has(q), kl = R ? '#f08a1c' : '#7fae5a'; doorzicht(g, weg ? 1 - F(t, .5, 1.3) : 1, () => { ovaal(g, x, y, 10, 5.5, kl, R ? '#7a3b00' : '#3f6a26', R ? 2.6 : 1.3, ran(q, 6) * 3); if (R) g.bol(x, y, 2, '#7a3b00', null); }); }
      ovaal(g, 326, 40, 10, 5.5, '#7fae5a', '#3f6a26', 1.3); g.tekst('gewoon', 344, 45, { grootte: 14.5 }); ovaal(g, 326, 70, 10, 5.5, '#f08a1c', '#7a3b00', 2.6); g.bol(326, 70, 2, '#7a3b00', null); g.tekst('resistent', 344, 75, { grootte: 14.5 });
      if (kuur) { g.vak(318, 100, 128, 44, 10, '#fbe3d3', C2, 2.5); g.tekst('antibioticum', 382, 128, { uitlijn: 'center', grootte: 15 }); }
      if (S.vraag) { vlak(g, '#fff', 0, 222, 460, 108); g.tekst('Bacteriën in een patiënt (schematisch)', 230, 280, { uitlijn: 'center', grootte: 15 }); return; }
      lijntje(g, V.slice(0, wis ? i : i + 1).map(v => v.res / M.BAC * 100), { min: 0, max: 100, yl: 'deel resistent', xl: 'ronde', yt: [[0, '0%'], [100, '100%']], n: 5, kleur: '#b85c00' });
    });
    if (!S.vraag) balk(g, `${Math.round(nu.res / M.BAC * 100)}% is resistent`, kuur ? 'Het antibioticum doodt de gewone bacteriën. De resistente blijven over.' : i ? 'De overlevers delen zich. Er zijn weer evenveel bacteriën.' : 'Door een toevallige mutatie kunnen een paar bacteriën tegen het middel.');
  });
}

/* ---------- genenpool ---------- */
const allel = (g, x, y, a, r = 8) => { g.bol(x, y, r, a ? '#f08a1c' : '#5b8fd6', INK, 1.3); if (r > 9) g.tekst(a ? 'a' : 'A', x, y + 5, { uitlijn: 'center', grootte: 14 }); };
function genen(g, S) {
  const L = M.genenlijn(S.q, S.w), n = S.vraag ? 40 : S.stil || g.RM ? 40 : Math.min(40, Math.floor(g.t * 5)), nu = L[S.vraag ? 0 : n], N = Math.round(nu * 40); g.kader(460, 404, () => {
    inRand(g, () => {
      vlak(g, '#fff'); g.vak(12, 10, 436, 98, 10, '#f6f9f3', g.K.line, 2); for (let k = 0; k < 40; k++) allel(g, 36 + (k % 20) * 20.4, 46 + Math.floor(k / 20) * 24, ((k * 23) % 40) < N); g.tekst(`Genenpool, generatie ${S.vraag ? 0 : n}`, 24, 30, { grootte: 14 }); g.tekst('blauw: A, oranje: a', 436, 98, { uitlijn: 'right', grootte: 13, vet: false });
      const { X, Y } = g.assen({ x: 62, y: 140, w: 376, h: 142 }, { xmin: 0, xmax: 40, ymin: 0, ymax: 1, xl: 'generatie', yl: 'frequentie', xt: [0, 10, 20, 30, 40], yt: [0, .5, 1] });
      const P = L.slice(0, n + 1); if (P.length > 1) { g.lijn(P.map((q, i) => [X(i), Y(1 - q)]), BLAUW, 2.5, [7, 5]); g.lijn(P.map((q, i) => [X(i), Y(q)]), '#c96a00', 4); } g.bol(X(n), Y(L[n]), 6, '#f08a1c'); g.bol(X(n), Y(1 - L[n]), 5, '#5b8fd6');
      if (n > 34) [['allel a', L[33], '#a35400'], ['allel A', 1 - L[33], BLAUW]].forEach(([tx, v, k]) => g.tekst(tx, X(27), Y(v) + (v > .501 || (v > .499 && tx === 'allel A') ? (v > .9 ? 20 : -10) : v < .1 ? -10 : 22), { grootte: 14, kleur: k, achter: true }));
    });
    if (!S.vraag) balk(g, `Allelfrequentie van a: ${nu.toFixed(2).replace('.', ',')}`, S.w === 1 ? 'Geen selectie: de frequentie blijft gelijk.' : S.w > 1 ? 'Dieren met aa krijgen meer jongen. Allel a neemt toe.' : 'Dieren met aa krijgen minder jongen. Allel a neemt af.');
  });
}
function pool(g, S) {
  const rij = [...Array(S.AA).fill('AA'), ...Array(S.Aa).fill('Aa'), ...Array(S.aa).fill('aa')]; g.kader(460, 404, () => {
    inRand(g, () => { vlak(g, '#f6f9f3'); rij.forEach((r, i) => { const x = 50 + (i % 5) * 90, y = 40 + Math.floor(i / 5) * 145; g.vak(x - 38, y - 26, 76, 128, 10, '#fff', g.K.line, 2); sil(g, 'kever', x, y + 44, 60, { kleur: r === 'aa' ? '#4a3323' : '#c9a86a', rand: INK, dik: 1 }); [...r].forEach((a, k) => allel(g, x - 14 + k * 28, y + 76, a === 'a', 12)); }); });
    if (!S.vraag) balk(g, `${S.Aa + 2 * S.aa} van de ${rij.length * 2} allelen zijn a`, `Frequentie van a: ${S.Aa + 2 * S.aa} : ${rij.length * 2} = ${M.allelfreq(S).toFixed(2).replace('.', ',')}.`);
  });
}

/* ---------- de vinken en de droogte ---------- */
const VOOR = [2, 6, 12, 16, 12, 6, 2], NA = [0, 0, 2, 7, 9, 5, 2];
function snavel(g, S) {
  const f = S.na ? (S.stil || g.RM ? 1 : F(g.t, 1.5, 4)) : 0; g.kader(460, 404, () => {
    inRand(g, () => { vlak(g, '#fff'); g.lijn([[50, 26], [50, 262], [440, 262]], INK, 2); g.tekst('aantal vinken', 58, 26, { grootte: 14 }); g.tekst('kleine snavel', 60, 308, { grootte: 14.5 }); g.tekst('grote snavel', 436, 308, { uitlijn: 'right', grootte: 14.5 }); g.pijl(180, 303, 316, 303, INK, 2.5);
      VOOR.forEach((v, i) => { const x = 66 + i * 53, h = v * 13; g.vak(x, 262 - h, 44, h, 3, '#dfe6ee', '#7b8a9c', 1.6); const w = meng(v, NA[i], f) * 13; if (S.na) g.vak(x, 262 - w, 44, w, 3, '#e0a458', '#7a4b00', 1.6); { const m = 4 + i * 1.5, c = g.ctx; g.bol(x + 16, 278, 9, BRUIN); c.beginPath(); c.moveTo(x + 23, 278 - m); c.lineTo(x + 25 + m * 1.5, 279); c.lineTo(x + 23, 278 + m); c.closePath(); c.fillStyle = '#e0a458'; c.fill(); c.strokeStyle = INK; c.lineWidth = 1.2; c.stroke(); g.bol(x + 18, 275, 1.6, '#fff', null); } });
      g.vak(300, 40, 16, 14, 2, '#dfe6ee', '#7b8a9c'); g.tekst('voor de droogte', 322, 52, { grootte: 14 }); if (S.na) { g.vak(300, 64, 16, 14, 2, '#e0a458', '#7a4b00'); g.tekst('na de droogte', 322, 76, { grootte: 14 }); } });
    if (!S.vraag) balk(g, S.na ? 'Na de droogte' : 'Voor de droogte', S.na ? 'Alleen grote, harde zaden waren er nog. Vinken met een grote snavel overleefden vaker.' : 'Binnen één soort vink verschilt de grootte van de snavel. Schematische aantallen.');
  });
}

/* ---------- tijd ---------- */
function klok(g, S) {
  const oud = S.loop && !S.stil && !g.RM ? M.MIJL[Math.min(M.MIJL.length - 1, Math.floor(g.t / 2.4))].oud : S.oud, u = M.klok(oud) / 86400 * TAU, P = (a, r) => [168 + Math.sin(a) * r, 168 - Math.cos(a) * r]; g.kader(460, 404, () => {
    inRand(g, () => {
      vlak(g, '#eef6fb'); g.bol(168, 168, 132, '#fff', INK, 3); const c = g.ctx; c.beginPath(); c.moveTo(168, 168); c.arc(168, 168, 130, -TAU / 4, -TAU / 4 + u); c.closePath(); c.fillStyle = '#d5ecd9'; c.fill();
      for (let h = 0; h < 24; h++) { const a = h / 24 * TAU; g.lijn([P(a, 130), P(a, h % 6 ? 122 : 114)], INK, h % 6 ? 1.4 : 3); if (h % 6 === 0) { const [x, y] = P(a, 98); g.tekst(h ? String(h) : '0/24', x, y + 5, { uitlijn: 'center', grootte: 15 }); } }
      M.MIJL.forEach(m => { const [x, y] = P(M.klok(m.oud) / 86400 * TAU, 132); g.bol(x, y, m.oud >= oud ? 6 : 4.5, m.oud >= oud ? g.K.groen : '#c9d3de'); }); g.lijn([[168, 168], P(u, 112)], C2, 5); g.bol(168, 168, 7, C2);
      const m = M.MIJL.findLast(q => q.oud >= oud); g.tekst('tijd op de klok', 316, 40, { grootte: 14, kleur: g.K.soft }); g.tekst(M.kloktijd(oud), 316, 70, { grootte: 27, kleur: C2 }); if (S.vraag) return;
      g.tekst(oud < 1 ? '300 000 jaar geleden' : `${String(oud).replace(/(\d)(\d{3})$/, '$1 $2')} miljoen`, 316, 104, { grootte: 14.5, max: 138 }); if (oud >= 1) g.tekst('jaar geleden', 316, 122, { grootte: 14.5 }); if (m.sil) sil(g, m.sil, 384, 262, 96, { kleur: '#33475b', breed: 118 });
    });
    if (!S.vraag) { const m = M.MIJL.findLast(q => q.oud >= oud); balk(g, `${M.kloktijd(m.oud)}: ${m.n}`, 'De hele geschiedenis van de aarde in één dag. De meeste tijd was er alleen klein leven in zee.'); }
  });
}
const XT = v => 442 - v / 550 * 330, GK = { trilobiet: '#8a4a86', haai: '#5a6fc0', ammoniet: '#a07000', dino: '#5b7f1f', mammoet: BRUIN };
function balken(g, S) {
  const ids = Object.keys(M.GROEP), aan = S.ids || ids, o = S.ids ? M.overlap(S.ids) : null; g.kader(460, 404, () => {
    inRand(g, () => {
      vlak(g, '#fff'); [500, 400, 300, 200, 100, 0].forEach(v => { g.lijn([[XT(v), 24], [XT(v), 288]], '#e3e8ee', 1.5); g.tekst(v ? String(v) : 'nu', XT(v), 306, { uitlijn: 'center', grootte: 14, vet: false }); }); g.tekst('miljoen jaar geleden', 230, 324, { uitlijn: 'center', grootte: 13.5 });
      if (o && !S.vraag) { vlak(g, '#fbe3d3', XT(o[0]), 24, XT(o[1]) - XT(o[0]), 264); g.lijn([[XT(o[0]), 24], [XT(o[0]), 288]], C2, 2.5, [6, 5]); g.lijn([[XT(o[1]), 24], [XT(o[1]), 288]], C2, 2.5, [6, 5]); }
      if (S.ramp) [[252, 'uitsterven'], [66, 'uitsterven']].forEach(([v, n], i) => { g.lijn([[XT(v), 20], [XT(v), 288]], C2, 3); g.tekst(n, XT(v) - 6, 18, { uitlijn: 'right', grootte: 13.5, kleur: C2 }); void i; });
      ids.forEach((id, i) => { const G = M.GROEP[id], y = 34 + i * 51, a = aan.includes(id); doorzicht(g, a ? 1 : .28, () => { sil(g, G.sil, 30, y + 36, 32, { kleur: GK[id], breed: 48 }); g.vak(XT(G.van), y + 14, Math.max(4, XT(G.tot) - XT(G.van)), 20, 5, GK[id], null); g.tekst(G.n, Math.min(XT(G.van), 330), y + 8, { grootte: 14, achter: true }); }); });
    });
    if (S.vraag) return; if (S.ramp) return balk(g, 'Twee keer groot uitsterven', '252 miljoen jaar geleden verdwenen de trilobieten. 66 miljoen jaar geleden verdwenen de grote dinosauriërs en de ammonieten.');
    if (!S.ids) return balk(g, 'Wanneer leefden ze?', 'Elke balk laat zien van wanneer tot wanneer een groep leefde.');
    balk(g, !S.ids.length ? 'Kies een fossiel' : o ? `Tussen ${o[0]} en ${o[1] || 0} miljoen jaar oud` : 'Dat kan niet in één laag', !S.ids.length ? 'Zet de fossielen aan die je in de laag vindt.' : o ? 'In deze tijd leefden alle gekozen groepen. Zo oud is de laag dus.' : 'Deze groepen leefden niet in dezelfde tijd.');
  });
}
export const LAAG = [{ n: 'mammoet', oud: '30 000 jaar', kl: '#d9c08c', sil: 'mammoet' }, { n: 'ammoniet', oud: '180 miljoen jaar', kl: '#c9d0d6', sil: 'ammoniet' }, { n: 'varen', oud: '310 miljoen jaar', kl: '#a99f94', sil: 'varen' }, { n: 'trilobiet', oud: '430 miljoen jaar', kl: '#8f9aa8', sil: 'trilobiet' }];
function lagen(g, S) {
  g.kader(460, 404, () => {
    inRand(g, () => { vlak(g, '#eaf5fb'); vlak(g, '#8fb86a', 0, 28, 460, 12); LAAG.forEach((L, i) => { const y = 38 + i * 73; vlak(g, L.kl, 0, y, 460, 74); for (let k = 0; k < 16; k++) ovaal(g, ran(k, i + 11) * 460, y + 8 + ran(k, i + 31) * 60, 5, 2, '#0000001a', null); if (i) g.lijn([[0, y], [460, y]], '#5b6470', 2); sil(g, L.sil, 96, y + 65, 56, { kleur: '#33312e', breed: 110 }); g.tekst(S.vraag ? `laag ${i + 1}` : L.n, 190, y + (S.vraag ? 43 : 34), { grootte: 16 }); if (!S.vraag) g.tekst(`ongeveer ${L.oud} oud`, 190, y + 55, { grootte: 14.5, vet: false }); });
      if (!S.vraag) { g.pijl(438, 60, 438, 306, INK, 3); g.tekst('ouder', 426, 316, { uitlijn: 'right', grootte: 14, achter: true }); } });
    if (!S.vraag) balk(g, 'Onderste laag: meestal de oudste', 'Lagen komen bovenop elkaar te liggen. Soms draaien bewegingen van de aardkorst de volgorde om.');
  });
}

/* ---------- stamboom ---------- */
function boom(g, S) {
  const T = M.toppen(S.om || []), Y = Object.fromEntries(T.map((s, i) => [s, 24 + i * 36])), X = v => 306 - v / 470 * 284, v = S.a && S.a !== S.b ? M.voorouder(S.a, S.b) : null, K = g.K, t = S.stil || g.RM ? 9 : g.t; g.kader(460, 404, () => {
    inRand(g, () => {
      vlak(g, '#fff'); const KN = {}, in_ = (k, s) => typeof k === 'string' ? k === s : in_(k[2], s) || in_(k[3], s);
      const teken = k => { if (typeof k === 'string') return Y[k]; const ya = teken(k[2]), yb = teken(k[3]), y = (ya + yb) / 2, x = X(k[1]); KN[k[0]] = [x, y]; [[k[2], ya], [k[3], yb]].forEach(([b, yy]) => { const x2 = typeof b === 'string' ? X(0) : X(b[1]), pad = v && !S.vraag && [S.a, S.b].some(s => in_(b, s)) && k[1] <= v.oud; g.lijn([[x, y], [x, yy], [x2, yy]], pad ? C2 : '#5b6b80', pad ? 5 : 3); }); return y; };
      const y0 = teken(M.BOOM); g.lijn([[X(465), y0], [X(430), y0]], '#5b6b80', 3); Object.entries(KN).forEach(([id, [x, y]]) => { const nu = v?.id === id && !S.vraag; if (nu) { g.bol(x, y, 9 + Math.sin(t * 4) * 1.4, '#f4b03c', INK, 2); } else g.bol(x, y, 4, S.om?.includes(id) ? '#f4b03c' : '#fff', INK, 1.6); });
      T.forEach(s => { const d = s === S.a || s === S.b; if (d) g.vak(310, Y[s] - 17, 144, 34, 8, S.vraag ? '#e8eef5' : '#fbe3d3', S.vraag ? null : C2, 1.8); s === 'krokodil' ? sil(g, s, 334, Y[s] + 20, 40, { kleur: '#33475b', hoek: -TAU / 4 }) : sil(g, s, 334, Y[s] + 14, 28, { kleur: '#33475b', breed: 40 }); g.tekst(M.SOORT[s], 362, Y[s] + 5, { grootte: 14.5 }); });
      [400, 300, 200, 100, 0].forEach(q => { g.lijn([[X(q), 298], [X(q), 304]], INK, 1.5); g.tekst(q ? String(q) : 'nu', X(q), 317, { uitlijn: 'center', grootte: 13, vet: false }); }); g.lijn([[X(465), 298], [X(0), 298]], INK, 1.5); g.tekst('miljoen jaar geleden', 322, 317, { grootte: 13 });
    });
    if (S.vraag) return; if (v) balk(g, `Voorouder: ongeveer ${v.oud} miljoen jaar geleden`, `Oranje: de weg terug van ${M.SOORT[S.a]} en ${M.SOORT[S.b]} naar hun laatste gemeenschappelijke voorouder.`);
    else balk(g, 'Een stamboom', S.om?.length ? 'De takken zijn omgedraaid. Wie met wie verwant is, blijft gelijk.' : 'Rechts staan soorten van nu. Elk splitspunt is een gemeenschappelijke voorouder.');
  });
}

/* ---------- voorpoten ---------- */
const BOT = { op: C2, onder: '#d99a2b', pols: '#6d28d9', vinger: BLAUW };
export const POOT = {
  mens: { n: 'arm van een mens', op: [[56, 16], [56, 84]], onder: [[[50, 90], [46, 146]], [[62, 90], [62, 146]]], pols: [54, 156], vinger: [[[44, 164], [24, 188]], [[49, 168], [42, 214]], [[54, 169], [54, 220]], [[60, 168], [65, 214]], [[65, 165], [76, 202]]] },
  kat: { n: 'poot van een kat', op: [[72, 16], [44, 74]], onder: [[[44, 80], [58, 144]], [[34, 72], [50, 146]]], pols: [57, 155], vinger: [[[50, 162], [40, 180]], [[54, 166], [50, 206]], [[59, 167], [60, 210]], [[63, 165], [70, 206]], [[66, 161], [78, 194]]] },
  dolfijn: { n: 'vin van een dolfijn', op: [[54, 24], [54, 48]], onder: [[[46, 56], [43, 80]], [[64, 56], [68, 80]]], pols: [56, 91], vinger: [[[42, 100], [36, 120]], [[50, 101], [52, 156]], [[57, 101], [68, 178]], [[64, 100], [80, 158]], [[70, 97], [84, 122]]], vlies: [[34, 40], [28, 90], [34, 134], [56, 176], [84, 200], [92, 160], [92, 110], [80, 50], [54, 12], [34, 40]] },
  vleermuis: { n: 'vleugel van een vleermuis', op: [[16, 60], [38, 92]], onder: [[[38, 92], [66, 36]], [[34, 86], [50, 56]]], pols: [69, 28], vinger: [[[66, 22], [60, 6]], [[74, 26], [104, 44]], [[74, 30], [108, 96], [104, 150]], [[72, 34], [84, 110], [76, 186]], [[69, 36], [58, 120], [44, 196]]], vlies: [[16, 60], [38, 92], [66, 32], [104, 44], [108, 96], [104, 150], [92, 148], [76, 186], [60, 172], [44, 196], [30, 150], [16, 130], [16, 60]] }
};
export function voorpoot(g, id, x, y, s = 1) {
  const P = POOT[id], q = ([a, b]) => [x + a * s, y + b * s], c = g.ctx; if (P.vlies) { const L = rond(P.vlies.map(q)); c.beginPath(); L.forEach(p => c.lineTo(...p)); c.closePath(); c.fillStyle = '#dfe6ee'; c.fill(); }
  const bot = (L, k, d) => { const R = L.length > 2 ? rond(L.map(q)) : L.map(q); g.lijn(R, INK, d * s + 2.4); g.lijn(R, k, d * s); }; bot(P.op, BOT.op, id === 'dolfijn' ? 15 : 10); P.onder.forEach((o, i) => bot(o, BOT.onder, i ? 5 : 6.5)); P.vinger.forEach(v => bot(v, BOT.vinger, id === 'vleermuis' ? 3 : 4.6)); ovaal(g, ...q(P.pols), 12 * s, 6.5 * s, BOT.pols, INK, 1.2);
}
function poten(g, S) {
  g.kader(460, 404, () => {
    inRand(g, () => { vlak(g, '#fff'); if (S.soort === 'analoog') { voorpoot(g, 'vleermuis', 26, 34, 1.3); g.lijn([[230, 14], [230, 316]], g.K.line, 2); sil(g, 'vlinder', 345, 218, 150, { kleur: '#b0541a', breed: 206 }); g.tekst('vleugel van een vleermuis', 115, 306, { uitlijn: 'center', grootte: 15 }); g.tekst('vleugel van een vlinder', 345, 306, { uitlijn: 'center', grootte: 15 }); if (!S.vraag) { g.tekst('botten', 40, 28, { grootte: 14.5, kleur: C2 }); g.tekst('geen botten, een dun vlies', 250, 28, { grootte: 14.5, kleur: C2 }); } return; }
      ['mens', 'kat', 'dolfijn', 'vleermuis'].forEach((id, i) => { if (i) g.lijn([[i * 115, 14], [i * 115, 316]], g.K.line, 1.5); voorpoot(g, id, (id === 'vleermuis' ? 0 : 2) + i * 115, 18, id === 'vleermuis' ? .96 : 1); const [a, b] = POOT[id].n.split(' van een '); g.tekst(a, 57 + i * 115, 280, { uitlijn: 'center', grootte: 14.5 }); g.tekst(b, 57 + i * 115, 300, { uitlijn: 'center', grootte: 14.5 }); }); });
    if (!S.vraag) S.soort === 'analoog' ? balk(g, 'Zelfde taak, andere bouw', 'Beide vleugels zijn om te vliegen. Ze zijn los van elkaar ontstaan.') : balk(g, 'Zelfde bouwplan, andere taak', 'Steeds dezelfde botten: opperarm, onderarm, handwortel en vingers.');
  });
}

/* ---------- DNA ---------- */
const LK = { A: '#cfe3f7', T: '#fbe3b8', G: '#d5ecd9', C: '#ecd8ee' };
function strook(g, s, x, y, { b = 21, ander, nu } = {}) { [...s].forEach((l, i) => { const anders = ander && ander[i] !== l; g.vak(x + i * b, y, b - 2, 30, 4, LK[l], anders ? C2 : '#9aa7b5', anders ? 3.2 : 1); g.tekst(l, x + i * b + b / 2 - 1, y + 20, { uitlijn: 'center', grootte: 14.5 }); if (nu === i) g.vak(x + i * b - 2, y - 3, b + 2, 36, 5, null, C2, 3.5); }); }
function dna(g, S) {
  const n = M.verschil(S.a, S.b); g.kader(460, 404, () => {
    inRand(g, () => { vlak(g, '#f6f9f3'); [[S.a, 30], [S.b, 170]].forEach(([s, y], i) => { sil(g, s, 60, y + 74, 66, { kleur: i ? C2 : BLAUW, breed: 96 }); g.tekst(M.SOORT[s], 126, y + 52, { grootte: 17 }); strook(g, M.DNA[s], 21, y + 88, { ander: S.vraag || !i ? null : M.DNA[S.a] }); }); });
    if (!S.vraag) balk(g, S.a === S.b ? 'Dezelfde soort' : `${n} ${n === 1 ? 'verschil' : 'verschillen'} van de 20 letters`, 'Oranje rand: een andere letter. Dit stukje DNA is verzonnen, om het vergelijken te oefenen.');
  });
}
function mutsoort(g, S) {
  const t = S.stil || g.RM ? 9 : g.t % 9, f = S.vraag === 'voor' ? 0 : F(t, 2, 3.2), chr = (x, y, h, k) => { g.vak(x - 8, y, 16, h, 8, k, INK, 1.6); g.lijn([[x - 7, y + h * .4], [x + 7, y + h * .4]], INK, 2); }; g.kader(460, 404, () => {
    inRand(g, () => { vlak(g, '#fff');
      if (S.k === 'punt') { const A = 'ATGCCTAGATTCGGACATTA', B = 'ATGCCTAGGTTCGGACATTA'; g.tekst('voor', 21, 66, { grootte: 16 }); strook(g, A, 21, 78, { nu: f > .5 && !S.vraag ? 8 : undefined }); g.pijl(230, 124, 230, 168, C2, 4); doorzicht(g, f, () => { g.tekst('na', 21, 186, { grootte: 16 }); strook(g, B, 21, 198, { ander: S.vraag ? null : A }); }); }
      else { [['voor', 20], ['na', 246]].forEach(([n, x0], i) => doorzicht(g, i ? f : 1, () => { ovaal(g, x0 + 97, 172, 102, 128, '#f4ecfa', '#6d28d9', 3); g.tekst(n, x0 + 97, 32, { uitlijn: 'center', grootte: 16 }); [[104, '#d98a5b'], [78, '#6fa2d8'], [54, '#7fb87f']].forEach(([h, k], q) => { const x = x0 + 42 + q * 56; chr(x - 10, 122, h, k); chr(x + 10, 122, h, k); if (i && q === 2) { chr(x + 28, 122, h, k); if (!S.vraag) g.vak(x + 16, 114, 24, h + 16, 6, null, C2, 3); } }); })); } });
    if (!S.vraag) S.k === 'punt' ? balk(g, 'Puntmutatie', 'Eén letter in het DNA is veranderd.') : balk(g, 'Genoommutatie', 'Het aantal chromosomen is veranderd. Hier is er één te veel.');
  });
}

/* ---------- processen ---------- */
Object.assign(PROCES, {
  e_fossiel: { l: 25, naam: 'Zo ontstaat een fossiel', s: [[0, 'Een ammoniet sterft en zakt naar de bodem.'], [5, 'Zand en slib bedekken de schelp snel.'], [10, 'Er komen lagen bij. Onderin verandert het slib in steen.'], [15, 'De bodem komt omhoog en wordt land.'], [19.5, 'Regen en wind slijten de steen af. Het fossiel komt tevoorschijn.']], teken(g, t) {
    const op = F(t, 15, 19) * 62, slijt = F(t, 19.5, 23), LG = [['#b9a37d', 5, 9], ['#a8b0b8', 10, 11.5], ['#c7b48f', 11.5, 13], ['#9aa4ae', 13, 14.5]], bodem = 268 - op; vlak(g, '#dcebf5'); doorzicht(g, 1 - F(t, 15.5, 18), () => vlak(g, '#a9d3e8', 0, 34, 460, 296)); vlak(g, '#7d756a', 0, bodem, 460, 330 - bodem + 5);
    const y = t < 5 ? meng(70, bodem, F(t, .5, 4.4)) : bodem, dik = LG.map(([, a, b]) => F(t, a, b) * 40); let yy = bodem;
    LG.forEach(([k], i) => { const h = dik[i]; if (h > .5) { const c = g.ctx; c.fillStyle = mix(k, '#8d8f92', i < 2 ? F(t, 11, 15) * .5 : 0); c.beginPath(); c.moveTo(0, yy); c.lineTo(0, yy - h); const dal = x => Math.max(0, 1 - Math.abs(x - 230) / 130) ** .7 * slijt * 172, L = []; for (let x = 0; x <= 460; x += 10) L.push([x, Math.min(yy, Math.max(yy - h, bodem - 160 + dal(x)))]); L.forEach(p => c.lineTo(...p)); c.lineTo(460, yy); c.closePath(); c.fill(); g.lijn(L, '#5b6470', 1.4); } yy -= h; });
    if (t < 5) for (let i = 0; i < 14; i++) ovaal(g, ran(i) * 460, 60 + (ran(i, 2) * 200 + t * 12) % 200, 2, 2, '#c7b48f', null); if (t >= 5 && t < 14.5) for (let i = 0; i < 26; i++) { const q = 44 + (ran(i, 2) * 200 + t * 30) % 200; if (q < yy) ovaal(g, ran(i) * 460, q, 2.4, 2.4, '#8f7d58', null); }
    const bedekt = F(t, 6, 9) * (1 - F(t, 21.5, 23)); doorzicht(g, 1 - bedekt * .62, () => sil(g, 'ammoniet', 230, y, 44, { kleur: t > 13 ? '#4a463f' : '#a5602f', hoek: t < 4.4 ? Math.sin(t * 2) * .25 : 0 }));
    if (t > 19.5 && t < 23) for (let i = 0; i < 30; i++) { const q = ((ran(i, 4) + t * 1.3) % 1) * 130; g.lijn([[ran(i) * 460, q], [ran(i) * 460 - 3, q + 12]], '#6fa2c9', 2); } if (t > 5.5 && t < 9.5) label(g, 'slib', 70, bodem - 14); if (t > 13.5 && t < 19) label(g, 'steen', 70, bodem - 34); if (t < 15) g.tekst('zee', 14, 58, { grootte: 15, kleur: '#2f6f8f' }); if (t > 23) label(g, 'fossiel', 320, bodem - 60, 254, bodem - 28); } },
  e_soort: { l: 28, naam: 'Van één soort naar twee soorten', s: [[0, 'Eén soort hagedis leeft in één gebied.'], [4, 'Een rivier splitst het gebied. De groepen komen niet meer bij elkaar.'], [9, 'In elke groep ontstaan andere mutaties. Ook de selectie verschilt.'], [17, 'Na heel veel generaties verdwijnt de rivier.'], [21.5, 'Ze kunnen samen geen vruchtbare jongen meer krijgen: twee soorten.']], teken(g, t) {
    const r = F(t, 4, 6.5) * (1 - F(t, 17, 19.5)), d = F(t, 9.5, 16.5); vlak(g, '#e6d3ac'); const c = g.ctx; c.fillStyle = '#7d756a'; c.beginPath(); c.moveTo(250, 0); c.bezierCurveTo(200, 110, 280, 220, 220, 330); c.lineTo(460, 330); c.lineTo(460, 0); c.closePath(); c.fill();
    for (let i = 0; i < 26; i++) { const x = ran(i, 1) * 460, y = ran(i, 2) * 330; ovaal(g, x, y, 9, 5, x < 236 ? '#d6bf8f' : '#6a6359', null); }
    if (r > .01) { const L = rond([[252, -10], [226, 90], [252, 190], [222, 340]]); g.lijn(L, '#4f93bd', 58 * r); g.lijn(L, '#8cc3e0', 48 * r); if (r > .8) g.tekst('rivier', 238, 168, { uitlijn: 'center', grootte: 15, kleur: '#0f3f5c' }); }
    const over = F(t, 19, 21.5); for (let i = 0; i < 10; i++) { const R = i % 2, k = Math.floor(i / 2), thuis = R ? [320 + (k % 2) * 86, 84 + k * 50] : [58 + (k % 2) * 86, 84 + k * 50], wis = i === 4 || i === 5, start = i === 2 || i === 7 ? [230, thuis[1]] : thuis, x = meng(meng(start[0], thuis[0], F(t, 3.4, 4.6)), wis ? (R ? 262 : 196) : thuis[0], wis ? over : 0) + Math.sin(t * .8 + i) * 5, y = meng(thuis[1], 190, wis ? over : 0) + Math.cos(t * .7 + i * 2) * 4; sil(g, 'hagedis', x, y + 24, 58, { kleur: mix('#8c6a3f', R ? '#2f2a26' : '#c98b2e', d), rand: '#2a2016', dik: 1, spiegel: R === 1, breed: meng(60, R ? 74 : 52, d) }); }
    if (t > 21.5) { g.bol(229, 122, 20, '#fff', C2, 3); g.lijn([[220, 113], [238, 131]], C2, 5); g.lijn([[238, 113], [220, 131]], C2, 5); g.tekst('soort 1', 90, 30, { uitlijn: 'center', grootte: 17, achter: true }); g.tekst('soort 2', 370, 30, { uitlijn: 'center', grootte: 17, achter: true }); } } },
  e_mutatie: { l: 24, naam: 'Een mutatie', s: [[0, 'In elke celkern zit DNA, met daarin de erfelijke informatie.'], [4.5, 'Uv-straling uit zonlicht raakt het DNA in een cel.'], [8.5, 'Eén letter verandert. Dat is een mutatie.'], [13, 'In een huidcel blijft de mutatie bij deze persoon.'], [18, 'In een eicel of zaadcel kan de mutatie naar een kind gaan.']], teken(g, t) {
    vlak(g, '#f4ecfa'); const A = 'GATTCGGACATTAG', f = F(t, 8.5, 9.6), k = F(t, 12.5, 13.5), y = meng(120, 34, k), b = 31; [...A].forEach((l, i) => { const m = i === 6 && f > .5, q = m ? 'T' : l; g.vak(13 + i * b, y, b - 3, 44, 5, LK[q], i === 6 && f > 0 ? C2 : '#9aa7b5', i === 6 && f > 0 ? 4 : 1.2); g.tekst(q, 13 + i * b + b / 2 - 1.5, y + 29, { uitlijn: 'center', grootte: 19 }); });
    if (k < .5) g.tekst('een stukje DNA', 230, y + 72, { uitlijn: 'center', grootte: 16 }); if (t > 4.5 && t < 9.4) { const v = klem((t - 4.8) / 3.7), L = []; for (let s = 0; s <= v; s += .02) L.push([meng(60, 210, s), meng(8, 112, s) + Math.sin(s * 40) * 5]); g.lijn(L, '#7c3aed', 4); g.tekst('uv-straling', 130, 34, { grootte: 15, kleur: '#5b21b6' }); }
    if (k > .01) doorzicht(g, k, () => { vlak(g, '#fff', 12, 96, 212, 222); g.tekst('huidcel', 118, 118, { uitlijn: 'center', grootte: 16 }); sil(g, 'mens', 118, 306, 172, { kleur: '#8fa0b5' }); g.bol(124, 186, 6, C2, '#fff', 2); });
    const q = F(t, 18, 18.8); if (q > 0) doorzicht(g, q, () => { vlak(g, '#fff', 236, 96, 212, 222); g.tekst('geslachtscel', 342, 118, { uitlijn: 'center', grootte: 16 }); sil(g, 'mens', 300, 306, 172, { kleur: '#8fa0b5' }); g.bol(300, 218, 6, C2, '#fff', 2); const r = F(t, 20, 21.5); doorzicht(g, r, () => { g.pijl(326, 220, 366, 232, INK, 3); sil(g, 'mens', 396, 306, 104, { kleur: '#5b8fd6' }); [[396, 212], [392, 236], [402, 250], [394, 272], [398, 290]].forEach(([x, y]) => g.bol(x, y, 4, C2, '#fff', 1.4)); g.tekst('kind', 396, 190, { uitlijn: 'center', grootte: 14 }); }); }); } }
});
export const SCENES = { proces, kevers, honden, bacterien, genen, pool, snavel, klok, balken, lagen, boom, poten, dna, mutsoort };
