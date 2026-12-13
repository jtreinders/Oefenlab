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

const binnen=([x,y],vlak)=>{
  let raak=false;
  for (let i=0,j=vlak.length-1;i<vlak.length;j=i++) {
    const [xi,yi]=vlak[i],[xj,yj]=vlak[j];
    if ((yi>y)!==(yj>y) && x<(xj-xi)*(y-yi)/(yj-yi)+xi) raak=!raak;
  }
  return raak;
};
const gebiedenBij=(jaar,punt)=>snapshots.find(({year})=>year===jaar).regions.filter(([,vlak])=>binnen(punt,vlak)).map(([naam])=>naam);

test('Plaatsen liggen in het gebied waar de tekst ze plaatst',() => {
  const gevallen=[
    [125,'Nijmegen',[5.86,51.84],['Romeinse Rijk']],[125,'Utrecht',[5.12,52.09],['Romeinse Rijk']],
    [125,'Keulen',[6.96,50.94],['Romeinse Rijk']],[125,'Groningen',[6.57,53.22],[]],
    [1000,'Brugge',[3.22,51.21],['West-Francië']],[1000,'Utrecht',[5.12,52.09],['Ottoonse rijk']],
    [1648,'Luik',[5.57,50.63],['Prinsbisdom Luik']],[1648,'Brussel',[4.35,50.85],['Spaanse Nederlanden']],
    [1648,'Antwerpen',[4.4,51.22],['Spaanse Nederlanden']],[1648,'Amsterdam',[4.9,52.37],['Republiek']],
    [1815,'Brussel',[4.35,50.85],['Verenigd Koninkrijk der Nederlanden']],
    [1923,'Warschau',[21.01,52.23],['Polen']],[1923,'Lwów',[24.03,49.84],['Polen']],[1923,'Wilno',[25.28,54.69],['Polen']],
    [1923,'Danzig',[18.65,54.35],[]],[1923,'Breslau',[17.03,51.11],['Duitsland']],
    [1923,'Königsberg',[20.51,54.71],['Oost-Pruisen (Duitsland)']],
    [1993,'Maastricht',[5.69,50.85],['Nederland']],[1993,'Luik',[5.57,50.63],['België']],[1993,'Aken',[6.08,50.78],['Duitsland']]
  ];
  for (const [jaar,naam,punt,verwacht] of gevallen) assert.deepEqual(gebiedenBij(jaar,punt),verwacht,`${naam} in ${jaar}`);
});

test('Gebieden in hetzelfde peiljaar overlappen niet',() => {
  for (const data of snapshots) {
    for (let x=-12;x<32;x+=.1) for (let y=34;y<60;y+=.1) {
      assert.ok(data.regions.filter(([,vlak])=>binnen([x,y],vlak)).length<=1,`${data.year} bij ${x.toFixed(1)},${y.toFixed(1)}`);
    }
  }
});

test('De Hanzeroute naar Lübeck vaart om Jutland heen',() => {
  const [{points}]=routes.find(({id})=>id==='hanze').legs;
  for (let i=0;i<points.length-1;i++) {
    const [[x1,y1],[x2,y2]]=[points[i],points[i+1]];
    for (let t=0;t<=1;t+=.02) {
      const [x,y]=[x1+(x2-x1)*t,y1+(y2-y1)*t];
      assert.ok(!(x>8.6&&x<9.9&&y>55.3&&y<56.9),`traject ${i} raakt Jutland`);
    }
  }
});

// ---------- Kaart: ondergrond, historische kust en grenzen (#1432) ----------
const {laagVoor,waterIn,historischeKust} = await import('../../site/geschiedenis/tijdreislab/ondergrond.mjs');
const {gebieden:grenzen} = await import('../../site/geschiedenis/tijdreislab/grenzen.mjs');
const inWater=(jaar,punt,laag=laagVoor(views.lage.bounds))=>waterIn(jaar,laag).some(vlak=>vlak.filter(ring=>binnen(punt,ring)).length%2===1);
const afstand=([px,py],ring)=>{
  let kleinste=Infinity;
  for (let i=0;i<ring.length;i++) {
    const [a,b]=ring[i],[c,d]=ring[(i+1)%ring.length],dx=c-a,dy=d-b;
    const t=Math.max(0,Math.min(1,((px-a)*dx+(py-b)*dy)/(dx*dx+dy*dy||1)));
    kleinste=Math.min(kleinste,Math.hypot(px-a-t*dx,py-b-t*dy));
  }
  return kleinste;
};

test('Het detailniveau van de ondergrond past bij de uitsnede',() => {
  assert.equal(laagVoor([3,51,7,53.5]).schaal,'1:10m');
  assert.equal(laagVoor(views.europa.bounds).schaal,'1:50m');
  assert.equal(laagVoor(views.wereld.bounds).schaal,'1:110m');
  assert.equal(laagVoor([20,40,24,43]).schaal,'1:50m');
});

test('De historische kust hoort bij het peiljaar',() => {
  const flevoland=[5.5,52.45], noordoostpolder=[5.75,52.72], zuiderzeeNoord=[5.25,52.95], haarlemmermeer=[4.68,52.30];
  for (const jaar of [1648,1815,1923]) {
    assert.ok(historischeKust(jaar).includes('Zuiderzee'),`${jaar}`);
    for (const punt of [flevoland,noordoostpolder,zuiderzeeNoord]) assert.ok(inWater(jaar,punt),`${jaar} ${punt}`);
  }
  assert.ok(inWater(1648,haarlemmermeer) && inWater(1815,haarlemmermeer) && !inWater(1923,haarlemmermeer));
  assert.ok(!inWater(1993,flevoland) && !inWater(1993,noordoostpolder) && inWater(1993,zuiderzeeNoord));
  assert.ok(inWater(1935,noordoostpolder) && !inWater(1950,noordoostpolder) && inWater(1950,flevoland));
  assert.ok(!inWater(1923,[5.598,52.662]),'Urk blijft een eiland');
  for (const jaar of [125,1000]) {
    assert.deepEqual(historischeKust(jaar),['Flevomeer en Almere']);
    assert.ok(inWater(jaar,[5.4,52.5]) && !inWater(jaar,zuiderzeeNoord.map((v,i)=>v+(i?-.05:-.1))),`${jaar}`);
  }
});

test('Grenzen in de Lage Landen hebben genoeg punten',() => {
  const lage=([x,y])=>x>1&&x<9&&y>48.9&&y<54.6;
  for (const jaar of [125,1000,1648,1815,1993]) {
    for (const [naam,ring] of grenzen[jaar]) {
      if (ring.some(lage)) assert.ok(ring.filter(lage).length>=40,`${jaar} ${naam}`);
    }
  }
});

test('Belangrijke grenzen volgen de echte rivier',() => {
  const rijk=grenzen[125][0][1];
  for (const [naam,punt] of [['Wijk bij Duurstede',[5.34,51.97]],['Arnhem',[5.9,51.975]],['Keulen',[6.975,50.94]],['Düsseldorf',[6.77,51.23]]]) {
    assert.ok(afstand(punt,rijk)<0.02,`limes bij ${naam}`);
  }
  const westFrancie=grenzen[1000][0][1];
  for (const punt of [[3.60,50.85],[4.10,51.03]]) assert.ok(afstand(punt,westFrancie)<0.02,`Schelde bij ${punt}`);
});
