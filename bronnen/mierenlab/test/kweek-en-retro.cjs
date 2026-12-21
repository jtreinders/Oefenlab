const{chromium}=require('playwright');const{pathToFileURL}=require('url');const path=require('path');const assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME_BIN||'/tmp/ant2-browser/chrome-headless-shell-linux64/chrome-headless-shell',args:['--no-sandbox']});
 try{
 for(const [w,h,touch] of [[1280,920,false],[390,844,true]]){
  const p=await b.newPage({viewport:{width:w,height:h},isMobile:touch,hasTouch:touch});
  p.setDefaultTimeout(7500);const errors=[];
  p.on('pageerror',e=>errors.push(e.message));p.on('requestfailed',q=>errors.push(q.url()+': '+q.failure()?.errorText));
  const file='site/biologie/simmier/index.html';
  await p.goto(pathToFileURL(path.resolve(file)).href);
  await p.locator('input[value=snel]').check();await p.getByRole('button',{name:'Makkelijk',exact:true}).click();
  const map=p.locator('#wereldKaart');await map.waitFor();
  await map.getByRole('button',{name:'Start kweek (40%)',exact:true}).click();
  assert.equal(await p.evaluate(()=>MLUI.wereld.vakken[191].broedPct),40);
  assert.equal(await map.getByRole('button',{name:'Start paringsvlucht'}).isDisabled(),true);
  await map.getByRole('button',{name:'Sluit kaart'}).click();
  const lokal=p.locator('#zBroedPct');await lokal.scrollIntoViewIfNeeded();
  await lokal.focus();await p.keyboard.press('End');
  assert.equal(await p.evaluate(()=>MLUI.wereld.vakken[191].broedPct),100);
  await p.evaluate(()=>{const k=ML.S.kol[0];k.voer=80;k.broed=Array.from({length:4},()=>({fase:2,t:161}));ML.stapSpel();});
  await p.waitForFunction(()=>MLUI.wereld.vakken[191].jongeKoninginnen>=1&&MLUI.wereld.vakken[191].mannetjes>=1);
  assert.equal(await p.evaluate(()=>MLUI.wereld.vakken[191].koninginnen),0);
  assert.match(await p.locator('#nieuws').textContent(),/jonge koningin is geboren/);
  const old=await p.evaluate(()=>ML.S.kol[0].stat.voortplanters);assert.equal(old,4);
  await p.getByRole('button',{name:'Wereldkaart',exact:true}).click();
  const paar=map.getByRole('button',{name:'Start paringsvlucht'});await paar.click();
  await p.waitForFunction(()=>!!MLUI.wereld.vakken[191].paarRonde);
  await p.evaluate(()=>{for(let i=0;i<10;i++)MLUI.wereldStap();});
  assert.ok(await p.evaluate(()=>MLUI.wereld.vakken[191].koninginnen)>0);
  assert.match(await map.locator('#wereldMelding').textContent(),/bevruchte/);
  await map.getByRole('button',{name:'Plat raster',exact:true}).click();
  const vrijId=await p.evaluate(()=>MLUI.wereld.vakken.find(v=>!v.zwartLeeft&&!v.roodLeeft&&WERELD.afstand(191,v.id)<=3).id);
  await map.locator('[data-vak="'+vrijId+'"]').click();await map.getByRole('button',{name:'Stuur koningin'}).click();
  await p.evaluate(()=>{for(let i=0;i<14;i++)MLUI.wereldStap();});
  assert.ok(await p.evaluate(id=>MLUI.wereld.vakken[id].zwartLeeft,vrijId));
  await map.getByRole('button',{name:'Sluit kaart'}).click();
  await p.getByRole('button',{name:'Boven',exact:true}).click();await p.getByRole('button',{name:'Volg geel',exact:true}).click();
  await p.locator('#veld').scrollIntoViewIfNeeded();
  if(!touch)await p.locator('#veld').screenshot({path:'/tmp/mieren-kweek-modern.png'});
  const camera=await p.evaluate(()=>MLUI.camera.zoom),mier=await p.evaluate(()=>[ML.geel().x,ML.geel().y]);
  await p.getByRole('button',{name:'Tuin: Modern',exact:true}).click();
  await p.waitForFunction(z=>MLUI.retro&&MLUI.camera.zoom<z,camera);
  assert.deepEqual(await p.evaluate(()=>[ML.geel().x,ML.geel().y]),mier);
  if(!touch)await p.locator('#veld').screenshot({path:'/tmp/mieren-kweek-retro.png'});
  await p.getByRole('button',{name:'Tuin: Retro',exact:true}).click();
  await p.waitForFunction(()=>!MLUI.retro);
  assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),w);
  assert.deepEqual(errors,[]);
  console.log(w+' px: kweekpercentage op echte geboorten, geboortebericht, paring, vliegklaar bericht, verplaatsing en beide tuinweergaven.');
  await p.close();
 }
 }finally{await b.close();}
})().catch(err=>{console.error(err);process.exit(1)});
