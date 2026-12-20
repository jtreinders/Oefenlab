const assert = require('node:assert/strict');
const ML = require('../code/sim.js');
const {SW,NW}=ML;
const stap=n=>{for(let i=0;i<n;i++)ML.stapSpel();};

ML.nieuwSpel({seed:11,niveau:0,gebied:0});
assert.equal(ML.werkbank('regen'),false,'Werkbank is alleen beschikbaar in godmodus');
assert.equal(ML.werkbank('voer',10,10),false);
ML.nieuwSpel({seed:11,niveau:0,gebied:2});
ML.S.volgendeGebeurtenis=1;
stap(700);
assert.equal(ML.S.regen,0,'Binnen is geen natuurlijke regen');
assert.equal(ML.S.kol[0].nest.waterlijn,null);

let natuurlijkVolgelopen=false;
for(let seed=1;seed<=24;seed++){
  ML.nieuwSpel({seed,niveau:0,gebied:0});
  ML.S.volgendeGebeurtenis=1;
  stap(2);
  if(ML.S.kol[0].nest.waterlijn!==null){natuurlijkVolgelopen=true;break;}
}
assert.ok(natuurlijkVolgelopen,'Een willekeurige wolkbreuk laat de tuin ook buiten godmodus overstromen');

ML.nieuwSpel({seed:11,niveau:0,gebied:0,sandbox:true});
const N=ML.S.kol[0].nest;
assert.equal(ML.werkbank('regen'),true);
const bodem=N.diepsteGang+1;
stap(1);
assert.ok(N.waterlijn<bodem && N.waterlijn>bodem-.08,'Eerst vult de onderste gang zich');
const lijn=N.waterlijn;
stap(70);
assert.ok(N.waterlijn<lijn-1,'Hoogte stijgt zichtbaar');
const qhp=ML.S.kol[0].koningin.hp;
stap(40);
assert.ok(ML.S.kol[0].koningin.hp<qhp,'Koningin in diepe gang loopt schade op');
const save=ML.opslaan();
ML.laden(save);
const L=ML.S.kol[0].nest;
assert.equal(L.waterlijn,N.waterlijn,'Bewaar een lopende overstroming');
stap(230);
const gezakt=L.waterlijn;
stap(50);
assert.ok(L.waterlijn>gezakt,'Na regen loopt het water weg');
stap(400);
assert.equal(L.waterlijn,null);
assert.equal(L.waterDiepte,0);

ML.nieuwSpel({seed:11,niveau:0,gebied:0,sandbox:true});
const x=8.5,y=11.5,i=(y|0)*SW+(x|0),p=ML.S.opp;
assert.equal(ML.werkbank('voer',x,y),true);
assert.ok(p.voer[i]>=30);
const z=ML.telKolonie(0).totaal;
assert.equal(ML.werkbank('zwart',x,y),true);
assert.equal(ML.telKolonie(0).totaal,z+5);
const r=ML.telKolonie(1).totaal;
assert.equal(ML.werkbank('rood',x,y),true);
assert.equal(ML.telKolonie(1).totaal,r+5);
assert.equal(ML.werkbank('steen',x,y),false,'Geen steen bovenop mieren');
assert.equal(ML.werkbank('insecticide',x,y),true);
assert.equal(ML.telKolonie(0).totaal,z);
assert.equal(ML.telKolonie(1).totaal,r);
assert.equal(ML.S.afgelopen,null);
assert.equal(ML.werkbank('steen',x,y),true);
assert.equal(p.rots[i],1);
assert.equal(ML.werkbank('wissen',x,y),true);
assert.equal(p.rots[i],0);
const k=ML.S.kol[0],ni=k.nest.ky*NW+k.nest.kx;
assert.equal(k.nest.gang[ni],1);
assert.equal(ML.werkbank('voer',k.nest.kx+.5,k.nest.ky+.5,'n',0),true);
assert.ok(k.voer>=54);

ML.nieuwSpel({seed:4});
const oude=ML.geel().id;
assert.equal(ML.vertaalStrategie({zwart:22,rood:0,voer:17}),true);
assert.equal(ML.telKolonie(0).totaal,22);
assert.equal(ML.geel().id,oude);
assert.equal(ML.S.kol[0].voer,17);
assert.equal(ML.S.kol[1].koningin.leeft,false);
assert.equal(ML.S.afgelopen,null,'Een veroverd vak openen geeft geen lokaal eindscherm');
ML.vertaalStrategie({zwart:3,rood:12,voer:10});
assert.equal(ML.geel().id,oude,'Bij afname blijft de bestuurder');
assert.equal(ML.telKolonie(0).totaal,3);
assert.equal(ML.telKolonie(1).totaal,12);
assert.equal(ML.S.kol[1].koningin.leeft,true);
console.log('Regen: vult, stijgt, beschadigt, zakt en herlaadt. Werkbank: toegang, plaatsen en wissen. Strategisch vak: groei, gevecht en veilige terugkeer.');
