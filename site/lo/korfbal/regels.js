// Spelregels korfbal als rekenregels voor het speelbord.
// Veld 40 × 20 m, twee vakken. Blauw (A) valt aan in het rechtervak (op de paal rechts), oranje (B) in het linkervak.
// Spelers 1, 2, 5 en 6 zijn dames, 3, 4, 7 en 8 heren (zo staat het ook op het bord: D of H).
// Bron: IKF/KNKV, Spelregels korfbal (geldig vanaf 1 september 2024).
export {vrijeLijnen} from '../sportbord.js';

export const VELD = {lengte: 40, breedte: 20, paal: 40 / 6, punt: 2.5, gebied: 2.5};
export const ARM = 1.0; // armlengte op het bord (meter)
export const ander = t => t === 'A' ? 'B' : 'A';
export const kleurNaam = t => t === 'A' ? 'blauw' : 'oranje';
export const geslacht = id => [1, 2, 5, 6].includes(+id.slice(1) % 8 || 8) ? 'D' : 'H';
export const geslachtNaam = id => geslacht(id) === 'D' ? 'dame' : 'heer';
const afstand = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const hoofd = s => s[0].toUpperCase() + s.slice(1);

// De paal waarop team aanvalt.
export const paalVan = team => ({x: team === 'A' ? VELD.lengte - VELD.paal : VELD.paal, y: VELD.breedte / 2});
// Het strafworppunt bij die paal (2,5 m voor de paal, richting het midden).
export const puntVan = team => ({x: team === 'A' ? VELD.lengte - VELD.paal - VELD.punt : VELD.paal + VELD.punt, y: VELD.breedte / 2});
export const inAanvalsvak = (p, team) => team === 'A' ? p.x > VELD.lengte / 2 : p.x < VELD.lengte / 2;

// Is een schot verdedigd? Alle vier de voorwaarden moeten kloppen, en de verdediger moet van hetzelfde geslacht zijn.
export function verdedigd(actors, schutter, verdediger, {actief = true, kijkt = true} = {}) {
  const team = schutter[0], paal = paalVan(team), a = actors[schutter], v = actors[verdediger];
  const voorwaarden = {
    actief, kijkt,
    arm: afstand(a, v) <= ARM,
    dichter: afstand(v, paal) < afstand(a, paal),
    zelfde: geslacht(schutter) === geslacht(verdediger)
  };
  const vier = voorwaarden.actief && voorwaarden.kijkt && voorwaarden.arm && voorwaarden.dichter;
  return {verdedigd: vier && voorwaarden.zelfde, voorwaarden,
    tekst: !voorwaarden.zelfde ? `${hoofd(geslachtNaam(verdediger))} mag een ${geslachtNaam(schutter)} niet hinderen. Doet hij of zij dat bij een schot, dan krijgt de aanval een strafworp.`
      : vier ? 'Verdedigd: alle vier de voorwaarden kloppen. De schutter mag niet schieten.'
      : 'Niet verdedigd: niet alle vier de voorwaarden kloppen. De schutter mag schieten.'};
}

// Telt een doelpunt? schot: {plek (meter), team, uit: 'spel'|'uitworp'|'spelhervatting'|'vrije worp', verdedigd}
export function doelpuntTelt({plek, team = 'A', uit = 'spel', verdedigd: vd = false}) {
  if (!inAanvalsvak(plek, team)) return {telt: false, tekst: 'Geschoten vanuit het eigen verdedigingsvak: het doelpunt telt niet.'};
  if (uit !== 'spel') return {telt: false, tekst: `Rechtstreeks uit een ${uit} scoren telt niet. Eerst moet een medespeler de bal hebben.`};
  if (vd) return {telt: false, tekst: 'Het schot was verdedigd: het doelpunt telt niet. De verdediging krijgt een spelhervatting.'};
  return {telt: true, tekst: 'Het doelpunt telt.'};
}

// Bal uit. Bij korfbal is de lijn al uit.
export function balUit(p, laatst) {
  const {lengte: L, breedte: W} = VELD;
  if (p.x > 0 && p.x < L && p.y > 0 && p.y < W) return {uit: false, tekst: 'De bal is nog in het veld.'};
  return {uit: true, voor: ander(laatst), tekst: `Uitbal: ${kleurNaam(laatst)} raakte de bal het laatst. ${hoofd(kleurNaam(ander(laatst)))} krijgt een spelhervatting buiten het veld, bij de plek waar de bal uit ging.`};
}

// Welke straf volgt? door: 'aanval' of 'verdediging'. zwaar: opzettelijk of ongecontroleerd contact.
// kans: er gaat een scoringskans verloren. balBijAnder: het andere team heeft de bal nog.
export function sanctie({door, zwaar = false, kans = false, balBijAnder = false}) {
  if (door === 'verdediging' && kans) return {soort: 'strafworp', tekst: 'Er gaat een scoringskans verloren door een overtreding: strafworp, vanaf het strafworppunt op 2,5 meter voor de paal.'};
  if (door === 'verdediging' && zwaar) return {soort: 'vrije worp', tekst: 'Opzettelijke overtreding of ongecontroleerd contact door een verdediger: vrije worp vanaf het strafworppunt.'};
  if (balBijAnder) return {soort: 'doorspelen', tekst: 'Een kleine overtreding, maar het andere team heeft de bal al: doorspelen.'};
  return {soort: 'spelhervatting', tekst: door === 'aanval' ? 'Overtreding van de aanval: spelhervatting voor de verdediging, op de plek van de overtreding.' : 'Kleine overtreding van de verdediging: spelhervatting voor de aanval, op de plek van de overtreding.'};
}

// Na hoeveel doelpunten wisselen de vakken? Na elke twee doelpunten (samen, van beide teams).
export const vakwissel = doelpunten => doelpunten > 0 && doelpunten % 2 === 0;
