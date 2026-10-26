const { chromium } = require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1366,height:820}});
const errs=[];p.on('pageerror',e=>errs.push('ERR '+e.message));
await p.goto('file:///home/claude/lab/schakelingenlab.html'); await p.waitForTimeout(600);
const r=await p.evaluate(()=>{
  const o={};
  function W(t1,t2){const w=new Wire(0,0);w.a={...t1};w.b={...t2};Circuit.elements.push(w);return w;}
  function run(sec){for(let i=0;i<Math.round(sec*60);i++){solveCircuit(1/60);for(const e of Circuit.elements)e.update(1/60);} }
  // transistor als schakelaar: 9V, Rc=470 naar C, Rb via voeding2 naar B
  Circuit.elements=[]; const ps=new Supply(0,0); ps.V=9; const Rc=new Resistor(0,200); Rc.R=470; const tr=new Transistor(300,100); const Rb=new Resistor(0,400); Rb.R=100000; const pb=new Supply(0,600); pb.V=0;
  Circuit.elements.push(ps,Rc,tr,Rb,pb);
  const P=ps.terms(), C=Rc.terms(), T=tr.terms(), B=Rb.terms(), Q=pb.terms();
  W(P[1],C[0]); W(C[1],T[1]); W(T[2],P[0]); W(Q[1],B[0]); W(B[1],T[0]); W(Q[0],P[0]);
  o.trans=[0,0.5,0.7,1,2,5,10].map(v=>{pb.V=v; run(0.1); return [v, +(tr.IB*1e6).toFixed(2)+' µA', +(tr.IC*1000).toFixed(3)+' mA', +tr.Vce.toFixed(3), +tr.Vbe.toFixed(3)];});
  // relais
  Circuit.elements=[]; const ps2=new Supply(0,0); const rl=new Relay(300,0); const lamp=new Lamp(300,300); const bt=new Battery(0,300); bt.E=6;
  Circuit.elements.push(ps2,rl,lamp,bt); const S2=ps2.terms(), R2=rl.terms(), L2=lamp.terms(), B2=bt.terms();
  W(S2[1],R2[0]); W(R2[1],S2[0]); W(B2[1],R2[4]); W(R2[2],L2[0]); W(L2[1],B2[0]);
  o.relay=[0,2,3,4,5,3,2,1,0].map(v=>{ps2.V=v; run(0.3); return [v, rl.on, +lamp.I.toFixed(3)];});
  // motor
  Circuit.elements=[]; const bt3=new Battery(0,0); bt3.E=4.5; bt3.r=0.2; const m=new Motor(300,0); Circuit.elements.push(bt3,m); const B3=bt3.terms(), M3=m.terms(); W(B3[1],M3[0]); W(M3[1],B3[0]);
  solveCircuit(1/60); o.motorStart=m.I; run(3); o.motorRun={I:m.I, rpm:Math.round(m.rpm)}; m.load=0.5; run(2); o.motorLoad={I:m.I,rpm:Math.round(m.rpm)}; m.load=1; run(2); o.motorStall={I:m.I,rpm:Math.round(m.rpm)};
  // zoemer omgekeerd
  Circuit.elements=[]; const bt4=new Battery(0,0); const z=new Buzzer(300,0); Circuit.elements.push(bt4,z); W(bt4.terms()[1],z.terms()[0]); W(z.terms()[1],bt4.terms()[0]); run(0.2); o.buzz={I:z.I,loud:z.loud};
  // reed + magneet
  Circuit.elements=[]; const rd=new Reed(0,0); const mg=new Magnet(400,0); Circuit.elements.push(rd,mg); run(0.1); o.reedFar=rd.closed; mg.x=60; mg.y=-20; run(0.1); o.reedNear=rd.closed;
  return o;});
console.log(JSON.stringify(r)); console.log(errs.join('\n')); await b.close();})();
