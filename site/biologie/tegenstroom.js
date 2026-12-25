/* Tegenstroom en meestroom — één verklarende animatie voor de hulpknoppen in Uitleg (issue #2266).

   Twee buizen met een wand ertussen die een stof doorlaat. Eerst stromen de vloeistoffen dezelfde kant op (meestroom),
   daarna tegen elkaar in (tegenstroom). In elke buis staat de concentratie op zes plekken.

   Gebruik, in de uitleghulp.js van een lab (na `gedeeld/uitleghulp.js`, dat labschil.js al laadt):
     import { stroomAnimatie } from '../tegenstroom.js';
     stroomAnimatie('stromen-kieuw', { buizen: [{ naam: 'water', lid: 'het' }, { naam: 'bloed', lid: 'het' }], stof: 'O₂', spiegel: true });
   en in de hulptekst: <div data-uh-anim="stromen-kieuw"></div>
   Een variant is een instelling, geen kopie: `buizen` (naam en lidwoord), `stof` en `spiegel` (true = buis 1 stroomt van rechts
   naar links, zoals het water in het beeld van de kieuw). De getallen komen altijd uit `wisselaar`.

   Geen DOM: `wisselaar`, `toestand` en `beeld` draaien ook in Node. Getest met: node --test bronnen/tests/tegenstroom.test.mjs */
const INKT = '#16233b', ZACHT = '#4f5a6e', VAK = '#15803d', OVER = '#c2410c';   // inkt, bijtekst, vakkleur biologie, overdracht (zoals in de labbeelden)
const klem = x => Math.max(0, Math.min(1, x)), deel = (t, a, b) => klem((t - a) / (b - a));

/** De getallen van de animatie: buis 1 komt binnen met 100, buis 2 met 10. k = 5 is dezelfde waarde als in nieren/model.js. */
export const STANDAARD = { in1: 100, in2: 10, k: 5, plekken: 6 };

/** Rekenmodel. Twee even grote stromen langs een wand. Per stukje wand gaat er stof over in verhouding tot het verschil (a − b).
    x loopt van 0 (links) tot 1 (rechts). Buis 1 komt altijd links binnen; buis 2 links (mee) of rechts (tegenstroom).
    Meestroom:   da/dx = −k·(a − b) en db/dx = +k·(a − b). Het verschil krimpt met e^(−2kx); de som blijft gelijk.
    Tegenstroom: da/dx = −k·(a − b) en db/dx = −k·(a − b). Het verschil is overal even groot: (in1 − in2) / (1 + k). */
export function wisselaar(mee, x, { in1, in2, k } = STANDAARD) {
  const d = in1 - in2;
  if (mee) { const e = Math.exp(-2 * k * x), m = (in1 + in2) / 2; return { a: m + d / 2 * e, b: m - d / 2 * e }; }
  const v = d / (1 + k), a = in1 - k * x * v;
  return { a, b: a - v };
}

/** De afgeronde getallen op de plekken in het beeld, van links naar rechts. */
export function getallen(mee, inst = STANDAARD) {
  return Array.from({ length: inst.plekken }, (_, i) => { const w = wisselaar(mee, i / (inst.plekken - 1), inst); return { a: Math.round(w.a), b: Math.round(w.b) }; });
}

export const FASEN = 6;
/* Tijdlijn (t van 0 tot 1). Bij "minder beweging" toont de leerling t = 0, 0.2, 0.4, 0.6, 0.8 en 1: dat is precies één beeld per fase. */
const GRENS = [.06, .34, .5, .62, .84];

/** Wat er op tijdstip t te zien is: de fase, de richting en welke getallen al in beeld staan. */
export function toestand(t, inst = STANDAARD) {
  const N = inst.plekken, fase = GRENS.filter(g => t >= g).length, mee = t < GRENS[2];
  const p = mee ? deel(t, GRENS[0], GRENS[1]) : deel(t, GRENS[3], GRENS[4]), n = Math.min(N, 1 + Math.floor(p * (N - 1) + 1e-9));
  const g = getallen(mee, inst);
  return { fase, mee, g, a: g.map((_, i) => i < n), b: g.map((_, i) => mee ? i < n : i >= N - n) };   // bij tegenstroom verschijnt buis 2 van rechts naar links
}

const hoofd = s => s[0].toUpperCase() + s.slice(1);
const rij = l => l.length > 1 ? l.slice(0, -1).join(', ') + ' en ' + l.at(-1) : l[0];

/** De zes beschrijvingen in woorden. Elk getal komt uit het model. */
export function teksten(inst) {
  const I = { ...STANDAARD, ...inst }, [b1, b2] = I.buizen.map(b => `${b.lid} ${b.naam}`), M = getallen(true, I), T = getallen(false, I);
  const gelijk = M.findIndex(p => p.a === p.b), v = T[0].a - T[0].b, eind = M.at(-1).b, top = T[0].b;
  return [
    `Meestroom. ${hoofd(b1)} en ${b2} stromen dezelfde kant op. ${hoofd(b1)} begint met ${M[0].a}, ${b2} met ${M[0].b}.`,
    `Door de wand gaat ${I.stof} van ${b1} naar ${b2}. De getallen kruipen naar elkaar toe: eerst ${rij(M.slice(0, gelijk).map(p => `${p.a} naast ${p.b}`))}.`,
    `Halverwege zijn ze gelijk: allebei ${M[gelijk].a}. Er is geen verschil meer, dus er gaat niets meer over. ${hoofd(b2)} vertrekt met ${eind}.`,
    `Tegenstroom. ${hoofd(b2)} stroomt nu de andere kant op. ${hoofd(b1)} komt ${I.spiegel ? 'rechts' : 'links'} binnen met ${T[0].a}, ${b2} ${I.spiegel ? 'links' : 'rechts'} met ${T.at(-1).b}.`,
    `Waar twee getallen naast elkaar staan, is het verschil steeds ${v}: ${rij(T.slice(1, -1).map(p => `${p.a} naast ${p.b}`))}.`,
    `Op elke plek blijft er een verschil van ${v}. Over de hele lengte gaat ${I.stof} over. ${hoofd(b2)} vertrekt met ${top}. Bij meestroom was dat ${eind}.`
  ];
}

/* Maten van de tekening (viewBox 360 × 238). De buizen zijn links en rechts open: daar stroomt de vloeistof in en uit. */
const X0 = 14, X1 = 346, B1 = 52, B2 = 112, H = 48, WAND = 106;

/** Tekent het beeld op tijdstip t. Geeft { svg, tekst } terug, zoals gedeeld/uitleghulp.js vraagt. */
export function beeld(t, inst) {
  const I = { ...STANDAARD, ...inst }, N = I.plekken, S = toestand(t, I), cel = (X1 - X0) / N;
  const sp = I.spiegel ? -1 : 1, vak = i => I.spiegel ? N - 1 - i : i, plekX = i => X0 + cel * (vak(i) + .5);   // gespiegeld: buis 1 stroomt van rechts naar links
  const naam = (b, y, r) => r > 0 ? `<text x="${X0}" y="${y}" font-size="15" fill="${INKT}">${b.naam} →</text>` : `<text x="${X1}" y="${y}" font-size="15" text-anchor="end" fill="${INKT}">← ${b.naam}</text>`;
  let s = `<svg viewBox="0 0 360 238" xmlns="http://www.w3.org/2000/svg" font-family="inherit">`;
  s += `<text x="${X0}" y="22" font-size="17" font-weight="700" fill="${INKT}">${S.mee ? 'Meestroom: dezelfde kant op' : 'Tegenstroom: tegen elkaar in'}</text>`;
  /* vulling per plek: hoe hoger het getal, hoe voller de kleur (het getal zelf staat er altijd bij) */
  [['a', B1], ['b', B2]].forEach(([k, y]) => S.g.forEach((p, i) => { if (S[k][i]) s += `<rect x="${(X0 + cel * vak(i)).toFixed(1)}" y="${y}" width="${(cel + .5).toFixed(1)}" height="${H}" fill="${VAK}" fill-opacity="${(p[k] / 100 * .45).toFixed(3)}"/>`; }));
  /* buiswanden: buiten dicht, ertussen een wand met openingen */
  s += `<line x1="${X0}" y1="${B1}" x2="${X1}" y2="${B1}" stroke="${INKT}" stroke-width="2.5"/><line x1="${X0}" y1="${B2 + H}" x2="${X1}" y2="${B2 + H}" stroke="${INKT}" stroke-width="2.5"/>`;
  s += `<rect x="${X0}" y="${B1 + H}" width="${X1 - X0}" height="${B2 - B1 - H}" fill="#fff"/><line x1="${X0}" y1="${WAND}" x2="${X1}" y2="${WAND}" stroke="${INKT}" stroke-width="5" stroke-dasharray="9 6"/>`;
  /* stroming: pijlpunten die met de vloeistof meeschuiven */
  [[B1 + 11, sp], [B2 + H - 11, S.mee ? sp : -sp]].forEach(([y, r]) => { for (let j = 0; j < 3; j++) { let f = (t * 5 + j / 3) % 1; if (r < 0) f = 1 - f; const x = X0 + 10 + (X1 - X0 - 20) * f; s += `<path d="M${(x - 5 * r).toFixed(1)} ${y - 5}l${6 * r} 5l${-6 * r} 5" fill="none" stroke="${ZACHT}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`; } });
  /* getallen */
  [['a', B1 + 37], ['b', B2 + 25]].forEach(([k, y]) => S.g.forEach((p, i) => { if (S[k][i]) s += `<text data-buis="${k}" data-plek="${i}" x="${plekX(i).toFixed(1)}" y="${y}" font-size="19" font-weight="700" text-anchor="middle" fill="${INKT}">${p[k]}</text>`; }));
  /* overdracht door de wand: een pijl waar een verschil is (dikker bij een groter verschil), een = waar het verschil weg is */
  S.g.forEach((p, i) => {
    if (!S.a[i] || !S.b[i]) return; const x = plekX(i).toFixed(1), d = p.a - p.b;
    if (d > 0) s += `<g data-over="${i}"><line x1="${x}" y1="92" x2="${x}" y2="115" stroke="${OVER}" stroke-width="${(1.6 + d / 15).toFixed(1)}"/><path d="M${x} 122l-6 -9h12z" fill="${OVER}"/></g>`;
    else s += `<g data-gelijk="${i}"><rect x="${x - 9}" y="97" width="18" height="18" rx="4" fill="#fff" stroke="${ZACHT}" stroke-width="1.5"/><text x="${x}" y="112" font-size="17" font-weight="700" text-anchor="middle" fill="${ZACHT}">=</text></g>`;
  });
  /* namen bij de buizen, aan de kant waar de vloeistof binnenkomt */
  s += naam(I.buizen[0], 44, sp) + naam(I.buizen[1], 179, S.mee ? sp : -sp);
  /* legenda */
  s += `<line x1="${X0 + 6}" y1="197" x2="${X0 + 6}" y2="207" stroke="${OVER}" stroke-width="3"/><path d="M${X0 + 6} 213l-5 -7h10z" fill="${OVER}"/><text x="${X0 + 18}" y="210" font-size="14" fill="${INKT}">${I.stof} gaat over</text>`;
  s += `<text x="${X1}" y="210" font-size="14" text-anchor="end" fill="${INKT}">= geen verschil</text>`;
  s += `<line x1="${X0}" y1="224" x2="${X0 + 24}" y2="224" stroke="${INKT}" stroke-width="4" stroke-dasharray="7 5"/><text x="${X0 + 32}" y="229" font-size="14" fill="${INKT}">wand die ${I.stof} doorlaat</text>`;
  return { svg: s + '</svg>', tekst: teksten(I)[S.fase] };
}

/** Registreert de animatie onder een naam, met de namen van de buizen en de stof als instelling. Doet niets buiten de browser
    (of het controlescript), want dan bestaat UitlegHulp niet. */
export function stroomAnimatie(naam, inst) {
  if (typeof window === 'undefined' || !window.UitlegHulp) return;
  window.UitlegHulp.animaties[naam] = {
    duur: 24000, fasen: FASEN,
    naam: 'Twee buizen met een wand ertussen. Eerst stromen de vloeistoffen dezelfde kant op, daarna tegen elkaar in. In elke buis staat de concentratie op zes plekken.',
    teken: t => beeld(t, inst)
  };
}
