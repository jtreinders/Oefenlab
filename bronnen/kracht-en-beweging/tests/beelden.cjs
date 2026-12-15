// Beeldregressie (Chromium; test optioneel met CHROMIUM_EXECUTABLE): node bronnen/kracht-en-beweging/tests/beelden.cjs
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path'),fs=require('node:fs');
const site=path.resolve(__dirname,'../../../site');
(async()=>{const browser=await chromium.launch({...(process.env.CHROMIUM_EXECUTABLE?{executablePath:process.env.CHROMIUM_EXECUTABLE}:{}),args:['--no-sandbox','--disable-dev-shm-usage']});try{
for(const [width,fail] of [[1280,false],[390,false],[390,true]]){
 const p=await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce'}), errors=[], blocked=[];
 p.on('pageerror',e=>errors.push(e.message));await p.route('**/*',r=>{const u=new URL(r.request().url());if (u.hostname!=='oefenlab.test')return r.abort(); if(fail&&u.pathname.includes('/kracht-en-beweging/beeld/')){blocked.push(u.pathname);return r.fulfill({status:404});} const relative=u.pathname.endsWith('/')?u.pathname+'index.html':u.pathname; const f=path.join(site,relative);const types={'.html':'text/html;charset=utf-8','.css':'text/css','.js':'text/javascript','.webp':'image/webp','.jpg':'image/jpeg','.woff2':'font/woff2'};return fs.existsSync(f)&&fs.statSync(f).isFile()?r.fulfill({path:f, contentType:types[path.extname(f)]||'application/octet-stream'}):r.fulfill({status:404});});
 await p.goto('http://oefenlab.test/natuurkunde/kracht-en-beweging/?tab=vrij');
 await p.waitForFunction(()=>window.KrachtBeweging?.toestand().TAB==='vrij');
 for(const [scene,variant,expected] of [['rit',null,['weg']],['trek',null,['weg']],['puck',null,[]],['arbeid','kist',['werkplaats','kist']],['arbeid','kraan',['bouwplaats','bakstenen']],['val',null,['toren']],['pijp',null,['skatepark','beton','skater']]]){
  await p.selectOption('#vkies',scene);
  if(variant)await p.selectOption('#asoort',variant);
  if(expected.length&&!fail) for(const n of expected) {if(n==='weg')await p.waitForFunction(()=>document.querySelector('#scene').style.backgroundImage.includes('weg.webp'));else await p.locator('#scene [data-scene-art="'+n+'"]').waitFor({state:'attached'});}
  if(fail){await p.waitForTimeout(100);assert.equal(await p.locator('#scene [data-scene-art]').count(),0);assert.equal(await p.locator('#scene').evaluate(el=>el.style.backgroundImage),'')}
  if(scene==='puck') await p.click('[data-duw="1,0"]'); else await p.click('#vgo');
  await p.waitForTimeout(350);
  const scenehtml=await p.innerHTML('#scene');assert.ok(!/NaN|undefined|Infinity/.test(scenehtml),scene);
  assert.ok((await p.textContent('#uitlees')).trim().length>0);
  
  if(fail&&scene==='arbeid'&&variant==='kist') assert.ok(scenehtml.includes('M0 -47 H84'));
  if(fail&&scene==='arbeid'&&variant==='kraan') assert.ok(scenehtml.includes('#b5523b'));
 }
 assert.equal(errors.length,0,errors.join('\n'));if(fail)assert.ok(blocked.length>=9,blocked.length);
 assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 console.log('PASS',width,'fallback',fail,'blocked',blocked.length);await p.close();
}
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exit(1)});
