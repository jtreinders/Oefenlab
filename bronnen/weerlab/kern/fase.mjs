// A4c — energie voor faseovergangen van water (smelten, bevriezen, sublimeren).
// Puur rekenmodel, geen scherm. Eén kilogram en één temperatuur per keer; geen tijd,
// geen straling en geen weer. Bedoeld als bouwsteen voor Groenland en Canada.
import {CONST} from './eenheden.mjs';

export const FASE = Object.freeze({
  Lf: 3.34e5,   // J/kg, smeltwarmte van ijs bij 0 °C (Wallace & Hobbs 2006, tabel 3.1; CRC Handbook)
  cIjs: 2.1e3,  // J/(kg·K), soortelijke warmte van ijs rond 0 °C (2,05–2,11 tussen −20 en 0 °C; CRC Handbook)
  cWater: 4.18e3, // J/(kg·K), soortelijke warmte van vloeibaar water bij 0–20 °C (CRC Handbook)
  Lv: CONST.Lv, // J/kg, verdampingswarmte bij 0 °C (zelfde waarde als de bestaande kern)
  get Ls() { return this.Lv + this.Lf; } // J/kg, sublimatiewarmte ≈ verdampen + smelten
});

const geldig = (v, naam) => { if (!Number.isFinite(v)) throw new RangeError(`${naam} moet een getal zijn`); return v; };

/** Energie (J) om m kg ijs van t °C (≤ 0) op te warmen tot 0 °C en daarna te smelten. */
export function energieSmelten(m, t) {
  geldig(m, 'massa'); geldig(t, 'temperatuur');
  if (m < 0) throw new RangeError('massa kan niet negatief zijn');
  if (t > 0) throw new RangeError('ijs is niet warmer dan 0 °C');
  const opwarmen = m * FASE.cIjs * (0 - t), smelten = m * FASE.Lf;
  return {opwarmen, smelten, totaal: opwarmen + smelten};
}

/**
 * Wat er gebeurt met m kg ijs van t °C als er energie E (J, ≥ 0) bij komt:
 * eerst opwarmen tot 0 °C, dan smelten. Geeft de gesmolten massa en de eindtemperatuur.
 * Energie die overblijft nadat alles gesmolten is, warmt het smeltwater op.
 */
export function smeltMet(m, t, E) {
  geldig(E, 'energie'); if (E < 0) throw new RangeError('energie kan niet negatief zijn');
  const {opwarmen, smelten} = energieSmelten(m, t);
  if (E <= opwarmen) return {gesmolten: 0, ijs: m, eindtemperatuur: m ? t + E / (m * FASE.cIjs) : t, rest: 0};
  if (E <= opwarmen + smelten) { const g = (E - opwarmen) / FASE.Lf; return {gesmolten: g, ijs: m - g, eindtemperatuur: 0, rest: 0}; }
  const over = E - opwarmen - smelten;
  return {gesmolten: m, ijs: 0, eindtemperatuur: m ? over / (m * FASE.cWater) : 0, rest: over};
}

/** Energie (J) om m kg ijs bij 0 °C direct in waterdamp om te zetten (sublimatie). */
export const energieSublimeren = m => geldig(m, 'massa') * FASE.Ls;
