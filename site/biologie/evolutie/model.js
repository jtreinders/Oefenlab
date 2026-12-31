/* Evolutie – gegevens en rekenregels (geen DOM). Alles is te herhalen: hetzelfde begin geeft dezelfde uitkomst. */
const klem = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
/** Toevalsgetallen met een vast begin. */
export function loterij(zaad) { let s = Math.imul(zaad + 1, 2654435761) >>> 0; const trek = () => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; }; for (let i = 0; i < 6; i++) trek(); return trek; }

/* ---------- selectie: kevers en honden ---------- */
export const KEVERS = 24, WEG = 12, LICHT = .14, DONKER = .86;
export const grond = b => b === 'donker' ? DONKER : LICHT;
/** Beginpopulatie: kleur van 0 (licht) tot 1 (donker), met veel verschil. */
export const beginKevers = () => { const r = loterij(7); return Array.from({ length: KEVERS }, (_, i) => .3 + .4 * (((i * 7) % KEVERS) / (KEVERS - 1)) + (r() - .5) * .04); };
/** Wie valt af? De vogel ziet een kever die afsteekt beter; zonder vogel beslist het toeval. `tik`: door de leerling gekozen. */
export function afvallers(pop, { b, j, tik = [] }, rnd) {
  const uit = tik.slice(0, WEG), kans = pop.map((k, i) => [i, j === 'vogel' ? Math.abs(k - grond(b)) + rnd() * .22 : rnd()]).filter(([i]) => !uit.includes(i)).sort((p, q) => q[1] - p[1]);
  while (uit.length < WEG) uit.push(kans.shift()[0]);
  return uit;
}
/** Elke overlever krijgt twee jongen. Een jong lijkt op zijn ouder; met mutatie wijkt het soms wat af. */
export function jongen(pop, weg, mutatie, rnd) {
  const over = pop.map((k, i) => [k, i]).filter(([, i]) => !weg.includes(i)).map(([k]) => k), kind = [...over, ...over].map(k => klem(k + (mutatie ? (rnd() + rnd() - 1) * .24 : 0), .02, .98));
  return kind.map((k, i) => [k, (i * 11) % kind.length]).sort((p, q) => p[1] - q[1]).map(([k]) => k);
}
const DOOS = new Map();
/** Alle generaties bij een lijst keuzes [{ b, j, m, tik }]: [{ pop, weg }], de laatste zonder `weg`. */
export function verloop(keuzes) {
  const sleutel = JSON.stringify(keuzes); if (DOOS.has(sleutel)) return DOOS.get(sleutel);
  if (DOOS.size > 300) DOOS.clear();
  let uit;
  if (!keuzes.length) uit = [{ pop: beginKevers() }];
  else { const voor = verloop(keuzes.slice(0, -1)), k = keuzes.at(-1), rnd = loterij(100 + keuzes.length * 977), { pop } = voor.at(-1), weg = afvallers(pop, k, rnd); uit = [...voor.slice(0, -1), { pop, weg, b: k.b }, { pop: jongen(pop, weg, k.m !== 'nee', rnd) }]; }
  DOOS.set(sleutel, uit); return uit;
}
export const gem = p => p.reduce((a, b) => a + b, 0) / p.length;
export const spreiding = p => Math.max(...p) - Math.min(...p);

/** Fokken: twaalf honden, schofthoogte in cm. De fokker kiest vier ouders. */
export const beginHonden = () => [38, 52, 44, 47, 41, 55, 49, 43, 46, 50, 40, 45];
export function fok(keuzes) {
  const uit = [{ pop: beginHonden() }];
  keuzes.forEach((kies, g) => { const rnd = loterij(31 + g * 613), { pop } = uit.at(-1), rij = pop.map((h, i) => [i, kies === 'klein' ? h : kies === 'groot' ? -h : rnd()]).sort((a, b) => a[1] - b[1]).slice(0, 4).map(([i]) => i); uit.at(-1).ouders = rij; uit.push({ pop: Array.from({ length: 12 }, (_, i) => Math.round(klem(pop[rij[i % 4]] + (rnd() + rnd() - 1) * 9, 15, 90))) }); });
  return uit;
}

/* ---------- resistente bacteriën ---------- */
export const BAC = 60;
/** Per kuur overleeft 5% van de gewone bacteriën en elke resistente. Daarna groeien ze weer tot 60. */
export function kuren(keuzes) {
  const uit = [{ gewoon: BAC - 2, res: 2 }];
  for (const k of keuzes) { const { gewoon, res } = uit.at(-1), na = k === 'ja' ? { gewoon: Math.round(gewoon * .05), res } : { gewoon, res }; uit.at(-1).na = na; const r = Math.round(BAC * na.res / (na.res + na.gewoon)); uit.push({ gewoon: BAC - r, res: r }); }
  return uit;
}

/* ---------- genenpool (havo) ---------- */
/** Frequentie van allel a na één generatie. w = hoeveel nakomelingen aa krijgt, vergeleken met AA en Aa (1 = evenveel). */
export const volgendeP = (q, w) => { const p = 1 - q; return (p * q + q * q * w) / (p * p + 2 * p * q + q * q * w); };
export const genenlijn = (q0, w, n = 40) => { const L = [q0]; for (let i = 0; i < n; i++) L.push(volgendeP(L.at(-1), w)); return L; };
export const allelfreq = ({ AA, Aa, aa }) => (Aa + 2 * aa) / (2 * (AA + Aa + aa));

/* ---------- tijd en fossielen ---------- */
export const AARDE = 4600;
/** Afgeronde ouderdom in miljoen jaar. */
export const MIJL = [
  { id: 'aarde', n: 'de aarde ontstaat', oud: 4600 }, { id: 'bac', n: 'de eerste bacteriën', oud: 3500, sil: 'bacterie' }, { id: 'zee', n: 'de eerste dieren in zee', oud: 600, sil: 'kwal' },
  { id: 'vis', n: 'de eerste vissen', oud: 500, sil: 'baars' }, { id: 'land', n: 'de eerste landplanten', oud: 470, sil: 'varen' }, { id: 'poot', n: 'de eerste gewervelden op het land', oud: 370, sil: 'salamander' },
  { id: 'dino', n: 'de eerste dinosauriërs', oud: 235, sil: 'trex' }, { id: 'uit', n: 'grote dinosauriërs sterven uit', oud: 66, sil: 'trex' }, { id: 'mens', n: 'de moderne mens', oud: .3, sil: 'mens' }
];
/** De geschiedenis van de aarde in één dag: tijdstip in seconden na middernacht. */
export const klok = oud => 86400 * (1 - oud / AARDE);
export const kloktijd = oud => { const s = Math.min(86399, Math.round(klok(oud))), z = v => String(v).padStart(2, '0'); return `${z(Math.floor(s / 3600))}:${z(Math.floor(s / 60) % 60)}:${z(s % 60)}`; };
/** Wanneer leefde de groep? [begin, einde] in miljoen jaar geleden, afgerond. */
export const GROEP = {
  trilobiet: { n: 'trilobieten', van: 520, tot: 252, sil: 'trilobiet' }, haai: { n: 'haaien', van: 420, tot: 0, sil: 'haai' }, ammoniet: { n: 'ammonieten', van: 410, tot: 66, sil: 'ammoniet' },
  dino: { n: 'grote dinosauriërs', van: 235, tot: 66, sil: 'trex' }, mammoet: { n: 'mammoeten', van: 5, tot: 0, sil: 'mammoet' }
};
/** Welke periode past bij alle gevonden fossielen? [begin, einde] of null. */
export const overlap = ids => { if (!ids.length) return null; const van = Math.min(...ids.map(i => GROEP[i].van)), tot = Math.max(...ids.map(i => GROEP[i].tot)); return van > tot ? [van, tot] : null; };

/* ---------- stamboom ---------- */
/** Knoop: [miljoen jaar geleden, tak, tak]. Afgeronde schattingen. */
export const BOOM = ['k1', 430, 'baars', ['k2', 350, 'kikker', ['k3', 320, ['k4', 90, 'muis', ['k5', 7, 'chimp', 'mens']], ['k6', 280, 'hagedis', ['k7', 250, 'krokodil', 'merel']]]]];
export const SOORT = { baars: 'baars', kikker: 'kikker', muis: 'muis', chimp: 'chimpansee', mens: 'mens', hagedis: 'hagedis', krokodil: 'krokodil', merel: 'merel' };
const zit = (b, s) => typeof b === 'string' ? b === s : zit(b[2], s) || zit(b[3], s);
/** De laatste gemeenschappelijke voorouder: { id, oud }. */
export function voorouder(a, b, k = BOOM) { for (const t of [k[2], k[3]]) if (typeof t !== 'string' && zit(t, a) && zit(t, b)) return voorouder(a, b, t); return { id: k[0], oud: k[1] }; }
/** De toppen van links naar rechts. `om`: knopen die omgedraaid zijn. De verwantschap verandert daar niet door. */
export const toppen = (om = [], k = BOOM) => typeof k === 'string' ? [k] : (om.includes(k[0]) ? [k[3], k[2]] : [k[2], k[3]]).flatMap(t => toppen(om, t));

/* ---------- DNA (havo) ---------- */
/** Verzonnen stukje DNA, gemaakt om te vergelijken. */
export const DNA = { mens: 'AGGCCTAGATGTGACCCTTA', chimp: 'AGGCCTAGATGTGACCCTTC', muis: 'AGGCCGAGATTTGAACCTGA', merel: 'CGGCTTCGCTTCGAACATTA', baars: 'ATATCTAAAGTCAGATATTA' };
export const verschil = (a, b) => [...DNA[a]].filter((x, i) => x !== DNA[b][i]).length;
