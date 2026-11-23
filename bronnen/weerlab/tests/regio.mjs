// A4b.2 — regionale scènes: contract, eerlijkheid en geografische plausibiliteit. Zonder browser.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {valideerScene, modelInvoer, instelbaar} from '../beeld/scene-contract.mjs';
import {SCENES} from '../beeld/scenes.mjs';
import {REGIOSCENES, _vormen} from '../beeld/regioscenes.mjs';
import {laagPlan} from '../beeld/panorama.mjs';
import {maakHoogteveld} from '../beeld/procedureel.mjs';
import {LOCATIES, locatie} from '../klimaatlocaties.mjs';

const velden = new Map();
const veld = s => { if (!velden.has(s.id)) velden.set(s.id, maakHoogteveld(s.illustratie.geometrie.spec)); return velden.get(s.id); };
const vormen = s => new Set(Object.values(s.illustratie.vegetatie.sprites).map(v => v.vorm));
const n = i => j => ((Math.sin((i * 31 + j) * 12.9898) * 43758.5453) % 1 + 1) % 1;

test('regionale scènes: geldig contract, eigen locatie, geen rekenmodel en geen schuiven', () => {
  assert.ok(REGIOSCENES.length >= 2);
  for (const s of REGIOSCENES) {
    assert.deepEqual(valideerScene(s, LOCATIES), [], s.id);
    assert.equal(SCENES[s.id], s);
    assert.ok(locatie(s.geo.locatie), `${s.id} verwijst naar het register`);
    assert.equal(s.model.koppeling, 'geen');
    assert.equal(modelInvoer(s, {rv: 90, berghoogte: 2000}), null, 'de stuwingsregenkern rekent niet voor deze regio');
    assert.deepEqual(instelbaar(s), {});
    assert.notEqual(s.animatie.weer, 'model');
    assert.match(s.didactiek.afbakening, /niet berekend|niets berekend/);
    assert.equal(s.illustratie.zee.aanwezig, locatie(s.geo.locatie).landschap.kust);
    laagPlan(s);
  }
});

test('Amazone: vlak laagland, grote rivier en meer, regenwoud zonder naaldbomen', () => {
  const s = SCENES.amazone, v = veld(s), {AM, amU} = _vormen;
  let max = 0; for (let i = 0; i < v.z.length; i++) max = Math.max(max, v.z[i]);
  assert.ok(max < 40, `laagland: hoogste tekenwaarde ${max.toFixed(1)}`);
  // De rivier loopt over de hele breedte en ligt het laagst.
  for (let x = 0; x < 1600; x += 50) {
    const d = AM.rivierD(x); assert.ok(s.illustratie.water.plek(x, d), `rivier bij x=${x}`);
    assert.ok(v.punt(x, d).z <= v.punt(x, Math.max(0, d - .2)).z + 1e-6, 'rivier ligt lager dan het bos erachter');
  }
  assert.ok([...Array(400)].some((_, i) => s.illustratie.water.plek(900 + i, .8)?.stijl === 'meer'), 'meer in de uiterwaarden aanwezig');
  const soorten = vormen(s);
  assert.ok(soorten.has('tropen-kroon') && soorten.has('tropen-reus') && soorten.has('palm') && !soorten.has('naald') && !soorten.has('acacia'));
  // Geen bomen in de rivier; het bos is dicht.
  let bomen = 0;
  for (let i = 0; i < 4000; i++) { const x = n(i)(1) * 1600, d = n(i)(2); const k = s.illustratie.vegetatie.kies(x, d, 0, 0, n(i)); if (amU(x, d) < 1) assert.equal(k, null); else if (k) bomen++; }
  assert.ok(bomen > 3000, `dicht bos: ${bomen}`);
  assert.equal(s.animatie.processen.transpiratie.status, 'zoals-getekend');
});

test('Sahara: plateau, tafelbergen en duinen; geen permanent water; planten alleen bij het wadi', () => {
  const s = SCENES.sahara, v = veld(s), {SA, saU, saErg} = _vormen;
  // Plateau achter de rand hoger dan de vlakte ervoor.
  for (let x = 100; x < 1600; x += 150) { const r = SA.rand(x); assert.ok(v.punt(x, r - .05).z > v.punt(x, r + .1).z + 80, `plateaurand bij x=${x}`); }
  // Duinen: grote hoogteverschillen in de zandzee, vlak op de grindvlakte.
  const spreiding = (x0, x1, d) => { const h = []; for (let x = x0; x < x1; x += 5) h.push(v.punt(x, d).z); return Math.max(...h) - Math.min(...h); };
  // Sinds #314 lopen de gevarieerde ruggen bij d=.70 grotendeels langs deze
  // doorsnede (18,26 tekeneenheden). Meet ook dwars op de ruggen; een vlak of
  // verdwenen duinveld moet blijven falen. Dit zijn tekenwaarden, geen meters.
  assert.ok(saErg(1400, .7) > .9, 'doorsnede ligt in de zandzee');
  assert.ok(spreiding(1300, 1600, .7) > 15, 'ook langs de ruggen blijft reliëf aanwezig');
  for (const d of [.65, .72, .75, .8]) {
    const verschil = spreiding(1300, 1600, d);
    assert.ok(verschil > 25, `duinruggen bij diepte ${d}: ${verschil}`);
  }
  assert.ok(spreiding(100, 300, .75) < 15, 'grindvlakte is vlak');
  // Alle oppervlaktewater is een droog bed.
  let wadi = 0;
  for (let x = 0; x < 1600; x += 4) for (let d = 0; d <= 1; d += .02) { const w = s.illustratie.water.plek(x, d); if (w) { wadi++; assert.equal(w.stijl, 'droog'); } }
  assert.ok(wadi > 100);
  const soorten = vormen(s);
  assert.ok(!soorten.has('kroon') && !soorten.has('palm') && !soorten.has('naald'));
  // Bomen staan alleen langs het wadi.
  for (let i = 0; i < 6000; i++) { const x = n(i)(1) * 1600, d = .45 + n(i)(2) * .55; const k = s.illustratie.vegetatie.kies(x, d, 0, 0, n(i)); if (k?.soort === 'acacia') assert.ok(saU(x, d) < 2.4); }
  assert.equal(s.animatie.weer, 'geen');
  assert.equal(s.animatie.processen.afstroming.status, 'zeldzaam');
});

test('Sahara: duinveld heeft gevarieerde ruggen en de wadi blijft droog', () => {
  const s = SCENES.sahara, v = veld(s), {saErg} = _vormen;
  // Hoogteverschillen op meerdere dwarsdoorsneden; geen duinen in de reg.
  const bereik = (a, b, d) => {
    const hoogtes = [];
    for (let x = a; x <= b; x += 10) hoogtes.push(v.punt(x, d).z);
    return Math.max(...hoogtes) - Math.min(...hoogtes);
  };
  assert.ok(bereik(1250, 1590, .72) > 20, 'duinruggen blijven zichtbaar');
  assert.ok(bereik(100, 300, .75) < 15, 'reg blijft overwegend vlak');
  assert.ok(saErg(1400, .72) > .9 && saErg(250, .72) < .01, 'erg geografisch begrensd');
  for (let x = 0; x < 1600; x += 32) {
    for (let d = .3; d <= 1; d += .07) {
      const water = s.illustratie.water.plek(x, d);
      if (water) assert.equal(water.stijl, 'droog', 'wadi is geen permanente rivier');
    }
  }
});

test('Sahara: het wadi is een grillig dal met vlechtende geulen, geen smal pad (#304)', () => {
  const s = SCENES.sahara, v = veld(s), {SA, saU, saGeul, saZijgeul} = _vormen;
  // Dalbodem: breed in de voorgrond en per stuk breder en smaller.
  const breedtes = []; for (let d = .6; d <= 1; d += .02) breedtes.push(SA.wadiB(d));
  assert.ok(Math.max(...breedtes) > 150, `dalbodem voorgrond ${Math.max(...breedtes).toFixed(0)} px`);
  const rel = breedtes.map((b, i) => b / (8 + 230 * Math.min(1, Math.max(0, (.6 + i * .02 - .1) / .9)) ** 1.5));
  assert.ok(Math.max(...rel) - Math.min(...rel) > .3, 'breedte wisselt, niet gelijkmatig');
  // Dalbodem ligt lager dan de vlakte ernaast.
  for (const d of [.7, .85, .95]) { const m = SA.wadiX(d), b = SA.wadiB(d); assert.ok(v.punt(m, d).z < v.punt(m + b * 1.4, d).z, `dal bij d=${d}`); }
  // Vlechtend bed: op een dwarsdoorsnede in de voorgrond liggen ergens twee of meer losse geulen.
  let meerdere = 0;
  for (let d = .55; d <= 1; d += .01) {
    let stukken = 0, in_ = false;
    for (let x = SA.wadiX(d) - SA.wadiB(d); x < SA.wadiX(d) + SA.wadiB(d); x += .5) { const g = s.illustratie.water.plek(x, d); if (g && !in_) stukken++; in_ = !!g; }
    if (stukken >= 2) meerdere++;
  }
  assert.ok(meerdere > 5, `vlechtende geulen op ${meerdere} dwarsdoorsneden`);
  // Geulen liggen binnen de dalbodem; zijgeulen sluiten aan op het dal.
  for (let x = 0; x < 1600; x += 6) for (let d = .2; d <= 1; d += .02) if (s.illustratie.water.plek(x, d)) assert.ok(saU(x, d) <= 1);
  let zij = 0; for (let x = 0; x < 1600; x += 3) for (let d = .4; d <= 1; d += .01) if (saZijgeul(x, d) > 0) { zij++; assert.ok(saU(x, d) < 4); }
  assert.ok(zij > 20, 'zijgeulen aanwezig');
  // Geen planten in de geulen zelf.
  for (let i = 0; i < 6000; i++) { const x = n(i)(1) * 1600, d = .45 + n(i)(2) * .55; if (saU(x, d) < 1 && saGeul(x, d) > 0) assert.equal(s.illustratie.vegetatie.kies(x, d, 0, 0, n(i)), null); }
});

test('regio\'s zijn wezenlijk verschillend, niet alleen anders gekleurd', () => {
  const [a, b] = [SCENES.amazone, SCENES.sahara];
  const va = veld(a), vb = veld(b);
  const top = v => { let m = 0; for (let i = 0; i < v.z.length; i += 7) m = Math.max(m, v.z[i]); return m; };
  assert.ok(top(vb) > 3 * top(va), 'ander reliëf: plateau tegenover laagland');
  assert.notDeepEqual([...vormen(a)].sort(), [...vormen(b)].sort());
  assert.notEqual(a.animatie.weer, b.animatie.weer);
});

test('hoogteveld: voorrand loopt uit naar de bodem en verborgen delen worden herkend', () => {
  for (const s of REGIOSCENES) {
    const v = veld(s);
    for (let x = 0; x < 1600; x += 40) assert.ok(Math.abs(v.punt(x, 1).z) < 1e-6, `${s.id}: voorrand vlak`);
    for (let x = 0; x < 1600; x += 40) assert.ok(v.zichtbaar(x, 1), 'voorste rij altijd zichtbaar');
  }
  // Achter een hoge rand (plateau van voren gezien) is laag terrein verborgen.
  const v = maakHoogteveld({horizon: 500, rijen: 100, hoogte: (x, d) => d > .5 && d < .55 ? 300 : 0});
  assert.equal(v.zichtbaar(800, .3), false); assert.equal(v.zichtbaar(800, .8), true);
});

test('Griekenland: zee links, kustvlakte met olijfgaarden, maquis; beek droog in de zomer, water in de winter', () => {
  const zo = SCENES['griekenland-zomer'], wi = SCENES['griekenland-winter'], {GR, grLand, grBeek} = _vormen;
  assert.equal(zo.geo.locatie, 'griekenland'); assert.equal(wi.geo.locatie, 'griekenland');
  for (let d = .2; d <= 1; d += .1) { assert.ok(zo.illustratie.zee.plek(GR.kustX(d) - 40, d), `zee bij d=${d.toFixed(1)}`); assert.equal(zo.illustratie.zee.plek(GR.kustX(d) + 40, d), null); }
  const v = veld(zo);
  assert.ok(v.punt(1400, .45).z > 150, 'bergen in het binnenland');
  const soorten = vormen(zo);
  for (const s of ['olijf', 'struik', 'cipres']) assert.ok(soorten.has(s), s);
  assert.ok(!soorten.has('kroon') && !soorten.has('palm') && !soorten.has('naald'));
  // Olijven alleen laag op de kustvlakte.
  for (let i = 0; i < 8000; i++) { const x = n(i)(1) * 1600, d = .2 + n(i)(2) * .8, z = v.punt(x, d).z; const k = zo.illustratie.vegetatie.kies(x, d, z, 0, n(i)); if (k?.soort === 'olijf') assert.ok(z < 14 && grLand(x, d) < .5); }
  // Seizoen: zelfde beekbedding; zomer droog, winter water.
  let droog = 0, nat = 0;
  for (let x = 600; x < 1200; x += 2) for (let d = .6; d <= 1; d += .02) { if (grBeek(x, d) < 1) { if (zo.illustratie.water.plek(x, d).stijl === 'droog') droog++; if (!wi.illustratie.water.plek(x, d).stijl) nat++; } }
  assert.ok(droog > 20 && droog === nat);
  assert.equal(zo.animatie.weer, 'geen'); assert.equal(wi.animatie.weer, 'schematisch');
  assert.equal(zo.animatie.processen.neerslag.status, 'seizoensgebonden');
});

test('Canada: veel meren en boreaal naaldbos; winter met ijs, sneeuw en kale berken', () => {
  const zo = SCENES['canada-zomer'], wi = SCENES['canada-winter'], {caMeer} = _vormen;
  let meer = 0, alles = 0;
  for (let x = 0; x < 1600; x += 8) for (let d = .15; d <= 1; d += .02) { alles++; if (caMeer(x, d)) { meer++; assert.equal(wi.illustratie.water.plek(x, d).stijl, 'ijs'); assert.equal(zo.illustratie.water.plek(x, d).stijl, undefined); } }
  assert.ok(meer / alles > .15 && meer / alles < .6, `merenrijk: ${(100 * meer / alles).toFixed(0)}%`);
  assert.ok(veld(zo).z.every(z => z < 60), 'laag, afgerond rotsland');
  const vz = vormen(zo), vw = vormen(wi);
  assert.ok(vz.has('naald') && vz.has('berk') && !vz.has('palm') && !vz.has('kroon') && !vz.has('olijf'));
  assert.ok(vw.has('berk-kaal') && !vw.has('berk'));
  assert.ok(wi.illustratie.vegetatie.sprites.spar.sneeuw > 0 && !zo.illustratie.vegetatie.sprites.spar.sneeuw);
  let spar = 0, berk = 0;
  for (let i = 0; i < 6000; i++) { const k = zo.illustratie.vegetatie.kies(n(i)(1) * 1600, .2 + .8 * n(i)(2), 5, .2, n(i)); if (k?.soort === 'spar') spar++; if (k?.soort === 'berk') berk++; }
  assert.ok(spar > 2 * berk, 'naaldbos overheerst');
  assert.ok(wi.model.ontbreekt.includes('sneeuwvoorraad'), 'sneeuw is getekend, niet berekend');
});

test('Groenland: ijskap zonder water en planten; rotstoppen alleen aan de horizon', () => {
  const s = SCENES.groenland, v = veld(s);
  assert.equal(s.illustratie.water.soort, 'geen'); assert.equal(s.illustratie.vegetatie.soort, 'geen');
  for (const p of ['afstroming', 'infiltratie', 'grondwater', 'transpiratie']) assert.equal(s.animatie.processen[p].status, 'niet-van-toepassing');
  for (let x = 0; x < 1600; x += 20) for (let d = .15; d <= 1; d += .05) assert.ok(v.punt(x, d).z < 25, 'vrijwel vlak op de locatie');
  let top = 0; for (let x = 1100; x < 1500; x += 5) top = Math.max(top, v.punt(x, .05).z);
  assert.ok(top > 40, 'nunatakken aan de horizon');
  assert.match(s.didactiek.afbakening, /ijsrand/);
});

test('seizoensparen: zelfde locatie en reliëf, ander beeld', () => {
  for (const loc of ['griekenland', 'canada']) {
    const [zo, wi] = [SCENES[loc + '-zomer'], SCENES[loc + '-winter']];
    assert.equal(zo.geo.locatie, wi.geo.locatie);
    assert.equal(zo.illustratie.geometrie.spec.hoogte, wi.illustratie.geometrie.spec.hoogte, 'zelfde terrein');
    assert.notDeepEqual(zo.illustratie.lucht.verloop, wi.illustratie.lucht.verloop);
    assert.notEqual(zo.didactiek.afbakening, wi.didactiek.afbakening);
  }
});

test('atlaskoppeling: elke locatie heeft een scène, seizoenen in vaste volgorde, alleen zinvolle lagen', async () => {
  const {scenesVoor} = await import('../beeld/scenes.mjs');
  const {aanwezigeLagen} = await import('../beeld/regiobeeld.mjs');
  const {STATUSTEKST, PROCESNAMEN} = await import('../didactiek/regio.mjs');
  for (const p of LOCATIES) {
    const lijst = scenesVoor(p.id);
    assert.ok(lijst.length >= 1, `${p.id} heeft een landschap`);
    if (lijst.length > 1) assert.deepEqual(lijst.map(s => s.geo.seizoen), ['zomer', 'winter']);
    for (const s of lijst) {
      const lagen = aanwezigeLagen(s).map(l => l.id);
      assert.equal(lagen.includes('zee'), s.illustratie.zee.aanwezig, `${s.id}: zeeschakelaar alleen bij zee`);
      assert.equal(lagen.includes('weer'), s.animatie.wolken.length > 0, `${s.id}: geen wolkenschakelaar zonder wolken`);
      assert.equal(lagen.includes('vegetatie'), s.illustratie.vegetatie.soort !== 'geen');
      for (const id of Object.keys(PROCESNAMEN)) assert.ok(STATUSTEKST[s.animatie.processen[id].status], `${s.id}.${id}`);
    }
  }
  assert.deepEqual(scenesVoor('atlantis'), []);
});
