const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({executablePath:'/opt/pw-browsers/chromium'});
const U='file:///home/claude/site/wiskunde/vlakke-figuren/';
const W=+process.argv[2]||1100; const list=process.argv.slice(3);
const pg=await b.newPage({viewport:{width:W,height:900}});
pg.on('pageerror',e=>console.log('PAGEERR',e.message));
await pg.goto(U+'index.html');await pg.evaluate(()=>localStorage.setItem('vlakke-figuren-niveau','t'));
for(const it of list){const [f,view,part,steps]=it.split(':');
 await pg.goto(U+f+(part?'#'+part:''));await pg.waitForTimeout(200);
 await pg.click('#views button[data-v="'+view+'"]');await pg.waitForTimeout(300);
 for(let i=0;i<(+steps||0);i++){ if(view==='oefen'){await pg.evaluate(()=>window.__solve());} else {const nb=await pg.$('#player .sc-next:not([disabled])');if(nb)await nb.click();} await pg.waitForTimeout(view==='oefen'?250:1900)}
 const name='shots/'+W+'_'+f.replace('.html','')+'_'+view+(part||'')+(steps||'')+'.png';
 await pg.screenshot({path:name,fullPage:true});console.log(name)}
await b.close()})();
