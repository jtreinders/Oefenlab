// Runs separately and from browser.cjs, so the existing CI also covers phase 5G-2.
const {chromium}=require('playwright');
const assert=require('node:assert/strict'),{spawn}=require('node:child_process'),fs=require('node:fs'),path=require('node:path');
module.exports=async function(){
 const fixtures={};for(const n of [1,2,3,5])fixtures[n]=JSON.parse(fs.readFileSync(path.join(__dirname,'fixtures/phase'+n+'.json')));
 fixtures[4]=structuredClone(fixtures[5]);fixtures[4].schemaVersion=4;delete fixtures[4].progression;
 let server,browser;
 try{
  server=spawn(process.env.PYTHON||'python3',['-u','-m','http.server','0','--bind','127.0.0.1','--directory',path.resolve(__dirname,'../../../site')]);
  server.stderr.on('data',()=>{}); // HTTP-logs mogen de serverpipe niet vullen.
  const base=await new Promise((resolve,reject)=>{server.once('error',reject);server.once('exit',()=>reject(Error('server stopped')));server.stdout.on('data',b=>{const m=String(b).match(/port (\d+)/);if(m)resolve('http://127.0.0.1:'+m[1]);});});
  browser=await chromium.launch(process.env.REKENHUIS_BROWSER?{executablePath:process.env.REKENHUIS_BROWSER}:{});
  for(const width of [390,768,1280]){
   const ctx=await browser.newContext({viewport:{width,height:950},acceptDownloads:true}),p=await ctx.newPage(),errors=[];
   ctx.on('page',p=>p.on('pageerror',e=>errors.push(e.message)));p.on('pageerror',e=>errors.push(e.message));
   ctx.on('response',r=>{if(r.status()>=400)errors.push(r.url());});ctx.on('request',r=>{if(!r.url().startsWith(base)&&!r.url().startsWith('data:')&&!r.url().startsWith('blob:'))errors.push(r.url());});
   await p.goto(base+'/wiskunde/rekenhuis/');
   const ready=async()=>p.waitForFunction(()=>document.querySelector('#room-mode')&&document.querySelector('main').getAttribute('aria-busy')!=='true'&&document.querySelector('#world .tile,#world [data-house-room],#world [data-parcel]')); await ready();
   // Historical files keep their original balances, assets and receipts in a real browser.
   for(const version of [1,2,3,4,5]){
    const fixture=fixtures[version];console.log(`5G-2 ${width}px: migreer schema ${version}`);await p.evaluate(async s=>{await new Promise((resolve,reject)=>{const r=indexedDB.deleteDatabase('rekenhuis-opslagsynchronisatie-v1');r.onsuccess=resolve;r.onerror=reject;});localStorage.setItem('rekenhuis_v1',JSON.stringify(s));},fixture);await p.reload();await ready();
    const saved=await p.evaluate(()=>JSON.parse(localStorage.getItem('rekenhuis_v1')));assert.equal(saved.schemaVersion,6);
    for(const key of ['coins','earnedCoins','spentCoins','receipts','inventory','boosters'])assert.deepEqual(saved[key],fixture[key]);
   }
   const boundaries=await p.evaluate(async()=>{
    const {newGame}=await import('./browser/storage.js'),{reward}=await import('./browser/rewards.js'),{simulate}=await import('./browser/results.js'),{sets}=await import('./browser/progression-config.js');
    const out=[];
    for(let n=0;n<=10;n++)for(const type of [null,'double','triple']){
     const s=newGame();s.progression.setAwards=sets.slice(0,n).map(set=>({setId:set.id}));if(type)s.boosters.active={type,remaining:1};
     const r=reward(s,simulate({mastery:true}));out.push({n,type,bps:r.bonus.bps,extra:r.extra,permanent:r.permanentExtra,remainder:r.bonus.remainderAfter,total:r.total,xp:s.progression.xpHighWater});
    }return out;
   });
   const bps=[10000,11500,13000,14500,16000,16750,17500,18250,19000,19500,20000];
   for(const r of boundaries){assert.equal(r.bps,bps[r.n]);assert.equal(r.extra,r.type==='triple'?40:r.type==='double'?20:0);assert.equal(r.permanent,Math.floor(20*(bps[r.n]-10000)/10000));assert.equal(r.total,50+r.extra+r.permanent);assert.equal(r.xp,30);assert.equal(r.remainder,20*(bps[r.n]-10000)%10000);}
   const first=await p.evaluate(async()=>{
    const {receiveResult}=await import('./browser/transactions.js'),{simulate}=await import('./browser/results.js');const input=simulate({correct:1,relation:'above'});window.bonusInput=input;
    return (await receiveResult(localStorage,input)).result.receipt;
   });
   assert.equal(first.bonus.bps,11500);assert.equal(first.bonus.remainderAfter,4500);assert.equal(first.extra,6);
   await p.reload();await ready();
   const bonus=p.locator('#pupil-reward');
   assert.equal(await bonus.isVisible(),false,'Boosters blijft op het beginscherm dicht');
   await p.getByText('Boosters',{exact:true}).click();
   await bonus.filter({hasText:/Permanente bonus ×1,15/}).waitFor({state:'visible'});
   assert.match(await p.locator('#pupil-reward').innerText(),/Permanente bonus ×1,15/);assert.match(await p.locator('#pupil-reward').innerText(),/Delen van een bonusmunt blijven bewaard/);
   await p.locator('.album-overview>summary').press('Enter');
   await p.locator('#album-overview').filter({hasText:/Permanente muntbonus · ×1,15/}).waitFor({state:'visible'});
   assert.match(await p.locator('#album-overview').innerText(),/Permanente muntbonus · ×1,15/);assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
   if(process.env.REKENHUIS_SCREENSHOT_DIR){fs.mkdirSync(process.env.REKENHUIS_SCREENSHOT_DIR,{recursive:true});await p.screenshot({path:path.join(process.env.REKENHUIS_SCREENSHOT_DIR,'bonus-'+width+'.png'),fullPage:true});}
   const save=await p.evaluate(()=>JSON.parse(localStorage.getItem('rekenhuis_v1')));
   await p.getByText('Opslaan',{exact:true}).click();
   const download=p.waitForEvent('download');await p.locator('#export').click();const backup=await (await download).path();
   const other=await ctx.newPage();await other.goto(base+'/wiskunde/rekenhuis/');await other.locator('#world .tile').first().waitFor();
   // Two browser tabs race on the same real Web Lock, with a non-zero carried fraction.
   const input=await p.evaluate(async()=>{const {simulate}=await import('./browser/results.js');return simulate({correct:1,relation:'above'});});
   const received=await Promise.all([p,other].map(page=>page.evaluate(async input=>{const {receiveResult}=await import('./browser/transactions.js');return (await receiveResult(localStorage,input)).result;},input)));
   assert.equal(received.filter(x=>!x.alreadyProcessed).length,1);
   await p.reload();await ready();const latest=await p.evaluate(()=>JSON.parse(localStorage.getItem('rekenhuis_v1')));assert.equal(latest.permanentBonus.remainder,9000);
   await p.locator('#import').setInputFiles(backup);await p.waitForFunction(()=>document.querySelector('#feedback').textContent.includes('hersteld'));
   const restored=await p.evaluate(()=>JSON.parse(localStorage.getItem('rekenhuis_v1')));assert.deepEqual(restored.permanentBonus,latest.permanentBonus);assert.equal(restored.coins,latest.coins);
   // A pre-activation backup also cannot lose the current fraction or repay a receipt.
   await p.locator('#import').setInputFiles({name:'schema5.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(fixtures[5]))});await p.waitForFunction(()=>document.querySelector('#feedback').textContent.includes('hersteld'));
   assert.deepEqual(await p.evaluate(()=>JSON.parse(localStorage.getItem('rekenhuis_v1')).permanentBonus),latest.permanentBonus);
   const fork=await p.evaluate(async save=>{const {reward}=await import('./browser/rewards.js'),{simulate}=await import('./browser/results.js');reward(save,simulate({correct:1}));return save;},save);
   await p.locator('#import').setInputFiles({name:'fork.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(fork))});await p.waitForFunction(()=>document.querySelector('#feedback').textContent.includes('vertakt'));
   assert.equal(await p.evaluate(()=>JSON.parse(localStorage.getItem('rekenhuis_v1')).coins),latest.coins);
   for(const empty of [false,true]){
   const staleCache=await p.evaluate(async({old,input,empty})=>{
    const {receiveResult}=await import('./browser/transactions.js'),original=Storage.prototype.getItem;let staleReads=0;
    Storage.prototype.getItem=function(key){if(key==='rekenhuis_v1'&&staleReads++<5)return empty?null:JSON.stringify(old);return original.call(this,key);};
    try{const tx=await receiveResult(localStorage,input);return {already:tx.result.alreadyProcessed,staleReads,remainder:tx.state.permanentBonus.remainder};}finally{Storage.prototype.getItem=original;}
   },{old:save,input,empty});assert.equal(staleCache.already,true);assert.ok(staleCache.staleReads>=5);assert.equal(staleCache.remainder,9000);
   }
   const authoritative=await p.evaluate(()=>JSON.parse(localStorage.getItem('rekenhuis_v1')));
   const bad=structuredClone(authoritative);bad.permanentBonus.remainder++;await p.evaluate(s=>localStorage.setItem('rekenhuis_v1',JSON.stringify(s)),bad);await p.reload();await ready();
   const unchanged=await p.evaluate(async()=>{const before=localStorage.getItem('rekenhuis_v1');const {receiveResult}=await import('./browser/transactions.js'),{simulate}=await import('./browser/results.js');let rejected=false;try{await receiveResult(localStorage,simulate());}catch{rejected=true;}return rejected&&before===localStorage.getItem('rekenhuis_v1');});assert.ok(unchanged);
   await p.evaluate(s=>localStorage.setItem('rekenhuis_v1',JSON.stringify(s)),authoritative);await p.reload();await ready();
   const quota=await p.evaluate(async()=>{const {receiveResult}=await import('./browser/transactions.js'),{simulate}=await import('./browser/results.js'),before=localStorage.getItem('rekenhuis_v1'),original=Storage.prototype.setItem;Storage.prototype.setItem=()=>{throw Error('quota')};let rejected=false;try{await receiveResult(localStorage,simulate());}catch{rejected=true;}finally{Storage.prototype.setItem=original;}return rejected&&before===localStorage.getItem('rekenhuis_v1');});assert.ok(quota);
   if(width===1280)for(let i=0;i<12;i++){
    const input=await p.evaluate(async()=>{const {simulate}=await import('./browser/results.js');return simulate({correct:1,relation:'above'});});
    const result=await Promise.all([p,other].map(page=>page.evaluate(async input=>{const {receiveResult}=await import('./browser/transactions.js');return (await receiveResult(localStorage,input)).result;},input)));
    assert.equal(result.filter(r=>!r.alreadyProcessed).length,1,'herhaalde tabrace '+i);
    const different=await p.evaluate(async()=>{const {simulate}=await import('./browser/results.js');return [simulate({correct:1,relation:'above'}),simulate({correct:1,relation:'above'})];});
    await Promise.all([p,other].map((page,j)=>page.evaluate(async input=>{const {receiveResult}=await import('./browser/transactions.js');return receiveResult(localStorage,input);},different[j])));
    const ledger=await p.evaluate(async()=>{const {updateGame}=await import('./browser/transactions.js');return (await updateGame(localStorage,()=>({}))).state.permanentBonus;});
    assert.equal(ledger.sessions.length,latest.permanentBonus.sessions.length+3*(i+1));assert.equal(ledger.remainder,(latest.permanentBonus.remainder+13500*(i+1))%10000);
   }
   const fence=await p.evaluate(async()=>{
    const db=await new Promise((resolve,reject)=>{const r=indexedDB.open('rekenhuis-opslagsynchronisatie-v1',1);r.onsuccess=()=>resolve(r.result);r.onerror=reject;});
    try{return await new Promise((resolve,reject)=>{const t=db.transaction('commits'),r=t.objectStore('commits').get('rekenhuis_v1');t.oncomplete=()=>resolve(r.result);t.onerror=reject;});}finally{db.close();}
   });assert.match(fence,/^[a-f0-9]{64}$/); // Only a checksum, no saved game in IndexedDB.
   const missingFence=await p.evaluate(async()=>{
    const {receiveResult}=await import('./browser/transactions.js'),{simulate}=await import('./browser/results.js'),before=localStorage.getItem('rekenhuis_v1'),descriptor=Object.getOwnPropertyDescriptor(window,'indexedDB');
    Object.defineProperty(window,'indexedDB',{configurable:true,value:undefined});let rejected=false;
    try{await receiveResult(localStorage,simulate());}catch{rejected=true;}finally{if(descriptor)Object.defineProperty(window,'indexedDB',descriptor);else delete window.indexedDB;}
    return rejected&&before===localStorage.getItem('rekenhuis_v1');
   });assert.ok(missingFence);
   const metadataFailure=await p.evaluate(async()=>{
    const {receiveResult}=await import('./browser/transactions.js'),{simulate}=await import('./browser/results.js'),before=localStorage.getItem('rekenhuis_v1'),original=IDBObjectStore.prototype.put,input=simulate({correct:1,relation:'above'});let failures=0,rejected=false;
    IDBObjectStore.prototype.put=function(...args){if(this.name==='commits'&&typeof args[0]==='string'&&failures<2){failures++;throw Error('metadata quota');}return original.apply(this,args);};
    try{await receiveResult(localStorage,input);}catch{rejected=true;}finally{IDBObjectStore.prototype.put=original;}
    return {rejected,failures,unchanged:before===localStorage.getItem('rekenhuis_v1'),input};
   });assert.ok(metadataFailure.rejected&&metadataFailure.unchanged);assert.equal(metadataFailure.failures,2);
   const recovered=await p.evaluate(async input=>{const {receiveResult}=await import('./browser/transactions.js');return (await receiveResult(localStorage,input)).result;},metadataFailure.input);assert.equal(recovered.alreadyProcessed,false);assert.equal(recovered.receipt.bonus.bps,11500);
   assert.deepEqual(errors,[]);await ctx.close();console.log('5G-2 '+width+'px: grenzen, boosters, oude saves 1–5, rest, export/import, tabs, vertakking, corruptie en quota OK');
  }
  // Sluit een echte schrijver terwijl hij de Web Lock houdt: vóór en na de JSON-write.
  for(const write of [false,true]){
   const ctx=await browser.newContext(),errors=[];ctx.on('page',p=>p.on('pageerror',e=>errors.push(e.message)));
   const actor=await ctx.newPage(),reader=await ctx.newPage();
   await Promise.all([actor,reader].map(p=>p.goto(base+'/wiskunde/rekenhuis/ontvangst.html')));
   const input=await actor.evaluate(async()=>{const {simulate}=await import('./browser/results.js');return simulate({correct:1,relation:'above'});});
   const before=await actor.evaluate(async({saved,input,write})=>{
    const {KEY,importGame,exportGame}=await import('./browser/storage.js'),{storageFence}=await import('./browser/storage-fence.js'),{reward}=await import('./browser/rewards.js'),{LOCK,receiveResult}=await import('./browser/transactions.js'),{simulate}=await import('./browser/results.js');
    localStorage.setItem(KEY,JSON.stringify(saved));
    await receiveResult(localStorage,simulate({correct:1,relation:'above'}));await receiveResult(localStorage,simulate({correct:1,relation:'above'}));
    const baseline=importGame(localStorage.getItem(KEY));window.interruptedReady=false;
    void navigator.locks.request(LOCK,{mode:'exclusive'},async()=>{
     const fence=await storageFence(localStorage,KEY),raw=await fence.read(),state=importGame(raw);reward(state,input);const text=exportGame(state);
     await fence.prepare(text,raw);if(write)localStorage.setItem(KEY,text);window.interruptedReady=true;
     await new Promise(()=>{});
    }).catch(()=>{});return baseline;
   },{saved:fixtures[5],input,write});
   await actor.waitForFunction(()=>window.interruptedReady);await actor.close();
   const recovered=await reader.evaluate(async input=>{const {receiveResult}=await import('./browser/transactions.js');return receiveResult(localStorage,input);},input);
   assert.equal(recovered.result.alreadyProcessed,write);assert.equal(before.permanentBonus.remainder,9000);assert.equal(recovered.state.coins,before.coins+9);assert.equal(recovered.result.receipt.permanentExtra,1);assert.equal(recovered.state.permanentBonus.remainder,3500);assert.equal(recovered.state.permanentBonus.sessions.length,3);assert.deepEqual(recovered.state.inventory,fixtures[5].inventory);
   const replay=await reader.evaluate(async input=>{const {receiveResult}=await import('./browser/transactions.js');return receiveResult(localStorage,input);},input);assert.equal(replay.result.alreadyProcessed,true);assert.equal(replay.state.coins,recovered.state.coins);assert.deepEqual(errors,[]);
   await ctx.close();console.log('5G-2 afgesloten tab '+(write?'na':'vóór')+' JSON-write: bon, saldo, bezit en rest hersteld zonder dubbele betaling');
  }
 }finally{await browser?.close();server?.kill();}
};
if(require.main===module)module.exports().catch(e=>{console.error(e);process.exitCode=1;});
