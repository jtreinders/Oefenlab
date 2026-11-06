import {test} from 'node:test';import assert from 'node:assert/strict';
import {OPDRACHTEN,NIVEAUS,herstelOpdrachten,uitkomstOpdracht} from '../didactiek/regionaal-onderzoek.mjs';
import {berekenOnderzoek,herstelOnderzoek,VARIABELEN} from '../regionaal-onderzoek.mjs';
test('drie niveaus met inhoudelijke verklaring en hint, geen herkenningsscore',()=>{
 for(const n of Object.keys(NIVEAUS))assert.equal(OPDRACHTEN.filter(v=>v.niveau===n).length,2);
 for(const v of OPDRACHTEN){assert.ok(v.vraag&&v.hint&&v.uitleg);assert.ok(Object.hasOwn(VARIABELEN,v.variabele));assert.ok(v.goed>=0&&v.goed<v.opties.length);}
});
test('feedback is gebaseerd op berekende waarden, ook bij geen wateraanbod',()=>{
 for(const id of ['amazone','sahara'])for(const v of OPDRACHTEN){const s={...herstelOnderzoek(id),variabele:v.variabele,waarde:v.waarde};const r=uitkomstOpdracht(berekenOnderzoek(id,s),v);assert.ok(Number.isFinite(r.standaard)&&Number.isFinite(r.gewijzigd));assert.ok(['hoger','lager','gelijk'].includes(r.richting));}
 const v=OPDRACHTEN.find(v=>v.id==='infiltratie'),r=id=>uitkomstOpdracht(berekenOnderzoek(id,{...herstelOnderzoek(id),variabele:v.variabele,waarde:v.waarde}),v);
 assert.equal(r('amazone').richting,'hoger');assert.equal(r('sahara').richting,'gelijk');
});
test('opslag herstelt uitsluitend geldige antwoorden; geen feedbackcode uit opslag',()=>{
 const r=herstelOpdrachten({niveau:'ongeldig',nummer:99,antwoorden:{regenwater:{voorspelling:'<img>',verklaring:NaN},planten:{voorspelling:'hoger',verklaring:1,feedback:'<script>'}}});
 assert.equal(r.niveau,'basis');assert.equal(r.nummer,0);assert.deepEqual(r.antwoorden.planten,{voorspelling:'hoger',verklaring:1,feedback:'',modelKey:''});assert.equal(r.antwoorden.regenwater.voorspelling,'');assert.deepEqual(herstelOpdrachten(r),r);
});
test('koude regio’s hebben passende sneeuwopdrachten met toegestane variabelen',async()=>{
 const {opdrachtenVoor}=await import('../didactiek/regionaal-onderzoek.mjs');const {variabelenVoor}=await import('../regionaal-onderzoek.mjs');
 for(const id of ['canada','groenland'])for(const v of opdrachtenVoor(id)){
  assert.ok(Object.hasOwn(variabelenVoor(id),v.variabele));
  const s={...herstelOnderzoek(id),variabele:v.variabele,waarde:v.waarde};const r=uitkomstOpdracht(berekenOnderzoek(id,s),v);assert.ok(Number.isFinite(r.gewijzigd));
 }
});
