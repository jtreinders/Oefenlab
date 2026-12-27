// Animaties bij vergelijkingen in de hulpteksten van Van grondstof tot product (LABSTIJL §7a: woorden die een beeld oproepen).
// Elke tekening volgt de zin in de hulptekst en laat zien waar de vergelijking voor staat. t loopt van 0 tot 1.
import { INKT, toeval, huisje } from '../beweging.js';
import { klem, deel, f, doek, pijl, hand, zie, maak, mens, munt, kop } from '../beeldspraak-basis.js';

/* rozijnen uit het deeg halen: veel en weinig */
function rozijnen(t) {
  let s = '<path d="M450 20V340" stroke="#cbd5e1" stroke-width="4"/>';
  [[0, 9], [450, 2]].forEach(([X, n]) => { const g = deel(t, .1, .8), blok = 12; for (let i = 0; i < blok; i++) { const w = klem(g * blok - i), x0 = X + 50 + i % 3 * 46, y0 = 120 + Math.floor(i / 3) * 44, x1 = X + 270 + i % 4 * 38 + (i > 7 ? 18 : 0), y1 = 280 - Math.floor(i / 4) * 32, x = x0 + (x1 - x0) * w, y = y0 + (y1 - y0) * w - Math.sin(Math.PI * w) * 60; s += `<rect x="${f(x)}" y="${f(y)}" width="44" height="42" rx="9" fill="${w > .95 ? '#d9c7a0' : '#efd9a8'}" stroke="${INKT}" stroke-width="2.5"/>`; if (i < n) { const rx = x0 + 22 + (X + 60 + i * 24 - x0 - 22) * w, ry = y0 + 22 + (326 - y0 - 22) * w; s += `<ellipse cx="${f(rx)}" cy="${f(ry)}" rx="10" ry="7" fill="#5a2f5e" stroke="${INKT}" stroke-width="2"/>`; } } });
  s += kop(225, 44, 'rijk erts', 27) + kop(675, 44, 'arm erts', 27) + zie(t > .5, kop(345, 160, 'afval', 24) + kop(795, 160, 'afval', 24));
  return { svg: doek(s), tekst: t < .3 ? 'Het erts is het deeg, het metaal zijn de rozijnen.' : t < .82 ? 'Je moet al het deeg opgraven om de rozijnen te krijgen.' : 'Even grote afvalberg, maar rechts heb je maar twee rozijnen. Per rozijn is er dus veel meer afval.' };
}
/* hout van 20 euro wordt een stoel van 90 */
function stoel(t) {
  const m = deel(t, .28, .52), v = deel(t, .6, .9), stl = o => `<g opacity="${f(o)}"><path d="M390 120V300M390 210H490V300M390 130H410V210" fill="none" stroke="#a9713f" stroke-width="16" stroke-linejoin="round"/></g>`; let s = '<path d="M0 306H900" stroke="#b98f62" stroke-width="10"/>';
  s += [0, 1, 2, 3].map(i => `<rect x="${f(60 + i % 2 * 12 + deel(t, .1, .3) * 290)}" y="${270 - i * 24}" width="150" height="20" rx="4" fill="#c99a62" stroke="${INKT}" stroke-width="3" opacity="${f(1 - m)}"/>`).join('') + stl(m) + mens(300, 302, 1.2, '#4a7fb0'); if (t > .28 && t < .56) s += `<g transform="translate(336 214) rotate(${f(Math.sin(t * 160) * 30)})"><path d="M0 0L46 -30" stroke="#6b4a2d" stroke-width="9"/><rect x="38" y="-50" width="20" height="36" rx="4" fill="#6b7683" stroke="${INKT}" stroke-width="3" transform="rotate(-32 48 -32)"/></g>`;
  for (let i = 0; i < 9; i++) { const o = klem(v * 9 - i); if (o > 0) s += `<g opacity="${f(o)}">${munt(640 + i % 3 * 50, 280 - Math.floor(i / 3) * 48, 21, i < 2 ? '#c3cad3' : '#f2c230')}</g>`; }
  s += kop(120, 150, 'hout: € 20', 25) + zie(m > .8, kop(440, 90, 'stoel: € 90', 25)) + zie(v > .9, kop(690, 130, '€ 70 toegevoegd', 27)) + zie(v > .25, kop(690, 344, '1 munt = € 10', 21));
  return { svg: doek(s), tekst: t < .28 ? 'De timmerman koopt hout voor 20 euro.' : t < .58 ? 'Hij maakt er een stoel van.' : '90 − 20 = 70 euro. Dat zijn de gele munten: de toegevoegde waarde.' };
}
/* samen koken: ieder zijn stap */
function koken(t) {
  const u = klem(t / .92) * 3, i = Math.min(2, Math.floor(u)), w = u - i, X = [150, 450, 750], x = X[i] + (i < 2 ? deel(w, .7, 1) * 300 : 0); let s = '<path d="M20 240H880V262H20Z" fill="#c9a06c" stroke="#1d211c" stroke-width="4"/>';
  X.forEach((q, k) => { s += mens(q - 74, 238, 1.05, ['#4a7fb0', '#6fae55', '#d9772b'][k]); }); s += `<rect x="556" y="130" width="0" height="0"/><rect x="${X[1] - 34}" y="120" width="0" height="0"/>`;
  if (i === 0) s += `<rect x="${f(x - 40)}" y="226" width="90" height="12" fill="#b98f62" stroke="${INKT}" stroke-width="2"/>${[0, 1, 2, 3, 4].map(k => `<circle cx="${f(x - 26 + k * (13 + deel(w, 0, .6) * 3))}" cy="218" r="9" fill="${k % 2 ? '#d9772b' : '#4f9f3d'}" stroke="${INKT}" stroke-width="2"/>`).join('')}` + zie(w < .68, `<path d="M${f(x - 20 + (w * 60 % 50))} ${f(200 + Math.sin(t * 220) * 9)}l60 -26q6 14 -8 22Z" fill="#e2e8f0" stroke="${INKT}" stroke-width="3"/>`);
  else s += `<path d="M${f(x - 46)} 196H${f(x + 46)}V230Q${f(x + 44)} 238 ${f(x + 34)} 238H${f(x - 34)}Q${f(x - 44)} 238 ${f(x - 46)} 230Z" fill="#6b7683" stroke="${INKT}" stroke-width="4"/>` + zie(i === 1 && w < .7, [0, 1, 2].map(k => `<path d="M${f(x - 22 + k * 22)} ${f(184 - (t * 300 + k * 9) % 24)}q8 -9 0 -18" stroke="#8d99a8" stroke-width="5" fill="none"/>`).join('')) + zie(i === 2 && w > .4, `<ellipse cx="${f(x + 86)}" cy="230" rx="44" ry="10" fill="#fff" stroke="${INKT}" stroke-width="3"/><path d="M${f(x + 58)} 226q28 -34 56 0Z" fill="#d9772b" stroke="${INKT}" stroke-width="3"/>`);
  s += ['snijden', 'koken', 'opdienen'].map((n, k) => kop(X[k], 300, n, 26)).join('') + ['land A', 'land B', 'land C'].map((n, k) => kop(X[k], 338, n, 22)).join('') + kop(450, 50, 'ieder doet zijn eigen stap', 26);
  return { svg: doek(s), tekst: ['De een kan goed snijden…', '… de ander heeft een fornuis…', '… en een derde dient op. Zo gaat een product ook van land naar land.'][i] };
}
/* ruit vervangen of het huis slopen */
function ruit(t) {
  const a = deel(t, .08, .34), sl = deel(t, .4, .62), op = deel(t, .68, .94); let s = '<path d="M450 20V340" stroke="#cbd5e1" stroke-width="4"/><path d="M0 306H900" stroke="#6f8f4a" stroke-width="10"/>'; const huis = X => `<path d="M${X - 100} 302V160H${X + 100}V302Z" fill="#d9a583" stroke="${INKT}" stroke-width="4"/><path d="M${X - 118} 162L${X} 80L${X + 118} 162Z" fill="#a45a39" stroke="${INKT}" stroke-width="4"/>`, raam = (X, heel) => `<rect x="${X - 36}" y="190" width="72" height="64" fill="${heel ? '#bfe0f0' : '#4a5568'}" stroke="#fff" stroke-width="7"/>` + (heel ? '' : `<path d="M${X - 32} 194l26 20l-14 14ZM${X + 32} 250l-24 -14l16 -20Z" fill="#bfe0f0"/>`);
  s += huis(225) + raam(225, a > .95) + zie(a > 0 && a <= .95, `<rect x="${f(40 + a * 149)}" y="190" width="72" height="64" fill="#bfe0f0" stroke="#7d8b9a" stroke-width="4" opacity=".9"/>` + hand(40 + a * 149, 222));
  if (sl < .02) s += huis(675) + raam(675, false); else for (let r = 0; r < 6; r++) for (let k = 0; k < 6; k++) { const i = r * 6 + k, x0 = 577 + k * 33, y0 = 278 - r * 24, x1 = 560 + toeval(i, 1) * 220, y1 = 276 - toeval(i, 2) * 44, p = sl * (1 - deel(op * 1.25 - r * .05, 0, 1)); if (r > 1 && r < 4 && k > 1 && k < 4 && p < .1) continue; s += `<rect x="${f(x0 + (x1 - x0) * p)}" y="${f(y0 + (y1 - y0) * p)}" width="31" height="22" fill="#c98f6b" stroke="${INKT}" stroke-width="2" transform="rotate(${f((toeval(i, 3) - .5) * 90 * p)} ${f(x0 + 15)} ${f(y0 + 11)})"/>`; }
  if (op > .96) s += `<path d="M557 158L675 80L793 158Z" fill="#a45a39" stroke="${INKT}" stroke-width="4"/>` + raam(675, true);
  s += kop(225, 48, 'repareren', 27) + kop(675, 48, 'recyclen', 27) + zie(a > .95, kop(225, 344, 'klaar', 25)) + zie(t > .42, kop(675, 344, op > .96 ? 'ook klaar, veel meer werk' : 'nog bezig…', 23));
  return { svg: doek(s), tekst: t < .38 ? 'Links vervang je de ruit. Klaar.' : t < .66 ? 'Rechts sloop je het huis.' : 'Van de stenen bouw je een nieuw huis. Het kan, maar het kost veel meer. Daarom eerst repareren.' };
}
export const BEELDSPRAAK = maak('stof', {
  rozijnen: [rozijnen, 11000, 'Rozijnen uit deeg halen: veel en weinig rozijnen'],
  stoel: [stoel, 11000, 'Hout van 20 euro wordt een stoel van 90 euro'],
  koken: [koken, 11000, 'Drie mensen koken samen, ieder doet een stap'],
  ruit: [ruit, 12000, 'Een ruit vervangen of een huis slopen en opnieuw bouwen'],
});
