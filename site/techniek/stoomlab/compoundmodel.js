/* Rekenmodel van een compound-stoommachine: twee dubbelwerkende cilinders achter elkaar in de stoomweg (geen DOM).
 * Bouwt op de schuif, zuigerweg en pV-rekenwijze van de gewone stoommachine in kern.js.
 * De hogedrukcilinder heeft de maten uit kern.js; de lagedrukcilinder heeft dezelfde slag en een groter oppervlak.
 * De receiver ertussen is zo ruim dat zijn druk gelijk blijft. Die druk volgt uit de stoombalans.
 */
import * as K from './kern.js';

export const LD_VULLING = .5, KRUK = 90;           // vaste vulling van de lagedrukcilinder; krukken 90° uit elkaar
export const CONDENSOR = {'Condensor (0,2 bar)': .2, 'Buitenlucht (1 bar)': 1};
const vol = (zijde, th) => zijde === 'rechts' ? K.volRechts(th) : K.volLinks(th);
/** Stoom per omwenteling als p·V (bar·L), voor een cilinder met de maten uit kern.js. */
export function stoomPV(s, pin, puit) {
  return [['links', 0], ['rechts', 180]].reduce((som, [z, sh]) => som + pin * vol(z, s.afsluit + sh) - K.druk(z, sh - K.VOORLOOP - .001 + 360, s, pin, puit) * vol(z, sh - K.VOORLOOP), 0);
}
/** Receiverdruk waarbij de lagedrukcilinder evenveel stoom opneemt als de hogedrukcilinder loslaat. */
export function receiverdruk(sH, sL, pk, pc, ratio) {
  let laag = pc, hoog = pk;
  for (let i = 0; i < 60; i++) { const m = (laag + hoog) / 2; if (stoomPV(sH, pk, m) > ratio * stoomPV(sL, m, pc)) laag = m; else hoog = m; }
  return (laag + hoog) / 2;
}
const cache = new Map();
/** Alles wat alleen van de instellingen afhangt, niet van de krukstand. */
export function balans(p) {
  const sleutel = [p.ketel, p.vulling, p.ratio, p.uitlaat].join();
  if (cache.has(sleutel)) return cache.get(sleutel);
  const sH = K.schuif(p.vulling / 100), sL = K.schuif(LD_VULLING), pc = CONDENSOR[p.uitlaat], pr = receiverdruk(sH, sL, p.ketel, pc, p.ratio);
  const arbeidH = K.arbeidStoom(sH.vulling, p.ketel, pr).totaal, arbeidL = p.ratio * K.arbeidStoom(sL.vulling, pr, pc).totaal;
  const T = {ketel: K.kookpunt(p.ketel), receiver: K.kookpunt(pr), uit: K.kookpunt(pc)};
  const uit = {sH, sL, pc, pr, arbeidH, arbeidL, T, swingEen: T.ketel - T.uit, swingH: T.ketel - T.receiver, swingL: T.receiver - T.uit};
  if (cache.size > 40) cache.clear();
  cache.set(sleutel, uit);
  return uit;
}
export function compound(p, t = 0) {
  const b = balans(p), theta = K.mod(t * 360, 360), thetaL = K.mod(theta - KRUK, 360);
  const cil = (s, th, pin, puit) => ({s, theta: th, weg: K.zuigerweg(th) / K.STOOM.S, schuif: K.schuifStand(th, s),
    links: {p: K.druk('links', th, s, pin, puit), fase: K.fase('links', th, s)}, rechts: {p: K.druk('rechts', th, s, pin, puit), fase: K.fase('rechts', th, s)}});
  return {...b, ketel: p.ketel, ratio: p.ratio, theta, H: cil(b.sH, theta, p.ketel, b.pr), L: cil(b.sL, thetaL, b.pr, b.pc),
    vermogenH: b.arbeidH * p.rpm / 60000, vermogenL: b.arbeidL * p.rpm / 60000, vermogen: (b.arbeidH + b.arbeidL) * p.rpm / 60000};
}
/** pV-lus van de linkerkant: punten [volume in L, druk in bar]. */
export const lus = (s, pin, puit, factor = 1) => Array.from({length: 181}, (_, i) => [factor * K.volLinks(i * 2), K.druk('links', i * 2, s, pin, puit)]);
