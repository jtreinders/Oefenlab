global.ECO_DATA=require('./data.js'); const E=require('./engine.js');
function run(h,mode,N,setup,ev){ const st=E.newGame(h,mode); if(setup)setup(st);
 for(let r=0;r<N;r++){ E.nextRound(st, ev?ev(r,st):null); }
 return st;}
function show(st,label){ const m=st.model; const last=st.history[st.history.length-1];
 console.log('--',label,'ronde',st.ronde,'alive',E.alive(st),'o2',st.o2.toFixed(0));
 console.log(m.P.map((p,i)=>p.id+':'+(st.extinct[i]?'X':Math.round(100*st.B[i]/p.B0))).join(' '));
 if(st.mode==='complex'){const t=E.totals(st),t0=st.total0; console.log('Cbal',(t.C/t0.C).toFixed(6),'Nbal',(t.N/t0.N).toFixed(6),'co2%',Math.round(100*st.co2/m.eq.co2),'nit%',Math.round(100*st.nit/m.eq.nit),'det%',Math.round(100*st.det/m.eq.Det),'dec%',Math.round(100*st.Bd/m.dec.B0));}}
module.exports={run,show,E};
if(require.main===module){
for(const h of ['bos','noordzee']) for(const mode of ['simpel','complex']){
  show(run(h,mode,1),h+' '+mode+' r1'); show(run(h,mode,50),h+' '+mode+' r50');}
}
