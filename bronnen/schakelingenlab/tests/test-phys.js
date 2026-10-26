const { chromium } = require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage();
const errs=[];p.on('pageerror',e=>errs.push('ERR '+e.message));
await p.goto('file:///home/claude/lab/schakelingenlab.html'); await p.waitForTimeout(500);
const r=await p.evaluate(()=>{
  const out={};
  function W(t1,t2){const w=new Wire(0,0);w.a={...t1};w.b={...t2};Circuit.elements.push(w);return w;}
  function reset(){Circuit.elements=[];}
  function run(sec){for(let i=0;i<sec*60;i++){solveCircuit();for(const e of Circuit.elements)e.update(1/60);} }
  // 1 serie batterij + weerstand
  reset(); let bt=new Battery(0,0), R=new Resistor(0,200); R.R=100; Circuit.elements.push(bt,R);
  let tb=bt.terms(), tr=R.terms(); W(tb[1],tr[0]); W(tr[1],tb[0]); run(0.1);
  out.t1={I:R.I, expect:4.5/(100.5+0.01)};
  // 2 met stroommeter bereik 0,05 A
  reset(); bt=new Battery(0,0); R=new Resistor(0,200); R.R=100; let am=new AmpMeter(400,0); Circuit.elements.push(bt,R,am);
  tb=bt.terms(); tr=R.terms(); let ta=am.terms(); W(tb[1],ta[2]); W(ta[3],tr[0]); W(tr[1],tb[0]); run(3);
  out.t2={I:R.I, defl:am.defl, needle:am.th, expect:4.5/(100.5+2+0.015)};
  // 3 spanningsmeter 15 V over weerstand
  reset(); bt=new Battery(0,0); R=new Resistor(0,200); R.R=100; let vm=new VoltMeter(400,0); Circuit.elements.push(bt,R,vm);
  tb=bt.terms(); tr=R.terms(); let tv=vm.terms(); W(tb[1],tr[0]); W(tr[1],tb[0]); W(tr[0],tv[1]); W(tr[1],tv[3]); run(3);
  out.t3={U:R.U, defl:vm.defl, reading_V:vm.th*15};
  // 4 zekering 1 A met 2 ohm
  reset(); bt=new Battery(0,0); R=new Resistor(0,200); R.R=2.2; R.Pmax=25; let f=new Fuse(200,0); Circuit.elements.push(bt,R,f);
  tb=bt.terms(); tr=R.terms(); let tf=f.terms(); W(tb[1],tf[0]); W(tf[1],tr[0]); W(tr[1],tb[0]); solveCircuit(); out.t4={I0:R.I}; run(1); out.t4.blown=f.blown; out.t4.Iafter=R.I;
  // 5 voeding stroombegrenzing
  reset(); let ps=new Supply(0,0); ps.V=12; ps.Ilim=2; R=new Resistor(0,200); R.R=1; R.Pmax=25; Circuit.elements.push(ps,R);
  let tp=ps.terms(); tr=R.terms(); W(tp[1],tr[0]); W(tr[1],tp[0]); run(0.1); out.t5={I:R.I,U:ps.U,cc:ps.cc};
  ps.Ilim=5; run(0.1); out.t5b={I:R.I,U:ps.U,cc:ps.cc};
  // 6 lamp op nominale spanning
  reset(); ps=new Supply(0,0); ps.V=6; let L=new Lamp(0,200); Circuit.elements.push(ps,L);
  tp=ps.terms(); let tl=L.terms(); W(tp[1],tl[0]); W(tl[1],tp[0]); solveCircuit(); L.update(0.0001); solveCircuit(); out.t6={inrush:L.I}; run(2); out.t6.I=L.I; out.t6.T=L.Tf; out.t6.R=L.R();
  // lamp karakteristiek
  out.t6.curve=[1,2,3,4,5,6,7,8].map(v=>{ps.V=v; run(1.5); return [v, +L.I.toFixed(3), L.burnt];});
  ps.V=10.5; run(2); out.t6.burntAt105=L.burnt;
  // 7 schuifweerstand als spanningsdeler, pos 0.25, onbelast
  reset(); bt=new Battery(0,0); bt.E=4; bt.r=0; let rh=new Rheostat(0,200); rh.pos=0.25; vm=new VoltMeter(400,0); Circuit.elements.push(bt,rh,vm);
  tb=bt.terms(); let th=rh.terms(); tv=vm.terms(); W(tb[1],th[1]); W(th[0],tb[0]); W(th[2],tv[2]); W(th[0],tv[3]); run(3);
  out.t7={reading:vm.th*3, expect:4*0.25};
  // 8 weerstandsdraad constantaan 1 m 0,3 mm
  const rw=new ResWire(0,0); out.t8={R:rw.R, expect:0.45e-6*1/(Math.PI*0.00015**2)};
  // 9 omgekeerde polariteit
  reset(); bt=new Battery(0,0); R=new Resistor(0,200); vm=new VoltMeter(400,0); Circuit.elements.push(bt,R,vm);
  tb=bt.terms(); tr=R.terms(); tv=vm.terms(); W(tb[1],tr[0]); W(tr[1],tb[0]); W(tr[1],tv[2]); W(tr[0],tv[3]); run(2); out.t9={needle:vm.th};
  // 10 ampèremeter direct over batterij op 0,05 A
  reset(); bt=new Battery(0,0); am=new AmpMeter(400,0); Circuit.elements.push(bt,am); tb=bt.terms(); ta=am.terms(); W(tb[1],ta[2]); W(ta[3],tb[0]); run(2); out.t10={blown:am.blown};
  // 11 wisselschakelaar + parallel
  reset(); bt=new Battery(0,0); bt.r=0; const R1=new Resistor(0,200), R2=new Resistor(0,400); R1.R=100;R2.R=100; Circuit.elements.push(bt,R1,R2);
  tb=bt.terms(); const t1=R1.terms(), t2=R2.terms(); W(tb[1],t1[0]);W(t1[0],t2[0]);W(t1[1],t2[1]);W(t2[1],tb[0]); run(0.1); out.t11={Itot:bt.I, expect:4.5/50};
  return out;});
console.log(JSON.stringify(r,null,1)); console.log(errs.join('\n')); await b.close();})();
