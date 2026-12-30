import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
const bron=await readFile(new URL('../../../site/voorrang-in-de-stad/busgeometrie.js',import.meta.url));
const {GELEED,busHoofdweg,busHouding,busVakken,dichtBijBus,balgPunten}=await import('data:text/javascript;base64,'+bron.toString('base64'));
const punt=(x,y,z=0)=>({x,y,z});
test('18 m en twee carrosserieën delen één scharnier',()=>{assert.equal(GELEED.voor+GELEED.achter,GELEED.lengte);const H=busHouding(punt(10.15,0),punt(0,0),punt(-7.85,0));assert.equal(H.knik,0);const [A,B]=busVakken(H);assert.equal(A.cx+A.l,10.15);assert.equal(B.cx-B.l,-7.85);assert.equal(A.cx-A.l,0);assert.equal(B.cx+B.l,0);});
test('routebocht en botsingsvakken volgen beide delen',()=>{const H=busHouding(punt(9,0,.2),punt(0,0),punt(-5,-5,-.1));assert.ok(Math.abs(H.knik-Math.PI/4)<1e-8);assert.ok(H.pVoor>0&&H.pAchter>0);assert.ok(dichtBijBus(H,-3,-3,.05));assert.ok(dichtBijBus(H,5,0,.05));assert.equal(dichtBijBus(H,-4,2,.05),false);});
test('balg sluit aan in beide LODs, links/rechts/helling',()=>{for(const r of [3,9])for(const hoek of [-1.4,-.7,0,.7,1.4]){const a=balgPunten(hoek,r,.04);assert.equal(a.length,r*8*3);assert.ok(a.every(Number.isFinite));for(let j=0;j<8;j++)assert.equal(a[j*3],GELEED.balg);const k=(r-1)*24;let x=0,z=0;for(let j=0;j<8;j++){x+=a[k+j*3]/8;z+=a[k+j*3+2]/8;}assert.ok(Math.abs(x+GELEED.balg*Math.cos(hoek))<.002);assert.ok(Math.abs(z-GELEED.balg*Math.sin(hoek))<.002);}});
test('alleen passende hoofdwegen en geen fiets-, water- of smalle zijstraten',()=>{const w={t:'RB',f:5,w:7.1,au:true};assert.ok(busHoofdweg(w));for(const q of [{...w,w:5.0},{...w,t:'FP'},{...w,t:'VW'},{...w,f:6},{...w,au:false},{...w,e:1}])assert.equal(!!busHoofdweg(q),false);});
test('gelede simulatie vereist opt-in van de beeldversie en staat uit bij live-OV',async()=>{
 const {Wereld}=await import('../../../site/voorrang-in-de-stad/verkeer.js');
 for(const w of [{tf:{bus:1},v:[]},{geledeBussen:true,tf:{bus:1},v:[],live:{bruikbaar:false}},{geledeBussen:true,tf:{bus:1},v:[],live:{bruikbaar:true}}]) {
   assert.equal(Wereld.prototype.geledeNeer.call(w,true,null,1),false);
 }
});
