const assert=require('node:assert/strict');
const {ArcadeAudio}=require('../../../site/speelhal/kettingreactie/geluid.js');
let oscillators,buffers,started,stopped,calls;
function fake(){
 oscillators=[];buffers=[];started=[];stopped=[];calls=[];
 const param=()=>({value:0,setValueAtTime(v,t){assert.ok(Number.isFinite(v+t));this.value=v;},linearRampToValueAtTime(v,t){assert.ok(t>=3);assert.ok(v>=0&&v<.35);},exponentialRampToValueAtTime(v,t){assert.ok(v>0&&t>=3);},setTargetAtTime(v,t){assert.ok(v>=0&&v<=1&&t>=3);this.value=v;calls.push(v);},cancelScheduledValues(){}});
 const make=()=>({connect(){},disconnect(){},gain:param(),frequency:param(),Q:param(),start(at){started.push(at)},stop(at){stopped.push(at)}});
 return {state:'running',currentTime:3,sampleRate:48000,destination:{},createOscillator(){const n=make();oscillators.push(n);return n},
  createBufferSource(){const n=make();buffers.push(n);return n},createGain:make,createBiquadFilter:make,
  createBuffer(_n,size){return {getChannelData:()=>new Float32Array(size)}},
  createDynamicsCompressor(){return {...make(),threshold:param(),knee:param(),ratio:param(),attack:param(),release:param()}}};
}
const a=new ArcadeAudio(fake);a.play('match');assert.equal(a.ctx,null);a.fx=true;
const play=(name,opt)=>{const prev=started?.length||0;a.play(name,opt);return started.length-prev};
const tiny=play('select');const chain=play('match',{chain:4,size:14});assert.ok(chain>tiny);
for(const power of ['row','col','burst','prism','combo'])assert.ok(play('power',{power})>=4,power);
for(const act of ['toggle','swap','miss','charge','goal','win','out'])assert.ok(play(act)>0,act);
assert.equal(started.length,stopped.length);started.forEach((v,i)=>assert.ok(stopped[i]>v));assert.ok(buffers.length>0&&oscillators.length>0);
a.hidden=true;a.sync();assert.equal(a.master.gain.value,0);assert.equal(play('win'),0);
a.hidden=false;a.fx=false;a.music=true;a.sync();assert.equal(a.sfx.gain.value,0);assert.equal(a.bed.gain.value,1);assert.ok(a.timer);
a.music=false;a.sync();assert.equal(a.timer,0);assert.equal(a.bed.gain.value,0);
console.log('Audio: alle acties, afzonderlijke schakelaars, enveloppen en pauze bij tabwissel.');
