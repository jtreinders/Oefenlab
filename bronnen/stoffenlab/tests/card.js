const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({executablePath:'/opt/pw-browsers/chromium'});const p=await b.newPage({viewport:{width:960,height:480},deviceScaleFactor:1});
await p.goto('file:///home/claude/stoffenlab/out/los/deeltjeslab.html');await p.waitForTimeout(400);
await p.evaluate(()=>{ const ps=psSVG({mode:'binas',mark:['Na','Cl']}); const tr=transferSVG('Na','Cl',1);
 document.body.innerHTML=`<div style="width:960px;height:480px;background:#f3f6fb;display:flex;align-items:center;gap:10px;padding:16px;box-sizing:border-box"><div style="flex:1.45">${ps}</div><div style="flex:1;background:#fff;border-radius:16px">${tr}</div></div>`; });
await p.waitForTimeout(200); await p.screenshot({path:'deeltjeslab_card.png'}); await b.close();})();
