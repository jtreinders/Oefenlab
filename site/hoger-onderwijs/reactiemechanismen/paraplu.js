/* De paraplu in de wind — bij SN2: inversie. Links een paraplu die omklapt, rechts het C-atoom met drie groepen dat hetzelfde doet.
   Beide volgen dezelfde stand `om`: 1 = de groepen wijzen van X af, 0 = plat, −1 = omgeklapt. Geen DOM.
   Getest met: node --test bronnen/tests/uitleghulp-ronde-8.test.mjs */
const INKT = '#16233b', VAK = '#6d28d9', NU = '#1d4fd8', WEG = '#b45309', ZACHT = '#4f5a6e';
const klem = x => Math.max(0, Math.min(1, x)), deel = (x, a, b) => klem((x - a) / (b - a)), glad = u => u * u * (3 - 2 * u), f1 = x => (+x).toFixed(1);
export const FASEN = 4;
/** C–Nu en C–X zijn delen van een binding (0 = geen, 1 = heel). De omslag, het vormen en het breken gaan gelijk op: één stap. */
export function toestand(t) { const p = klem(t) * 3, f = Math.min(3, Math.floor(p + .5)), a = glad(deel(p, .5, .94)), b = glad(deel(p, 1.5, 1.94)), c = glad(deel(p, 2.5, 2.94)), g = a / 2 + b / 2; return { fase: f, om: 1 - 2 * g, bindNu: g, bindX: 1 - g, weg: c }; }
export const teksten = () => [
  'Links een paraplu, rechts een C-atoom met X. De drie andere groepen wijzen van X af. Het nucleofiel (Nu) komt van de achterkant, tegenover X.',
  'De wind duwt de paraplu plat. Zo staan ook de drie groepen halverwege in één vlak. Het nucleofiel en X zitten allebei voor een deel vast.',
  'De paraplu klapt om. De groepen wijzen nu de andere kant op. Het nucleofiel zit vast en X is los.',
  'X⁻ vertrekt. Geen van de drie groepen is losgeweest. Alleen de vorm is omgeklapt: inversie.'
];
const CX = 238, CY = 118;
export function beeld(t) {
  const S = toestand(t), o = S.om;
  let s = '<svg viewBox="0 0 360 236" xmlns="http://www.w3.org/2000/svg" font-family="inherit">';
  /* paraplu op zijn kant: steel links, top van het doek rechts. De wind komt van links en blaast in de holle kant.
     De rand wijst eerst terug naar de steel (links) en na het omklappen de andere kant op, net als de drie groepen. */
  const top = 96, y0 = 50, y1 = 186, rand = top - o * 34;
  s += `<g data-paraplu data-om="${o.toFixed(2)}"><path d="M${top} 118H36q-11 0 -11 11q0 9 9 9" fill="none" stroke="${INKT}" stroke-width="4" stroke-linecap="round"/>`;
  s += `<path d="M${f1(rand)} ${y0}Q${f1(top + 12 * o)} 84 ${top} 118Q${f1(top + 12 * o)} 152 ${f1(rand)} ${y1}" fill="none" stroke="${VAK}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>${[84, 152].map(y => `<line x1="58" y1="118" x2="${f1(top - o * 2.5)}" y2="${y}" stroke="${ZACHT}" stroke-width="2"/>`).join('')}</g>`;
  s += [74, 96, 162].map(y => `<path d="M4 ${y}h22m-6 -5l6 5l-6 5" fill="none" stroke="${ZACHT}" stroke-width="2"/>`).join('') + `<text x="4" y="60" font-size="14" fill="${ZACHT}">wind</text>`;
  /* molecuul: Nu links, X rechts */
  const xNu = CX - 96 + 34 * S.bindNu, xX = CX + 62 + 22 * (1 - S.bindX) + 14 * S.weg;
  const band = (x, d, k) => d > .02 ? `<line data-binding="${k}" x1="${CX}" y1="${CY}" x2="${f1(x)}" y2="${CY}" stroke="${INKT}" stroke-width="4"${d < .98 ? ' stroke-dasharray="6 6"' : ''}/>` : '';
  s += band(xNu, S.bindNu, 'Nu') + band(xX, S.bindX, 'X');
  const gx = -o * 24;   // de groepen wijzen van X (rechts) af zolang om > 0
  [[-66, 'R¹'], [36, 'R²'], [72, 'R³']].forEach(([dy, n], i) => { const dx = gx * (i === 1 ? 1.5 : 1); s += `<line x1="${CX}" y1="${CY}" x2="${f1(CX + dx)}" y2="${CY + dy}" stroke="${INKT}" stroke-width="${i === 1 ? 6 : 3}"/><g data-groep="${n}" data-dx="${f1(dx)}"><circle cx="${f1(CX + dx)}" cy="${CY + dy}" r="15" fill="#fff" stroke="${VAK}" stroke-width="2.5"/><text x="${f1(CX + dx)}" y="${CY + dy + 5}" font-size="14" font-weight="700" text-anchor="middle" fill="${INKT}">${n}</text></g>`; });
  s += `<circle cx="${CX}" cy="${CY}" r="13" fill="${INKT}"/><text x="${CX}" y="${CY + 5}" font-size="14" font-weight="700" text-anchor="middle" fill="#fff">C</text>`;
  const bol = (x, n, k) => `<circle cx="${f1(x)}" cy="${CY}" r="18" fill="${k}"/><text x="${f1(x)}" y="${CY + 5}" font-size="14" font-weight="700" text-anchor="middle" fill="#fff">${n}</text>`;
  s += bol(xNu, S.bindNu < .02 ? 'Nu⁻' : 'Nu', NU) + bol(xX, S.bindX > .02 ? 'X' : 'X⁻', WEG);
  s += `<text x="${CX}" y="224" font-size="15" font-weight="700" text-anchor="middle" fill="${INKT}">${['vóór', 'halverwege (‡)', 'omgeklapt', 'na'][S.fase]}</text>`;
  return { svg: s + '</svg>', tekst: teksten()[S.fase] };
}
export function parapluAnimatie(naam) {
  if (typeof window === 'undefined' || !window.UitlegHulp) return;
  window.UitlegHulp.animaties[naam] = { duur: 23000, fasen: FASEN, naam: 'Links klapt een paraplu om in de wind, rechts klappen de drie groepen aan een C-atoom op dezelfde manier om.', teken: t => beeld(t) };
}
