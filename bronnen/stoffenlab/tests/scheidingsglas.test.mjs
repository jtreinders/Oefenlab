import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { test } from 'node:test';
import assert from 'node:assert/strict';

const bron = naam => readFileSync(new URL('../src/'+naam,import.meta.url),'utf8');
const esc = s => String(s).replaceAll('"','&quot;');
const { APP } = runInNewContext(`${bron('viz.js')}\n${bron('scheidingsglas.js')}\n({APP})`,{esc,nl:Math.round,window:{}});

test('Filtreren onderscheidt beginmengsel, filtraat en echt residu',()=>{
  const leeg = APP.filtreren({t:0,labels:true});
  assert.match(leeg,/data-proefbeeld="filtreren"/);
  assert.match(leeg,/>filterpapier<\/text>/);
  assert.doesNotMatch(leeg,/data-fase=/);
  const zand = APP.filtreren({t:1,res:'#c9a15a'});
  assert.match(zand,/data-fase="residu"/);
  assert.match(zand,/data-fase="filtraat"/);
  const zout = APP.filtreren({t:1,res:'rgba(0,0,0,0)'});
  assert.doesNotMatch(zout,/data-fase="residu"/);
  assert.match(zout,/data-fase="filtraat"/);
});

test('Bij destilleren verschijnen condensatie en opvang pas na de start',()=>{
  const koud = APP.destilleren({t:0,labels:true});
  assert.match(koud,/>koelwater<\/text>/);
  assert.doesNotMatch(koud,/data-fase=|°C/);
  const warm = APP.destilleren({t:.65,labels:true,temp:82,liq:'#db826e'});
  assert.match(warm,/data-fase="damp-condensatie"/);
  assert.match(warm,/data-fase="destillaat"/);
  assert.match(warm,/82 °C/);
  assert.match(warm,/#db826e/);
});

test('Genummerde oefeningen houden hun ankers en tonen geen oplossingslabels',()=>{
  for (const [model,n] of [['filtreren',4],['destilleren',5]]) {
    const svg=APP[model]({t:.5,nums:Array.from({length:n},(_,i)=>i+1)});
    assert.match(svg,new RegExp(`data-ruimte-model="${model}"`));
    assert.equal([...svg.matchAll(/class="ntag"/g)].length,n);
    assert.doesNotMatch(svg,/>filterpapier<|>residu<|>filtraat<|>koelwater<|>destillaat<|>thermometer</);
  }
  assert.doesNotMatch(APP.indampen(),/data-proefbeeld/);
});
