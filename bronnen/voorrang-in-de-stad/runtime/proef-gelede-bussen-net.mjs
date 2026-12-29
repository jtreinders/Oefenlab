import {Net,Wereld,SOORT} from '../../../site/voorrang-in-de-stad/verkeer.js';
import {GELEED,busHoofdweg} from '../../../site/voorrang-in-de-stad/busgeometrie.js';
import fs from 'node:fs';import zlib from 'node:zlib';import assert from 'node:assert/strict';
const raw=fs.readFileSync(process.argv[2]);
const n=new Net(JSON.parse(zlib.gunzipSync(raw)));console.log('roads',n.wegen.filter(busHoofdweg).length);
let aant=0,knik=0,turn=[],samples=0,hit=0,ids=new Set(),details=[];const stats=[];
for(const [x,y] of [[-650,1350],[0,-1200],[750,-1700],[-1000,-600],[500,0]])for(const seed of process.argv.includes('--lang')?[42]:[42,73,93]){
 const w=new Wereld(n,seed);w.geledeBussen=true;w.mid=[x,y];w.zetDruk(1.8);w.vol();let row={x,y,seed,found:0,turns:0};
 for(let i=0;i<(process.argv.includes('--lang')?1800:450);i++){w.stap(1/30);for(const v of w.v.filter(v=>v.soort==='geledebus')){assert.equal(v.S.len,18);assert.ok(!v.live);if(!ids.has(x+','+y+':'+seed+':'+v.id)){ids.add(x+','+y+':'+seed+':'+v.id);aant++;row.found++;}const h=w.busHouding(v);assert.ok([h.x,h.y,h.z,h.voor,h.achter,h.knik].every(Number.isFinite));samples++;if(Math.abs(h.knik)>knik)knik=Math.abs(h.knik);if(Math.abs(h.knik)>.15&&turn.length<8){row.turns++;turn.push({x,y,seed,t:i/30,road:v.e,knik:h.knik});}if(i%30===0)for(const j of w.v.filter(j=>j!==v))if(w.botst(v,j)){hit++;details.push({x,y,seed,t:i/30,bus:v.id,road:n.wegen[v.e].n,other:j.soort,otherRoad:n.wegen[j.e].n,knik:h.knik,rel:Math.abs(w.pos(v).hoek-w.pos(j).hoek),v:v.v,jv:j.v});}}}
 stats.push(row);
}
console.log(JSON.stringify({species:SOORT.geledebus,aant,knikDeg:knik*180/Math.PI,samples,hit,details,turn,stats},null,2));assert.ok(aant>0&&samples>0);assert.ok(knik<=.96);assert.equal(hit,0);
