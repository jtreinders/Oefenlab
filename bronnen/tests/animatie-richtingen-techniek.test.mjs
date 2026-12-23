// Bewaakt de beelden die bij de audit van 23-12-2026 (#2150, #2151) niet klopten.
import {test} from 'node:test';
import assert from 'node:assert/strict';
const T='../../site/techniek/';
const {kettingpad}=await import(T+'fietstechnieklab/beelden.js');
const {ratelstraal}=await import(T+'fietstechnieklab/tekenen.js');
const productie=await import(T+'productielab/model.js');
const schip=await import(T+'scheepvaarttechnieklab/beeld.js');
const schipmodel=await import(T+'scheepvaarttechnieklab/model.js');

test('ketting loopt zonder knik om elk wiel, in de looprichting', () => {
  const schijven=[[490,185,66,1],[249,280,16.5,1],[232,236,16.5,-1],[220,185,27,1]];
  const punten=kettingpad(schijven);
  let vorige=null;
  punten.forEach(([x,y],i)=>{
    const [a,b]=punten[(i+1)%punten.length];
    if(Math.hypot(a-x,b-y)<1e-6)return;
    const hoek=Math.atan2(b-y,a-x);
    if(vorige!==null)assert(Math.cos(hoek-vorige)>0.97,`knik bij punt ${i}`);
    vorige=hoek;
  });
  for(const [x,y,r] of schijven)assert(punten.every(([a,b])=>Math.hypot(a-x,b-y)>r-0.4));
});

test('ratelring: steile kant tegen de pal, schuine kant om overheen te glijden', () => {
  const diep=ratelstraal(114,36,0), top=ratelstraal(114,36,0.1);
  assert(diep>top+8);
  const uitrollen=Array.from({length:20},(_,i)=>ratelstraal(114,36,1-i*0.04));
  uitrollen.slice(1).forEach((r,i)=>assert(r<=uitrollen[i]+1e-9,'de pal klimt geleidelijk'));
});

test('productielijn: na het begin van een storing gaat er geen product meer langs het station', () => {
  const lijn=productie.knelpunt({aanvoer:35,eerste:2,tweede:5,buffer:4,storing:'Aan',afkeur:0});
  const [voor,tijdens]=[20,36].map(t=>lijn.find(s=>s.tijd===t).doorgegeven);
  assert.equal(voor['3-4'],tijdens['3-4']);
  assert(lijn.at(-1).doorgegeven['3-4']>37);
});

test('schip: stuwkracht wijst vooruit naar het schip, roerkracht tegengesteld aan de draai van de boeg', () => {
  const pijl=svg=>svg.match(/<path d="M(-?[\d.]+) (-?[\d.]+)L(-?[\d.e-]+) (-?[\d.e-]+)" stroke="#9a3412"/).slice(1).map(Number);
  for(const [direction,teken] of [['Vooruit',1],['Achteruit',-1]]){
    const p={pitchMode:'Verstelbare spoed',direction,pitch:24,rpm:105,diameter:4.7,speed:4.4};
    const [x1,,x2]=pijl(schip.draw('scheepsschroef',p,schipmodel.screw(p),0));
    assert.equal(Math.sign(x2-x1),teken);
  }
  const p={mode:'Roer',rudder:20,bow:0,brake:0,speed:6};
  const r=schipmodel.maneuver(p,schipmodel.maneuverStart(p));
  const [,y1,,y2]=pijl(schip.draw('roeren',p,r,0));
  assert.equal(Math.sign(y2-y1),-Math.sign(r.yaw));
});
