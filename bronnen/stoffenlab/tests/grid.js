const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({executablePath:'/opt/pw-browsers/chromium'});const p=await b.newPage({viewport:{width:1500,height:1000}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///home/claude/stoffenlab/out/los/deeltjeslab.html');await p.waitForTimeout(300);
const list=JSON.parse(process.argv[2]);
await p.evaluate(list=>{ document.body.innerHTML='<div id="g" style="display:grid;grid-template-columns:repeat(5,290px);gap:6px;background:#fff"></div>'; const g=document.getElementById('g');
 list.forEach(c=>{ const d=document.createElement('div'); d.style.border='1px solid #ccc'; try{ d.innerHTML=eval(c); }catch(e){ d.textContent=c+' ERR '+e.message; } g.appendChild(d); }); },list);
await p.screenshot({path:process.argv[3],fullPage:true}); console.log(errs); await b.close();})();
