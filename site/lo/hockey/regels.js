// Spelregels hockey als rekenregels voor het speelbord.
// Veld 91,4 × 55 m. Blauw (A) verdedigt het doel links en valt aan op het doel rechts. y = 0 is boven in beeld.
// Bron: FIH Rules of Hockey 2026 (internationaal vervangen door de editie 2027 per 1 november 2026, zonder wijziging van de kern van het spel).
export {vrijeLijnen} from '../sportbord.js';

export const VELD = {lengte: 91.4, breedte: 55, paal: 1.83, cirkel: 14.63, drieentwintig: 22.9, stip: 6.4, vijf: 5};
export const ander = t => t === 'A' ? 'B' : 'A';
export const kleurNaam = t => t === 'A' ? 'blauw' : 'oranje';
const hoofd = s => s[0].toUpperCase() + s.slice(1);
const doelX = team => team === 'A' ? 0 : VELD.lengte;

// Afstand tot het doel dat team verdedigt (de lijn tussen de palen).
export function afstandTotDoel(p, team) {
  const my = VELD.breedte / 2, y = Math.min(my + VELD.paal, Math.max(my - VELD.paal, p.y));
  return Math.hypot(p.x - doelX(team), p.y - y);
}
// De cirkel (slagcirkel) voor het doel dat team verdedigt. De lijn hoort bij de cirkel.
export const inCirkel = (p, team) => afstandTotDoel(p, team) <= VELD.cirkel && (team === 'A' ? p.x >= 0 : p.x <= VELD.lengte);
// Het 23-metergebied dat team verdedigt.
export const in23 = (p, team) => team === 'A' ? p.x <= VELD.drieentwintig : p.x >= VELD.lengte - VELD.drieentwintig;

// Telt een doelpunt van team? Alleen als de aanvaller de bal binnen de cirkel speelde.
export function doelpuntTelt(raakplek, team = 'A') {
  const telt = inCirkel(raakplek, ander(team));
  return {telt, tekst: telt ? 'Het doelpunt telt: de bal is binnen de cirkel gespeeld.' : 'Het doelpunt telt niet: de bal is buiten de cirkel gespeeld. De verdediging krijgt een vrije slag.'};
}

// De bal gaat uit. laatst = team dat hem het laatst raakte. opzet: de verdediger speelde hem bewust over de eigen achterlijn.
export function balUit(p, laatst, opzet = false) {
  const {lengte: L, breedte: W} = VELD;
  if (p.x >= 0 && p.x <= L && p.y >= 0 && p.y <= W) return {uit: false, hervatting: 'doorspelen', tekst: 'De bal is nog in het spel.'};
  if (p.y < 0 || p.y > W) return {uit: true, hervatting: 'inslaan', voor: ander(laatst), tekst: `${hoofd(kleurNaam(ander(laatst)))} slaat de bal in op de zijlijn, waar hij uit ging.`};
  const verdediger = p.x < 0 ? 'A' : 'B';
  if (Math.abs(p.y - W / 2) < VELD.paal) return {uit: true, hervatting: 'controle', voor: null, tekst: 'De bal gaat het doel in. Of het telt, hangt af van waar hij gespeeld werd (zie het hulpmiddel Doelpunt).'};
  if (laatst !== verdediger) return {uit: true, hervatting: 'vrije slag', voor: verdediger, tekst: `De aanval speelde de bal over de achterlijn. ${hoofd(kleurNaam(verdediger))} krijgt een vrije slag, binnen 15 meter van de achterlijn.`};
  if (opzet) return {uit: true, hervatting: 'strafcorner', voor: ander(verdediger), tekst: `${hoofd(kleurNaam(verdediger))} speelde de bal bewust over de eigen achterlijn: strafcorner.`};
  return {uit: true, hervatting: 'lange corner', voor: ander(verdediger), tekst: `${hoofd(kleurNaam(verdediger))} speelde de bal per ongeluk over de eigen achterlijn: lange corner. De bal ligt op de 23-meterlijn, in lijn met waar hij uit ging.`};
}

// Een overtreding van de verdediging (team door) op plek p.
// FIH 12.4: strafbal bij een overtreding in de cirkel die waarschijnlijk een doelpunt voorkomt, of bij een opzettelijke
// overtreding in de cirkel tegen een tegenstander die de bal heeft of kan spelen (metBal). Anders in de cirkel: strafcorner (12.3).
export function straf(p, door, {opzet = false, doelVoorkomen = false, metBal = true} = {}) {
  const voor = ander(door);
  if (inCirkel(p, door)) {
    if (doelVoorkomen) return {hervatting: 'strafbal', voor, tekst: `Overtreding in de cirkel die een doelpunt voorkomt: strafbal voor ${kleurNaam(voor)} vanaf de stip op 6,4 meter.`};
    if (opzet && metBal) return {hervatting: 'strafbal', voor, tekst: `Opzettelijke overtreding in de cirkel tegen een speler die de bal heeft of kan spelen: strafbal voor ${kleurNaam(voor)} vanaf de stip op 6,4 meter.`};
    if (opzet) return {hervatting: 'strafcorner', voor, tekst: `Opzettelijke overtreding in de cirkel, maar tegen een speler die de bal niet heeft en niet kan spelen: strafcorner voor ${kleurNaam(voor)}.`};
    return {hervatting: 'strafcorner', voor, tekst: `Onopzettelijke overtreding van de verdediging in de cirkel: strafcorner voor ${kleurNaam(voor)}.`};
  }
  if (in23(p, door) && opzet) return {hervatting: 'strafcorner', voor, tekst: `Opzettelijke overtreding van de verdediging in het 23-metergebied: strafcorner voor ${kleurNaam(voor)}.`};
  return {hervatting: 'vrije slag', voor, tekst: `Vrije slag voor ${kleurNaam(voor)} op de plek van de overtreding. Tegenstanders blijven 5 meter van de bal.`};
}
