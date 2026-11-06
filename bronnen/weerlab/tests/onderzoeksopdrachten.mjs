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
test('vijftien regionale onderzoeken zijn uitvoerbaar, verdeeld over vijf regio’s en drie niveaus',async()=>{
 const {REGIONALE_OPDRACHTEN}=await import('../didactiek/regionale-opdrachten.mjs');const {variabelenVoor}=await import('../regionaal-onderzoek.mjs');
 const ids=new Set();let count=0;
 for(const [id,lijst] of Object.entries(REGIONALE_OPDRACHTEN)){
  for(const niveau of Object.keys(NIVEAUS))assert.equal(lijst.filter(v=>v.niveau===niveau).length,1);
  for(const v of lijst){count++;assert.ok(!ids.has(v.id));ids.add(v.id);const param=variabelenVoor(id)[v.variabele];assert.ok(param);assert.ok(v.waarde>=param.min&&v.waarde<=param.max);
   const s=herstelOnderzoek(id,{seizoen:v.seizoen,variabele:v.variabele,waarde:v.waarde});const r=berekenOnderzoek(id,s);
   const data=v.vergelijk?{standaard:berekenOnderzoek(v.vergelijk,herstelOnderzoek(v.vergelijk)).standaard,gewijzigd:r.gewijzigd}:r;
   const u=uitkomstOpdracht(data,v);assert.ok(Number.isFinite(u.verschil));assert.ok(Math.abs(data.gewijzigd.balans.residu)<1e-8);
   if(v.niveau==='modelleren')assert.equal(v.reken,true);
  }
 }
 assert.equal(count,15);
});
test('eigen conclusie en rekenantwoord blijven tekst en overleven herstel',()=>{
 const r=herstelOpdrachten({niveau:'modelleren',nummer:2,antwoorden:{'sahara-reserve':{conclusie:'<script> is leerlingtekst, geen HTML',berekening:'−12,4',voorspelling:'lager'}}});
 assert.equal(r.nummer,2);assert.equal(r.antwoorden['sahara-reserve'].conclusie,'<script> is leerlingtekst, geen HTML');assert.equal(r.antwoorden['sahara-reserve'].berekening,'−12,4');assert.deepEqual(herstelOpdrachten(r),r);
});
