/* Meer animaties bij de hulpknoppen van Hydrauliek (issue #2276, ronde 18), naast uitleganimaties.js. Alleen het rekenen en tekenen.
   Getest in bronnen/tests/uitleghulp-techniek-ronde-18.test.mjs. */
import { INKT, VAK, DONKER, OLIE, komma, tekst, lijn, vlak, rond, pijl, maat, maak, registreer } from '../mechanismenlab/animatiebasis.js';
import { GOED, FOUT, HEET, schijn, pad } from '../mechanismenlab/animatiedelen.js';

/** Oppervlakte in cm² bij een straal in cm. */
export const opp = r => 3.14 * r * r;
export const cirkel = maak({
  duur: 16000, hoogte: 206, naam: 'De onderkant van een ronde zuiger met een straal van 1 centimeter. De oppervlakte is pi keer een vierkantje van 1 bij 1.',
  teksten: ['Kijk tegen de onderkant van een zuiger van 20 mm breed. Hij is rond.', 'Van het midden tot de rand is 10 mm. Dat is de straal: 1 cm.', 'Teken een vierkantje met de straal als zijde. Dat is 1 × 1 = 1 cm².', 'In de cirkel past iets meer dan 3 van die vierkantjes: 3,14 keer. Dus 3,14 cm².'],
  teken(p, k) {
    const cx = 110, cy = 96, R = 66; let s = rond(cx, cy, R, OLIE, INKT, 4) + (p < .6 ? maat(cx - R, cx + R, 178, '20 mm', true) : '') + schijn(k(2), vlak(cx, cy - R, R, R, HEET, 0) + tekst(cx + R / 2, cy - R / 2 + 6, '1 cm²', { b: 1 })) + schijn(k(1), lijn(cx, cy, cx + R, cy, FOUT, 5) + rond(cx, cy, 4, INKT) + tekst(cx + 34, cy + 20, '1 cm', { b: 1, k: FOUT }));
    return s + schijn(k(3), [0, 1, 2].map(i => vlak(208 + i * 46, 52, 40, 40, HEET, 0) + tekst(228 + i * 46, 78, '1', { b: 1 })).join('') + vlak(208, 102, 40 * .14, 40, HEET, 0) + tekst(224, 128, '+ 0,14', { a: 'start', b: 1 }) + tekst(276, 176, '3,14 cm²', { b: 1, s: 18, k: GOED }));
  }
});

/** Stijging in cm per seconde bij q cm³/s onder een zuiger van a cm². */
export const stijging = (q, a) => q / a;
export const laag = maak({
  duur: 16000, hoogte: 206, naam: 'Elke seconde stroomt 200 kubieke centimeter olie onder een zuiger van 40 vierkante centimeter. De zuiger stijgt 5 centimeter per seconde.',
  teksten: ['Onder een zuiger van 40 cm² komt elke seconde 200 cm³ olie.', 'Na 1 seconde ligt er een laag van 200 : 40 = 5 cm bij. De zuiger gaat mee omhoog.', 'Na 2 seconden is het 10 cm.', 'Bij een smallere zuiger wordt dezelfde olie een hogere laag. Die gaat dus sneller.'],
  teken(p, k) {
    const t = Math.min(2, p), h = 5 * t * 9, sm = k(3), b = 100 - 50 * sm, x = 120 - b / 2, H = h * (1 + sm) * (sm > .5 ? .62 : 1), y = 172; let s = vlak(x, y - H, b, H, OLIE, 0, OLIE, 0) + [1, 2].map(i => lijn(x, y - i * 45 * (1 + sm) * (sm > .5 ? .62 : 1), x + b, y - i * 45 * (1 + sm) * (sm > .5 ? .62 : 1), DONKER, 2, ' stroke-dasharray="5 5"')).join('') + pad([[x, 24], [x, y], [x + b, y], [x + b, 24]], INKT, 4) + vlak(x + 2, y - H - 16, b - 4, 16, VAK, 0) + lijn(120, y - H - 16, 120, Math.max(8, y - H - 60), VAK, 9); if (p < 2.4) s += pijl(26, 160, x - 30, 0, DONKER, 7);
    return s + (sm < .5 ? tekst(200, 60, `${komma(t, 1)} s`, { a: 'start', b: 1, s: 18 }) + tekst(200, 90, `${komma(stijging(200, 40) * t, 1)} cm hoger`, { a: 'start', b: 1, k: GOED }) + tekst(200, 120, `${Math.round(200 * t)} cm³ olie`, { a: 'start', b: 1, k: DONKER }) : tekst(200, 80, 'smaller:', { a: 'start', b: 1 }) + tekst(200, 104, 'sneller omhoog', { a: 'start', b: 1, k: GOED })) + tekst(120, 194, sm < .5 ? '40 cm²' : '20 cm²', { b: 1 });
  }
});

registreer({ 'hydr-cirkel': cirkel, 'hydr-laag': laag });
