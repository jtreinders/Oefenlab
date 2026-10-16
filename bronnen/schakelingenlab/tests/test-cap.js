const { chromium } = require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:760}});
const errs=[];p.on('pageerror',e=>errs.push('ERR '+e.message));
await p.goto('file:///home/claude/lab/schakelingenlab.html'); await p.waitForTimeout(500);
const r=await p.evaluate(()=>{
  function W(t1,t2){const w=new Wire(0,0);w.a={...t1};w.b={...t2};Circuit.elements.push(w);return w;}
  function run(sec){for(let i=0;i<Math.round(sec*60);i++){solveCircuit(1/60);for(const e of Circuit.elements)e.update(1/60);} }
  Circuit.elements=[]; const bt=new Battery(0,0); bt.r=0; const R=new Resistor(0,200); R.R=1000; const C=new Capacitor(300,100); const sw=new Switch(-200,100); sw.closed=true;
  Circuit.elements.push(bt,R,C,sw); const tb=bt.terms(),tr=R.terms(),tc=C.terms(),ts=sw.terms();
  W(tb[1],ts[0]); W(ts[1],tr[0]); W(tr[1],tc[0]); W(tc[1],tb[0]);
  const o={}; run(1); o.U1=C.U; o.exp1=4.5*(1-Math.exp(-1)); run(4); o.U5=C.U; o.Ileak=C.I;
  sw.closed=false; run(10); o.afterOpen10s=C.U;
  // rotate test: free angle
  Circuit.elements=[]; const L=new Lamp(0,0); const w=new Wire(0,0); w.a={...L.terms()[1]}; w.b={x:200,y:0}; Circuit.elements.push(L,w);
  setAngle(L, Math.PI/6, attachedTo(L)); o.rotFollow = Math.hypot(w.a.x-L.terms()[1].x, w.a.y-L.terms()[1].y);
  return o;});
console.log(JSON.stringify(r,null,1));
await p.evaluate(()=>{Circuit.elements=[]; example(); const c=new Capacitor(-100,-300); Circuit.elements.push(c, new Switch(-330,-200), new PushBtn(-330,-120), new Toggle(-180,-200), new Fuse(-180,-120), new Rheostat(150,60), new Battery(150,140)); fitView();});
await p.check('input[value=schema]'); await p.waitForTimeout(1500);
await p.screenshot({path:'/home/claude/lab/sch.png'});
console.log(errs.join('\n')); await b.close();})();
