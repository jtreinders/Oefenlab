const { chromium, devices } = require('playwright');
const {join,resolve} = require('node:path');
const fs=require('node:fs');
const assert=require('node:assert/strict');
const root=resolve(process.argv[2]||join(__dirname,'../../../site')), baseline=resolve(process.env.FIXTURE_BASE||root);
const origin='http://oefenlab.test';
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM||undefined,args:['--no-sandbox']});
 try{
 for (const mobile of [false,true]) {
   const page=await browser.newPage(mobile?{...devices['iPhone 13']}:{viewport:{width:1280,height:800}});
   page.setDefaultTimeout(7500);const errors=[], missed=[];
   page.on('pageerror',e=>errors.push(String(e)));
   page.on('response',r=>{if(r.status()>=400)missed.push(r.url());});
   await page.route(origin+'/**',req=>{
      let p=new URL(req.request().url()).pathname;
      if(p.endsWith('/'))p+='index.html';
      let file=join(root,p);
      if(!fs.existsSync(file))file=join(baseline,p);
      if(!fs.existsSync(file))return req.fulfill({status:404});
      if(p.endsWith('/klassieker.js')){
        const src=fs.readFileSync(file,'utf8').replace('nieuw();requestAnimationFrame(lus);','window.__classic=()=>s;nieuw();requestAnimationFrame(lus);');
        return req.fulfill({body:src,contentType:'application/javascript'});
      }
      return req.fulfill({path:file});
   });
   await page.goto(origin+'/speelhal/vervoegingsinvasie/');
   const klik = loc=>mobile?loc.tap():loc.click();
   await klik(page.getByRole('link',{name:/KLASSIEKER/}));
   await page.waitForURL(/klassieker\.html/);
   assert.equal(await page.locator('input').count(),0);
   assert.equal(await page.locator('body').innerText().then(x=>x.includes('Geen taalvragen')),true);
   await klik(page.getByRole('button',{name:/Start/}));
   assert(await page.locator('#kaart').isHidden());
   const x0=await page.evaluate(()=>__classic().x);
   if(mobile){
      const session=await page.context().newCDPSession(page);
      const point=await page.locator('#rechts').boundingBox();
      await session.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:point.x+point.width/2,y:point.y+point.height/2}]});
      await page.waitForFunction(x=>__classic().x>x+25,x0);
      await session.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
      await klik(page.locator('#vuur'));
   }else{
      await page.keyboard.down('ArrowRight');await page.waitForFunction(x=>__classic().x>x+25,x0);await page.keyboard.up('ArrowRight');
      await page.keyboard.down('Space');await page.waitForFunction(()=>__classic().schoten.length>0);await page.keyboard.up('Space');
   }
   await page.waitForFunction(()=>__classic().schoten.length>0);
   assert(await page.evaluate(()=>document.documentElement.scrollWidth===innerWidth));
   if(mobile){
      const y=await page.locator('#vuur').boundingBox();assert(y.y+y.height<=844);
   }else if(process.env.SHOT)await page.locator('#baan').screenshot({path:process.env.SHOT});
   // Alleen de set-up deterministisch: gebruik de echte spelbotsing en HUD-updates.
   await page.evaluate(()=>{const s=__classic(),b=s.inv.at(-1);s.wacht=0;s.dir=1;s.schoten=[{x:b.x,y:b.y+5}];});
   await page.waitForFunction(()=>+document.querySelector('#score').textContent>0);
   await klik(page.locator('#pauze'));await page.getByRole('heading',{name:'Pauze'}).waitFor();
   await klik(page.getByRole('button',{name:/Verder/}));
   // Zet de formatie op de grens om natuurlijk verlies/einde te versnellen.
   await page.evaluate(()=>{const s=__classic(),b=s.inv[0];s.levens=1;s.wacht=0;s.dir=-1;b.x=24;b.y=360;});
   await page.getByRole('heading',{name:'Nieuw record!'}).waitFor();
   assert.equal(await page.evaluate(()=>Object.keys(localStorage).some(x=>x==='vervoegingsinvasie_klassieker_record')),true);
   await klik(page.getByRole('button',{name:/Opnieuw/}));
   assert.equal(await page.locator('#score').textContent(),'0');assert.equal(await page.locator('#levens').textContent(),'3');
   assert.deepEqual(errors,[]);assert.deepEqual(missed,[]);
   console.log('PASS',mobile?'iPhone Chromium touch emulation':'desktop Chromium','de echte menu-ingang, beweging, vuur, score, pauze, einde, eigen record, restart, geen toetsenbordveld');
   await page.close();
 }
 }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exit(1);});
