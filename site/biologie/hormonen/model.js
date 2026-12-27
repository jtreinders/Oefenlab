/* =====================================================================
   Hormonen en regelkringen – rekenmodellen (geen DOM). Onderwijsmodellen:
   de vorm van de krommen klopt, de getallen zijn geen medische waarden.
   Getest met: node --test bronnen/tests/hormonen.test.mjs
   ===================================================================== */
const klem = (x, a, b) => Math.max(a, Math.min(b, x));

/* ---------- glucose na een maaltijd (tijd in minuten, mmol/L) ---------- */
export const PERSONEN = {
  gezond: { n: 'gezond', maak: 1, gevoelig: 1 }, type1: { n: 'diabetes type 1', maak: 0, gevoelig: 1 }, type2: { n: 'diabetes type 2', maak: .35, gevoelig: .2 }
};
/** spuit: 0 geen, 1 passend, 3 te veel; sport: true = extra verbruik van minuut 120 tot 180. */
export function glucose({ wie = 'gezond', maaltijd = 1, spuit = 0, sport = false, duur = 300 }) {
  const p = PERSONEN[wie], uit = []; let G = 5, I = p.maak ? 1 : 0, L = 1; const dt = .5;
  const eet = t => t < 30 ? 0 : maaltijd * .03 * (t - 30) * Math.exp(-(t - 30) / 22), prik = t => (spuit ? .9 : 0) + (t < 25 ? 0 : spuit * .1 * (t - 25) * Math.exp(-(t - 25) / 45));
  const stap = t => {
    const Itot = I + prik(t), nier = Math.max(0, G - 10) * .02;
    const dG = eet(t) + .1 * L - .008 * G - .012 * p.gevoelig * Itot * G - nier - (sport && t >= 120 && t < 180 ? .045 : 0);
    G = Math.max(1.5, G + dG * dt); I += dt * (p.maak * Math.max(0, G - 4) ** 2 - I) / 9; L += dt * ((p.maak ? klem(1 + (5 - G) * .9, .15, 4) : klem(1 + (5 - G) * .5, 1, 4)) - L) / 9;
    return { G, I: Itot, L, nier };
  };
  for (let i = 0; i < 3000; i++) stap(-1e3);
  for (let t = 0; t <= duur; t += dt) { const r = stap(t); if (t % 1 === 0) uit.push({ t, ...r }); }
  return uit;
}

/* ---------- de glucosetolerantietest (75 g glucose; tijd in minuten, glucose in mmol/L, insuline relatief) ----------
   gevoelig = hoe goed cellen op insuline reageren (1 = niet zwanger), maak = hoeveel insuline de alvleesklier afgeeft bij
   dezelfde glucose. Eén verzonnen persoon in drie situaties. Grenzen: NVOG-richtlijn Diabetes mellitus en zwangerschap 3.0 (2018),
   veneus plasma: te hoog vanaf 7,0 nuchter of 7,8 na 2 uur. Eén te hoge waarde is genoeg. */
export const GRENS = { nuchter: 7, twee: 7.8 };
export const TEST = {
  voor: { n: 'niet zwanger', gevoelig: 1, maak: 1 }, zwanger: { n: 'zwanger, genoeg extra insuline', gevoelig: .25, maak: 3 }, gdm: { n: 'zwangerschapsdiabetes', gevoelig: .25, maak: 1 }
};
export function tolerantie({ wie, gevoelig = 1, maak = 1, duur = 180 } = {}) {
  if (wie) ({ gevoelig, maak } = TEST[wie]); const uit = [], dt = .5; let G = 5, I = 1, L = 1;
  const stap = t => {
    G = Math.max(1.5, G + dt * ((t < 0 ? 0 : .017 * t * Math.exp(-t / 46)) + .1 * L - .008 * G - .006 * gevoelig * I * G - Math.max(0, G - 10) * .02));
    I += dt * (maak * Math.max(0, G - 3.3) ** 1.3 - I) / 18; L += dt * (klem(1 + (4.5 - G) * .9, .15, 4) - L) / 9; return { G, I: I / 1.55 };
  };
  for (let i = 0; i < 3000; i++) stap(-1); for (let t = 0; t <= duur; t += dt) { const r = stap(t); if (t % 1 === 0) uit.push({ t, ...r }); }
  return uit;
}
/** Oordeel over een uitslag: welke waarden zijn te hoog? Rekent met één decimaal, zoals op een uitslag. */
export function oordeel(nuchter, twee) { const r = v => Math.round(v * 10) / 10, a = r(nuchter) >= GRENS.nuchter, b = r(twee) >= GRENS.twee; return { nuchter: a, twee: b, gdm: a || b }; }

/* ---------- as van hypothalamus, hypofyse en klier (1 = normaal) ---------- */
export const ASSEN = {
  schild: { rh: 'TRH', st: 'TSH', e: 'T₃ en T₄', klier: 'schildklier', doel: 'meer verbranding, meer warmte' },
  stress: { rh: 'CRH', st: 'ACTH', e: 'cortisol', klier: 'bijnierschors', doel: 'meer glucose in het bloed, afweer geremd' }
};
export const STOORNIS = {
  geen: { n: 'alles werkt', kl: 1, hy: 1, bij: 0, prik: 1 }, klier: { n: 'klier werkt slecht', kl: .3, hy: 1, bij: 0, prik: 1 }, hypofyse: { n: 'hypofyse werkt slecht', kl: 1, hy: .2, bij: 0, prik: 1 },
  tablet: { n: 'hormoon als tablet', kl: 1, hy: 1, bij: 1.4, prik: 1 }, kou: { n: 'kou of stress', kl: 1, hy: 1, bij: 0, prik: 1.8 }
};
/** Verloop in de tijd: begint normaal, op t = 2 begint de verandering. Geeft {t, rh, st, e}. */
export function as(stoornis, duur = 20) {
  const s = STOORNIS[stoornis], n = STOORNIS.geen, uit = []; let rh = 1, st = 1, e = 1; const dt = .02;
  for (let i = 0; i <= duur / dt; i++) {
    const t = i * dt, q = t < 2 ? n : s; if (i % 5 === 0) uit.push({ t, rh, st, e });
    rh += dt * (q.prik * klem(2 - e, .05, 2) - rh) / .5; st += dt * (q.hy * klem(rh * (1.5 - .5 * e), .02, 4) - st) / .8; e += dt * (q.kl * st + q.bij - e) / 1.5;
  }
  return uit;
}
export const eind = s => as(s).at(-1);

/* ---------- oxytocine: positieve terugkoppeling tot de geboorte ---------- */
export function oxytocine(duur = 12, geboorte = 10) { const uit = []; let x = 1; for (let t = 0; t <= duur; t += .05) { uit.push({ t, x }); x += .05 * (t < geboorte ? .24 * x : -1.6 * x); } return uit; }

/* ---------- botmassa in procenten na een aantal jaren ---------- */
export function bot({ pth = false, oestrogeen = true, beweging = true }, jaren = 20) { const af = 1 + (pth ? 1.1 : 0) + (oestrogeen ? 0 : .7), op = 1 + (beweging ? 0 : -.35); return Array.from({ length: jaren + 1 }, (_, j) => ({ j, m: Math.max(35, 100 * Math.exp((op - af) * .02 * j)) })); }

/* ---------- korte en lange stress (tijd in minuten, rust = 1) ----------
   Adrenaline volgt de zenuw binnen enkele minuten. Cortisol loopt via CRH en ACTH en remt beide.
   De tijden en hoogten zijn voorbeeldwaarden; de volgorde en de vorm kloppen. */
export const STRESS = { start: 20, kort: 5, lang: 150, eind: 240 };
export function stress({ duur = 'kort', rem = true } = {}) {
  const uit = [], dt = .1, van = STRESS.start, tot = van + STRESS[duur]; let a = 1, crh = 1, acth = 1, cort = 1;
  for (let i = 0; i <= STRESS.eind / dt; i++) {
    const t = i * dt, aan = t >= van && t < tot, m = rem ? klem(1.6 - .6 * cort, .15, 1) : 1; if (i % 10 === 0) uit.push({ t: Math.round(t), a, crh, acth, cort });
    a += dt * ((aan ? 1 + 4 * (.45 + .55 * Math.exp((van - t) / 25)) : 1) - a) / 2; crh += dt * ((aan ? 5 : 1) * m - crh) / 4; acth += dt * (crh * m - acth) / 8; cort += dt * (acth - cort) / 35;
  }
  return uit;
}

/* ---------- de cyclus: vier hormonen in 28 dagen (relatieve hoeveelheden, voorbeeldwaarden) ----------
   gewoon; pil = hormonen van buiten remmen de hypofyse; geenpiek = geen LH-piek, dus geen eisprong;
   zwanger = het gele lichaam blijft bestaan. De volgorde en de vorm kloppen, de hoogten zijn gekozen. */
export const CYCLUS = { gewoon: 'gewone cyclus', geenpiek: 'geen LH-piek', zwanger: 'zwangerschap', pil: 'combinatiepil' };
const piek = (d, m, b) => Math.exp(-(((d - m) / b) ** 2)), trap = (d, a, b) => { const x = klem((d - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
export function cyclus(soort = 'gewoon') {
  return Array.from({ length: 281 }, (_, i) => {
    const d = i / 10; if (soort === 'pil') return { d, fsh: .45, lh: .35, o: .4, p: .15 };
    const ei = soort !== 'geenpiek', blijf = soort === 'zwanger' && d >= 21 ? 1 : 0, geel = ei ? Math.max(piek(d, 21, 4), blijf) * trap(d, 14, 16.5) : 0;
    return { d, fsh: .55 + .85 * piek(d, 3, 4) + (ei ? 1.3 * piek(d, 14, .9) : 0) + (ei && !blijf ? .5 * trap(d, 26, 28) : 0), lh: .5 + .25 * trap(d, 4, 12) + (ei ? 4.6 * piek(d, 14, .85) : 0) - .2 * geel, o: .35 + (d < 12.8 ? 3.6 * piek(d, 12.8, 3.6) : 3.6 * piek(d, 12.8, ei ? 1.8 : 4)) + 1.9 * geel, p: .12 + 4.3 * geel };
  });
}
/** Terugkoppeling van de eierstok op de hypofyse: 'plus', 'min' of 'zwak'. */
export function terug(soort, d) { if (soort === 'pil') return 'min'; if (soort !== 'geenpiek' && d >= 12 && d <= 14.6) return 'plus'; const q = cyclus(soort)[Math.round(d * 10)]; return q.o + q.p > 1 ? 'min' : 'zwak'; }
