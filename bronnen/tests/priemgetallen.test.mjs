// Tests voor Klassiek rekenen: Priemgetallen en ontbinden. Draai: node --test bronnen/tests/priemgetallen.test.mjs
import test from 'node:test';import assert from 'node:assert/strict';
const K=await import('../../site/rekenen/priemgetallen-kern.js');
const B=await import('../../site/rekenen/priemgetallen-beeld.js');

test('priemgetallen tot 100 en de zeef', () => {
 assert.equal(K.priemenTot(100).length,25);
 assert.ok(!K.isPriem(1)&&K.isPriem(2)&&K.isPriem(97)&&!K.isPriem(91));
 const z=K.zeef(100);
 assert.deepEqual(z.stappen.map(s=>s.p),[2,3,5,7]);
 const weg=new Set(z.stappen.flatMap(s=>s.nieuw));
 for(let k=2;k<=100;k++)assert.equal(!weg.has(k),K.isPriem(k),`zeef bij ${k}`);
});

test('ontbinden, ladder en factorboom geven dezelfde priemfactoren', () => {
 for(let n=2;n<=3000;n++){
  const f=K.ontbind(n);
  assert.equal(f.reduce((s,x)=>s*x,1),n);assert.ok(f.every(K.isPriem));
  assert.deepEqual(K.ladder(n).map(r=>r.deler),f);
  const blad=b=>b.links?[...blad(b.links),...blad(b.rechts)]:[b.getal];
  assert.deepEqual(blad(K.boom(n)).sort((a,b)=>a-b),f);
 }
 assert.equal(K.machtTekst(K.machten(K.ontbind(360))),'2³ × 3² × 5');
});

test('ggd, kgv, Venndiagram en Euclides kloppen', () => {
 for(let i=0;i<2000;i++){
  const a=2+Math.floor(Math.random()*2000),b=2+Math.floor(Math.random()*2000);
  const v=K.vergelijk(a,b),p=l=>l.reduce((s,x)=>s*x,1);
  assert.equal(p(v.samen),v.ggd);assert.equal(p([...v.alleenA,...v.samen,...v.alleenB]),v.kgv);
  assert.equal(v.ggd*v.kgv,a*b);
  assert.equal(K.euclides(a,b).ggd,v.ggd);
  assert.ok(a%v.ggd===0&&b%v.ggd===0&&v.kgv%a===0&&v.kgv%b===0);
 }
 assert.deepEqual(K.euclides(1071,462).rijen.map(r=>r.r),[147,21,0]);
});

test('deelbaarheidskenmerken komen overeen met echt delen', () => {
 for(let i=0;i<5000;i++){
  const n=1+Math.floor(Math.random()*99999);
  for(const k of [2,3,4,5,6,8,9,10,11]){
   const d=K.deelbaar(n,k);
   assert.equal(d.ja,n%k===0);assert.ok(d.uitleg.length>5);
  }
  assert.equal(K.wisselsom(n)%11===0,n%11===0,`kenmerk 11 bij ${n}`);
 }
});

test('ontbinding van een leerling lezen', () => {
 assert.deepEqual(K.leesOntbinding('2 x 2 x 3'),[2,2,3]);
 assert.deepEqual(K.leesOntbinding('3 * 2^2'),[2,2,3]);
 assert.deepEqual(K.leesOntbinding('2²×3²·5'),[2,2,3,3,5]);
 assert.equal(K.leesOntbinding('2 + 3'),null);assert.equal(K.leesOntbinding(''),null);
});

test('de beelden hebben een label en geen lege waarden', () => {
 const svgs=[B.zeefSvg(K.zeef(100),2),B.boomSvg(K.boom(360)),B.ladderSvg(84,K.ladder(84),2),B.vennSvg(K.vergelijk(84,90))];
 for(const s of svgs){assert.match(s,/role="img" aria-label="[^"]+"/);assert.ok(!/undefined|NaN/.test(s));}
 assert.match(B.euclidesTabel(K.euclides(1071,462)),/ggd is de laatste deler: <b>21<\/b>/);
});

test('leesOntbinding leest exponenten van meer cijfers in superscript', () => {
 assert.deepEqual(K.leesOntbinding('2¹⁰'),Array(10).fill(2));
 assert.deepEqual(K.leesOntbinding('2¹¹ × 3'),[...Array(11).fill(2),3]);
 assert.deepEqual(K.leesOntbinding('2³ · 5²'),[2,2,2,5,5]);
});
