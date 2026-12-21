const {chromium}=require("playwright"),assert=require("node:assert/strict"),fs=require("node:fs/promises"),path=require("node:path");
const root=path.resolve("site"),origin="http://oefenlab.test";
const types={".html":"text/html; charset=utf-8",".js":"application/javascript",".css":"text/css",".webp":"image/webp",".svg":"image/svg+xml",".woff2":"font/woff2"};
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROMIUM,args:["--no-sandbox"]});
 try{for(const touch of [false,true]){
  const p=await b.newPage({viewport:touch?{width:390,height:844}:{width:1280,height:940},isMobile:touch,hasTouch:touch,reducedMotion:"reduce"});
  const errors=[];
  p.on("pageerror",error=>errors.push(error.message));
  p.on("response",response=>{if(response.status()>=400&&response.url().includes("/knikkerkoorts/"))errors.push(response.url())});
  await p.route(origin+"/**",async route=>{
   const url=new URL(route.request().url()),q=path.resolve(root,"."+url.pathname+(url.pathname.endsWith("/")?"index.html":""));
   if(!q.startsWith(root+path.sep))return route.abort();
   try{await route.fulfill({contentType:types[path.extname(q)]||"application/octet-stream",body:await fs.readFile(q)});}
   catch{await route.fulfill({status:404})}
  });
  const click=async selector=>touch?p.locator(selector).tap():p.locator(selector).click();
  await p.goto(origin+"/speelhal/");
  await click("#kast-knikkerkoorts a.munt");
  await p.waitForURL("**/knikkerkoorts/");
  await p.locator('#iso[aria-pressed="true"]').waitFor();await click("#start");
  await p.locator("#screen[data-view=iso]").waitFor();await click("#pause");await click("#menuButton");
  await click("#depth");await p.locator('#depth[aria-pressed="true"]').waitFor();
  await p.reload();await p.locator('#depth[aria-pressed="true"]').waitFor();
  await click("#start");
  assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
  const map=await p.locator("#field").evaluate(e=>e.toDataURL());
  if(!touch&&process.env.VANG_KAST)await p.locator("#field").screenshot({path:process.env.VANG_KAST});
  if(touch){
   const box=await p.locator('[aria-label="Rechts"]').boundingBox(), cdp=await p.context().newCDPSession(p);
   assert.ok(box.width>=44&&box.height>=44);
   await cdp.send("Input.dispatchTouchEvent",{type:"touchStart",touchPoints:[{x:box.x+box.width/2,y:box.y+box.height/2}]});
   await p.locator("#toast.active").filter({hasText:"KRISTAL"}).waitFor({timeout:3500});
   await cdp.send("Input.dispatchTouchEvent",{type:"touchEnd",touchPoints:[]});
  }else{
   await p.keyboard.down("ArrowRight");
   await p.locator("#toast.active").filter({hasText:"KRISTAL"}).waitFor({timeout:3500});
   await p.keyboard.up("ArrowRight");
  }
  assert.notEqual(await p.locator("#field").evaluate(e=>e.toDataURL()),map);
  await click("#pause");await p.getByRole("heading",{name:"Even op de rem."}).waitFor();
  await click("#menuButton");await click("#iso");
  await p.locator('#iso[aria-pressed="true"]').waitFor();
  await p.getByRole("link",{name:"Terug naar de speelhal"}).click();
  await p.locator("#kast-knikkerkoorts a.munt").waitFor();
  assert.deepEqual(errors,[]);
  console.log(touch?"390 px echt CDP-touch: start, kristal, pauze, terug.":"1280 px toetsenbord: beide standen, 3D onthouden, kristal, pauze, terug.");
  await p.close();
 }}finally{await b.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
