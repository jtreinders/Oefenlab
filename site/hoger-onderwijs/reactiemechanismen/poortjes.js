/* Twee poortjes — vergelijking bij SN1: via een carbokation. Het eerste poortje is traag (X vertrekt), het tweede snel (Nu bindt).
   Hoeveel mensen er per minuut buiten komen, volgt uit het model: het traagste poortje bepaalt het. Geen DOM.
   Getest met: node --test bronnen/tests/uitleghulp-ronde-8.test.mjs */
const INKT = '#16233b', VAK = '#6d28d9', RX = '#f3d27a', NU = '#1d4fd8', ZACHT = '#4f5a6e';
const klem = x => Math.max(0, Math.min(1, x)), f1 = x => (+x).toFixed(1);
export const FASEN = 4;
/** rij = mensen in de rij (RX), hulp = medewerkers bij poortje 2 (nucleofiel). Poortje 1 laat per minuut een vast deel van de rij door. */
export const STANDAARD = { deel: .5, perHulp: 20, beelden: [{ rij: 4, hulp: 1 }, { rij: 4, hulp: 3 }, { rij: 8, hulp: 1 }] };
const maak = inst => ({ ...STANDAARD, ...inst });
export function tempo({ rij, hulp }, m = STANDAARD) { const een = m.deel * rij, twee = m.perHulp * hulp; return { een, twee, uit: Math.min(een, twee) }; }
export function toestand(t, inst) { const m = maak(inst), p = klem(t) * 3, f = Math.min(3, Math.floor(p + .5)), b = m.beelden[Math.max(0, f - 1)]; return { fase: f, ...b, ...tempo(b, m), tijd: p }; }
export function teksten(inst) {
  const m = maak(inst), T = m.beelden.map(b => tempo(b, m)), B = m.beelden;
  return [
    'Mensen lopen door twee poortjes. Poortje 1 gaat heel langzaam: hier vertrekt X. Poortje 2 gaat snel: hier bindt het nucleofiel.',
    `Er staan ${B[0].rij} mensen in de rij. Er komen er ${T[0].uit} per minuut uit. Achter poortje 1 is het bijna leeg: wie erdoor is, kan meteen verder.`,
    `Zet ${B[1].hulp} medewerkers bij poortje 2 in plaats van ${B[0].hulp}. Er komen er nog steeds ${T[1].uit} per minuut uit. Meer nucleofiel helpt niet.`,
    `Zet nu ${B[2].rij} mensen in de rij in plaats van ${B[0].rij}. Er komen er ${T[2].uit} per minuut uit: twee keer zo veel. Alleen [RX] telt mee.`
  ];
}
const mens = (x, y, k = RX) => `<g data-mens transform="translate(${f1(x)} ${f1(y)})"><circle cy="-12" r="6.5" fill="${k}" stroke="${INKT}" stroke-width="1.5"/><path d="M-8 12v-8q0 -8 8 -8t8 8v8z" fill="${k}" stroke="${INKT}" stroke-width="1.5"/></g>`;
export function beeld(t, inst) {
  const S = toestand(t, inst), n = S.rij;
  let s = '<svg viewBox="0 0 360 214" xmlns="http://www.w3.org/2000/svg" font-family="inherit">';
  const poort = (x, naam, sub) => `<path d="M${x - 14} 150V62h28v88" fill="none" stroke="${INKT}" stroke-width="5"/><text x="${x}" y="28" font-size="15" font-weight="700" text-anchor="middle" fill="${INKT}">${naam}</text><text x="${x}" y="46" font-size="14" text-anchor="middle" fill="${ZACHT}">${sub}</text>`;
  s += poort(150, 'poortje 1', 'langzaam') + poort(256, 'poortje 2', 'snel') + `<line x1="6" y1="152" x2="354" y2="152" stroke="${INKT}" stroke-width="2"/>`;
  /* de rij: twee rijen dik, steeds aangevuld, zodat het aantal gelijk blijft */
  for (let i = 0; i < n; i++) s += mens(102 - Math.floor(i / 2) * 27, i % 2 ? 136 : 100);
  /* wie er onderweg is: één ronde per persoon; de tijd tussen twee mensen volgt uit het tempo */
  const v = (S.tijd * S.uit * .75) % 1, x = v < .72 ? 134 + 38 * v / .72 : 172 + 190 * (v - .72) / .28;
  if (S.fase === 0 || x < 366) s += mens(S.fase === 0 ? 150 : Math.min(346, x), 136);
  for (let i = 0; i < S.hulp; i++) s += mens(292 + i * 24, 100, NU).replace('data-mens', 'data-hulp');
  s += `<text x="70" y="172" font-size="14" text-anchor="middle" fill="${INKT}">rij: RX</text><text x="306" y="172" font-size="14" text-anchor="middle" fill="${NU}">hulp: Nu⁻</text>`;
  s += S.fase ? `<text x="180" y="202" font-size="17" font-weight="700" text-anchor="middle" fill="${VAK}">eruit: <tspan data-uit="">${S.uit}</tspan> per minuut</text>` : '';
  return { svg: s + '</svg>', tekst: teksten(inst)[S.fase] };
}
export function poortAnimatie(naam, inst) {
  if (typeof window === 'undefined' || !window.UitlegHulp) return;
  window.UitlegHulp.animaties[naam] = { duur: 26000, fasen: FASEN, naam: 'Een rij mensen loopt door een langzaam en een snel poortje. Onderaan staat hoeveel er per minuut uit komen.', teken: t => beeld(t, inst) };
}
