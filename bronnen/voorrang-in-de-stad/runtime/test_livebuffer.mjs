import assert from 'node:assert/strict';
import { Live } from '../../../site/voorrang-in-de-stad/live.js';
// Synthetic clock/route fixture isolates buffer scheduling from the already-tested geographic projector.
function fixture(gaps, age=25) {
  let clock=10000;
  const L=new Live({},[0,0],'groningen');
  L.nu=()=>clock; L.inEens=true; L.lijnen={};
  L.plek=function(nu,id,la,lo,t){let r=this.r.get(id);if(!r)this.r.set(id,r={id,pts:[],gezien:nu});r.gezien=nu;r.pts.push({t,m:t*4});};
  let times=[clock-5];for(const g of gaps)times.unshift(times[0]-g);
  let rows=times.map(t=>({t,v:[['X:1:1',52,6,t-age]]}));
  L.neem({nu:clock,m:rows,b:{}});
  return {L,get clock(){return clock},advance(s){clock+=s},update(t){L.neem({nu:clock,m:[{t,v:[['X:1:1',52,6,t-age]]}],b:{}})}};
}
for(const [gaps,period] of [[[60,60],60],[[120,120],120],[[60,150],150],[[180,180],180]]){
 const f=fixture(gaps),L=f.L;
 assert.equal(L.cadans,period);assert.ok(L.vertraging>=period+25+30);
 const start=L.t;
 f.advance(period-10);assert.ok(L.t>=start);assert.ok(L.op(L.r.get('X:1:1'),L.t)?.v>0,'nog bekende beweging voor volgende stand');
 f.advance(10);f.update(f.clock-5);let last=L.t;for(let i=0;i<20;i++){f.advance(1);assert.ok(L.t>=last);last=L.t;}
 assert.ok(L.bruikbaar);f.advance(Math.max(180,period*2+30)+10);assert.ok(L.verouderd);assert.equal(L.bruikbaar,false);
 let w={v:[{live:'bus'},{soort:'auto'}],trams:[{live:'tram'}],liveVol:true};L.stap(w);assert.equal(w.v[0].weg,true);assert.equal(w.v[1].weg,undefined);assert.equal(w.trams[0].weg,true);assert.equal(w.liveVol,false);
}
const x=fixture([120,120]);x.advance(300);x.update(x.clock-5);assert.equal(x.L.cadans,120,'uitval van 300s telt niet als normale cadans');
const exhausted=fixture([120,120]);exhausted.advance(exhausted.L.vertraging+1);assert.equal(exhausted.L.verouderd,true,'lege afspeelbuffer, ook voor maximale ouderdom'); assert.equal(exhausted.L.bruikbaar,false);
const empty=new Live({},[0,0],'g');assert.equal(empty.bruikbaar,false);empty.neem({nu:empty.nu(),m:[],b:{}});assert.equal(empty.verouderd,true);
const warm=fixture([120,120]);const t0=warm.L.t;warm.advance(150);warm.update(warm.clock-5);assert.ok(warm.L.t>=t0);
console.log('PASS synthetisch 60/120/150/180 sec, 300 sec uitval, lege feed, monotone buffer, terugval naar simulatie');
