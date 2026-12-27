/* Bouwstenen voor de korte animaties bij de hulpknoppen in de technieklabs (issue #2276, ronde 7). Geen DOM.

   maak({ duur, naam, hoogte, teksten, teken }) geeft een animatie met één zin per stilstaand beeld. `teken` krijgt
     p      0 bij het eerste beeld, 1 bij het tweede, enzovoort
     k(i)   0 → 1: de overgang naar beeld i. De zin wisselt eerst, daarna beweegt het beeld; op p = i is de beweging klaar.
   Zo is elk stilstaand beeld bij "minder beweging" af. Registreren: registreer({ 'mijn-naam': maak(…) }).
   Getest in bronnen/tests/uitleghulp-techniek.test.mjs. */
export const INKT = '#16233b', VAK = '#475569', ZACHT = '#dbe3ec', TWEE = '#f4b03c', DONKER = '#8a5a00', OLIE = '#fcd34d', WATER = '#8cc8e6';
export const klem = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const glad = u => u * u * (3 - 2 * u);
export const f1 = x => (+x).toFixed(1);
export const komma = (x, d = 1) => (Math.round(x * 10 ** d) / 10 ** d).toLocaleString('nl-NL', { maximumFractionDigits: d, useGrouping: false });
export const tekst = (x, y, t, { a = 'middle', s = 15, b = 0, k = INKT } = {}) => `<text x="${f1(x)}" y="${f1(y)}" text-anchor="${a}" font-size="${s}"${b ? ' font-weight="700"' : ''} fill="${k}">${t}</text>`;
export const lijn = (x1, y1, x2, y2, k = INKT, d = 2.5, extra = '') => `<path d="M${f1(x1)} ${f1(y1)}L${f1(x2)} ${f1(y2)}" stroke="${k}" stroke-width="${d}" stroke-linecap="round" fill="none"${extra}/>`;
export const vlak = (x, y, b, h, k, r = 0, rand = INKT, d = 2) => `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(Math.max(0, b))}" height="${f1(Math.max(0, h))}" rx="${r}" fill="${k}" stroke="${rand}" stroke-width="${d}"/>`;
export const rond = (x, y, r, k, rand = INKT, d = 2) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="${k}" stroke="${rand}" stroke-width="${d}"/>`;
/** Pijl van (x, y) over (dx, dy). Te korte pijlen worden niet getekend. */
export function pijl(x, y, dx, dy, k = INKT, d = 4) {
  const l = Math.hypot(dx, dy); if (l < 8) return '';
  const u = dx / l, v = dy / l, q = 9;
  return `<path d="M${f1(x)} ${f1(y)}L${f1(x + dx - u * 3)} ${f1(y + dy - v * 3)}M${f1(x + dx - u * q - v * q * .75)} ${f1(y + dy - v * q + u * q * .75)}L${f1(x + dx)} ${f1(y + dy)}L${f1(x + dx - u * q + v * q * .75)} ${f1(y + dy - v * q - u * q * .75)}" fill="none" stroke="${k}" stroke-width="${d}" stroke-linecap="round" stroke-linejoin="round"/>`;
}
/** Maatlijn met streepjes aan de uiteinden en een getal erboven of eronder. */
export const maat = (x1, x2, y, t, onder = false, k = INKT) => lijn(x1, y, x2, y, k, 2) + lijn(x1, y - 5, x1, y + 5, k, 2) + lijn(x2, y - 5, x2, y + 5, k, 2) + tekst((x1 + x2) / 2, onder ? y + 19 : y - 8, t, { b: 1, k });
/** Hoofd en romp van opzij of van voren; (x, y) is de onderkant van de voeten. */
export const mens = (x, y, armen = '') => lijn(x - 5, y, x, y - 34, INKT, 7) + lijn(x + 5, y, x, y - 34, INKT, 7) + `<rect x="${f1(x - 11)}" y="${f1(y - 76)}" width="22" height="46" rx="10" fill="${VAK}" stroke="${INKT}" stroke-width="2"/>` + armen + rond(x, y - 90, 13, '#e0ac85');

/** Hetzelfde poppetje, geschaald. Hoogte is 103 × schaal. */
export const popje = (x, y, schaal = .5) => `<g transform="translate(${f1(x)} ${f1(y)}) scale(${schaal.toFixed(3)})">${mens(0, 0)}</g>`;
/** Thermometer met voet op (x, y): u = vulling van 0 tot 1, t = tekst ernaast. */
export const thermometer = (x, y, u, t, h = 100) => vlak(x - 7, y - h - 8, 14, h + 8, '#fff', 7) + vlak(x - 3, y - 2 - (h - 4) * klem(u), 6, (h - 4) * klem(u) + 4, TWEE, 2, TWEE, 0) + rond(x, y + 6, 12, TWEE) + (t ? tekst(x + 18, y - h * klem(u, .12, .92) + 4, t, { a: 'start', b: 1 }) : '');

export function maak({ duur = 14000, naam, hoogte = 190, teksten, teken }) {
  const FASEN = teksten.length;
  const beeld = t => {
    const p = klem(t) * (FASEN - 1), fase = Math.min(FASEN - 1, Math.floor(p + .5 + 1e-9)), k = i => glad(klem((p - i + .5) * 2));
    return { svg: `<svg viewBox="0 0 360 ${hoogte}" xmlns="http://www.w3.org/2000/svg" font-family="inherit">${teken(p, k)}</svg>`, tekst: teksten[fase] };
  };
  return { FASEN, duur, naam, teksten: () => teksten, beeld };
}
/** Zet animaties klaar voor data-uh-anim. Doet niets buiten de browser (of het controlescript). */
export function registreer(lijst) {
  if (typeof window === 'undefined' || !window.UitlegHulp) return;
  for (const [naam, a] of Object.entries(lijst)) window.UitlegHulp.animaties[naam] = { duur: a.duur, fasen: a.FASEN, naam: a.naam, teken: a.beeld };
}
