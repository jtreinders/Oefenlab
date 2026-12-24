// simuleert een leerling die het goede antwoord afrondt; telt hoe vaak het lab dat fout rekent
const [,, pad, fn='klopt'] = process.argv; const M = await import(process.cwd()+'/'+pad); const L=M.ALLE_LEVELS||M.LEVELS;
const sig=(x,n)=>Number(x.toPrecision(n)); const d1=x=>Math.round(x*10)/10;
let n=0,r2=0,r3=0,rd=0; const vb=[];
for(const l of L)for(let i=0;i<300;i++){let q;try{q=M.maakVraag(l.id??l)}catch(e){break}
 for(const s of q.stappen||[]){ if(s.opties)continue; const a=s.antwoord??s.goed; if(typeof a!=='number'||a===0)continue; n++;
  const chk=v=> M.controleer? M.controleer(s,String(v).replace('.',',')) : s.rel!==undefined||s.tol!==undefined? M[fn](v,a,s.rel??s.tol) : M[fn](v,a);
  const ok=v=>{const r=chk(v);return r===true||r?.ok===true||r?.goed===true};
  if(!ok(a)){vb.push('EXACT FOUT '+a);continue}
  if(!ok(sig(a,3)))r3++; if(!ok(sig(a,2))){r2++; if(vb.length<5)vb.push(`${(s.vraag||'').slice(0,60)}: ${a} → ${sig(a,2)}`)}
  if(Math.abs(a)>=1&&Math.abs(a)<100&&!ok(d1(a)))rd++; }}
console.log(pad,`getalstappen ${n}; afgekeurd bij 3 cijfers ${r3}, bij 2 cijfers ${r2} (${(100*r2/n).toFixed(1)}%), bij 1 decimaal (1–100) ${rd}`); console.log('  vb:',vb.join(' | '));
