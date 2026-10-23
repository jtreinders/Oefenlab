import assert from 'node:assert/strict';
import {H2O,atoms,createState,setPhase,step,level,calibrated,validCalibration,submerged,record,sufficient} from '../model.mjs';
import {goals,questions} from '../data.mjs';
assert.deepEqual(H2O.atoms.map(a=>a.element),['O','H','H']);
assert.deepEqual(H2O.atoms.map(a=>a.color),['#dc322f','#ffffff','#ffffff']);assert(H2O.atoms[0].radius>H2O.atoms[1].radius);
const [a,b]=H2O.atoms.slice(1).map(a=>a.p);const angle=Math.acos(a.reduce((s,v,i)=>s+v*b[i],0)/(Math.hypot(...a)*Math.hypot(...b)))*180/Math.PI;assert(Math.abs(angle-104.5)<1e-10);
const nearest=s=>s.molecules.reduce((sum,m)=>sum+Math.min(...s.molecules.filter(n=>n!==m).map(n=>Math.hypot(...n.p.map((v,i)=>v-m.p[i])))),0)/s.molecules.length;
const spreads={};let assertions=0;
for(const phase of ['ice','liquid','gas']){const s=setPhase(createState(),phase);spreads[phase]=nearest(s);assert.equal(s.molecules.length,24);const original=structuredClone(s.molecules);s.playing=true;for(let frame=0;frame<400;frame++){step(s,1/60);for(const m of s.molecules){assert(m.p.every(Number.isFinite));const aa=atoms(m);for(let k=1;k<3;k++){assert(Math.abs(Math.hypot(...aa[k].p.map((v,j)=>v-aa[0].p[j]))-.42)<1e-10);assertions++;}if(phase==='ice')assert(Math.hypot(...m.p.map((v,j)=>v-m.home[j]))<.08);}}assert.notDeepEqual(s.molecules,original);s.playing=false;const saved=JSON.stringify(s);step(s,.04);assert.equal(JSON.stringify(s),saved);setPhase(s,phase);assert.deepEqual(s.molecules,original);}
assert(spreads.ice>spreads.liquid);assert(spreads.gas>spreads.ice);assert.equal(new Set(setPhase(createState(),'ice').molecules.map(m=>m.p[2])).size,2);
const slow=setPhase(createState(),'gas'),fast=setPhase(createState(),'gas');slow.playing=fast.playing=true;fast.speed=2;step(slow,.02);step(fast,.02);assert.equal(fast.time,slow.time*2);
for(let t=0;t<=100;t++)assert.equal(calibrated(level(t),level(0),level(100)),t);
assert(validCalibration(60,260));assert(!validCalibration(null,null));assert(!validCalibration(80,240));assert(Math.abs(submerged()-.9188376753507014)<1e-10);
assert.equal(goals.length,10);assert.equal(goals.filter(g=>!g.depth).length,8);
for(const g of goals){const qs=questions.filter(q=>q.goal===g.id);assert.equal(new Set(qs.map(q=>q.family)).size,3);const progress={};record(progress,qs[0],true,false,true);record(progress,qs[0],true,false,true);assert(!sufficient(progress[g.id]));record(progress,qs[1],true,true,true);assert(!sufficient(progress[g.id]));record(progress,qs[1],true,false,false);assert(!sufficient(progress[g.id]));record(progress,qs[1],true,false,true);assert(sufficient(progress[g.id]));}
console.log(JSON.stringify({result:'geslaagd',rigidBondChecks:assertions,nearestModelDistances:spreads,goals:10,families:questions.length},null,2));
