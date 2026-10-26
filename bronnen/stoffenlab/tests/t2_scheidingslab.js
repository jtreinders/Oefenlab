const { chromium } = require('playwright');
(async()=>{
 const b=await chromium.launch({executablePath:'/opt/pw-browsers/chromium'});
 const p=await b.newPage({viewport:{width:1280,height:860}});
 const errs=[];p.on('pageerror',e=>errs.push('PAGEERR '+e.message));p.on('console',m=>{if(m.type()==='error'&&!m.text().includes('ERR_TUNNEL'))errs.push(m.text())});
 await p.goto('file:///home/claude/stoffenlab/out/los/scheidingslab.html');
 await p.evaluate(()=>localStorage.setItem('scheidingslab-geenvoorspelling','1'));
 const dir='/home/claude/shots'; require('fs').mkdirSync(dir,{recursive:true});
 for(const niv of ['vmbo','havo']){
  await p.evaluate(n=>{localStorage.setItem('scheidingslab-niveau',JSON.stringify(n));},niv);
  await p.reload(); await p.waitForTimeout(500);
  const ids=await p.evaluate(n=>SL.LEVELS.filter(l=>l.niv.includes(n)).map(l=>l.id),niv);
  for(const id of ids){
   await p.click(`[data-level="${id}"]`); await p.waitForTimeout(500);
   for(let q=0;q<6;q++){
    if(false) await p.screenshot({path:`${dir}/${niv}-${id}-${q}a.png`});
    for(let k=0;k<12;k++){
     const st=await p.evaluate(()=>{ if(!Q||Q.done) return 'done'; const i=Q.si, s=Q.steps[i], w=document.querySelector('#wrap-'+i);
       if(s.t==='choice'){ const RR=[].concat(s.right); const bt=[...w.querySelectorAll("[data-v]")].find(x=>RR.includes(x.dataset.v)); const R=RR[0]; if(!bt) return 'nobtn '+R; bt.click(); return 'c'; }
       if(s.t==='num'){ s.fields.forEach(f=>{ const el=document.getElementById(`f-${i}-${f.id}`); el.value=f.show??fmtAns(f); el.dispatchEvent(new Event('input')); }); w.querySelector('.chk').click(); return 'n'; }
       if(s.t==='rows'){ s.rows.forEach((r,k)=>{ const g=w.querySelector(`[data-row="${k}"]`); [...g.querySelectorAll('.opt')].find(x=>x.dataset.v===r.right).click(); }); w.querySelector('.chk').click(); return 'r'; } });
     if(st==='done') break; if(st.startsWith('no')){ errs.push(niv+' '+id+' '+st); break; }
     await p.waitForTimeout(120);
    }
    const ok=await p.evaluate(()=>Q&&Q.done&&Q.mist===0); if(!ok){ const info=await p.evaluate(()=>Q?{si:Q.si,mist:Q.mist,label:Q.label,fb:[...document.querySelectorAll('.fb.bad')].map(x=>x.textContent).join('|')}:null); errs.push(niv+' '+id+' not clean '+JSON.stringify(info)); }
    
    try{ await p.click('#next',{timeout:3000}); }catch(e){ errs.push(niv+' '+id+' q'+q+' NO NEXT '+JSON.stringify(await p.evaluate(()=>Q?{si:Q.si,n:Q.steps.length,done:Q.done,label:Q.label,t:Q.steps.map(s=>s.t)}:'noQ'))); console.log(JSON.stringify(errs)); await p.screenshot({path:dir+'/ERR.png'}); process.exit(1);} await p.waitForTimeout(250);
   }
   const res=await p.evaluate(()=>document.querySelector('.sumgrid b')?.textContent);
   if(res!=='6') errs.push(niv+' '+id+' summary '+res);
   await p.click('#home'); await p.waitForTimeout(200);
  }
 }
 console.log(JSON.stringify(errs,null,1));
 await b.close();
})();
