/* Fase 5 van het spel Verkiezingen: regeren.
 * Puur rekenwerk: geen DOM en geen opslag. Werkt op de spelstand s uit model.js.
 *
 * Opbouw van een kabinetsperiode (vereenvoudigd)
 *  1. Prinsjesdag: het kabinet kiest vier begrotingskeuzes (rekenkern van de Rijksbegroting).
 *  2. Eerste wet: door de Tweede Kamer en de Eerste Kamer (die is nog gekozen vóór deze verkiezingen).
 *  3. Provinciale Statenverkiezing halverwege: de kiezers beoordelen het kabinet; daaruit volgt een nieuwe Eerste Kamer.
 *  4. Tweede wet: nu met de nieuwe Eerste Kamer. Geen meerderheid? Dan een novelle (zachtere versie) of intrekken.
 *  5. Een coalitiepartner kan dwarsliggen: toegeven of laten vallen. Te weinig zetels over = kabinet valt.
 * De Eerste Kamer wordt in werkelijkheid gekozen door Provinciale Statenleden (en kiescolleges); het spel rekent
 * die stap in één keer: de stemmen bij de Statenverkiezing bepalen de 75 zetels.
 */
import { THEMAS_HAVO as THEMAS, GROEPEN, uitslag } from './model.js';
import { verdeel } from '../zetels-verdelen/zetels.js';
import { bereken, EU_TEKORT } from '../rijksbegroting/begroting.js';

export const EK_ZETELS = 75;
export const EK_MEERDERHEID = 38;
export const TK_MEERDERHEID = 76;

/* ---------- begroting ---------- */
/* Elke keuze: een begrotingspost (id uit begroting.js), het thema dat erbij hoort,
 * en welke kant van dat thema 'meer' wil (−1 = links/progressief wil meer, +1 = rechts/conservatief wil meer).
 * groepen: kiezersgroepen die het merken als het meer wordt (bij minder merken ze het andersom). */
export const BEGROTINGSKEUZES = [
  { id: 'zorg', naam: 'Zorg', thema: 1, kant: -1, groepen: ['pens', 'zorgw', 'krimp'],
    meer: 'Meer geld voor de zorg: kortere wachtlijsten.', minder: 'Bezuinigen op de zorg: mensen betalen meer zelf.' },
  { id: 'soc', naam: 'Uitkeringen en AOW', thema: 0, kant: -1, groepen: ['uitk', 'pens'],
    meer: 'Uitkeringen en AOW omhoog.', minder: 'Uitkeringen omlaag: werken moet meer lonen.' },
  { id: 'ib', naam: 'Belasting op inkomen', thema: 0, kant: -1, groepen: [], tegen: ['hoog', 'zzp', 'jong'],
    meer: 'Meer belasting op inkomen, vooral hoge inkomens.', minder: 'Minder belasting op inkomen: werkenden houden meer over.' },
  { id: 'justitie', naam: 'Politie en justitie', thema: 4, kant: 1, groepen: ['logi', 'gezin', 'pens'],
    meer: 'Meer politie en snellere rechtszaken.', minder: 'Minder geld voor politie; meer voor preventie via gemeenten.' },
];
export const STAP = 10; // procent meer of minder per keuze

/** Wat zou partij p kiezen? −1 minder, 0 gelijk, +1 meer. */
export function wensBegroting(p, k) {
  const v = p.prog[BEGROTINGSKEUZES[k].thema] * BEGROTINGSKEUZES[k].kant;
  return v >= 1 ? 1 : v <= -1 ? -1 : 0;
}
/** Begroting met de keuzes [-1|0|1, ...] in volgorde van BEGROTINGSKEUZES. */
export function begroting(keuzes) {
  const w = {};
  BEGROTINGSKEUZES.forEach((b, i) => { if (keuzes[i]) w[b.id] = keuzes[i] * STAP; });
  const r = bereken('havo', w);
  return { ...r, tekortPct: Math.max(0, -r.saldoPct), brief: r.teHoogTekort };
}
/** Steun van een partij voor het kabinet (0–100): start bij tevredenheid met het akkoord, ± per begrotingskeuze. */
export function steunNaBegroting(start, p, keuzes) {
  let st = start;
  keuzes.forEach((x, k) => { const w = wensBegroting(p, k); if (x && w) st += x === w ? 5 : -7; });
  return Math.max(0, Math.min(100, st));
}

/* ---------- Kamers en stemmingen ---------- */
/** Eerste Kamer uit stemaandelen (of zetels) via de gewone zetelverdeling, met 75 zetels. */
export function eersteKamer(stemmen) { return verdeel(stemmen, EK_ZETELS).zetels; }

/** Wetsvoorstellen uit het akkoord: de twee thema's met het grootste verschil met 'zoals nu'. */
export function kiesWetten(akkoord, programmaSpeler) {
  const orde = programmaSpeler.map((_, i) => i).sort((a, b) => Math.abs(akkoord[b]) - Math.abs(akkoord[a]) || Math.abs(programmaSpeler[b]) - Math.abs(programmaSpeler[a]));
  return orde.slice(0, 2).map(ti => ({ thema: ti, waarde: akkoord[ti] || Math.sign(programmaSpeler[ti]) || 1, novelle: 0 }));
}
/** Stemt partij p voor? Coalitiepartijen stemmen voor (coalitiediscipline).
 *  Een oppositiepartij stemt voor als de wet dichter bij haar standpunt ligt dan de situatie van nu (0). */
export function stemtVoor(p, wet, inCoalitie) {
  if (inCoalitie) return true;
  const v = p.prog[wet.thema];
  return Math.abs(v - wet.waarde) < Math.abs(v);
}
export function stemming(partijen, zetels, wet, coalitie) {
  let voor = 0;
  const per = partijen.map((p, i) => { const v = stemtVoor(p, wet, coalitie.includes(i)); if (v) voor += zetels[i]; return v; });
  const tot = zetels.reduce((a, b) => a + b, 0);
  return { voor, tegen: tot - voor, aangenomen: voor > tot / 2, per };
}
/** Novelle: de regering past de wet aan, één stap richting 'zoals nu'. Kan niet als de wet al op 0 staat. */
export function novelle(wet) {
  if (wet.waarde === 0) return null;
  return { ...wet, waarde: wet.waarde - Math.sign(wet.waarde), novelle: wet.novelle + 1 };
}
export const wetTitel = w => THEMAS[w.thema].standpunten[w.waarde + 2];

/* ---------- Provinciale Statenverkiezing ---------- */
/** Kiezers beoordelen het kabinet halverwege. Geeft stemmen, nieuwe Eerste Kamer en het verschil per partij.
 *  Regeringspartijen verliezen vaak bij tussentijdse verkiezingen; begrotingskeuzes en een brief uit Brussel tellen mee. */
export function statenverkiezing(s, coalitie, keuzes, brief) {
  const k = structuredClone(s);
  k.partijen.forEach((p, i) => {
    if (!coalitie.includes(i)) return;
    p.vertrouwen -= 0.12 + (brief ? 0.1 : 0);
    keuzes.forEach((x, b) => {
      if (!x) return;
      const B = BEGROTINGSKEUZES[b];
      B.groepen.forEach(g => { p.bonus[g] = (p.bonus[g] || 0) + 0.12 * x; });
      (B.tegen || []).forEach(g => { p.bonus[g] = (p.bonus[g] || 0) - 0.12 * x; });
    });
  });
  const u = uitslag(k);
  return { stemmen: u.stemmen, ek: eersteKamer(u.stemmen), tk: u.zetels };
}

/* ---------- crisis ---------- */
/** De partner met de laagste steun eist iets op het thema waar het akkoord het verst van zijn programma ligt. */
export const CRISIS_GRENS = 65, ERNSTIG = 55;
export function crisis(s, partners, steun, akkoord) {
  if (!partners.length) return null;
  const q = partners.reduce((a, b) => (steun[b] < steun[a] ? b : a));
  if (steun[q] >= CRISIS_GRENS) return null;
  const p = s.partijen[q];
  const ti = p.prog.map((_, i) => i).sort((a, b) => Math.abs(p.prog[b] - akkoord[b]) - Math.abs(p.prog[a] - akkoord[a]))[0];
  if (p.prog[ti] === akkoord[ti]) return null;
  const eis = akkoord[ti] + Math.sign(p.prog[ti] - akkoord[ti]);
  return { partner: q, thema: ti, eis, ernstig: steun[q] < ERNSTIG };
}

/** Kiezersgroepen bij naam (voor de teksten). */
export const groepNaam = id => GROEPEN.find(g => g.id === id)?.naam || id;
export { EU_TEKORT };
