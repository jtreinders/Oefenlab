const {chromium,webkit,devices}=require('playwright');
const {readFileSync,existsSync}=require('node:fs');
const {join,resolve}=require('node:path');
const assert=require('node:assert/strict');
// From the repo root: node bronnen/speelhal/race3d/controleer-rotatie.cjs
// Install Playwright and its Chromium browser first. QA_WEBKIT=1 selects WebKit.
const root=resolve(process.argv[2]||join(__dirname,'../../../site'));
const OR='http://oefenlab.test', path='/speelhal/de-grote-race/3d/';
(async()=>{
 const isWebKit=process.env.QA_WEBKIT==='1';
 const browser=await (isWebKit ? webkit.launch({executablePath:process.env.WEBKIT_PATH||undefined}) : chromium.launch({
  executablePath:process.env.CHROMIUM_PATH||undefined,
  args:['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader']
 }));
 try{
 for(const {height,scale,condom} of [{height:320,scale:100,condom:true},{height:280,scale:125,condom:false},{height:280,scale:200,condom:true}]){
  const page=await browser.newPage({...devices['iPhone 13'],viewport:{width:390,height:844},reducedMotion:'reduce'});
  page.setDefaultTimeout(20000);
  const errors=[];page.on('pageerror',e=>errors.push(String(e)));
  await page.route(OR+'/**',req=>{
   const url=new URL(req.request().url()), filename=join(root,url.pathname+(url.pathname.endsWith('/')?'index.html':''));
   if(!existsSync(filename))return req.fulfill({status:404});
   const contentType=filename.endsWith('.html')?'text/html':filename.endsWith('.css')?'text/css':'text/javascript';
   let body=readFileSync(filename,'utf8');
   if(filename.endsWith('/baan.js')){
    const loop='i<slices;i++';
    assert(body.includes(loop),'Time-acceleration hook must match the game loop');
    body=body.replace(loop,'i<slices*(window.__flowScale||1);i++');
    body+='\nwindow.__route=()=>({mode,stage:state.stage,s:state.s,stop:state.stop,finish:state.finishReason,egg:state.eggSide});';
   }
   return req.fulfill({contentType,body});
  });
  const action=page.locator('#actie'), choice=page.getByLabel(condom?'Met condoom':'Zonder condoom',{exact:true});
  await page.goto(OR+path);
  await page.getByRole('button',{name:'Start 3D'}).tap();
  await page.evaluate(()=>window.__flowScale=35);
  for(const stop of ['vesicles','prostate']){
   await page.waitForFunction(k=>window.__route()?.stop===k,stop);
   await page.waitForTimeout(330); await action.tap();
  }
  await page.getByRole('heading',{name:'Vlak vóór de zaadlozing'}).waitFor();
  await page.waitForTimeout(330);
  await page.setViewportSize({width:667,height});
  await page.evaluate(s=>document.documentElement.style.fontSize=s+'%',scale);
  const rects=await page.evaluate(()=>{
   const stage=document.querySelector('.stage').getBoundingClientRect();
   const panel=document.querySelector('#kaart').getBoundingClientRect();
   const action=document.querySelector('#actie').getBoundingClientRect();
   return {stage:[stage.top,stage.bottom],panel:[panel.top,panel.bottom],action:[action.top,action.bottom]};
  });
  console.log('Geometry', {isWebKit,height,scale,condom,...rects});
  assert(rects.panel[0]>=rects.stage[0]&&rects.panel[1]<=rects.stage[1], 'checkpoint is clipped by stage');
  await choice.tap(); assert(await choice.isChecked()); await action.tap();
  await page.waitForFunction(()=>window.__route()?.stage===1);
  if(condom) await page.waitForFunction(()=>window.__route()?.finish==='condom');
  else {
   await page.waitForFunction(()=>window.__route()?.stop==='junction');
   const side=await page.evaluate(()=>window.__route().egg);
   await page.locator(side<0?'#eileider-links':'#eileider-rechts').tap();
   await page.waitForFunction(()=>window.__route()?.finish==='egg');
  }
  assert.deepEqual(errors,[]);
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),667);
  await page.close();
 }
 }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exit(1)});
