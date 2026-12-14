// Van een bord in de inhoud naar spelers (in meter) en extra tekeningen voor het speelbord.
import {matchup} from '../../natuurkunde/tactieklab/opstellingen.js';
import {VELD, opBord, buitenspel, vrijeLijnen} from './regels.js';

const L = VELD.lengte, W = VELD.breedte;

export function bordVoor(bord = {}) {
  let actors = {};
  if (bord.opstelling) {
    // De echte opstellingen uit Tactiek bij teamsporten, met rugnummers (9 = spits, 1 = keeper).
    actors = matchup('voetbal', bord.opstelling, bord.B).actors;
    delete actors.bal;
  }
  for (const [id, [x, y]] of Object.entries(bord.stand || {})) actors[id] = opBord({x: x * L, y: y * W}, id === 'bal');
  return actors;
}

// Extra tekeningen. solved: na het antwoord tonen we ook de buitenspellijn of de passlijnen.
export function extraVoor(bord, actors, {toon = true} = {}) {
  const extra = {pijlen: bord.pijlen || [], nadruk: [...(bord.nadruk || [])], lijnen: [], rollen: bord.rollen, driehoeken: bord.driehoeken};
  const overlay = {labels: bord.labels || [], gebieden: bord.gebieden || [], cirkel: null};
  if (bord.cirkel && actors[bord.cirkel.rond]) overlay.cirkel = {...actors[bord.cirkel.rond], r: bord.cirkel.r};
  if (bord.buitenspel && toon) {
    const b = buitenspel(actors, 'A', bord.buitenspel);
    if (b.lijn > L / 2) extra.lijnen.push({x: b.lijn / L, label: 'buitenspellijn'});
    extra.spelerMarks = Object.fromEntries(Object.entries(b.spelers).filter(([, s]) => s.positie).map(([id]) => [id, 'fout']));
    extra.nadruk.push(bord.buitenspel);
  }
  const lijnenVan = bord.passlijnen || (toon && bord.toonLijnen);
  if (lijnenVan && actors[lijnenVan]) {
    extra.spelerMarks = {...(extra.spelerMarks || {}), ...Object.fromEntries(vrijeLijnen(actors, lijnenVan).map(r => [r.id, r.vrij ? 'goed' : 'fout']))};
    extra.passen = vrijeLijnen(actors, lijnenVan).map(r => ({van: lijnenVan, naar: r.id, vrij: r.vrij}));
    extra.nadruk.push(lijnenVan);
  }
  return {extra, overlay};
}
