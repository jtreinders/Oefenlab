const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs/promises');
const path=require('node:path');
const types={'.html':'text/html; charset=utf-8','.js':'application/javascript','.css':'text/css','.json':'application/json','.webp':'image/webp','.svg':'image/svg+xml','.woff2':'font/woff2'};
const root=path.resolve('site');
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROMIUM,args:['--no-sandbox']});
 try{
 for(const touch of [false,true]){
  const p=await b.newPage({viewport:touch?{width:390,height:844}:{width:1280,height:940},isMobile:touch,hasTouch:touch,reducedMotion:'reduce'});
  const origin='http://oefenlab.test',errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  await p.route(origin+'/**',async r=>{
   const u=decodeURIComponent(new URL(r.request().url()).pathname);
   const pth=path.resolve(root,'.'+(u.endsWith('/')?u+'index.html':u));
   if(!pth.startsWith(root+path.sep))return r.abort();
   try{await r.fulfill({contentType:types[path.extname(pth)]||'application/octet-stream',body:await fs.readFile(pth)});}
   catch{await r.fulfill({status:404});}
  });
  const tile=i=>p.locator('.tile[data-i="'+i+'"]');
  const peek=()=>p.evaluate(()=>[document.querySelector('#zetten').textContent,document.querySelector('#score').textContent,document.querySelector('#doel').textContent,[...document.querySelectorAll('.tile')].map(e=>e.dataset.kind).join(',')]);
  const press=async i=>touch?tile(i).tap():tile(i).click();
  const idle=()=>p.locator('#bord[aria-busy="false"]').waitFor();
  await p.goto(origin+'/speelhal/');
  await p.locator('#kast-kettingreactie a.munt').click();
  assert.ok(p.url().endsWith('/speelhal/kettingreactie/'));
  assert.ok(await p.getByRole('link',{name:'Speelhal',exact:true}).isVisible());
  assert.equal(await p.locator('.tile').count(),42);
  assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
  const old=await peek();await press(0);await press(6);await idle();assert.deepEqual(await peek(),old);
  assert.match(await p.locator('#status').innerText(),/gaan terug/);
  if(touch){
   const a=await tile(29).boundingBox(),c=await tile(35).boundingBox();
   const cdp=await p.context().newCDPSession(p);
   const xy=o=>({x:o.x+o.width/2,y:o.y+o.height/2});
   const start=xy(a),end=xy(c);
   await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[start]});
   await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[end]});
   await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
  }else{await press(29);await press(35);}
  await idle();assert.deepEqual((await peek()).slice(0,2),['17','940']);
  await p.locator('#levelkeuze').selectOption({label:'Meten en wegen'});
  await press(26);await press(27);await idle();
  assert.deepEqual((await peek()).slice(0,3),['16','200','3 / 26']);
  assert.equal(await p.locator('#quota .quota-item').count(),2);
  await p.locator('#levelkeuze').selectOption({label:'Verwarmen en scheiden'});
  assert.equal((await peek())[2],'0 / 16');
  await p.locator('[data-world="1"]').click();
  await p.locator('#levelkeuze').selectOption({label:'Dieren'});
  assert.equal((await peek())[2],'0 / 3');
  assert.equal(await p.locator('svg.piece use[href="#berm"]').count(),3);
  await press(29);await press(35);await idle();
  if(!touch&&process.env.VANG_KAST){
   const bnd=await p.locator('#boardWrap').boundingBox();
   await p.screenshot({path:process.env.VANG_KAST,clip:{x:Math.round(bnd.x),y:Math.round(bnd.y+bnd.height*.11),width:Math.floor(bnd.width),height:Math.floor(bnd.width*.75)}});
  }
  await p.getByRole('link',{name:'Speelhal',exact:true}).click();
  assert.ok(p.url().endsWith('/speelhal/'));
  await p.locator('#kast-kettingreactie a.munt').waitFor();
  assert.deepEqual(errors,[]);
  console.log(touch?'390 px touch: tikken, slepen, selectie, nieuwe doelen en teruglink.':'1280 px: ingang, geldige en ongeldige wissel, nieuwe doelen en teruglink.');
  await p.close();
 }
 }finally{await b.close()}
})().catch(err=>{console.error(err);process.exitCode=1;});
