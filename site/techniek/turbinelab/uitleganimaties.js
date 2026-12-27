/* Animaties bij de hulpknoppen van Turbines en centrales (issue #2276, ronde 11): schoepenrad en tuinsproeier, een bal gooien vanaf een
   skateboard, een bal tegen een muur die op je afkomt, en een pan water op het vuur. */
import { INKT, VAK, ZACHT, TWEE, DONKER, WATER, f1, klem, komma, tekst, lijn, vlak, rond, pijl, maak, mens, registreer } from '../mechanismenlab/animatiebasis.js';

const op = (x, y, r, graden) => { const a = graden * Math.PI / 180; return [x + r * Math.cos(a), y + r * Math.sin(a)]; };
/** Rad links en sproeier rechts. Beide draaien met de klok mee; de stralen uit de sproeier gaan de andere kant op. */
export const sproeier = maak({
  duur: 18000, hoogte: 206, naam: 'Links spuit een slang tegen een schoepenrad. Rechts draait een tuinsproeier door het water dat uit zijn eigen armen komt.',
  teksten: [
    'Impuls: het water krijgt al zijn snelheid in de slang. Daarna botst het tegen het rad en duwt het rond.',
    'Reactie: bij een tuinsproeier krijgt het water ook snelheid in de draaiende arm zelf. De arm wordt de andere kant op geduwd.',
    'Een echte reactietrap doet allebei: de vaste schoepen geven snelheid, en de draaiende schoepen nog eens.'
  ],
  teken(p, k) {
    const y = 98, xl = 100, xr = 268, hl = 200 * p, hr = 260 * Math.max(0, p - .5), aan = .2 + .8 * k(1);
    let s = lijn(8, y - 44, xl - 8, y - 44, WATER, 9) + vlak(4, y - 53, 40, 18, VAK, 3);
    for (let i = 0; i < 8; i++) { const [a, b] = op(xl, y, 14, hl + i * 45), [c, d] = op(xl, y, 54, hl + i * 45); s += lijn(a, b, c, d, INKT, 5); }
    s += rond(xl, y, 15, ZACHT) + rond(xl, y, 4, INKT);
    s += `<g opacity="${f1(aan)}">`;
    for (const i of [0, 180]) {
      const h = hr + i, [a, b] = op(xr, y, 42, h), r = h * Math.PI / 180, tx = Math.sin(r), ty = -Math.cos(r);
      s += lijn(xr, y, a, b, INKT, 9) + lijn(a, b, a + tx * 14, b + ty * 14, INKT, 9);
      if (p > .5) s += lijn(a + tx * 20, b + ty * 20, a + tx * 48, b + ty * 48, WATER, 6, ' stroke-dasharray="9 8"');
    }
    s += rond(xr, y, 11, ZACHT) + '</g>';
    s += tekst(xl, 184, 'impuls', { b: 1 }); if (p >= .5) s += tekst(xr, 184, 'reactie', { b: 1 });
    return s;
  }
});

/** Massa's in kg. De weg van de bal en van jou volgt uit behoud van impuls. */
export const WORP = { jij: 50, bal: 10, weg: 170 };
export const terugweg = weg => WORP.bal * weg / WORP.jij;
export const skateboard = maak({
  duur: 18000, hoogte: 196, naam: 'Iemand op een skateboard gooit een zware bal naar achteren en rolt zelf naar voren.',
  teksten: [
    'Je staat stil op een skateboard. Je hebt een zware bal vast.',
    'Je gooit de bal naar achteren. Zelf rol je naar voren, zonder dat iemand je duwt.',
    'Een straalmotor gooit geen ballen, maar lucht. Hij doet dat zonder ophouden: elke seconde een nieuwe lading.'
  ],
  teken(p, k) {
    const weg = WORP.weg * klem((p - .5) * 2), jij = 228 + terugweg(weg), bal = 206 - weg, lucht = k(2);
    let s = lijn(8, 170, 352, 170, INKT, 3) + vlak(jij - 32, 151, 64, 7, VAK, 3) + rond(jij - 20, 164, 5, ZACHT) + rond(jij + 20, 164, 5, ZACHT);
    s += mens(jij, 151, lijn(jij - 4, 151 - 66, jij - 24, 151 - 60, INKT, 6));
    s += rond(bal, 92 - 14 * Math.sin(Math.PI * weg / WORP.weg), 12, TWEE);
    if (weg > 0 && lucht < .5) s += pijl(bal + 20, 62, -40, 0, DONKER) + pijl(jij + 24, 100, 34, 0, VAK);
    if (lucht > 0) s += `<g opacity="${f1(lucht)}">` + [118, 134].map(y => pijl(150, y, -110, 0, WATER, 6)).join('') + pijl(jij + 24, 100, 44, 0, VAK, 5) + tekst(95, 156, 'lucht naar achteren', { b: 1 }) + tekst(300, 42, 'jij naar voren', { b: 1 }) + '</g>';
    return s;
  }
});

/** Snelheden in m/s. De bal is licht en de muur zwaar: na de botsing geldt v terug = v heen + 2 × v muur. */
export const terug = (heen, muur) => heen + 2 * muur;
const PER = 16, HEEN = 10, MUUR = 3, R = 11;
export const muur = maak({
  duur: 20000, hoogte: 216, naam: 'Een bal stuitert tegen een muur die stilstaat en tegen een muur die op hem afkomt.',
  teksten: [
    'Een bal vliegt met 10 m/s naar een muur die stilstaat.',
    'Hij stuitert even snel terug: 10 m/s.',
    'Nu komt de muur zelf met 3 m/s naar de bal toe.',
    'De bal komt sneller terug: 16 m/s. Gasdeeltjes doen dat ook tegen een zuiger die naar binnen gaat. Snellere deeltjes, dus warmer gas.'
  ],
  teken(p) {
    const rij = (y, t, bots, v, wand) => {
      const xb = wand - R, na = t > bots, u = na ? terug(HEEN, v) : HEEN, x = na ? xb - (t - bots) * u * PER : xb - (bots - t) * HEEN * PER, w = wand + (bots - t) * v * PER;
      let s = vlak(w, y - 36, 14, 72, VAK, 2) + lijn(8, y + 40, 352, y + 40, INKT, 2);
      s += rond(x, y, R, TWEE) + pijl(x + (na ? -1 : 1) * (R + 3), y, (na ? -1 : 1) * u * 4, 0, DONKER);
      s += tekst(x, y - 20, `${u} m/s`, { b: 1, k: DONKER });
      if (v) s += pijl(w + 48, y, -28, 0, VAK) + tekst(w + 38, y - 14, `${v} m/s`, { b: 1, k: VAK });
      return s;
    };
    return rij(56, Math.min(p, 1.2), .5, 0, 318) + rij(156, klem(p, 1.5, 3), 2.5, MUUR, 240);
  }
});

/** Pan met water: eerst stijgt de temperatuur, daarna alleen nog de hoeveelheid damp. */
export function kook(p) {
  const T = 20 + 80 * klem(p / .5), damp = 8 * klem(p - .5, 0, 2) + 22 * klem(p - 2.5, 0, .5);
  return { T, damp, vlam: p > 2.5 ? 1.7 : 1 };
}
export const pan = maak({
  duur: 20000, hoogte: 220, naam: 'Een pan water op het vuur. De temperatuur stijgt tot 100 graden en blijft daarna staan, terwijl het water verdampt.',
  teksten: [
    'De vlam verwarmt het water. De temperatuur stijgt.',
    'Het water kookt bij 100 °C. Vanaf nu blijft de thermometer staan.',
    'De vlam brandt gewoon door. De warmte gaat nu naar het verdampen: het water wordt minder, maar niet warmer.',
    'Zet je het gas hoger, dan verdampt het water sneller. Het blijft 100 °C.'
  ],
  teken(p, k) {
    const { T, damp, vlam } = kook(p), top = 78 + damp, bodem = 158;
    let s = `<rect x="62" y="${f1(top)}" width="150" height="${f1(bodem - top)}" fill="${WATER}"/>` + lijn(60, 60, 60, bodem, INKT, 5) + lijn(214, 60, 214, bodem, INKT, 5) + lijn(60, bodem, 214, bodem, INKT, 5) + lijn(214, 72, 250, 72, INKT, 8);
    if (T >= 100) for (let i = 0; i < 9; i++) {
      const f = (p * 2.3 + i * .381) % 1; s += rond(76 + i * 15.5, bodem - 8 - f * (bodem - top - 14), 3 + 2 * f, '#fff', VAK, 1.5);
      if (i % 3 === 0) { const g = (p * 1.4 + i * .27) % 1; s += `<path d="M${84 + i * 14} ${f1(top - 8 - 40 * g)}q7 -7 0 -14t0 -14" fill="none" stroke="${VAK}" stroke-width="2.5" opacity="${f1(1 - g)}"/>`; }
    }
    for (let i = 0; i < 5; i++) { const x = 85 + i * 26, h = (20 + 3 * Math.sin(p * 30 + i * 2)) * (.6 + .4 * vlam / 1); s += `<path d="M${x - 8} 200Q${x - 9} ${f1(200 - h * .6)} ${x} ${f1(200 - h)}Q${x + 9} ${f1(200 - h * .6)} ${x + 8} 200Z" fill="${TWEE}" stroke="${DONKER}" stroke-width="1.5"/>`; }
    s += lijn(66, 203, 208, 203, INKT, 5);
    const y = 170 - 1.1 * T; s += vlak(290, 40, 16, 136, '#fff', 8) + `<rect x="293" y="${f1(y)}" width="10" height="${f1(176 - y)}" fill="#b3261e"/>` + rond(298, 182, 13, '#b3261e') + lijn(310, 60, 318, 60) + tekst(298, 28, `${Math.round(T)} °C`, { b: 1, s: 17 });
    return s;
  }
});
registreer({ 'turbine-sproeier': sproeier, 'turbine-skateboard': skateboard, 'turbine-muur': muur, 'turbine-pan': pan });
