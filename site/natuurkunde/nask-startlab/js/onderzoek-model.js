// Geometrie in SVG-eenheden; dit zijn virtuele centimeters, geen schermcentimeters.
export const LINE = Object.freeze({ start: 160, end: 440, perCm: 35, rows: [110, 220], tolerance: 0.15 });
export const RESEARCH_STEPS = ['Onderzoeksvraag', 'Voorspelling', 'Werkwijze', 'Waarnemen en meten', 'Resultaten', 'Conclusie'];
export function readNumber(value) {
  const s = String(value).trim();
  return /^\d+(?:[.,]\d+)?$/.test(s) ? Number(s.replace(',', '.')) : NaN;
}
export function lineCheck(value, x, y, row) {
  if (!Number.isInteger(row) || row < 0 || row > 1) return 'row';
  if (Math.abs(x - LINE.start) > 3) return 'zero';
  if (Math.abs(y - (LINE.rows[row] + 4)) > 10) return 'row';
  const n = readNumber(value);
  if (!Number.isFinite(n) || n <= 0) return 'empty';
  return Math.abs(n - (LINE.end - LINE.start) / LINE.perCm) <= LINE.tolerance + 1e-9 ? 'ok' : 'reading';
}
export function temperatureData(water) {
  if (!Number.isInteger(water) || water < 22 || water > 28) throw new RangeError('Lauw water: 22 tot en met 28 °C');
  return { water, leftBefore: 15, rightBefore: 35, leftFeeling: 'warmer dan het koude water', rightFeeling: 'kouder dan het warme water' };
}
// De zesvragenronde levert soms maar één vraag per doel: dat blijft zichtbaar.
export function report12(results) {
  return ['1.2.1', '1.2.2', '1.2.3', '1.2.4'].map(goal => {
    const rows = results.filter(r => r.goals.includes(goal));
    const independent = rows.filter(r => r.independent).length;
    return { goal, total: rows.length, independent };
  });
}
export function evidence12(prior, result) {
  const ids = [...new Set([...(prior?.ids || []), ...(result.independent && result.id ? [result.id] : [])])];
  return { ids, last: result.independent === true };
}
export const secure12 = evidence => (evidence?.ids?.length || 0) >= 2 && evidence.last === true;
