const { chromium } = require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:760}});
const errs=[];p.on('pageerror',e=>errs.push('ERR '+e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.goto('file:///home/claude/lab/schakelingenlab.html');
await p.waitForTimeout(2500);await p.screenshot({path:'/home/claude/lab/s1.png'});
const js=process.argv[2]; if(js){ const r=await p.evaluate(js); console.log(JSON.stringify(r)); await p.waitForTimeout(2500); await p.screenshot({path:'/home/claude/lab/s2.png'});}
console.log(errs.join('\n'));await b.close();})();
