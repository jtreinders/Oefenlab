const S='../../../site/';
const M=await import(S+'techniek/oefenen/motor.js'); const {oefenmodules}=await import(S+'natuurkunde/elektriciteitsnetlab/oefenmodel.js');
const out=[];
for(const [id,mod] of Object.entries(oefenmodules)){
  const sj=M.sjablonen(mod).filter(s=>String(s.id).startsWith('reken'));
  for(const s of sj){ for(let i=0;i<200;i++){ const rng=M.maakRng(1000+i*7+id.length); let q; try{q=M.maakVraag(mod,s.id,2,rng)}catch(e){out.push({id,s:s.id,err:String(e).slice(0,120)});break}
    out.push({id,s:s.id,soort:s.soort||s.type,model:!!s.model,q:JSON.parse(JSON.stringify(q,(k,v)=>typeof v==='function'?undefined:v))}) } } }
(await import('fs')).writeFileSync('/tmp/stroomnet.json',JSON.stringify(out));
const c={};for(const x of out){const k=x.id+'|'+x.s+(x.err?'|ERR '+x.err:'');c[k]=(c[k]||0)+1}
console.log(Object.keys(c).length, JSON.stringify(c).slice(0,1800));
const ex=out.find(x=>x.q&&x.s.includes('verlies'))||out.find(x=>x.q); console.log(JSON.stringify(ex).slice(0,2500));
