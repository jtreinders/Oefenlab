const assert=require('node:assert/strict');
module.exports=async function inputs(browser,base){
 for(const [module,skill]of [['A','a.remainder'],['V','rk.v.001'],['C','c.graph'],['G','rk.g.002']]){
  const ctx=await browser.newContext({viewport:{width:390,height:844},hasTouch:true});const pg=await ctx.newPage();pg.setDefaultTimeout(30000);
  await pg.goto(base+'/rekenen/start/index.html');await pg.goto(base+'/wiskunde/rekenlab/index.html');await pg.waitForFunction(()=>!document.querySelector('#start').disabled,null,{timeout:30000});await pg.locator('#module').selectOption(module);await pg.locator('#skill').selectOption(skill);await pg.locator('#start').click();await pg.locator('#prompt').waitFor();
  const fields=pg.locator('#exercise input:visible');for(let i=0;i<await fields.count();i++)await fields.nth(i).fill(String(i+2));
  if(await pg.locator('[data-choice]').count())await pg.locator('[data-choice]').first().click();
  if(await pg.locator('#add-point').count())await pg.locator('#add-point').click();
  const capture=()=>pg.evaluate(()=>({fields:[...document.querySelectorAll('#exercise input,#exercise select')].map(e=>[e.id,e.value]),visual:document.querySelector('#visual').innerHTML,inputs:document.querySelector('#inputs').innerHTML,save:localStorage.getItem('rekenlab_v1')}));
  const before=await capture();await pg.locator('.spel-nav [data-bestemming=album]').click();await pg.locator('dialog[open]').waitFor();await pg.locator('dialog button').first().click();assert.deepEqual(await capture(),before,skill+' annuleren');
  await pg.locator('.spel-header button').click();await pg.locator('.spel-help>button').click();assert.deepEqual(await capture(),before,skill+' hulp');
  let warned=false;pg.once('dialog',async d=>{warned=d.type()==='beforeunload';await d.dismiss();});await pg.reload({timeout:5000}).catch(()=>{});assert(warned,'Native herlaadwaarschuwing '+skill);assert.deepEqual(await capture(),before,skill+' herladen annuleren');
  warned=false;pg.once('dialog',async d=>{warned=d.type()==='beforeunload';await d.dismiss();});await pg.goBack({timeout:5000}).catch(()=>{});assert(warned,'Native terugwaarschuwing '+skill);assert.deepEqual(await capture(),before,skill+' terug annuleren');
  await ctx.close();
 }
 console.log('Rest, verhouding, grafiek/schaal en keuze: invoer, sessie en visuele toestand blijven bij annuleren/hulp/native herladen');
};
