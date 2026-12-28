/* Algemene test van de wiskundelabs: elke oefenvraag, elk beeld en elke uitlegstap, zonder browser.
   Alle labs:  node --test bronnen/wiskundelab/tests/oefenen.test.mjs
   Eén lab:    LAB=ruimtelab node --test bronnen/wiskundelab/tests/oefenen.test.mjs   (meer vragen: AANTAL=500) */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import vm from 'node:vm';
const ROOT = new URL('../../../', import.meta.url), lees = p => readFileSync(new URL(p, ROOT), 'utf8');
const LABS = process.env.LAB ? process.env.LAB.split(',') : readdirSync(new URL('bronnen/wiskundelab/labs/', ROOT)).sort();
const AANTAL = +(process.env.AANTAL || 40), FOUT = /NaN|undefined|Infinity|\[object|\bnull\b/, DUBBEL = /− −\s?\d|\+ -|--/;

const T = { window: {} }; vm.runInNewContext(lees('site/onderdelen.js'), T); const TEGELS = T.window.ONDERDELEN;

/** Laadt motor, delen, hulp en lab in een eigen omgeving met een pagina die niets doet. */
export function laadLab(id) {
  const el = () => new Proxy(function () {}, { get: (t, k) => k === Symbol.toPrimitive ? () => '' : k === 'classList' ? { toggle() {}, add() {}, remove() {} } : k === 'dataset' ? {} : k === 'style' ? {} : k in t ? t[k] : (['querySelectorAll'].includes(k) ? () => [] : k === 'innerHTML' || k === 'textContent' || k === 'value' ? '' : k === 'querySelector' || k === 'closest' ? () => el() : () => el()), set: (t, k, v) => { t[k] = v; return true; } });
  const opslag = {}, W = { console, Math, URLSearchParams, setTimeout, clearTimeout, setInterval() {}, clearInterval() {}, requestAnimationFrame() {}, cancelAnimationFrame() {}, performance, matchMedia: () => ({ matches: true, addEventListener() {} }), location: { search: '', hash: '' }, addEventListener() {},
    localStorage: { getItem: k => opslag[k] ?? null, setItem: (k, v) => { opslag[k] = String(v); }, removeItem() {} },
    document: { querySelector: () => el(), querySelectorAll: () => [], getElementById: () => el(), createElement: () => el(), createElementNS: () => el(), addEventListener() {}, body: el(), head: el(), documentElement: el() }, UitlegHulp: { animaties: {}, html: () => '', koppel() {}, hervat: () => null } };
  W.window = W; W.globalThis = W; vm.createContext(W);
  const b = `bronnen/wiskundelab/labs/${id}/`, meta = JSON.parse(lees(b + 'meta.json'));
  vm.runInContext(lees('site/gedeeld/niveau.js'), W); vm.runInContext(lees('site/gedeeld/grafiek.js'), W);
  for (const s of meta.scripts || []) vm.runInContext(lees(new URL(s, new URL('site/wiskunde/', ROOT)).href.replace(ROOT.href, '')), W);
  const delen = (meta.delen || []).map(d => lees(`bronnen/wiskundelab/delen/${d}.js`)).join('\n');
  vm.runInContext(`const LAB_ID='${id}';\n` + lees('bronnen/wiskundelab/motor.js') + '\n' + delen + '\n' + (existsSync(new URL(b + 'hulp.js', ROOT)) ? lees(b + 'hulp.js') : '') + '\n' + lees(b + 'lab.js') + '\nwindow.LAB=LAB;window.getal=getal;window.pastVeld=pastVeld;PROG={};maakNiveaus();window.NIVS=NIVS;window.stapOp=stapOp;', W);
  return { LAB: W.LAB, W, meta };
}
const goedBeeld = (s, waar) => { assert.ok(s && typeof s.svg === 'string' && s.svg.length > 20, `${waar}: leeg beeld`); const m = s.svg.match(FOUT); assert.ok(!m, `${waar}: ${m && s.svg.slice(Math.max(0, m.index - 60), m.index + 40)}`); assert.ok(s.alt, `${waar}: beeld zonder alt`); };
const goedeTekst = (t, waar) => { assert.ok(typeof t === 'string' || typeof t === 'number', `${waar}: geen tekst`); assert.ok(!FOUT.test(String(t)), `${waar}: ${t}`); };

for (const id of LABS) test(id, () => {
  const { LAB, W } = laadLab(id);
  assert.equal(LAB.id, id); assert.equal(new Set(LAB.LEVELS.map(l => l.id)).size, LAB.LEVELS.length, 'dubbel niveau-id');
  goedBeeld(LAB.startBeeld(), 'startbeeld'); LAB.renderVrij();
  for (const w of LAB.WALKS) for (const s of w.s) { goedBeeld(s.sc(), `uitleg ${s.id || s.t}`); goedeTekst(s.p, `uitleg ${s.t}`); }
  const ids = LAB.WALKS.flatMap(w => w.s.map(s => s.id)), VAN = LAB.uitlegNiv || {}, sleutels = (LAB.NIVEAUS || []).map(n => n[0]);
  for (const [n, l] of Object.entries(VAN)) { assert.ok(sleutels.includes(n), `uitlegNiv: niveau ${n} bestaat niet`); l.forEach(i => assert.ok(ids.includes(i), `uitlegNiv: stap ${i} bestaat niet`)); }
  const tegel = TEGELS.find(o => o.bestand === `wiskunde/${id}.html`), typen = { beide: 'vmbo,havo,vwo' }[tegel?.schooltype] || (tegel?.schooltype || '').split('/').join();
  if (tegel && sleutels.length) assert.equal(typen, sleutels.filter(n => !['hoger', 'ho'].includes(n)).join(), 'schooltype van de tegel klopt niet met de niveaus');
  for (const L of LAB.LEVELS) for (let n = 0; n < AANTAL; n++) {
    const v = L.maak(), w = `${id} · ${L.title} · ${v.big}`;
    for (const k of ['tag', 'ask', 'big', 'res']) goedeTekst(v[k], `${w} (${k})`);
    v.cap.forEach(t => goedeTekst(t, w)); assert.ok(v.steps.some(s => !s.tussen), `${w}: alleen tussenstappen`);
    for (let f = 0; f <= v.steps.length; f++) goedBeeld(v.scene(f), `${w} (fase ${f})`);
    for (const s of v.steps) {
      goedeTekst(s.t, w); goedeTekst(s.hint, `${w}: hint`);
      if (s.type === 'keuze') {
        assert.equal(s.opts.filter(o => o.ok).length, 1, `${w}: precies één goede keuze`); assert.ok(s.opts.length > 1 || s.tussen, w);
        assert.equal(new Set(s.opts.map(o => String(o.t))).size, s.opts.length, `${w}: dubbele keuze ${s.opts.map(o => o.t)}`);
        s.opts.forEach(o => { goedeTekst(o.t, w); if (!o.ok && o.f !== undefined) goedeTekst(o.f, w); });
      } else if (s.type === 'getal') {
        goedeTekst(s.uit, `${w}: uit`);
        for (const x of s.velden) {
          const voor = String(x.toon ?? String(Math.round(x.a * 1000) / 1000).replace('.', ',').replace('-', '−'));
          goedeTekst(voor, w); if (voor.startsWith('(')) continue; assert.ok(W.pastVeld(x, voor, W.getal(voor)), `${w}: het voorbeeldantwoord ${voor} wordt niet goedgekeurd bij ${x.l}`);
          if (!x.check) assert.ok(Number.isFinite(x.a), w);
        }
        if (s.velden.length === 1 && s.velden[0].a !== undefined) for (const d of s.diag || []) if (Number.isFinite(d[0])) goedeTekst(d[1], w);
      } else { goedBeeld(s.beeld(s.tk.start), w); goedBeeld(s.beeld(s.tk.doel), w); goedeTekst(s.fout(s.tk.start), w); assert.ok(s.tk.start.join() !== s.tk.doel.join(), `${w}: punt ligt al goed`); }
    }
    if (process.env.TOON && n < 2) console.log(`[${L.title}] ${v.ask} | ${v.big}\n   ` + v.steps.map(s => `${s.t} → ${s.type === 'keuze' ? s.opts.find(o => o.ok).t : s.uit}`).join('\n   '));
    for (const t of [v.ask, v.big, v.res, ...v.steps.map(s => s.uit || '')]) assert.ok(!DUBBEL.test(t), `${w}: dubbel teken in ${t}`);
  }
});
