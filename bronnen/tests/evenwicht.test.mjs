// Tests voor het rekenmodel van Chemisch evenwicht (site/scheikunde/evenwicht/model.js)
// Draaien: node --test bronnen/tests/evenwicht.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import * as M from '../../site/scheikunde/evenwicht/model.js';

const zaad = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
const dichtbij = (a, b, rel = 0.01) => assert.ok(Math.abs(a - b) <= Math.abs(b) * rel, `${a} ≉ ${b}`);

test('K uit de tabelwaarden: NO₂/N₂O₄ bij 25 °C ≈ 167 L/mol, HI bij 698 K = 54', () => {
  dichtbij(M.K(M.REACTIES.no2, 298.15), 167.3, 0.01);
  dichtbij(M.K(M.REACTIES.hi, 698.15), 54, 1e-9);
  assert.equal(M.K(M.REACTIES.fescn), 300);
});

test("van 't Hoff: exotherm → K kleiner bij hogere temperatuur", () => {
  const r = M.REACTIES.no2;
  assert.ok(M.K(r, M.kelvin(100)) < M.K(r, M.kelvin(50)));
  assert.ok(M.K(M.REACTIES.hi, M.kelvin(500)) < M.K(M.REACTIES.hi, M.kelvin(350)));
});

test('evenwicht(): Q = K, en atomen blijven behouden', () => {
  for (const id of ['no2', 'hi', 'fescn']) {
    const r = M.REACTIES[id], T = r.T ? M.kelvin(r.T.start) : r.Tref;
    const ev = M.evenwicht(r, {...r.start}, r.V0, T);
    dichtbij(M.Q(r, ev, r.V0), M.K(r, T), 1e-6);
  }
  const ev = M.evenwicht(M.REACTIES.no2, {no2: 30, n2o4: 0}, 1, M.kelvin(50));
  dichtbij(ev.no2 + 2 * ev.n2o4, 30, 1e-9);
});

test('van links of van rechts: hetzelfde evenwicht', () => {
  const r = M.REACTIES.hi, T = 698.15;
  const a = M.evenwicht(r, {h2: 20, i2: 20, hi: 0}, 1, T), b = M.evenwicht(r, {h2: 0, i2: 0, hi: 40}, 1, T);
  dichtbij(a.hi, b.hi, 1e-6);
});

test('simulatie: het gemiddelde ligt dicht bij het berekende evenwicht en heen ≈ terug', () => {
  for (const id of ['no2', 'hi', 'fescn']) {
    const s = new M.Sim(id, {}, zaad(7)), r = s.r;
    const ev = M.evenwicht(r, {...r.start}, s.V, s.T), soort = r.rechts[0][0];
    let som = 0, n = 0, h = 0, t = 0;
    for (let i = 0; i < 12000; i++) { const e = s.stap(0.05); if (s.t > 40) { som += s.a[soort]; n++; h += e.heen; t += e.terug; } }
    const gem = som / n;
    assert.ok(Math.abs(gem - ev[soort]) < Math.max(1.5, ev[soort] * 0.12), `${id}: gemiddeld ${gem.toFixed(2)}, verwacht ${ev[soort].toFixed(2)}`);
    assert.ok(Math.abs(h - t) <= 3, `${id}: heen ${h}, terug ${t}`);
    for (const v of Object.values(s.a)) assert.ok(v >= 0);
  }
});

test('richting(): Q < K → rechts, Q > K → links', () => {
  assert.equal(M.richting(1, 10), 'rechts');
  assert.equal(M.richting(10, 1), 'links');
  assert.equal(M.richting(5, 5), 'geen');
});

test('Le Chatelier: de antwoorden bij de verstoringen kloppen met Q en K', () => {
  for (const [id, lijst] of Object.entries(M.VERSTORINGEN)) {
    const r = M.REACTIES[id], T0 = r.T ? M.kelvin(r.T.start) : r.Tref;
    const ev = M.evenwicht(r, {...r.start}, r.V0, T0);
    for (const v of lijst) {
      let a = {...ev}, V = r.V0, T = T0;
      if (v.soort === 'conc') a[v.stof] = Math.max(0, a[v.stof] + v.d);
      if (v.soort === 'volume') V = v.V;
      if (v.soort === 'temp') T = T0 + v.dT;
      const d = Math.log(M.Q(r, a, V) / M.K(r, T));
      const verwacht = Math.abs(d) < 1e-9 ? 'geen' : d < 0 ? 'rechts' : 'links';
      assert.equal(verwacht, v.antwoord, `${id} ${v.id}`);
    }
  }
});

test('getallen lezen en schrijven (Nederlandse notatie)', () => {
  assert.equal(M.leesGetal('1,7e-5'), 1.7e-5);
  assert.equal(M.leesGetal('1,7 × 10^-5'), 1.7e-5);
  assert.equal(M.leesGetal('1,7·10⁻⁵'), 1.7e-5);
  assert.equal(M.leesGetal('1.7*10^(-5)'), 1.7e-5);
  assert.equal(M.leesGetal('-12,5'), -12.5);
  assert.ok(Number.isNaN(M.leesGetal('abc')));
  assert.equal(M.fmt(0.0123, 2), '0,012');
  assert.equal(M.fmt(1.7e-5, 2), '1,7 × 10⁻⁵');
  assert.equal(M.fmt(2.5e6, 2), '2,5 × 10⁶');
  assert.equal(M.fmt(9.99e-5, 2), '1 × 10⁻⁴');
});

test('evenwichtsvoorwaarde: vaste stoffen en water (l) vallen weg, machten kloppen', () => {
  const byId = id => M.DATABANK.find(d => d.id === id);
  assert.equal(M.uitdrukkingTekst(M.voorwaarde(byId('nh3'))), 'K = [NH₃]² / ([N₂] · [H₂]³)');
  assert.equal(M.uitdrukkingTekst(M.voorwaarde(byId('caco3'))), 'K = [CO₂]');
  assert.equal(M.uitdrukkingTekst(M.voorwaarde(byId('agcl'))), 'K = [Ag⁺] · [Cl⁻]');
  assert.equal(M.uitdrukkingTekst(M.voorwaarde(byId('hac'))), 'K = [CH₃COO⁻] · [H₃O⁺] / [CH₃COOH]');
  assert.equal(M.uitdrukkingTekst(M.voorwaarde(byId('wgs'))), 'K = [CO₂] · [H₂] / ([CO] · [H₂O])');
});

test('generatoren: elke vraag heeft precies één goede keuze en een eindig antwoord', () => {
  const rng = zaad(3);
  for (let i = 0; i < 300; i++) {
    const v = M.genVoorwaarde(rng);
    assert.equal(v.opties.filter(o => o.goed).length, 1);
    assert.ok(v.opties.length >= 2);
    const teksten = v.opties.map(o => M.uitdrukkingTekst(o.u) + (o.u.maal ? 'm' : '') + (o.u.som ? 's' : ''));
    assert.equal(new Set(teksten).size, teksten.length, 'geen dubbele opties');
    const k = M.genKRekenen(rng); assert.ok(Number.isFinite(k.K) && k.K > 0);
    const t = M.genTabel(rng); assert.ok(Number.isFinite(t.K) && t.K > 0);
    for (const n of Object.values(t.ev)) assert.ok(n > 0, 'alle hoeveelheden bij evenwicht positief');
    const q = M.genQ(rng); assert.ok(q.Q !== q.Kgeg);
    const g = M.genDG(rng); dichtbij(g.dG * 1000, -M.R * g.T * Math.log(g.K), 1e-9);
    const h = M.genVantHoff(rng); assert.ok(Number.isFinite(h.K2) && h.K2 > 0);
  }
});

test('reactietabel: K uit de tabel klopt met de concentraties', () => {
  const rng = zaad(11);
  for (let i = 0; i < 100; i++) {
    const t = M.genTabel(rng);
    for (const [f, , c] of t.rx.links) dichtbij(t.begin[f] - t.ev[f], c * t.x, 1e-6);
    const cc = Object.fromEntries(Object.entries(t.ev).map(([f, n]) => [f, n / t.V]));
    dichtbij(M.rekenK(t.u, cc), t.K, 1e-9);
  }
});

test('evenwichtsbeschouwing: de regels kloppen met hoe Q verandert (alle reacties uit de databank)', () => {
  const rng = zaad(5);
  for (const rx of M.DATABANK) {
    const u = M.voorwaarde(rx), c = {};
    for (const s of [...rx.links, ...rx.rechts]) if (M.telt(s)) c[s[0]] = 0.1 + rng();
    const q = cc => M.rekenK(u, cc);
    const verschil = cc => Math.log(q(cc) / q(c));
    const verwacht = d => Math.abs(d) < 1e-9 ? 'geen' : d < 0 ? 'rechts' : 'links';
    for (const s of [...rx.links, ...rx.rechts]) {
      if (s[0] === 'H₂O' && s[1] === 'l') continue;
      const plus = {...c}, min = {...c};
      if (M.telt(s)) { plus[s[0]] *= 1.5; min[s[0]] *= 0.5; }
      assert.equal(M.regelRichting(rx, {soort: 'plus', stof: s[0]}), verwacht(verschil(plus)), `${rx.id} + ${s[0]}`);
      if (M.telt(s)) assert.equal(M.regelRichting(rx, {soort: 'min', stof: s[0]}), verwacht(verschil(min)), `${rx.id} − ${s[0]}`);
    }
    const schaal = (f, fase) => Object.fromEntries(Object.entries(c).map(([k, v]) => [k, [...rx.links, ...rx.rechts].find(s => s[0] === k)[1] === fase ? v * f : v]));
    if ([...rx.links, ...rx.rechts].some(s => s[1] === 'g')) {
      assert.equal(M.regelRichting(rx, {soort: 'volume', kleiner: true}), verwacht(verschil(schaal(2, 'g'))), `${rx.id} volume kleiner`);
      assert.equal(M.regelRichting(rx, {soort: 'volume', kleiner: false}), verwacht(verschil(schaal(0.5, 'g'))), `${rx.id} volume groter`);
    }
    if ([...rx.links, ...rx.rechts].some(s => s[1] === 'aq')) assert.equal(M.regelRichting(rx, {soort: 'verdun'}), verwacht(verschil(schaal(0.5, 'aq'))), `${rx.id} verdunnen`);
    if (rx.dE !== undefined) {
      assert.equal(M.regelRichting(rx, {soort: 'temp', hoger: true}), rx.dE > 0 ? 'rechts' : 'links', `${rx.id} warmer`);
      assert.equal(M.regelRichting(rx, {soort: 'temp', hoger: false}), rx.dE > 0 ? 'links' : 'rechts', `${rx.id} kouder`);
    }
    assert.equal(M.regelRichting(rx, {soort: 'kat'}), 'geen');
  }
});

test('Ks: antwoorden kloppen met de evenwichtsvoorwaarde', () => {
  const rng = zaad(17);
  for (let i = 0; i < 200; i++) {
    const g = M.genKs(rng), z = g.z;
    if (g.vorm === 'zuiver') { const x = g.antwoord; dichtbij(x * (z.b * x) ** z.b, z.Ks, 1e-9); }
    if (g.vorm === 'ion') dichtbij(g.antwoord * g.c ** z.b, z.Ks, 1e-9);
    if (g.vorm === 'terug') dichtbij(g.antwoord, g.x * (z.b * g.x) ** z.b, 1e-9);
    assert.ok(g.antwoord > 0);
  }
  dichtbij(M.genKs(() => 0).antwoord, Math.sqrt(1.1e-10), 1e-9); // BaSO₄ in zuiver water
});

test('Kv en ligging', () => {
  const rng = zaad(23);
  for (let i = 0; i < 100; i++) {
    const g = M.genKv(rng); assert.ok(g.antwoord > 0 && Number.isFinite(g.antwoord));
    if (g.c2) dichtbij(g.antwoord, g.c2 / g.c1, 1e-9); else dichtbij(g.antwoord, g.Kv * g.c1, 1e-9);
    const l = M.genLigging(rng); assert.equal(l.antwoord, l.K > 1 ? 'rechts' : 'links');
    const b = M.genBeschouwing(rng); assert.ok(['rechts', 'links', 'geen'].includes(b.v.antwoord));
  }
});

test('reactiesnelheden: bij evenwicht is s→ gelijk aan s←', () => {
  for (const id of ['no2', 'hi', 'fescn']) {
    const r = M.REACTIES[id], T = r.T ? M.kelvin(r.T.start) : r.Tref, ev = M.evenwicht(r, {...r.start}, r.V0, T);
    const s = M.snelheden(r, ev, r.V0, T, false); dichtbij(s.heen, s.terug, 1e-6);
    const k = M.snelheden(r, ev, r.V0, T, true); dichtbij(k.heen, 4 * s.heen, 1e-9);
  }
});

test('Toetslab-bank evenwicht: rekenantwoorden onafhankelijk nagerekend', async () => {
  const fs = await import('node:fs'), vm = await import('node:vm');
  let bank; const ctx = {TOETSLAB: {add: b => { bank = b; }}};
  vm.createContext(ctx); vm.runInContext(fs.readFileSync(new URL('../../site/toetslab/banken/evenwicht.vragen.js', import.meta.url), 'utf8'), ctx);
  const na = {
    ev09: 0.15 ** 2 / (0.02 * 0.02), ev10: 1.2 ** 2 / (0.4 ** 2 * 0.2), ev13: Math.sqrt(0.04 * 0.5),
    ev14: 0.8 ** 2 / (0.1 * 0.1), ev15: 1.0 - 0.40 / 2, ev16: 0.4 ** 2 / (0.8 * 2.4 ** 3), ev17: 2 * 0.30,
    ev18: (1.0 / 5 * 1.0 / 5) / (0.5 / 5 * 0.5 / 5), ev20: Math.sqrt(1.1e-10) / 1e-5, ev21: 1.8e-10 / 0.10 / 1e-9, ev22: 0.83 * 0.040,
  };
  const getallen = bank.vragen.filter(q => q.type === 'getal');
  assert.equal(JSON.stringify(getallen.map(q => q.id).sort()), JSON.stringify(Object.keys(na).sort()));
  for (const q of getallen) assert.ok(Math.abs(q.a - na[q.id]) <= Math.abs(na[q.id]) * 0.005, `${q.id}: ${q.a} ≠ ${na[q.id]}`);
});

test('uitleg volume: directe Q-factoren en herstel volgen het bestaande rekenmodel', () => {
  for (const [id, factor, verschuiving] of [['no2', .5, 'rechts'], ['hi', 1, 'geen']]) {
    const r = M.REACTIES[id], T = M.kelvin(r.T.start);
    const voor = M.evenwicht(r, {...r.start}, r.V0, T), KK = M.K(r, T);
    dichtbij(M.Q(r, voor, r.V0), KK, 1e-6);
    dichtbij(M.Q(r, voor, r.V0 / 2) / KK, factor, 1e-6);
    dichtbij(M.Q(r, voor, r.V0 * 2) / KK, 1/factor, 1e-6);
    assert.equal(M.richting(M.Q(r, voor, r.V0/2), KK), verschuiving);
    const na = M.evenwicht(r, {...voor}, r.V0/2, T);
    dichtbij(M.Q(r, na, r.V0/2), KK, 1e-6);
    if(id==='no2')assert.ok(na.n2o4>voor.n2o4);
    else for(const stof of M.stoffenVan(r)) dichtbij(na[stof],voor[stof],1e-6);
  }
});
test('uitleg volume: alleen de twee gasstappen tonen de blijvende breuk en zelfcheck', async()=>{
  const {readFileSync}=await import('node:fs');
  const app=readFileSync(new URL('../../site/scheikunde/evenwicht/app.js',import.meta.url),'utf8');
  const src=app.slice(app.indexOf('const WALK = ['),app.indexOf("document.addEventListener('keydown', e => {",app.indexOf('const WALK = [')));
  const nodes=new Map();
  const $=s=>{if(!nodes.has(s))nodes.set(s,{innerHTML:'',querySelectorAll:()=>[]});return nodes.get(s);};
  const {runInNewContext}=await import('node:vm');
  const {HULP}=await import('../../site/scheikunde/evenwicht/uitleghulp.js');
  const context={window:{},document:{getElementById:()=>({}),addEventListener:()=>{},querySelectorAll:()=>[]},addEventListener:()=>{}};
  runInNewContext(readFileSync(new URL('../../site/gedeeld/uitleghulp.js',import.meta.url),'utf8'),context);
  const UitlegHulp=context.window.UitlegHulp;
  const run=new Function('$','esc','uHTML','NIVEAUS','Niveau','NIV','UitlegHulp','HULP',src+'\nreturn {walk, volumeBreuk, toon:i=>{W=i;renderUitleg();return $("#left").innerHTML;}};');
  for(const niv of ['havo','hbo']){
    const o=run($,String,()=>'',[],{label:()=>''},niv,UitlegHulp,HULP);
    const steps=o.walk();
    for(let i=0;i<steps.length;i++){
      const w=steps[i], html=o.toon(i);
      if(w.id==='no2'&&w.v?.soort==='volume'){
        assert.match(html,/2 · \[N₂O₄\] gedeeld door \(2 · \[NO₂\]\)²/);
        assert.match(html,/2 gedeeld door 4/);
        assert.match(html,/Q is de helft van K/);
        assert.match(html,/Zelfcheck/);
      }else if(w.id==='hi'&&w.v?.soort==='volume'){
        assert.match(html,/4 gedeeld door 4/);
        assert.match(html,/Q is nog steeds gelijk aan K/);
        assert.match(html,/Zelfcheck/);
      }else assert.doesNotMatch(html,/class="qvolume"/);
    }
  }
});
