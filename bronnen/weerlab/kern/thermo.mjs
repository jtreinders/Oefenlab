// Thermodynamica van vochtige lucht. Pure functies: getal erin, getal eruit.
// Eenheden: temperatuur in °C, hoogte in m, druk in hPa, mengverhouding in g/kg.
import {CONST} from './eenheden.mjs';

const {g, cp, Rd, Lv, eps, p0, H, T0K} = CONST;

/** Verzadigingsdampdruk boven water (hPa), formule van Bolton (1980). */
export function dampdrukVerzadigd(T) {
  return 6.112 * Math.exp(17.67 * T / (T + 243.5));
}

/** Luchtdruk (hPa) op hoogte z (m), vereenvoudigd met vaste schaalhoogte. */
export function luchtdruk(z) {
  return p0 * Math.exp(-z / H);
}

/** Verzadigde mengverhouding (g waterdamp per kg droge lucht). */
export function mengverhoudingVerzadigd(T, z) {
  const e = dampdrukVerzadigd(T);
  return 1000 * eps * e / (luchtdruk(z) - e);
}

/** Relatieve luchtvochtigheid (%) bij mengverhouding r (g/kg). */
export function relatieveVochtigheid(r, T, z) {
  return 100 * r / mengverhoudingVerzadigd(T, z);
}

/** Mengverhouding (g/kg) bij een relatieve luchtvochtigheid (%). */
export function mengverhoudingBijRV(rv, T, z) {
  return rv / 100 * mengverhoudingVerzadigd(T, z);
}

/** Dauwpunt (°C) bij temperatuur T en relatieve luchtvochtigheid rv (%), omgekeerde Bolton. */
export function dauwpunt(T, rv) {
  const e = dampdrukVerzadigd(T) * rv / 100;
  const a = Math.log(e / 6.112);
  return 243.5 * a / (17.67 - a);
}

/** Droogadiabatische temperatuurgradiënt (°C per m). */
export const GRADIENT_DROOG = g / cp;

/** Natadiabatische temperatuurgradiënt (°C per m) bij temperatuur T en hoogte z. */
export function gradientNat(T, z) {
  const TK = T + T0K;
  const r = mengverhoudingVerzadigd(T, z) / 1000;   // kg/kg
  return g * (1 + Lv * r / (Rd * TK)) / (cp + Lv * Lv * r * eps / (Rd * TK * TK));
}
