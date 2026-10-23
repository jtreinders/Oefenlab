// Ontwikkelcontrole van de losse 5F-proef; geen leerlingdata.
const {chromium}=require('playwright');
const assert=require('node:assert/strict'),{spawn}=require('node:child_process'),path=require('node:path'),fs=require('node:fs');
let server;
(async()=>{
 const root=path.resolve(__dirname,'../../..');
 server=spawn('python3',['-u','-m','http.server','0','--bind','127.0.0.1','--directory',root]);
 const base=await new Promise((resolve,reject)=>{server.once('error',reject);server.once('exit',()=>reject(Error('Server gestopt')));server.stdout.on('data',b=>{const m=String(b).match(/port (\d+)/);if(m)resolve('http://127.0.0.1:'+m[1]);});});
 const browser=await chromium.launch({executablePath:process.env.REKENHUIS_BROWSER||'/usr/bin/chromium'});
 try{
 for(const width of [390,768,1280]){
  const ctx=await browser.newContext({viewport:{width,height:950},reducedMotion:'reduce'});
  await ctx.addInitScript(()=>{Storage.prototype.getItem=function(){throw Error('verboden lezen');};Storage.prototype.setItem=function(){throw Error('verboden schrijven');};});
  const p=await ctx.newPage(),errors=[];
  p.on('pageerror',e=>errors.push(e.message));p.on('response',r=>{if(r.status()>=400)errors.push(r.url());});p.on('request',r=>{if(!r.url().startsWith(base)&&!r.url().startsWith('data:'))errors.push(r.url());});
  await p.goto(base+'/overdracht/rekenhuis-fase5f/prototype.html');
  for(const [example,level,bonus]of [['start',4,'×1,15'],['proof',11,'×1,45'],['top',20,'×2']]){
   await p.locator('#example').selectOption(example);assert.match(await p.locator('#level-title').innerText(),new RegExp('Level '+level+' van'));
   assert.equal(await p.locator('#bonus-number').innerText(),bonus);
   if(example==='proof')assert.match(await p.locator('#proof-progress').innerText(),/Nog 1/);
   await p.locator('#filter').selectOption('locked');const locked=await p.locator('#products article').count();assert.equal(locked>0,example!=='top');
   await p.locator('#filter').selectOption('all');assert.ok(await p.locator('#products article').count()>0);
   await p.locator('#temporary').selectOption('3');assert.match(await p.locator('#booster-example').innerText(),/40 tijdelijk extra/);
   assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'geen horizontale overloop');
  }
  await p.locator('#example').focus();await p.keyboard.press('Home');await p.keyboard.press('ArrowDown');await p.keyboard.press('Enter');assert.equal(await p.locator('#example').inputValue(),'proof');
  await p.locator('#example').selectOption('start');await p.locator('#temporary').selectOption('2');
  assert.match(await p.locator('#booster-example').innerText(),/= 53 munten/);
  await p.keyboard.press('Escape');await p.locator('#level-title').click();await p.locator('#level').scrollIntoViewIfNeeded();await p.screenshot({path:path.join(root,'overdracht/rekenhuis-fase5f/prototype-'+width+'.png'),fullPage:false});
  for(const artifact of ['muntengroei','bouwvoortgang']){
   const svg=fs.readFileSync(path.join(root,'overdracht/rekenhuis-fase5f/'+artifact+'.svg'),'utf8');await p.setContent(svg);assert.equal(await p.locator('svg').count(),1);await p.screenshot({path:path.join('/tmp','rekenhuis-5f-'+artifact+'-'+width+'.png')});
  }
  assert.deepEqual(errors,[]);await ctx.close();console.log(width+'px: drie voorbeelden, filters, keyboard, bonusrekenen, grafieken, geen opslag/netwerkfouten/overloop');
 }
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;}).finally(()=>server?.kill());
