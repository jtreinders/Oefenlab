const assert=require('node:assert/strict');
const base=process.env.SPEEL_URL||'http://127.0.0.1:8751';
const {chromium,devices}=require('playwright');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium', args:['--no-sandbox']});
 try{
 for(const sport of ['paraboolpunt','korfkoorts','cirkelduik']){
  const p=await browser.newPage({viewport:{width:1280,height:840}}),fail=[];
  p.on('pageerror',e=>fail.push(String(e)));
  p.on('response',r=>{if(r.status()>=400&&r.url().includes('/speelhal/'))fail.push(r.url()+' '+r.status());});
  await p.goto(base+'/speelhal/'+sport+'/');
  await p.getByRole('link',{name:/WEDSTRIJD · HEEL VELD/}).click();
  await p.locator('#samen').click();
  await p.waitForTimeout(1000);
  assert.equal(await p.evaluate(()=>state),'play');
  const before=await p.evaluate(()=>ps.map(p=>p.x));
  if(sport==='korfkoorts')await p.keyboard.press('f');
  await p.keyboard.down('d');await p.keyboard.down('ArrowLeft');await p.waitForTimeout(380);await p.keyboard.up('d');await p.keyboard.up('ArrowLeft');
  const moved=await p.evaluate(()=>ps.map(p=>p.x));
  assert(moved[0]>before[0]+22);assert(moved[1]<before[1]-22);
  for(const team of [0,1]){
    await p.evaluate(t=>{reset(t);lock=0;ps[t].x=goalFor(t)+(t===0?-200:200);ps[t].y=260;ps[1-t].y=400;},team);
    await p.keyboard.press(team===0?'g':'l');await p.waitForTimeout(850);
    assert(await p.evaluate(t=>pts[t]>0,team),'geen punt voor '+team);
  }
  await p.evaluate(()=>{reset(0);lock=99;ps[0].x=goalFor(0)-240;ps[2].x=goalFor(0)-390;ps[1].x=goalFor(0)-199;ps[3].x=goalFor(0)-380;ps[0].y=252;ps[1].y=330;});
  await p.waitForTimeout(780);
  assert(await p.evaluate(()=>cam>300));
  if(process.env.VANG_KAST)await p.locator('canvas').screenshot({path:process.env.VANG_KAST+'/'+sport+'.png'});
  await p.keyboard.press('Escape');
  assert.equal(await p.evaluate(()=>state),'pause');
  await p.locator('#verder').click();
  await p.evaluate(()=>{time=.03;});
  await p.locator('#hervat').waitFor();
  await p.locator('#hervat').click();
  assert.equal(await p.evaluate(()=>half),2);
  await p.evaluate(()=>{time=.03;});
  await p.locator('#opnieuw').waitFor();
  await p.locator('#opnieuw').click();
  assert.deepEqual(await p.evaluate(()=>pts),[0,0]);
  assert.deepEqual(fail,[]);
  await p.close();
  const mobile=await browser.newPage({...devices['iPhone 13']});
  await mobile.goto(base+'/speelhal/'+sport+'/wedstrijd.html');
  assert(await mobile.locator('#samen').isHidden());
  await mobile.locator('#solo').tap();
  assert(await mobile.locator('#touch').isVisible());
  assert(await mobile.evaluate(()=>document.documentElement.scrollWidth===innerWidth));
  await mobile.locator('#pauze').tap();
  assert(await mobile.locator('#verder').isVisible());
  console.log(sport+': desktop, beide teams scoren, camera, rust/einde/herstart, touch Solo/pauze');
  await mobile.close();
 }
 }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exit(1);});
