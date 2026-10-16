const {chromium}=require('playwright');
// gebruik: node shot.js app breedte "js;js;..." prefix
(async()=>{const [app,w,cmds,pre]=process.argv.slice(2); const b=await chromium.launch({executablePath:'/opt/pw-browsers/chromium'});const p=await b.newPage({viewport:{width:+w,height:900}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///home/claude/stoffenlab/out/los/'+app+'.html');await p.evaluate(()=>localStorage.setItem(APPID+'-geenvoorspelling','1'));await p.reload();await p.waitForTimeout(400);
let k=0; for(const c of cmds.split(';;')){ await p.evaluate(c); await p.waitForTimeout(900); await p.screenshot({path:`${pre}_${k++}.png`,fullPage:false}); }
console.log('errs',errs); await b.close();})();
