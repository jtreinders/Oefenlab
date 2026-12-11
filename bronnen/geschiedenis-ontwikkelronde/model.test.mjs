import test from 'node:test';
import assert from 'node:assert/strict';
import {snapshots,views,visiblePlaces} from '../../site/geschiedenis/tijdreislab/atlas.mjs';
import {initialCity,lastYear,grow,simulate,presets} from '../../site/geschiedenis/industriele-revolutie/model.mjs';
import {routes,means,estimate} from '../../site/geschiedenis/handelslab/routes.mjs';

test('Atlaspeiljaren staan oplopend en bevatten kaart, route en bronpunten',() => {
  assert.deepEqual(snapshots.map(item=>item.year),[125,1000,1648,1815,1923,1993]);
  for (const data of snapshots) {
    assert.ok(data.period.length>0 && data.regions.length>0 && data.route.points.length>=2);
    for (const [name,lon,lat,description,source] of data.places) {
      assert.ok(name && Math.abs(lon)<=180 && Math.abs(lat)<=90 && description && source);
    }
    assert.equal(visiblePlaces(data,'wereld').length,data.places.length);
    assert.ok(Object.values(views).every(({bounds:[w,s,e,n]})=>w<e&&s<n));
  }
});

test('Nederlandse focus en wereldcontext geven verschillende selectie van bronpunten',() => {
  const republic=snapshots.find(({year})=>year===1648);
  assert.deepEqual(visiblePlaces(republic,'lage').map(([name])=>name),['Amsterdam','Münster']);
  assert.ok(visiblePlaces(republic,'wereld').some(([name])=>name==='Batavia'));
});

test('Stad groeit in stappen zonder vorige geschiedenis te wijzigen',() => {
  const baseline=simulate(presets.basis,1850);
  const city=baseline.at(-1);
  const snapshot=structuredClone(city);
  const next=grow(city,presets.spoor);
  assert.deepEqual(city,snapshot);
  assert.equal(next.year,1855);
  assert.ok(next.population>city.population && next.factories>city.factories);
  assert.equal(grow({...next,year:lastYear},presets.spoor).year,lastYear);
  assert.deepEqual(simulate(presets.basis,1780),[initialCity]);
});

test('Mechanisatie ruilt banen per fabriek voor productie per baan',() => {
  const settings={...presets.basis};
  const less=simulate({...settings,mechanisation:15},1870).at(-1);
  const more=simulate({...settings,mechanisation:85},1870).at(-1);
  assert.equal(less.factories,more.factories);
  assert.ok(more.output>less.output);
  assert.ok(more.jobs<less.jobs);
});

test('Woningbouw verlicht tekort en huurdruk bij identieke bevolking',() => {
  const less=simulate({...presets.spoor,housing:12},1870).at(-1);
  const more=simulate({...presets.spoor,housing:90},1870).at(-1);
  assert.equal(less.population,more.population);
  assert.ok(less.overcrowding>more.overcrowding && less.rent>more.rent);
  assert.ok(less.realWage<more.realWage);
});

test('Spoor werkt vanaf 1830 en toezicht vanaf de eerstvolgende stap na 1833',() => {
  const rail={...presets.basis,transport:'rail'};
  const strict={...presets.basis,law:'strict'};
  const base=simulate(presets.basis,1840);
  const compare=(settings,year)=>[
    simulate(settings,year).at(-1),base.find(city=>city.year===year)
  ];
  assert.deepEqual(...compare(rail,1825));
  assert.ok(compare(rail,1830)[0].shipping<compare(rail,1830)[1].shipping);
  assert.deepEqual(...compare(strict,1830));
  assert.ok(compare(strict,1835)[0].children<compare(strict,1835)[1].children);
});

test('Uiterste stadsinstellingen houden aantallen en bevolkingsaandelen geldig',() => {
  for (const edge of [0,100]) {
    const history=simulate({mechanisation:edge,investment:edge,housing:edge,transport:'rail',law:'strict'},lastYear);
    assert.equal(history.length,25);
    for (const city of history) {
      for (const [key,val] of Object.entries(city)) {
        assert.ok(Number.isFinite(val),key);
        if (key!=='migration') assert.ok(val>=0,key);
      }
      assert.ok(city.urbanisation<=100 && city.overcrowding<=100 && city.children<=city.jobs);
    }
  }
});

test('Goederenmodel rekent reistijd en lading per dag uit en reageert op oponthoud',() => {
  const voyage={km:11600,flow:'goederen'};
  assert.deepEqual(estimate(voyage,'stoomschip',0),{days:28,capacity:950,throughput:33.93});
  assert.ok(estimate(voyage,'stoomschip',50).days>28);
  assert.ok(estimate(voyage,'zeilschip',0).days>28);
  const suez=routes.find(item=>item.id==='suez');
  assert.ok(estimate(suez.legs[0],'stoomschip',0).days<estimate(suez.legs[1],'stoomschip',0).days);
});

test('Gedwongen overtochten leveren in geen scenario transportmetingen op',() => {
  const forced=routes.flatMap(route=>route.legs).filter(({flow})=>flow==='dwang');
  assert.ok(forced.length>0);
  for (const leg of forced) {
    for (const mode of Object.keys(means)) assert.equal(estimate(leg,mode,80),null);
  }
});

test('Handelsnetwerken hebben minstens twee trajecten, bronnen en meerdere perspectieven',() => {
  for (const route of routes) {
    const [west,south,east,north]=route.view;
    assert.ok(route.legs.length>=2 && route.sources.length>=2 || route.id==='zijde');
    assert.ok(route.perspectives.length>=3);
    for (const leg of route.legs) {
      assert.ok(leg.km>0 && leg.points.length>=2);
      for (const [lon,lat] of leg.points) assert.ok(lon>=west&&lon<=east&&lat>=south&&lat<=north,leg.label);
    }
  }
});
