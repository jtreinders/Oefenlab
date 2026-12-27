/* Gedeelde keuring voor verklarende animaties bij de hulpknoppen (issue #2266): geldt voor elke module met beeld(t, instelling). */
import assert from 'node:assert/strict';
/** Keurt één animatie: elk stilstaand beeld heeft zijn eigen zin, de zinnen lopen op volgorde, letters zijn minstens 14 px en er staat nergens NaN. */
export function keur(module, inst) {
  const { beeld, teksten, FASEN } = module, T = teksten(inst), n = 400;
  assert.equal(T.length, FASEN); assert.equal(new Set(T).size, FASEN);
  const stil = Array.from({ length: FASEN }, (_, i) => i / (FASEN - 1));
  stil.forEach((t, i) => { for (const d of [-.02, 0, .02]) { const x = Math.max(0, Math.min(1, t + d)); assert.equal(beeld(x, inst).tekst, T[i], `beeld ${i + 1} staat ruim binnen zijn eigen zin (t = ${x})`); } });
  let vorig = 0;
  for (let k = 0; k <= n; k++) {
    const b = beeld(k / n, inst), i = T.indexOf(b.tekst); assert.ok(i >= vorig, 'de zinnen gaan niet terug'); vorig = i;
    assert.ok(b.svg.startsWith('<svg viewBox="0 0 360 ') && b.svg.endsWith('</svg>')); assert.ok(!/NaN|undefined|Infinity/.test(b.svg + b.tekst), `t = ${k / n}`);
    for (const [, px] of b.svg.matchAll(/font-size="([\d.]+)"/g)) assert.ok(+px >= 14, 'letters minstens 14 px');
    assert.equal((b.svg.match(/<g[ >]/g) || []).length, (b.svg.match(/<\/g>/g) || []).length);
  }
}
/** Loopt de tijd langs. */
export const tijden = (n = 200) => Array.from({ length: n + 1 }, (_, i) => i / n);
export const lees = (svg, attribuut) => { const m = svg.match(new RegExp(`${attribuut}[^>]*>([^<]*)<`)); assert.ok(m, attribuut); return m[1]; };
export const tel = (svg, stuk) => svg.split(stuk).length - 1;
