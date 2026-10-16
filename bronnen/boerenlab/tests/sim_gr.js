const B=require('./engine_gr.js');const SC=B.SCENARIO;
const ROT={poot:'tarwe',tarwe:'biet',biet:'ui',ui:'poot',gras:'gras',mais:'mais',bloem:'bloem',braak:'tarwe'};
function plan(s,strat){
  s.velden.forEach((v,i)=>{ if(!v.eigen||v.zon) return; const prev=v.vorig[v.vorig.length-1]||'tarwe'; B.plant(s,i, strat.gewas? strat.gewas(s,i,prev): ROT[prev]||'tarwe'); });
  if(strat.extra) strat.extra(s);
  // werkdruk: hire to cover
  const tekort=B.werkNodig(s)-B.werkFamilie(s); B.zetPersoneel(s, tekort>0? Math.ceil(tekort*2)/2 : 0);
}
function play(seed,strat){ const s=B.nieuwSpel(seed); let neg=0;
  while(!s.klaar){ if(s.keuze) B.beslis(s, strat.keuze? strat.keuze(s):false); if(s.klaar) break; plan(s,strat); const R=B.oogstJaar(s); if(R.resultaat<0) neg++; B.volgendJaar(s);} 
  return {s,neg,sc:B.score(s)}; }
const strats={
  passief:{},
  veelpoot:{gewas:(s,i,prev)=> ['gras','mais'].includes(prev)?prev:(i%2?'poot':'ui')},
  slim:{keuze:s=>['weidegang','camping','has','windmolen','zonnepark'].includes(s.keuze.id), extra:s=>{
     for(const id of ['vloer','precisie','drainage','zon','robot','loods','beregening']) if(!s.bezit[id] && s.bank>SC.investeringen[id].prijs-50000) B.investeer(s,id);
     if(s.bank>200000) B.aflossen(s,s.bank-100000);
     B.zetPerJaar(s,'verzekering',true);
  }},
};
for(const [n,st] of Object.entries(strats)){
  const res=[];for(let k=1;k<=300;k++) res.push(play(k*11+5,st));
  const e={};res.forEach(r=>e[r.s.einde]=(e[r.s.einde]||0)+1);
  const avg=f=>Math.round(res.reduce((t,r)=>t+f(r),0)/res.length);
  console.log(n.padEnd(9),JSON.stringify(e),'verm',avg(r=>r.sc.vermogen/1000)+'k','res',avg(r=>r.sc.resultaat/1000)+'k','slechtste',avg(r=>r.sc.slechtste/1000)+'k','neg',avg(r=>r.neg*10)/10,'nat',avg(r=>r.sc.natuur),'opv',avg(r=>r.sc.opvolger?100:0)+'%','bank',avg(r=>r.s.bank/1000)+'k','schuld',avg(r=>r.s.schuld/1000)+'k','ha',avg(r=>r.sc.hectare));
}
