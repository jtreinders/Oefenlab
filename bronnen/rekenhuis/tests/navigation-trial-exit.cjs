const assert=require('node:assert/strict');
module.exports=async function leaveTrial(pg,selector,state,expected){
 const url=pg.url();
 await pg.locator(selector).click();await pg.locator('dialog[open]').waitFor();
 assert.match(await pg.locator('dialog p').innerText(),/proefomgeving/);
 assert.equal(await pg.evaluate(()=>document.activeElement.textContent),'Blijven in het spel');
 await pg.locator('dialog button').first().click();
 assert.equal(pg.url(),url);assert.deepEqual(await state(pg),expected);
 await pg.locator(selector).click();await pg.locator('dialog[open]').waitFor();
 await pg.getByRole('button',{name:'Toch verlaten',exact:true}).click();
 await pg.waitForURL(url=>!url.search);
};
