/* Animaties bij de hulpknoppen van Logische schakelingen, niveau 1 en 2 (#2276, ronde 10). */
import { INKT, VAK, ZACHT, TWEE, DONKER, f1, klem, tekst, lijn, vlak, rond, pijl, maak, popje, registreer } from '../mechanismenlab/animatiebasis.js';
import { bruggen } from '../plclab/bruggen.js';
import { poort } from './kern.js';

/* De meetlat bij de achtbaan = de referentiespanning. */
export const LAT = { streep: 1.4, klein: 1.3, groot: 1.5, ref: 2 };
export const meetlat = maak({
  duur: 20000, hoogte: 234, naam: 'Twee kinderen staan naast een meetlat met een streep op 1,40 m. Alleen wie boven de streep komt, mag naar binnen.',
  teksten: [
    'Bij een achtbaan hangt een meetlat met een streep. Je moet langer zijn dan 1,40 m.',
    'Dit kind is 1,30 m. Dat is onder de streep: nee.',
    'Dit kind is 1,50 m. Dat is boven de streep: ja. Hoeveel het scheelt, maakt niet uit.',
    'De comparator vergelijkt spanningen. De referentiespanning is de streep. Het antwoord is ook alleen ja of nee: hoog of laag.'
  ],
  teken(p, k) {
    const y0 = 206, per = 118, ys = y0 - LAT.streep * per; let s = lijn(10, y0, 350, y0, INKT, 3) + vlak(28, y0 - 1.65 * per, 22, 1.65 * per, '#fff');
    for (let i = 1; i <= 16; i++) s += lijn(28, y0 - i * per / 10, i % 5 ? 36 : 42, y0 - i * per / 10, INKT, 1.5);
    const kind = (x, m, u, t) => u <= .01 ? '' : `<g opacity="${f1(klem(u * 2))}">${popje(x + 40 * (1 - u), y0 - 2, m * per / 105)}</g>` + (u > .95 ? tekst(x, 22, t, { b: 1, k: DONKER }) : '');
    s += kind(120, LAT.klein, k(1), '1,30 m: nee') + kind(232, LAT.groot, k(2), '1,50 m: ja');
    s += lijn(28, ys, 300, ys, DONKER, 4, ' stroke-dasharray="9 6"') + tekst(306, ys + 5, k(3) > .5 ? '' : '1,40 m', { a: 'start', b: 1, k: DONKER });
    if (k(3) > .5) s += tekst(304, ys + 1, 'refe-', { a: 'start', b: 1, k: DONKER }) + tekst(304, ys + 18, 'rentie', { a: 'start', b: 1, k: DONKER }) + tekst(120, 224, 'laag (0)', { b: 1 }) + tekst(232, 224, 'hoog (1)', { b: 1 });
    return s;
  }
});

export const OF = [{ vorm: 'OF', dicht: [0, 0] }, { vorm: 'OF', dicht: [1, 0] }, { vorm: 'OF', dicht: [1, 1] }];
export const ofbrug = bruggen({ duur: 16000, beelden: OF, naam: 'Twee ophaalbruggen naast elkaar. Met één dichte brug kom je aan de overkant, met twee ook.',
  teksten: [
    'Twee bruggen naast elkaar staan allebei open. Je komt niet aan de overkant.',
    'Brug A gaat dicht. Eén is genoeg: je komt aan de overkant.',
    'Nu is brug B ook dicht. Je komt nog steeds aan de overkant. Allebei mag dus ook.'
  ] });

/* Deurbel en lichtschakelaar. */
export const belstand = p => { const druk = p >= .75 && p < 1.75; return { druk, bel: druk, lamp: p >= .75 }; };
export const bel = maak({
  duur: 20000, hoogte: 206, naam: 'Een deurbel gaat alleen zolang je drukt. Een lamp met een lichtschakelaar blijft aan als je loslaat.',
  teksten: [
    'Links een deurbel, rechts een lamp met een lichtschakelaar.',
    'Je drukt op allebei. De bel gaat en de lamp brandt.',
    'Je laat allebei los. De bel is meteen stil. De lamp blijft branden: de schakelaar onthoudt het.',
    'Een geheugencel werkt als die lichtschakelaar. Set is aanzetten, reset is uitzetten.'
  ],
  teken(p, k) {
    const { druk, bel, lamp } = belstand(p); let s = lijn(180, 14, 180, 192, ZACHT, 3);
    const zw = bel ? 7 * Math.sin(p * 60) : 0;
    s += `<g transform="rotate(${f1(zw)} 90 26)"><path d="M58 88Q62 34 90 34T122 88Z" fill="${bel ? TWEE : ZACHT}" stroke="${INKT}" stroke-width="3"/>${rond(90, 92, 6, INKT)}</g>`;
    if (bel) s += `<path d="M46 50q-10 14 0 30M134 50q10 14 0 30" fill="none" stroke="${DONKER}" stroke-width="4" stroke-linecap="round"/>`;
    s += rond(270, 58, 28, lamp ? TWEE : '#fff', INKT, 3) + vlak(259, 85, 22, 14, VAK, 3);
    if (lamp) for (let i = 0; i < 7; i++) { const h = Math.PI * (1 + i / 6); s += lijn(270 + 36 * Math.cos(h), 58 + 36 * Math.sin(h), 270 + 47 * Math.cos(h), 58 + 47 * Math.sin(h), DONKER, 4); }
    s += vlak(66, 128, 48, 40, '#fff', 6) + rond(90, 148, druk ? 9 : 12, VAK) + vlak(246, 128, 48, 40, '#fff', 6) + vlak(258, lamp ? 134 : 148, 24, 14, VAK, 3);
    if (druk) s += pijl(34, 148, 28, 0, DONKER, 5) + pijl(214, 148, 28, 0, DONKER, 5);
    return s + tekst(90, 192, bel ? 'aan' : 'uit', { b: 1 }) + tekst(270, 192, k(3) > .5 ? 'onthoudt: aan' : lamp ? 'aan' : 'uit', { b: 1 });
  }
});

/* Betalen met munten van 8, 4, 2 en 1. Welke munt past, wordt uitgerekend. */
export const BEDRAG = 13, MUNTEN = [8, 4, 2, 1];
export const betaal = n => { let rest = n; return MUNTEN.map(m => { const past = m <= rest; if (past) rest -= m; return { m, past, rest }; }); };
export const munten = maak({
  duur: 22000, hoogte: 210, naam: 'Met munten van 8, 4, 2 en 1 betaal je precies 13. De munten 8, 4 en 1 zijn nodig, de 2 niet.',
  teksten: [
    'Je hebt één munt van 8, één van 4, één van 2 en één van 1. Je moet precies 13 betalen.',
    'Begin met de grootste. De 8 past. Nog 13 − 8 = 5.',
    'De 4 past ook. Nog 5 − 4 = 1. De 2 past niet: die is te veel.',
    'De 1 past. Klaar: 8 + 4 + 1 = 13. Zo branden ook de leds van 8, 4 en 1. De led van 2 blijft uit.'
  ],
  teken(p, k) {
    const L = betaal(BEDRAG), beurt = [1, 2, 2, 3], x = i => 52 + i * 84, vorig = [BEDRAG, ...L.map(l => l.rest)]; let s = vlak(8, 116, 344, 62, ZACHT, 8) + tekst(16, 198, 'betaald', { a: 'start', b: 1 });
    L.forEach(({ m, past }, i) => { const u = past ? k(beurt[i]) : 0; s += rond(x(i), 62 + 85 * u, 25, past ? TWEE : k(2) > .5 ? '#fff' : TWEE, INKT, 3) + tekst(x(i), 68 + 85 * u, m, { b: 1, s: 18 }) + (!past && k(2) > .98 ? tekst(x(i), 108, 'past niet', { b: 1 }) : ''); });
    const rest = vorig[p < .98 ? 0 : p < 1.98 ? 1 : p < 2.98 ? 3 : 4];
    return s + tekst(8, 22, 'te betalen: 13', { a: 'start', b: 1 }) + tekst(352, 22, `nog: ${rest}`, { a: 'end', b: 1, k: DONKER });
  }
});

/* Eén lamp, twee schakelaars: XOR. */
export const TRAP = [[0, 0], [1, 0], [1, 1], [0, 1]];
export const traplamp = maak({
  duur: 22000, hoogte: 224, naam: 'Een lamp boven een trap met een schakelaar beneden en een boven. De lamp brandt als de schakelaars verschillen.',
  teksten: [
    'Boven de trap hangt één lamp. Er is een schakelaar beneden (A) en een schakelaar boven (B). Ze staan gelijk: de lamp is uit.',
    'Je zet beneden A om. De standen verschillen. De lamp gaat aan.',
    'Je bent boven en zet B om. De standen zijn weer gelijk. De lamp gaat uit.',
    'Een ander zet beneden A weer om. De standen verschillen en de lamp gaat aan. Dat is XOR.'
  ],
  teken(p) {
    const i = Math.min(3, Math.floor(p + .25)), [A, B] = TRAP[i], aan = poort('XOR', [A, B]); let d = 'M96 206'; for (let n = 0; n < 7; n++) d += 'v-16h22';
    let s = lijn(8, 206, 352, 206, INKT, 3) + `<path d="${d}H352V206Z" fill="${ZACHT}" stroke="${INKT}" stroke-width="2.5"/>`;
    s += lijn(180, 0, 180, 18, INKT, 3) + rond(180, 36, 18, aan ? TWEE : '#fff', INKT, 3); if (aan) for (let n = 0; n < 7; n++) { const h = Math.PI * n / 6; s += lijn(180 + 25 * Math.cos(h), 36 + 25 * Math.sin(h), 180 + 35 * Math.cos(h), 36 + 35 * Math.sin(h), DONKER, 4); }
    const sch = (x, y, v, n) => vlak(x, y, 30, 40, '#fff', 5) + vlak(x + 7, v ? y + 5 : y + 21, 16, 14, VAK, 3) + tekst(x + 15, y - 8, `${n} = ${v}`, { b: 1 });
    s += sch(34, 136, A, 'A') + sch(294, 40, B, 'B') + popje(p < 1.25 ? 82 : p < 2.5 ? 280 : 82, p < 1.25 || p >= 2.5 ? 205 : 93, .45);
    return s + tekst(206, 26, aan ? 'aan' : 'uit', { a: 'start', b: 1, k: DONKER });
  }
});

/* De Morgan met twee stoelen: "niet allebei" is "de een niet of de ander niet". */
export const STOEL = [[1, 1], [0, 1], [1, 0], [0, 0]];
export const stoelen = maak({
  duur: 24000, hoogte: 226, naam: 'Twee stoelen voor Sam en Noor. De zin "niet allebei" en de zin "Sam niet of Noor niet" kloppen steeds op dezelfde momenten.',
  teksten: [
    'Sam en Noor zijn er allebei. De zin "ze zijn er niet allebei" klopt nu niet. Er is ook niemand weg.',
    'Sam is weg. "Niet allebei" klopt. "Sam niet of Noor niet" klopt ook.',
    'Sam is terug en Noor is weg. Weer kloppen beide zinnen.',
    'Nu zijn ze allebei weg. Ook nu kloppen beide zinnen. Ze zeggen dus precies hetzelfde.'
  ],
  teken(p, k) {
    const u = STOEL[0].map((_, n) => STOEL.reduce((v, x, i) => i ? v + (x[n] - STOEL[i - 1][n]) * k(i) : x[n], 0)), i = Math.min(3, Math.floor(p + .25)), [S, N] = STOEL[i]; let s = '';
    [['Sam', 110], ['Noor', 250]].forEach(([naam, x], n) => { s += `<path d="M${x - 26} 62V138M${x - 26} 104H${x + 20}V138" fill="none" stroke="${INKT}" stroke-width="5" stroke-linecap="round"/>` + (u[n] > .02 ? `<g opacity="${f1(u[n])}">${popje(x, 104 + 34, .95)}</g>` : '') + tekst(x, 160, naam, { b: 1 }); });
    const l = poort('NAND', [S, N]), r = poort('OR', [1 - S, 1 - N]), regel = (y, t, v) => vlak(12, y - 17, 336, 24, v ? TWEE : '#fff', 4, INKT, 1.5) + tekst(20, y, t, { a: 'start', b: 1 }) + tekst(340, y, v ? 'klopt (1)' : 'klopt niet (0)', { a: 'end', b: 1 });
    return s + regel(190, 'niet (Sam én Noor)', l) + regel(217, 'Sam niet óf Noor niet', r);
  }
});
registreer({ 'log-meetlat': meetlat, 'log-of': ofbrug, 'log-bel': bel, 'log-munten': munten, 'log-traplamp': traplamp, 'log-stoelen': stoelen });
