import {test} from 'node:test';import assert from 'node:assert/strict';import {readFile} from 'node:fs/promises';
const src=await readFile(new URL('../../../site/voorrang-in-de-stad/terrein.js',import.meta.url));const {Terrein,terreinSoorten}=await import('data:text/javascript;base64,'+src.toString('base64'));
const dek=(x,y)=>Math.abs(x)<=50&&Math.abs(y)<=50, vlak=(x,y)=>({z:0,soort:'grond'}), vrij=()=>false;
const loop=(v,I,n=120,meet=vlak,obstakel=vrij,d=dek)=>{for(let i=0;i<n;i++)v.stap(.05,I,meet,d,obstakel)};
test('alle vijf verkenners: snelheid en ondergrond, geen boot',()=>{assert.equal(terreinSoorten.length,5);assert.throws(()=>new Terrein('sloep',[0,0,0]));for(const soort of terreinSoorten){const v=new Terrein(soort,[0,0,0]);loop(v,{voor:1},60);assert.ok(v.x>0);const a=v.v;v.reset();loop(v,{voor:1},120,(x,y)=>({z:0,soort:'asfalt'}));assert.ok(v.v>=a);v.stil();assert.equal(v.v,0);}});
test('water, steile hoogte en obstakels blokkeren de gehele voetafdruk',()=>{for(const soort of terreinSoorten){const v=new Terrein(soort,[0,0,0]);loop(v,{voor:1},300,(x,y)=>x>8?null:vlak(x,y));assert.ok(v.x+v.p.l<=8.00001);v.reset();loop(v,{voor:1},300,(x,y)=>x>8?{z:3,soort:'grond'}:vlak(x,y));assert.ok(v.x+v.p.l<=8.00001);v.reset();loop(v,{voor:1},300,vlak,(x,y)=>x>8);assert.ok(v.x+v.p.l<=8.00001);}});
test('kaartgrens, reset en eindige coördinaten',()=>{const v=new Terrein('auto',[0,0,0]);loop(v,{voor:1},300,vlak,vrij,(x,y)=>x<5);assert.ok(v.x+v.p.l<5);v.reset();assert.deepEqual([v.x,v.y,v.z,v.v],[0,0,0,0]);});
// Een stoeprand van grond -0,09 naar stoep/groen +0,10 is modelmatig 0,19 m.
test('12 startplaatsen per lichte verkenner: 0,19 m op en af, auto blijft conservatief',()=>{
 for(const soort of ['voet','fiets','ebike','fatbike'])for(let i=0;i<12;i++){
  const h=i*Math.PI/6, X=4*Math.cos(h),Y=4*Math.sin(h), afstand=(x,y)=>x*Math.cos(h)+y*Math.sin(h),
    hoog=(x,y)=>afstand(x,y)>6?{z:.10,soort:i%2?'stoep':'groen'}:{z:-.09,soort:'grond'}, v=new Terrein(soort,[X,Y,-.09],h);
  loop(v,{voor:1},100,hoog);assert.ok(afstand(v.x,v.y)>6.1,`${soort} start ${i} omhoog`);assert.equal(v.z,.10);
  v.reset();const neer=(x,y)=>afstand(x,y)>6?{z:-.09,soort:'grond'}:{z:.10,soort:'stoep'};v.z=.10;
  loop(v,{voor:1},100,neer);assert.ok(afstand(v.x,v.y)>6.1,`${soort} start ${i} omlaag`);assert.equal(v.z,-.09);
 }
 const auto=new Terrein('auto',[0,0,-.09]);loop(auto,{voor:1},100,(x,y)=>({z:x>6?.10:-.09,soort:x>6?'stoep':'asfalt'}));assert.ok(auto.x<=6.001);assert.equal(auto.z,-.09);
});
test('stoeprandtoelating doorbreekt geen water, muur, gebouw, boom, auto, kaartgrens of grote sprong',()=>{
 for(const soort of terreinSoorten){
  const meet=(x,y)=>({z:x>=5?.10:-.09,soort:x>=5?'stoep':'grond'});
  for(const naam of ['muur','gebouw','boom','auto']){const v=new Terrein(soort,[0,0,-.09]);loop(v,{voor:1},160,meet,(x,y)=>x>=5);assert.ok(v.x+v.p.l<5.001,`${soort} ${naam}`);}
  for(const sprong of [.5,2,-2]){const v=new Terrein(soort,[0,0,-.09]);loop(v,{voor:1},160,(x,y)=>({z:x>=5?sprong:-.09,soort:'grond'}));assert.ok(v.x<5.001,`${soort} ${sprong}`);}
  const v=new Terrein(soort,[0,0,-.09]);loop(v,{voor:1},160,(x,y)=>x>=5?null:meet(x,y));assert.ok(v.x+v.p.l<5.001);
  v.reset();loop(v,{voor:1},160,meet,vrij,(x,y)=>x<5);assert.ok(v.x+v.p.l<5.001);
 }
});

