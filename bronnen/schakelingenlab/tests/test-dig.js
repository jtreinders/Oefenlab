const { chromium } = require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1366,height:820}});
const errs=[];p.on('pageerror',e=>errs.push('ERR '+e.message));
await p.goto('file:///home/claude/lab/schakelingenlab.html'); await p.waitForTimeout(600);
const r=await p.evaluate(()=>{
  Circuit.elements=[];
  function W(t1,t2){const w=new Wire(0,0);w.a={...t1};w.b={...t2};Circuit.elements.push(w);}
  const ps=new Supply(-300,40); ps.V=4; const L=new Lamp(0,-40); const da=new DigiAmp(0,140); const dv=new DigiVolt(0,-230);
  const ps2=new Supply(380,40); ps2.V=9; const led=new LED(380,-120); const dv2=new DigiVolt(380, 180);
  Circuit.elements.push(ps,L,da,dv,ps2,led,dv2);
  const P=ps.terms(),La=L.terms(),A=da.terms(),V=dv.terms(), Q=ps2.terms(), E=led.terms(), V2=dv2.terms();
  W(P[1],La[0]); W(La[1],A[1]); W(A[0],P[0]); W(La[0],V[0]); W(La[1],V[1]);
  W(Q[1],E[0]); W(E[1],Q[0]); W(E[2],V2[0]); W(E[1],V2[1]);
  fitView(); return 1;});
await p.waitForTimeout(2000);
console.log(await p.evaluate(()=>Circuit.elements.filter(e=>e instanceof DigiMeter).map(e=>e.disp())));
await p.screenshot({path:'/home/claude/lab/d1.png'});
await p.locator('label:has(input[value=schema])').click(); await p.waitForTimeout(400); await p.screenshot({path:'/home/claude/lab/d2.png'});
console.log(errs.join('\n')); await b.close();})();
