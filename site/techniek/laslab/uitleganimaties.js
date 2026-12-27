/* Animaties bij de hulpknoppen van Lassen (#2276, ronde 10). */
import { INKT, VAK, ZACHT, TWEE, DONKER, f1, klem, tekst, lijn, vlak, rond, pijl, maak, registreer } from '../mechanismenlab/animatiebasis.js';

/* Elektronen in de TIG-boog: de kant waar ze op botsen, wordt het heetst. */
export const elektronen = maak({
  duur: 22000, hoogte: 226, naam: 'Een TIG-elektrode boven een werkstuk. Elektronen vliegen van min naar plus. De pluskant wordt het heetst.',
  teksten: [
    'De elektrode zit aan de −, het werkstuk aan de +. In de boog vliegen elektronen altijd van − naar +.',
    'De elektronen knallen op het werkstuk. Daar komt de meeste warmte vrij. Het metaal smelt en de punt blijft koeler.',
    'Draai de polen om. Nu vliegen de elektronen omhoog en botsen ze op de punt.',
    'De wolfraampunt wordt te heet en smelt. Daarom zit de toorts bij TIG aan de −.'
  ],
  teken(p, k) {
    const om = p >= 1.5, bad = klem(k(1) * 1.2) * (1 - k(2)), punt = klem(k(2) * .5 + k(3) * .5), cx = 128, top = 92, plaat = 160; let s = '';
    s += vlak(20, plaat, 216, 32, ZACHT) + (bad > .02 ? `<path d="M${f1(cx - 44 * bad)} ${plaat}Q${cx} ${f1(plaat + 42 * bad)} ${f1(cx + 44 * bad)} ${plaat}Z" fill="${TWEE}" stroke="${INKT}" stroke-width="2"/>` : '');
    s += `<path d="M${cx - 11} 14V68L${f1(cx - 1 - 10 * k(3))} ${top}H${f1(cx + 1 + 10 * k(3))}L${cx + 11} 68V14Z" fill="#b8c4d0" stroke="${INKT}" stroke-width="2.5" stroke-linejoin="round"/>`;
    if (punt > .02) s += `<g opacity="${f1(punt)}"><path d="M${cx - 9} 70L${f1(cx - 1 - 10 * k(3))} ${top}H${f1(cx + 1 + 10 * k(3))}L${cx + 9} 70Z" fill="${TWEE}" stroke="${INKT}" stroke-width="2"/></g>` + (k(3) > .3 ? rond(cx, top + 6 * k(3), 9 * k(3), TWEE, INKT, 2) : '');
    for (let i = 0; i < 9; i++) { const u = (p * 2.4 + i / 9) % 1, v = om ? 1 - u : u, x = cx + (i % 3 - 1) * (4 + 14 * v); s += rond(x, top + 8 + (plaat - top - 14) * v, 5, VAK, INKT, 1.5); }
    const pool = (y, t) => rond(56, y, 14, '#fff', INKT, 2.5) + lijn(49, y, 63, y, INKT, 3.5) + (t === '+' ? lijn(56, y - 7, 56, y + 7, INKT, 3.5) : '');
    s += pool(42, om ? '+' : '−') + pool(212 - 36, om ? '−' : '+');
    s += tekst(cx + 24, 40, 'elektrode', { a: 'start', b: 1 }) + tekst(20, 214, 'werkstuk', { a: 'start', b: 1 }) + rond(222, 118, 5, VAK, INKT, 1.5) + tekst(234, 123, 'elektron', { a: 'start' });
    if (p >= .5) s += tekst(om ? cx + 24 : 246, om ? 74 : 182, 'heetst', { a: 'start', b: 1, k: DONKER });
    return s;
  }
});

/* Duwend en trekkend: waar blijft het vloeibare metaal? diep = inbranding in het beeld. */
export const HOUDING = { recht: { hoek: 0, voor: 0, diep: 24 }, duwend: { hoek: 26, voor: 16, diep: 15 }, trekkend: { hoek: -26, voor: -18, diep: 36 } };
export const houding = maak({
  duur: 22000, hoogte: 216, naam: 'Een toorts last naar rechts. Duwend ligt er vloeibaar metaal onder de boog, trekkend raakt de boog kaal metaal.',
  teksten: [
    'De toorts gaat naar rechts. Links ligt de gestolde rups. Onder de boog zit het smeltbad.',
    'Duwend: de toorts wijst vooruit. De boog blaast het smeltbad naar voren. Er ligt nu vloeibaar metaal onder de boog. De plaat smelt minder diep.',
    'Trekkend: de toorts wijst terug naar de rups. De boog blaast het smeltbad naar achteren.',
    'Nu raakt de boog steeds het vaste metaal van de plaat. Daardoor wordt de las dieper.'
  ],
  teken(p, k) {
    const m = n => HOUDING.recht[n] + (HOUDING.duwend[n] - HOUDING.recht[n]) * k(1) + (HOUDING.trekkend[n] - HOUDING.duwend[n]) * k(2), h = m('hoek') * Math.PI / 180, d = m('diep'), v = m('voor'), x = 190, y = 142, hoog = 7 + 5 * k(2) - 2 * k(1) * (1 - k(2)); let s = '';
    s += vlak(10, y, 340, 48, ZACHT);
    s += `<path d="M12 ${y}Q12 ${f1(y - hoog)} 26 ${f1(y - hoog)}H${f1(x - 40)}Q${f1(x - 30)} ${f1(y - hoog)} ${f1(x - 26 + v)} ${y}V${f1(y + d * .8)}H12Z" fill="#8b9bb0" stroke="${INKT}" stroke-width="2"/>`;
    s += `<path d="M${f1(x - 38 + v)} ${f1(y - 5)}Q${f1(x + v)} ${f1(y - 9)} ${f1(x + 34 + v)} ${y}Q${f1(x + 12)} ${f1(y + d * 1.9)} ${f1(x - 38 + v)} ${f1(y + d * .8)}Z" fill="${TWEE}" stroke="${INKT}" stroke-width="2"/>`;
    const px = x - 34 * Math.sin(h), py = y - 6 - 34 * Math.cos(h), qx = x - 104 * Math.sin(h), qy = y - 6 - 104 * Math.cos(h);
    s += lijn(px, py, qx, qy, INKT, 27) + lijn(px, py, qx, qy, '#b8c4d0', 22) + lijn(px, py, x - 14 * Math.sin(h), y - 6 - 14 * Math.cos(h), INKT, 4);
    s += `<path d="M${f1(x - 14 * Math.sin(h))} ${f1(y - 6 - 14 * Math.cos(h))}L${f1(x - 9)} ${y - 5}H${f1(x + 9)}Z" fill="#fff" stroke="${VAK}" stroke-width="2"/>`;
    s += pijl(254, 34, 62, 0, INKT, 5) + tekst(285, 22, 'lasrichting', { b: 1 }) + tekst(22, 30, p < .5 ? 'recht' : p < 1.5 ? 'duwend' : 'trekkend', { a: 'start', b: 1, s: 18, k: VAK });
    return s + tekst(22, y + 68, `inbranding: ${p < .5 ? '' : p < 1.5 ? 'minder diep' : 'dieper'}`.replace(/: $/, ' = hoe diep de plaat smelt'), { a: 'start', b: 1, k: DONKER });
  }
});

/* Het strijkijzer: per seconde evenveel warmte, dus langzaam = veel per stukje. */
export const STRIJK = { vakjes: 10, snel: 1, langzaam: 4 };
export const strijkijzer = maak({
  duur: 22000, hoogte: 232, naam: 'Een strijkijzer gaat eerst snel en dan langzaam over stof. Langzaam krijgt elk stukje stof meer warmte.',
  teksten: [
    'Een strijkijzer geeft elke seconde evenveel warmte. Elke stip is een beetje warmte.',
    'Ga je er snel overheen, dan krijgt elk stukje stof maar weinig warmte.',
    'Ga je langzaam, dan staat het ijzer langer boven elk stukje. Dat krijgt dan veel meer warmte.',
    'Blijf je hangen, dan brandt er een gat in. Met een lastoorts gaat het net zo.'
  ],
  teken(p, k) {
    const z = 28, x0 = 44, weg = [k(1) * STRIJK.vakjes, k(2) * STRIJK.vakjes / STRIJK.langzaam * 1.2]; let s = '';
    const ijzer = (x, y) => `<path d="M${f1(x - 34)} ${y}H${f1(x + 26)}Q${f1(x + 14)} ${y - 22} ${f1(x - 10)} ${y - 22}H${f1(x - 34)}Z" fill="${VAK}" stroke="${INKT}" stroke-width="2.5"/><path d="M${f1(x - 26)} ${y - 22}V${y - 36}H${f1(x)}V${y - 22}" fill="none" stroke="${INKT}" stroke-width="5"/>`;
    [[76, STRIJK.snel, 'snel'], [178, STRIJK.langzaam, 'langzaam']].forEach(([y, n, naam], r) => {
      for (let i = 0; i < STRIJK.vakjes; i++) {
        const u = klem(weg[r] - i), aan = Math.floor(n * u + 1e-6), gat = r === 1 && i === 2 && k(3) > .4;
        s += vlak(x0 + i * z, y, z, 22, gat ? '#fff' : ZACHT, 0, INKT, 1.5);
        if (gat) s += `<path d="M${x0 + i * z + 5} ${y + 2}l6 4l5 -4l6 5l-2 7l3 5l-8 -2l-6 3l-2 -7z" fill="${INKT}"/>`;
        else for (let j = 0; j < aan; j++) s += rond(x0 + i * z + (n === 1 ? 14 : 8 + 12 * (j % 2)), y + (n === 1 ? 11 : 6 + 10 * Math.floor(j / 2)), 3.4, TWEE, INKT, 1.2);
      }
      s += ijzer(x0 + 8 + weg[r] * z, y - 1) + tekst(x0, y + 41, naam, { a: 'start', b: 1, k: DONKER });
    });
    return s;
  }
});
registreer({ 'las-elektronen': elektronen, 'las-houding': houding, 'las-strijkijzer': strijkijzer });
