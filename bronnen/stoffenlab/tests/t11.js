const { chromium } = require('playwright');
const apps=(process.argv[2]||'stoffenlab,scheidingslab,meetlab,gaslab,materialenlab').split(','); const deep=process.argv[3]!=='quick';
(async()=>{ const b=await chromium.launch({executablePath:'/opt/pw-browsers/chromium'});
 for(const app of apps){ const p=await b.newPage({viewport:{width:1280,height:900}});
  const errs=[]; p.on('pageerror',e=>errs.push('PAGEERR '+e.message+' | '+(e.stack||'').split('\n').slice(1,3).join(' | '))); p.on('console',m=>{ if(m.type()==='error'&&!m.text().includes('ERR_TUNNEL')&&!m.text().includes('ERR_FILE_NOT_FOUND')) errs.push('CONSOLE '+m.text()); });
  await p.goto('file:///home/claude/stoffenlab/out/los/'+app+'.html'); await p.waitForTimeout(500);
  const g=await p.evaluate(()=>{ const out=[]; for(const niv of ['vmbo','havo']) for(const L of SL.LEVELS){ if(!L.niv.includes(niv)) continue; for(const sup of ['full','medium','none']) for(let i=0;i<50;i++){ try{ const it=SL.GEN[L.id](sup,niv); if(!it||!it.steps||!it.steps.length) out.push(L.id+' nosteps'); it.steps.forEach(s=>{ if(s.t==='choice'){ const R=[].concat(s.right); if(!R.some(x=>s.opts.some(o=>o.v===x))) out.push(L.id+' right-not-in-opts: '+JSON.stringify(R)+' | '+s.title); }
   if(s.t==='rows') s.rows.forEach(r=>{ if(!(r.opts||s.opts).includes(r.right)) out.push(L.id+' row right missing '+r.right); });
   if(s.t==='num') s.fields.forEach(f=>{ if(!Number.isFinite(f.want)&&!f.ok) out.push(L.id+' want NaN '+s.title); }); }); }catch(e){ out.push(L.id+' '+sup+' '+niv+' ERR '+e.message+' '+e.stack.split('\n')[1]); } } } return [...new Set(out)].slice(0,20); });
  if(g.length) console.log(app,'GEN',g);
  if(deep) for(const niv of ['vmbo','havo']){
   await p.click(`#niv button[data-n="${niv}"]`); await p.waitForTimeout(150);
   const ids=await p.evaluate(()=>LEVELS.filter(l=>l.niv.includes(NIV)&&l.id!=='door').map(l=>l.id));
   for(const id of ids){
    await p.evaluate(id=>goTab('uitleg',id),id); await p.waitForTimeout(100);
    let n=0; while(n<30){ const dis=await p.$eval('#snext',x=>x.disabled); await p.waitForTimeout(250); if(dis) break; await p.click('#snext'); n++; }
    await p.evaluate(id=>goTab('verken',id),id); await p.waitForTimeout(250);
    const btns=await p.$$('#labui button, #labui .opt'); for(const bt of btns.slice(0,16)){ try{ await bt.click({timeout:400}); await p.waitForTimeout(100);}catch(e){} }
    const sl=await p.$$('#labui input[type=range]'); for(const s of sl){ await s.evaluate(x=>{x.value=x.max; x.dispatchEvent(new Event('input'));}); await s.evaluate(x=>{x.value=x.min; x.dispatchEvent(new Event('input'));}); }
   }
   await p.evaluate(()=>goTab('oefen')); await p.waitForTimeout(200);
  }
  console.log(app,'errors:',errs.length, errs.slice(0,8).join('\n')); await p.close(); }
 await b.close(); })();
