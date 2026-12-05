import {_test} from '../../site/rekenen/cijferen.js';
const {maakOpgave,kolomSom,staartStappen}=_test;
let bad=0;
for(let i=0;i<3000;i++){
 for(const s of ['optellen','aftrekken','vermenigvuldigen','staartdeling']){
  const o=maakOpgave(s);
  if(s==='staartdeling'){ const st=staartStappen(o); const q=Number(st.map(x=>x.q).join('')); const r=st.at(-1).rest; if(q!==o.quotient||r!==o.rest){bad++; if(bad<5) console.log('staart',o,st);} continue;}
  if(s==='aftrekken' && !(o.b>0 && o.uitkomst>0)){bad++;console.log('aftr',o)}
  if(s==='vermenigvuldigen'&&o.b>=10) continue;
  const k=kolomSom(o); const r=k.juist.slice().reverse().join('').trim(); if(Number(r)!==o.uitkomst){bad++; if(bad<5)console.log(s,o,r)}
  if(k.uitleg.slice(0,String(o.uitkomst).length).some(u=>!u)){bad++; if(bad<5) console.log('uitleg leeg',s,o,k.uitleg)}
 }
}
if(bad){console.error("fouten",bad);process.exit(1)} else console.log("cijferen: 12000 opgaven, 0 fouten");
