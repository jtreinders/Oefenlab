// Gedeelde bordhulp voor de sport-apps (Voetbal, Volleybal, ...): van een bord in de inhoud naar spelers en tekeningen.
// Coördinaten in meter. Een bord in de inhoud gebruikt fracties van het veld: x van links naar rechts, y van boven naar beneden.
// Team A (blauw) staat links en speelt naar rechts, team B (oranje) staat rechts.
import {matchup, passLane} from '../natuurkunde/tactieklab/opstellingen.js';
import {sports} from '../natuurkunde/tactieklab/model.js';

export const maat = sportId => ({L: sports[sportId].length, W: sports[sportId].width});

// Spelers blijven in het veld; de bal mag er tot marge meter buiten (bal uit).
export function opBord(sportId, p, isBal = false, marge = 3, spelerMarge = 0) {
  const {L, W} = maat(sportId), m = isBal ? marge : spelerMarge;
  return {x: Math.min(L + m, Math.max(-m, p.x)), y: Math.min(W + m, Math.max(-m, p.y))};
}

export function bordVoor(sportId, bord = {}, marge = 3, spelerMarge = 0) {
  const {L, W} = maat(sportId);
  let actors = {};
  if (bord.opstelling) {
    actors = matchup(sportId, bord.opstelling, bord.B, {rotA: bord.rotA || 0, rotB: bord.rotB || 0}).actors;
    if (!bord.metBal) delete actors.bal;
  }
  for (const [id, [x, y]] of Object.entries(bord.stand || {})) actors[id] = opBord(sportId, {x: x * L, y: y * W}, id === 'bal', marge, spelerMarge);
  return actors;
}

// Wie is vrij aanspeelbaar? Vrij = geen tegenstander binnen grens meter van de passlijn.
export function vrijeLijnen(actors, van, grens = 3) {
  return Object.keys(actors).filter(id => id !== van && id !== 'bal' && id[0] === van[0])
    .map(id => ({id, ruimte: passLane(actors, van, id)}))
    .map(r => ({...r, vrij: r.ruimte >= grens}));
}

// Waarom is een speler niet vrij aanspeelbaar? naam(id) geeft de naam van een speler. null = geen reden uit het model.
export function passReden(actors, van, id, naam) {
  if (id === van) return `${naam(van)} heeft zelf de bal. Kies een medespeler.`;
  const ruimte = t => passLane({[van]: actors[van], [id]: actors[id], [t]: actors[t]}, van, id);
  const ingreep = Object.keys(actors).filter(t => t !== 'bal' && t[0] !== van[0]).sort((a, b) => ruimte(a) - ruimte(b))[0];
  return ingreep ? `${naam(ingreep)} staat in of dicht bij de passlijn van ${naam(van)} naar ${naam(id)}.` : null;
}

// Basistekeningen voor elk bord. hook(bord, actors, toon, extra, overlay) voegt sportregels toe (buitenspel, rotatie, ...).
// toon = false: oplossingen (lijnen, ringen) nog verbergen.
export function maakExtraVoor({grens = 3, hook} = {}) {
  return function extraVoor(bord, actors, {toon = true} = {}) {
    const extra = {pijlen: bord.pijlen || [], nadruk: [...(bord.nadruk || [])], lijnen: [...(bord.lijnen || [])], rollen: bord.rollen, driehoeken: bord.driehoeken};
    const overlay = {labels: bord.labels || [], gebieden: bord.gebieden || [], cirkel: null};
    if (bord.cirkel && actors[bord.cirkel.rond]) overlay.cirkel = {...actors[bord.cirkel.rond], r: bord.cirkel.r};
    const lijnenVan = bord.passlijnen || (toon && bord.toonLijnen);
    if (lijnenVan && actors[lijnenVan]) {
      const r = vrijeLijnen(actors, lijnenVan, grens);
      extra.spelerMarks = {...(extra.spelerMarks || {}), ...Object.fromEntries(r.map(x => [x.id, x.vrij ? 'goed' : 'fout']))};
      extra.passen = r.map(x => ({van: lijnenVan, naar: x.id, vrij: x.vrij}));
      extra.nadruk.push(lijnenVan);
    }
    hook?.(bord, actors, toon, extra, overlay);
    return {extra, overlay};
  };
}
