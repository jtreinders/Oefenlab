/* Animaties bij de hulpknoppen van Draaien, frezen en CNC (issue #2276, ronde 11): een komkommer schillen, een rol die één keer rond rolt,
   en twee frezen die dezelfde regel anders lezen (G90 en G91). */
import { INKT, VAK, ZACHT, TWEE, DONKER, f1, klem, komma, tekst, lijn, vlak, rond, pijl, maat, maak, registreer } from '../mechanismenlab/animatiebasis.js';

export const KOMKOMMER = { d: 40, schil: 2, per: 3 };
export const naSchillen = ({ d, schil }) => d - 2 * schil;
export const schillen = maak({
  duur: 16000, hoogte: 192, naam: 'Een komkommer van opzij gezien, op het snijvlak. De schil gaat er rondom af en de dikte neemt aan twee kanten af.',
  teksten: [
    'Een komkommer is 40 mm dik. De schil is 2 mm dik.',
    'Je haalt 2 mm weg, helemaal rondom.',
    'Boven is er 2 mm af en onder ook. Er blijft 40 − 2 − 2 = 36 mm over.'
  ],
  teken(p, k) {
    const { d, schil, per } = KOMKOMMER, cx = 130, cy = 98, R = d / 2 * per, r = (d / 2 - schil) * per, u = k(1), a = 2 * Math.PI * u, m = (R + r) / 2;
    let s = '';
    if (u < .999) s += u < .001 ? `<circle cx="${cx}" cy="${cy}" r="${m}" fill="none" stroke="#17703f" stroke-width="${R - r}"/>`
      : `<path d="M${f1(cx + m * Math.sin(a))} ${f1(cy - m * Math.cos(a))}A${m} ${m} 0 ${u < .5 ? 1 : 0} 1 ${cx} ${cy - m}" fill="none" stroke="#17703f" stroke-width="${R - r}"/>`;
    s += rond(cx, cy, r, '#e4f3d6', '#17703f', 1.5);
    for (let i = 0; i < 6; i++) s += `<ellipse cx="${f1(cx + 24 * Math.cos(i * Math.PI / 3))}" cy="${f1(cy + 24 * Math.sin(i * Math.PI / 3))}" rx="6" ry="3" transform="rotate(${i * 60} ${f1(cx + 24 * Math.cos(i * Math.PI / 3))} ${f1(cy + 24 * Math.sin(i * Math.PI / 3))})" fill="#fff" stroke="${VAK}" stroke-width="1"/>`;
    if (u > .001 && u < .999) s += lijn(cx + (r - 2) * Math.sin(a), cy - (r - 2) * Math.cos(a), cx + (R + 22) * Math.sin(a), cy - (R + 22) * Math.cos(a), INKT, 5);
    const hoog = (x, h, t) => lijn(x, cy - h, x, cy + h, DONKER, 2) + lijn(x - 5, cy - h, x + 5, cy - h, DONKER, 2) + lijn(x - 5, cy + h, x + 5, cy + h, DONKER, 2) + tekst(x + 9, cy + 5, t, { a: 'start', b: 1, k: DONKER });
    if (u < .001) s += hoog(214, R, '40 mm');
    if (k(2) > 0) s += `<g opacity="${f1(k(2))}">` + hoog(214, r, '36 mm') + tekst(226, cy - R + 6, '2 mm eraf', { a: 'start' }) + tekst(226, cy + R + 2, '2 mm eraf', { a: 'start' }) + '</g>';
    return s;
  }
});

export const ROL = { d: 40, per: 2 };
export const omtrek = d => Math.PI * d;
export const rollen = maak({
  duur: 18000, hoogte: 190, naam: 'Een rol maakt precies één rondje over de tafel en legt zijn omtrek af.',
  teksten: [
    'Een rol van 40 mm dik ligt op tafel. De stip zit onderaan.',
    'Eén keer rond: de stip zit weer onderaan. De rol is π × 40 ≈ 126 mm verder.',
    'Op de draaibank blijft het werkstuk op zijn plaats. Bij elk rondje schuift er dan 126 mm metaal langs de beitel.'
  ],
  teken(p, k) {
    const { d, per } = ROL, r = d / 2 * per, L = omtrek(d) * per, x0 = 54, y = 132, weg = L * k(1), x = x0 + weg, extra = k(2), a = Math.PI + weg / r + extra * 2 * Math.PI;
    let s = (extra < .02 ? lijn(8, y, 352, y, INKT, 4) : '') + rond(x, y - r, r, ZACHT, INKT, 3) + rond(x, y - r, 3, INKT);
    for (let i = 0; i < 4; i++) { const b = a + i * Math.PI / 2; s += lijn(x, y - r, x + (r - 14) * Math.sin(b), y - r - (r - 14) * Math.cos(b), VAK, 1.5); }
    s += rond(x + (r - 7) * Math.sin(a), y - r - (r - 7) * Math.cos(a), 6, TWEE);
    if (extra < .02 && weg > 4) s += lijn(x0, y + 5, x, y + 5, TWEE, 6);
    if (k(1) > .98 && extra < .02) s += maat(x0, x0 + L, y + 26, '126 mm', true, DONKER);
    if (extra > 0) s += `<g opacity="${f1(extra)}">` + `<path d="M${x - r - 1} ${y - r}l-20 -11h-70v24h66z" fill="${VAK}" stroke="${INKT}" stroke-width="2"/>` + tekst(x - r - 60, y - r - 20, 'beitel', { b: 1 }) + '</g>';
    return s;
  }
});

export const REGEL = { begin: 10, x: 25 };
export const eind = (code, { begin, x } = REGEL) => code === 'G90' ? x : begin + x;
export const straat = maak({
  duur: 18000, hoogte: 206, naam: 'Twee frezen staan op X10 en krijgen dezelfde opdracht X25. Met G90 eindigt de ene op 25, met G91 de andere op 35.',
  teksten: [
    'Twee frezen staan op X10. Ze krijgen allebei de opdracht X25.',
    'Met G90 is X25 een huisnummer: ga naar nummer 25. De frees eindigt op X25.',
    'Met G91 is X25 een aantal stappen: ga 25 verder. De frees eindigt op X35.'
  ],
  teken(p, k) {
    const px = v => 34 + v * 7.4;
    const rij = (y, code, u) => {
      const e = eind(code), v = REGEL.begin + (e - REGEL.begin) * u;
      let s = lijn(px(0), y, px(40), y, INKT, 3) + tekst(px(0) - 4, y - 46, code, { b: 1, s: 17, a: 'start' });
      for (let i = 0; i <= 40; i += 5) s += lijn(px(i), y, px(i), y + (i % 10 ? 5 : 8), INKT, 2) + (i % 10 && !(u > .98 && i === e) ? '' : tekst(px(i), y + 24, i, { b: u > .98 && i === e ? 1 : 0 }));
      if (v - REGEL.begin > 1) s += lijn(px(REGEL.begin), y - 6, px(v), y - 6, TWEE, 6);
      return s + `<g data-frees="${f1(v)}"><path d="M${f1(px(v) - 8)} ${y - 40}h16v26l-8 12l-8 -12z" fill="${VAK}" stroke="${INKT}" stroke-width="2"/></g>`;
    };
    return rij(66, 'G90', k(1)) + rij(166, 'G91', k(2));
  }
});
registreer({ 'versp-schillen': schillen, 'versp-rollen': rollen, 'versp-straat': straat });
