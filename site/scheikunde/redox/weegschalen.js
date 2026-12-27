/* Vier weegschalen — één verklarende animatie voor de hulpknoppen in Uitleg (issue #2266).

   Een halfreactie groeit in vier stappen: hoofdatoom, O, H, lading. Per soort is er een weegschaal die links en rechts vergelijkt.
   Pas als alle vier recht staan, klopt de halfreactie.

   Gebruik, in uitleghulp.js van dit lab:
     import { weegAnimatie } from './weegschalen.js';
     weegAnimatie('weegschalen');
   De tellingen worden nergens ingevuld: `tel` leest ze uit de formules, met `lees` uit model.js van dit lab.
   Geen DOM. Getest met: node --test bronnen/tests/redox-animaties.test.mjs */
import { lees } from './model.js';
const INKT = '#16233b', VAK = '#6d28d9', GOED = '#17703f', FOUT = '#b3261e';
const klem = x => Math.max(0, Math.min(1, x)), deel = (x, a, b) => klem((x - a) / (b - a)), glad = u => u * u * (3 - 2 * u), f1 = x => (+x).toFixed(1);
/** De halfreactie in vijf standen: het begin en na elke stap. Elke term is [aantal, formule]; `nieuw` is wat er in die stap bij komt. */
export const STANDAARD = { hoofd: 'I', standen: [
  { l: [[1, 'IO₃⁻']], r: [[1, 'I₂']] },
  { l: [[2, 'IO₃⁻']], r: [[1, 'I₂']], nieuw: ['l', 0] },
  { l: [[2, 'IO₃⁻']], r: [[1, 'I₂'], [6, 'H₂O']], nieuw: ['r', 1] },
  { l: [[2, 'IO₃⁻'], [12, 'H⁺']], r: [[1, 'I₂'], [6, 'H₂O']], nieuw: ['l', 1] },
  { l: [[2, 'IO₃⁻'], [12, 'H⁺'], [10, 'e⁻']], r: [[1, 'I₂'], [6, 'H₂O']], nieuw: ['l', 2] }
] };
export const FASEN = 5;
const maak = inst => ({ ...STANDAARD, ...inst });
/** De telling van één kant: het hoofdatoom, O, H en de lading. */
export function tel(kant, hoofd) {
  const som = { hoofd: 0, O: 0, H: 0, lading: 0 };
  for (const [n, f] of kant) { const d = lees(f); som.hoofd += n * (d.atomen[hoofd] || 0); som.O += n * (d.atomen.O || 0); som.H += n * (d.atomen.H || 0); som.lading += n * d.lading; }
  return som;
}
/* Per stap komt eerst de term, daarna draait de weegschaal bij. De stilstaande beelden zijn 0, 1/4, 1/2, 3/4 en 1. */
const VENSTER = [[.09, .2], [.33, .45], [.58, .7], [.83, .95]], ZIN = [.2, .45, .7, .95];
/** Wat er op tijdstip t te zien is: de stand (welke vergelijking), hoe ver de nieuwe term binnen is en de tellingen. */
export function toestand(t, inst) {
  const m = maak(inst), u = VENSTER.map(([a, b]) => deel(t, a, b)), stand = u.filter(x => x > 0).length, v = stand ? u[stand - 1] : 1;
  const T = i => ({ l: tel(m.standen[i].l, m.hoofd), r: tel(m.standen[i].r, m.hoofd) });
  return { fase: ZIN.filter(g => t >= g - .0001).length, stand, term: glad(deel(v, 0, .45)), draai: glad(deel(v, .45, 1)), nu: T(stand), vorig: T(Math.max(0, stand - 1)) };
}
export const alsLading = q => q === 0 ? '0' : `${Math.abs(q)}${q > 0 ? '+' : '−'}`;
const term = ([n, f]) => `${n > 1 ? n + ' ' : ''}${f}`;
export const vergelijking = s => `${s.l.map(term).join(' + ')} → ${s.r.map(term).join(' + ')}`;
/** De vijf vaste zinnen, één per fase. De getallen komen uit de tellingen. */
export function teksten(inst) {
  const m = maak(inst), T = m.standen.map(s => ({ l: tel(s.l, m.hoofd), r: tel(s.r, m.hoofd) })), nieuw = i => { const [k, j] = m.standen[i].nieuw; return term(m.standen[i][k][j]); };
  return [
    `Links staat ${T[0].l.hoofd} ${m.hoofd}, rechts ${T[0].r.hoofd}. De weegschaal hangt scheef. Begin altijd met het hoofdatoom.`,
    `Stap 1, het hoofdatoom: ${nieuw(1)}. Nu staat er links en rechts ${T[1].l.hoofd} ${m.hoofd}. Links staan nu wel ${T[1].l.O} O.`,
    `Stap 2, O: rechts komt ${nieuw(2)} erbij. O klopt. Maar nu staan er rechts ${T[2].r.H} H, en links geen.`,
    `Stap 3, H: links komt ${nieuw(3)} erbij. Alle atomen kloppen. De lading nog niet: links ${alsLading(T[3].l.lading)}, rechts ${alsLading(T[3].r.lading)}.`,
    `Stap 4, de lading: ${nieuw(4)} erbij aan de kant die te positief is. Links en rechts is de lading ${alsLading(T[4].l.lading)}. Alles is in balans.`
  ];
}
/* De tekening (viewBox 360 × 264): bovenaan de vergelijking, daaronder vier weegschalen in twee rijen. */
const breedte = tekst => { let b = 0; for (const c of tekst) b += '₀₁₂₃₄₅₆₇₈₉⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻'.includes(c) ? 6.4 : c === ' ' ? 4 : c === '→' ? 19 : c === 'I' ? 7 : 'HO'.includes(c) ? 13.5 : 10.5; return b; };
const PLEK = [[92, 112], [268, 112], [92, 214], [268, 214]];
/** De scheefstand van een weegschaal in graden: naar de kant met het meeste. */
export const scheef = d => d === 0 ? 0 : -Math.sign(d) * (7 + 9 * Math.min(1, Math.abs(d) / 12));
/** Tekent het beeld op tijdstip t. Geeft { svg, tekst } terug, zoals gedeeld/uitleghulp.js vraagt. */
export function beeld(t, inst) {
  const m = maak(inst), S = toestand(t, inst), st = m.standen[S.stand];
  let s = `<svg viewBox="0 0 360 262" xmlns="http://www.w3.org/2000/svg" font-family="inherit">`;
  /* de vergelijking, gecentreerd; de nieuwe term valt van boven op zijn plek */
  const delen = []; for (const k of ['l', 'r']) { st[k].forEach((q, j) => { if (j) delen.push(['+']); delen.push([term(q), st.nieuw && S.term < 1 && st.nieuw[0] === k && st.nieuw[1] === j, st.nieuw && st.nieuw[0] === k && st.nieuw[1] === j]); }); if (k === 'l') delen.push(['→']); }
  const tot = delen.reduce((a, [w]) => a + breedte(w) + 9, -9); let x = 180 - tot / 2;
  for (const [w, valt, nieuw] of delen) { const b = breedte(w); s += `<text data-term="${w}" x="${f1(x + b / 2)}" y="${f1(34 - (valt ? 22 * (1 - S.term) : 0))}" opacity="${valt ? f1(S.term) : 1}" font-size="19" font-weight="700" text-anchor="middle" fill="${nieuw ? VAK : INKT}">${w}</text>`; x += b + 9; }
  /* de weegschalen */
  [['hoofd', m.hoofd], ['O', 'O'], ['H', 'H'], ['lading', 'lading']].forEach(([k, naam], i) => {
    const [cx, cy] = PLEK[i], nu = S.draai >= .5 || S.stand === 0 ? S.nu : S.vorig, van = scheef(S.vorig.l[k] - S.vorig.r[k]), naar = scheef(S.nu.l[k] - S.nu.r[k]), hoek = (S.stand ? van + (naar - van) * S.draai : naar) * Math.PI / 180;
    const recht = nu.l[k] === nu.r[k], ar = 54, dx = ar * Math.cos(hoek), dy = ar * Math.sin(hoek), toon = q => k === 'lading' ? alsLading(q) : String(q);
    s += `<g data-schaal="${k}" data-recht="${recht ? 1 : 0}"><path d="M${cx} ${cy}V${cy + 34}M${cx - 18} ${cy + 34}H${cx + 18}" stroke="${INKT}" stroke-width="3" stroke-linecap="round"/><line x1="${f1(cx - dx)}" y1="${f1(cy - dy)}" x2="${f1(cx + dx)}" y2="${f1(cy + dy)}" stroke="${recht ? GOED : INKT}" stroke-width="4" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="5" fill="${INKT}"/>`;
    for (const [zij, px, py, q] of [['l', cx - dx, cy - dy, nu.l[k]], ['r', cx + dx, cy + dy, nu.r[k]]]) s += `<path d="M${f1(px - 23)} ${f1(py + 6)}H${f1(px + 23)}q-4 13 -23 13t-23 -13z" fill="#ece3ff" stroke="${INKT}" stroke-width="1.6"/><line x1="${f1(px)}" y1="${f1(py)}" x2="${f1(px)}" y2="${f1(py + 6)}" stroke="${INKT}" stroke-width="1.6"/><text data-tel="${k}-${zij}" x="${f1(px)}" y="${f1(py - 6)}" font-size="19" font-weight="700" text-anchor="middle" fill="${INKT}">${toon(q)}</text>`;
    s += `<text x="${cx}" y="${cy - 20}" font-size="15" font-weight="700" text-anchor="middle" fill="${recht ? GOED : FOUT}">${naam} ${recht ? '✓' : '✗'}</text></g>`;
  });
  return { svg: s + '</svg>', tekst: teksten(inst)[S.fase] };
}
/** Registreert de animatie onder een naam. Doet niets buiten de browser (of het controlescript). */
export function weegAnimatie(naam, inst) {
  if (typeof window === 'undefined' || !window.UitlegHulp) return;
  window.UitlegHulp.animaties[naam] = { duur: 26000, fasen: FASEN, naam: 'Een halfreactie groeit in vier stappen. Vier weegschalen vergelijken links en rechts: het hoofdatoom, O, H en de lading. Na elke stap staat er één meer recht.', teken: t => beeld(t, inst) };
}
