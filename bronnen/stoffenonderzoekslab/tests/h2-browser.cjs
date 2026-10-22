const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const base=process.env.LAB_URL||'http://127.0.0.1:8765/natuurkunde/stoffenonderzoekslab/';
(async()=>{
 const {question}=await import('../data.mjs');
 const order=()=>{let q;do{q=question('2.2.3',0);}while(q.type!=='order');return q;};
 const match=()=>{let q;do{q=question('2.2.3',0);}while(q.type!=='match');return q;};
 const fixtures=[order(),match(),question('2.1.4',0),question('2.3.1',0),question('2.4.3',0),question('2.1.1',0)];
 const browser=await chromium.launch({headless:true,executablePath:process.env.BROWSER_PATH||undefined,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 const errors=[];
 try{
  for(const width of [1280,768,390]){
   const context=await browser.newContext({viewport:{width,height:900},hasTouch:true,isMobile:width===390,reducedMotion:'reduce'});
   // Alleen de vragenkeuze vastzetten: de echte invoer, feedback en opslag blijven intact.
   await context.route('**/stoffenonderzoekslab/data.js',async route=>{
    const response=await route.fetch();const source=(await response.text()).replace('export function round(', 'function generatedRound(');
    await route.fulfill({response,body:source+'\nexport function round(){return '+JSON.stringify(fixtures)+';}'});
   });
   const page=await context.newPage();page.on('pageerror',e=>errors.push(e.message));await page.goto(base);await page.getByRole('tab',{name:'Oefenen',exact:true}).tap();
   const check=()=>page.locator('#check').click();const next=()=>page.locator('#next').click();
   const progress=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('stoffenonderzoekslab_v1')).progress);
   // Touch, toetsenbord, muis en opnieuw weergeven moeten dezelfde gekozen volgorde bewaren.
   const before=await page.locator('.order-row span').allTextContents();assert.notDeepEqual(before,fixtures[0].answer);
   await page.locator('.move[data-i="0"][data-d="1"]').tap();const moved=await page.locator('.order-row span').allTextContents();assert.notDeepEqual(moved,before);
   assert.match(await page.locator('#quizFeedback').innerText(),/verplaatst|klaar/);
   await page.getByRole('tab',{name:'Uitleg',exact:true}).click();await page.getByRole('tab',{name:'Oefenen',exact:true}).click();assert.deepEqual(await page.locator('.order-row span').allTextContents(),moved);
   await page.locator('.move[data-i="0"][data-d="1"]').focus();await page.keyboard.press('Enter');
   await page.locator('[data-order="0"]').dragTo(page.locator('[data-order="2"]'));
   for(let i=0;i<fixtures[0].answer.length;i++){
    let values=await page.locator('.order-row span').allTextContents(),k=values.indexOf(fixtures[0].answer[i]);
    while(k>i){await page.locator(`.move[data-i="${k}"][data-d="-1"]`).click();k--;}
   }
   await check();assert.match(await page.locator('#quizFeedback').innerText(),/✓/);await next();
   await check();assert.match(await page.locator('#quizFeedback').innerText(),/Nog niet/);
   for(let i=0;i<fixtures[1].pairs.length;i++)await page.locator('#match'+i).selectOption(fixtures[1].pairs[i][1]);
   await check();assert.match(await page.locator('#quizFeedback').innerText(),/met hulp/);await next();
   await check();assert.match(await page.locator('#quizFeedback').innerText(),/Kies eerst/);
   await page.locator('input[name=answer]').nth(fixtures[2].options.indexOf(fixtures[2].answer)).check();await check();await next();
   await check();assert.match(await page.locator('#quizFeedback').innerText(),/Vul een getal/);
   const q=fixtures[3];await page.locator('#answer').fill(String(q.answer));await page.locator('#unit').selectOption('kg');await check();assert.match(await page.locator('#quizFeedback').innerText(),/Eenheid/);
   await page.locator('#answer').fill('-1');await page.locator('#unit').selectOption(q.unit);await check();assert.match(await page.locator('#quizFeedback').innerText(),/Nog niet/);
   await page.locator('#answer').fill(String(q.answer));await check();assert.match(await page.locator('#quizFeedback').innerText(),/met hulp/);await next();
   const d=fixtures[4];await page.locator('#givenMass').fill(String(d.given.m).replace('.',','));await page.locator('#givenVolume').fill(String(d.given.v));await page.locator('#formula').selectOption('massa / volume');await page.locator('#unit').selectOption(d.unit);
   await page.locator('#answer').fill(String(d.answer+.01));await check();assert.match(await page.locator('#quizFeedback').innerText(),/Nog niet/);
   await page.locator('#answer').fill(String(d.answer).replace('.',','));await check();assert.match(await page.locator('#quizFeedback').innerText(),/met hulp/);await next();
   await page.locator('#hint').click();await page.locator('#hint').click();await page.locator('#retry').click();await page.getByRole('radio',{name:fixtures[5].answer,exact:true}).check();await check();
   const stored=await progress();assert.equal(stored['2.3.1'].independent,0);assert.equal(stored['2.4.3'].independent,0);assert.equal(stored['2.1.1'].independent,0);assert.equal(stored['2.2.3'].independent,1);
   assert.equal(await page.locator('#check').isDisabled(),true);await page.locator('#check').dispatchEvent('click');assert.deepEqual(await progress(),stored,'Herhaald controleren telt niet opnieuw');await next();
   assert.match(await page.locator('#activity').innerText(),/2 van de 6/);
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
   await page.reload();await page.locator('#activity h3').waitFor();assert.deepEqual(await progress(),stored);
   await context.close();
  }
  // Drie inhoudelijke varianten per doel: twee verschillende zelfstandige antwoorden,
  // daarna een fout. Controleer status en opslag via de echte leerlinginterface.
  const context=await browser.newContext({reducedMotion:'reduce'});
  const goals=Object.keys((await import('../data.mjs')).lessons);
  const qs=goals.flatMap(g=>[question(g,1),question(g,2),question(g,1)]);
  await context.route('**/stoffenonderzoekslab/data.js',async route=>{const r=await route.fetch();await route.fulfill({response:r,body:(await r.text()).replace('export function round(','function generatedRound(')+'\nexport function round(){return '+JSON.stringify(qs)+';}'});});
  const page=await context.newPage();page.on('pageerror',e=>errors.push(e.message));await page.goto(base);await page.getByRole('tab',{name:'Oefenen',exact:true}).click();
  for(let i=0;i<qs.length;i++){
   const q=qs[i],wrong=i%3===2;await page.getByRole('radio',{name:wrong?q.options.find(x=>x!==q.answer):q.answer,exact:true}).check();await page.locator('#check').click();
   const g=await page.evaluate(goal=>JSON.parse(localStorage.getItem('stoffenonderzoekslab_v1')).progress[goal],q.goal);
   assert.equal(g.practice.variants.length,i%3===0?1:2);assert.equal(g.practice.lastIndependent,!wrong);
   if(wrong){await page.getByRole('radio',{name:q.answer,exact:true}).check();await page.locator('#check').click();assert.match(await page.locator('#quizFeedback').innerText(),/met hulp/);}
   await page.locator('#next').click();
  }
  assert.match(await page.locator('#progress').innerText(),/0 van 18/);const saved=await page.evaluate(()=>localStorage.getItem('stoffenonderzoekslab_v1'));await page.reload();await page.locator('#activity h3').waitFor();assert.equal(await page.evaluate(()=>localStorage.getItem('stoffenonderzoekslab_v1')),saved);await context.close();
  const liveContext=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,reducedMotion:'reduce'});const live=await liveContext.newPage();live.on('pageerror',e=>errors.push(e.message));await live.goto(base);await live.locator('[data-module="2"]').click();await live.getByRole('tab',{name:'Vrij proberen',exact:true}).click();await live.locator('#mode').selectOption('cylinder');
  await live.locator('#predictionNote').fill('Deze meting moet blijven bestaan.');await live.locator('#level').focus();await live.keyboard.press('ArrowRight');assert.equal(await live.locator('#levelOut').innerText(),'42');await live.locator('#level').tap({position:{x:180,y:22}});assert.notEqual(await live.locator('#levelOut').innerText(),'42');await live.locator('#saveMeasurement').click();
  const values=await live.locator('#measurements').innerText();await live.locator('#dim3').click();await live.locator('#scene3 canvas').waitFor();await live.locator('#scene3 canvas').evaluate(c=>c.dispatchEvent(new Event('webglcontextlost',{cancelable:true})));
  await live.getByText('3D is onderbroken.',{exact:false}).waitFor();assert.equal(await live.locator('#scene2').isVisible(),true);assert.equal(await live.locator('#measurements').innerText(),values);assert.equal(await live.locator('#predictionNote').inputValue(),'Deze meting moet blijven bestaan.');assert.equal(await live.locator('#measurementRows tbody tr').count(),1);
  assert.deepEqual(errors,[]);console.log('PASS H2 browser: alle antwoordtypen, touch/muis/toetsenbord, volgordebehoud, hints/fout/herhaling, alle 18 voortgangscriteria, herladen en WebGL-contextverlies op 1280/768/390 px');
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
