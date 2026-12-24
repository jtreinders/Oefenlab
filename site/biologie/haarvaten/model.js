/* Haarvaten, lymfe en stolling – rekenmodellen (geen DOM). */
export const VAT = {
  slagader: { n: 'slagader', d: 4, wand: 1, druk: 13, laag: ['dekweefsel', 'spierweefsel en elastische vezels', 'bindweefsel'], klep: false, doet: 'Dikke, elastische wand. Kan een hoge druk aan en veert mee met elke hartslag.' },
  haarvat: { n: 'haarvat', d: .008, wand: .0005, druk: 3.5, laag: ['dekweefsel, één cel dik'], klep: false, doet: 'Eén laag cellen. Hier gaan stoffen het bloed uit en in.' },
  ader: { n: 'ader', d: 5, wand: .5, druk: 1, laag: ['dekweefsel', 'dunne spierlaag', 'bindweefsel'], klep: true, doet: 'Dunne, slappe wand. Kleppen houden het bloed in één richting.' }
};
/** Eén buis splitst in n gelijke buizen; a = doorsnede van één tak ten opzichte van de stam. */
export const tak = (n, a, Q = 5) => { const A = n * a; return { n, a, A, v: 1 / A, perTak: Q / n }; };

/** Filtratie (naar Binas 84G). bd1, bd2 = bloeddruk aan begin en eind, cod = colloïd-osmotische druk (kPa), lymf = grootste afvoer in L per dag.
    Kuit en Kin zijn zo gekozen dat er normaal 20 L uit gaat en 18 L terug. */
export const NORMAAL = { bd1: 4.6, bd2: 2.3, cod: 3.3, lymf: 2 };
const opp = ({ bd1, bd2, cod }, pw = 0) => { let uit = 0, terug = 0; const N = 400; for (let i = 0; i < N; i++) { const p = bd1 + (bd2 - bd1) * (i + .5) / N - cod - pw; if (p > 0) uit += p / N; else terug -= p / N; } return { uit, terug }; };
const n0 = opp(NORMAAL), Ku = 20 / n0.uit, Ki = 18 / n0.terug, weefseldruk = V => Math.max(0, V - 2) / 6;
/** Blijft er vocht achter, dan stijgt de druk in het weefsel (boven 2 L: 1 kPa per 6 L). Dat remt de uitstroom. We zoeken het evenwicht na een dag. */
export function filter(o = {}) {
  const s = { ...NORMAAL, ...Object.fromEntries(Object.entries(o).filter(x => x[1] !== undefined)) }, reserve = s.lymf >= 2 ? 8 : s.lymf, dag = V => { const q = opp(s, weefseldruk(V)), uit = Ku * q.uit, terug = Math.min(uit, Ki * q.terug), rest = uit - terug, lymfe = Math.min(rest, reserve); return { uit, terug, rest, lymfe, blijft: rest - lymfe }; };
  let a = 0, b = 60; if (dag(0).blijft < 1e-6) b = 0; for (let i = 0; i < 40; i++) { const m = (a + b) / 2; if (dag(m).blijft > m) a = m; else b = m; } const q = dag(b); return { ...s, ...q, nfd1: s.bd1 - s.cod, nfd2: s.bd2 - s.cod, om: (s.bd1 - s.cod) / (s.bd1 - s.bd2) };
}
export const OORZAAK = { gewoon: { n: 'gezond', o: {} }, druk: { n: 'hoge druk in de aders', o: { bd1: 5, bd2: 3.2 } }, eiwit: { n: 'te weinig plasma-eiwit', o: { cod: 2.5 } }, lymf: { n: 'lymfevat verstopt', o: { lymf: 0 } } };

/** Stolling bij een wond. t in minuten. prop: 0–1, fibrine: 0–1, lek: 0–1 (bloedverlies ten opzichte van het begin). */
export const PATIENT = {
  gewoon: { n: 'gezond', prop: 1, fib: 1, mist: 'Alles werkt.' },
  plaatjes: { n: 'weinig bloedplaatjes', prop: .15, fib: .6, mist: 'Er ontstaat bijna geen prop. Ook de stolling verloopt traag, want die begint op bloedplaatjes.' },
  hemofilie: { n: 'hemofilie', prop: 1, fib: .08, mist: 'Een stollingsfactor ontbreekt. De prop ontstaat wel, maar er komt bijna geen fibrine. De prop laat weer los.' },
  vitk: { n: 'medicijn tegen vitamine K', prop: 1, fib: .3, mist: 'De lever heeft vitamine K nodig voor een paar stollingsfactoren. Er zijn er nu minder van.' },
  aspirine: { n: 'aspirine', prop: .5, fib: .9, mist: 'Bloedplaatjes lokken minder andere bloedplaatjes. De prop is kleiner.' }
};
const glad = x => { const q = Math.max(0, Math.min(1, x)); return q * q * (3 - 2 * q); };
export function wond(t, wie = 'gewoon') { const p = PATIENT[wie], fib = p.fib * glad((t - 2) / 5), houdt = 1 - (1 - Math.max(p.fib, fib)) * .85 * glad((t - 7) / 5), prop = p.prop * glad((t - .3) / 3.2) * houdt; return { prop, fib, lek: Math.max(0, 1 - .85 * prop) * (1 - .97 * fib) }; }
export const verlies = wie => { let s = 0; for (let t = 0; t < 20; t += .05) s += wond(t, wie).lek * .05; return s; };
