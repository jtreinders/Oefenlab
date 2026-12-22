import test from 'node:test';
import assert from 'node:assert/strict';
import { modules, parameters } from '../../../site/techniek/procesindustrielab/inhoud.mjs';
import { simulate } from '../../../site/techniek/procesindustrielab/model.mjs';

const model = (id, changes = {}, fault = '', time = 0) => {
  const item = modules.find(m => m.id === id);
  return simulate(id, { ...parameters(item), ...changes }, fault, time);
};
const read = (result, label) => {
  const measurement = result.readings.find(r => r.label === label);
  assert.ok(measurement, label);
  return measurement.value;
};
const close = (actual, expected, tolerance = 1e-8) =>
  assert.ok(Math.abs(actual - expected) < tolerance, `${actual} ≈ ${expected}`);

for (const m of modules) {
  test(`${m.name} · balansen en meetreeksen bij grenzen en storingen`, () => {
    const defaults = parameters(m);
    const corners = [defaults, ...m.controls.flatMap(control => (control.options ?? [control.min, control.max])
      .map(value => ({ ...defaults, [control.id]: value }))),
    ...[0, 1].map(n => Object.fromEntries(m.controls.map(control =>
      [control.id, control.options ? control.options.at(n ? -1 : 0) : (n ? control.max : control.min)])))];
    for (const p of corners) for (const fault of ['', m.fault[0], ...(m.faults ?? []).map(f => f[0])]) {
      const t = m.id === 'batchreactor' ? [0, 2, 12, 14, 28, 24 + p.hold] : m.id === 'fabriek' ? [0, 12, 27, 60] : [0];
      for (const time of t) {
        const res = simulate(m.id, p, fault, time);
        close(res.massError, 0);
        close(res.energyError, 0);
        if (res.tank) close(res.tank.error, 0, 0.001);
        assert.ok(res.input.concat(res.output).every(stream => Number.isFinite(stream.mass) && stream.mass >= 0));
        assert.ok(res.energy.input >= 0 && res.energy.useful >= 0 && res.energy.rest >= -1e-10);
        assert.ok([...m.measure].every(label => res.readings.some(r => r.label === label)));
        for (const measurement of res.readings) {
          assert.ok(Number.isFinite(measurement.value), measurement.label);
          if (measurement.unit === '%') assert.ok(measurement.value >= 0 && measurement.value <= 100 + 1e-10, measurement.label);
        }
        for (const chart of res.charts) {
          assert.ok(chart.x.every((x, i) => !i || x > chart.x[i - 1]));
          for (const line of chart.series) {
            assert.equal(line.values.length, chart.x.length);
            assert.ok(line.values.every(x => x === null || Number.isFinite(x)));
          }
        }
      }
    }
  });
}

test('Kolom · componentbalans, evenwicht, temperatuurgradiënt en reflux', () => {
  const id = 'destillatie';
  const base = model(id);
  const x = read(base, 'Lichte stof in destillaat') / 100;
  const b = read(base, 'Lichte stof in bodemproduct') / 100;
  close(x * base.output[0].mass + b * base.output[1].mass, 0.45 * base.massIn);
  assert.ok(read(base, 'Bodemtemperatuur') > read(base, 'Toptemperatuur'));
  assert.ok(x > 0.45 && b < 0.45);
  close(read(model(id, { reflux: 0 }), 'Lichte stof in destillaat'), 45);
  assert.ok(read(model(id, { trays: 12 }), 'Lichte stof in destillaat') > x * 100);
  assert.ok(read(model(id, {}, 'koeling'), 'Lichte stof in destillaat') < x * 100);
  const tie = base.charts[1].series[0].values[10];
  close(tie, 100 * 2.2 * 0.5 / (1 + 1.2 * 0.5));
});

test('Raffinage · ovenstoring verschuift massa naar residu en terugwinning bespaart brandstof', () => {
  const base = model('raffinage');
  const cooler = model('raffinage', {}, 'oven');
  assert.ok(cooler.output.at(-1).mass > base.output.at(-1).mass);
  assert.ok(model('raffinage', { recovery: 60 }).energy.input < base.energy.input);
  assert.ok(read(model('raffinage', { cut: 270 }), 'Kerosinefamilie in kerosinefractie') <
    read(model('raffinage', { cut: 250 }), 'Kerosinefamilie in kerosinefractie'));
});

test('Reactorkernen · verblijftijd, hogere temperatuur en aflopende buisconcentratie', () => {
  const stirred = model('mengreactor');
  close(read(stirred, 'Verblijftijd'), 120 / 18);
  close(read(model('mengreactor', { rpm: 0 }), 'Omzetting A'), 0);
  assert.ok(read(model('mengreactor', { flow: 36 }), 'Omzetting A') < read(stirred, 'Omzetting A'));
  for (const line of model('buisreactor').charts[0].series) {
    const sign = line.unit === '°C' ? 1 : -1;
    assert.ok(line.values.every((v, i) => !i || sign * (v - line.values[i - 1]) > 0));
  }
  assert.ok(read(model('buisreactor', {}, 'verwarming'), 'Omzetting A') < read(model('buisreactor'), 'Omzetting A'));
});

test('Batch · vijf fasen, koelbalans, voorraad en omzetting blijven gekoppeld', () => {
  const id = 'batchreactor';
  for (const [t, phase] of [[0, 'Vullen'], [5, 'Verwarmen'], [12, 'Reageren'], [32, 'Koelen'], [39, 'Legen'], [42, 'Afgerond']]) {
    assert.equal(model(id, {}, '', t).time.phase, phase);
  }
  close(model(id, {}, '', 2).storage, 75);
  const end = model(id, {}, '', 42);
  close(end.massOut, 150);
  close(end.storage, 0);
  close(end.energy.useful, 0);
  assert.ok(read(model(id, {}, 'verwarming', 42), 'Omzetting A') < read(end, 'Omzetting A'));
});

test('Centrifuge en filtratie · kwadratische versnelling, Stokes en aangroeiende weerstand', () => {
  close(read(model('centrifuge', { rpm: 2000 }), 'Versnelling') / read(model('centrifuge', { rpm: 1000 }), 'Versnelling'), 4);
  close(read(model('centrifuge', { particle: 10 }), 'Radiale snelheidschatting') /
    read(model('centrifuge', { particle: 5 }), 'Radiale snelheidschatting'), 4);
  const early = model('filtratie', { time: 3 });
  const late = model('filtratie', { time: 60 });
  assert.ok(late.storage > early.storage);
  assert.ok(read(late, 'Actueel filtraatdebiet') < read(early, 'Actueel filtraatdebiet'));
  assert.ok(read(model('filtratie', {}, 'verstopping'), 'Actueel filtraatdebiet') < read(model('filtratie'), 'Actueel filtraatdebiet'));
});

test('Kristallisatie · zonder overmaat geen groei, bij koeling wel en nooit meer dan invoer', () => {
  close(read(model('kristallisatie', { solute: 15 }), 'Nieuwe kristallen'), 0);
  const base = model('kristallisatie');
  assert.ok(read(base, 'Nieuwe kristallen') > 0);
  assert.ok(read(model('kristallisatie', {}, 'koeling'), 'Nieuwe kristallen') < read(base, 'Nieuwe kristallen'));
});

test('Indampen · relatie druk en kookpunt, droger uit, energie en behoud droge stof', () => {
  const base = model('indampen');
  const vacuum = model('indampen', { pressure: 20, dryer: 0 });
  assert.ok(read(vacuum, 'Kooktemperatuur water') < read(base, 'Kooktemperatuur water'));
  close(vacuum.output[2].mass, 0);
  close(base.output[0].mass * read(base, 'Droge stof in product') / 100, base.massIn * 0.22);
  assert.ok(read(model('indampen', {}, 'aanslag'), 'Productvocht (natte basis)') > read(base, 'Productvocht (natte basis)'));
});

test('Absorptie · Kremser-limiet bij absorptiefactor 1 en tegengestelde balans', () => {
  const result = model('gaswassing', { gas: 400, liquid: 220, stages: 4, load: 25 });
  close(read(result, 'Absorptiefactor'), 1);
  close(read(result, 'Uitlaatconcentratie'), 25 / 5);
  close((result.output[1].mass - 220) + (result.output[0].mass - 400), 10);
  assert.ok(read(model('gaswassing', {}, 'verdeling'), 'Uitlaatconcentratie') > read(model('gaswassing'), 'Uitlaatconcentratie'));
});

test('Extractie · kruisstroom behoudt doelstof en benut een vaste hoeveelheid oplosmiddel beter', () => {
  const p = { feed: 400, solvent: 200, load: 25 };
  const once = model('extractie', { ...p, stages: 1 });
  const twice = model('extractie', { ...p, stages: 2 });
  close(once.output[0].mass - 400, 10 * 400 / (400 + 200 * 2.2));
  close((twice.output[0].mass - 400) + (twice.output[1].mass - 200), 10);
  assert.ok(read(twice, 'Terugwinning doelstof') > read(once, 'Terugwinning doelstof'));
});

test('Proceslijn · regelkring herstelt peil, bypass stopt warmteoverdracht en verstopping verschuift pompwerkpunt', () => {
  const closed = model('fabriek', {}, 'afvoer', 60);
  const open = model('fabriek', { mode: 'Open' }, 'afvoer', 60);
  assert.ok(Math.abs(read(closed, 'Niveau ontvangstsysteem') - 0.78) < Math.abs(read(open, 'Niveau ontvangstsysteem') - 0.78));
  close(read(closed, 'Niveau ontvangstsysteem'), 0.78, 0.02);
  const severe = model('fabriek', {}, 'zware-afvoer', 60);
  close(read(severe, 'Klepstand'), 100);
  assert.ok(read(severe, 'Niveau ontvangstsysteem') < 0.6);
  const bypass = model('fabriek', { route: 'Omloop om warmtewisselaar' });
  assert.ok(bypass.view.bypass);
  close(bypass.energy.useful, 0);
  close(read(bypass, 'Temperatuur na wisselaar'), 22);
  const base = model('fabriek');
  const blocked = model('fabriek', {}, 'filter');
  assert.ok(blocked.massIn < base.massIn);
  assert.ok(read(blocked, 'Drukstijging productiepomp') > read(base, 'Drukstijging productiepomp'));
});

test('Appelsap · vervuiling verlaagt warmteterugwinning en verhoogt de externe vraag', () => {
  const base = model('appelsap');
  const foul = model('appelsap', {}, 'wisselaar');
  assert.ok(foul.energy.input > base.energy.input);
  assert.ok(read(foul, 'Teruggewonnen opwarmwarmte') < read(base, 'Teruggewonnen opwarmwarmte'));
  close(foul.massOut, base.massOut);
});

test('Hbo-opgaven hebben voor iedere module een eindig antwoord met eenheid', async () => {
  const { application } = await import('../../../site/techniek/procesindustrielab/verdieping.mjs');
  for (const m of modules) {
    const p = parameters(m);
    const question = application(m, p, simulate(m.id, p));
    assert.ok(Number.isFinite(question.answer) && question.answer >= 0);
    assert.ok(question.unit && question.hint && question.feedback);
  }
});

test('filtercasus: gelijke druk bij lager debiet, schoon filter herstelt het debiet', async () => {
  const {filtermeting} = await import('../../../site/techniek/procesindustrielab/filterdiagnose.js');
  const druk = filtermeting('Drukverschil');
  const defect = filtermeting('Actueel filtraatdebiet');
  const herstel = filtermeting('Actueel filtraatdebiet', true);
  assert.equal(druk.waarde.value, druk.referentie.value);
  assert.ok(defect.waarde.value < defect.referentie.value);
  assert.equal(herstel.waarde.value, defect.referentie.value);
});

test('Destillatiekolom · aansluitingen en reflux tekenen dezelfde doorlopende routes', async () => {
  const { destillatieRoutes } = await import('../../../site/techniek/procesindustrielab/destillatiebeeld.js');
  const first = route => route.points[0];
  const last = route => route.points.at(-1);
  for (const trays of [3, 8, 12]) for (const reflux of [0, 2, 5]) for (const fault of ['', 'koeling']) {
    const { view } = model('destillatie', { trays, reflux }, fault);
    const { rows, feedY, routes } = destillatieRoutes(view);
    const r = Object.fromEntries(routes.map(route => [route.id, route]));
    assert.equal(rows.length, trays);
    assert.ok(rows.some(y => y === feedY + 16));
    assert.deepEqual(last(r.voeding), [345, feedY]);
    assert.deepEqual(last(r.topdamp), first(r.condensor));
    assert.deepEqual(last(r.condensor), first(r['naar-vat']));
    assert.deepEqual(last(r['uit-vat']), first(r.reflux));
    assert.deepEqual(last(r['uit-vat']), first(r.destillaat));
    assert.deepEqual(last(r.reflux), [415, 176]);
    assert.deepEqual(first(r['naar-verdamper']), [302,505]);
    assert.deepEqual(last(r['naar-verdamper']), [220,505]);
    assert.deepEqual(first(r['damp-terug']), [222,449]);
    assert.deepEqual(last(r['damp-terug']), [300,407]);
    assert.deepEqual(last(r.stoom), first(r.condensaat));
    assert.notEqual(r.stoom.color, r['naar-verdamper'].color);
    assert.notEqual(r.koelwater.color, r.condensor.color);
    assert.deepEqual(first(r.koelwater), [785,165]);
    assert.deepEqual(last(r.koelwater), [785,118]);
    assert.equal(r.reflux.flow === 0, reflux === 0);
    assert.ok(routes.every(route=>route.flow>=0 && route.points.flat().every(Number.isFinite)));
  }
});

test('Raffinage · zeven echte modelproductstromen, componentbalansen, nuldebiet en ovenroute', async () => {
  const { raffinageRoutes, productStyles } = await import('../../../site/techniek/procesindustrielab/raffinagebeeld.js');
  const ids = ['gas','benzine','nafta','kerosine','gasolie','zwaar','residu'];
  const first = r => r.points[0], last = r => r.points.at(-1);
  for (const heater of [230, 325, 350, 405]) for (const cut of [210, 240, 250, 275])
    for (const feed of [300, 800, 1400]) for (const fault of ['', 'oven']) {
      const result = model('raffinage', {heater, cut, feed}, fault);
      const products = result.view.products;
      assert.deepEqual(products.map(p=>p.id), ids);
      assert.deepEqual(result.output.map(p=>p.label),productStyles.map(p=>p[2]));
      assert.equal(result.ranges.length,7);
      assert.equal(result.charts[1].series[0].values.length,7);
      close(result.massOut,feed);
      result.ranges.forEach((f,i)=>close(products.reduce((sum,p)=>sum+p.portions[i],0),f.share));
      products.forEach(p=>close(p.mass,feed*p.portions.reduce((a,b)=>a+b,0)));
      const r = Object.fromEntries(raffinageRoutes(result.view).map(route=>[route.id,route]));
      assert.deepEqual(last(r.toevoer),first(r.ovenspiraal));
      assert.deepEqual(last(r.ovenspiraal),first(r['warme-voeding']));
      assert.deepEqual(last(r['warme-voeding']),[568,600]);
      assert.ok(r.ovenspiraal.points.length>6);
      assert.deepEqual(last(r.topdamp),[865,152]);
      assert.ok(r.gas.points[0][1]<r.benzine.points[0][1]);
      products.forEach(p=>{close(r[p.id].mass,p.mass);assert.equal(r[p.id].flow===0,p.mass===0);});
      const side = ids.slice(2,6).map(id=>first(r[id]));
      assert.ok(side.every(([x,y],i)=>x===762 && (!i||y>side[i-1][1])));
      assert.ok(ids.map(id=>r[id].color).every((color,i,colors)=>colors.indexOf(color)===i));
      close(read(result,'Kerosinefamilie in kerosinefractie'), products[3].mass?products[3].portions[3]*feed/products[3].mass*100:0);
    }
  const base = model('raffinage'), cold = model('raffinage',{heater:230},'oven');
  assert.ok(base.view.products.every(p=>p.mass>0));
  close(cold.view.products.find(p=>p.id==='zwaar').mass,0);
  assert.ok(cold.output.at(-1).mass>base.output.at(-1).mass);
  const {application} = await import('../../../site/techniek/procesindustrielab/verdieping.js');
  const m=modules.find(m=>m.id==='raffinage');
  const round = x=>Math.round(x*100)/100;
  close(application(m,parameters(m),base).answer, round(base.output[3].mass)*round(read(base,'Kerosinefamilie in kerosinefractie'))/100);
});

test('Praktijkbeelden · alle modules hebben een bijschrift en lokaal rechtenvrij beeld bij de eerste uitleg', async () => {
  const { praktijkbeelden } = await import('../../../site/techniek/procesindustrielab/praktijkbeelden.js');
  const { existsSync } = await import('node:fs');
  const seen=new Set();
  for(const module of modules){
    const photos=[...(module.photo?[{...module.photo,step:0}]:[]),...(praktijkbeelden[module.id]??[])];
    assert.ok(photos.some(p=>p.step===0), module.id);
    for(const photo of photos){
      assert.ok(photo.step>=0&&photo.step<module.steps.length,photo.file);
      assert.ok(photo.width>0&&photo.height>0&&photo.alt&&photo.caption&&photo.author,photo.file);
      assert.ok(/^https:\/\/commons\.wikimedia\.org\/wiki\/File:/.test(photo.source),photo.file);
      assert.ok(/^(CC BY(?:-SA)? [234]\.0|CC0 1\.0|Publiek domein)$/.test(photo.license),photo.file);
      assert.ok(existsSync(new URL('../../../site/techniek/procesindustrielab/beelden/'+photo.file, import.meta.url)),photo.file);
      assert.ok(!seen.has(photo.file),photo.file);seen.add(photo.file);
    }
  }
  assert.equal(modules.find(m=>m.id==='raffinage').controls.find(c=>c.id==='cut').level,0);
});

test('Indampen · verbonden hulpstromen en productroute; stilstaande droger', async () => {
  const {ROUTES,drawIndampen,INDAMP_LEGENDA}=await import('../../../site/techniek/procesindustrielab/indampbeeld.js');
  assert.deepEqual(ROUTES.steam.at(-1),ROUTES.condensate[0]);
  const inVat=([x,y])=>x>193&&x<335&&y>=188&&y<=303;
  for(const key of ['steam','condensate']) for(const point of ROUTES[key].slice(1,-1)) assert.ok(inVat(point)||point[0]===183);
  assert.ok(ROUTES.vapor[0][1]<150 && ROUTES.concentrate[0][1]>290);
  assert.ok(ROUTES.air.at(-1)[1]>256 && ROUTES.moistAir[0][1]<216);
  for (const pressure of [20,45,95]) for (const dryer of [0,35,95]) for(const fault of ['', 'aanslag']) {
    const r=model('indampen',{pressure,dryer},fault); const v=r.view;
    assert.ok(v.productMoisture<=v.concentrateMoisture+1e-10);
    close(v.productFlow*400,r.output[0].mass);
    close(v.concentrateFlow*400,r.output[0].mass+r.output[2].mass);
    close(v.airFlow,dryer/95);
    if(!dryer){close(v.drying,0);close(v.productMoisture,v.concentrateMoisture);}
    const calls=[], colors=[];
    const d=new Proxy({phase:1.3,pipe:(route,color,flow,width,open)=>calls.push({route,color,flow,width,open}),line:(route,color,width,dash,cap)=>colors.push({route,color,width,dash,cap})},{get:(target,key)=>target[key]??(()=>{})});
    drawIndampen(d,v,()=>{},()=>{});
    for (const [key,expected] of [['feed',v.flow],['vapor',v.evaporation*2],['moistAir',v.airFlow],['product',v.productFlow],['concentrate',v.concentrateFlow]]) {
      const p=calls.find(c=>c.route===ROUTES[key]); assert.ok(p,key);close(p.flow,expected); assert.ok(p.open,key); assert.ok(INDAMP_LEGENDA.some(([color])=>color===p.color),key);
    }
    const continuous=(a,b)=>{assert.deepEqual(a.at(-1),b[0]);return [...a,...b.slice(1)];};
    for(const [a,b,expected] of [[ROUTES.steam,ROUTES.condensate,v.heatFlow],[ROUTES.coldAir,ROUTES.air,v.airFlow]]){
      const route=continuous(a,b),p=calls.find(c=>JSON.stringify(c.route)===JSON.stringify(route));
      assert.ok(p,'één doorlopende buiswand');close(p.flow,expected);assert.ok(p.open);
      assert.ok(INDAMP_LEGENDA.some(([color])=>color===p.color));
    }
    const condens=colors.find(c=>c.route===ROUTES.condensate);assert.equal(condens.cap,'butt');assert.ok(INDAMP_LEGENDA.some(([color])=>color===condens.color));
    const cool=colors.find(c=>c.route===ROUTES.coldAir);assert.equal(cool.cap,'butt');if(dryer)assert.ok(INDAMP_LEGENDA.some(([color])=>color===cool.color));
    assert.deepEqual(ROUTES.feed.at(-1),[205,164]);assert.ok(ROUTES.concentrate[0][1]<329);
    // Perforaties: bij geen droogvermogen mogen er geen luchttrajecten getekend zijn.
    assert.equal(colors.filter(c=>c.color==='#d39062').length,dryer?5:0);
  }
});
