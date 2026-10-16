const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({executablePath:'/opt/pw-browsers/chromium'});
const U='file:///home/claude/site/wiskunde/vlakke-figuren/';const pg=await b.newPage();
const errs=[];pg.on('pageerror',e=>errs.push('PAGEERR '+e.message));pg.on('console',m=>{if(m.type()==='error')errs.push('CONSOLE '+m.text())});
const pages=['namen.html','hoeken-driehoek.html','driehoeken-tekenen.html','parallellogram-ruit.html','vlieger-trapezium.html','hoeken-vierhoek.html','door-elkaar.html'];
const N=+process.argv[2]||3; const only=process.argv[3];
for(const L of ['k','t']){
 await pg.goto(U+'index.html');await pg.evaluate(l=>{localStorage.clear();localStorage.setItem('vlakke-figuren-niveau',l)},L);
 for(const f of pages){ if(only&&f!==only)continue;
  await pg.goto(U+f);await pg.waitForTimeout(150);
  await pg.click('#views button[data-v="oefen"]');
  const ids=await pg.$$eval('#tabs button',bs=>bs.map(b=>b.dataset.id));
  for(const id of ids){
   await pg.click('#tabs button[data-id="'+id+'"]');await pg.waitForTimeout(100);
   for(let i=0;i<N;i++){
    let guard=0;
    while(!(await pg.$('#nextTask'))&&guard<30){const s=await pg.evaluate(()=>{try{return window.__solve()}catch(e){return 'ERR '+e.message}});if(typeof s==='string')errs.push(L+' '+f+' '+id+' '+s);await pg.waitForTimeout(120);guard++}
    if(guard>=30){errs.push(L+' '+f+' '+id+' VAST: '+(await pg.innerText('#stage')).slice(0,200));break}
    await pg.click('#nextTask');
   }
   const c=await pg.$eval('#tabs button[data-id="'+id+'"] .c',e=>e.textContent);
   console.log(L,f,id,c);
  }
  await pg.click('#views button[data-v="uitleg"]');await pg.waitForTimeout(200);
  for(let k=0;k<40;k++){const nb=await pg.$('#player .sc-next:not([disabled]), #player .pl-next:not([disabled])');if(!nb)break;await nb.click();await pg.waitForTimeout(60)}
  await pg.click('#views button[data-v="vrij"]');await pg.waitForTimeout(200);
 }}
console.log('ERRORS',errs.length);errs.slice(0,40).forEach(e=>console.log(e));
await b.close()})();
