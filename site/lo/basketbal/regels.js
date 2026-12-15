// Spelregels basketbal als rekenregels voor het speelbord.
// Veld 28 × 15 m. Blauw (A) valt aan op de basket rechts, oranje (B) op de basket links. y = 0 is boven in beeld.
// Bron: FIBA Official Basketball Rules 2026 (geldig vanaf 1 oktober 2026) en de NBB.
export {vrijeLijnen} from '../sportbord.js';

export const VELD = {lengte: 28, breedte: 15, ring: 1.575, drie: 6.75, hoek: 6.6, bucketDiep: 5.8, bucketHalf: 2.45};
export const ander = t => t === 'A' ? 'B' : 'A';
export const kleurNaam = t => t === 'A' ? 'blauw' : 'oranje';
const hoofd = s => s[0].toUpperCase() + s.slice(1);
const OPLIJN = .1; // binnen 10 cm van de driepuntslijn geldt een voet als "op de lijn"

// De basket waar team op aanvalt.
export const ringVan = team => ({x: team === 'A' ? VELD.lengte - VELD.ring : VELD.ring, y: VELD.breedte / 2});

// Hoeveel punten levert een raak schot op vanaf plek p? Op de driepuntslijn = 2 punten.
export function schotWaarde(p, team = 'A') {
  const r = ringVan(team), dy = Math.abs(p.y - r.y), d = Math.hypot(p.x - r.x, p.y - r.y);
  const voorbij = d > VELD.drie + OPLIJN || dy > VELD.hoek + OPLIJN;
  return voorbij ? 3 : 2;
}

export const inVeld = p => p.x > 0 && p.x < VELD.lengte && p.y > 0 && p.y < VELD.breedte;

// De bal (of een speler met de bal) raakt een lijn of de grond erbuiten: uit. Bij basketbal is de lijn al uit.
export function balUit(p, laatst) {
  if (inVeld(p)) return {uit: false, tekst: 'De bal is nog in het veld.'};
  return {uit: true, voor: ander(laatst), tekst: `Uit: ${kleurNaam(laatst)} raakte de bal het laatst. ${hoofd(kleurNaam(ander(laatst)))} brengt de bal in vanaf de plek waar hij uit ging. Let op: bij basketbal is de lijn al uit.`};
}

// In de bucket (het beperkte gebied) bij de basket waar team op aanvalt?
export function inBucket(p, team = 'A') {
  const dx = team === 'A' ? VELD.lengte - p.x : p.x;
  return dx >= 0 && dx <= VELD.bucketDiep && Math.abs(p.y - VELD.breedte / 2) <= VELD.bucketHalf;
}

// Voorhelft (aanvalshelft) van team.
export const opVoorhelft = (p, team = 'A') => team === 'A' ? p.x > VELD.lengte / 2 : p.x < VELD.lengte / 2;

// Gevolg van een persoonlijke fout van de verdediging.
// schot: 'geen', '2' of '3'; raak: viel het schot erin; teamfouten: fouten van het verdedigende team in deze periode, deze fout niet meegeteld.
export function foutGevolg({schot = 'geen', raak = false, teamfouten = 0}) {
  if (schot !== 'geen' && raak) return {soort: 'doelpunt + 1 vrije worp', worpen: 1, tekst: `Het schot telt (${schot} punten) en de schutter krijgt 1 vrije worp erbij.`};
  if (schot !== 'geen') return {soort: `${schot} vrije worpen`, worpen: +schot, tekst: `Het schot ging mis. De schutter krijgt ${schot} vrije worpen: evenveel als het schot waard was.`};
  if (teamfouten >= 4) return {soort: '2 vrije worpen', worpen: 2, tekst: `Dit is de ${teamfouten + 1}e teamfout in deze periode. Vanaf de 5e teamfout krijgt de tegenstander 2 vrije worpen.`};
  return {soort: 'inbrengen', worpen: 0, tekst: `Fout zonder schot en nog geen 5 teamfouten (dit is nummer ${teamfouten + 1}). De tegenstander brengt de bal in.`};
}
