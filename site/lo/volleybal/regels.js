// Spelregels volleybal als rekenregels voor het speelbord.
// Veld 18 × 9 m, het net op x = 9. Blauw (A) staat links, oranje (B) rechts. y = 0 is boven in beeld.
// Bron: Nevobo, Officiële spelregels volleybal en Veranderingen spelregels 2025-2026 (FIVB-regels 2025-2028).
import {opstellingsfouten, positieVan} from '../../natuurkunde/tactieklab/opstellingen.js';
import {rotate} from '../../natuurkunde/tactieklab/model.js';
export {opstellingsfouten, positieVan, rotate};

export const VELD = {lengte: 18, breedte: 9, net: 9, aanvalslijn: 3};
export const ander = t => t === 'A' ? 'B' : 'A';
export const kleurNaam = t => t === 'A' ? 'blauw' : 'oranje';
const hoofd = s => s[0].toUpperCase() + s.slice(1);

// De plekken van positie 1 t/m 6 voor team A (fracties). Team B is gespiegeld.
export const POS = {1: [.14, .81], 2: [.41, .81], 3: [.41, .5], 4: [.41, .19], 5: [.14, .19], 6: [.14, .5]};
export const posNaam = {1: 'rechtsachter', 2: 'rechtsvoor', 3: 'midvoor', 4: 'linksvoor', 5: 'linksachter', 6: 'midachter'};
export const isVoorspeler = positie => [2, 3, 4].includes(positie);

// Een bal valt op plek p (meter). laatst = het team dat de bal het laatst raakte.
// Een bal op de lijn is in. Een bal buiten het veld is uit: punt voor de tegenstander van wie hem het laatst raakte.
export function landing(p, laatst) {
  const {lengte: L, breedte: W, net} = VELD;
  const inVeld = p.x >= 0 && p.x <= L && p.y >= 0 && p.y <= W;
  if (!inVeld) return {in: false, punt: ander(laatst), tekst: `De bal is uit. ${hoofd(kleurNaam(laatst))} raakte hem het laatst, dus het punt is voor ${kleurNaam(ander(laatst))}.`};
  const kant = p.x < net ? 'A' : 'B';
  return {in: true, kant, punt: ander(kant), tekst: `De bal valt in het veld van ${kleurNaam(kant)}${p.x === 0 || p.x === L || p.y === 0 || p.y === W ? ' (op de lijn = in)' : ''}. Punt voor ${kleurNaam(ander(kant))}.`};
}

// Na een rally: wie slaat op en draait het team door?
export function naRally(winnaar, serveerde) {
  return {serveert: winnaar, draait: winnaar !== serveerde};
}

// Is de set klaar? Tot 25 (beslissende set tot 15), met minstens 2 punten verschil.
export function setKlaar(a, b, beslissend = false) {
  const doel = beslissend ? 15 : 25;
  if (Math.max(a, b) >= doel && Math.abs(a - b) >= 2) return a > b ? 'A' : 'B';
  return null;
}

// Welke speler van team staat het dichtst bij positie pos?
export function spelerOpPositie(actors, team, pos) {
  const [fx, fy] = POS[pos];
  const doel = team === 'A' ? {x: fx * VELD.lengte, y: fy * VELD.breedte} : {x: (1 - fx) * VELD.lengte, y: (1 - fy) * VELD.breedte};
  return Object.keys(actors).filter(id => id[0] === team).sort((a, b) =>
    Math.hypot(actors[a].x - doel.x, actors[a].y - doel.y) - Math.hypot(actors[b].x - doel.x, actors[b].y - doel.y))[0];
}
