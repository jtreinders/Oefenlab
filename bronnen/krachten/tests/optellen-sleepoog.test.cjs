'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const src=fs.readFileSync(require('node:path').join(__dirname,'../../../site/natuurkunde/krachten/krachten-samenstellen.html'),'utf8');
const extract=(a,b)=>{const i=src.indexOf(a),j=src.indexOf(b,i);assert.ok(i>=0&&j>i,[a,b]);return src.slice(i,j);};
const ctx=vm.createContext({});
vm.runInContext(extract('function rad(','function afst(')+extract('function L4(','\nfunction ')+extract('var KUNST=','function activeerKunst(')+extract('function sleepoog(','function maak2D('),ctx);
test('twee sleepboten: kabeluiteinde en sleepoog altijd op hetzelfde punt inclusief rasterprojectie',()=>{
 const O={x:520,y:330};
 const m=ctx.KUNST.sleepboot;
 assert.ok(Math.abs(m[1]+4/192*m[3])<.1);
 assert.ok(Math.abs(m[2]+52/104*m[4])<.1);
 const ship=ctx.KUNST['schip-boven'];
 assert.ok(Math.abs(ship[1]+707/800*ship[3])<.1);
 assert.ok(Math.abs(ship[2]+120/240*ship[4])<.1);
 assert.ok(Math.abs(ship[1]+91/800*ship[3]+200)<1);

 for(let a=15;a<=70;a+=5)for(let b=-70;b<=-15;b+=5){
  const html=ctx.TWEED.schip.scene(O,[a,b]);
  assert.equal((html.match(/data-sleepoog=/g)||[]).length,3);
  assert.match(html,/data-ks-raster="beeld\/sam-sleepboot.webp"[^>]+x="-1" y="-13"/);
  for(const angle of [a,b]){
   const p=ctx.pol(O,angle,222),x=ctx.r1(p.x),y=ctx.r1(p.y);
   assert.ok(html.includes('x1="520" y1="330" x2="'+x+'" y2="'+y+'"'));
   assert.ok(html.includes('translate('+x+' '+y+') rotate('+(-angle)+')'));
  }
  assert.match(html,/data-sleepoog="" pointer-events="none" aria-hidden="true"/);
  assert.match(html,/<circle cx="520" cy="330" r="4"/);
 }
 for(const id of ['stam','slee','auto'])assert.doesNotMatch(ctx.TWEED[id].scene(O,[35,-35]),/data-sleepoog=/);
});
