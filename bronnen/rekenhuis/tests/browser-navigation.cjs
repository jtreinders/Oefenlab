// Werkelijke UI-routes, geen vervangende engine of opslagimplementatie.
const {chromium,webkit}=require('playwright');
const assert=require('node:assert/strict');
const {spawn}=require('node:child_process');
const path=require('node:path');
module.exports=async function navigation({engines=(process.env.NAV_WEBKIT_ONLY?[webkit]:process.env.NAV_CHROMIUM_ONLY?[chromium]:[chromium,webkit])}={}){
 const serve=`import functools, http.server, sys

class Host(http.server.SimpleHTTPRequestHandler):
    disable_nagle_algorithm = True

    def end_headers(self):
        if self.path.endswith(('.js', '.css', '.woff2')):
            self.send_header('Cache-Control', 'public, max-age=600, immutable')
        super().end_headers()

http.server.ThreadingHTTPServer.request_queue_size = 128
http.server.test(HandlerClass=functools.partial(Host, directory=sys.argv[1]),
    ServerClass=http.server.ThreadingHTTPServer, protocol='HTTP/1.1', port=0, bind='127.0.0.1')
`;
 const server=spawn(process.env.PYTHON||'python3',['-u','-c',serve,path.resolve(__dirname,'../../../site')]);
 server.stderr.on('data',()=>{});
 const base=await new Promise((resolve,reject)=>{server.once('error',reject);server.stdout.on('data',s=>{const m=String(s).match(/port (\d+)/);if(m)resolve('http://127.0.0.1:'+m[1]);});});
 try{for(const engine of engines){
  const browser=await engine.launch(engine===chromium&&process.env.REKENHUIS_BROWSER?{executablePath:process.env.REKENHUIS_BROWSER}:{});
  try{
   for(const width of [320,375,390,430,759,760,768,1280,1920]){
    const ctx=await browser.newContext({viewport:{width,height:900},hasTouch:width<760});
    const pg=await ctx.newPage();pg.setDefaultTimeout(30000);const errors=[];pg.on('pageerror',e=>errors.push(e.message));pg.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url());});
    for(const [route,id]of [['rekenen/start/index.html','start'],['wiskunde/rekenlab/index.html','rekenen'],['wiskunde/rekenhuis/index.html','huis'],['wiskunde/rekenhuis/index.html#winkel','winkel'],['wiskunde/rekenhuis/album.html','album']]){
     await pg.goto(base+'/'+route);await pg.locator('.spel-nav').waitFor();
     if(id==='rekenen')await pg.waitForFunction(()=>!document.querySelector('#start').disabled);
     if(['huis','winkel'].includes(id))await pg.locator('#shop .product').first().waitFor({state:'attached'});
     assert.equal(await pg.locator('.spel-nav [aria-current]').count(),1);assert.equal(await pg.locator('.spel-nav [aria-current]').getAttribute('data-bestemming'),id);
     assert.equal(await pg.locator('.spel-nav').getByRole('link',{name:/, huidige spelomgeving$/}).count(),1);
     assert.equal(await pg.locator('.spel-nav').getByRole('link',{name:/, huidige spelomgeving$/}).getAttribute('aria-current'),'page');
     assert.equal(await pg.locator('.spel-nav a').count(),5);
     assert.equal(await pg.locator('.spel-nav').evaluate(e=>getComputedStyle(e).position),width<760?'fixed':'static');
     assert(await pg.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),`${engine.name()} ${width} ${id} overflow`);
     await pg.locator('.spel-header button').click();await pg.locator('.spel-help>h2').waitFor({state:'visible'});await pg.locator('.spel-help>button').click();assert.equal(await pg.evaluate(()=>document.activeElement===document.querySelector('.spel-header button')),true);
    }
    assert.deepEqual(errors,[]);await ctx.close();console.log(engine.name(),width,'layout/hulp OK');
   }
   await require('./navigation-routes.cjs')(browser,base);
   await require('./navigation-history.cjs')(browser,base);
   await require('./navigation-accessibility.cjs')(browser,base);
   await require('./navigation-async.cjs')(browser,base);
   await require('./navigation-inputs.cjs')(browser,base);
   await require('./navigation-purchase.cjs')(browser,base);
   await require('./navigation-delivery.cjs')(browser,base);
   await require('./navigation-return-link.cjs')(browser,base);
   // Actieve reeks: annuleren bewaart invoer; bevestigd vertrek stopt de reeks niet.
   for(const fault of ['none','quota','silent','blocked','stale']){
    const ctx=await browser.newContext();
    if(fault!=='none')await ctx.addInitScript(mode=>{const set=Storage.prototype.setItem;Storage.prototype.setItem=function(k,v){if(k==='rekenlab_v1'){if(mode==='quota')throw Error('quota');if(mode==='silent')return;}return set.call(this,k,v);};if(mode==='blocked')Object.defineProperty(window,'localStorage',{get(){throw Error('blocked');}});},fault);
    const pg=await ctx.newPage();await pg.goto(base+'/wiskunde/rekenlab/index.html');await pg.waitForFunction(()=>!document.querySelector('#start').disabled);await pg.locator('#skill').selectOption('a.mul');await pg.locator('#start').click();await pg.locator('#answer').fill('123');
    if(fault==='stale')await pg.evaluate(()=>localStorage.setItem('rekenlab_v1','{}'));
    const before=fault==='none'?await pg.evaluate(()=>localStorage.getItem('rekenlab_v1')):null;
    await pg.locator('.spel-nav [data-bestemming=huis]').click();await pg.locator('dialog[open]').waitFor();assert.equal(await pg.evaluate(()=>document.activeElement.textContent),'Blijven en verder rekenen');
    assert.match(await pg.locator('dialog p').innerText(),fault==='none'?/reeks blijft bewaard/:/niet veilig opgeslagen/);
    await pg.keyboard.press('Escape');assert.equal(await pg.locator('#answer').inputValue(),'123');
    await pg.locator('.spel-header button').click();await pg.locator('.spel-help>button').click();assert.equal(await pg.locator('#answer').inputValue(),'123');
    if(fault==='none')assert.equal(await pg.evaluate(()=>localStorage.getItem('rekenlab_v1')),before);
    await pg.locator('.spel-nav [data-bestemming=huis]').click();await pg.locator('dialog button').nth(1).click();await pg.waitForURL('**/rekenhuis/index.html');
    if(fault==='none'){await pg.locator('.spel-nav [data-bestemming=rekenen]').click();await pg.locator('#answer').waitFor();assert.deepEqual(await pg.evaluate(()=>JSON.parse(localStorage.getItem('rekenlab_v1'))),JSON.parse(before));}
    await ctx.close();console.log(engine.name(),fault,'vertrek/opslag OK');
   }
   // Kooproute en geschiedenis mogen de bestaande save alleen bij koop wijzigen.
   const ctx=await browser.newContext();const pg=await ctx.newPage();await pg.goto(base+'/wiskunde/rekenhuis/index.html');await pg.locator('#shop .product').first().waitFor({state:'attached'});
   const saved=()=>pg.evaluate(()=>JSON.parse(localStorage.getItem('rekenhuis_v1')));const original=await saved();
   await pg.locator('#open-shop').click();await pg.waitForURL('**/index.html#winkel');assert.deepEqual(await saved(),original);
   await pg.goBack();await pg.locator('.spel-nav [data-bestemming=huis][aria-current]').waitFor();await pg.goForward();await pg.locator('.spel-nav [data-bestemming=winkel][aria-current]').waitFor();assert.deepEqual(await saved(),original);
   await pg.getByRole('button',{name:'Koop Plant',exact:true}).click();await pg.waitForFunction(coins=>Number(document.querySelector('#coins').textContent)<coins,original.coins);const bought=await saved();assert.equal(bought.coins,original.coins-4);assert.equal(bought.inventory.length,original.inventory.length+1);
   await pg.locator('#shop-place').click();await pg.locator('#inventory-panel').waitFor({state:'visible'});await pg.getByRole('button',{name:'Plant · opgeborgen',exact:true}).click();await pg.locator('.coordinate-details summary').click();await pg.locator('#coordinates button').click();await pg.waitForFunction(()=>JSON.parse(localStorage.getItem('rekenhuis_v1')).inventory.some(i=>i.placement));await pg.locator('#store').click();await pg.waitForFunction(()=>JSON.parse(localStorage.getItem('rekenhuis_v1')).inventory.every(i=>!i.placement));
   await pg.evaluate(()=>location.hash='onbekend');await pg.locator('.spel-nav [data-bestemming=huis][aria-current]').waitFor();await ctx.close();
   console.log('Spelnavigatie:',engine.name(),'routes, negen breedtes, hulp/focus, veilige vertrekkeuze, vijf opslagmodi, aankoop/plaatsing en geschiedenis geslaagd');
  }finally{await browser.close();}
 }}finally{server.kill();}
};
if(require.main===module)module.exports().catch(e=>{console.error(e);process.exitCode=1;});
