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
  await p.getByRole('heading',{name:'Wereldkaart · Snelle start'}).waitFor();
  assert.equal(await p.evaluate(()=>MLUI.wereld.vakken.filter(v=>v.zwartLeeft).length),4);
  assert.equal(await p.evaluate(()=>MLUI.wereld.vakken.filter(v=>v.roodLeeft).length),3);
  assert.equal(await p.evaluate(()=>ML.telKolonie(0).totaal),24);
  await p.locator('#wereldKaart').getByRole('button',{name:'Sluit kaart'}).click();
  await p.getByRole('button',{name:'Opslaan',exact:true}).click();
  await p.waitForTimeout(140);await p.reload();
  await p.getByRole('button',{name:'Volledig spel laden'}).click();
  await p.waitForFunction(()=>MLUI.wereld?.scenario==='snel');
  const cv=p.locator('#veld');const g=()=>p.evaluate(()=>[ML.geel().x,ML.geel().y]);
  const rand=p.locator('#bRand');
  if(!touch){
    await cv.scrollIntoViewIfNeeded();
    const box=await cv.boundingBox(),x=box.x+box.width-5,y=box.y+box.height/2;
    const cam=()=>p.evaluate(()=>MLUI.camera.cx),init=await cam(),ant=await g();
    await p.mouse.move(x,y);await p.waitForFunction(cx=>MLUI.camera.cx>cx+40,init);
    assert.deepEqual(await g(),ant,'edge scrolling does not move ant');
    await p.mouse.move(box.x+box.width/2,y);await p.waitForTimeout(140);
    const stop=await cam();await p.waitForTimeout(220);assert.equal(await cam(),stop,'stops in middle');
    await p.getByRole('button',{name:'Volg geel',exact:true}).click();await p.waitForFunction(cx=>MLUI.camera.cx<cx-25,stop);
    await rand.click();assert.equal(await rand.getAttribute('aria-pressed'),'false');
    const ruh=await cam();await p.mouse.move(x,y);await p.waitForTimeout(380);assert.equal(await cam(),ruh,'toggle disables');
  } else assert.equal(await rand.isVisible(),false,'touch is not forced into edge scrolling');
  const vol=p.getByRole('button',{name:'Volledig scherm',exact:true});
  await vol.click();await p.waitForFunction(()=>!!document.fullscreenElement||document.documentElement.classList.contains('spelvullend'));
  const echt=await p.evaluate(()=>!!document.fullscreenElement);
  assert.equal(await p.getByRole('button',{name:'Verlaat volledig scherm'}).getAttribute('aria-pressed'),'true');
  await p.getByRole('button',{name:'Verlaat volledig scherm'}).click();
  await p.waitForFunction(()=>!document.fullscreenElement&&!document.documentElement.classList.contains('spelvullend'));
  // Browser without standard fullscreen: confirm fallback exit with Esc.
  await p.evaluate(()=>{document.documentElement.requestFullscreen=undefined;document.documentElement.webkitRequestFullscreen=undefined;});
  await vol.click();await p.waitForFunction(()=>document.documentElement.classList.contains('spelvullend'));await p.keyboard.press('Escape');
  await p.waitForFunction(()=>!document.documentElement.classList.contains('spelvullend'));
  assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth)<=w);assert.deepEqual(errors,[]);
  console.log(w+' px: snelstart gebalanceerd en herladen, '+(touch?'geen randscroll op touch':'randscroll + stoppen + volgen hervatten')+', '+(echt?'native volledig scherm en terugval':'volledig venster')+' gecontroleerd');
  await p.close();
 }
 }finally{await b.close();}
})().catch(err=>{console.error(err);process.exit(1)});
