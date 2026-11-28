const assert=require('node:assert/strict'),fs=require('node:fs');
module.exports=async function returnLinks(browser,base){
 const ctx=await browser.newContext();
 if(process.env.NAV_TERUG225_PATH)await ctx.route('**/terug.js',route=>route.fulfill({contentType:'text/javascript',body:fs.readFileSync(process.env.NAV_TERUG225_PATH,'utf8')}));
 for(const [path,subject]of [['rekenen/start/index.html','rekenen'],['wiskunde/rekenlab/index.html','wiskunde'],['wiskunde/rekenhuis/index.html','rekenen'],['wiskunde/rekenhuis/album.html','rekenen']]){
  const pg=await ctx.newPage();await pg.goto(base+'/'+path);
  const expected=new RegExp('/index.html#vak-'+subject+'$');
  // Kies op de echte href, onafhankelijk van de historische/nieuwe knoptekst.
  const all=await pg.locator('a[href]').evaluateAll(nodes=>nodes.map(a=>({href:a.href,link:a.getAttribute('href'),label:a.getAttribute('aria-label')||a.textContent})));
  const found=all.filter(a=>expected.test(a.href));assert.equal(found.length,1,path+' één algemene uitgang');assert.match(found[0].label,new RegExp('Terug naar '+(subject==='rekenen'?'Rekenen':'Wiskunde')));
  const link=pg.locator(`a[href=${JSON.stringify(found[0].link)}]`);
  await Promise.all([
   pg.waitForURL(expected,{waitUntil:'domcontentloaded'}),
   link.click(),
  ]);
  await pg.locator('#results').waitFor({state:'visible'});
  await pg.goBack();await pg.locator('.spel-nav').waitFor();await pg.close();
 }
 await ctx.close();console.log(process.env.NAV_TERUG225_PATH?'#225':'main','algemene vakuitgangen en terugkeer OK');
};
