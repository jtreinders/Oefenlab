// Vaste maten in bewegende beelden: stangen, armen en luchtstromen (audit 23-12-2026, #2150).
import {test} from 'node:test';
import assert from 'node:assert/strict';
const T='../../site/techniek/';
const auto=await import(T+'autotechnieklab/beeld.js');
const productie=await import(T+'productielab/beeld.js');
const productiemodel=await import(T+'productielab/model.js');
const lucht=await import(T+'luchtvaarttechnieklab/beeld.js');
const luchtmodel=await import(T+'luchtvaarttechnieklab/model.js');

test('sturen: spoorstang houdt zijn lengte en het wiel draait met het stuur mee', () => {
  for(const kant of [-1,1])for(const schuif of [-18,-9,0,9,18]){
    const w=auto.wielhoek(schuif,kant);
    assert(Math.abs(w.fout)<1e-6);
    assert.equal(Math.sign(Math.round(w.hoek*1e4)),Math.sign(schuif));
    assert(Math.abs(w.hoek)<0.7);
  }
});

test('robot: beide armdelen blijven even lang en de arm verspringt niet', () => {
  const p={cyclus:6,positie:20,volgorde:'Links naar rechts',grijper:'Klem'};
  let vorige;
  for(let i=0;i<=300;i++){
    const s=productiemodel.robot(p,i*0.0199);
    const punten=[...productie.robot(p,s,0,{}).match(/M320 112L(\S+) (\S+)L(\S+) (\S+)"/).slice(1)].map(Number);
    const [ex,ey,px,py]=punten;
    assert(Math.abs(Math.hypot(ex-320,ey-112)-88)<1e-6&&Math.abs(Math.hypot(px-ex,py-ey)-88)<1e-6);
    if(vorige)assert(Math.hypot(ex-vorige[0],ey-vorige[1])<16,`sprong bij stap ${i}`);
    vorige=[ex,ey];
  }
});

test('vleugel: geen stroomlijn gaat door de vleugel, bij elke stand', () => {
  const binnen=(veel,[x,y])=>veel.reduce((in_,[x1,y1],i)=>{const [x2,y2]=veel[(i+1)%veel.length];return (y1>y)!==(y2>y)&&x<(x2-x1)*(y-y1)/(y2-y1)+x1?!in_:in_;},false);
  for(const profile of Object.keys(luchtmodel.profiles))for(const alpha of [-12,0,6,14,24])for(const flap of [0,35])for(const spoiler of [0,50]){
    const p={profile,alpha,speed:60,flap,slat:flap/2,spoiler};
    const delen=lucht.vleugelomtrek(p), r=luchtmodel.aero(p);
    for(const {punten} of lucht.stroomlijnen(p,r))for(const punt of punten)assert(!delen.some(d=>binnen(d,punt)),JSON.stringify({p,punt}));
  }
});
