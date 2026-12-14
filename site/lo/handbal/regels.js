// Spelregels handbal als rekenregels voor het speelbord.
// Veld 40 × 20 m. Blauw (A) verdedigt het doel links en valt aan op het doel rechts. y = 0 is boven in beeld.
// Bron: NHV, Spelregels zaal (uitgave 1 juli 2025, afgeleid van de IHF-regels).
export {vrijeLijnen} from '../sportbord.js';

export const VELD = {lengte: 40, breedte: 20, paal: 1.5, doelgebied: 6, vrijeworp: 9, zeven: 7};
export const ander = t => t === 'A' ? 'B' : 'A';
export const kleurNaam = t => t === 'A' ? 'blauw' : 'oranje';
const hoofd = s => s[0].toUpperCase() + s.slice(1);
const doelX = team => team === 'A' ? 0 : VELD.lengte; // het doel dat team verdedigt

// Afstand van p tot het doel dat team verdedigt (de lijn tussen de palen).
export function afstandTotDoel(p, team) {
  const gx = doelX(team), my = VELD.breedte / 2;
  const y = Math.min(my + VELD.paal, Math.max(my - VELD.paal, p.y));
  return Math.hypot(p.x - gx, p.y - y);
}
// Het doelgebied (6 meter) dat team verdedigt. De lijn hoort bij het doelgebied.
export const inDoelgebied = (p, team) => afstandTotDoel(p, team) <= VELD.doelgebied && (team === 'A' ? p.x >= 0 : p.x <= VELD.lengte);
// Binnen de vrijeworplijn (9 meter) van het doel dat team verdedigt.
export const binnenNegen = (p, team) => afstandTotDoel(p, team) < VELD.vrijeworp;

// De bal gaat uit. laatst: 'A', 'B', of 'Ak'/'Bk' voor de keeper van dat team.
export function balUit(p, laatst) {
  const {lengte: L, breedte: W} = VELD;
  const team = laatst[0], keeper = laatst.length > 1;
  if (p.x >= 0 && p.x <= L && p.y >= 0 && p.y <= W) return {uit: false, hervatting: 'doorspelen', tekst: 'De bal is nog in het spel.'};
  if (p.x < 0 || p.x > L) {
    const verdediger = p.x < 0 ? 'A' : 'B';
    if (Math.abs(p.y - W / 2) < VELD.paal) return {uit: true, hervatting: 'doelpunt', voor: ander(verdediger), tekst: `Doelpunt voor ${kleurNaam(ander(verdediger))}. ${hoofd(kleurNaam(verdediger))} neemt daarna de beginworp.`};
    if (team === verdediger && !keeper) return {uit: true, hervatting: 'inworp in de hoek', voor: ander(verdediger), tekst: `Een veldspeler van ${kleurNaam(verdediger)} raakte de bal het laatst over de eigen achterlijn. ${hoofd(kleurNaam(ander(verdediger)))} neemt een inworp vanuit de hoek.`};
    return {uit: true, hervatting: 'uitworp', voor: verdediger, tekst: `${keeper ? 'De keeper' : 'De aanval'} raakte de bal het laatst. De keeper van ${kleurNaam(verdediger)} neemt een uitworp vanuit het doelgebied.`};
  }
  return {uit: true, hervatting: 'inworp', voor: ander(team), tekst: `Inworp voor ${kleurNaam(ander(team))} op de plek waar de bal over de zijlijn ging, met één voet op de zijlijn.`};
}

// Een overtreding op plek p door team door. kans: de overtreding verhindert een vrije doelkans.
export function vrijeWorp(p, door, kans = false) {
  const voor = ander(door);
  if (kans) return {hervatting: '7-meterworp', voor, plek: {x: door === 'A' ? VELD.zeven : VELD.lengte - VELD.zeven, y: VELD.breedte / 2}, tekst: `Een vrije doelkans is onreglementair verhinderd: 7-meterworp voor ${kleurNaam(voor)}.`};
  if (!binnenNegen(p, door)) return {hervatting: 'vrije worp', voor, plek: p, tekst: `Vrije worp voor ${kleurNaam(voor)} op de plek van de overtreding. Tegenstanders blijven 3 meter van de bal.`};
  // Binnen de 9 meter van de verdediger: de worp gaat naar de dichtstbijzijnde plek op de vrijeworplijn.
  const gx = door === 'A' ? 0 : VELD.lengte, my = VELD.breedte / 2;
  const y0 = Math.min(my + VELD.paal, Math.max(my - VELD.paal, p.y));
  let dx = p.x - gx, dy = p.y - y0; const d = Math.hypot(dx, dy) || 1;
  if (Math.hypot(dx, dy) < .01) { dx = door === 'A' ? 1 : -1; dy = 0; }
  const plek = {x: gx + dx / Math.hypot(dx, dy) * VELD.vrijeworp, y: y0 + dy / Math.hypot(dx, dy) * VELD.vrijeworp};
  return {hervatting: 'vrije worp vanaf de 9 meter', voor, plek, tekst: `De overtreding was binnen de 9 meter. De vrije worp voor ${kleurNaam(voor)} gaat naar de dichtstbijzijnde plek op de stippellijn.`};
}
