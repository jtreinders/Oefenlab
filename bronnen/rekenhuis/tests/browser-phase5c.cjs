// Nieuwe leerlinghulp en afzonderlijke lokale docentobservaties.
const {chromium}=require('playwright');
const assert=require('node:assert/strict'),{spawn}=require('node:child_process'),path=require('node:path'),fs=require('node:fs');
let server;
(async()=>{
 server=spawn('python3',['-u','-m','http.server','0','--bind','127.0.0.1','--directory',path.resolve(__dirname,'../../../site')]);
 const base=await new Promise((resolve,reject)=>{server.once('error',reject);server.once('exit',()=>reject(Error('Server gestopt')));server.stdout.on('data',b=>{const m=String(b).match(/port (\d+)/);if(m)resolve('http://127.0.0.1:'+m[1]);});});
 const browser=await chromium.launch({executablePath:process.env.REKENHUIS_BROWSER||'/usr/bin/chromium'});
 try{
 for(const width of [390,768,1280]){
  const ctx=await browser.newContext({viewport:{width,height:950}}),p=await ctx.newPage(),errors=[];
  p.on('pageerror',e=>errors.push(e.message));p.on('response',r=>{if(r.status()>=400)errors.push(r.url());});p.on('request',r=>{if(!r.url().startsWith(base)&&!r.url().startsWith('data:')&&!r.url().startsWith('blob:'))errors.push(r.url());});
  await p.goto(base+'/wiskunde/rekenhuis/');await p.locator('#world .tile').first().waitFor();
  await p.getByText('Hoe richt ik mijn kamer in?',{exact:true}).click();assert.match(await p.locator('.pupil-help').innerText(),/Opbergen/);
  await p.locator('#own-room').click();await p.waitForFunction(()=>!document.querySelector('main').inert);
  assert.ok(await p.locator('#house-view').evaluate(el=>{const r=el.getBoundingClientRect();return r.left>=0&&r.right<=innerWidth;}),'huisoverzicht volledig zichtbaar');await p.locator('#open-shop').click();
  await p.getByRole('button',{name:'Koop Plant',exact:true}).click();await p.locator('#feedback').filter({hasText:'Plant gekocht'}).waitFor();
  assert.match(await p.locator('#shop').innerText(),/Je mist nog 3 munten/);await p.locator('#open-inventory').click();await p.getByRole('button',{name:'Plant · opgeborgen',exact:true}).click();
  if(await p.locator('#collection-panel').isVisible())await p.locator('#close-panel').click();
  const tile=p.getByRole('button',{name:'Vloertegel 1, 1',exact:true});await tile.focus();await p.keyboard.press('ArrowRight');await p.keyboard.press('Enter');await p.locator('#feedback').filter({hasText:'Object geplaatst'}).waitFor();
  await p.locator('#rotate').focus();await p.keyboard.press('Enter');await p.locator('#feedback').filter({hasText:/gedraaid/}).waitFor();
  await p.locator('#store').focus();await p.keyboard.press('Enter');await p.locator('#feedback').filter({hasText:'opgeborgen'}).waitFor();
  await p.reload();await p.locator('#world .tile').first().waitFor();const save=await p.evaluate(()=>JSON.parse(localStorage.getItem('rekenhuis_v1')));assert.equal(save.inventory.length,1);assert.equal(save.inventory[0].placement,null);assert.equal(save.coins,21);
  await p.goto(base+'/wiskunde/rekenhuis/docenttest.html');await p.locator('[name=start]').check();await p.locator('#help').selectOption({label:'Een of twee aanwijzingen'});await p.locator('#stuck').fill('Inventaris vinden vraagt een aanwijzing.');await p.reload();assert.equal(await p.locator('[name=start]').isChecked(),true);assert.equal(await p.locator('#stuck').inputValue(),'Inventaris vinden vraagt een aanwijzing.');
  const download=p.waitForEvent('download');await p.locator('#export-findings').click();const file=await (await download).path();const exported=JSON.parse(fs.readFileSync(file,'utf8'));assert.equal(exported.start,true);assert.equal(exported.help,'Een of twee aanwijzingen');assert.equal(exported.format,'rekenhuis-docenttest-1');
  assert.deepEqual(await p.evaluate(()=>JSON.parse(localStorage.getItem('rekenhuis_v1'))),save);
  assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  await p.screenshot({path:path.resolve('overdracht/rekenhuis-fase5c-beelden/docenttest-'+width+'.png'),fullPage:true});
  assert.deepEqual(errors,[]);await ctx.close();console.log(width+'px: hulp, spaardoel, toetsenbord plaatsen/draaien/opbergen, herladen, docentlijst hervatten en export geslaagd');
 }
 const ctx=await browser.newContext();await ctx.addInitScript(()=>{Storage.prototype.setItem=function(){throw Error('opslag geblokkeerd');};});const p=await ctx.newPage();await p.goto(base+'/wiskunde/rekenhuis/docenttest.html');await p.locator('[name=start]').check();assert.match(await p.locator('#save-status').innerText(),/Bewaren lukt niet/);const d=p.waitForEvent('download');await p.locator('#export-findings').click();assert.equal(JSON.parse(fs.readFileSync(await (await d).path(),'utf8')).start,true);await ctx.close();console.log('Docentexport werkt ook bij geblokkeerde opslag.');
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;}).finally(()=>server?.kill());
