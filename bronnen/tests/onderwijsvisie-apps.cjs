/* Aanvullende rooktest: laad iedere educatieve pagina en bedien zichtbare werkvormtabs.
 * Start een server voor site/; CHROMIUM_PATH kan een aanwezige Chromium kiezen.
 */
const {chromium}=require('playwright');
const fs=require('node:fs');
const path=require('node:path');
const root=path.resolve(__dirname,'../..');
const rows=JSON.parse(fs.readFileSync(path.join(root,'overdracht/onderwijsvisie/paginas.json')));
const base=process.argv[2]||'http://127.0.0.1:8000/';
(async()=>{
 const browser=await chromium.launch({headless:true,...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{})});
 const queue=rows.filter(r=>r.placed);const failures=[];let pages=0,tabs=0;
 async function worker(){
  const context=await browser.newContext({viewport:{width:390,height:900},reducedMotion:'reduce',hasTouch:true});
  const page=await context.newPage();let errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
  for(;;){const row=queue.shift();if(!row)break;errors=[];
   try{
    await page.goto(new URL(row.path,base).href,{waitUntil:'load'});
    if(row.path.includes('boerenlab-') && await page.locator('#venster').isVisible())await page.locator('#kNieuw').click();
    // Alleen werkvormen; geen antwoord-, reset- of voortgangsknoppen.
    for(const name of ['Uitleg','Oefenen','Vrij proberen']){
     const candidates=page.locator('[role="tab"], nav [data-tab], nav [data-v], .app-tabs button').filter({hasText:new RegExp('^'+name+'$')});
     for(const tab of await candidates.all())if(await tab.isVisible()){
      await tab.click({timeout:5000});tabs++;
      const state=await tab.getAttribute('aria-selected') ?? await tab.getAttribute('aria-pressed');
      if(state!==null && state!=='true')throw Error('Werkvorm niet actief: '+name);
      break;
     }
    }
    if(await page.locator('oefenlab-visie').count()!==1)throw Error('Motto verdwenen/verdubbeld na werkvormwissel');
    if(errors.length)throw Error([...new Set(errors)].join('\n'));
    pages++;
   }catch(e){failures.push({path:row.path,error:e.message});}
  }
  await context.close();
 }
 await Promise.all(Array.from({length:4},worker));await browser.close();
 const report={pages,tabs,failures};fs.writeFileSync('/tmp/onderwijsvisie-apps.json',JSON.stringify(report,null,2));console.log(JSON.stringify(report,null,2));if(failures.length)process.exitCode=1;
})().catch(e=>{console.error(e);process.exitCode=1});
