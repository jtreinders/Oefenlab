// Spelregels voetbal als kleine rekenregels voor het speelbord.
// Coördinaten in meter: x langs het veld (0 = doellijn van blauw, 105 = doellijn van oranje), y dwars (0 = bovenkant in beeld).
// Blauw (team A) speelt naar rechts, oranje (team B) naar links.
// Bron: KNVB, Voetbalregels – vereenvoudigde spelregels (versie 1-7-2026) en IFAB Laws of the Game 2026/27.
import {passLane} from '../../natuurkunde/tactieklab/opstellingen.js';

export const VELD = {lengte: 105, breedte: 68, doelHalf: 3.66, strafschopDiep: 16.5, strafschopHalf: 20.16, doelgebiedDiep: 5.5, doelgebiedHalf: 9.16};
export const GELIJK = 0.25; // binnen 25 cm geldt een speler als "gelijk" met de lijn (geen buitenspel)
const MARGE = 3; // de bal mag op het bord tot 3 m buiten het veld liggen
const ander = team => team === 'A' ? 'B' : 'A';
export const kleurNaam = team => team === 'A' ? 'blauw' : 'oranje';

// Zet een punt (in meter) op het bord: spelers blijven in het veld, de bal mag er iets buiten.
export function opBord(p, isBal = false) {
  const m = isBal ? MARGE : 0;
  return {x: Math.min(VELD.lengte + m, Math.max(-m, p.x)), y: Math.min(VELD.breedte + m, Math.max(-m, p.y))};
}

// Ligt p in het strafschopgebied (of doelgebied) dat team verdedigt? Blauw verdedigt links, oranje rechts.
export function inGebied(p, team, soort = 'strafschop') {
  const diep = soort === 'doel' ? VELD.doelgebiedDiep : VELD.strafschopDiep;
  const half = soort === 'doel' ? VELD.doelgebiedHalf : VELD.strafschopHalf;
  const dx = team === 'A' ? p.x : VELD.lengte - p.x;
  return dx >= 0 && dx <= diep && Math.abs(p.y - VELD.breedte / 2) <= half;
}

export const inVeld = p => p.x >= 0 && p.x <= VELD.lengte && p.y >= 0 && p.y <= VELD.breedte;

// De bal gaat over een lijn. laatst = het team dat de bal het laatst raakte.
// Uit is de bal pas als hij helemaal over de lijn is; het bord kijkt naar het midden van de bal.
export function balUit(p, laatst) {
  if (inVeld(p)) return {uit: false, hervatting: 'doorspelen', tekst: 'De bal is nog in het spel. Een bal op de lijn is nog niet uit.'};
  const overDoellijn = p.x < 0 || p.x > VELD.lengte;
  if (overDoellijn) {
    const kantVan = p.x < 0 ? 'A' : 'B'; // wiens doellijn
    const tussenPalen = Math.abs(p.y - VELD.breedte / 2) < VELD.doelHalf;
    if (tussenPalen) {
      const voor = ander(kantVan);
      const eigen = laatst === kantVan;
      return {uit: true, hervatting: 'doelpunt', voor, tekst: `Doelpunt voor ${kleurNaam(voor)}${eigen ? ' (een eigen doelpunt)' : ''}. Daarna neemt ${kleurNaam(kantVan)} de aftrap.`};
    }
    if (laatst === kantVan) return {uit: true, hervatting: 'hoekschop', voor: ander(kantVan), tekst: `Hoekschop voor ${kleurNaam(ander(kantVan))}. ${cap(kleurNaam(kantVan))} raakte de bal het laatst en die ging over de eigen doellijn.`};
    return {uit: true, hervatting: 'doelschop', voor: kantVan, tekst: `Doelschop voor ${kleurNaam(kantVan)}. ${cap(kleurNaam(laatst))} raakte de bal het laatst en die ging over de doellijn van ${kleurNaam(kantVan)}.`};
  }
  return {uit: true, hervatting: 'ingooi', voor: ander(laatst), tekst: `Ingooi voor ${kleurNaam(ander(laatst))}. ${cap(kleurNaam(laatst))} raakte de bal het laatst en die ging over de zijlijn.`};
}

// Een overtreding op plek p door team door. soort: 'direct' (met contact, of hands) of 'indirect' (zonder contact).
export function vrijeTrap(p, door, soort) {
  const voor = ander(door);
  if (!inVeld(p)) return {hervatting: 'geen', voor, tekst: 'Leg de plek van de overtreding in het veld.'};
  if (soort === 'direct' && inGebied(p, door)) return {hervatting: 'strafschop', voor, tekst: `Strafschop voor ${kleurNaam(voor)}. De overtreding is direct en gebeurt in het eigen strafschopgebied van ${kleurNaam(door)}.`};
  if (soort === 'direct') return {hervatting: 'directe vrije trap', voor, tekst: `Directe vrije trap voor ${kleurNaam(voor)}. Je mag hieruit rechtstreeks scoren.`};
  const extra = inGebied(p, door) ? ' Ook in het strafschopgebied blijft het een indirecte vrije trap, geen strafschop.' : '';
  return {hervatting: 'indirecte vrije trap', voor, tekst: `Indirecte vrije trap voor ${kleurNaam(voor)}. Een tweede speler moet de bal raken voordat er gescoord kan worden.${extra}`};
}

// Buitenspel voor het aanvallende team op het moment dat de passer speelt.
// Buitenspelpositie: op de helft van de tegenstander én dichter bij de doellijn dan de bal én dan de voorlaatste tegenstander.
export function buitenspel(actors, team = 'A', passer = null) {
  const L = VELD.lengte;
  const diepte = p => team === 'A' ? p.x : L - p.x; // hoe ver richting het doel van de tegenstander
  const tegen = Object.entries(actors).filter(([id]) => id !== 'bal' && id[0] === ander(team)).map(([, p]) => diepte(p)).sort((a, b) => b - a);
  const voorlaatste = tegen.length >= 2 ? tegen[1] : tegen.length === 1 ? L : L; // ontbreken er tegenstanders, dan geldt de doellijn
  const bal = actors.bal ? diepte(actors.bal) : 0;
  const lijn = Math.max(voorlaatste, bal);
  const helft = L / 2;
  const spelers = {};
  for (const [id, p] of Object.entries(actors)) {
    if (id === 'bal' || id[0] !== team || id === passer) continue;
    const d = diepte(p);
    let reden;
    if (d <= helft) reden = 'eigen helft';
    else if (Math.abs(d - lijn) <= GELIJK) reden = 'gelijk';
    else if (d < lijn) reden = voorlaatste >= bal ? 'achter de voorlaatste' : 'achter de bal';
    else reden = 'buitenspelpositie';
    spelers[id] = {positie: reden === 'buitenspelpositie', reden};
  }
  // De lijn op het bord: in meter vanaf de linker doellijn.
  const lijnX = team === 'A' ? lijn : L - lijn;
  return {lijn: lijnX, voorlaatste: team === 'A' ? voorlaatste : L - voorlaatste, balBepaalt: bal > voorlaatste, spelers};
}

export const redenTekst = {
  'eigen helft': 'staat op de eigen helft: nooit buitenspel',
  'gelijk': 'staat gelijk: geen buitenspel',
  'achter de voorlaatste': 'staat niet voorbij de voorlaatste tegenstander',
  'achter de bal': 'staat achter de bal',
  'buitenspelpositie': 'staat in buitenspelpositie'
};

// Welke medespelers zijn vrij aanspeelbaar? Vrij = geen tegenstander binnen grens meter van de passlijn.
export function vrijeLijnen(actors, van, grens = 3) {
  return Object.keys(actors).filter(id => id !== van && id !== 'bal' && id[0] === van[0])
    .map(id => ({id, ruimte: passLane(actors, van, id)}))
    .map(r => ({...r, vrij: r.ruimte >= grens}));
}

// Van fracties [x, y] naar meters, voor borden in de inhoud.
export function stand(posities) {
  return Object.fromEntries(Object.entries(posities).map(([id, [x, y]]) => [id, {x: x * VELD.lengte, y: y * VELD.breedte}]));
}

const cap = s => s[0].toUpperCase() + s.slice(1);
