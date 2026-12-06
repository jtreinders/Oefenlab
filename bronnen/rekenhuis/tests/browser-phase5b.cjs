// Onafhankelijke leerlingproef: antwoorden alleen uit zichtbare tafelsommen.
// Geen generatorimport, resultaatfixture of schrijven van voortgang in de browser.
const {chromium}=require('playwright');
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {spawn}=require('node:child_process');
let base=process.env.REKENHUIS_BASE,server,serverLog='';
const out=process.env.REKENHUIS_SCREENSHOT_DIR;if(out)fs.mkdirSync(out,{recursive:true});
(async()=>{
 if(!base){
  server=spawn(process.env.PYTHON||'python3',['-u','-m','http.server','0','--bind','127.0.0.1','--directory',path.resolve(__dirname,'../../../site')]);
  // HTTP-toegangslogs blijven anders in een volle stderr-pipe steken (Node 20/CI).
  server.stderr.on('data',chunk=>{serverLog=(serverLog+chunk).slice(-4000);});
  base=await new Promise((resolve,reject)=>{server.once('error',reject);server.once('exit',c=>reject(Error('Server '+c+' '+serverLog)));server.stdout.on('data',b=>{const m=String(b).match(/port (\d+)/);if(m)resolve('http://127.0.0.1:'+m[1]);});});
 }
 const browser=await chromium.launch(process.env.REKENHUIS_BROWSER?{executablePath:process.env.REKENHUIS_BROWSER}:{});
 const errors=[];
 try{
 const state=p=>p.evaluate(()=>JSON.parse(localStorage.getItem('rekenhuis_v1')));
 const labstate=p=>p.evaluate(()=>JSON.parse(localStorage.getItem('rekenlab_v1')));
 const shot=(p,n)=>out?p.screenshot({path:path.join(out,n+'.png'),fullPage:true}):Promise.resolve();
 const ready=p=>p.waitForFunction(()=>document.querySelector('#start')&&!document.querySelector('#start').disabled);
 const confirmed=p=>p.locator('#reward-status').filter({hasText:/Beloning verwerkt en opgeslagen/}).waitFor();
 async function series(p,{resume=false,screen}={}){
  await p.locator('#skill').selectOption('a.mul');await p.locator('#start').click();
  for(let i=0;i<10;i++){
   await p.locator('#progress').filter({hasText:`Opgave ${i+1} van 10`}).waitFor();
   const text=await p.locator('#prompt').innerText();
   assert.match(text,/^(?:\d+ × \d+ = \?|Er (?:liggen|ligt) |Een bakker legt |Een zaal heeft )/);
   const numbers=text.match(/\d+/g);assert.equal(numbers?.length,2,'Twee zichtbare factoren: '+text);
   const m=[null,...numbers];
   await p.locator('#answer').fill(String(Number(m[1])*Number(m[2])));
   if(i===0&&screen)await shot(p,'opgave-'+screen);
   if(i===3&&resume){const before=await labstate(p);await p.reload();await p.locator('#exercise').waitFor({state:'visible'});assert.deepEqual(await labstate(p),before);assert.equal(await p.locator('#prompt').innerText(),text);await p.locator('#answer').fill(String(Number(m[1])*Number(m[2])));}
   await p.locator('#check').click();await p.locator('#next').waitFor({state:'visible'});
   assert.match(await p.locator('#feedback').innerText(),/Goed/);
   await p.locator('#next').click();
  }
  await p.locator('#result').waitFor({state:'visible'});assert.match(await p.locator('#result-text').innerText(),/10 van 10/);
 }
 if(!process.env.REKENHUIS_STORAGE_ONLY)for(const width of [390,768,1280]){
  const ctx=await browser.newContext({viewport:{width,height:950},hasTouch:true});
  ctx.on('page',p=>{p.on('pageerror',e=>errors.push(e.message));p.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url());});p.on('request',r=>{if(!r.url().startsWith(base)&&!r.url().startsWith('data:')&&!r.url().startsWith('blob:'))errors.push(r.url());});});
  const p=await ctx.newPage();await p.goto(base+'/wiskunde/rekenlab/');await ready(p);await shot(p,'start-'+width);
  await series(p,{resume:true,screen:width});await confirmed(p);let s=await state(p);
  assert.equal(s.coins,55);assert.equal(s.earnedCoins,30);assert.equal(s.receipts.length,1);await shot(p,'leerling-resultaat-'+width);
  const progress=await labstate(p);await p.reload();await confirmed(p);assert.deepEqual(await state(p),s);assert.deepEqual(await labstate(p),progress);
  await p.getByRole('link',{name:'Naar mijn Rekenhuis',exact:true}).tap();await p.locator('#world .tile').first().waitFor();assert.equal(await p.locator('#coins').innerText(),'55');
  await p.locator('#own-room').tap();await p.waitForFunction(()=>document.querySelector('main').getAttribute('aria-busy')!=='true');
  await p.locator('#open-shop').tap();await p.getByRole('button',{name:'Koop Plant',exact:true}).tap();await p.locator('#feedback').filter({hasText:/Plant gekocht/}).waitFor();
  assert.equal((await state(p)).coins,51);await shot(p,'gekocht-'+width);
  await p.locator('#shop-place').tap();await p.getByRole('button',{name:'Plant · opgeborgen',exact:true}).tap();
  if(await p.locator('#collection-panel').isVisible())await p.locator('#close-panel').tap();
  await p.getByRole('button',{name:'Vloertegel 3, 3',exact:true}).tap();await p.locator('#feedback').filter({hasText:/Object geplaatst/}).waitFor();
  s=await state(p);assert.equal(s.inventory[0].placement.x,2);assert.equal(s.inventory[0].placement.y,2);await shot(p,'geplaatst-'+width);
  assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'geen horizontale overloop');
  await p.reload();await p.locator('#world .tile').first().waitFor();assert.deepEqual(await state(p),s);assert.equal(await p.locator('#coins').innerText(),'51');
  await p.locator('.huis-acties').getByRole('link',{name:'Rekenen',exact:true}).tap();await confirmed(p);assert.deepEqual(await labstate(p),progress);assert.deepEqual(await state(p),s);
  await p.locator('#again').tap();await series(p);await confirmed(p);s=await state(p);assert.equal(s.earnedCoins,60);assert.equal(s.coins,81);assert.equal(s.receipts.length,2);await shot(p,'tweede-reeks-'+width);
  await ctx.close();console.log(width+'px + touch: 20 zichtbare sommen, hervatten, resultaat 30, saldo 55, plant -4, plaatsing, beide herladen, tweede beloning +30 = saldo 81');
 }
 // Opslagfouten worden geïnjecteerd; opgaven en resultaat blijven werkelijk doorlopen.
 for(const mode of (process.env.REKENHUIS_STORAGE_MODES||'blocked,silent,readback').split(',')){
  assert.ok(['blocked','silent','readback'].includes(mode),'Onbekende opslagproef: '+mode);
  const ctx=await browser.newContext({viewport:{width:390,height:950},hasTouch:true});
  await ctx.addInitScript(mode=>{
   if(top===window)window.rejectSave=sessionStorage.getItem('rekenhuis_test_storage_recovered')!=='1';
   const get=Storage.prototype.getItem,set=Storage.prototype.setItem;
   if(top===window){
    window.storageProbe=[];window.actualGame=()=>get.call(localStorage,'rekenhuis_v1');
    addEventListener('message',e=>{if(e.origin!==location.origin||e.data?.type!=='rekenhuis:receipt:v1')return;
     const {requestId,sessionId,ok,message,receipt,alreadyProcessed}=e.data;
     window.storageProbe.push({requestId,sessionId,ok,message,alreadyProcessed,...(receipt?{total:receipt.total,mastery:receipt.mastery}:{})});
    });
   }
   Storage.prototype.getItem=function(k){if(k==='rekenhuis_v1'&&top.rejectSave&&(mode==='blocked'||(mode==='readback'&&top.didWrite)))throw new DOMException('Test opslag geblokkeerd','SecurityError');return get.call(this,k);};
   Storage.prototype.setItem=function(k,v){if(k==='rekenhuis_v1'&&top.rejectSave){if(mode==='silent')return;set.call(this,k,v);top.didWrite=true;return;}return set.call(this,k,v);};
  },mode);
  const p=await ctx.newPage(),browserErrors=[];
  p.on('pageerror',e=>browserErrors.push(e.message));p.on('console',m=>{if(m.type()==='error')browserErrors.push(m.text());});
  async function diagnostic(stage){
   const data=await p.evaluate(async()=>{
    const s=JSON.parse(window.actualGame());
    return {status:document.querySelector('#reward-status').textContent,receipts:window.storageProbe,
     stored:s?{coins:s.coins,earnedCoins:s.earnedCoins,receipts:s.receipts.map(({sessionId,total})=>({sessionId,total}))}:null,locks:await navigator.locks.query()};
   });
   console.log(JSON.stringify({mode,stage,browserErrors,...data,...(stage==='retry-mislukt'?{serverLog}:{})}));
   assert.deepEqual(browserErrors,[]);return data;
  }
  await p.goto(base+'/wiskunde/rekenlab/');await ready(p);await series(p);
  await p.locator('#reward-status').filter({hasText:/Beloning niet bevestigd/}).waitFor();assert.doesNotMatch(await p.locator('#reward-status').innerText(),/✓|\d+ munten verdiend/);await shot(p,'fout-'+mode);const failed=await diagnostic('mislukte-poging');
  assert.equal(failed.receipts.at(-1).ok,false);assert.equal(failed.stored?.receipts.length||0,mode==='readback'?1:0);
  await p.evaluate(()=>{window.rejectSave=false;sessionStorage.setItem('rekenhuis_test_storage_recovered','1');});const before=await state(p);assert.equal(before?.receipts.length||0,mode==='readback'?1:0);
  await p.locator('#reward-retry').tap();try{await confirmed(p);}catch(error){await diagnostic('retry-mislukt');throw error;}
  const retried=await diagnostic('retry-bevestigd');assert.equal(retried.receipts.at(-1).ok,true);assert.equal(retried.receipts.at(-1).alreadyProcessed,mode==='readback');
  const s=await state(p);assert.equal(s.coins,55);assert.equal(s.earnedCoins,30);assert.equal(s.receipts.length,1);
  await p.reload();await confirmed(p);assert.deepEqual(await state(p),s);const reloaded=await diagnostic('herladen');assert.equal(reloaded.receipts.at(-1).alreadyProcessed,true);
  await ctx.close();console.log(mode+': geen succes zonder leesbewijs; herstel en retry exact één bon / 30 verdiend');
 }
 assert.deepEqual(errors,[]);console.log('Geen consolefouten in de opslagproeven; geen 404 of externe verzoeken in de volledige routes.');
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;}).finally(()=>server?.kill());
