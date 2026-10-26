const {chromium}=require('playwright');
(async()=>{const [w,cmds,pre]=process.argv.slice(2); const b=await chromium.launch({executablePath:'/opt/pw-browsers/chromium',args:['--use-gl=swiftshader','--enable-unsafe-swiftshader']});const p=await b.newPage({viewport:{width:+w,height:900}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{ if(m.type()==='error') errs.push(m.text()); });
await p.goto('http://localhost:8765/scheikunde/deeltjeslab.html');await p.evaluate(()=>localStorage.setItem('deeltjeslab-geenvoorspelling','1'));await p.reload();await p.waitForTimeout(500);
let k=0; for(const c of cmds.split(';;')){ await p.evaluate(c); await p.waitForTimeout(2500); await p.screenshot({path:`${pre}_${k++}.png`}); }
console.log('canvas',await p.evaluate(()=>document.querySelectorAll('.v3d canvas').length),'errs',errs.slice(0,5)); await b.close();})();
