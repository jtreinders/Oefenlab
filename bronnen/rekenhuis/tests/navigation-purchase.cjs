const assert=require('node:assert/strict');
module.exports=async function purchase(browser,base){
 for(const fail of [false,true]){
  const ctx=await browser.newContext();await ctx.addInitScript(()=>{
   const request=navigator.locks.request.bind(navigator.locks);
   navigator.locks.request=(name,...args)=>window.__holdPurchase&&name==='rekenhuis:save:v1'?new Promise(resolve=>{window.__purchaseStarted=true;window.__releasePurchase=()=>resolve(request(name,...args));}):request(name,...args);
   const set=Storage.prototype.setItem;Storage.prototype.setItem=function(k,v){if(k==='rekenhuis_v1'&&window.__rejectPurchase)throw Error('opslagfout tijdens koop');return set.call(this,k,v);};
  });
  const pg=await ctx.newPage();await pg.goto(base+'/wiskunde/rekenhuis/index.html#winkel');await pg.getByRole('button',{name:'Koop Plant',exact:true}).waitFor();const original=await pg.evaluate(()=>localStorage.getItem('rekenhuis_v1'));
  await pg.evaluate(fail=>{window.__holdPurchase=true;window.__rejectPurchase=fail;},fail);await pg.getByRole('button',{name:'Koop Plant',exact:true}).click();await pg.waitForFunction(()=>window.__purchaseStarted);await pg.locator('.spel-nav [data-bestemming=album]').click();await pg.waitForFunction(()=>document.querySelector('.spel-wachten').textContent.includes('wachten'));assert.match(pg.url(),/#winkel$/);
  await pg.evaluate(()=>window.__releasePurchase());
  if(fail){await pg.waitForFunction(()=>!document.querySelector('.spel-wachten').textContent);assert.match(pg.url(),/#winkel$/);assert.equal(await pg.evaluate(()=>localStorage.getItem('rekenhuis_v1')),original);assert.equal(await pg.locator('dialog[open]').count(),0);}
  else{await pg.waitForURL('**/album.html');const state=await pg.evaluate(()=>JSON.parse(localStorage.getItem('rekenhuis_v1')));assert.equal(state.coins,JSON.parse(original).coins-4);assert.equal(state.inventory.length,JSON.parse(original).inventory.length+1);}
  await ctx.close();
 }
 console.log('Koop: vertrek wacht op dezelfde transactie; mislukte koop blijft staan zonder mutatie');
};
