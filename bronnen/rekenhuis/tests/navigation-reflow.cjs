const assert=require('node:assert/strict');
module.exports=async function reflow(browser,base){
 const routes=['rekenen/start/index.html','wiskunde/rekenlab/index.html','wiskunde/rekenhuis/index.html','wiskunde/rekenhuis/index.html#winkel','wiskunde/rekenhuis/album.html'];
 for(const width of [320,375,390,430,768,1280]){
  const ctx=await browser.newContext({viewport:{width,height:320}}),pg=await ctx.newPage();
  try{for(const route of routes){
   await pg.goto(base+'/'+route);await pg.locator('.spel-nav').waitFor();
   if(route.includes('rekenlab')){
    await pg.waitForFunction(()=>!document.querySelector('#start').disabled);
    for(const select of await pg.locator('.choices select').all()){
     await select.focus();
     assert(await select.evaluate(e=>{const r=e.getBoundingClientRect(),p=e.parentElement.getBoundingClientRect(),s=getComputedStyle(e),focus=parseFloat(s.outlineWidth)+parseFloat(s.outlineOffset);return parseFloat(s.outlineWidth)>=3&&r.left-p.left>=focus&&p.right-r.right>=focus&&p.bottom-r.bottom>=focus;}),'Keuzelijst houdt volledige focusrand '+width);
    }
   }
   if(route.includes('rekenhuis/index'))await pg.locator('#shop .product').first().waitFor({state:'attached'});
   for(const a of await pg.locator('.spel-nav a').all())assert((await a.boundingBox()).height>=44,'Aanraakhoogte '+route);
   const control=pg.locator('main :is(button,a,input,select):visible:not(:disabled)').last();
   await control.focus();await control.evaluate(e=>e.scrollIntoView({block:'center'}));
   assert(await control.evaluate(e=>{const r=e.getBoundingClientRect(),hit=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);return hit===e||e.contains(hit);}),width+' '+route+' laatste bediening vrij van vaste balken');
   assert(await pg.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),width+' '+route+' reflow');
  }}finally{await ctx.close();}
  console.log(width+'px × 320px: vijf routes, aanraakhoogte, focus en laatste bediening bereikbaar');
 }
};
if(require.main===module)(async()=>{
 const {chromium,webkit}=require('playwright');
 for(const engine of [chromium,webkit]){
  const browser=await engine.launch(engine===chromium&&process.env.REKENHUIS_BROWSER?{executablePath:process.env.REKENHUIS_BROWSER}:{});
  try{console.log(engine.name());await module.exports(browser,process.env.BASE_URL||'http://127.0.0.1:8000');}finally{await browser.close();}
 }
})().catch(e=>{console.error(e);process.exitCode=1;});
