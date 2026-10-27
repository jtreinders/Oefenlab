const assert=require('node:assert/strict');
module.exports=async function asyncNavigation(browser,base){
 const ctx=await browser.newContext();
 await ctx.addInitScript(()=>{
  const Native=Worker;
  window.Worker=class extends Native {
   postMessage(message){
    if(window.__holdRpc===message.method){window.__rpcStarted=true;window.__releaseRpc=()=>super.postMessage(window.__failRpc?{...message,method:'nietBestaand'}:message);}
    else super.postMessage(message);
   }
  };
 });
 const pg=await ctx.newPage();pg.setDefaultTimeout(30000);
 await pg.goto(base+'/wiskunde/rekenlab/index.html');await pg.waitForFunction(()=>!document.querySelector('#start').disabled,null,{timeout:30000});await pg.locator('#skill').selectOption('a.mul');
 async function departureDuring(method,trigger){
  await pg.evaluate(m=>{window.__holdRpc=m;window.__rpcStarted=false;},method);
  await trigger();await pg.waitForFunction(()=>window.__rpcStarted,null,{timeout:30000});
  await pg.locator('.spel-nav [data-bestemming=huis]').click();
  await pg.waitForFunction(()=>document.querySelector('.spel-wachten').textContent.includes('wachten'));
  await pg.evaluate(()=>window.__releaseRpc());
  await pg.locator('dialog[open]').waitFor();assert.match(pg.url(),/rekenlab/);assert.equal(await pg.evaluate(()=>document.activeElement.textContent),'Blijven en verder rekenen');await pg.locator('dialog button').first().click();
  await pg.evaluate(()=>window.__holdRpc=null);
 }
 await departureDuring('start',()=>pg.locator('#start').click());
 await departureDuring('hint',()=>pg.locator('#hint').click());
 const prompt=await pg.locator('#prompt').innerText(),m=prompt.match(/(\d+)\s*[×·]\s*(\d+)/);assert(m,'Lees het antwoord onafhankelijk uit de zichtbare vermenigvuldiging: '+prompt);
 await pg.locator('#answer').fill(String(Number(m[1])*Number(m[2])));
 await departureDuring('submit',()=>pg.locator('#check').click());
 const submitted=await pg.evaluate(()=>JSON.parse(localStorage.getItem('rekenlab_v1')));assert.equal(submitted.session.results.length,1);
 await departureDuring('next',()=>pg.locator('#next').click());
 await pg.locator('#answer').fill('12345');
 const beforeExit=await pg.evaluate(()=>localStorage.getItem('rekenlab_v1'));
 await pg.locator('a[href$="index.html#vak-wiskunde"]').click();await pg.locator('dialog[open]').waitFor();
 await pg.locator('dialog button').first().click();assert.equal(await pg.locator('#answer').inputValue(),'12345');assert.equal(await pg.evaluate(()=>localStorage.getItem('rekenlab_v1')),beforeExit);
 // Een mislukte lopende handeling mag een wachtend vertrek niet alsnog uitvoeren.
 await pg.evaluate(()=>{window.__holdRpc='hint';window.__rpcStarted=false;window.__failRpc=true;});await pg.locator('#hint').click();await pg.waitForFunction(()=>window.__rpcStarted);
 await pg.locator('.spel-nav [data-bestemming=huis]').click();await pg.waitForFunction(()=>document.querySelector('.spel-wachten').textContent.includes('wachten'));await pg.evaluate(()=>window.__releaseRpc());await pg.waitForFunction(()=>!document.querySelector('.spel-wachten').textContent);assert.match(pg.url(),/rekenlab/);assert.equal(await pg.locator('dialog[open]').count(),0);
 await ctx.close();console.log('Start/hint/antwoord/Volgende: vertrek wacht; fout blijft op pagina');
};
