const {chromium}=require('playwright');
const assert=require('node:assert/strict'),{spawn}=require('node:child_process'),path=require('node:path'),fs=require('node:fs');
let server;
(async()=>{
 server=spawn('python3',['-u','-m','http.server','0','--bind','127.0.0.1','--directory',path.resolve(__dirname,'../../../site')]);
 server.stderr.on('data',()=>{});
 const base=await new Promise((resolve,reject)=>{server.once('error',reject);server.once('exit',()=>reject(Error('Server gestopt')));server.stdout.on('data',b=>{const m=String(b).match(/port (\d+)/);if(m)resolve('http://127.0.0.1:'+m[1]);});});
 const browser=await chromium.launch({executablePath:process.env.REKENHUIS_BROWSER||'/usr/bin/chromium'});
 const dir=path.resolve(__dirname,'../../../overdracht/rekenhuis-fase5g-1-beelden');fs.mkdirSync(dir,{recursive:true});
 try{
  for(const width of [390,768,1280]){
   const ctx=await browser.newContext({viewport:{width,height:950}}),p=await ctx.newPage(),errors=[];
   p.on('pageerror',e=>errors.push(e.message));p.on('response',r=>{if(r.status()>=400)errors.push(r.url());});p.on('request',r=>{if(!r.url().startsWith(base)&&!r.url().startsWith('data:')&&!r.url().startsWith('blob:'))errors.push(r.url());});
   await p.goto(base+'/wiskunde/rekenhuis/');await p.locator('#world .tile').first().waitFor();
   const summary=p.locator('.album-overview>summary');await summary.focus();await p.keyboard.press('Enter');await p.locator('#album-overview h4').first().waitFor({state:'visible'});
   assert.equal(await p.locator('#album-overview h4').count(),10);assert.match(await p.locator('#album-overview').innerText(),/Permanente muntbonus · ×1/);assert.match(await p.locator('#album-overview h2').innerText(),/1 van 20/);
   assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
   await p.screenshot({path:path.join(dir,'album-'+width+'.png'),fullPage:true});
   await p.evaluate(async()=>{
    const {newGame,KEY}=await import('./storage.mjs');const {reward}=await import('./rewards.mjs');const {simulate}=await import('./results.mjs');const {buy}=await import('./shop.mjs');
    await new Promise((resolve,reject)=>{const r=indexedDB.deleteDatabase('rekenhuis-opslagsynchronisatie-v1');r.onsuccess=resolve;r.onerror=reject;});
    const s=newGame();for(let i=0;i<4;i++)reward(s,simulate());for(const id of ['chair','lamp','cabinet','side-table','rug'])buy(s,id);s.schemaVersion=4;delete s.progression;delete s.permanentBonus;for(const r of s.receipts){delete r.bonus;delete r.permanentExtra;}localStorage.setItem(KEY,JSON.stringify(s));
   });
   await p.reload();await p.locator('#world .tile').first().waitFor();await summary.click();
   assert.match(await p.locator('#album-overview').innerText(),/eerder|eerdere/);assert.match(await p.locator('#album-overview').innerText(),/1 van 10 sets/);
   const snapshot=await p.evaluate(()=>JSON.parse(localStorage.getItem('rekenhuis_v1')));assert.equal(snapshot.schemaVersion,6);assert.equal(snapshot.progression.xpHighWater,120);assert.equal(snapshot.inventory.length,5);assert.equal(snapshot.progression.setAwards.length,1);
   await p.screenshot({path:path.join(dir,'legacy-'+width+'.png'),fullPage:true});
   await p.goto(base+'/wiskunde/rekenhuis/album.html');await p.locator('#album-overview h4').first().waitFor();
   assert.match(await p.locator('#album-overview h2').innerText(),/4 van 20/);assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
   await p.screenshot({path:path.join(dir,'overzicht-'+width+'.png'),fullPage:true});
   await p.getByRole('link',{name:'Terug naar je huis',exact:true}).click();await p.locator('#world .tile').first().waitFor();assert.deepEqual(await p.evaluate(()=>JSON.parse(localStorage.getItem('rekenhuis_v1'))),snapshot);
   // Export via UI and import the same backup again; no double XP or set claim.
   const downloadEvent=p.waitForEvent('download');await p.locator('#export').click();const download=await downloadEvent;const backup=await download.path();
   await p.locator('#import').setInputFiles(backup);await p.waitForFunction(()=>document.querySelector('#feedback').textContent.includes('hersteld'));
   assert.equal(await p.evaluate(()=>JSON.parse(localStorage.getItem('rekenhuis_v1')).progression.setAwards.length),1);
   const other=await ctx.newPage();await other.goto(base+'/wiskunde/rekenhuis/');await other.locator('#world .tile').first().waitFor();
   await other.evaluate(async()=>{const {receiveResult}=await import('./transactions.mjs');const {simulate}=await import('./results.mjs');const r=simulate();await Promise.all([receiveResult(localStorage,r),receiveResult(localStorage,r)]);});
   await p.waitForFunction(()=>document.querySelector('#feedback').textContent.includes('ander tabblad'));
   assert.equal(await other.evaluate(()=>JSON.parse(localStorage.getItem('rekenhuis_v1')).progression.xpHighWater),150);
   await p.reload();await p.locator('#world .tile').first().waitFor();assert.equal(await p.evaluate(()=>JSON.parse(localStorage.getItem('rekenhuis_v1')).progression.setAwards.length),1);
   await p.evaluate(()=>localStorage.setItem('rekenhuis_v1','{beschadigd'));await p.reload();await p.locator('#world .tile').first().waitFor();assert.equal(await p.evaluate(()=>localStorage.getItem('rekenhuis_v1')),'{beschadigd');
   assert.deepEqual(errors,[]);await ctx.close();console.log('5G album/migratie/export/import/tabs/herladen '+width+'px: OK');
  }
  const ctx=await browser.newContext();await ctx.addInitScript(()=>{Storage.prototype.getItem=()=>{throw Error('blocked')};Storage.prototype.setItem=()=>{throw Error('blocked')};});const p=await ctx.newPage();await p.goto(base+'/wiskunde/rekenhuis/');await p.locator('#world .tile').first().waitFor();await p.locator('.album-overview>summary').click();assert.equal(await p.locator('#album-overview h4').count(),10);await ctx.close();
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;}).finally(()=>server?.kill());
