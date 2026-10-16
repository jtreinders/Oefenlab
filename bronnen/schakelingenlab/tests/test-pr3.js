const { chromium } = require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1366,height:820}});
const errs=[];p.on('pageerror',e=>errs.push('ERR '+e.message));
await p.goto('file:///home/claude/lab/practicum.html#e1'); await p.waitForTimeout(600);
const r=await p.evaluate(()=>new Promise(res=>{
  const parts=[['B','batterij',0,-200],['SA','schakelaar',-200,-60],['SB','schakelaar',0,40],['L1','lamp',200,40],['L2','lamp',-300,120],['L3','lamp',-150,120]];
  const nets=[['B.1','SA.0'],['SA.1','L2.1','L3.1','SB.0'],['SB.1','L1.1'],['L1.0','L2.0','L3.0','B.0']];
  const map={}, comps=[]; for (const [id,type,x,y] of parts){ const e=new TYPEMAP[type](x,y); Object.assign(e,PRESETS[type]||{}); map[id]=e; comps.push(e); }
  VIEW.mode='real'; const w=routeAll(comps, nets.map(n=>n.map(q=>{const [id,i]=q.split('.'); return {e:map[id],i:+i};}))); Circuit.elements=[...comps,...w]; fitView();
  controleer(); setTimeout(()=>res(document.querySelector('#tFb').innerText), 500); }));
console.log('e1', r);
// level met hints en foute controle
await p.evaluate(()=>openLevel('g2')); await p.waitForTimeout(300);
await p.click('#btnHint'); await p.click('#btnHint');
await p.evaluate(()=>{ const B=new Battery(-150,-50), L=new Lamp(100,-50); Circuit.elements.push(B,L); fitView(); });
await p.click('#btnCheck'); await p.waitForTimeout(600);
await p.screenshot({path:'/home/claude/lab/p3.png'});
await p.evaluate(()=>openLevel('b1')); await p.waitForTimeout(300); await p.click('.schemabox .tabs button[data-m=real]'); await p.waitForTimeout(300);
await p.screenshot({path:'/home/claude/lab/p4.png'});
await p.evaluate(()=>toonOverzicht()); await p.waitForTimeout(300); await p.screenshot({path:'/home/claude/lab/p5.png'});
console.log(errs.join('\n')); await b.close();})();
