const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({executablePath:'/opt/pw-browsers/chromium'}).catch(()=>chromium.launch());
const errs=[];const U='file:///home/claude/vergelijkingen/';
const ctx=await b.newContext({viewport:{width:1000,height:1100}});
const pg=await ctx.newPage();pg.on('pageerror',e=>errs.push('PE '+pg.url().split('/').pop()+' '+e.message));pg.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
const N=+process.argv[2]||12;
for(const L of ['k','t','h']){
 await pg.goto(U+'index.html');await pg.evaluate(l=>{localStorage.clear();localStorage.setItem('vergelijkingen-niveau',l)},L);await pg.reload();
 const cards=await pg.$$eval('#cards a',a=>a.map(x=>x.getAttribute('href')));
 console.log('== niveau',L,cards.join(' '));
 for(const f of cards){
  await pg.goto(U+f+'#oefen');await pg.reload();await pg.waitForTimeout(300);
  await pg.click('#views button[data-v="oefen"]');
  const parts=await pg.$$eval('#tabs button',x=>x.map(b=>b.dataset.id));
  const res=[];
  for(const p of parts){
   await pg.click(`#tabs button[data-id="${p}"]`);await pg.waitForTimeout(150);
   if(await pg.$('#stage iframe')){res.push(p+':app');continue}
   let heads=[];
   for(let n=0;n<N;n++){heads.push((await pg.innerText('.som')).replace(/\s+/g,' ').slice(0,70));
     let g=0; while(true){ if(await pg.$('#nextTask'))break; const before=await pg.$$eval('.steps li.ok',x=>x.length); const ok=await pg.evaluate(()=>window.__solve()); if(!ok)break; for(let w=0;w<40;w++){ if(await pg.$('#nextTask'))break; const now=await pg.$$eval('.steps li.ok',x=>x.length); if(now>before)break; await pg.waitForTimeout(60)} if(++g>14){errs.push('loop '+f+' '+p+' '+heads[n]+' :: '+(await pg.innerText('#stage')).slice(0,400));break} }
     if(!(await pg.$('#nextTask'))){errs.push('niet af '+f+' '+p+' '+heads[n]);break}
     await pg.click('#nextTask');}
   res.push(p+'('+heads.length+')');
   if(L==='t'&&f!=='index.html') console.log('   ',f,p,'|',heads[0]);
  }
  const nav=await pg.innerText('#nav');const top=await pg.innerText('#lesnr');
  console.log(' ',f,res.join(' '),'| ',top.replace(/\n/g,' '),'|',nav.replace(/\n/g,' / '));
 }
}
console.log('errs',errs.slice(0,12));await b.close()})();
