/* Twee golven optellen — één verklarende animatie voor de hulpknoppen in Uitleg (issue #2266, idee uit ronde 5).

   Boven de golf uit spleet 1, daaronder de golf uit spleet 2, onderaan de som. Golf 2 heeft een langere weg afgelegd en
   schuift daardoor op: het verschil in weglengte loopt van 0 via een halve naar een hele golflengte. Berg op berg
   versterkt, berg op dal dooft uit.

   Gebruik, in uitleghulp.js van dit lab:
     import { golvenAnimatie } from './twee-golven.js';
     golvenAnimatie('twee-golven');
   Een variant is een instelling, geen kopie: golvenAnimatie('naam', { verschillen: [0, 1.5, 2] }).

   Het rekenmodel is één regel: de som is golf 1 plus golf 2, punt voor punt. De hoogte van de som wordt niet ingevuld
   maar gemeten aan de opgetelde lijn. Ze past bij het patroon van het lab (model.js, `spleetProfiel`): zie de test.

   Geen DOM: alles draait ook in Node. Getest met: node --test bronnen/tests/quantum-animaties.test.mjs */
const INKT = '#16233b', VAK = '#c2410c', BLAUW = '#1d4fd8', GRIJS = '#5b6578';
const klem = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), f1 = x => (+x).toFixed(1);
const glad = u => u * u * (3 - 2 * u), deel = (t, a, b) => klem((t - a) / (b - a));

/** verschillen: het verschil in weglengte (in golflengtes) in het tweede, derde en vierde stilstaande beeld. Het eerste beeld heeft hetzelfde verschil als het tweede. */
export const STANDAARD = { verschillen: [0, 0.5, 1], golven: 3 };
export const FASEN = 4;
const model = inst => ({ ...STANDAARD, ...inst });

/** De uitwijking van een golf op plek x (in golflengtes). Een langere weg (`verschil`, in golflengtes) schuift de golf op. */
export const golf = (x, verschil = 0) => Math.cos(2 * Math.PI * (x - verschil));
/** De som van de twee golven op plek x. */
export const som = (x, verschil) => golf(x) + golf(x, verschil);
/** De hoogte van de som, gemeten aan de opgetelde lijn over één golflengte (1 = de hoogte van één golf). */
export function hoogte(verschil, n = 720) { let top = 0; for (let i = 0; i < n; i++) top = Math.max(top, Math.abs(som(i / n, verschil))); return top; }

/* Draaiboek: de som verschijnt, daarna schuift golf 2 twee keer verder. */
export const DRAAIBOEK = { som: [.2, .3], schuif: [[.4, .6], [.75, .93]] };
export function toestand(t, inst) {
  const m = model(inst), D = DRAAIBOEK, V = m.verschillen; t = klem(t);
  const u1 = glad(deel(t, ...D.schuif[0])), u2 = glad(deel(t, ...D.schuif[1]));
  const verschil = V[0] + (V[1] - V[0]) * u1 + (V[2] - V[1]) * u2;
  return { m, verschil, som: deel(t, ...D.som), fase: t < D.som[0] ? 0 : t < D.schuif[0][0] ? 1 : t < D.schuif[1][0] ? 2 : 3, hoogte: hoogte(verschil) };
}
const komma = (x, n) => x.toFixed(n).replace('.', ',');
/** Het verschil in woorden: geen, een halve golflengte, één golflengte, anderhalve golflengte, … */
export function inWoorden(v) {
  const vast = { 0: 'geen verschil', 0.5: 'een halve golflengte', 1: 'één hele golflengte', 1.5: 'anderhalve golflengte', 2: 'twee hele golflengtes', 2.5: 'tweeënhalve golflengte' };
  return vast[v] || `${komma(v, 2)} golflengte`;
}
const oordeel = v => { const h = hoogte(v); return h > 1.99 ? 'versterken' : h < .01 ? 'doven' : 'tussenin'; };

/** De vier vaste zinnen, één per fase. Welke zin bij een verschil hoort, volgt uit de gemeten hoogte van de som. */
export function teksten(inst) {
  const V = model(inst).verschillen;
  const zin = (v, dan = 'Berg ligt') => oordeel(v) === 'versterken' ? `${dan} op berg. De golven versterken elkaar: hier komen veel deeltjes aan.` : oordeel(v) === 'doven' ? `${dan} op dal. Samen blijft er niets over: de golven doven elkaar uit. Hier komt bijna niets aan.` : `${dan} niet precies op berg en niet precies op dal. De som is lager dan bij versterken.`;
  return [
    `Uit elke spleet komt een golf bij het scherm aan. Op deze plek ${V[0] === 0 ? 'hebben ze precies dezelfde weg afgelegd' : `is de weg van golf 2 ${inWoorden(V[0])} langer`}.`,
    `Tel de twee golven op, punt voor punt. ${zin(V[0])}`,
    `Op een andere plek van het scherm is de weg van golf 2 langer. Golf 2 schuift op, tot het verschil ${inWoorden(V[1])} is. ${zin(V[1], 'Dan ligt berg')}`,
    `Nog verder op het scherm wordt het verschil ${inWoorden(V[2])}. ${zin(V[2], 'Dan ligt berg')}`
  ];
}

/* Maten van de tekening (viewBox 360 × 300). */
const X0 = 20, BREED = 320, AMP = 20, RIJ = { een: 70, twee: 136, som: 236 };
function lijn(f, m, y, n = 120) {
  let d = '';
  for (let i = 0; i <= n; i++) { const x = m.golven * i / n; d += `${i ? 'L' : 'M'}${f1(X0 + BREED * i / n)} ${f1(y - AMP * f(x))}`; }
  return d;
}
/** Tekent het beeld op tijdstip t. Geeft { svg, tekst } terug, zoals gedeeld/uitleghulp.js vraagt. */
export function beeld(t, inst) {
  const S = toestand(t, inst), m = S.m, v = S.verschil, px = x => X0 + BREED * x / m.golven;
  let s = `<svg viewBox="0 0 360 300" xmlns="http://www.w3.org/2000/svg" font-family="inherit">`;
  const rij = (y, naam, kleur, hoog = AMP) => `<line x1="${X0}" y1="${y}" x2="${X0 + BREED}" y2="${y}" stroke="${GRIJS}" stroke-width="1" stroke-dasharray="2 4"/><text x="${X0}" y="${y - hoog - 10}" font-size="14" fill="${kleur}">${naam}</text>`;
  s += rij(RIJ.een, 'golf uit spleet 1', BLAUW) + rij(RIJ.twee, 'golf uit spleet 2', VAK);
  /* de eerste berg van golf 1 en dezelfde berg van golf 2: de afstand ertussen is het verschil in weglengte */
  const b1 = px(1), b2 = px(Math.min(m.golven, 1 + v));
  s += `<line x1="${f1(b1)}" y1="${RIJ.een - AMP}" x2="${f1(b1)}" y2="${RIJ.som + 2 * AMP}" stroke="${BLAUW}" stroke-width="1.5" stroke-dasharray="4 4"/>`;
  if (Math.abs(b2 - b1) > .5) s += `<line x1="${f1(b2)}" y1="${RIJ.twee - AMP}" x2="${f1(b2)}" y2="${RIJ.twee + AMP + 12}" stroke="${VAK}" stroke-width="1.5" stroke-dasharray="4 4"/><path data-maat d="M${f1(b1)} ${RIJ.twee + AMP + 8}H${f1(b2)}" stroke="${INKT}" stroke-width="2.5"/>`;
  s += `<path d="${lijn(x => golf(x), m, RIJ.een)}" fill="none" stroke="${BLAUW}" stroke-width="3"/><path data-golf2="${v.toFixed(4)}" d="${lijn(x => golf(x, v), m, RIJ.twee)}" fill="none" stroke="${VAK}" stroke-width="3"/>`;
  if (S.som > 0) s += `<g opacity="${f1(S.som)}">${rij(RIJ.som, 'samen', INKT, 2 * AMP)}<path data-som="${S.hoogte.toFixed(4)}" d="${lijn(x => som(x, v), m, RIJ.som)}" fill="none" stroke="${INKT}" stroke-width="3.5"/></g>`;
  s += `<text x="${X0 + BREED}" y="20" font-size="15" text-anchor="end" fill="${INKT}">verschil in weglengte: <tspan data-verschil="${v.toFixed(4)}" font-weight="700">${komma(v, 2)} golflengte</tspan></text>`;
  if (S.som >= 1) s += `<text x="${X0 + BREED}" y="292" font-size="15" text-anchor="end" fill="${INKT}">hoogte samen: <tspan font-weight="700">${komma(S.hoogte, 1)} × één golf</tspan></text>`;
  return { svg: s + '</svg>', tekst: teksten(inst)[S.fase] };
}

/** Registreert de animatie onder een naam. Doet niets buiten de browser, want dan bestaat UitlegHulp niet. */
export function golvenAnimatie(naam, inst) {
  if (typeof window === 'undefined' || !window.UitlegHulp) return;
  window.UitlegHulp.animaties[naam] = {
    duur: 22000, fasen: FASEN,
    naam: 'Twee golven en hun som. De tweede golf schuift op. Bij geen verschil en bij een hele golflengte verschil versterken de golven elkaar, bij een halve golflengte doven ze elkaar uit.',
    teken: t => beeld(t, inst)
  };
}
