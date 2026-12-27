/* Animaties bij de hulpknoppen van Besturen met een PLC (#2276, ronde 10). */
import { INKT, VAK, ZACHT, TWEE, DONKER, f1, klem, tekst, lijn, vlak, rond, pijl, maak, registreer } from '../mechanismenlab/animatiebasis.js';
import { bruggen } from './bruggen.js';
import { geleidt, par, c } from './kern.js';

export const EN_OF = [{ vorm: 'EN', dicht: [1, 0] }, { vorm: 'EN', dicht: [1, 1] }, { vorm: 'OF', dicht: [0, 0] }, { vorm: 'OF', dicht: [0, 1] }];
export const enOf = bruggen({ beelden: EN_OF, naam: 'Iemand loopt over ophaalbruggen. Na elkaar moeten ze allebei dicht zijn. Naast elkaar is één dichte brug genoeg.',
  teksten: [
    'Een contact is een ophaalbrug. Deze twee liggen na elkaar. A is dicht, maar B staat open. Je kunt niet verder.',
    'Nu zijn A én B dicht. Je komt aan de overkant.',
    'Hier liggen twee bruggen naast elkaar. Ze staan allebei open. Je kunt niet verder.',
    'Brug B gaat dicht. Je neemt gewoon die. Eén dichte brug is genoeg: A óf B.'
  ] });

/* Een foto per 20 ms. Signalen in ms: [begin, eind]. */
export const FOTO = { elke: 20, tot: 120, kort: [47, 55], lang: [72, 102] };
export const gezien = ([van, tot]) => { const l = []; for (let t = 0; t <= FOTO.tot; t += FOTO.elke) if (t >= van && t <= tot) l.push(t); return l; };
export const fotos = maak({
  duur: 22000, hoogte: 200, naam: 'Een tijdlijn met elke 20 ms een foto van de ingang. Een kort signaal valt tussen twee foto’s, een lang signaal staat er wel op.',
  teksten: [
    'De PLC maakt elke 20 ms een foto van zijn ingangen. Tussen twee foto’s kijkt hij niet.',
    'Dit signaal duurt 8 ms en valt tussen twee foto’s. Het staat op geen enkele foto. De PLC heeft het gemist.',
    'Dit signaal duurt 30 ms. Daar valt altijd een foto in. De PLC heeft het gezien.',
    'Wil je zeker weten dat de PLC het ziet? Dan moet het signaal langer duren dan één scan.'
  ],
  teken(p, k) {
    const x = t => 22 + t * 2.62, nu = 40 + 20 * k(1) + 60 * k(2), y = 142; let s = '';
    const golf = [FOTO.kort, FOTO.lang].map(([a, b]) => [Math.min(a, nu), Math.min(b, nu)]);
    let d = `M${x(0)} ${y - 6}`; for (const [a, b] of golf) if (b > a) d += `H${f1(x(a))}V${y - 48}H${f1(x(b))}` + (b < nu ? `V${y - 6}` : ''); 
    s += `<path d="${d}H${f1(x(nu))}" fill="none" stroke="${DONKER}" stroke-width="4" stroke-linejoin="round"/>` + lijn(x(0), y, x(FOTO.tot) + 6, y, INKT, 2.5);
    const op = [...gezien(FOTO.kort), ...gezien(FOTO.lang)];
    for (let t = 0; t <= FOTO.tot; t += FOTO.elke) {
      const af = t <= nu + 1e-6, zag = op.includes(t);
      s += lijn(x(t), y - 56, x(t), y + 6, af ? VAK : ZACHT, 2, ' stroke-dasharray="4 4"') + tekst(x(t), y + 24, t, { s: 14 });
      s += vlak(x(t) - 13, 44, 26, 20, af ? VAK : '#fff', 4, af ? INKT : VAK) + rond(x(t), 54, 6, af ? zag ? TWEE : '#fff' : '#fff', af ? INKT : VAK, 1.5);
    }
    s += tekst(22, 26, 'foto’s', { a: 'start', b: 1 }) + tekst(340, 188, 'tijd (ms)', { a: 'end' });
    if (k(1) > .98 && p < 1.5) s += tekst(x(51), 84, 'gemist', { b: 1 });
    if (k(2) > .98) s += tekst(x(51), 84, 'gemist', { b: 1 }) + tekst(x(88), 84, 'gezien', { b: 1 });
    return s;
  }
});

/* Zelfhouding: twee wegen naar dezelfde uitgang. De stroom volgt uit het programma zelf. */
export const houd = p => { const start = p >= .75 && p < 2.75 ? 1 : 0, houdt = p >= 1.75 ? 1 : 0, mem = { 'I0.0': start, 'Q0.0': houdt }; return { start, houdt, aan: geleidt(par(c('I0.0'), c('Q0.0')), mem) }; };
export const zelfhouding = maak({
  duur: 24000, hoogte: 214, naam: 'Twee contacten naast elkaar: start en Q0.0. Na het indrukken van start sluit contact Q0.0. Laat je start los, dan loopt de stroom via Q0.0.',
  teksten: [
    'Er zijn twee wegen naar de uitgang. Beide contacten zijn open. De motor staat stil.',
    'Je drukt op start. De stroom loopt via de bovenste weg. Uitgang Q0.0 gaat aan en de motor draait.',
    'Omdat Q0.0 aan is, gaat ook het contact Q0.0 dicht. Nu kan de stroom over twee wegen.',
    'Je laat start los. De stroom loopt nu alleen nog via de onderste weg. De motor blijft draaien.'
  ],
  teken(p) {
    const { start, houdt, aan } = houd(p), kl = u => u ? TWEE : '#8b9bb0', d = u => u ? 7 : 3.5; let s = lijn(24, 24, 24, 196, INKT, 5);
    const tak = (y, dicht, naam) => { const a = lijn(24, y, 92, y, kl(dicht), d(dicht)) + lijn(144, y, 200, y, kl(dicht), d(dicht)); return a + lijn(92, y, dicht ? 144 : 138, dicht ? y : y - 26, INKT, 5) + rond(92, y, 5, INKT) + rond(144, y, 5, INKT) + tekst(118, y + 26, naam, { b: 1 }); };
    s += tak(72, start, 'start') + tak(152, houdt, 'contact Q0.0');
    if (start) s += pijl(118, 24, 0, 34, DONKER, 5);
    s += lijn(200, 72, 200, 152, kl(aan), d(aan)) + lijn(200, 112, 250, 112, kl(aan), d(aan)) + rond(282, 112, 32, aan ? TWEE : ZACHT, INKT, 3) + tekst(282, 108, 'motor', { b: 1 }) + tekst(282, 126, 'Q0.0', { b: 1 });
    if (aan) { const h = p * 9; s += `<path d="M${f1(282 + 42 * Math.cos(h))} ${f1(112 + 42 * Math.sin(h))}A42 42 0 0 1 ${f1(282 + 42 * Math.cos(h + 1.6))} ${f1(112 + 42 * Math.sin(h + 1.6))}" fill="none" stroke="${DONKER}" stroke-width="5" stroke-linecap="round"/>`; }
    return s + tekst(282, 186, aan ? 'draait' : 'staat stil', { b: 1, k: DONKER }) + vlak(212, 14, 16, 8, TWEE, 0, INKT, 1) + tekst(234, 24, 'hier loopt stroom', { a: 'start' });
  }
});
registreer({ 'plc-bruggen': enOf, 'plc-fotos': fotos, 'plc-zelfhouding': zelfhouding });
