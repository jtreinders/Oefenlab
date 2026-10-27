const assert=require('node:assert/strict');
module.exports=async function history(browser,base){
 const ctx=await browser.newContext(),pg=await ctx.newPage();
 try{
  await pg.goto(base+'/rekenen/start/index.html');
  await pg.locator('.spel-nav [data-bestemming=rekenen]').click();
  await pg.waitForFunction(()=>!document.querySelector('#start').disabled);
  await pg.locator('#skill').selectOption('a.mul');await pg.locator('#start').click();
  await pg.locator('#answer').fill('123');
  const before=await pg.evaluate(()=>JSON.parse(localStorage.getItem('rekenlab_v1')));
  let warned=false;
  pg.once('dialog',async d=>{assert.equal(d.type(),'beforeunload');warned=true;await d.dismiss();});
  await pg.goBack({timeout:5000}).catch(e=>{assert.match(e.message,/ERR_ABORTED|cancel|timeout/i);});
  assert(warned,'Browser terug waarschuwt bij actieve reeks');
  assert.match(pg.url(),/rekenlab/);assert.equal(await pg.locator('#answer').inputValue(),'123');
  assert.deepEqual(await pg.evaluate(()=>JSON.parse(localStorage.getItem('rekenlab_v1'))),before);
  pg.once('dialog',async d=>{assert.equal(d.type(),'beforeunload');await d.accept();});
  await pg.goBack();await pg.waitForURL('**/rekenen/start/index.html');
  await pg.goForward();await pg.locator('#answer').waitFor();
  assert.deepEqual(await pg.evaluate(()=>JSON.parse(localStorage.getItem('rekenlab_v1'))),before);
  await pg.locator('.spel-nav [data-bestemming=huis]').click();
  await pg.locator('dialog[open]').waitFor();await pg.locator('dialog button').first().click();
  assert.match(pg.url(),/rekenlab/);
  console.log('Actieve reeks: browser terug annuleren bewaart invoer; terug/vooruit behoudt snapshot en vertrekbeveiliging');
 }finally{await ctx.close();}
};
