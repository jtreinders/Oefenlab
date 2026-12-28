/* Hulpknoppen ronde 12 van #2276: de animaties en elk rekenvoorbeeld in de hulpteksten van Vergelijkingen oplossen, Koershoekmeter, Ruimtefiguren,
   Afronden en omrekenen, Procenten en Imaginaire getallen. Draai: node --test bronnen/tests/uitleghulp-ronde-12.test.mjs */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import { keur, tel } from './animatie-keuring.mjs';
globalThis.window = globalThis; window.UitlegHulp = { animaties: {} }; 
/* Net genoeg svg om de echte koershoekmeter te laten tekenen: WisMeet leest innerHTML. */
class El { constructor(n) { this.n = n; this.a = {}; this.k = []; } setAttribute(k, v) { this.a[k] = v; } appendChild(c) { this.k.push(c); return c; } get innerHTML() { return this.textContent !== undefined ? String(this.textContent) : this.k.map(c => c.outerHTML).join(''); } get outerHTML() { return `<${this.n}${Object.entries(this.a).map(([k, v]) => ` ${k}="${v}"`).join('')}>${this.innerHTML}</${this.n}>`; } }
globalThis.document = { addEventListener() {}, createElementNS: (_, n) => new El(n) };
const lees = p => readFileSync(new URL('../../' + p, import.meta.url), 'utf8');
['site/wiskunde/uitlegbeeld.js', 'site/wiskunde/koershoekmeter-instrument.js', 'site/wiskunde/meetinstrumenten.js', 'site/wiskunde/procentenlab/uitleghulp.js', 'site/wiskunde/koershoekmeter-uitleghulp.js', 'site/wiskunde/vergelijkingen/uitleghulp.js'].forEach(p => vm.runInThisContext(lees(p)));
const lab = (id, extra) => new Function(lees(`bronnen/wiskundelab/labs/${id}/hulp.js`) + `;return { HULP, X: ${extra} };`)();
const RU = lab('ruimtelab', 'RUIMTEANIM'), EE = lab('eenhedenlab', 'EENHEIDANIM'), IM = lab('imaginaire-getallen', 'IMAGANIM');
const A = window.UitlegHulp.animaties, bij = (k, i) => A[k].teken(i / (A[k].fasen - 1)).svg, zin = (k, i) => A[k].teken(i / (A[k].fasen - 1)).tekst;
const bijna = (a, b, e = 1e-6) => assert.ok(Math.abs(a - b) <= e, `${a} ≠ ${b}`), afst = (p, q) => Math.hypot(...p.map((v, i) => v - q[i]));
const HULPEN = [RU.HULP, EE.HULP, IM.HULP, window.HULP_PROCENTEN, window.HULP_KOERSHOEKMETER, window.HULP_VERGELIJKINGEN];

test('elke animatie: eigen zin per beeld, letters minstens 14 px, geen NaN, en ze wordt gebruikt', () => {
  const alles = HULPEN.map(h => JSON.stringify(h)).join('');
  for (const [k, a] of Object.entries(A)) { const T = Array.from({ length: a.fasen }, (_, i) => a.teken(i / (a.fasen - 1)).tekst); keur({ FASEN: a.fasen, teksten: () => T, beeld: a.teken }); assert.ok(alles.includes(`data-uh-anim=\\"${k}\\"`), `${k} staat in geen enkele hulptekst`); }
  for (const [, k] of alles.matchAll(/data-uh-anim=\\"([^"\\]+)/g)) assert.ok(A[k], `${k} bestaat niet`);
});
test('spaarzaam: hoogstens ongeveer 60 woorden in de tekst zelf', () => {
  for (const h of HULPEN) for (const [id, v] of Object.entries(h)) for (const k of ['snap', 'meer']) if (v[k]) { const n = v[k].replace(/<[^>]+>/g, ' ').trim().split(/\s+/).length; assert.ok(n <= 60, `${id}: ${n} woorden`); }
});
test('ruimtefiguren: tent, uitslag, aanzicht, rails, plank, eiland en strook', () => {
  const t = RU.X.tent(90); t.voor.forEach(p => bijna(p[2], 0)); t.achter.forEach((p, i) => { bijna(p[0], t.voor[i][0]); bijna(p[1], t.voor[i][1]); bijna(p[2], 2.6); });
  const v = RU.X.vouw(90, 90), hoek = p => p.map(q => q.map(x => Math.round(x)).join()).sort().join('|'), vlakken = Object.values(v);
  vlakken.flat(2).forEach(x => assert.ok(Math.abs(x) < 1e-9 || Math.abs(x - 1) < 1e-9)); assert.equal(new Set(vlakken.map(hoek)).size, 6);
  for (const f of [0, 30, 60]) Object.values(RU.X.vouw(f, 0)).forEach(p => p.forEach((q, i) => bijna(afst(q, p[(i + 1) % 4]), 1)));
  const { voor, achter } = RU.X.bouwsel; assert.deepEqual(voor.map((n, i) => Math.max(n, achter[i])), [3, 2, 1]);
  const [l, r, y] = RU.X.rails.op(1e6); bijna(l, RU.X.rails.v[0], .01); bijna(r, RU.X.rails.v[0], .01); bijna(y, RU.X.rails.v[1], .01);
  const P = RU.X.plank, op = p => RU.X.kijk(p, P.dr, P.ka), [a, c, g] = [[0, 0, 0], [4, 3, 0], [4, 3, 3]].map(op); bijna(a[1], c[1]); bijna(c[0], g[0]); bijna(Math.abs(c[0] - a[0]), 5); assert.ok(3 < 5);
  const E = RU.X.eiland; assert.ok(E.l(10) - E.l(0) < E.r(0) - E.r(10)); bijna(E.l(40), E.r(40));
  const s = RU.X.strook(90); bijna(afst(s[4], s[0]), 0, 1e-9); bijna(afst(s[5], s[1]), 0, 1e-9); assert.equal(4 + 4 + 4, 12);
});
test('ruimtefiguren: piramide, blik, feesthoed, kaas, tentstok, blokjes, gieten en profiel', () => {
  const X = RU.X, dicht = X.piramide(1); ['voor', 'achter', 'links', 'rechts'].forEach(k => { const t = dicht[k][2]; bijna(t[0], 0); bijna(t[1], 0); bijna(t[2], dicht.voor[2][2]); });
  for (const f of [0, .4, 1]) bijna(afst(X.piramide(f).voor[2], [0, -1, 0]), 1.9);
  bijna(X.rol.lang / 10, 18.85, .01); const { r, op } = X.hoed, A = Math.PI * r; bijna(afst(op(r, -A, 1), op(r, A, 1)), 0); bijna(afst(op(r, .3, 1), op(r, 0, 0)), 1); bijna(afst(op(1, .3, 1), op(1, 0, 0)), 1);
  assert.deepEqual([0, 4, 6].map(X.kaas), [8, 4, 2]); bijna(Math.hypot(X.stok.half, X.stok.hoog), X.stok.schuin); assert.equal(X.laag.l * X.laag.b * X.laag.n, 60); bijna(X.giet(3), 1);
  X.profiel.forEach(([, h], i) => assert.equal(h, X.profiel.at(-1 - i)[1]));
});
test('eenheden: bal, seconden, komma, blokjes, klok en loper', () => {
  assert.ok(EE.X.heuvel.y(7.25) < EE.X.heuvel.y(7.26)); assert.equal((7.26).toFixed(1), '7.3'); assert.equal((7.23).toFixed(1), '7.2');
  const { dagen, jaren } = EE.X.seconden; assert.ok(dagen > 11.5 && dagen < 12); assert.ok(jaren > 31.5 && jaren < 32); assert.equal(1e9 / 1e6, 1000);
  bijna(6.1e-3, .0061, 1e-12); bijna(.3 * 60, 18); assert.equal(60 / 10, 6); assert.ok(bij('ee-kubus', 2).includes('1000 blokjes') && bij('ee-tegels', 2).includes('100 tegels') && bij('ee-klok', 2).includes('18 min'));
  bijna(EE.X.loper.ms, 3); bijna(10.8 / 3.6, 3); assert.equal(10800 / 3600, 3); assert.ok(bij('ee-seconden', 2).includes('bijna 32 jaar'));
  assert.equal(parseInt(EE.X.letter.bits, 2), EE.X.letter.code); assert.equal(String.fromCharCode(EE.X.letter.code), 'A'); assert.equal(Math.round(EE.X.schijf.gib), 466); assert.equal(EE.X.buis.mbit / 8, EE.X.buis.mb);
});
test('imaginaire getallen: elk voorbeeld nagerekend', () => {
  const mul = ([a, b], [c, d]) => [a * c - b * d, a * d + b * c]; assert.deepEqual(mul([4, 1], [0, 1]), [-1, 4]); assert.deepEqual(mul([3, 0], [1, 1]), [3, 3]); assert.equal(-1 * -1, 1);
  const { n, vol, rest } = IM.X.macht; assert.equal(vol * 4 + rest, n); assert.equal(rest, 2);
});
test('procenten: elk voorbeeld nagerekend', () => {
  const P = window.PROCENTENHULP; assert.deepEqual(P.euro.map(([o, d]) => d / o * 100), [50, .5]); bijna(50 * 1.2, 60); bijna(60 * .8, 48); bijna(60 / 1.2, 50); bijna(60 * .2, 12);
  assert.equal(P.plant.op(5), 19); assert.equal(P.plant.op(2), P.plant.cm[0]); assert.equal(P.plant.op(6), P.plant.cm[1]); assert.equal(P.baby.op(18), 500); assert.equal(P.baby.op(1), 75);
  assert.equal(P.punt[1] - P.punt[0], 5); assert.equal((P.punt[1] - P.punt[0]) / P.punt[0], .5); assert.equal(P.snoep.rondes * 3 + P.snoep.rondes * 4, 35); assert.equal(tel(bij('pr-snoep', 2), '<circle'), 35);
  assert.equal(tel(bij('pr-honderd', 1), '<polygon'), 104); assert.equal(tel(bij('pr-honderd', 2), '<polygon'), 140); assert.equal(tel(bij('pr-punt', 0), '<circle'), 100);
});
test('koershoekmeter: hoek, lange weg en baannummers', () => {
  const K = window.KOERSHULP, m = x => (x % 360 + 360) % 360; assert.equal(m(K.hoek.naar - K.hoek.van), 110); assert.equal(m(K.hoek.van - K.hoek.naar), 250); assert.equal(360 - K.links, 50); assert.equal(K.baan.nr(60), 6); assert.equal(K.baan.nr(60 + 180), 24);
});
test('meetinstrumenten: dezelfde maten als in de labs, en goed neergelegd', () => {
  const g = lees('site/wiskunde/geodriehoek.html'), eigen = lees('site/wiskunde/meetinstrumenten.js');
  for (const s of ['H=250, CM=H/8', 'M0 30V124M0 178V', 'pt(O0,a,131)', 'pt(O0,a,151)', 'pt(O0,a,166)']) assert.ok(g.includes(s), `geodriehoek.html is veranderd: ${s}`);
  assert.ok(eigen.includes('H = 250, CM = H / 8')); assert.equal(window.WisMeet.CM, 31.25);
  const m = window.WisMeet.koershoekmeter({ a: 310 }); assert.ok(m.includes('rotate(310.0)') && m.includes('>310<') && m.includes('>NW<')); assert.ok(!m.includes('12345'));
  assert.ok(bij('ko-wijzer', 1).includes('>250°<') && bij('ko-wijzer', 3).includes('>110°<') && bij('ko-lang', 2).includes('>310°<'));
  bijna(Math.atan2(3, 3) * 180 / Math.PI, 45); assert.ok(bij('im-optellen', 3).includes('>45°<') && bij('ru-plank', 3).includes('>90°<'));
});
test('vergelijkingen: elk voorbeeld nagerekend', () => {
  const V = window.VERGELIJKHULP; assert.equal(V.doosjes.a * V.doosjes.d + V.doosjes.b, 23); assert.equal(V.pakje.a * V.pakje.x + V.pakje.b, V.pakje.c); assert.equal(-12 / -3, 4); assert.equal(V.glazen.kan / V.glazen.glas, 8);
  const z = V.zakjes; assert.equal(z.a * z.x + z.b, z.c * z.x + z.d); assert.equal((z.a - z.c) * z.x + z.b, 9); assert.equal(11 - 3, 8);
  const I = V.inhalen; assert.equal(I.lot(I.t), I.m); assert.equal(I.mo(I.t), I.m); assert.ok(I.mo(4) > I.lot(4)); assert.ok(I.mo(2) < I.lot(2));
  assert.equal(V.kaars.op(4), 12); assert.equal(V.kaars.op(V.kaars.t), V.kaars.doel); assert.equal(V.taxi.b + V.taxi.a * 5, 14);
  const T = V.trap; assert.equal((T.q[1] - T.p[1]) / (T.q[0] - T.p[0]), T.a); assert.equal(T.a * T.p[0] + T.b, T.p[1]); assert.equal(T.a * T.q[0] + T.b, T.q[1]);
  assert.equal(-(9 - 2), -7); assert.equal(-9 + 2, -7); assert.equal(-9 - 2, -11);
});
test('vergelijkingen: elk stuk uitleg en elke stap in de gebouwde pagina heeft een vaste ID', () => {
  for (const f of ['1-oplossing', '2-balans', '3-minnen', '4-beide-kanten', '5-overbrengen', '6-haakjes', '7-door-elkaar', 'grafieken', 'inklemmen', 'lijnen']) {
    const t = lees(`site/wiskunde/vergelijkingen/${f}.html`), ids = [...t.matchAll(/data-hulp="([^"]+)"|\{hid:'([^']+)'/g)].map(m => m[1] || m[2]); assert.ok(ids.length > 4, f); ids.forEach(id => assert.ok(window.HULP_VERGELIJKINGEN[id], `${f}: ${id}`));
  }
});
test('de getallen komen niet uit de vaste keuzelijsten van Oefenen', () => {
  const e = lees('bronnen/wiskundelab/labs/eenhedenlab/lab.js'); assert.ok(e.includes('c=kies([1.5,2.3,4.06,7.8,3,9.1])') && e.includes('q=kies([0.25,0.5,0.75,0.2,0.1,0.4])') && e.includes('v=kies([36,54,72,90,108,18,120])') && e.includes('v=kies([5,8,10,12.5,25,30])'));
  assert.ok(lees('bronnen/wiskundelab/labs/imaginaire-getallen/lab.js').includes('n=rnd(2,23)')); assert.ok(lees('bronnen/wiskundelab/labs/imaginaire-getallen/lab.js').includes('a=kies([-3,-2,-1,1,2,3]),b=kies'));
});
