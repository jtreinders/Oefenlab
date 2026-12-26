/* Hoeveel stukken? — één verklarende animatie voor de hulpknoppen in Uitleg (issue #2266).

   Een ring en een rechte streng DNA naast elkaar. Ze krijgen dezelfde knippen, één voor één, op dezelfde plekken.
   Onder elk staat een teller met het aantal stukken. De eerste knip maakt de ring alleen open; daarna loopt de ring één achter.

   Gebruik, in de uitleghulp.js van het lab (na `gedeeld/uitleghulp.js`, dat labschil.js al laadt):
     import { stukkenAnimatie } from './stukken.js';
     stukkenAnimatie('stukken-tellen');
   en in de hulptekst: <div data-uh-anim="stukken-tellen"></div>
   Een variant is een instelling, geen kopie:
     stukkenAnimatie('stukken-plasmide', { ring: { naam: 'plasmide', lid: 'het' }, recht: { naam: 'chromosoom', lid: 'het' }, model: { plekken: [.3, .7, .5, .15] } });
   `ring` en `recht` zijn de namen onder de twee tekeningen. `model.plekken` zijn de knippen, in de volgorde waarin ze vallen,
   als deel van de lengte (tussen 0 en 1). Het aantal fasen volgt uit het aantal knippen.

   Geen DOM: `aantal`, `stukken`, `toestand`, `teksten` en `beeld` draaien ook in Node.
   Getest met: node --test bronnen/tests/stukken-tellen.test.mjs */
const INKT = '#16233b', ZACHT = '#4f5a6e', DNA = '#2b5fa8', KERN = '#dbe7f7', KNIP = '#b3261e';   // DNA-blauw en het rood van een knip, zoals in het labbeeld
const klem = x => Math.max(0, Math.min(1, x)), EPS = 1e-9, zacht = u => u * u * (3 - 2 * u), TAU = Math.PI * 2;

/** De knippen, in de volgorde waarin ze vallen. Elke plek is een deel van de lengte: 0 is het begin, 1 het eind.
    Op de ring is dat een deel van een rondje, vanaf de bovenkant met de klok mee. Zes knippen: meer dan in de oefenvragen. */
export const STANDAARD = { plekken: [.56, .25, .88, .4, .1, .72] };
/** Zo ver moeten twee knippen (en een knip en een uiteinde) minstens uit elkaar liggen, anders is een stuk niet meer te tekenen. */
export const MINAFSTAND = .08;

function model(inst) {
  const m = { ...STANDAARD, ...(inst && inst.model) }, p = m.plekken, n = Array.isArray(p) ? p.length : 0;
  if (n < 2 || n > 8) throw new Error('stukken.js: 2 tot 8 knippen (de zinnen gaan uit van een eerste en een laatste knip)');
  const s = [...p].sort((a, b) => a - b);
  if (!s.every(x => x >= MINAFSTAND - EPS && x <= 1 - MINAFSTAND + EPS)) throw new Error('stukken.js: een knip ligt te dicht bij een uiteinde van de rechte streng');
  for (let i = 0; i < n; i++) if ((i + 1 < n ? s[i + 1] : s[0] + 1) - s[i] < MINAFSTAND - EPS) throw new Error('stukken.js: twee knippen liggen te dicht bij elkaar');
  return m;
}

/** De rekenregel. Een rechte streng heeft twee uiteinden: elke knip geeft er een stuk bij. Een ring heeft geen uiteinden:
    de eerste knip maakt hem alleen open, daarna geeft elke knip er een stuk bij. */
export const aantal = (knippen, ring) => ring ? Math.max(1, knippen) : knippen + 1;

/** Dezelfde stukken, één voor één uitgeteld. Geeft van elk stuk waar het begint en eindigt (als deel van de lengte).
    Bij een ring loopt het laatste stuk over de bovenkant door (tot > 1). `heel` = de ring is nog dicht.
    De test vergelijkt het aantal met de rekenregel en met het rekenmodel van het lab. */
export function stukken(plekken, ring) {
  const s = [...plekken].sort((a, b) => a - b);
  if (ring) return s.length ? s.map((p, i) => ({ van: p, tot: i + 1 < s.length ? s[i + 1] : s[0] + 1 })) : [{ van: 0, tot: 1, heel: true }];
  const q = [0, ...s, 1];
  return q.slice(1).map((p, i) => ({ van: q[i], tot: p }));
}

/** Het aantal fasen: het begin, en daarna één per knip. */
export const fasen = inst => model(inst).plekken.length + 1;
/* Eén knip duurt een vast deel van de tijd. Daarbinnen: eerst stilstaan, dan komt de schaar aan (AANLOOP tot KNIP),
   op KNIP valt de knip en gaat de teller verder, daarna schuiven de eindjes uit elkaar (OPEN lang). */
const AANLOOP = .2, KNIPMOMENT = .55, OPEN = .25;
/** De grenzen tussen de fasen: het moment waarop knip 1, 2, … valt. De tijden 0, 1/n, 2/n, … , 1 vallen elk in een eigen fase
    en geven een af beeld (de knip is gevallen, de eindjes staan stil, er is geen schaar): de beelden bij "minder beweging". */
export const grenzen = inst => { const n = model(inst).plekken.length; return Array.from({ length: n }, (_, i) => (i + KNIPMOMENT) / n); };

/** Wat er op tijdstip t (0 tot 1) te zien is: hoeveel knippen er gevallen zijn, de stukken van de ring en van de rechte streng,
    hoe ver de laatste knip open is (0 tot 1) en hoe ver de schaar voor de volgende knip is (0 = niet in beeld, 1 = bij het DNA). */
export function toestand(t, inst) {
  const m = model(inst), n = m.plekken.length, T = klem(t), G = grenzen(inst);
  let knippen = 0; for (const g of G) if (T >= g - EPS) knippen++;
  const gedaan = m.plekken.slice(0, knippen);
  return {
    fase: knippen, knippen, laatste: knippen ? m.plekken[knippen - 1] : null, volgende: knippen < n ? m.plekken[knippen] : null,
    ring: stukken(gedaan, true), recht: stukken(gedaan, false),
    open: knippen ? zacht(klem((T - G[knippen - 1]) * n / OPEN)) : 0,
    schaar: knippen < n ? klem((T * n - knippen - AANLOOP) / (KNIPMOMENT - AANLOOP)) : 0
  };
}

const NAMEN = { ring: { naam: 'ring', lid: 'de' }, recht: { naam: 'rechte streng', lid: 'de' } };
const namen = inst => ({ ring: { ...NAMEN.ring, ...(inst && inst.ring) }, recht: { ...NAMEN.recht, ...(inst && inst.recht) } });
const hoofd = z => z[0].toUpperCase() + z.slice(1), st = n => n === 1 ? 'stuk' : 'stukken';

/** De vaste zinnen, één per fase. Elk getal komt uit de rekenregel. */
export function teksten(inst) {
  const I = namen(inst), n = model(inst).plekken.length, R = `${I.ring.lid} ${I.ring.naam}`, S = `${I.recht.lid} ${I.recht.naam}`;
  return Array.from({ length: n + 1 }, (_, k) => {
    const r = aantal(k, true), s = aantal(k, false);
    if (k === 0) return `Er is nog niet geknipt. ${hoofd(R)} is ${r} stuk en ${S} is ${s} stuk. Ze krijgen straks dezelfde knippen, op dezelfde plekken.`;
    if (k === 1) return `Knip ${k}. ${hoofd(S)} valt in ${s} stukken. ${hoofd(R)} gaat alleen open: nog steeds ${r} stuk.`;
    if (k === n) return `Na ${k} knippen: ${R} heeft ${r} stukken, ${S} ${s}. ${hoofd(R)} heeft evenveel stukken als knippen, ${S} één meer.`;
    return `Knip ${k}. Bij allebei komt er één stuk bij: ${R} heeft nu ${r} ${st(r)}, ${S} ${s}. ${hoofd(R)} blijft één achter.`;
  });
}

/* Maten van de tekening (viewBox 360 × 280). Links de ring, rechts de rechte streng, op dezelfde hoogte. */
const X0 = 14, CX = 96, CY = 128, R = 54, LX0 = 200, LX1 = 348, DIK = 12, KIER = 4, TY = 248, AY = 270;
const f1 = x => x.toFixed(1);
/** De plek op de ring bij een deel van het rondje (0 = bovenaan, met de klok mee), op afstand r van het midden. */
export const opRing = (deel, r = R) => [CX + r * Math.sin(deel * TAU), CY - r * Math.cos(deel * TAU)];
/** De plek op de rechte streng bij een deel van de lengte. */
export const opLijn = deel => LX0 + deel * (LX1 - LX0);
export const MATEN = { CX, CY, R, LX0, LX1, KIER };

/* Een stuk DNA: een donkere rand, het blauw en een lichte lijn in het midden (twee strengen naast elkaar). */
const streng = (d, attr) => `<g ${attr}><path d="${d}" fill="none" stroke="${INKT}" stroke-width="${DIK + 2.4}"/><path d="${d}" fill="none" stroke="${DNA}" stroke-width="${DIK}"/><path d="${d}" fill="none" stroke="${KERN}" stroke-width="2"/></g>`;
/* Een boog in twee helften, zodat ook een bijna hele ring goed getekend wordt. */
const boog = (a, b) => { const m = (a + b) / 2, p = x => opRing(x).map(f1).join(' '); return `M${p(a)}A${R} ${R} 0 0 1 ${p(m)}A${R} ${R} 0 0 1 ${p(b)}`; };
/* De schaar, met de punt naar het DNA. In eigen maten: het DNA ligt op (0, 0), de schaar komt van boven (y < 0).
   s = hoe ver hij is (0 tot 1): hij komt dichterbij en de bladen gaan dicht. Hij blijft binnen 40 van het DNA. */
function schaar(x, y, hoek, s) {
  const weg = (1 - s) * 10, wijd = 1.5 + (1 - s) * 8, py = -13 - weg, ty = 8 - weg, hy = -24 - weg;
  return `<g data-schaar transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(hoek)})" fill="none" stroke="${INKT}" stroke-width="2.6" stroke-linecap="round" opacity="${(.35 + .65 * s).toFixed(2)}">`
    + `<path d="M${f1(-wijd)} ${f1(ty)}L${f1(wijd * .8)} ${f1(hy + 5)}M${f1(wijd)} ${f1(ty)}L${f1(-wijd * .8)} ${f1(hy + 5)}"/>`
    + `<circle cx="${f1(-wijd * .8 - 3)}" cy="${f1(hy)}" r="5" fill="#fff"/><circle cx="${f1(wijd * .8 + 3)}" cy="${f1(hy)}" r="5" fill="#fff"/>`
    + `<circle cx="0" cy="${f1(py + 4)}" r="1.6" fill="${INKT}" stroke="none"/></g>`;
}
/* Het pijltje dat de laatste knip aanwijst: een rood driehoekje met de punt naar het DNA. */
const wijzer = (x, y, hoek) => `<path data-laatste transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(hoek)})" d="M0 -11L6 -22L-6 -22Z" fill="${KNIP}" stroke="${INKT}" stroke-width="1"/>`;

/** Tekent het beeld op tijdstip t. Geeft { svg, tekst } terug, zoals gedeeld/uitleghulp.js vraagt. */
export function beeld(t, inst) {
  const I = namen(inst), S = toestand(t, inst);
  /* de kier bij een knip, als deel van de lengte: de laatste knip gaat nog open, de eerdere staan al open */
  const kier = (plek, lengte) => KIER / lengte * (plek === S.laatste ? S.open : 1);
  let s = `<svg viewBox="0 0 360 280" xmlns="http://www.w3.org/2000/svg" font-family="inherit">`;
  s += `<text x="${X0}" y="26" font-weight="700" fill="${INKT}"><tspan font-size="17">Knippen: </tspan><tspan data-knippen font-size="19">${S.knippen}</tspan></text>`;
  /* de ring */
  for (const b of S.ring) {
    const a = b.heel ? 0 : b.van + kier(b.van, TAU * R), z = b.heel ? 1 : b.tot - kier(b.tot > 1 ? b.tot - 1 : b.tot, TAU * R);
    s += streng(boog(a, z) + (b.heel ? 'Z' : ''), `data-stuk="ring" data-van="${b.van}" data-tot="${b.tot}"`);
  }
  /* de rechte streng */
  for (const b of S.recht) {
    const a = opLijn(b.van) + (b.van > 0 ? kier(b.van, 1) : 0), z = opLijn(b.tot) - (b.tot < 1 ? kier(b.tot, 1) : 0);
    s += streng(`M${f1(a)} ${CY}L${f1(z)} ${CY}`, `data-stuk="recht" data-van="${b.van}" data-tot="${b.tot}"`);
  }
  /* de volgende knip: een stippellijn dwars door het DNA en de schaar die eraan komt, bij allebei op dezelfde plek */
  if (S.schaar > 0) {
    const p = S.volgende, [a, b] = [opRing(p, R - 11), opRing(p, R + 11)], x = opLijn(p), [rx, ry] = opRing(p);
    s += `<path data-plek="${p}" d="M${f1(a[0])} ${f1(a[1])}L${f1(b[0])} ${f1(b[1])}M${f1(x)} ${CY - 11}L${f1(x)} ${CY + 11}" stroke="${KNIP}" stroke-width="2.4" stroke-dasharray="4 3"/>`;
    s += schaar(rx, ry, p * 360, S.schaar) + schaar(x, CY, 0, S.schaar);
  }
  /* de laatste knip aangewezen */
  if (S.knippen) { const [rx, ry] = opRing(S.laatste); s += wijzer(rx, ry, S.laatste * 360) + wijzer(opLijn(S.laatste), CY, 0); }
  /* de namen en de tellers: het aantal is het aantal getekende stukken */
  for (const [x, naam, n, soort] of [[CX, I.ring.naam, S.ring.length, 'ring'], [(LX0 + LX1) / 2, I.recht.naam, S.recht.length, 'recht']]) {
    s += `<text x="${x}" y="${TY}" font-size="15" text-anchor="middle" fill="${ZACHT}">${naam}</text>`;
    s += `<text x="${x}" y="${AY}" text-anchor="middle" fill="${INKT}"><tspan data-teller="${soort}" font-size="19" font-weight="700">${n}</tspan><tspan font-size="15"> ${st(n)}</tspan></text>`;
  }
  return { svg: s + '</svg>', tekst: teksten(inst)[S.fase] };
}

/** Registreert de animatie onder een naam, met de namen en eventueel andere knippen als instelling. Doet niets buiten de browser
    (of het controlescript), want dan bestaat UitlegHulp niet. */
export function stukkenAnimatie(naam, inst) {
  if (typeof window === 'undefined' || !window.UitlegHulp) return;
  const I = namen(inst), n = model(inst).plekken.length;
  window.UitlegHulp.animaties[naam] = {
    duur: 4200 * n, fasen: n + 1,
    naam: `Een ${I.ring.naam} en een ${I.recht.naam} van DNA krijgen dezelfde ${n} knippen, één voor één. Onder elk staat een teller met het aantal stukken.`,
    teken: t => beeld(t, inst)
  };
}
