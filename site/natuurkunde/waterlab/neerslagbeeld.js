/* Zo ontstaat neerslag: het onderste vak bij de zes foto's. Zuivere functies van de tijd.
   Schematisch: de stapjes zijn versneld, druppels, kristallen en waterdamp zijn sterk vergroot. Waterdamp is in het echt onzichtbaar. */
import {VAK} from './faseovergangbeeld.js';
export const DUUR = 10;
const {x: X0, y: Y0, w: B, h: H} = VAK, G = Y0 + H - 24, MX = X0 + B / 2, PI2 = 2 * Math.PI;
const klem = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), stuk = (u, a, b) => klem((u - a) / (b - a)), meng = (a, b, t) => a + (b - a) * t, r1 = n => n.toFixed(1);
const WATER = '#5b9fd6', RAND = '#2f6f9f', IJS = '#e6f5fd', IJSRAND = '#5f94b3';
const bol = (x, y, r, k = WATER, s = RAND, d = 1.2) => r <= 0 ? '' : `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r)}" fill="${k}" stroke="${s}" stroke-width="${d}"/>`;
const damp = (x, y, o = 1) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="2.6" fill="#fff" stroke="#e0675f" stroke-width="1.6" opacity="${r1(o)}"/>`;
const wolk = (x, y, b, h, k = '#dfe7ee') => `<g fill="${k}" stroke="#aebfcc" stroke-width="1.5"><ellipse cx="${x}" cy="${y}" rx="${b / 2}" ry="${h / 2}"/></g><g fill="${k}"><ellipse cx="${x - b * .22}" cy="${y - h * .3}" rx="${b * .2}" ry="${h * .34}"/><ellipse cx="${x + b * .16}" cy="${y - h * .32}" rx="${b * .24}" ry="${h * .36}"/></g>`;
const grond = k => `<rect x="${X0 + 1}" y="${G}" width="${B - 2}" height="${Y0 + H - G - 1}" fill="${k}"/>`;
/* waterdamp die naar een plek beweegt: s loopt van 0 naar 1 */
const naar = (i, s, x, y) => { const a = i * 2.4, R = 60 + i * 17 % 40, z = 1 - s * s; return s >= 1 ? '' : damp(x + Math.cos(a) * R * z + Math.sin(s * 9 + i) * 3, y - Math.abs(Math.sin(a)) * R * z - 6 * z, Math.min(1, s * 5)); };

/* Hoe ver is het? Dit gebruikt ook de test. */
export const hagelbeweging = u => { const v = stuk(u, .08, .74), k = v * 3; return {y: u < .74 ? Y0 + 116 - 62 * Math.sin(k * Math.PI) ** 2 : Y0 + 116 + (G - 10 - Y0 - 116) * stuk(u, .74, .9) ** 2, lagen: Math.min(3, Math.floor(k + .5)), r: 4 + 4 * Math.min(3, Math.floor(k + .5))}; };
export const dauwdruppel = (i, u) => 7 * Math.cbrt(stuk(u, .12 + i * .03, .85));

const SCENES = {
  regen(u) {
    let s = grond('#c9dcae') + wolk(MX, Y0 + 66, 330, 74);
    for (let i = 0; i < 14; i++) {
      const x = MX - 130 + i * 20, y = Y0 + 62 + Math.sin(i * 2.3) * 17, r = meng(0, 5.5, Math.cbrt(stuk(u, .1, .5))), val = stuk(u, .5 + (i * 5 % 14) * .012, .72 + (i * 5 % 14) * .012);
      for (let k = 0; k < 2; k++) s += naar(i * 2 + k, stuk(u, .02 + k * .16, .2 + k * .2 + i * .006), x, y);
      s += val >= 1 ? `<path d="M${x - 7} ${G - 5}l3 4M${x + 7} ${G - 5}l-3 4" stroke="${RAND}" stroke-width="1.6" opacity="${r1(1 - stuk(u, .78, 1))}"/>` : bol(x, meng(y, G - 5, val * val), r);
    }
    return [s, u < .3 ? 'Waterdamp condenseert tot druppeltjes.' : u < .5 ? 'De druppels groeien.' : 'De druppels zijn zwaar genoeg en vallen.'];
  },
  dauw(u) {
    let s = grond('#8fb277');
    for (let i = 0; i < 9; i++) {
      const x = X0 + 60 + i * 49, top = G - 74 - (i * 31 % 26), bocht = (i % 2 ? 1 : -1) * 20, tx = x + bocht;
      s += `<path d="M${x - 5} ${G + 2}Q${x - 2} ${top + 32} ${tx} ${top}Q${x + 7} ${top + 36} ${x + 6} ${G + 2}Z" fill="#79a35c" stroke="#4d7539" stroke-width="1.3"/>`;
      for (let k = 0; k < 4; k++) s += naar(i * 3 + k, stuk(u, .02 + k * .17 + i * .008, .26 + k * .18 + i * .008), tx, top);
      s += bol(tx, top + 2, dauwdruppel(i, u), '#a9d5f2') + bol(x + bocht * .4, top + 36, dauwdruppel(i, u) * .7, '#a9d5f2');
    }
    return [s, u < .3 ? 'Het gras is koud. In de lucht zit waterdamp.' : u < .85 ? 'De waterdamp condenseert op het gras.' : 'Druppels op het gras: dauw.'];
  },
  sneeuw(u) {
    const g = stuk(u, .08, .62), val = stuk(u, .64, .97), R = 44 * g, x = MX + Math.sin(val * 7) * 34, y = meng(Y0 + 84, G - 40, val);
    let s = grond('#eef6fa') + wolk(MX, Y0 + 74, 420, 78);
    for (let i = 0; i < 22; i++) s += naar(i, stuk(u, .02 + i * .022, .18 + i * .022), MX + Math.cos(i * Math.PI / 3) * R, Y0 + 84 + Math.sin(i * Math.PI / 3) * R);
    s += `<g transform="translate(${r1(x)} ${r1(y)}) rotate(${r1(val * 80)})" stroke="${IJSRAND}" stroke-width="3" stroke-linecap="round" fill="none">`;
    for (let k = 0; k < 6; k++) { s += `<g transform="rotate(${k * 60})"><path d="M0 0H${r1(R)}"/>`; for (const f of [.4, .65, .85]) { const l = Math.max(0, R - 44 * f) * .75; if (l > 1) s += `<path d="M${r1(44 * f)} 0l${r1(l * .5)} ${r1(l * .87)}M${r1(44 * f)} 0l${r1(l * .5)} ${r1(-l * .87)}" stroke-width="2"/>`; } s += '</g>'; }
    return [s + (R > 4 ? `<path d="M${[0, 1, 2, 3, 4, 5].map(k => r1(7 * Math.cos(k * Math.PI / 3)) + ' ' + r1(7 * Math.sin(k * Math.PI / 3))).join('L')}Z" fill="${IJS}"/>` : '') + '</g>', u < .62 ? 'Waterdamp rijpt: er groeit een zeshoekig ijskristal.' : 'Het kristal dwarrelt naar beneden.'];
  },
  hagel(u) {
    const h = hagelbeweging(u), x = MX + (u < .74 ? Math.sin(u * 20) * 26 : 0);
    let s = grond('#c9dcae') + wolk(MX, Y0 + 84, 300, 96, '#c3ced8');
    if (u < .74) for (const px of [MX - 104, MX + 104]) s += `<path d="M${px} ${Y0 + 122}V${Y0 + 66}m-7 9l7 -9l7 9" fill="none" stroke="#46627a" stroke-width="3"/>`;
    for (let i = 0; i < 10; i++) if (u < .74) s += bol(MX - 84 + i * 19, Y0 + 82 + Math.sin(i * 3.1) * 24, 2.4);
    s += bol(x, h.y, h.r, IJS, IJSRAND, 1.8); for (let k = h.lagen - 1; k >= 0; k--) s += bol(x, h.y, 4 + 4 * k, k % 2 ? '#bcdcee' : '#fff', IJSRAND, 1.2);
    return [s, u < .3 ? 'De wind in de bui duwt een druppel omhoog: die bevriest.' : u < .74 ? 'Op en neer: er vriest steeds een laagje ijs bij.' : 'De steen is te zwaar en valt: hagel.'];
  },
  rijp(u) {
    const y = Y0 + 128; let s = `<path d="M${X0 + 24} ${y + 14}Q${MX} ${y - 6} ${X0 + B - 24} ${y}" fill="none" stroke="#7a5b40" stroke-width="13" stroke-linecap="round"/>`;
    for (let i = 0; i < 27; i++) {
      const x = X0 + 44 + i * 16.3, by = y + 7 - 8 * Math.sin((x - X0) / B * Math.PI) - 5, L = (20 + i * 13 % 14) * stuk(u, .12 + (i % 5) * .04, .92), a = -Math.PI / 2 + Math.sin(i * 1.9) * .45, tx = x + Math.cos(a) * L, ty = by + Math.sin(a) * L;
      for (let k = 0; k < 2; k++) s += naar(i + k * 5, stuk(u, .02 + k * .4 + (i % 7) * .03, .24 + k * .4 + (i % 7) * .03), tx, ty);
      if (L > 1) s += `<path d="M${r1(x)} ${r1(by)}L${r1(tx)} ${r1(ty)}M${r1(meng(x, tx, .55))} ${r1(meng(by, ty, .55))}l${r1(L * .2)} ${r1(-L * .22)}M${r1(meng(x, tx, .55))} ${r1(meng(by, ty, .55))}l${r1(-L * .2)} ${r1(-L * .22)}" stroke="${IJSRAND}" stroke-width="2.4" stroke-linecap="round"/>`;
    }
    return [s, u < .2 ? 'De tak is kouder dan 0 °C. In de lucht zit waterdamp.' : u < .92 ? 'De waterdamp wordt direct ijs. Er is geen druppel tussen.' : 'De tak zit vol ijskristallen: rijp.'];
  },
  ijzel(u) {
    const laag = 13 * stuk(u, .2, .95); let s = grond('#9aa5ad') + `<rect x="${X0 + 20}" y="${r1(G - laag)}" width="${B - 40}" height="${r1(laag)}" rx="4" fill="#d5ecf8" stroke="${IJSRAND}" stroke-width="1.6"/>`;
    for (let i = 0; i < 26; i++) {
      const start = i * .034, v = stuk(u, start, start + .16), na = stuk(u, start + .16, start + .26), x = X0 + 40 + (i * 187 % (B - 80)), y = meng(Y0 + 44, G - laag - 3, v);
      if (v <= 0 || na >= 1) continue;
      s += na ? `<ellipse cx="${r1(x)}" cy="${r1(G - laag)}" rx="${r1(5 + 13 * na)}" ry="${r1(5 - 3.4 * na)}" fill="${na > .5 ? '#d5ecf8' : WATER}" stroke="${na > .5 ? IJSRAND : RAND}" stroke-width="1.2"/>` : bol(x, y, 5);
    }
    return [s, u < .2 ? 'Er valt regen. De druppels zijn nog vloeibaar.' : u < .95 ? 'De druppels stollen zodra ze de koude grond raken.' : 'Een glad laagje ijs op de grond: ijzel.'];
  }
};
export const SOORTEN = Object.keys(SCENES);
export function neerslagVak(naam, t, stil = false) {
  const [s, tekst] = SCENES[naam](stil ? .6 : t % DUUR / DUUR);
  return `<defs><clipPath id="neerslagvak"><rect x="${X0}" y="${Y0}" width="${B}" height="${H}" rx="12"/></clipPath></defs><g clip-path="url(#neerslagvak)"><rect x="${X0}" y="${Y0}" width="${B}" height="${H}" fill="#f1f7fb"/>${s}<rect x="${X0}" y="${Y0}" width="${B}" height="27" fill="#fff" opacity=".9"/></g>
    <rect x="${X0}" y="${Y0}" width="${B}" height="${H}" rx="12" fill="none" stroke="#698a9d" stroke-width="1.8"/><text x="${X0 + 12}" y="${Y0 + 20}" font-size="15" font-weight="700" fill="#244960">${tekst}</text>`;
}
