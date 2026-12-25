import {test} from 'node:test';
import assert from 'node:assert/strict';
import {existsSync, readFileSync} from 'node:fs';
import { firstYear,lastYear,presets,simulate,transports,historical } from '../../../site/geschiedenis/industriele-revolutie/model.js';
import {beeldPlan,contextKey,tijdlijnFiguur,tijdlijnBeelden,kinderarbeidBron} from '../../../site/geschiedenis/industriele-revolutie/historisch-beeld.js';

function toestand(stad, transport, jaar) {
  const instellingen={...presets.basis,stad,transport};
  return beeldPlan(simulate(instellingen,jaar).at(-1),instellingen);
}

test('géén spoor voor de opening van de lijn; Brits vanaf 1830, Twente eerst in modelstap 1870',()=>{
  assert.equal(toestand('brits','rail',1825).route.name,'Kanaal');
  assert.equal(toestand('brits','rail',1830).route.sprite,'trein-vroeg');
  assert.equal(toestand('twente','rail',1865).route.name,'Weg');
  assert.equal(toestand('twente','rail',1870).route.sprite,'trein-laat');
  assert.equal(toestand('brits','road',1890).route.sprite,'paard-en-wagen');
  assert.equal(toestand('twente','canal',1890).route.sprite,'trekschuit');
});

test('scènelaag volgt oorspronkelijke schaal van factories, children, homes and people in alle proeven',()=>{
  let totaal=0;
  for(const stad of ['brits','twente']) for(const transport of Object.keys(transports))
    for(const preset of Object.values(presets)) {
      const instellingen={...preset,stad,transport};
      for(let jaar=firstYear;jaar<=lastYear;jaar+=5) {
        const c=simulate(instellingen,jaar).at(-1), p=beeldPlan(c,instellingen);
        assert.equal(p.factories,Math.min(18,Math.ceil(c.factories/3)));
        assert.equal(p.children,Math.min(48,Math.round(c.children/100)));
        assert.equal(p.homes,Math.min(48,Math.ceil(c.homes/150)));
        assert.equal(p.people,Math.max(1,Math.min(9,Math.round(c.population/Math.max(1,c.homes)))));
        assert.ok(!p.rail||jaar>=(stad==='twente'?1866:1830));
        assert.ok(!(stad==='twente'&&jaar<1830)||!p.steam);
        totaal++;
      }
    }
  assert.equal(totaal,450);
});

test('vier regionale contextbeelden bestaan en elke historische gebeurtenis heeft een afbeelding met bijschrift',()=>{
  for(const [stad,jaren] of [['brits',[1780,1870]],['twente',[1820,1890]]]) for(const jaar of jaren)
    assert.ok(existsSync(new URL(`../../../site/geschiedenis/industriele-revolutie/beeld/context-${contextKey(stad,jaar)}.webp`,import.meta.url)));
  assert.equal(tijdlijnBeelden.length,historical.length);
  tijdlijnBeelden.forEach(([naam,alt,bijschrift,credit],i)=>{
    assert.ok(existsSync(new URL(`../../../site/geschiedenis/industriele-revolutie/beeld/${naam}.webp`,import.meta.url)));
    assert.ok(alt && bijschrift && tijdlijnFiguur(i).includes(bijschrift));
    if(i===6) assert.match(credit,/rijksmuseum\.nl/);
    else assert.match(bijschrift,/^Reconstructie:/);
  });
  const a=readFileSync(new URL('../../../site/img/industriele-revolutie.jpg',import.meta.url));
  const b=readFileSync(new URL('../../../site/geschiedenis/industriele-revolutie/tegel.jpg',import.meta.url));
  assert.deepEqual(a,b);
});

test('archiefbron Hine is lokaal, gedateerd en onderscheiden van model en Nederlandse wet',()=>{
  const html=kinderarbeidBron();
  const src=html.match(/<img src="([^"]+)"/)[1];
  assert.ok(existsSync(new URL(src)));
  assert.match(html,/alt="Meisje/);
  assert.match(html,/1908.*Whitnel.*Verenigde Staten/);
  assert.match(html,/loc\.gov\/item\/2018674748/);
  assert.match(html,/publicdomain\/mark\/1\.0/);
  assert.match(html,/niet over Nederland of Groot-Brittannië/);
  assert.match(html,/Wat kun je met deze bron wel en niet bewijzen/);
});
