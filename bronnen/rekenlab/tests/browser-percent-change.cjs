// Productiebootstrap, .js-worker, onjuiste .mjs-MIME, procentinvoer/keuzes en echte muntontvangst.
const {chromium,webkit}=require('playwright');
const assert=require('node:assert/strict');
const {spawn}=require('node:child_process');
const fs=require('node:fs/promises');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const root=path.resolve(__dirname,'../../..'),port=Number(process.env.REKENLAB_PORT||8120),base=`http://127.0.0.1:${port}`;
let server,browser;
function compact(value){const parts=String(value).split('/');if(parts.length!==2)return String(value);let n=BigInt(parts[0]),d=BigInt(parts[1]),a=n<0n?-n:n,b=d;while(b)[a,b]=[b,a%b];n/=a;d/=a;return d===1n?String(n):`${n}/${d}`;}
async function main(){
 const {Practice}=await import(pathToFileURL(path.join(root,'site/wiskunde/rekenlab/session.mjs')));
 const {generate,generatorVersion}=await import(pathToFileURL(path.join(root,'site/wiskunde/rekenlab/generators.mjs')));
 const {skills,percentChangeIds:percentIds}=await import(pathToFileURL(path.join(root,'site/wiskunde/rekenlab/skills.mjs')));
 const {oracle:newOracle}=await import(pathToFileURL(path.join(root,'bronnen/rekenlab/bouwronde4d/tests/orakel.mjs')));
 const oracle=newOracle;
 const {validateResult}=await import(pathToFileURL(path.join(root,'site/wiskunde/rekenhuis/results.mjs')));
 const python=`import http.server,functools
http.server.ThreadingHTTPServer.request_queue_size=128
class Host(http.server.SimpleHTTPRequestHandler):
 protocol_version = "HTTP/1.1"
 disable_nagle_algorithm = True
 def end_headers(self):
  if self.path.endswith((".js",".css",".woff2")):
   self.send_header("Cache-Control", "public, max-age=1800, immutable")
  super().end_headers()
 def guess_type(self,p): return 'application/octet-stream' if p.endswith('.mjs') else super().guess_type(p)
 def log_message(self,*a): pass
http.server.ThreadingHTTPServer(('127.0.0.1',${port}),functools.partial(Host,directory=${JSON.stringify(path.join(root,'site'))})).serve_forever()`;
 server=spawn(process.env.PYTHON||'python3',['-c',python],{stdio:'ignore'});
 for(let i=0;i<100;i++){try{if((await fetch(base+'/wiskunde/rekenlab/')).ok)break;}catch{}await new Promise(r=>setTimeout(r,100));}
 const widths=(process.env.REKENLAB_WIDTHS||'375,390,430,768,1280').split(',').map(Number);
 const tiers=[1,2,3,4,5],fixturesPerWidth=percentIds.length*tiers.length+1;
 let total=0,sequences=0;const failures=[];
 for(const [engine,type] of Object.entries({chromium,webkit})){
  if(process.env.REKENLAB_ENGINE&&engine!==process.env.REKENLAB_ENGINE)continue;
  browser=await type.launch(engine==='chromium'&&process.env.REKENLAB_BROWSER?{executablePath:process.env.REKENLAB_BROWSER}:{});
  async function checkWidth(width,index){
   let serial=index*fixturesPerWidth;
   const ctx=await browser.newContext({viewport:{width,height:900},hasTouch:width<1000,acceptDownloads:true}),pg=await ctx.newPage();pg.setDefaultTimeout(15000);await ctx.addInitScript(()=>{const set=Storage.prototype.setItem,get=Storage.prototype.getItem;Storage.prototype.setItem=function(k,v){if(k==='rekenhuis_v1'&&get.call(this,'rekenlab_test_fail_reward')==='1')throw Error('opslagproef');return set.call(this,k,v);};});
   pg.on('pageerror',e=>failures.push(engine+': '+e.message));pg.on('response',r=>{if(r.status()>=400&&!r.url().endsWith('favicon.ico'))failures.push(r.status()+' '+r.url());});pg.on('request',r=>{if(new URL(r.url()).origin!==base&&!r.url().startsWith('data:'))failures.push('extern '+r.url());if(r.url().endsWith('.mjs'))failures.push('mjs geladen '+r.url());});
   async function saved(){return pg.evaluate(()=>JSON.parse(localStorage.getItem('rekenlab_v1')));}
   async function ready(){await pg.locator('#storage').filter({hasText:/bewaard/}).waitFor();await pg.waitForFunction(()=>{const s=JSON.parse(localStorage.getItem('rekenlab_v1'))?.session;return !document.getElementById(s?.status==='active'?'exercise':s?'result':'setup').hidden;});}
   async function load(p){
    const url=base+'/wiskunde/rekenlab/';
    if(pg.url().split('?')[0]!==url)await pg.goto(url);
    await ready().catch(async e=>{throw Error(e.message+'; opslagmelding: '+await pg.locator('#storage').textContent()+'; fouten: '+JSON.stringify(failures));});
    await pg.evaluate(s=>localStorage.setItem('rekenlab_v1',JSON.stringify(s)),p.snapshot());
    // Een nieuw geval start een document met dezelfde origin en browsercache.
    // Herladen van de lopende reeks zelf blijft onderdeel van de leerlingproef.
    await pg.goto(url+'?proef='+serial,{waitUntil:'domcontentloaded'});
    await pg.locator('#prompt').waitFor({state:'visible'});
    assert.deepEqual((await saved()).session.pending,p.session.pending);
   }
   async function fill(q,method='keyboard'){
    const visible={...q,prompt:await pg.locator('#prompt').innerText(),data:q.data.options?{options:await pg.locator('[data-choice]').evaluateAll(nodes=>nodes.map(b=>({value:b.dataset.choice,label:b.textContent})))}:q.data};
    const expected=oracle(visible);
    if(q.data.options){const button=pg.locator(`[data-choice="${expected}"]`);if(method==='touch')await button.tap();else await button.press('Enter');}
    else {const values=Array.isArray(expected)?expected:String(expected).split(';'),fields=pg.locator('.ratio-value');assert.equal(await fields.count(),values.length);for(let i=0;i<values.length;i++){if(method==='touch')await fields.nth(i).tap();await fields.nth(i).fill(compact(values[i]));}
     if(method==='keyboard'&&values.length>1){await fields.first().press('Enter');assert.equal(await fields.nth(1).evaluate(e=>e===document.activeElement),true);}
    }
    if(method==='touch')await pg.locator('#check').tap();else if(!q.data.options)await pg.locator('.ratio-value').last().press('Enter');else await pg.locator('#check').press('Enter');
    try{await pg.locator('#feedback').filter({hasText:/✓ Goed/}).waitFor();}
    catch(error){throw Error(JSON.stringify({engine,width,skillId:q.skillId,tier:q.tier,variant:q.variant,seed:q.seed,expected,feedback:await pg.locator('#feedback').innerText(),pending:(await saved())?.session?.pending})+' '+error.message);}
   }
   let count=0;
   for(const id of percentIds)for(const tier of tiers){
    assert.equal(skills[id].variants.length,2);
    const seed=Math.imul(++serial,2654435761)>>>0,p=new Practice();
    p.start({skillIds:[id],sessionId:'percent-change-browser-'+serial,seed,now:Date.now()});
    p.learner.skills[id].tier=tier;Object.assign(p.session.pending,{tier,variant:skills[id].variants[0],seed});p.internal=null;await load(p);
    for(const [turn,variant]of skills[id].variants.entries()){
     if(turn){if(width<1000)await pg.locator('#next').tap();else await pg.locator('#next').press('Enter');await pg.locator('#progress').filter({hasText:'Opgave 2 van 10'}).waitFor();}
     const pending=(await saved()).session.pending;
     const q=generate(pending);assert.equal(q.skillId,id);assert.equal(q.tier,tier);assert.equal(q.variant,variant);
     assert.equal(await pg.locator('#check').isVisible(),true);assert.equal(await pg.locator('#check').innerText(),'Controleer');
    assert.equal(pending.generatorVersion,generatorVersion);assert.ok(await pg.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),engine+' '+width+' '+id+' '+variant);
    assert.equal(await pg.getByRole('region',{name:'Begrippen bij procentuele verandering'}).count(),1);
    assert.equal(await pg.locator('#feedback').getAttribute('role'),'status');
    assert.equal(await pg.locator('#prompt').getAttribute('tabindex'),'-1');
    if(!q.data.options){
     assert.equal(await pg.locator('.ratio-value').count(),2);
     for(const label of q.data.labels){const field=pg.getByRole('textbox',{name:label,exact:true});assert.equal(await field.count(),1);assert.equal(await field.getAttribute('aria-describedby'),'answer-instruction');assert.equal(await field.getAttribute('enterkeyhint'),label===q.data.labels[0]?'next':'done');}
     if(id==='rk.v.015')assert.match(q.data.labels[0],/Referentiebasis/);
     if(id==='rk.v.018'){assert.match(q.data.labels[0],/procentpunten/);assert.match(q.data.labels[1],/Relatieve/);}
    }
    if(process.env.REKENLAB_SCREENSHOTS&&(tier===5))await pg.screenshot({path:path.join(process.env.REKENLAB_SCREENSHOTS,`${engine}-${width}-${id}-${variant}.png`),fullPage:true});
    await fill(q,width<1000?'touch':'keyboard');assert.equal(await pg.locator('#check').isVisible(),false);assert.equal(await pg.locator('#next').evaluate(e=>e.classList.contains('ol-btn')),true);const s=await saved();assert.equal(s.session.results.length,turn+1);assert.equal(s.session.results[turn].correct,true);assert.equal(s.session.results[turn].helped,false);
    count++;
    }
   }
   console.log(`PASS ${engine} ${width}px: ${count} vaardigheid/tier/variantgevallen`);total+=count;
   // Echte gemengde reeks. Reload vóór antwoord, na hint, na verbetering en na vijf antwoorden.
   const p=new Practice();p.start({skillIds:percentIds,sessionId:'percent-change-ten-'+(++serial),seed:887,now:Date.now()});await load(p);
   const pending=(await saved()).session.pending;await pg.reload();await pg.locator('#prompt').waitFor();assert.deepEqual((await saved()).session.pending,pending);
   for(let i=0;i<10;i++){
    const q=generate((await saved()).session.pending);
    if(i===1){
     await pg.locator('#hint').click();await pg.locator('#feedback').waitFor();
     const firstHint=await pg.locator('#feedback').textContent();
     await pg.reload();await pg.locator('#prompt').waitFor();
     await pg.locator('#hint').click();await pg.locator('#feedback').filter({hasNotText:firstHint}).waitFor();
     const secondHint=await pg.locator('#feedback').textContent();
     await pg.locator('#hint').click();
     // hintLevel is na hint 2 al maximaal. Wacht op de zichtbare derde hint,
     // zodat Controleer pas volgt nadat de hintactie werkelijk is afgerond.
     await pg.locator('#feedback').filter({hasNotText:secondHint}).waitFor();
     assert.equal(await pg.locator('#feedback').textContent(),'! '+q.answer.hints[2]);
     assert.equal((await saved()).session.pending.hintLevel,2);
    }
    if(i===2){if(q.data.options)await pg.locator(`[data-choice="${q.data.options.find(o=>o.value!==oracle(q)).value}"]`).click();else await pg.locator('.ratio-value').first().fill('onjuist');await pg.locator('#check').click();await pg.locator('#next').waitFor({state:'visible'});await fill(q);const s=await saved();assert.equal(s.session.results[i].correct,false);assert.equal(s.session.improvements.length,1);}
    else await fill(q);
    if(i===4){await pg.reload();await pg.locator('#progress').filter({hasText:'Opgave 6 van 10'}).waitFor();}
    else{await pg.locator('#next').click();if(i<9)await pg.locator('#progress').filter({hasText:`Opgave ${i+2} van 10`}).waitFor();}
   }
   await pg.locator('#result').waitFor();await pg.locator('#reward-status').filter({hasText:/munten/}).waitFor();
   const snap=await saved();assert.equal(snap.session.results.length,10);assert.equal(snap.session.results[1].helped,true);assert.equal(snap.session.results[2].correct,false);
   const coins=await pg.evaluate(()=>JSON.parse(localStorage.getItem('rekenhuis_v1')).coins);assert.equal(coins,48); // 25 start + 9×2 + 5 afrondbonus, ongewijzigde regels.
   const progression=await pg.evaluate(()=>JSON.parse(localStorage.getItem('rekenhuis_v1')).progression);
   assert.equal(progression.xpHighWater,23);assert.equal(progression.entries[0].evidence.length,8);
   for(const index of [1,2])assert.ok(!progression.entries[0].evidence.some(e=>e.questionId===snap.session.results[index].questionId));
   const download=pg.waitForEvent('download');await pg.locator('#export').click();const file=await download;const result=JSON.parse(await fs.readFile(await file.path(),'utf8'));assert.equal(validateResult(result).contractVersion,'1.0');assert.equal(result.allTenCorrect,false);
   await pg.reload();await pg.locator('#result').waitFor();await pg.locator('#reward-status').filter({hasText:/munten|beloond/}).waitFor();assert.equal(await pg.evaluate(()=>JSON.parse(localStorage.getItem('rekenhuis_v1')).coins),coins);
   // Resultaatcontract door de echte Rekenhuis-bestandsimport, zonder dubbele beloning.
   await pg.goto(base+'/wiskunde/rekenhuis/');await pg.locator('#storage-status').filter({hasText:/bewaard/}).waitFor();await pg.locator('#result-import').setInputFiles({name:'rekenlab.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(result))});await pg.locator('#feedback').filter({hasText:/al beloond/}).waitFor();assert.equal(await pg.evaluate(()=>JSON.parse(localStorage.getItem('rekenhuis_v1')).coins),coins);
   // Tweede reeks volledig zelfstandig juist: 30 munten en herstel na één mislukte opslag.
   await pg.goto(base+'/wiskunde/rekenlab/');await ready();
   // De beloningsmelding kan de knop nog verplaatsen na het sessieherstel.
   await pg.locator('#reward-status').filter({hasText:'Beloning verwerkt'}).waitFor();
   await pg.locator('#again').click();await pg.locator('#setup').waitFor();await pg.locator('#module').selectOption('V');assert.equal(await pg.locator('#skill option').count(),1+Object.values(skills).filter(s=>s.module==='V').length);await pg.locator('#skill').selectOption(percentIds[0]);await pg.locator('#start').click();await pg.locator('#prompt').waitFor();
   for(let i=0;i<10;i++){await fill(generate((await saved()).session.pending));if(i===9)await pg.evaluate(()=>localStorage.setItem('rekenlab_test_fail_reward','1'));await pg.locator('#next').click();if(i<9)await pg.locator('#progress').filter({hasText:`Opgave ${i+2} van 10`}).waitFor();}
   await pg.locator('#reward-retry').waitFor({state:'visible'});assert.equal(await pg.evaluate(()=>JSON.parse(localStorage.getItem('rekenhuis_v1')).coins),coins);await pg.evaluate(()=>localStorage.removeItem('rekenlab_test_fail_reward'));await pg.locator('#reward-retry').click();await pg.locator('#reward-status').filter({hasText:/munten/}).waitFor();assert.equal(await pg.evaluate(()=>JSON.parse(localStorage.getItem('rekenhuis_v1')).coins),coins+30);
   assert.equal(await pg.evaluate(()=>JSON.parse(localStorage.getItem('rekenhuis_v1')).progression.xpHighWater),53);
   sequences+=2;
   await ctx.close();
  }
  // Twee breedtes delen de browser, elk met eigen context, opslag en vaste seeds.
  for(let index=0;index<widths.length;index+=2){
   const results=await Promise.allSettled(widths.slice(index,index+2).map((width,offset)=>checkWidth(width,index+offset)));
   const failed=results.find(result=>result.status==='rejected');
   if(failed)throw failed.reason;
  }
  // Geblokkeerde Rekenlab-opslag blijft oefenen toelaten.
  const ctx=await browser.newContext(),pg=await ctx.newPage();await ctx.addInitScript(()=>Object.defineProperty(window,'localStorage',{get(){throw Error('geblokkeerd');}}));await pg.goto(base+'/wiskunde/rekenlab/');await pg.locator('#start').waitFor({state:'visible'});await pg.locator('#module').selectOption('V');await pg.locator('#skill').selectOption(percentIds[0]);await pg.locator('#start').click();await pg.locator('#prompt').waitFor();await pg.locator('#storage').filter({hasText:/geblokkeerd/}).waitFor();await ctx.close();
  await browser.close();browser=null;
 }
 assert.deepEqual(failures,[]);console.log(`PASS procentuele veranderingen: ${total} browsergevallen; ${sequences} echte reeksen van tien; hints, verbeteringen, herladen, export/import, muntbedragen, ontdubbeling en opslagherstel; geen console-/netwerkfouten.`);
}
// Beide volledige engine-matrices tegelijk, zodat de bestaande CI-tijdslimiet volstaat.
async function bothEngines(){
 const outcomes=await Promise.allSettled(['chromium','webkit'].map((engine,index)=>new Promise((resolve,reject)=>{
  const child=spawn(process.execPath,[__filename],{stdio:'inherit',env:{...process.env,REKENLAB_ENGINE:engine,REKENLAB_PORT:String(port+index)}});
  child.once('error',reject);child.once('exit',code=>code===0?resolve():reject(Error(engine+' procentenmatrix mislukt: '+code)));
 })));
 const failed=outcomes.find(r=>r.status==='rejected');if(failed)throw failed.reason;
 console.log('PASS 4D: beide volledige browsermatrices geslaagd.');
}
(process.env.REKENLAB_ENGINE?main():bothEngines()).catch(e=>{console.error(e);process.exitCode=1;}).finally(async()=>{await browser?.close();server?.kill();});
