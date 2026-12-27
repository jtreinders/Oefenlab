// Hulpknoppen bij Osmose, Temperatuurregeling, Sluizen en dijken, Bevolking en Rivier, kust, gletsjer en bodem (#2276, ronde 13):
// de animaties, de aansluiting en de getallen in de hulpteksten.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { keur, tel } from './animatie-keuring.mjs';
globalThis.window = globalThis; window.UitlegHulp = { animaties: {} };
const SITE = '../../site/', lees = p => readFileSync(new URL(SITE + p, import.meta.url), 'utf8');
for (const f of ['hulpbeeld.js', 'osmose/hulpbeelden.js', 'osmose/uitleghulp.js', 'ademhaling/temperatuur-hulpbeelden.js', 'ademhaling/temperatuur-uitleghulp.js']) await import(`${SITE}biologie/${f}`);
const aard = async map => (await import(`${SITE}aardrijkskunde/${map}/uitleghulp.js`)).HULP;
const LABS = { osmose: window.HULP_OSMOSE, temp: window.HULP_TEMPERATUUR, waterbouw: await aard('waterbouwlab'), bevolking: await aard('bevolkingslab'), verdieping: await aard('verdieping') };
const A = window.UitlegHulp.animaties, kaal = s => s.replace(/<[^>]+>/g, ' ');
const teksten = H => Object.entries(H).filter(([k]) => k !== 'vervolg').flatMap(([k, h]) => ['snap', 'meer'].filter(s => h[s]).map(s => [k, s, h[s]]));
const stil = (naam, i) => A[naam].teken(i / (A[naam].fasen - 1));

test('elke animatie: één zin per beeld, leesbare letters, geen NaN', () => {
  for (const [naam, a] of Object.entries(A)) { try { keur({ beeld: t => a.teken(t), teksten: () => a.teksten, FASEN: a.fasen }); } catch (e) { e.message = `${naam}: ${e.message}`; throw e; } }
});
test('elke animatie wordt gebruikt, en alleen door haar eigen lab', () => {
  const gebruikt = new Set(); for (const [lab, H] of Object.entries(LABS)) for (const [k, , t] of teksten(H)) for (const [, n] of t.matchAll(/data-uh-anim="([^"]+)"/g)) { assert.ok(n.startsWith(lab + '-'), `${k}: ${n}`); gebruikt.add(n); }
  assert.deepEqual([...gebruikt].sort(), Object.keys(A).sort());
});
test('de hulp is kort en noemt geen boek of hoofdstuk', () => {
  for (const H of Object.values(LABS)) for (const [k, s, t] of teksten(H)) { const n = kaal(t).split(/\s+/).filter(Boolean).length; assert.ok(n <= 75, `${k} ${s}: ${n} woorden`); assert.doesNotMatch(kaal(t), /hoofdstuk|je boek|#ISSUE|undefined/i); }
});
test('Winkel: netto is erin min eruit, en alle mensen staan er nog', () => {
  for (const [naam, som] of [['osmose-winkel', '5 − 3 = 2'], ['osmose-evenveel', '4 − 4 = 0']]) { const { erin, eruit } = A[naam].model; assert.ok(stil(naam, 2).svg.includes(som)); assert.ok(A[naam].teksten[2].includes(som)); for (const i of [0, 1, 2]) assert.equal(tel(stil(naam, i).svg, '<circle'), erin + eruit); }
});
test('Limonade: evenveel scheppen, half zo veel water, dubbele concentratie', () => {
  const { scheppen, liters } = A['osmose-limonade'].model; assert.deepEqual(liters.map(l => scheppen / l), [2, 4]); assert.ok(stil('osmose-limonade', 0).svg.includes('2 per liter') && stil('osmose-limonade', 2).svg.includes('4 per liter'));
});
test('Waterpotentiaal: de som klopt en de getallen komen niet uit de oefenvragen', () => {
  const { hoog, laag, stof, druk } = A['osmose-ladder'].model; assert.ok(Math.abs(stof + druk - hoog) < 1e-9); assert.ok(hoog > laag); assert.match(A['osmose-ladder-druk'].teksten[2], /−0,9 \+ 0,6 = −0,3/);
  for (const c of [200, 300, 400, 500, 600]) { const psi = -c * 8.314 * 293.15 / 1e6; for (const v of [hoog, laag, stof]) assert.ok(Math.abs(v - psi) > .02, `ψs van ${c} mOsm/L is ${psi.toFixed(2)}`); }
});
test('Temperatuur: vier druppels nemen vier van de acht bolletjes mee; thee en was kloppen met het beeld', () => {
  const m = A['temp-nat'].model; assert.ok(stil('temp-nat', 2).svg.includes(`warmte in de huid: ${m.warmte - m.druppels}`)); const T = A['temp-thermos'].model; assert.ok(T.begin > T.kan && T.kan > T.kop); assert.ok(stil('temp-thermos', 2).svg.includes(`${T.kop} °C`));
  const f = A['temp-fiets'].model.uit; assert.equal(f(0), 0); assert.equal(f(3), 0); assert.ok(f(1) > f(2)); const { streef, kern } = A['temp-koorts'].model; assert.ok(streef[1] > kern[1] && streef[2] === kern[2] && streef[3] < kern[3]);
});
test('Sluisdeur: ongeveer 45.000 kilo, negen olifanten van 5000 kilo', () => {
  const d = A['waterbouw-olifanten'].model; assert.equal(d.kilo, 45000); assert.equal(d.aantal, 9); assert.equal(tel(stil('waterbouw-olifanten', 1).svg, 'translate(') , 9);
});
test('Verhang: hoogteverschil gedeeld door weg, met andere getallen dan in de oefenvraag', () => {
  const { hoogte, wegen } = A['waterbouw-glijbaan'].model; assert.deepEqual(wegen.map(w => hoogte / w), [.5, .25]); const s = stil('waterbouw-glijbaan', 2).svg; assert.ok(s.includes('2 : 4 = 0,5') && s.includes('2 : 8 = 0,25'));
});
test('Boot: eerst schep je meer dan er binnenkomt, daarna minder', () => { const { schep, lek } = A['waterbouw-boot'].model; assert.ok(lek[0] < schep && lek[1] > schep); assert.ok(stil('waterbouw-boot', 3).svg.includes('7 − 4 = 3 blijft')); });
test('Slang: het water is op tussen de emmers verdeeld en er verdwijnt niets', () => { const { links, rechts } = A['waterbouw-slang'].model; assert.equal(links[0] + rechts[0], links[1] + rechts[1]); assert.equal(links[1], rechts[1]); });
test('Bevolking: 3 + 4 = 7 procent, en het aandeel daalt van 25 naar 20 procent', () => {
  const s = stil('bevolking-honderd', 2).svg; assert.equal(tel(s, '<circle'), 100); assert.equal(tel(s, 'fill="#39768c" stroke'), 3); assert.equal(tel(s, 'fill="#c98fa9"'), 4);
  const { totaal, bril } = A['bevolking-klas'].model; assert.deepEqual(totaal.map((t, i) => bril[i] / t), [.25, .2]); assert.equal(tel(stil('bevolking-klas', 0).svg, 'fill="#f4b03c"'), 5); assert.equal(tel(stil('bevolking-klas', 2).svg, 'fill="#f4b03c"'), 6);
  const g = A['bevolking-klasfoto']; assert.equal(tel(stil('bevolking-klasfoto', 0).svg, 'fill="#f4b03c"'), g.model.begin); assert.equal(tel(stil('bevolking-klasfoto', 1).svg, 'fill="#f4b03c"'), g.model.later);
  const { begin, weken, per } = A['bevolking-sparen'].model; assert.deepEqual(per.map(p => begin + weken * p), [100, 130]);
});
test('Draaimolen: de vriend draait naar links, de bal komt dus rechts van hem aan', () => { const { hoek } = A['verdieping-draaimolen'].model; assert.ok(hoek > 20 && hoek < 90); assert.match(A['verdieping-draaimolen'].teksten[2], /rechts/); });
test('Deken: aan het eind gaat er weer evenveel weg als erbij komt, bij een hogere temperatuur', () => { const { erbij, eraf, graden } = A['verdieping-deken'].model; assert.equal(eraf[0], erbij); assert.equal(eraf[3], erbij); assert.ok(eraf[1] < eraf[2] && eraf[2] < erbij && graden[3] > graden[0]); });
test('Zigzag: elke keer schuin omhoog en recht terug', () => { const z = A['verdieping-zigzag'].model; assert.equal(z[1][0], z[2][0]); assert.equal(z[2][1], z[0][1]); assert.ok(z[1][0] > z[0][0] && z[3][0] > z[2][0]); });
test('Loopband: het ijs schuift altijd vooruit, terwijl het eindpunt teruggaat', () => { const { eind, schuif } = A['verdieping-loopband'].model; for (let p = 0; p < 3; p += .1) assert.ok(schuif(p + .1) > schuif(p) && eind(p + .1) <= eind(p) + 1e-9); assert.ok(eind(3) < eind(0)); });
test('alle labs zetten de knoppen onder de stap, lezen hervat() één keer en stoppen het afspelen', () => {
  for (const p of ['biologie/osmose/osmose.js', 'biologie/biologie-proeven/hulpknoppen.js', 'aardrijkskunde/waterbouwlab/app.js', 'aardrijkskunde/bevolkingslab/app.js', 'aardrijkskunde/verdieping/app.js']) { const s = lees(p); assert.equal(tel(s, 'UitlegHulp.hervat()'), 1, p); assert.equal(tel(s, 'UitlegHulp.koppel('), 1, p); assert.ok(s.includes('.uh-knop'), p); }
});
test('koorts: rillen staat er alleen als de kern onder de streefwaarde ligt', () => {
  for (let t = 0; t <= 1; t += .005) { const s = A['temp-koorts'].teken(t).svg, g = w => +s.match(new RegExp(`${w} (\\d+) °C`))[1]; assert.ok(!s.includes('>rillen<') || g('kern') < g('streef')); assert.ok(!s.includes('>zweten<') || g('kern') > g('streef')); }
});
