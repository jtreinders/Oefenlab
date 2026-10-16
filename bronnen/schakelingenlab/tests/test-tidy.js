const { chromium } = require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1366,height:820}});
const errs=[];p.on('pageerror',e=>errs.push('ERR '+e.message));
await p.goto('file:///home/claude/lab/schakelingenlab.html'); await p.waitForTimeout(600);
await p.evaluate(()=>{
  Circuit.elements=[];
  function W(t1,t2){const w=new Wire(0,0);w.a={...t1};w.b={...t2};Circuit.elements.push(w);return w;}
  // nabootsing rommelige schakeling uit screenshot 1
  const bt=new Battery(-280,-260), sw=new Switch(-300,-60), rl=new Relay(30,-110), ps=new Supply(0,40), L=new Lamp(260,-10);
  ps.V=4; sw.closed=true;
  Circuit.elements.push(bt,sw,rl,ps,L);
  const B=bt.terms(), S=sw.terms(), R=rl.terms(), P=ps.terms(), La=L.terms();
  W(B[0],S[0]); W(B[1],R[0]); W(S[1],R[1]);
  const j1={x:-180,y:280}, j2={x:40,y:270};
  W(R[4],j1); W(j1,P[0]); W(P[1],j2); W(j2,La[0]);
  const j3={x:320,y:-200}; W(R[3],j3); W(j3,La[1]);
  W(La[0],{x:300,y:240}); W(La[1],{x:410,y:240});   // losse uiteinden
  fitView();
});
await p.waitForTimeout(800); await p.screenshot({path:'/home/claude/lab/t1.png'});
const before=await p.evaluate(()=>({I:Circuit.elements[4].I}));
await p.click('#btnTidy'); await p.waitForTimeout(1200); await p.screenshot({path:'/home/claude/lab/t2.png'}); console.log(await p.evaluate(()=>Circuit.elements.filter(isWire).map(w=>[w.a.x,w.a.y,w.b.x,w.b.y].join(',')).join(' | ')));
const after=await p.evaluate(()=>({I:Circuit.elements.find(e=>e.type==='lamp').I, wires:Circuit.elements.filter(isWire).length, toast:document.querySelector('#toast span').textContent}));
console.log(JSON.stringify({before,after}));
// voorbeeldschakeling ordenen
await p.click('#toastUndo'); await p.waitForTimeout(300);
console.log('undo wires', await p.evaluate(()=>Circuit.elements.filter(isWire).length));
await p.evaluate(()=>{Circuit.elements=[]; example(); fitView();}); await p.click('#btnTidy'); await p.waitForTimeout(1500); await p.screenshot({path:'/home/claude/lab/t3.png'});
console.log(await p.evaluate(()=>document.querySelector('#toast span').textContent));
console.log(errs.join('\n')); await b.close();})();
