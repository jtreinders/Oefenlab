import {test} from 'node:test';import assert from 'node:assert/strict';
import {GRAFIEKEN,grafiekData,tekenGrafiek} from '../watergrafiek.mjs';
import {berekenOnderzoek,herstelOnderzoek} from '../regionaal-onderzoek.mjs';
import {WATERPROFIELEN} from '../regionale-profielen.mjs';
test('grafieken volgen uitsluitend berekende dagwaarden, met gemeenschappelijke nulas',()=>{
 for(const id of Object.keys(WATERPROFIELEN))for(const key of Object.keys(GRAFIEKEN)){
  const r=berekenOnderzoek(id,herstelOnderzoek(id)),g=grafiekData(r.standaard,r.gewijzigd,key);
  assert.ok(g.maximum>0);for(const s of g.series)for(const p of s.punten){assert.ok(p.waarde>=0&&p.waarde<=g.maximum+1e-8);}
  const voorraad=GRAFIEKEN[key].voorraad;
  assert.equal(g.series[0].punten.length,voorraad?31:30);
  if(voorraad)assert.equal(g.series[0].punten[0].waarde,r.standaard.begin[key]);
  assert.equal(g.series[1].punten.at(-1).waarde,key==='water'?r.standaard.dagen.at(-1).flux.verdamping:voorraad?r.gewijzigd.eind[key]:r.gewijzigd.dagen.at(-1).flux[key]);
  const html=tekenGrafiek(r.standaard,r.gewijzigd,key);assert.ok(html.includes('scope="col"'));assert.ok(html.includes('stroke-dasharray'));assert.ok(!html.includes('NaN'));
 }
});
test('beginbodem varieert alleen de gekozen beginvoorraad, droge dichte bodem geeft afstroming',()=>{
 const s=herstelOnderzoek('amazone',{variabele:'beginbodem',waarde:0}),r=berekenOnderzoek('amazone',s);
 assert.equal(r.gewijzigd.begin.bodem,0);assert.equal(r.standaard.begin.bodem,110);
 assert.deepEqual(r.standaard.dagen[0].parameters,r.gewijzigd.dagen[0].parameters);
 const g=grafiekData(r.standaard,r.gewijzigd,'bodem');assert.equal(g.series[1].punten[0].waarde,0);
 assert.throws(()=>grafiekData(r.standaard,r.gewijzigd,'onbekend'));
});
