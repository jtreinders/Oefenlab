/* Van DNA naar eiwit – alle beelden (canvas). */
import * as M from './model.js';
import { PROCES, proces } from '../processen.js';
import { tegel, BASE, OUD } from '../dna-kopieren/processen.js';
import { EIWIT, RNA, AZK, EXK, INTRON, amino, eiwitvorm } from './processen.js';
import { F, INK, vlak, ovaal, rond, doorzicht } from '../tekenhulp.js';
Object.assign(PROCES, EIWIT);
const mid = (g, tx, x, y, s = 14, kl) => g.tekst(tx, x, y, { uitlijn: 'center', grootte: s, kleur: kl });
const balk = (g, y, h) => g.vak(0, y, 460, h, 8, g.K.wash, null);

/* ---------- het mini-gen zelf overschrijven ---------- */
function schrijf(g, S) {
  const c = S.s || M.GEN.slice(0, 12), n = S.vraag ? 0 : S.n ?? c.length, m = M.matrijs(c), r = M.rna(m), d = 400 / c.length, X = i => 48 + (i + .5) * d, R = Math.min(15, d * .44), toonM = !S.vraag || S.geef !== 'c', toonC = !S.vraag || S.geef !== 'm';
  g.kader(460, 300, () => { vlak(g, '#f1e9f7', 0, 0, 460, 300); [['coderende streng', 58, OUD, toonC, c, c.length, "5'", "3'"], ['matrijsstreng', 142, '#6f9bd6', toonM, m, c.length, "3'", "5'"], ['mRNA', 238, RNA, true, r, n, "5'", "3'"]].forEach(([nm, y, kl, aan, s, k, a, b]) => { g.tekst(nm, 46, y - 26, { grootte: 14, kleur: kl === RNA ? RNA : OUD }); g.lijn([[46, y + R + 4], [450, y + R + 4]], kl, 5); for (let i = 0; i < c.length; i++) if (aan && i < k) tegel(g, X(i), y, s[i], R); else mid(g, '?', X(i), y + 6, 18); g.tekst(a, 24, y + 6, { grootte: 15 }); g.tekst(b, 456, y - 26, { grootte: 15, uitlijn: 'right' }); }); if (n > 0 && n < c.length) g.vak(X(n - 1) - R - 4, 120, 2 * R + 8, 142, 6, null, '#2f8f4e', 3); });
}

/* ---------- de genetische code (tikbaar) ---------- */
const B = 'UCAG', KX = 44, KY = 34, KW = 100, KH = 74;
export const raakCodon = (x, y) => { const k = Math.floor((x - KX) / KW), r = Math.floor((y - KY) / KH), d = Math.floor((y - KY - r * KH) / (KH / 4)); return k >= 0 && k < 4 && r >= 0 && r < 4 && d >= 0 && d < 4 ? B[r] + B[k] + B[d] : null; };
function codetabel(g, S) {
  const c = S.codon, zelfde = c && !S.vraag ? M.codonsVan(M.code(c)) : []; g.kader(460, 404, () => { mid(g, '2e base', KX + 200, 12, 13); [...B].forEach((b, k) => tegel(g, KX + (k + .5) * KW, 23, b, 9)); [...B].forEach((b, r) => tegel(g, 20, KY + (r + .5) * KH, b, 12));
    [...B].forEach((a, r) => [...B].forEach((b, k) => { const x = KX + k * KW, y = KY + r * KH; g.vak(x, y, KW - 3, KH - 3, 5, '#fff', '#b9c6d8', 1.4); [...B].forEach((d, i) => { const q = a + b + d, l = M.code(q), yy = y + i * (KH - 3) / 4; if (zelfde.includes(q)) g.vak(x + 1.5, yy + 1, KW - 6, (KH - 3) / 4 - 1.5, 3, q === c ? '#ffd34d' : '#fff0bf', null); if (S.vraag && q === c) g.vak(x + 1.5, yy + 1, KW - 6, (KH - 3) / 4 - 1.5, 3, '#ffd34d', null); g.tekst(q, x + 6, yy + 14, { grootte: 13, vet: q === c }); g.tekst(S.vraag && q === c ? '?' : M.NAAM[l][0], x + 50, yy + 14, { grootte: 13, vet: false, kleur: l === '*' ? '#b3261e' : l === 'M' ? '#2f7a2f' : INK }); }); }));
    balk(g, 336, 66); if (!c) return g.tekst('Tik op een codon.', 14, 374, { grootte: 16 }); [...c].forEach((b, i) => tegel(g, 32 + i * 30, 369, b, 13)); if (S.vraag) return g.tekst('Rij = 1e base, kolom = 2e base, regel = 3e base', 128, 374, { grootte: 14, vet: false, max: 320 }); g.tekst('→', 116, 375, { grootte: 20 }); const l = M.code(c); if (l === '*') g.vak(142, 352, 48, 34, 6, '#b3261e', INK, 1.4), mid(g, 'stop', 166, 374, 15, '#fff'); else amino(g, 166, 369, l, 20); g.tekst(l === '*' ? 'stopcodon' : M.NAAM[l][1] + (c === 'AUG' ? ' (ook start)' : ''), 204, 364, { grootte: 17 }); g.tekst(zelfde.length === 1 ? 'Dit is het enige codon.' : `Er zijn ${zelfde.length} codons voor ${l === '*' ? 'stop' : 'dit aminozuur'}.`, 204, 388, { grootte: 14, vet: false }); });
}

/* ---------- mini-gen veranderen (tikbaar) ---------- */
const DX = 17.6, BX = i => 26 + i * DX, BY = 38;
export const raakBase = (x, y, n = 24) => { const i = Math.round((x - 26) / DX); return y > BY - 20 && y < BY + 20 && i >= 0 && i < n ? i : null; };
function eiwitrij(g, dna, y, o = {}) {
  const r = M.naarRna(dna), u = M.vertaal(r), s = Math.max(0, r.indexOf('AUG')), oud = o.oud || u; for (let i = 0; i < r.length; i++) tegel(g, BX(i), y, r[i], 7.6); g.lijn([[14, y + 12], [Math.min(452, BX(r.length - 1) + 10), y + 12]], RNA, 4);
  if (!u) return mid(g, 'geen startcodon', 230, y + 42, 15, '#b3261e'); [...u].forEach((l, k) => { const x = BX(s + k * 3 + 1); if (x > 450) return; g.vak(x - 25, y - 12, 50, 23, 4, null, '#7b8aa3', 1.6); if (o.leeg) mid(g, '?', x, y + 43, 18); else if (l === '*') mid(g, 'stop', x, y + 43, 14, '#b3261e'); else { if (k && u[k - 1] !== '*') g.lijn([[x - 40, y + 38], [x - 13, y + 38]], INK, 3); amino(g, x, y + 38, l, 14); } if (!o.leeg && o.oud && oud[k] !== l) g.vak(x - 18, y + 20, 36, 36, 8, null, '#b3261e', 2.4); }); if (!u.endsWith('*') && !o.leeg) g.tekst('leest door →', 452, y + 74, { uitlijn: 'right', grootte: 13, kleur: '#b3261e' });
}
function mutatie(g, S) {
  const nw = S.dna || M.GEN, K = g.K, w = M.gevolg(nw), oudE = M.vertaal(M.naarRna(M.GEN)), oudRij = S.vraag ? S.oud || M.GEN : M.GEN; g.kader(460, 404, () => {
    g.tekst(S.vraag ? 'DNA (coderende streng), normaal' : 'DNA (coderende streng)', 14, 16, { grootte: 14 }); const rij = S.vraag ? oudRij : nw; [...rij].forEach((b, i) => { if (!S.vraag && i === S.pos) g.vak(BX(i) - 11, BY - 12, 22, 26, 4, '#ffd34d', '#b3261e', 2.4); tegel(g, BX(i), BY, b, 7.6); }); g.lijn([[14, BY + 14], [452, BY + 14]], OUD, 5); if (!S.vraag) g.tekst('tik op een base', 452, 16, { uitlijn: 'right', grootte: 13, vet: false }); g.vak(0, 66, 460, 2, 1, '#c9d4e5', null);
    if (S.vraag) { g.tekst('mRNA en eiwit, normaal', 14, 90, { grootte: 14 }); eiwitrij(g, oudRij, 116); g.tekst('DNA (coderende streng), veranderd', 14, 218, { grootte: 14 }); [...nw].forEach((b, i) => tegel(g, BX(i), 242, b, 7.6)); g.lijn([[14, 256], [Math.min(452, BX(nw.length - 1) + 10), 256]], OUD, 5); mid(g, 'eiwit: ?', 230, 312, 22); return; }
    g.tekst('normaal eiwit', 14, 90, { grootte: 14 }); eiwitrij(g, M.GEN, 116); g.vak(0, 186, 460, 2, 1, '#c9d4e5', null); g.tekst('na de verandering', 14, 210, { grootte: 14 }); eiwitrij(g, nw, 236, { oud: oudE }); balk(g, 330, 72); g.tekst(M.GEVOLG[w][0][0].toUpperCase() + M.GEVOLG[w][0].slice(1), 14, 357, { grootte: 18, kleur: w === 'geen' || w === 'stil' ? '#2f7a2f' : K.rood }); g.tekst(M.GEVOLG[w][1], 14, 383, { grootte: 14, vet: false, max: 436 }); });
}
/** mRNA met codons en eiwit (voor vragen): S.r */
function vertaalrij(g, S) { g.kader(460, 190, () => { const r = S.r, n = r.length / 3, d = Math.min(150, 420 / n), s = Math.min(15, d / 6.6); vlak(g, '#fdf8ee', 0, 0, 460, 190); g.lijn([[16, 66 + s], [444, 66 + s]], RNA, 5); g.tekst("5'", 6, 32, { grootte: 15 }); g.tekst("3'", 454, 32, { grootte: 15, uitlijn: 'right' }); for (let k = 0; k < n; k++) { const x = 230 + (k - (n - 1) / 2) * d, c = r.slice(k * 3, k * 3 + 3), l = M.code(c); [...c].forEach((b, i) => tegel(g, x + (i - 1) * s * 2.1, 62, b, s)); g.vak(x - s * 3.3, 62 - s - 5, s * 6.6, 2 * s + 10, 5, null, '#7b8aa3', 1.8); if (S.vraag) mid(g, '?', x, 138, 24); else if (l === '*') mid(g, 'stop', x, 138, 17, '#b3261e'); else { if (k) g.lijn([[x - d + 20, 132], [x - 20, 132]], INK, 4); amino(g, x, 132, l, 21); } } }); }

/* ---------- exons kiezen ---------- */
function exons(g, S) {
  const ks = S.ks || [0, 1, 2, 3], K = g.K, som = ks.reduce((s, k) => s + M.EXON[k], 0); g.kader(460, 404, () => { vlak(g, '#f1e9f7', 0, 0, 460, 128); g.tekst('pre-mRNA', 14, 24, { grootte: 14 }); let x = 16; const L = []; [0, 1, 2, 3].forEach(k => { const w = M.EXON[k] * .78; if (k) { g.lijn([[x, 72], [x + 54, 72]], INTRON, 10); x += 54; } doorzicht(g, S.vraag || ks.includes(k) ? 1 : .35, () => g.vak(x, 58, w, 28, 4, EXK[k], INK, 1.6)); mid(g, String(k + 1), x + w / 2, 78, 17); mid(g, `${M.EXON[k]}`, x + w / 2, 106, 13); L.push([x, w]); x += w; }); g.tekst('getal = aantal basen', 448, 24, { uitlijn: 'right', grootte: 13, vet: false });
    if (S.vraag) { balk(g, 150, 100); mid(g, 'eiwit: ?', 230, 208, 24); return; } g.tekst('mRNA', 14, 160, { grootte: 14 }); let q = 16; ks.forEach(k => { const w = M.EXON[k] * .78; g.vak(q, 172, w, 28, 4, EXK[k], INK, 1.6); mid(g, String(k + 1), q + w / 2, 192, 17); q += w; }); if (ks.length) { g.bol(16, 186, 9, '#2f8f4e', INK, 1.5); for (let i = 0; i < 5; i++) tegel(g, q + 10 + i * 15, 186, 'A', 7); } g.tekst('eiwit', 14, 240, { grootte: 14 }); if (ks.length) eiwitvorm(g, 116, 312, ks, 1.15); balk(g, 0, 0); g.tekst(`${som} basen`, 230, 280, { grootte: 17 }); g.tekst(som ? `${som} : 3 = ${som / 3} codons` : 'Kies minstens één exon.', 230, 306, { grootte: 15, vet: false }); if (som) { g.tekst('het laatste codon is stop', 230, 328, { grootte: 14, vet: false }); g.tekst(`${som / 3 - 1} aminozuren`, 230, 360, { grootte: 20, kleur: K.vak }); } });
}

/* ---------- chromosoommutaties ---------- */
const SK = { A: '#e2703a', B: '#f2cf3f', C: '#6db96a', D: '#5fa8d8', E: '#8a6fc4', F: '#d96a9c', X: '#c3ccd8', Y: '#97a4b5', Z: '#dfe4eb' };
const chr = (g, x, y, s, h = 44) => { [...s].forEach((l, i) => { g.vak(x - 24, y + i * h, 48, h, i === 0 || i === s.length - 1 ? 12 : 2, SK[l], INK, 1.8); mid(g, 'XYZ'.includes(l) ? '' : l, x, y + i * h + h / 2 + 7, 20); }); };
function chrom(g, S) {
  const s = S.soort || 'geen', K = g.K; g.kader(460, 404, () => { mid(g, 'normaal', 70, 18, 15); chr(g, 70, 30, 'ABCDEF', 40); g.pijl(118, 150, 168, 150, INK, 3); mid(g, S.vraag ? 'na de mutatie' : M.CHROM[s].n, s === 'translocatie' ? 300 : 230, 18, 15); chr(g, 230, 30, M.stukken(s), s === 'duplicatie' ? 34 : 40); if (s === 'translocatie') { chr(g, 370, 30, 'ZZEF', 40); mid(g, 'chromosoom 1', 230, 286, 13); mid(g, 'chromosoom 2', 370, 206, 13); } if (s === 'inversie' && !S.vraag) { g.lijn(rond([[264, 172], [294, 150], [264, 128]]), K.rood, 4); g.tekst('omgedraaid', 300, 155, { grootte: 14 }); }
    balk(g, 322, 80); if (S.vraag) return g.tekst('Vergelijk de volgorde van de stukken.', 14, 368, { grootte: 15 }); g.tekst(M.CHROM[s].zin, 14, 352, { grootte: 15, max: 432 }); });
}

/* ---------- ploïdie: hele sets erbij ---------- */
function ploid(g, S) {
  const p = S.p || 4, KS = [['#e2703a', 74], ['#5fa8d8', 56], ['#6db96a', 40]], set = (x, y) => KS.forEach(([k, h], i) => { [-6, 6].forEach(d => g.vak(x + i * 34 + d - 5, y - h / 2, 10, h, 5, k, INK, 1.2)); g.bol(x + i * 34, y, 5, INK, null); });
  g.kader(460, 404, () => { ovaal(g, 116, 190, 106, 150, '#eef6e8', '#5c8f4a', 3); mid(g, 'gewone cel: 2n', 116, 22, 15); [0, 1].forEach(i => set(82, 130 + i * 112)); ovaal(g, 342, 190, 106, 150, '#eef6e8', '#5c8f4a', 3); if (S.vraag) { mid(g, `ander ras: ${p}n`, 342, 22, 15); mid(g, '?', 342, 206, 44); } else { mid(g, `${p}n: ${p} sets`, 342, 22, 15); const d = 236 / p; for (let i = 0; i < p; i++) { const c = g.ctx, s = Math.min(1, d / 84); c.save(); c.translate(342, 190 + (i - (p - 1) / 2) * d); c.scale(s, s); set(-34, 0); c.restore(); } } balk(g, 352, 50); g.tekst('Eén set (n) is hier drie chromosomen: elke kleur één.', 14, 382, { grootte: 14, vet: false }); });
}

/* ---------- gas en rem op de celdeling ---------- */
function gasrem(g, S) {
  const { onc = false, sup = 0 } = S, q = M.deling(onc, sup), K = g.K, t = S.stil ? 9 : g.t % 10; g.kader(460, 404, () => {
    [[12, 'gas: proto-oncogen', onc ? 1 : 0, 1], [236, 'rem: tumorsuppressorgen', sup, 2]].forEach(([x, nm, stuk, r]) => { g.vak(x, 6, 212, 156, 10, '#fff', '#b9c6d8', 1.8); g.tekst(nm, x + 10, 28, { grootte: 14 }); [0, 1].forEach(i => { const y = 52 + i * 38, kap = i < stuk; g.lijn([[x + 14, y], [x + 104, y]], OUD, 6); g.vak(x + 34, y - 9, 50, 18, 4, kap ? '#e58a8a' : '#8fc1a0', INK, 1.5); if (kap) mid(g, '✕', x + 59, y + 6, 17, '#8e1b12'); const act = r === 1 ? 1 + kap : !kap, n = r === 1 ? (kap ? 5 : 1) : kap ? 0 : 2; void act; for (let k = 0; k < n; k++) g.bol(x + 122 + k * 17, y, 7, r === 1 ? '#f0a030' : '#5a8fd0', INK, 1.2); }); g.tekst(r === 1 ? (onc ? 'gas blijft ingetrapt' : 'gas alleen bij een signaal') : sup === 2 ? 'geen rem meer' : 'rem werkt', x + 10, 146, { grootte: 14, kleur: (r === 1 ? onc : sup === 2) ? K.rood : '#2f7a2f' }); });
    g.vak(0, 172, 460, 152, 8, '#fdf0ea', null); const wild = onc && sup === 2, half = onc !== (sup === 2) && (onc || sup === 2), max = wild ? 5 : half ? 3 : 1, n = 2 ** Math.min(max, Math.floor(t / 1.7)); for (let i = 0; i < n; i++) { const a = i * 2.4, r = 16 * Math.sqrt(i); ovaal(g, 230 + Math.cos(a) * r * 1.9, 248 + Math.sin(a) * r * .78, 15, 13, wild ? '#efb3a6' : '#f7d9a8', INK, 1.5); g.bol(230 + Math.cos(a) * r * 1.9, 248 + Math.sin(a) * r * .78, 5.5, '#9b6fb5', null); } balk(g, 330, 72); if (S.vraag) return g.tekst('Zo ziet deze cel eruit. Rood kruis: gemuteerd allel.', 14, 372, { grootte: 14, vet: false, max: 432 }); g.tekst(wild ? 'De cel deelt ongeremd' : half ? 'De cel deelt te vaak' : 'De cel deelt alleen als het nodig is', 14, 357, { grootte: 17, kleur: wild || half ? K.rood : '#2f7a2f' }); g.tekst(wild ? 'Meestal zijn er nog meer mutaties nodig voor kanker.' : half ? 'Er is één fout. De andere controle werkt nog.' : 'Gas en rem zijn in evenwicht.', 14, 383, { grootte: 14, vet: false }); });
}
void F; void AZK; void BASE;
export const SCENES = { schrijf, codetabel, mutatie, vertaalrij, exons, chrom, ploid, gasrem, proces: (g, S) => proces(g, { ...S, stap: S.vraag ? 1 : S.stap || 0, mini: S.vraag }) };
