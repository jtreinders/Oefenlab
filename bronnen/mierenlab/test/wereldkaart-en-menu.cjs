const{chromium}=require('playwright');const{pathToFileURL}=require('url');const path=require('path');const assert=require('node:assert/strict');
const wb=require('../code/wereldbeeld.js');
for(let id=0;id<192;id++){assert.equal(wb.raak(...wb.positie(id)),id);}
assert.equal(wb.raak(7,7),null);
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME_BIN||'/tmp/ant2-browser/chrome-headless-shell-linux64/chrome-headless-shell',args:['--no-sandbox']});
 try{
 for(const [w,h,touch] of [[1280,920,false],[390,844,true]]){
  const p=await b.newPage({viewport:{width:w,height:h},isMobile:touch,hasTouch:touch});
  p.setDefaultTimeout(7500);const errors=[];
  p.on('pageerror',e=>errors.push(e.message));p.on('requestfailed',q=>errors.push(q.url()+': '+q.failure()?.errorText));
  const file='site/biologie/simmier/index.html';
  await p.goto(pathToFileURL(path.resolve(file)).href);
  const start=p.locator('#start'),kaart=p.locator('#wereldKaart'),scene=kaart.locator('#wereldMaquette');
  for(const n of ['volledig','snel','expeditie','kort','god'])assert.equal(await start.locator('input[value='+n+']').isVisible(),true,n);
  const startMakkelijk=()=>start.getByRole('button',{name:'Makkelijk',exact:true}).click();
  for(const n of ['expeditie','kort','god']){
   await start.locator('input[value='+n+']').check();await startMakkelijk();
   assert.deepEqual(await p.evaluate(()=>[!!MLUI.wereld,ML.S.gebied,!!ML.S.sandbox]),[false,n==='kort'?null:0,n==='god']);
   await p.getByRole('button',{name:'Menu',exact:true}).click();await start.waitFor();
  }
  await start.locator('input[value=volledig]').check();await startMakkelijk();
  await scene.waitFor();assert.equal(await kaart.locator('#wereldGrid').isVisible(),false);
  assert.equal(await p.evaluate(()=>MLUI.wereld.scenario),'gewoon');
  await kaart.getByRole('button',{name:'Andere spelstand'}).click();await start.waitFor();
  await start.locator('input[value=snel]').check();await startMakkelijk();
  await scene.waitFor();await p.waitForFunction(()=>document.querySelector('#wereldMaquette').width>300);
  if(!touch)await scene.screenshot({path:'/tmp/mierenlab-3d-wereldkaart.png'});
  const box=await scene.boundingBox(),[x,y]=wb.positie(190);
  await scene.click({position:{x:x*box.width/wb.breedte,y:y*box.height/wb.hoogte}});
  await p.waitForFunction(()=>MLUI.gekozenVak===190);
  await kaart.getByRole('button',{name:'Plat raster',exact:true}).click();
  assert.equal(await kaart.locator('[data-vak="190"]').getAttribute('aria-pressed'),'true');
  await kaart.getByRole('button',{name:'3D-kaart',exact:true}).click();
  if(touch)await kaart.getByRole('button',{name:'Speel dit vak',exact:true}).click();
  else await scene.dblclick({position:{x:x*box.width/wb.breedte,y:y*box.height/wb.hoogte}});
  await p.waitForFunction(()=>MLUI.wereld.actief===190);
  await p.getByRole('button',{name:'Wereldkaart',exact:true}).click();await scene.focus();
  await p.keyboard.press('ArrowRight');await p.waitForFunction(()=>MLUI.gekozenVak===191);
  await p.keyboard.press('Enter');await p.waitForFunction(()=>MLUI.wereld.actief===191);
  assert.deepEqual(errors,[]);
  assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),w);
  console.log(w+' px: vijf spelstanden, Andere spelstand vanuit kaart, 3D/raster, klik/dubbelklik of knop en toetsenbord gecontroleerd.');
  await p.close();
 }
 }finally{await b.close();}
})().catch(err=>{console.error(err);process.exit(1)});
