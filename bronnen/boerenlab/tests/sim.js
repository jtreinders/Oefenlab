const B=require('./engine.js');const SC=B.SCENARIO;
function play(seed,strat){
  const s=B.nieuwSpel(seed);let hongerJaren=0;
  while(!s.klaar){
    if(s.keuze) B.beslis(s, strat.keuze?strat.keuze(s):false);
    strat.plan(s);
    const R=B.oogstJaar(s); if(R.voedsel.honger>0.02) hongerJaren++;
    B.volgendJaar(s);
  }
  return {s,einde:s.einde,jaar:s.jaar,score:B.score(s),hongerJaren};
}
function vulVelden(s,keuzeFn){
  const cap=B.werkkracht(s);let n=0;
  s.velden.forEach((v,i)=>{ if(v.gewas) return; if(B.werkNodig(s)+1>cap+0.01) return; const g=keuzeFn(s,i,v); if(g) B.plant(s,false,i,g); });
}
const strats={
  gierst:{plan:s=>vulVelden(s,()=> 'gierst')},
  katoen:{plan:s=>vulVelden(s,(s,i)=> i%3==0?'gierst':'katoen')},
  mais:{plan:s=>vulVelden(s,()=> 'mais')},
  slim:{keuze:s=>['proef','bruiloft'].includes(s.keuze.id),plan:s=>{
    for(const id of ['schuur','zai','compost','hakken','coop','telefoon','put','veearts','school','kar','kliniek','weg']) if(!s.bezit[id] && s.geld>SC.spullen[id].prijs+40) B.koop(s,id);
    s.familie.forEach(p=>{ if(p.levend && p.leeftijd>=6 && p.leeftijd<=12 && p.taak!=='school' && s.geld>30) B.zetTaak(s,p.id,'school'); });
    if(s.geld>80 && s.dieren.geit<8) B.koopDier(s,'geit');
    if(s.schuld>0 && s.geld>40) B.los(s,s.geld-30);
    vulVelden(s,(s,i,v)=> s.geld<10?'gierst': v.bodem<0.5?'pinda': (i%4==0?'pinda': i%4==1?'sorghum':'gierst'));
    if(s.bezit.put) s.tuin.forEach((v,i)=>{ if(B.werkNodig(s)+1.5<=B.werkkracht(s)) B.plant(s,true,i,'groente'); });
  }}
};
for(const [n,st] of Object.entries(strats)){
  const res=[];for(let k=1;k<=400;k++) res.push(play(k*7+3,st));
  const e={};res.forEach(r=>e[r.einde]=(e[r.einde]||0)+1);
  const avg=f=>Math.round(res.reduce((t,r)=>t+f(r),0)/res.length);
  console.log(n.padEnd(8),JSON.stringify(e),'jaren',avg(r=>r.jaar-1),'bezit',avg(r=>r.score.bezit),'opl',avg(r=>r.score.opleiding),'gez',avg(r=>r.score.gezondheid),'bodem',avg(r=>r.score.bodem),'levend',avg(r=>r.score.levend*100)/100,'honger',avg(r=>r.hongerJaren*10)/10);
}
// trace a failing slim game
for(let k=1;k<=400;k++){ const r=play(k*7+3,strats.slim); if(r.einde==='schuld'){ 
  const s=r.s; console.log('seed',k*7+3,'jaar',s.jaar); s.geschiedenis.forEach(h=>console.log(JSON.stringify(h))); console.log(JSON.stringify(s.bezit), JSON.stringify(s.dieren), s.familie.map(p=>p.naam+p.leeftijd+p.taak+p.gezondheid).join(' ')); break; } }
strats.mix={keuze:s=>false,plan:s=>{ if(!s.bezit.schuur&&s.geld>100) B.koop(s,'schuur'); if(s.schuld>0&&s.geld>30) B.los(s,s.geld-20); let food=0; const need=B.voedselNodig(s);
  vulVelden(s,(s,i,v)=>{ if(food<need*1.1||s.geld<12){ food+=170*(0.4+0.6*v.bodem)*0.8; return 'gierst';} return 'katoen'; }); }};
strats.passief={plan:s=>vulVelden(s,(s,i)=> i%2?'sorghum':'gierst')};
for(const n of ['mix','passief']){ const st=strats[n];
  const res=[];for(let k=1;k<=400;k++) res.push(play(k*7+3,st));
  const e={};res.forEach(r=>e[r.einde]=(e[r.einde]||0)+1);
  const avg=f=>Math.round(res.reduce((t,r)=>t+f(r),0)/res.length);
  console.log(n.padEnd(8),JSON.stringify(e),'jaren',avg(r=>r.jaar-1),'bezit',avg(r=>r.score.bezit),'gez',avg(r=>r.score.gezondheid),'bodem',avg(r=>r.score.bodem));}
