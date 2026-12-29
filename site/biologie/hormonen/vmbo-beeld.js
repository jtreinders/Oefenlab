/* Hormonen, vmbo – de beelden (canvas). Processen en grafieken komen uit beeld.js. */
import * as M from './vmbo-model.js';
import { SCENES as VWO } from './beeld.js';
import { PROCES, proces, orgaan, glu, hormoon } from '../processen.js';
import { receptor } from '../../gedeeld/celmembraan.js';
import { variant } from '../niveaukeuze.js';
import { lijf } from '../zenuwstelsel/vmbo-beeld.js';
import { meng, klem, INK, ovaal, vlak, label, doorzicht } from '../tekenhulp.js';

Object.assign(PROCES, {
  v_insuline: variant(PROCES.betaAf, [[0, 'Er zit veel glucose in je bloed. Een cel in een eilandje merkt dat.'], [2.8, 'Blaasjes met insuline gaan naar de rand van de cel.'], [5.6, 'De blaasjes gaan open. De insuline komt vrij.'], [8.6, 'De insuline gaat het bloed in.']], { 'Ca²⁺': 'signaal' }, 'cel in een eilandje van Langerhans'),
  v_spier: variant(PROCES.spier, [[0, 'Insuline past op een receptor van de spiercel.'], [3, 'Daardoor komen er poortjes in de rand van de cel.'], [6.8, 'Glucose gaat door de poortjes naar binnen.'], [11, 'De cel bewaart glucose als glycogeen. In het bloed zit nu minder glucose.']]),
  v_lever: variant(PROCES.leverAf, [[0, 'Glucagon past op een receptor van de levercel.'], [3, 'In de cel start nu een reeks reacties.'], [6.4, 'Glycogeen wordt in stukjes geknipt. Zo ontstaat glucose.'], [10, 'De lever geeft de glucose aan het bloed.']], { 'second messenger': 'signaal' }),
  v_actie: variant(PROCES.stOrganen, [[0, 'Rust. Je hart klopt rustig en je darm werkt door.'], [3, 'Je schrikt. Adrenaline laat je hart sneller kloppen.'], [6.4, 'Je luchtwegen worden wijder. Er kan meer lucht door.'], [9.8, 'Je lever geeft extra glucose aan je bloed.'], [13, 'Je darm werkt even minder hard.'], [16.4, 'Zo krijgen je spieren veel zuurstof en glucose. Je kunt vluchten of vechten.']], {}, 'wat adrenaline doet')
});
const balk = (g, kop, zin) => { g.vak(0, 336, 460, 68, 8, g.K.wash, null); g.tekst(kop, 12, 359, { grootte: 18, kleur: g.K.vak }); g.tekst(zin, 12, 381, { grootte: 14, vet: false, max: 436 }); };
const inRand = (g, fn) => { const c = g.ctx; c.save(); c.beginPath(); c.roundRect(0, 0, 460, 330, 10); c.clip(); fn(); c.restore(); g.vak(0, 0, 460, 330, 10, null, g.K.line, 2); };

/* ---------- klieren in het lichaam ---------- */
const LAB = { hypofyse: [44, 40], schildklier: [40, 92], bijnier: [44, 140], eilandje: [264, 172], eierstok: [262, 206], teelbal: [262, 244] };
const bal = (g, x, y, s = 1) => { ovaal(g, x, y, 34 * s, 44 * s, '#f6d9c9', '#a5685a', 2.4); g.lijn([[x + 6 * s, y - 42 * s], [x + 22 * s, y - 20 * s], [x + 30 * s, y + 14 * s], [x + 18 * s, y + 38 * s]], '#c98a72', 9 * s); };
export const raakKlier = (x, y) => { let b = 24, k; for (const [id, v] of Object.entries(M.KLIER)) for (const [a, c] of v.p) { const d = Math.hypot(x - a, y - c); if (d < b) { b = d; k = id; } } for (const [id, [a, c]] of Object.entries(LAB)) if (Math.abs(x - a) < 46 && Math.abs(y - c + 5) < 12) k = id; return k; };
function klieren(g, S) {
  const d = S.deel, p = S.stil ? .6 : .5 + .35 * Math.sin(g.t * 3); g.kader(460, 404, () => {
    inRand(g, () => {
      vlak(g, '#f6f3ee'); lijf(g, 150); orgaan(g, 'hersenen', 122, 10, 56, 42); orgaan(g, 'nieren', 122, 136, 56, 36); orgaan(g, 'alvleesklier', 138, 156, 40, 18);
      Object.entries(M.KLIER).forEach(([k, v]) => v.p.forEach(([x, y]) => { const aan = d === k; if (aan) doorzicht(g, p, () => g.bol(x, y, 15, '#ffc21a', null)); if (d && !aan) return; g.bol(x, y, k === 'eilandje' ? 5 : 7, aan ? '#d6336c' : '#b1476f', '#fff', 1.6); }));
      if (S.letters) S.letters.forEach((k, i) => { const [x, y] = M.KLIER[k].p.at(-1), r = 250; g.lijn([[x + 8, y], [r - 14, y]], INK, 1.6); g.bol(r, y, 14, '#fff', INK, 2); g.tekst('ABCD'[i], r, y + 5.5, { uitlijn: 'center', grootte: 15 }); });
      else if (!S.vraag && !d) Object.entries(LAB).forEach(([k, [x, y]]) => { const q = M.KLIER[k].p.at(x < 150 ? 0 : -1); label(g, k === 'eilandje' ? 'alvleesklier' : M.KLIER[k].n, x, y, ...q, { grootte: 14 }); });
      if (d && !S.vraag) { const v = M.KLIER[d], [x, y] = v.p.at(-1); g.lijn([[x + 10, y], [252, 150]], g.K.vak, 2); g.bol(345, 150, 96, '#fff', g.K.vak, 3); if (v.beeld) orgaan(g, v.beeld, 280, 84, 130, 130); else { bal(g, 304, 150, .95); bal(g, 384, 150, .95); } if (d === 'bijnier') label(g, 'bijnier', 345, 78, 306, 118, { grootte: 14 }); if (d === 'eierstok') label(g, 'eierstok', 390, 196, 398, 142, { grootte: 14 }); if (d === 'eilandje') { [[310, 142], [334, 152], [362, 146], [386, 154]].forEach(([a, b]) => g.bol(a, b, 6, '#d6336c', '#fff', 1.4)); label(g, 'eilandje', 345, 204, 362, 150, { grootte: 14 }); } }
      if (S.vraag && d) g.tekst('?', 340, 180, { uitlijn: 'center', grootte: 60, kleur: g.K.soft });
    });
    if (S.vraag || S.letters) return; d ? balk(g, `${M.KLIER[d].n}: ${M.KLIER[d].h}`, M.KLIER[d].doet) : balk(g, 'Hormoonklieren', 'Ze geven hormonen af aan je bloed. Tik op een klier.');
  });
}
/* ---------- hormoon in het bloed: maar één orgaan reageert ---------- */

function bloed(g, S) {
  const t = S.stil ? 7.5 : g.t % 12, aan = klem((t - 5) / 1.5); g.kader(460, 404, () => {
    inRand(g, () => {
      vlak(g, '#f6f3ee'); g.vak(-20, 96, 500, 70, 30, '#fde3df', '#c8564a', 3); [40, 150, 260, 370, 480].forEach((x, i) => { const q = (x + t * 38) % 520 - 30; ovaal(g, q, 131 + (i % 2 ? 14 : -14), 17, 10, '#d9493f', '#8e2b25', 1.6); }); g.tekst('bloedvat', 448, 88, { uitlijn: 'right', grootte: 14 });
      orgaan(g, 'alvleesklier', 14, 24, 120, 60); g.tekst('klier', 140, 60, { grootte: 14 });
      if (!S.vraag) for (let i = 0; i < 9; i++) { const s = t - .5 - i * .35; if (s < 0) continue; const x = s < 1 ? 74 : 74 + (s - 1) * 62, y = s < 1 ? meng(76, 120 + (i % 3) * 11, s) : 120 + (i % 3) * 11; const doel = i % 4 === 1 && x > 236; if (x < 480 && !doel) hormoon(g, x, y, 'glucagon', .9); }
      [[70, 'spier', 0], [230, 'lever', 1], [390, 'nieren', 0]].forEach(([x, o, wel]) => { const w = wel && !S.vraag ? aan : 0; if (w) doorzicht(g, w * .8, () => g.vak(x - 66, 190, 132, 130, 14, '#fff0b8', '#e2a400', 4)); g.vak(x - 62, 194, 124, 122, 12, w ? '#fffbe6' : '#fff', w > .5 ? '#a57500' : g.K.line, 2); orgaan(g, o, x - 42, 216, 84, 62); g.tekst(o === 'nieren' ? 'nieren' : o, x, 306, { uitlijn: 'center', grootte: 15 }); [-26, 26].forEach(dx => { if (wel) { receptor(g, { x: x + dx, y: 194, bezet: w > .3 }); if (w > .3) hormoon(g, x + dx, 180, 'glucagon', .9); } else g.vak(x + dx - 9, 180, 18, 16, 9, '#c8ced9', INK, 1.4); }); });
      if (w0(t) && !S.vraag) g.tekst('reageert', 230, 210, { uitlijn: 'center', grootte: 14, kleur: g.K.vak, achter: true });
    });
    if (!S.vraag) balk(g, 'Alleen het doelorgaan reageert', 'Het hormoon komt overal. Het past alleen op de receptoren van de lever.');
  });
}
const w0 = t => t > 6;
/* ---------- zenuw en hormoon vergelijken ---------- */
function tempo(g, S) {
  const u = S.stil ? 1 : Math.min(1, (g.t % 9) / 7), tijd = u * 360; g.kader(460, 404, () => {
    inRand(g, () => { vlak(g, '#fbf6ec'); g.tekst(S.vraag ? '' : `${Math.floor(tijd / 60)} min ${String(Math.floor(tijd % 60)).padStart(2, '0')} s`, 440, 30, { uitlijn: 'right', grootte: 20, kleur: g.K.vak }); [['zenuw', 'Zenuwstelsel: je trekt je hand terug', '#1d5fb8', 40], ['hormoon', 'Hormoon: je bloedsuiker verandert', '#d6336c', 182]].forEach(([k, n, kl, y]) => { g.tekst(n, 20, y + 20, { grootte: 15 }); g.lijn([[30, y + 34], [30, y + 116], [440, y + 116]], INK, 2); g.tekst('reactie', 36, y + 46, { grootte: 12, vet: false }); if (S.vraag) return; const L = [], m = Math.ceil(u * 410); for (let x = 0; x <= m; x += 1) L.push([30 + x, y + 114 - 62 * M.reactie(k, x / 410 * 360)]); g.lijn(L, kl, 4); }); [0, 1, 2, 3, 4, 5, 6].forEach(i => g.tekst(String(i), 30 + i * 68.3, 316, { uitlijn: 'center', grootte: 13 })); g.tekst('minuten', 440, 328, { uitlijn: 'right', grootte: 12 }); });
    if (!S.vraag) balk(g, 'Snel en kort, of langzaam en lang', 'Zenuwen werken meteen, maar kort. Hormonen werken later, maar langer.');
  });
}
/* ---------- glucose in het bloed in evenwicht ---------- */
function suiker(g, S) {
  const s = S.s ?? 0, h = S.kapot ? '' : M.suiker(s), t = S.stil ? 3 : g.t, op = h === 'insuline', n = Math.round(9 + s * 7); g.kader(460, 404, () => {
    inRand(g, () => {
      vlak(g, '#f6f3ee'); g.vak(-20, 120, 500, 84, 34, '#fde3df', '#c8564a', 3); g.tekst('bloed', 448, 112, { uitlijn: 'right', grootte: 14 }); [30, 190, 350].forEach((x, i) => ovaal(g, (x + t * 26) % 520 - 30, 146 + (i % 2) * 34, 17, 10, '#d9493f', '#8e2b25', 1.6)); for (let i = 0; i < n; i++) glu(g, ((i * 97 + t * 26) % 500) - 20, 134 + (i * 31) % 58, 8);
      orgaan(g, 'alvleesklier', 20, 26, 124, 58); [[52, 50], [80, 58], [108, 54]].forEach(([x, y]) => g.bol(x, y, 6, op ? '#1d7fb8' : h ? '#c2630a' : '#d6336c', '#fff', 1.4)); g.tekst('eilandjes', 82, 20, { uitlijn: 'center', grootte: 14 });
      orgaan(g, 'lever', 40, 236, 130, 76); orgaan(g, 'spier', 292, 236, 120, 70); if (!S.vraag) { g.tekst('lever', 26, 322, { grootte: 14 }); g.tekst('spieren', 414, 322, { uitlijn: 'right', grootte: 14 }); }
      if (h && !S.vraag) { for (let i = 0; i < 5; i++) { const f = (t * .35 + i / 5) % 1; hormoon(g, meng(84, 260, f), f < .3 ? meng(72, 150, f / .3) : 150 + (i % 3) * 14, h, .9); } label(g, h, 200, 78, 100, 84, { kleur: op ? '#1d5f8a' : '#a54e00', grootte: 18 });
        const doel = op ? [[105, 1], [352, 1]] : [[105, -1]]; doel.forEach(([x, r]) => { g.pijl(x + 46, r > 0 ? 208 : 246, x + 46, r > 0 ? 246 : 208, op ? '#1d7fb8' : '#c2630a', 5); for (let i = 0; i < 3; i++) { const f = (t * .5 + i / 3) % 1; glu(g, x - 18 + i * 16, r > 0 ? meng(196, 262, f) : meng(262, 196, f), 8); } }); }
      g.vak(432, 26, 14, 62, 7, '#fff', INK, 1.6); g.vak(432, 48, 14, 18, 0, '#bfe6c8', null); g.bol(439, meng(84, 30, (s + 1) / 2), 7, Math.abs(s) > .25 ? '#b3261e' : g.K.vak, '#fff', 1.5); g.tekst(s > .25 ? 'te hoog' : s < -.25 ? 'te laag' : 'goed', 424, 62, { uitlijn: 'right', grootte: 14 }); g.tekst('glucose', 424, 42, { uitlijn: 'right', grootte: 13, vet: false });
    });
    if (S.vraag) return; S.kapot ? balk(g, 'Diabetes type 1', 'De eilandjes maken geen insuline meer. De glucose blijft in het bloed.') : balk(g, h ? (op ? 'Te veel glucose' : 'Te weinig glucose') : 'Precies goed', M.suikerZin(s).replace(/<\/?b>/g, '').replace(/^[^.]*\. /, ''));
  });
}
const metNaam = (g, map) => { const G = Object.create(g); G.tekst = (w, ...r) => g.tekst(map[w] ?? w, ...r); G.kader = (w, h, fn) => g.kader(w, h, () => { G.W = g.W; G.H = g.H; fn(); }); return G; };
export const SCENES = { klieren, bloed, tempo, suiker, glucose: VWO.glucose, insuline: (g, S) => VWO.insuline(metNaam(g, { 'Insuline brengt glucosepoortjes naar het membraan.': 'Insuline zorgt voor poortjes. Glucose gaat de cel in.', 'Er is insuline, maar de receptoren reageren slecht.': 'Er is insuline, maar de cel reageert slecht.' }), S), proces: (g, S) => proces(g, { ...S, stap: S.vraag ? 1 : S.stap || 0, mini: S.vraag }) };
