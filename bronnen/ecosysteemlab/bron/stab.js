const {E}=require('./test.js');
for(const h of ['bos','noordzee']) for(const mode of ['simpel','complex']){
 const base=E.newGame(h,mode); const m=base.model;
 m.P.forEach((p,i)=>{ const st=E.newGame(h,mode); st.B[i]*=1.3;
  let traj=[]; for(let r=0;r<80;r++){E.nextRound(st); traj.push(st.B.map((b,k)=>b/m.P[k].B0));}
  const dev=t=>Math.max(...t.map(x=>Math.abs(x-1)));
  const ext=st.extinct.filter(x=>x).length;
  console.log(h,mode,p.id.padEnd(9),'r10',dev(traj[9]).toFixed(2),'r40',dev(traj[39]).toFixed(2),'r80',dev(traj[79]).toFixed(2), ext?'EXT'+ext:'');
 });}
