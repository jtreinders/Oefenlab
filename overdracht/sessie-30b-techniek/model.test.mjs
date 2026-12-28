import assert from 'node:assert/strict';
import {vat} from '../../site/techniek/procesindustrielab/veiligheid.js';
import {balans} from '../../site/techniek/gebouwinstallatielab/verspreiding.js';
import {plan} from '../../site/techniek/installatietechnieklab/warmteplan.js';
const gelijk=(a,b)=>assert(Math.abs(a-b)<1e-8);
for(let f=0;f<=2;f++)for(let d=2;d<=5;d++)for(let t=0;t<=24;t++){
  const {p,uit,veilig,lift,lijn}=vat(f,d,t);
  gelijk(p+uit+veilig,3+.5*t);
  assert(p>1 && p<=5.5);
  assert.equal(lift>0,lijn.at(-2)>5);
  if(!f&&d===3)gelijk(p,3);
}
for(let t=0;t<=40;t++)for(let r=0;r<=100;r+=10)for(let g=0;g<=60;g+=5)for(const open of [0,1]){
  const {a,b,vat,put,bodem,straat}=balans(open,r,g,t);
  gelijk(a+b,Math.min(t,10));
  if(!open)gelijk(b,0);
  gelijk(vat+put+bodem+straat,t*r/600);
  assert(vat>=0&&vat<=1);
}
for(let u=0;u<=6;u+=.25)for(let m=5;m<=60;m+=5){
  const {q,verlies}=plan(u,m);
  assert(80-q>=m-1e-9&&q<=60&&verlies>=-1e-9);
  gelijk(100-q+20+q,120);
}
gelijk(plan(1,10).q,40);
// Overgangen uit de oefeningen, inclusief de eerste stap na de grens.
gelijk(vat(1,3,5).lift,0);
gelijk(vat(1,3,6).lift,.5);
gelijk(balans(1,60,20,1).b,0);
gelijk(balans(1,60,20,2).b,.12);
gelijk(balans(0,60,20,20).straat,0);
gelijk(balans(0,60,20,21).straat,.05);
gelijk(balans(0,60,0,10).vat,.7);
gelijk(balans(0,30,20,40).vat,0);
