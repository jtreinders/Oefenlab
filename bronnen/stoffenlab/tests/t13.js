const { chromium } = require('playwright');
(async()=>{ const b=await chromium.launch({executablePath:'/opt/pw-browsers/chromium'}); const p=await b.newPage({viewport:{width:375,height:800}});
 const errs=[]; p.on('pageerror',e=>errs.push(e.message));
 for(const a of (process.argv[2]||'stoffenlab,scheidingslab,meetlab,gaslab,materialenlab').split(',')){ await p.goto('file:///home/claude/stoffenlab/out/los/'+a+'.html'); await p.waitForTimeout(300);
  const ids=await p.evaluate(()=>LEVELS.filter(l=>l.id!=='door').map(l=>l.id));
  for(const t of ['oefen','verken','uitleg']) for(const id of ids){ await p.evaluate(([t,id])=>{ if(t==='oefen'){goTab('oefen'); round=null; Q=null; render();} else goTab(t,id); },[t,id]); await p.waitForTimeout(120);
   const ov=await p.evaluate(()=>document.documentElement.scrollWidth); if(ov>376) console.log(a,t,id,'overflow',ov, await p.evaluate(()=>[...document.querySelectorAll('body *')].filter(e=>e.getBoundingClientRect().right>378).slice(-3).map(e=>e.tagName+'.'+e.className).join(';'))); } }
 console.log('errs',errs); await b.close(); })();
