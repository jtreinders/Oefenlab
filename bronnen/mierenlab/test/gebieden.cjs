const assert=require('node:assert/strict');
const ML=require('../code/sim.js'), gebieden=require('../code/gebieden.js');
const {SW,SH}=ML;
for(let seed=1;seed<=12;seed++)for(let gebied=0;gebied<4;gebied++){
 ML.nieuwSpel({seed,gebied,niveau:seed%3});
 const T=gebieden[gebied],O=ML.S.opp,g=ML.geel(),afstand=O.afst[0];
 ML.S.mieren=[g];ML.S.volgendeGebeurtenis=1e7;ML.S.spinWacht=1e7;
 for(const p of [T.terug,T.vooruit].filter(Boolean)){
  const i=((p[1]*SH)|0)*SW+((p[0]*SW)|0);assert.equal(O.rots[i],0);assert.ok(afstand[i]>=0);
  ML.invoer.doel={loc:'o',x:p[0]*SW,y:p[1]*SH};
  for(let n=0;n<365;n++)ML.stapSpel();
  assert.ok(Math.hypot(g.x-p[0]*SW,g.y-p[1]*SH)<1.9,'doorgang fysiek bereikbaar '+JSON.stringify({seed,gebied,p,loc:[g.x,g.y],hp:g.hp,geel:ML.geel()?.id,doel:!!ML.invoer.doel}));
 }
 O.spoor[0][9]=12;
 const save=ML.opslaan();ML.laden(save);
 assert.equal(ML.S.gebied,gebied);assert.equal(ML.S.opp.spoor[0][9],12);
 if(gebied>0){
   ML.S.volgendeGebeurtenis=1;ML.S.spinWacht=1;
   for(let n=0;n<400;n++)ML.stapSpel();
   assert.equal(ML.S.regen,0);assert.equal(ML.S.gebeurtenis,null);assert.equal(ML.S.spin,null);
   assert.equal(ML.S.opp.kuilen.length,0);
 }
}
ML.nieuwSpel({seed:13});const oud=JSON.parse(ML.opslaan());
delete oud.opp.spoor;delete oud.opp.alarm;delete oud.gebied;
ML.laden(JSON.stringify(oud));assert.equal(ML.S.gebied,undefined);assert.equal(ML.S.opp.spoor[0].length,SW*SH);
console.log('48 combinaties: routes, opslag, binnen/buitenregels en oud v1-saveformaat kloppen.');
