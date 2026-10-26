const { chromium } = require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1366,height:820}});
const errs=[];p.on('pageerror',e=>errs.push('ERR '+e.message));
await p.goto('file:///home/claude/lab/schakelingenlab.html'); await p.waitForTimeout(800);
await p.click('#btnMeas');
for (const v of [0.5,1,2,3,4,5,6]) { await p.evaluate(v=>{Circuit.elements[0].V=v;},v); await p.waitForTimeout(2200); await p.click('#mRead'); }
await p.locator('label:has(#chkPower)').click(); const r0=await p.evaluate(()=>VIEW.power); console.log('power',r0); const sc=await p.evaluate(()=>{const ps=Circuit.elements[0]; const k=ps.w(60,-22); const r=cv.getBoundingClientRect(); return [k.x*cam.s+cam.x+r.left,k.y*cam.s+cam.y+r.top];}); await p.mouse.click(sc[0],sc[1]); await p.waitForTimeout(300); console.log('supply on after click', await p.evaluate(()=>Circuit.elements[0].on)); await p.mouse.click(sc[0],sc[1]);
await p.waitForTimeout(300); await p.screenshot({path:'/home/claude/lab/m1.png'});
console.log(await p.evaluate(()=>JSON.stringify(MEAS.map(r=>[r.u,r.i]))));
console.log(errs.join('\n')); await b.close();})();
