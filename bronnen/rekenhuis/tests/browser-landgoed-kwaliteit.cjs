const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const {spawn}=require('node:child_process');
const path=require('node:path');
const root=path.resolve(__dirname,'../../..');
async function controle(){
 const {voorbeeldlandgoed}=await import('../../../site/wiskunde/rekenhuis/voorbeeldlandgoed.mjs');
 const saved=JSON.stringify(voorbeeldlandgoed()),errors=[];
 const server=spawn(process.env.PYTHON||'python3',['-u','-m','http.server','0','--bind','127.0.0.1','--directory',path.join(root,'site')]);
 server.stderr.resume();
 let browser;
 try{
  const base=await new Promise((ok,no)=>{
   const timer=setTimeout(()=>no(Error('Lokale testserver start niet')),10000);
   server.on('error',no);server.stdout.on('data',d=>{const m=String(d).match(/port (\d+)/);if(m){clearTimeout(timer);ok('http://127.0.0.1:'+m[1]);}});
  });
  const dir=process.env.LANDGOED_SCREENSHOTS;
  browser=await chromium.launch(process.env.REKENHUIS_BROWSER?{executablePath:process.env.REKENHUIS_BROWSER}:{});
  for(const width of [390,1280]){
   const context=await browser.newContext({viewport:{width,height:900}});
   await context.addInitScript(saved=>{if(!localStorage.getItem('rekenhuis_v1'))localStorage.setItem('rekenhuis_v1',saved);},saved);
   const p=await context.newPage();
   p.on('pageerror',e=>errors.push(e.message));p.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url());});
   await p.goto(base+'/wiskunde/rekenhuis/landgoed.html');
   await p.locator('[data-landgoed-gevelkamer]').first().waitFor();
   assert.equal(await p.locator('[data-landgoed-gevelkamer]').count(),2);
   assert.equal(await p.locator('#landgoed-gras stop').first().getAttribute('stop-color'),'#93c941');
   const stand=p.locator('[data-catalog="sport-stand"] image');
   assert.match(await stand.getAttribute('href'),/tribune-3-0\.webp$/);
   await p.getByRole('button',{name:'Kijk onder het tribunedak',exact:true}).press('Enter');
   assert.match(await stand.getAttribute('href'),/tribune-open-0\.webp$/);
   await p.getByRole('button',{name:'Gevel begane grond',exact:true}).press('Enter');
   assert.equal(await p.locator('[data-landgoed-gevelkamer]').count(),0);
   assert.equal(await p.locator('[data-rendered-room]').count(),2);
   await p.getByRole('button',{name:'Huis',exact:true}).click();
   assert.equal(await p.locator('[data-rendered-room]').count(),2);
   await p.getByRole('link',{name:'Bekijk voorbeeldlandgoed'}).click();
   await p.getByRole('heading',{name:'Voorbeeldlandgoed'}).waitFor();
   assert.equal(await p.locator('[data-catalog="garden-path"]').count(),32);
   assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),width);
   await p.locator('[data-catalog="sport-pool"] image').evaluate(el=>{const i=new Image();i.src=el.getAttribute('href');return i.decode();});
   assert.equal(await p.evaluate(()=>localStorage.getItem('rekenhuis_v1')),saved);
   if(dir){await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:path.join(dir,'Rekenhuis-landgoed-'+width+'.png'),fullPage:true});}
   await context.close();
  }
  assert.deepEqual(errors,[]);
  console.log('Landgoed 390/1280: helder gras, gevel, tribunedak, eigen huis en opslag, voorbeeld zonder bijwerkingen.');
 }finally{await browser?.close();server.kill();}
}
module.exports=controle;
if(require.main===module)controle().catch(e=>{console.error(e);process.exitCode=1;});
