import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {KOOKVERGELIJK, kookmomentBellen} from '../../../site/natuurkunde/waterlab/uitleg-fasen.js';
import {maakWater, M, vloeibaar} from '../../../site/natuurkunde/waterlab/warmte.js';
import {nieuweOvergangsloep, stelLoep, loepBeeld} from '../../../site/natuurkunde/waterlab/overgangsloep.js';

test('Uitleg vergelijkt hetzelfde loepvenster bij 20 en 100 graden, zonder fase of massa te verzinnen', () => {
  const cases = Object.values(KOOKVERGELIJK);
  assert.deepEqual(cases.map(c => c.opt.T), [20,100]);
  assert.deepEqual(cases.map(c => c.opt.gas), [false,true]);
  assert.deepEqual(cases.map(c => c.goed), [true,false]);
  for (const c of cases) {
    assert.equal(c.opt.kijk, 'oppervlak');
    assert.equal(c.opt.houd,true);
    const S = maakWater(c.soort);
    S.gas = c.opt.gas;
    assert.equal(S.T,c.opt.T);
    assert.equal(vloeibaar(S),M);
    const m=nieuweOvergangsloep();
    stelLoep(m,S,vloeibaar(S),true);
    const b=loepBeeld(m,c.opt.kijk);
    assert.ok(b.deeltjes.some(p=>p.fase==='damp'));
    assert.ok(b.deeltjes.some(p=>p.fase==='water'));
    assert.ok(b.lijn!=null);
    assert.equal(S.damp,0);
  }
  assert.match(cases[0].feedback,/oppervlak/);
  assert.match(cases[1].feedback,/bellen met waterdamp/);
});

test('Momentopname tekent afzonderlijke dampbellen in vloeistof, niet op de wand of boven de vloeistof',()=>{
  const glas={x0:130,x1:300,bodem:286};
  for (const oppervlak of [186.4,220,260]) {
    const bellen=kookmomentBellen(glas,oppervlak);
    assert.ok(bellen.length>2);
    for(const b of bellen){
      assert.equal(b.soort,'damp');
      assert.ok(b.x-b.r>glas.x0&&b.x+b.r<glas.x1);
      assert.ok(b.y-b.r>oppervlak&&b.y+b.r<glas.bodem);
      assert.equal(b.groei,false);
      assert.ok(b.vy>0);
    }
  }
  assert.deepEqual(kookmomentBellen(glas,280),[]);
});

test('De echte uitlegroutes behouden één vaste molecuulgrootte en vergeleken beeld bij pauze',()=>{
  const app=readFileSync(new URL('../../../site/natuurkunde/waterlab/waterlab.js',import.meta.url),'utf8');
  assert.match(app,/H₂O-moleculen; de moleculen zelf worden niet groter of kleiner/);
  assert.match(app,/trillen rond hun vaste plek/);
  assert.match(app,/langs elkaar<\/b> en wisselen van buren/);
  assert.match(app,/molecuul\(cx\+a\.x,cy\+a\.y,a\.h,\.69\)/);
  assert.match(app,/Verdampen of koken\?/);
  const route=app.slice(app.indexOf("function zetKookVergelijking("),app.indexOf("function renderUitleg()"));
  assert.match(route,/panVraag\(v\.soort, v\.opt\)/);
  assert.match(route,/if \(v\.opt\.gas\) BELLEN\.push\(\.\.\.kookmomentBellen\(G, niveau\(\)\)\)/);
  assert.match(route,/tekenScene\(\); tekenGrafiek\(\); tekenCaption\(\)/);
});
