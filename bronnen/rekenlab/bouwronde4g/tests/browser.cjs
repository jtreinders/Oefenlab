// Browserproef van de broncontracten via een minimale testpresentatie.
// Dit is geen productie-integratie en geen bewijs van fysieke meetbediening.
const {chromium,webkit}=require('playwright');
const {spawn}=require('node:child_process');
const assert=require('node:assert/strict');
const path=require('node:path'),fs=require('node:fs'),crypto=require('node:crypto');
const sourceRoot=path.resolve(__dirname,'..');
const sourceHashes=()=>Object.fromEntries(fs.readdirSync(sourceRoot,{recursive:true}).filter(n=>/\.(mjs|cjs|html)$/.test(n)).sort().map(n=>['bronnen/rekenlab/bouwronde4g/'+n,crypto.createHash('sha256').update(fs.readFileSync(path.join(sourceRoot,n))).digest('hex')]));
const before=sourceHashes();
const {pathToFileURL}=require('node:url');
const root=path.resolve(__dirname,'../../../..');
async function main(){
 const {skills}=await import(pathToFileURL(path.join(__dirname,'../index.mjs')));
 const {answers}=await import(pathToFileURL(path.join(__dirname,'orakel.mjs')));
 const server=spawn('python3',['-u','-c',"import http.server,functools,sys;http.server.test(HandlerClass=functools.partial(http.server.SimpleHTTPRequestHandler,directory=sys.argv[1]),ServerClass=http.server.ThreadingHTTPServer,port=0,bind='127.0.0.1')",root]);server.stderr.on('data',()=>{});
 let browser,count=0,openPlans=0;
 try{
  const base=await new Promise((resolve,reject)=>{server.once('error',reject);const timeout=setTimeout(()=>reject(Error('server start')),10000);server.stdout.on('data',s=>{const m=String(s).match(/port (\d+)/);if(m){clearTimeout(timeout);resolve('http://127.0.0.1:'+m[1]);}});});
  for(const engine of [chromium,webkit]){
   browser=await engine.launch(engine===chromium?{executablePath:process.env.REKENLAB_BROWSER||'/usr/bin/chromium'}:{});
   for(const width of [390,1280]){
    const context=await browser.newContext({viewport:{width,height:900}}),page=await context.newPage(),errors=[];
    page.on('pageerror',e=>errors.push(e.message));page.on('request',r=>assert.equal(new URL(r.url()).origin,base));
    for(const [skillId,s]of Object.entries(skills))for(let tier=1;tier<=5;tier++)for(const variant of s.variantsByTier[tier-1])for(const structure of s.structures){
     const params=new URLSearchParams({skillId,tier,variant,structure,seed:20261029});
     await page.goto(base+'/bronnen/rekenlab/bouwronde4g/tests/fixture.html?'+params);await page.waitForFunction(()=>window.ready);
     let p=await page.evaluate(()=>visibleQuestion());
     if(p.answerForm==='open-plan'){
      assert.ok(!p.prompt.includes('controlegeval'));
      await page.locator('#answer').fill('Ik kies A en combineer metingen. Ik controleer bereik, resolutie en de totale foutgrens. De docent beoordeelt mijn uitwerking.');
      await page.locator('#answer').focus();await page.keyboard.press('Tab');await page.keyboard.press('Enter');
      await page.locator('#response').filter({hasText:'Geen beheersingsbewijs'}).waitFor();
      assert.match(await page.evaluate(()=>submittedPlan()),/Ik kies A/);
      await page.locator('#calculation').click();p=await page.evaluate(()=>visibleQuestion());openPlans++;
     }
     const answer=answers(p)[0];
     if(p.data.options){await page.locator(`[data-value="${answer}"]`).focus();await page.keyboard.press('Enter');}
     else{await page.locator('#answer').fill(answer);}
     await page.locator('#check').click();await page.locator('#response').filter({hasText:'✓ Goed'}).waitFor();
     const hints=[];for(let n=1;n<=3;n++){await page.locator('#hint').click();hints.push(await page.locator('#help').innerText());}assert.equal(new Set(hints).size,3);
     assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
     assert.deepEqual(errors,[]);count++;
    }
    await context.close();console.log(`PASS ${engine.name()} ${width}px volledige 60 cellen`);
   }
   await browser.close();browser=null;
  }
  assert.deepEqual(sourceHashes(),before,'Bron gewijzigd tijdens browserproef');fs.writeFileSync(path.join(sourceRoot,'resultaten/browser-bron-bronhashes.json'),JSON.stringify(before,null,2)+'\n');assert.equal(count,240);assert.equal(openPlans,24);console.log(JSON.stringify({count,openPlans,passed:true}));
 }finally{await browser?.close();server.kill();}
}
main().catch(e=>{console.error(e);process.exitCode=1;});
