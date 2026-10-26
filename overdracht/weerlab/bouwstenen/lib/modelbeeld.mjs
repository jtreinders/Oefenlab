/** Alleen uitlezen. Modelpunten worden gekopieerd en ruimtelijk gesorteerd.
 * De bestaande kern geeft T van het pakketje, geen sneeuwvoorraad of afvoer. */
export function modelbeeld(
  resultaat,
  { breedte = 1000, zeeniveau = 350, meterschaal = 0.09 } = {},
) {
  const punten = [...resultaat.punten].sort((a, b) => a.x - b.x);
  return punten.map((p) => ({
    x: (p.x / 50) * breedte,
    y: zeeniveau - p.z * meterschaal,
    z: p.z,
    koud: p.T <= 0 && p.z > 0,
    nat: p.regen > 0.003 && p.x >= 12,
    T: p.T,
    regen: p.regen,
  }));
}
