/* Leven en ordening – de beelden (canvas). Silhouetten: ../silhouet.js. Tekenvlak: 460 × 404, met een balk onder het beeld. */
import * as M from './model.js';
import { sil } from '../silhouet.js';
import { klem, F, meng, INK, TAU, ovaal, vlak, label, doorzicht, rond, maat, ran } from '../tekenhulp.js';

export const balk = (g, kop, zin) => { g.vak(0, 336, 460, 68, 8, g.K.wash, null); g.tekst(kop, 12, 359, { grootte: 18, kleur: g.K.vak }); g.tekst(zin, 12, 381, { grootte: 14, vet: false, max: 436 }); };
/** Tekent binnen een vlak van 460 × 330 met een rand. */
export const inRand = (g, fn) => { const c = g.ctx; c.save(); c.beginPath(); c.roundRect(0, 0, 460, 330, 10); c.clip(); fn(); c.restore(); g.vak(0, 0, 460, 330, 10, null, g.K.line, 2); };
export const hoofd = s => s[0].toUpperCase() + s.slice(1);
export const KL = { zoogdier: '#8a5a2b', vogel: '#1d5fb8', reptiel: '#5b7f1f', amfibie: '#0f8a7a', vis: '#5a6fc0', geleed: '#b0541a', week: '#8a4a86', worm: '#b05a6a', stekel: '#a07000', netel: '#4a7fa5' };
const VREEMD = '#c99a06';

/* ---------- leeft het? ---------- */
function ding(g, id, x, y, t) {
  const c = g.ctx;
  if (id === 'hond') sil(g, 'hond', x, y, 150 + Math.sin(t * 2) * 1.5, { kleur: '#8a5a2b', breed: 190 });
  if (id === 'boom') sil(g, 'boom', x, y, 190, { kleur: '#3f7a35', breed: 200, hoek: Math.sin(t * .8) * .012 });
  if (id === 'zwam') sil(g, 'zwam', x, y, 130, { kleur: '#a5482f', breed: 150 });
  if (id === 'bacterie') { sil(g, 'bacterie', x + Math.sin(t * 1.4) * 8, y - 20, 130, { kleur: '#5b7f1f', breed: 160, hoek: Math.sin(t) * .1 }); g.tekst('sterk vergroot', x, y + 8, { uitlijn: 'center', grootte: 14, vet: false }); }
  if (id === 'vuur') { g.vak(x - 60, y - 16, 120, 14, 6, '#7a5218'); g.vak(x - 44, y - 28, 92, 14, 6, '#8f6424'); [[70, '#f08a1c'], [44, '#ffc21a'], [22, '#fff3b0']].forEach(([b, k], i) => { const h = b * 1.9 + Math.sin(t * 7 + i) * 7; c.beginPath(); c.moveTo(x - b * .7, y - 24); c.bezierCurveTo(x - b * .9, y - 24 - h * .5, x - 8 + Math.sin(t * 5 + i) * 6, y - 24 - h * .6, x + Math.sin(t * 6) * 5, y - 24 - h); c.bezierCurveTo(x + 10, y - 24 - h * .6, x + b * .9, y - 24 - h * .5, x + b * .7, y - 24); c.closePath(); c.fillStyle = k; c.fill(); }); }
  if (id === 'robot') { const q = x + Math.sin(t * .9) * 26; g.vak(q - 62, y - 40, 124, 32, 14, '#5b6b80', INK, 2); g.vak(q - 24, y - 50, 48, 12, 5, '#8fa0b5', INK, 1.6); g.bol(q - 40, y - 26, 5, '#39d06a'); [-34, 34].forEach(d => g.bol(q + d, y - 8, 9, '#2a3340')); for (let i = 0; i < 5; i++) g.bol(x + 78 + i * 6, y - 3 - ran(i) * 5, 2.4, '#a08a60', null); }
  if (id === 'steen') { g.lijn([[x - 74, y - 4], [x - 60, y - 58], [x - 10, y - 84], [x + 44, y - 66], [x + 76, y - 20], [x + 66, y - 3], [x - 74, y - 4]], INK, 3); c.beginPath(); [[-74, -4], [-60, -58], [-10, -84], [44, -66], [76, -20], [66, -3]].forEach(([a, b], i) => i ? c.lineTo(x + a, y + b) : c.moveTo(x + a, y + b)); c.closePath(); c.fillStyle = '#a3abb5'; c.fill(); g.lijn([[x - 10, y - 84], [x + 6, y - 40], [x + 66, y - 3]], '#7d8794', 2); g.lijn([[x + 6, y - 40], [x - 60, y - 30]], '#7d8794', 2); }
  if (id === 'plank') { g.vak(x - 90, y - 56, 180, 46, 4, '#d9a866', '#7a5218', 2.5); [-44, -33, -22].forEach((d, i) => g.lijn(rond([[x - 88, y + d], [x - 30, y + d - 4 + i * 2], [x + 30, y + d + 4], [x + 88, y + d]]), '#a87836', 2)); ovaal(g, x + 20, y - 33, 12, 7, '#b88442', '#7a5218', 2); }
  if (id === 'schelp') { c.beginPath(); c.moveTo(x, y - 6); c.bezierCurveTo(x - 90, y - 30, x - 70, y - 110, x, y - 112); c.bezierCurveTo(x + 70, y - 110, x + 90, y - 30, x, y - 6); c.fillStyle = '#f0cdb4'; c.fill(); c.strokeStyle = '#8f5a3c'; c.lineWidth = 3; c.stroke(); [-52, -28, 0, 28, 52].forEach(d => g.lijn([[x, y - 8], [x + d, y - 104 + Math.abs(d) * .45]], '#b98262', 2)); }
}
function leeft(g, S) {
  const D = M.DING[S.ding], t = S.stil ? 1 : g.t, K = g.K; g.kader(460, 404, () => {
    inRand(g, () => {
      vlak(g, '#eef6fb'); vlak(g, '#e3ecd6', 0, 250, 240, 80); vlak(g, '#fff', 240, 0, 220, 330); g.lijn([[240, 0], [240, 330]], K.line, 2); ding(g, S.ding, 120, 270, t);
      g.tekst(D.n, 120, 308, { uitlijn: 'center', grootte: 18 }); g.tekst('Levenskenmerken', 254, 28, { grootte: 16 });
      M.KENMERK.forEach((k, i) => { const y = 60 + i * 38, ja = D.ja.includes(k.id), lijkt = D.lijkt?.includes(k.id), aan = !S.vraag && (S.stil || g.RM || t > .4 + i * .35); g.bol(268, y - 5, 12, !aan ? '#fff' : ja ? '#cdebd6' : lijkt ? '#fff0c4' : '#eef0f4', !aan ? K.line : ja ? K.groen : lijkt ? VREEMD : '#8a94a5', 2); if (aan) g.tekst(ja ? '✓' : lijkt ? '~' : '–', 268, y + 1, { uitlijn: 'center', grootte: 16 }); g.tekst(k.n, 290, y, { grootte: 14.5, kleur: aan && !ja && !lijkt ? K.soft : INK, vet: aan && ja }); });
      if (!S.vraag && D.lijkt) g.tekst('~ lijkt er alleen op', 268, 322, { grootte: 14, kleur: K.soft, vet: false });
    });
    if (!S.vraag) balk(g, hoofd(D.stand), D.zin);
  });
}

/* ---------- de levenskenmerken één voor één ---------- */
export const PROEF = {
  stof: { n: 'stofwisseling', l: 12, zin: ['Het konijn eet. Voedsel levert energie en bouwstoffen.', 'Het ademt: er gaat zuurstof in en koolstofdioxide uit.', 'Afvalstoffen gaan het lichaam uit.'] },
  groei: { n: 'groei en ontwikkeling', l: 12, zin: ['Een kikker begint als eitje in het water.', 'Er komt een kikkervisje uit. Dat groeit.', 'Het krijgt poten. De bouw verandert: dat is ontwikkeling.', 'De kikker is volwassen.'] },
  voort: { n: 'voortplanting', l: 11, zin: ['Een hen en een haan paren.', 'De hen legt een bevrucht ei.', 'Er komt een kuiken uit. Er is een nieuw organisme.'] },
  prikkel: { n: 'reageren op prikkels', l: 12, zin: ['De muis zit rustig. De plant staat rechtop.', 'De kat komt eraan en van rechts valt licht op de plant.', 'De muis rent weg. De plant groeit naar het licht.'] }
};
const visje = (g, x, y, s, t, poot) => { g.lijn(rond([0, 1, 2, 3, 4].map(i => [x + 10 * s + i * 13 * s, y + Math.sin(t * 6 - i) * (1.5 + i * 1.7) * s])), '#3f5a3a', 7 * s); ovaal(g, x, y, 17 * s, 12 * s, '#4f6f48', INK, 1.6); g.bol(x - 9 * s, y - 4 * s, 2.6 * s, '#fff'); if (poot > .02) [[8, 9], [14, 8]].forEach(([a, b], i) => g.lijn([[x + a * s, y + b * s], [x + (a + 6 * poot) * s, y + (b + 12 * poot) * s], [x + (a + 15 * poot) * s, y + (b + 12 * poot + i * 3) * s]], '#4f6f48', 4 * s)); };
function plantje(g, x, y, buig) { const P = rond([[x, y], [x, y - 40], [x + buig * .35, y - 80], [x + buig, y - 116]]); g.lijn(P, '#3f8a35', 6); ovaal(g, x - 15, y - 48, 17, 7, '#57a64a', '#2f6b28', 1.6, .4); ovaal(g, x + 16 + buig * .2, y - 70, 17, 7, '#57a64a', '#2f6b28', 1.6, -.4); ovaal(g, x + buig + 6, y - 120, 19, 9, '#57a64a', '#2f6b28', 1.6, -.5 + buig * .012); }
function kenmerk(g, S) {
  const P = PROEF[S.k], n = P.zin.length, t = S.stil || g.RM ? P.l - .5 : g.t % P.l, d = P.l / n, nu = Math.min(n - 1, Math.floor(t / d)); g.kader(460, 404, () => {
    inRand(g, () => {
      vlak(g, '#eaf5fb'); if (S.k !== 'groei') vlak(g, '#d9e8c4', 0, 236, 460, 94);
      if (S.k === 'stof') {
        const kauw = nu === 0 ? Math.abs(Math.sin(t * 6)) * 3 : 0; for (let i = 0; i < 9; i++) { const h = i < 5 ? 44 * (1 - .75 * F(t, i * .7, i * .7 + .6)) : 44; g.lijn([[60 + i * 11, 262], [57 + i * 11 + (i % 3) * 3, 262 - h]], '#4f9a3a', 5); } sil(g, 'konijn', 250, 264 + kauw, 170, { kleur: '#8a6f55' });
        if (nu >= 1) { const a = F(t, d, d + .6); doorzicht(g, a, () => { for (let i = 0; i < 3; i++) { const u = (t * .5 + i / 3) % 1; g.bol(meng(30, 148, u), meng(120, 168, u), 10, '#ef6a6a'); g.bol(meng(148, 40, u), meng(186, 214, u), 10, '#8a8f9a'); } label(g, 'zuurstof in', 74, 104); label(g, 'koolstofdioxide uit', 78, 236); }); }
        if (nu >= 2) { const a = F(t, 2 * d, 2 * d + .6); doorzicht(g, a, () => { for (let i = 0; i < 5; i++) { const u = klem((t - 2 * d - i * .5) / .6); if (u > 0) g.bol(352 + i * 11, meng(224, 268 + (i % 2) * 5, u), 5, '#6b5030'); } label(g, 'afvalstoffen uit', 380, 306); }); }
      }
      if (S.k === 'groei') {
        vlak(g, '#cfe8f2', 0, 120, 460, 210); const a = 1 - F(t, d - .4, d + .3), b = F(t, d - .3, d + .4) * (1 - F(t, 3 * d - .5, 3 * d + .2)), k = F(t, 3 * d - .4, 3 * d + .3);
        doorzicht(g, a, () => { for (let i = 0; i < 12; i++) { const x = 170 + (i % 4) * 36 + (i > 3 && i < 8 ? 16 : 0), y = 190 + Math.floor(i / 4) * 32 + Math.sin(t * 2 + i) * 2; g.bol(x, y, 17, 'rgba(255,255,255,.75)', '#7fa7b5', 1.6); g.bol(x, y, 6 + t * .6, '#2f3b2c'); } });
        doorzicht(g, b, () => visje(g, 200 + Math.sin(t) * 12, 220, meng(1.2, 3.1, F(t, d, 2.8 * d)), t, F(t, 2 * d, 2.8 * d))); doorzicht(g, k, () => { ovaal(g, 236, 268, 120, 22, '#86b36a', '#4f7a3a', 2); sil(g, 'kikker', 236, 264, 150, { kleur: '#4f7f3a' }); });
        g.tekst('water', 14, 142, { grootte: 14, kleur: '#2f6f8a' });
      }
      if (S.k === 'voort') {
        const weg = F(t, d - .3, d + .5); sil(g, 'haan', meng(150, 84, weg), 262, 160, { kleur: '#a5482f' }); sil(g, 'kip', meng(290, 200, weg), 262, 130, { kleur: '#8a5a2b', spiegel: false }); const uit = F(t, 2 * d, 2 * d + .8);
        if (nu >= 1) doorzicht(g, F(t, d, d + .8), () => { if (uit < 1) ovaal(g, 350 + (t > 2 * d - 1 ? Math.sin(t * 22) * 2 : 0), 244, 22, 28, '#f7ead2', '#a5683a', 2.5); if (uit > 0) { doorzicht(g, uit, () => { ovaal(g, 350, 246, 22, 18, '#ffd34a', '#a07000', 2); g.bol(344, 220, 13, '#ffd34a', '#a07000', 2); g.bol(340, 217, 2.4, INK, null); g.lijn([[331, 221], [323, 224], [332, 226]], '#e07a1a', 3); g.lijn([[344, 262], [344, 272]], '#e07a1a', 3); g.lijn([[356, 262], [356, 272]], '#e07a1a', 3); g.lijn([[380, 268], [390, 258], [400, 268], [412, 262]], '#a5683a', 3); }); } });
        label(g, 'haan', meng(150, 84, weg), 292); label(g, 'hen', meng(290, 200, weg), 292); if (nu >= 1) label(g, nu > 1 ? 'kuiken' : 'bevrucht ei', 350, 292);
      }
      if (S.k === 'prikkel') {
        g.lijn([[232, 0], [232, 330]], K1, 2); const ren = F(t, 2 * d + .1, 2 * d + 1.6), kat = F(t, d, d + 1.6); sil(g, 'kat', meng(-90, 66, kat), 262, 92, { kleur: '#6b5a4a', spiegel: true }); const mx = meng(182, 330, ren); g.ctx.save(); g.ctx.beginPath(); g.ctx.rect(0, 0, 232, 330); g.ctx.clip(); sil(g, 'muis', mx, 262, 38, { kleur: '#8a8f9a' }); g.ctx.restore();
        g.vak(326, 262, 60, 38, 6, '#c2632b', '#7a3a16', 2); plantje(g, 356, 262, 34 * F(t, d + 1, 3 * d - .8)); if (nu >= 1) for (let i = 0; i < 3; i++) { const u = (t * .7 + i / 3) % 1; doorzicht(g, Math.min(1, u * 5, (1 - u) * 5), () => g.pijl(meng(456, 424, u), 92 + i * 30, meng(434, 402, u), 98 + i * 30, '#e0a800', 4)); } g.tekst('dier', 14, 26, { grootte: 15 }); g.tekst('plant', 246, 26, { grootte: 15 });
      }
    });
    if (S.vraag) return; balk(g, `${hoofd(P.n)} · ${nu + 1} van ${n}`, P.zin[nu]);
  });
}
const K1 = '#b9c6d8';

/* ---------- de cel en de vier rijken ---------- */
const RK = { bacterie: '#5b7f1f', schimmel: '#a5482f', plant: '#3f8a35', dier: '#8a5a2b' };
function cel(g, S) {
  const k = M.rijkVan(S), t = S.stil ? 1 : g.t, c = g.ctx; g.kader(460, 404, () => {
    inRand(g, () => {
      vlak(g, '#f6f9f3'); const x = 178, y = 172, a = 132 + Math.sin(t) * 1.5, b = 104;
      if (S.wand) g.vak(x - a - 14, y - b - 14, 2 * a + 28, 2 * b + 28, 40, '#c9dba8', '#5b7f1f', 3); g.vak(x - a, y - b, 2 * a, 2 * b, S.wand ? 32 : 98, '#fdf3dc', '#c08a3a', 3.5);
      if (S.kern) { ovaal(g, x - 46, y - 20, 38, 34, '#c9b6e4', '#5a3f8a', 3); g.bol(x - 50, y - 24, 10, '#7a5cb0', '#5a3f8a', 2); } else g.lijn(rond([[x - 70, y - 10], [x - 40, y - 44], [x - 10, y - 8], [x - 40, y + 20], [x - 66, y + 4], [x - 30, y - 20], [x - 8, y - 36]]), '#5a3f8a', 4);
      if (S.groen) for (let i = 0; i < 9; i++) { const q = i / 9 * TAU + t * .08, u = x + Math.cos(q) * 98, w = y + Math.sin(q) * 72; ovaal(g, u, w, 15, 9, '#57a64a', '#2f6b28', 2, q + 1.4); }
      if (S.vraag !== 'kaal') { label(g, S.kern ? 'celkern' : 'los DNA, geen celkern', S.kern ? 100 : 122, 92 + (S.kern ? 0 : 0), x - 48, y - 38); if (S.wand) label(g, 'celwand', 64, 316, 70, 282); label(g, 'celmembraan', 246, 316, 236, 275); if (S.groen) label(g, 'bladgroenkorrel', 214, 118, 262, 128); }
      g.vak(326, 20, 122, 290, 10, '#fff', g.K.line, 2); if (S.vraag) { g.tekst('?', 387, 180, { uitlijn: 'center', grootte: 60, kleur: g.K.soft }); return; }
      if (k) { sil(g, M.RIJK[k].sil, 387, 204, 130, { kleur: RK[k], breed: 104 }); g.tekst(M.RIJK[k].n, 387, 246, { uitlijn: 'center', grootte: 18, kleur: RK[k] }); } else g.tekst('komt niet voor', 387, 160, { uitlijn: 'center', grootte: 15, max: 100 }); void c;
    });
    if (!S.vraag) balk(g, k ? `Rijk: ${M.RIJK[k].n}` : 'Zo’n cel bestaat niet', k ? `Deze organismen hebben ${M.RIJK[k].cellen}. Ze ${M.RIJK[k].eet}.` : S.groen ? 'Bladgroenkorrels vind je alleen in cellen met een kern én een celwand.' : 'Een cel zonder kern heeft bijna altijd een celwand.');
  });
}
function rijken(g, S) {
  g.kader(460, 404, () => { inRand(g, () => { vlak(g, '#f6f9f3'); Object.entries(M.RIJK).forEach(([k, r], i) => { const x = 10 + i % 2 * 224, y = 10 + (i > 1 ? 158 : 0), aan = !S.aan || S.aan === k; doorzicht(g, aan ? 1 : .35, () => { g.vak(x, y, 216, 150, 10, '#fff', S.aan === k ? RK[k] : g.K.line, S.aan === k ? 4 : 2); sil(g, r.sil, x + 54, y + 128, 100, { kleur: RK[k], breed: 92 }); if (S.vraag) return; g.tekst(r.n, x + 108, y + 32, { grootte: 17, kleur: RK[k] }); [[r.kern, 'celkern'], [r.wand, 'celwand'], [r.groen, 'bladgroen']].forEach(([q, w], j) => { g.tekst(q ? '✓' : '–', x + 108, y + 64 + j * 26, { grootte: 16, kleur: q ? g.K.groen : g.K.soft }); g.tekst(w, x + 126, y + 64 + j * 26, { grootte: 14.5, vet: q, kleur: q ? INK : g.K.soft }); }); }); }); }); if (!S.vraag) S.aan ? balk(g, hoofd(M.RIJK[S.aan].n), `Ze hebben ${M.RIJK[S.aan].cellen}. Ze ${M.RIJK[S.aan].eet}.`) : balk(g, 'Vier rijken', 'Je deelt organismen in door naar hun cellen te kijken.'); });
}

/* ---------- dieren ---------- */
const WATER = { dolfijn: 1, baars: 1, haai: 1, inktvis: 1, kwal: 1, zeester: 1, zeeegel: 1, krab: 1 }, LUCHT = { vleermuis: 1, vlinder: 1, bij: 1 }, HOOG = { vleermuis: 110, vlinder: 130, bij: 110, dolfijn: 90, haai: 110, baars: 100, slak: 110, regenworm: 110, krab: 120, duizendpoot: 110, zeester: 140 };
function plek(g, id, t, x = 0, y = 0, w = 460, h = 330) { const c = g.ctx; if (WATER[id]) { vlak(g, '#cfe8f4', x, y, w, h); for (let i = 0; i < 4; i++) g.lijn(rond([0, 1, 2, 3, 4].map(q => [x + q * w / 4, y + 18 + i * h / 4 + Math.sin(q * 1.6 + t + i) * 4])), '#b0d6e8', 2); vlak(g, '#e8d9b0', x, y + h - 24, w, 24); } else { vlak(g, '#eaf5fb', x, y, w, h); vlak(g, '#d9e8c4', x, y + h * .74, w, h * .26); } void c; }
function dier(g, S) {
  const D = M.DIER[S.id], G = M.kenm(S.id), t = S.stil ? 1 : g.t, kl = KL[D.g]; g.kader(460, 404, () => {
    if (S.vraag === 'kaal') { inRand(g, () => { plek(g, S.id, t); const w = WATER[S.id] || LUCHT[S.id]; sil(g, S.id, 230, w ? 240 : 290, Math.min(220, (HOOG[S.id] || 150) * 1.4), { kleur: '#33475b', breed: 330 }); }); return; }
    inRand(g, () => {
      plek(g, S.id, t, 0, 0, 460, G.wervel ? 196 : 224); const zw = WATER[S.id] || LUCHT[S.id], y = zw ? 150 + Math.sin(t * 1.5) * 5 : 178; sil(g, S.id, zw ? 230 + Math.sin(t * .7) * 10 : 230, y, HOOG[S.id] || 150, { kleur: S.vraag ? '#33475b' : kl, breed: 240 });
      const V = G.wervel ? [['huid', G.huid], ['ademt met', G.adem], ['jongen', G.jong], ['lichaamswarmte', G.temp]] : [['lijf', G.huid], ...(D.poten ? [['poten', D.poten > 10 ? 'heel veel' : String(D.poten)]] : [])], h0 = G.wervel ? 196 : 224; vlak(g, '#fff', 0, h0, 460, 330 - h0); g.lijn([[0, h0], [460, h0]], g.K.line, 2);
      if (S.vraag !== 'kaal') V.forEach(([a, b], i) => { const yy = h0 + 27 + i * 31; g.tekst(a, 16, yy, { grootte: 14.5, kleur: g.K.soft }); g.tekst(b, 142, yy, { grootte: 14.5, max: 300 }); });
    });
    if (!S.vraag) balk(g, `${hoofd(D.n)}: ${D.poten ? `geleedpotige, ${M.geleed(D.poten)}` : G.een}`, D.let || (G.wervel ? 'Dit dier heeft een wervelkolom. Het is een gewerveld dier.' : 'Dit dier heeft geen wervelkolom. Het is een ongewerveld dier.'));
  });
}
const WERVEL = { kat: [[45, 35], [75, 62], [110, 62], [160, 68], [210, 86], [250, 100]], merel: [[232, 16], [218, 40], [200, 62], [150, 76], [110, 78], [90, 72]], hagedis: [[200, 16], [165, 42], [130, 75], [100, 105], [65, 130], [35, 165], [15, 215], [5, 265]], kikker: [[225, 35], [170, 45], [110, 75], [55, 115], [28, 158]], baars: [[40, 72], [90, 62], [150, 66], [200, 72], [235, 74]] }, WMAAT = { kat: [280, 212], merel: [280, 198], hagedis: [228, 280], kikker: [269, 280], baars: [280, 120] };
function wervel(g, S) {
  const t = S.stil || g.RM ? 9 : g.t, plaats = [['kat', 92, 142], ['merel', 236, 142], ['hagedis', 376, 144], ['kikker', 150, 306], ['baars', 322, 282]]; g.kader(460, 404, () => {
    inRand(g, () => {
      vlak(g, '#f6f9f3'); plaats.forEach(([id, x, y], i) => { const [w, h] = WMAAT[id], s = Math.min(124 / h, 140 / w), P = rond(WERVEL[id]).map(([a, b]) => [x - w * s / 2 + a * s, y - h * s + b * s]), m = maat(P), aan = S.vraag ? 0 : F(t, i * .7, i * .7 + .8); sil(g, id, x, y, 124, { kleur: '#b9c6d3', breed: 140 }); if (aan > 0) for (let k = 0; k <= 15; k++) { if (k / 15 > aan) break; const [a, b] = m(k / 15); g.vak(a - 3.5, b - 3.5, 7, 7, 2, '#c2410c', '#fff', 1); } if (!S.vraag) g.tekst(M.DIER[id].n, x, y + 17, { uitlijn: 'center', grootte: 14.5 }); });
    });
    if (!S.vraag) balk(g, 'Gewervelde dieren', 'Oranje: de wervelkolom. Die loopt van de kop tot in de staart. Hij bestaat uit losse wervels.');
  });
}
const LEDEN = { zoogdier: ['kat', 'dolfijn', 'vleermuis'], vogel: ['merel', 'pinguin'], reptiel: ['hagedis', 'slang', 'schildpad'], amfibie: ['kikker', 'salamander'], vis: ['baars', 'haai'], geleed: ['vlinder', 'spin', 'krab', 'duizendpoot'], week: ['slak', 'inktvis'], worm: ['regenworm'], stekel: ['zeester', 'zeeegel'], netel: ['kwal'] };
function groepen(g, S) {
  const L = Object.entries(M.GROEP).filter(([, x]) => x.wervel === !!S.wervel); g.kader(460, 404, () => {
    inRand(g, () => { vlak(g, '#f6f9f3'); L.forEach(([k, G], i) => { const y = 7 + i * 64, aan = !S.aan || S.aan === k; doorzicht(g, aan ? 1 : .32, () => { g.vak(8, y, 444, 59, 9, '#fff', S.aan === k ? KL[k] : g.K.line, S.aan === k ? 4 : 1.6); if (!S.vraag) g.tekst(G.n, 20, y + 26, { grootte: 16, kleur: KL[k] }); if (!S.vraag) g.tekst(G.wervel ? `huid: ${G.huid}` : { geleed: 'pantser en gewrichten', week: 'zacht lijf', worm: 'lijf met ringen', stekel: 'vijf gelijke delen', netel: 'netelcellen' }[k], 20, y + 46, { grootte: 14, vet: false }); LEDEN[k].forEach((q, j) => sil(g, q, 236 + j * 62, y + 54, 46, { kleur: KL[k], breed: 58 })); }); }); });
    if (!S.vraag) S.aan ? balk(g, hoofd(M.GROEP[S.aan].n), `${S.wervel ? 'Gewerveld' : 'Ongewerveld'}. ${hoofd(M.GROEP[S.aan].huid)}.`) : balk(g, S.wervel ? 'Vijf groepen gewervelde dieren' : 'Vijf groepen ongewervelde dieren', S.wervel ? 'Ze hebben allemaal een wervelkolom.' : 'Ze hebben geen wervelkolom. Er zijn nog meer groepen, zoals sponzen.');
  });
}
function temp(g, S) {
  const t = S.stil || g.RM ? 5 : g.t % 8, b = Math.min(1, t / 5), nu = meng(0, 35, b), K = g.K; g.kader(460, 404, () => {
    inRand(g, () => {
      vlak(g, '#fff'); const { X, Y } = g.assen({ x: 56, y: 40, w: 280, h: 236 }, { xmin: 0, xmax: 40, ymin: 0, ymax: 45, xl: 'buitentemperatuur (°C)', yl: 'temperatuur van het dier (°C)', xt: [0, 10, 20, 30, 40], yt: [0, 10, 20, 30, 40] });
      [['merel', 'vogel'], ['kat', 'zoogdier'], ['hagedis', 'reptiel']].forEach(([id, gr], i) => { g.lijn([[X(0), Y(M.lijf(gr, 0))], [X(nu), Y(M.lijf(gr, nu))]], KL[gr], 4, i === 0 ? [7, 6] : []); g.bol(X(nu), Y(M.lijf(gr, nu)), 6, KL[gr]); const y = [66, 146, 236][i]; if (!S.vraag) { sil(g, id, 400, y + 26, 46, { kleur: KL[gr], breed: 70 }); g.tekst(M.DIER[id].n, 400, y + 43, { uitlijn: 'center', grootte: 14, kleur: KL[gr] }); } });
    });
    if (!S.vraag) balk(g, `Buiten is het ${Math.round(nu)} °C`, 'De kat en de merel houden zichzelf warm. De hagedis wordt warm als de omgeving warm wordt.');
  });
}

/* ---------- een boon in natte watten ---------- */
function zaad(g, S) {
  const t = S.vraag || g.RM ? (S.vraag ? 0 : 99) : g.t, w = F(t, 1, 3.5), k = F(t, 3, 6); g.kader(460, 404, () => {
    inRand(g, () => {
      vlak(g, '#eaf5fb'); vlak(g, '#d9e8c4', 0, 268, 460, 62); ovaal(g, 230, 262, 120, 26, '#fff', g.K.line, 2);
      if (w > 0) [[-34, 24], [6, 40], [42, 26]].forEach(([a, b]) => g.lijn(rond([[232, 236], [232 + a * .5 * w, 236 + b * .7 * w], [232 + a * w, 236 + b * w]]), '#c9ad86', 4));
      if (k > 0) { g.lijn(rond([[230, 224], [234, 224 - 60 * k], [230, 224 - 120 * k]]), '#57a64a', 7); [-1, 1].forEach(z => ovaal(g, 230 + z * 26 * k, 224 - 122 * k, 26 * k, 13 * k, '#57a64a', '#2f6f2a', 2)); }
      ovaal(g, 230, 226, 30, 19, '#8a4b2b', '#5a2e18', 2.5); ovaal(g, 230, 219, 8, 3, '#e9d3b0');
    });
    if (!S.vraag) balk(g, 'Het zaadje kiemt', 'Er komt eerst een wortel uit, daarna een stengel met blaadjes.');
  });
}

/* ---------- zoekkaart ---------- */
function zoek(g, S) {
  const z = M.zoekweg(S.dier), n = Math.min(S.n ?? z.weg.length, z.weg.length), t = S.stil || g.RM ? 99 : g.t, K = g.K, klaar = n === z.weg.length; g.kader(460, 404, () => {
    inRand(g, () => {
      vlak(g, '#f6f9f3'); g.vak(10, 10, 130, 116, 10, '#fff', K.line, 2); sil(g, S.dier, 75, 104, 84, { kleur: '#33475b', breed: 114 }); if (!S.vraag) g.tekst(M.DIER[S.dier].n, 75, 146, { uitlijn: 'center', grootte: 16 });
      const L = z.weg.slice(0, S.vraag ? 0 : klaar ? n : n + 1); L.forEach(([k, ja], i) => { const y = 14 + i * 50, af = i < n, a = S.speel ? F(t, i * 1.6, i * 1.6 + .5) : 1; doorzicht(g, a, () => { g.vak(152, y, 298, 42, 8, af ? '#fff' : K.wash, af ? K.line : K.vak, af ? 1.8 : 3.5); g.tekst(M.KAART[k].v, 161, y + 18, { grootte: 14, max: af ? 236 : 280 }); if (af) doorzicht(g, S.speel ? F(t, i * 1.6 + .8, i * 1.6 + 1.1) : 1, () => { g.vak(406, y + 7, 38, 28, 14, ja ? '#cdebd6' : '#f3dccd', ja ? K.groen : '#c2410c', 2); g.tekst(ja ? 'ja' : 'nee', 425, y + 26, { uitlijn: 'center', grootte: 14 }); }); }); });
      if (S.vraag) { z.weg.forEach(([k], i) => { g.vak(152, 14 + i * 50, 298, 42, 8, '#fff', K.line, 1.8); g.tekst(`${i + 1}. ${M.KAART[k].v}`, 161, 32 + i * 50, { grootte: 14, max: 280 }); }); return; }
      if (klaar) doorzicht(g, S.speel ? F(t, n * 1.6, n * 1.6 + .6) : 1, () => { g.vak(10, 172, 130, 74, 10, KL[z.groep], null); g.tekst(M.GROEP[z.groep].een, 75, 204, { uitlijn: 'center', grootte: 16, kleur: '#fff' }); g.tekst('gevonden', 75, 228, { uitlijn: 'center', grootte: 14, kleur: '#fff', vet: false }); });
    });
    if (!S.vraag) klaar ? balk(g, `${hoofd(M.DIER[S.dier].n)} hoort bij de ${M.GROEP[z.groep].n}`, M.DIER[S.dier].let || 'Elke vraag heeft twee antwoorden: ja of nee. Zo blijft er steeds minder over.') : balk(g, `Vraag ${n + 1}`, M.KAART[z.weg[n][0]].v);
  });
}

/* ---------- naam en rangen ---------- */
const SOORTSIL = { wolf: 'wolf', kat: 'kat', leeuw: 'leeuw', paard: 'paard', ezel: 'ezel', mens: 'mens', chimp: 'chimp', merel: 'merel', bij: 'bij' };
function rang(g, S) {
  const A = M.NAAM[S.a], B = M.NAAM[S.b], n = M.gelijk(S.a, S.b), t = S.stil || g.RM ? 99 : g.t, K = g.K; g.kader(460, 404, () => {
    inRand(g, () => {
      vlak(g, '#f6f9f3'); sil(g, SOORTSIL[S.a], 160, 80, 66, { kleur: K.vak, breed: 100 }); sil(g, SOORTSIL[S.b], 356, 80, 66, { kleur: '#c2410c', breed: 100 });
      M.RANG.forEach((r, i) => { const y = 92 + i * 34, aan = !S.vraag && t > .3 + i * .45, zelfde = i < n, inspring = i * 5; g.tekst(r, 10, y + 20, { grootte: 14, kleur: K.soft }); if (zelfde) { g.vak(78 + inspring, y, 372 - 2 * inspring, 28, 7, aan ? '#cdebd6' : '#fff', aan ? K.groen : K.line, 1.8); if (aan || S.vraag !== 'kaal') g.tekst(A.r[i], 264, y + 20, { uitlijn: 'center', grootte: 14.5 }); } else [[A, 78 + inspring, '#e3f0dd', K.vak], [B, 268, '#fbe3d3', '#c2410c']].forEach(([N, x, v, kl], j) => { const w = 182 - inspring; g.vak(x, y, w, 28, 7, aan ? v : '#fff', aan ? kl : K.line, 1.8); g.tekst(N.r[i], x + w / 2, y + 20, { uitlijn: 'center', grootte: i > 4 ? 14 : 14.5 }); void j; }); });
    });
    if (!S.vraag) balk(g, S.a === S.b ? 'Dezelfde soort' : `Gelijk tot en met: ${M.RANG[n - 1]}`, `${hoofd(A.n)} en ${B.n}: ${n > 5 ? 'heel nauw verwant' : n > 3 ? 'nauw verwant' : n > 2 ? 'verwant' : 'ver verwant'}. Hoe meer gelijke rangen, hoe nauwer verwant.`);
  });
}
function naam(g, S) {
  const N = M.NAAM[S.id], [a, b] = N.r[6].split(' '), t = S.stil || g.RM ? 9 : g.t % 9, K = g.K, f = F(t, 3.6, 4.6); g.kader(460, 404, () => {
    inRand(g, () => {
      vlak(g, '#f6f9f3'); if (S.vraag) { sil(g, SOORTSIL[S.id], 230, 270, 210, { kleur: '#33475b', breed: 340 }); return; } sil(g, SOORTSIL[S.id], 230, 158, 134, { kleur: '#33475b', breed: 220 });
      doorzicht(g, F(t, .3, .9), () => { g.vak(meng(24, 66, f), 196, 172, 44, 8, '#cdebd6', K.groen, 2.5); g.tekst(a, meng(110, 152, f), 225, { uitlijn: 'center', grootte: 21 }); g.tekst('geslacht', meng(110, 152, f), 262, { uitlijn: 'center', grootte: 15, kleur: K.groen }); g.tekst('met een hoofdletter', meng(110, 152, f), 282, { uitlijn: 'center', grootte: 14, vet: false }); });
      doorzicht(g, F(t, 1.9, 2.5), () => { g.vak(meng(264, 238, f), 196, 172, 44, 8, '#fbe3d3', '#c2410c', 2.5); g.tekst(b, meng(350, 324, f), 225, { uitlijn: 'center', grootte: 21 }); g.tekst('soortaanduiding', meng(350, 324, f), 262, { uitlijn: 'center', grootte: 15, kleur: '#c2410c' }); g.tekst('met een kleine letter', meng(350, 324, f), 282, { uitlijn: 'center', grootte: 14, vet: false }); });
    });
    if (!S.vraag) balk(g, `${hoofd(N.n)} = ${N.r[6]}`, 'Deze naam is over de hele wereld hetzelfde.');
  });
}

/* ---------- dezelfde soort? ---------- */
function kruis(g, S) {
  const P = M.PAAR[S.p], t = S.stil || g.RM ? 9 : g.t % 10, K = g.K, kind = { hond: 'hond', paard: 'ezel', kip: 'kip' }[S.p]; g.kader(460, 404, () => {
    inRand(g, () => {
      vlak(g, '#eaf5fb'); vlak(g, '#d9e8c4', 0, 120, 460, 210); sil(g, P.a, 110, 142, 116, { kleur: K.vak, breed: 150 }); sil(g, P.b, 350, 142, P.b === 'konijn' ? 66 : 110, { kleur: '#c2410c', breed: 150 }); g.tekst('×', 230, 100, { uitlijn: 'center', grootte: 38 }); g.tekst(P.na, 110, 162, { uitlijn: 'center', grootte: 15 }); g.tekst(P.nb, 350, 162, { uitlijn: 'center', grootte: 15 });
      if (S.vraag) { g.tekst('?', 230, 270, { uitlijn: 'center', grootte: 64, kleur: K.soft }); return; }
      doorzicht(g, F(t, 1, 1.8), () => { g.pijl(230, 116, 230, 178, INK, 3.5); if (P.jong) { sil(g, kind, 230, 262, 76, { kleur: '#8a5a2b', breed: 110 }); g.tekst(P.kind, 230, 282, { uitlijn: 'center', grootte: 15 }); } else { g.tekst('✗', 230, 228, { uitlijn: 'center', grootte: 40, kleur: K.rood }); g.tekst('geen jongen', 230, 256, { uitlijn: 'center', grootte: 15 }); } });
      if (P.jong) doorzicht(g, F(t, 3, 3.8), () => { g.pijl(296, 238, 344, 238, INK, 3.5); if (P.vrucht) { [0, 1, 2].forEach(i => sil(g, kind, 372 + i * 32, 262, 32, { kleur: '#8a5a2b', breed: 34 })); g.tekst('krijgt weer jongen', 392, 292, { uitlijn: 'center', grootte: 14 }); } else { g.tekst('✗', 380, 252, { uitlijn: 'center', grootte: 40, kleur: K.rood }); g.tekst('bijna nooit jongen', 386, 292, { uitlijn: 'center', grootte: 14 }); } });
    });
    if (!S.vraag) balk(g, M.zelfdeSoort(S.p) ? 'Eén soort' : 'Twee soorten', P.zin.replace(/<[^>]+>/g, ''));
  });
}
export const SCENES = { zaad, leeft, kenmerk, cel, rijken, dier, wervel, groepen, temp, zoek, rang, naam, kruis };
