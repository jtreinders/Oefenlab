const {chromium,webkit,devices}=require('playwright');
const {readFileSync,existsSync}=require('node:fs');
const {join,resolve}=require('node:path');
const assert=require('node:assert/strict');
// From the repo root: node bronnen/speelhal/race3d/controleer-rotatie.cjs
// Install Playwright and its Chromium browser first. QA_WEBKIT=1 selects WebKit.
const root=resolve(process.argv[2]||join(__dirname,'../../../site'));
const OR='http://oefenlab.test', path='/speelhal/de-grote-race/3d/';
(async()=>{
 const wk=process.env.QA_WEBKIT==='1';
 const browser=wk?await webkit.launch({executablePath:process.env.WEBKIT_PATH}):await chromium.launch({
  executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader']
 });
 try{
 for(const hard of [false,true]){
  const page=await browser.newPage({...devices['iPhone 13'],viewport:{width:390,height:844},reducedMotion:'reduce'});
  page.setDefaultTimeout(25000);
  const errors=[];page.on('pageerror',e=>errors.push(String(e)));
  await page.route(OR+'/**',req=>{
   const url=new URL(req.request().url()), filename=join(root,url.pathname+(url.pathname.endsWith('/')?'index.html':''));
   if(!existsSync(filename))return req.fulfill({status:404});
   const contentType=filename.endsWith('.html')?'text/html':filename.endsWith('.css')?'text/css':'text/javascript';
   let body=readFileSync(filename,'utf8');
   if(filename.endsWith('/baan.js')){
    body=body.replace('i<slices;i++','i<slices*(window.__flowScale||1);i++');
    body=body.replace('pendingBoost||held.has',"(window.__testWin&&Math.floor(state.time*60)%93===0)||pendingBoost||held.has");
    body=body.replace('pendingPower);',"(window.__testWin&&Math.floor(state.time*60)%117===0)||pendingPower);");
    body+=`
window.__route=()=>({mode,stage:state.stage,s:state.s,stop:state.stop,finish:state.finishReason,egg:state.eggSide,rank:state.finishRank,bonus:state.bonus,powers:state.powers,count:state.rivals.length,visible:figures.filter(f=>f.group.visible).length-1,span:Math.max(...state.rivals.map(r=>Math.abs(r.s-state.s)))});
window.__testRivals=()=>{ for(let i=0;i<30&&state.s<2250;i++)step(state,.05,0,false);render(0); };`;
   }
   return req.fulfill({contentType,body});
  });
  const action=page.locator('#actie'), probe=()=>page.evaluate(()=>__route());
  await page.goto(OR+path);
  await page.getByLabel(hard?'Moeilijk':'Normaal',{exact:true}).tap();
  await page.getByRole('button',{name:'Start 3D-race'}).tap();
  await page.evaluate(hard=>{window.__flowScale=18;window.__testWin=hard;},hard);
  await page.waitForFunction(()=>window.__route()?.s>761);
  assert.equal((await probe()).mode,'run');
  assert.equal((await probe()).count,6);
  if(!wk&&!hard){
   await page.evaluate(()=>window.__flowScale=1);
   if(process.env.QA_SCREENSHOTS)await page.screenshot({path:'/tmp/race5-banner.png'});
   await page.evaluate(()=>window.__flowScale=18);
  }
  await page.waitForFunction(()=>window.__route()?.s>1180);
  assert.equal((await probe()).mode,'run');
  if(!hard){
   await page.evaluate(()=>window.__flowScale=1);
   const count=(await probe()).powers.length;
   assert(count>=2);
   await page.locator('#power').tap();
   await page.waitForFunction(n=>window.__route()?.powers.length===n-1,count);
   await page.keyboard.press('q');
   await page.waitForFunction(n=>window.__route()?.powers.length===n-2,count);
   await page.evaluate(()=>window.__flowScale=29);
  }
  await page.getByRole('heading',{name:'Vlak vóór de zaadlozing'}).waitFor();
  if(hard)assert.match(await page.locator('#tekst').textContent(),/Gewonnen.*5 extra power-ups/);
  else assert.doesNotMatch(await page.locator('#tekst').textContent(),/5 extra/);
  await page.waitForTimeout(330);
  await page.evaluate(()=>{window.__flowScale=1;window.__testWin=false;});
  await page.setViewportSize({width:667,height:280});
  const allInStage=await page.evaluate(()=>{
   const stage=document.querySelector('.stage').getBoundingClientRect();
   const panel=document.querySelector('#kaart').getBoundingClientRect();
   return panel.top>=stage.top&&panel.bottom<=stage.bottom;
  });
  assert(allInStage);
  await page.getByLabel(hard?'Zonder condoom':'Met condoom',{exact:true}).tap();
  await action.tap();
  await page.waitForFunction(()=>window.__route()?.stage===1);
  await page.evaluate(()=>window.__testRivals());
  const launch=await probe();
  assert.equal(launch.count,hard?20:8);assert.equal(launch.span,0);
  assert.equal(launch.visible,launch.count);
  assert.equal(launch.bonus,hard?5:0);
  if(!wk&&hard&&process.env.QA_SCREENSHOTS)await page.screenshot({path:'/tmp/race5-launch.png'});
  await page.evaluate(()=>window.__flowScale=33);
  if(!hard)await page.waitForFunction(()=>window.__route()?.finish==='condom');
  else {
   const side=(await probe()).egg;
   await page.waitForFunction(()=>window.__route()?.stop==='junction');
   await page.locator(side<0?'#eileider-rechts':'#eileider-links').tap();
   await page.waitForFunction(()=>window.__route()?.s>3500);
   await page.waitForFunction(()=>window.__route()?.stop==='junction');
   await page.locator(side<0?'#eileider-links':'#eileider-rechts').tap();
   await page.waitForFunction(()=>window.__route()?.finish==='egg');
  }
  assert.deepEqual(errors,[]);
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),667);
  console.log(wk?'WebKit':'Chromium',hard?'hard / wrong branch then finish':'normal / condom','PASS',launch);await page.close();
 }
 }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exit(1)});
