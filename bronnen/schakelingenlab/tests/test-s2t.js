const { chromium } = require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:800}});
const errs=[];p.on('pageerror',e=>errs.push('ERR '+e.message));
await p.goto('file:///home/claude/lab/schakelingenlab.html'); await p.waitForTimeout(800);
const r=await p.evaluate(()=>{
  const o={};
  function W(t1,t2){const w=new Wire(0,0);w.a={...t1};w.b={...t2};Circuit.elements.push(w);return w;}
  function run(sec){for(let i=0;i<Math.round(sec*60);i++){solveCircuit(1/60);for(const e of Circuit.elements)e.update(1/60);} }
  o.lampI = Circuit.elements[1].I;
  // diode karakteristiek via voeding + 10 ohm
  Circuit.elements=[]; let ps=new Supply(0,0), R=new Resistor(0,200), D=new Diode(300,100); R.R=10; R.Pmax=25; Circuit.elements.push(ps,R,D);
  let tp=ps.terms(), tr=R.terms(), td=D.terms(); W(tp[1],tr[0]); W(tr[1],td[0]); W(td[1],tp[0]);
  o.diode=[0.3,0.6,1,2,5,10].map(v=>{ps.V=v; run(0.2); return [v, +D.U.toFixed(3), +(D.I*1000).toFixed(2)+' mA'];});
  // omgekeerd
  Circuit.elements=[]; ps=new Supply(0,0); R=new Resistor(0,200); D=new Diode(300,100); R.R=10; Circuit.elements.push(ps,R,D); ps.V=5;
  tp=ps.terms(); tr=R.terms(); td=D.terms(); W(tp[1],tr[0]); W(tr[1],td[1]); W(td[0],tp[0]); run(0.2); o.diodeRev=D.I;
  // diode temp
  Circuit.elements=[]; ps=new Supply(0,0); R=new Resistor(0,200); D=new Diode(300,100); R.R=1000; Circuit.elements.push(ps,R,D); ps.V=5;
  tp=ps.terms(); tr=R.terms(); td=D.terms(); W(tp[1],tr[0]); W(tr[1],td[0]); W(td[1],tp[0]);
  ENV.T=20; run(0.2); const u20=D.U; ENV.T=70; run(0.2); o.diodeTempCoef_mV_per_K=(D.U-u20)/50*1000; ENV.T=20;
  // LED module via + en -
  Circuit.elements=[]; ps=new Supply(0,0); const L=new LED(300,100); Circuit.elements.push(ps,L);
  tp=ps.terms(); let tl=L.terms(); W(tp[1],tl[0]); W(tl[1],tp[0]);
  o.led=[1,2,3,5,9,12].map(v=>{ps.V=v; run(0.2); return [v, +L.UD.toFixed(3), +(L.IL*1000).toFixed(2)];});
  // LED direct op UD met 5V -> doorbranden
  Circuit.elements=[]; ps=new Supply(0,0); ps.V=5; const L2=new LED(300,100); Circuit.elements.push(ps,L2);
  tp=ps.terms(); tl=L2.terms(); W(tp[1],tl[2]); W(tl[1],tp[0]); run(1); o.ledDirectBurnt=L2.burnt;
  // LDR / NTC / PTC waarden
  const ldr=new LDR(0,0); o.ldr=[0.1,10,300,1000,100000].map(l=>{ENV.lux=l; return [l, Math.round(ldr.Rtarget())];}); ENV.lux=300;
  const ntc=new NTC(0,0); o.ntc=[0,25,50,100].map(t=>[t,Math.round(ntc.R(t))]);
  const ptc=new PTC(0,0); o.ptc=[20,60,80,90,100,120].map(t=>[t,Math.round(ptc.R(t))]);
  // NTC volgt omgeving
  Circuit.elements=[]; const bt=new Battery(0,0); const n=new NTC(300,0); Circuit.elements.push(bt,n); W(bt.terms()[1],n.terms()[0]); W(n.terms()[1],bt.terms()[0]);
  ENV.T=80; run(3); o.ntcT3s=n.Tc; run(30); o.ntcT33s=n.Tc; ENV.T=20;
  // zonnecel open klem en kortsluitstroom
  Circuit.elements=[]; const sc=new Solar(0,0); const rr_=new Resistor(300,0); rr_.R=1e6; Circuit.elements.push(sc,rr_);
  W(sc.terms()[0],rr_.terms()[0]); W(rr_.terms()[1],sc.terms()[1]);
  o.solar=[[300],[1000],[10000],[100000]].map(([l])=>{ENV.lux=l; rr_.R=1e6; run(0.1); const voc=sc.U; rr_.R=0.1; run(0.1); return [l, +voc.toFixed(3)+' V', +(-sc.I*1000).toFixed(1)+' mA'];});
  ENV.lux=300;
  return o;});
console.log(JSON.stringify(r,null,0)); console.log(errs.join('\n')); await b.close();})();
