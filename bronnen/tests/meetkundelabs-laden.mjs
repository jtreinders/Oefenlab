/* Laadt een gebouwd wiskundelab (motor + lab.js) in Node, met net genoeg nep-DOM, en keurt alle vragen, uitlegstappen en hulpteksten.
   Gebruikt door de tests van de labs over driehoeken, vectoren, cirkels, matrices en kegelsneden. */
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import vm from 'node:vm';
import { keur } from './animatie-keuring.mjs';
const WORTEL = new URL('../../', import.meta.url), lees = p => readFileSync(new URL(p, WORTEL), 'utf8');
const el = () => { const e = { dataset: {}, style: {}, classList: { toggle() {}, add() {}, remove() {} }, setAttribute() {}, getAttribute() { return null; }, addEventListener() {}, appendChild() {}, focus() {}, querySelector: () => el(), querySelectorAll: () => [] }; return e; };
export function laad(id, uit = []) {
  const html = lees(`site/wiskunde/${id}.html`), script = html.slice(html.lastIndexOf('<script>') + 8, html.lastIndexOf('</script>'));
  const ctx = { console, URLSearchParams, setTimeout, clearTimeout, location: { search: '' }, localStorage: { getItem: () => null, setItem() {} }, document: { querySelector: () => el(), querySelectorAll: () => [], getElementById: () => el(), createElement: () => el(), addEventListener() {}, head: el(), body: el(), documentElement: el() } };
  ctx.window = ctx; ctx.globalThis = ctx; vm.createContext(ctx);
  for (const s of [...html.matchAll(/<script src="([^"]+)"><\/script>/g)].map(m => m[1])) vm.runInContext(lees('site/wiskunde/' + s), ctx);
  vm.runInContext(script + `\n;globalThis.UIT={LAB,getal,nl,${uit.join(',')}};`, ctx);
  return { ...ctx.UIT, animaties: ctx.UitlegHulp.animaties, html };
}
const schoon = (t, waar) => assert.ok(!/NaN|undefined|Infinity|\[object/.test(String(t)), `${waar}: ${String(t).match(/.{0,60}(NaN|undefined|Infinity|\[object).{0,30}/)?.[0]}`);
export function keurLab({ LAB, getal, animaties }, keren = 150) {
  for (const L of LAB.LEVELS) for (let k = 0; k < keren; k++) {
    const v = L.maak(), waar = `${L.title}: ${v.ask} ${v.big}`; assert.ok(v.steps.some(s => !s.tussen), waar);
    [v.tag, v.ask, v.big, v.res, ...v.cap].forEach(t => { assert.ok(t, waar); schoon(t, waar); });
    if (k < 40) for (let f = 0; f <= v.steps.length; f++) { const s = v.scene(f); schoon(s.svg, waar); assert.ok(s.alt, waar); schoon(s.alt, waar); }
    for (const s of v.steps) {
      schoon(s.hint, waar); assert.ok(s.hint && s.t, waar);
      if (s.type === 'keuze') { assert.equal(s.opts.filter(o => o.ok).length, 1, `${waar} (${s.t}): precies één goed antwoord`); assert.equal(new Set(s.opts.map(o => String(o.t))).size, s.opts.length, `${waar} (${s.t}): dubbele optie ${s.opts.map(o => o.t)}`); s.opts.forEach(o => { schoon(o.t, waar); if (!o.ok) { assert.ok(o.f, `${waar} (${s.t}): fout antwoord zonder uitleg`); schoon(o.f, waar); } }); }
      else if (s.type === 'getal') { assert.ok(s.uit && (s.tip || s.diagFn), `${waar} (${s.t})`); schoon(s.uit, waar); schoon(s.tip, waar); s.velden.forEach(w => { const t = w.toon ?? String(w.a).replace('.', ','); if (w.check) { assert.ok(w.check(t), `${waar}: eigen antwoord ${t} telt niet goed`); return; } assert.ok(Number.isFinite(w.a), `${waar} (${s.t})`); assert.ok(Math.abs(getal(t) - w.a) <= (w.tol ?? .005), `${waar} (${s.t}): ${t} telt niet goed, ${w.a}`); }); }
      else if (s.type === 'teken') { schoon(s.beeld(s.tk.start).svg, waar); assert.notDeepEqual(s.tk.start, s.tk.doel, waar); assert.ok(s.fout(s.tk.start), waar); }
    }
  }
  const ids = LAB.WALKS.flatMap(w => w.s.map(s => s.id)); assert.equal(new Set(ids).size, ids.length);
  for (const w of LAB.WALKS) for (const s of w.s) { const b = s.sc(); schoon(b.svg, s.id); schoon(s.p, s.id); }
  assert.equal(Object.keys(LAB.HULP).filter(k => k !== 'vervolg').sort().join(), [...ids].sort().join());
  const alles = JSON.stringify(LAB.HULP), nodig = [...alles.matchAll(/data-uh-anim=\\"([^"\\]+)/g)].map(m => m[1]);
  nodig.forEach(k => assert.ok(animaties[k], `${k} bestaat niet`));
  for (const [k, a] of Object.entries(animaties)) { assert.ok(nodig.includes(k), `${k} wordt niet gebruikt`); const T = Array.from({ length: a.fasen }, (_, i) => a.teken(i / (a.fasen - 1)).tekst); keur({ FASEN: a.fasen, teksten: () => T, beeld: a.teken }); }
  for (const m of alles.matchAll(/"naar":"([^"?#]+)/g)) assert.ok(existsSync(new URL('site/wiskunde/' + m[1], WORTEL)), m[1]);
}
