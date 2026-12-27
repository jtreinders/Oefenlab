/* Kassa's in een supermarkt — vergelijking bij Verzadiging (Enzymen). Een kassa is een enzym, een klant is een substraatdeeltje.
   Hoeveel klanten er per minuut worden geholpen, wordt nergens ingevuld: het is het kleinste van (klanten die komen) en (open kassa's × tempo).
   Gebruik, in uitleghulp.js: kassaAnimatie('kassas');  Geen DOM. Getest met: node --test bronnen/tests/uitleghulp-ronde-8.test.mjs */
const INKT = '#16233b', VAK = '#6d28d9', ZACHT = '#4f5a6e', KLANT = '#f3d27a', KASSA = '#7aa3d8';
const klem = x => Math.max(0, Math.min(1, x)), deel = (x, a, b) => klem((x - a) / (b - a)), glad = u => u * u * (3 - 2 * u), f1 = x => (+x).toFixed(1);
export const FASEN = 4;
/** Per beeld: hoeveel klanten er per minuut komen en hoeveel kassa's er open zijn. Een kassa helpt `tempo` klanten per minuut. */
export const STANDAARD = { tempo: 2, beelden: [{ komen: 2, open: 3 }, { komen: 6, open: 3 }, { komen: 10, open: 3 }, { komen: 10, open: 5 }] };
const maak = inst => ({ ...STANDAARD, ...inst });
/** Het model: geholpen per minuut, bezette kassa's en klanten die blijven wachten. */
export function winkel({ komen, open }, tempo) { const kan = open * tempo, geholpen = Math.min(komen, kan); return { kan, geholpen, bezet: geholpen / tempo, wacht: komen - geholpen }; }
const fase = (t, n = FASEN) => Math.min(n - 1, Math.floor(klem(t) * (n - 1) + .5));
export function toestand(t, inst) {
  const m = maak(inst), p = klem(t) * (FASEN - 1), i = fase(t), u = i ? glad(deel(p, i - .5, i - .06)) : 1, nu = m.beelden[i], was = m.beelden[Math.max(0, i - 1)];
  const a = winkel(was, m.tempo), b = winkel(nu, m.tempo);
  return { fase: i, u, ...b, open: nu.open, komen: nu.komen, was: was.open, staaf: a.geholpen + (b.geholpen - a.geholpen) * u, rijVan: a.bezet + a.wacht };
}
export function teksten(inst) {
  const m = maak(inst), W = m.beelden.map(b => winkel(b, m.tempo)), B = m.beelden;
  return [
    `Er zijn ${B[0].open} kassa's open. Er komen ${B[0].komen} klanten per minuut. Er is ${W[0].bezet} kassa bezet; elke klant is meteen aan de beurt.`,
    `Er komen meer klanten: ${B[1].komen} per minuut. Nu zijn alle ${B[1].open} kassa's bezet. Er worden er ${W[1].geholpen} per minuut geholpen.`,
    `Er komen er nog meer: ${B[2].komen} per minuut. De kassa's kunnen niet sneller. Het blijft bij ${W[2].geholpen} per minuut, de rest staat in de rij: verzadiging.`,
    `Alleen extra kassa's helpen nu. Met ${B[3].open} kassa's worden er ${W[3].geholpen} klanten per minuut geholpen. Zo werkt ook meer enzym.`
  ];
}
const poppetje = (x, y, o = 1) => `<g data-klant opacity="${f1(o)}" transform="translate(${f1(x)} ${f1(y)})"><circle cy="-13" r="7" fill="${KLANT}" stroke="${INKT}" stroke-width="1.5"/><path d="M-9 13v-9q0 -8 9 -8t9 8v9z" fill="${KLANT}" stroke="${INKT}" stroke-width="1.5"/></g>`;
const KX = i => 40 + i * 70;
export function beeld(t, inst) {
  const S = toestand(t, inst), m = maak(inst), max = Math.max(...m.beelden.map(b => b.open));
  let s = '<svg viewBox="0 0 360 268" xmlns="http://www.w3.org/2000/svg" font-family="inherit">';
  for (let i = 0; i < max; i++) {
    const oud = i < S.was, nieuw = i < S.open, o = oud && nieuw ? 1 : nieuw ? S.u : 0, x = KX(i), dicht = o < .5;
    s += `<g data-kassa="${dicht ? 'dicht' : 'open'}"><rect x="${x - 24}" y="32" width="48" height="26" rx="4" fill="${dicht ? '#e5e8ee' : KASSA}" stroke="${INKT}" stroke-width="1.6"${dicht ? ' stroke-dasharray="4 4"' : ''}/><text x="${x}" y="24" font-size="14" text-anchor="middle" fill="${dicht ? ZACHT : INKT}">${dicht ? 'dicht' : 'kassa'}</text></g>`;
  }
  // wie wordt geholpen, staat aan een kassa; de rest staat in de rij
  const totaal = Math.round(S.bezet + S.wacht);
  for (let k = 0; k < totaal; k++) {
    const erAl = k < S.rijVan, aanKassa = k < S.bezet, doel = aanKassa ? [KX(k), 82] : [40 + (k - S.bezet) * 34, 146];
    const wasKassa = k < Math.min(S.rijVan, S.was), van = !erAl ? [doel[0] + 90, 176] : wasKassa ? [KX(k), 82] : [40 + (k - S.was) * 34, 146];
    s += poppetje(van[0] + (doel[0] - van[0]) * S.u, van[1] + (doel[1] - van[1]) * S.u, erAl ? 1 : S.u);
  }
  if (S.wacht > 0) s += `<text x="352" y="150" font-size="14" text-anchor="end" fill="${INKT}">rij</text>`;
  s += `<text x="14" y="200" font-size="15" fill="${INKT}">komen: <tspan font-weight="700" data-komen="">${S.komen}</tspan> per minuut</text><text x="14" y="224" font-size="15" fill="${INKT}">geholpen per minuut</text>`;
  s += `<rect x="14" y="234" width="280" height="22" fill="#fff" stroke="${INKT}"/><rect x="14" y="234" width="${f1(S.staaf * 28)}" height="22" fill="${VAK}"/><text x="304" y="251" font-size="17" font-weight="700" fill="${VAK}" data-geholpen="">${Math.round(S.staaf)}</text>`;
  return { svg: s + '</svg>', tekst: teksten(inst)[S.fase] };
}
export function kassaAnimatie(naam, inst) {
  if (typeof window === 'undefined' || !window.UitlegHulp) return;
  window.UitlegHulp.animaties[naam] = { duur: 24000, fasen: FASEN, naam: "Een rij kassa's met klanten. Onderaan een balk met het aantal klanten dat per minuut wordt geholpen.", teken: t => beeld(t, inst) };
}
