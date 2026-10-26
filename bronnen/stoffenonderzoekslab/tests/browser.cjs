/* Start een server in site/. Nodig: Playwright. BROWSER_PATH is optioneel. */
const {chromium}=require('playwright');
const assert=require('node:assert/strict');const fs=require('node:fs');const path=require('node:path');
const base=process.env.LAB_URL||'http://127.0.0.1:8765/natuurkunde/stoffenonderzoekslab/';
const shots=process.env.SHOTS_DIR||path.resolve('work/stoffenonderzoekslab-beelden');fs.mkdirSync(shots,{recursive:true});
(async()=>{
 const browser=await chromium.launch({headless:true,...(process.env.BROWSER_PATH?{executablePath:process.env.BROWSER_PATH}:{}),args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 const errors=[],missing=[],external=[];let states=0;const goals=new Set();
 const context=await browser.newContext({viewport:{width:1280,height:900},reducedMotion:'reduce'});const page=await context.newPage();page.setDefaultTimeout(15000);
 page.on('pageerror',e=>errors.push(e.message));page.on('response',r=>{if(r.status()>=400)missing.push(r.url());});page.on('request',r=>{if(!r.url().startsWith('http://127.0.0.1:8765')&&!r.url().startsWith('data:'))external.push(r.url());});
 await page.goto(base);await page.locator('#activity h3').waitFor();
 const click=id=>page.locator('#'+id).click();const fill=(id,value)=>page.locator('#'+id).fill(String(value));const select=async(id,value)=>{
  const field=page.locator('#'+id);
  if(id==='mode'&&!await field.isVisible()){
   const label=await field.locator(`option[value="${value}"]`).innerText();
   return page.getByRole('group',{name:'Experiment kiezen',exact:true}).getByRole('button',{name:label,exact:true}).click();
  }
  return field.selectOption(String(value));
 };
 const mod=async i=>{await page.locator(`[data-module="${i}"]`).click();};
 const tab=async t=>page.getByRole('tab',{name:t,exact:true}).click();
 const feedback=async id=>{assert.match(await page.locator('#'+id).innerText(),/✓/);};
 const noOverflow=async()=>assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Horizontale overloop');
 const shot=async name=>{await page.evaluate(()=>scrollTo(0,0));await page.screenshot({path:path.join(shots,name+'.png'),fullPage:true});};
 await shot('01-hoofdscherm');
 for(const width of [1280,390]){
  await page.setViewportSize({width,height:width===390?800:900});
  for(let i=0;i<5;i++){
   await mod(i);
   for(const t of ['Uitleg','Vrij proberen','Oefenen']){await tab(t);await noOverflow();states++;}
   await tab('Uitleg');
   const steps=await page.locator('#activity>.pill').innerText();const n=Number(steps.match(/van (\d+)/)[1]);
   for(let j=0;j<n;j++){
    const answer=await page.evaluate(async ({moduleIndex,stepIndex})=>{const {modules,lessons}=await import('./data.mjs');const goals=moduleIndex===4?Object.keys(lessons):modules[moduleIndex].goals;return lessons[goals[stepIndex]].answer;},{moduleIndex:i,stepIndex:j});await page.getByRole('radio',{name:answer,exact:true}).check();await click('checkLesson');await feedback('lessonFeedback');
    if(j<n-1)await click('nextLesson');states++;
   }
   await click('restartLesson');await click('autoLesson');await click('pauseLesson');
   await tab('Vrij proberen');
   const modes=await page.locator('#mode option').evaluateAll(es=>es.map(e=>e.value));
   for(const mode of modes){
    await select('mode',mode);await noOverflow();
    await click('dim3');await page.locator('#scene3 canvas').waitFor({state:'visible'});await click('turn');await click('zoomIn');await click('zoomOut');await click('dim2');states++;
   }
  }
 }
 await page.setViewportSize({width:1280,height:900});
 await mod(0);await tab('Vrij proberen');await select('mode','properties');await select('sample',1);await page.locator('[data-property="color"]').click();await page.locator('[data-property="sol"]').click();await select('identify','suiker of keukenzout; nog niet zeker');await click('identifyCheck');await feedback('identifyFeedback');await shot('02-stoffenonderzoek');
 await select('mode','safety');for(let i=0;i<5;i++){await select('situation',i);const options=await page.locator('#safeChoice option').evaluateAll(x=>x.map(y=>y.value));await select('safeChoice',options[2]);await click('safeCheck');await feedback('safeFeedback');}
 await mod(1);await tab('Vrij proberen');
 for(const [mix,type] of [['suiker','oplossing'],['zout','oplossing'],['zand','suspensie'],['krijt','suspensie']]){await select('mode','mix');await select('mix',mix);await select('mixPrediction',type);await click('mixStart');await select('conclusion',type);await click('labCheck');await feedback('labFeedback');}
 for(const [mix,pred,answer] of [['zand','zand','water'],['suiker','geen opgeloste suiker of zout','water met opgeloste suiker'],['zout','geen opgeloste suiker of zout','water met opgeloste zout'],['thee','theeblaadjes','water met opgeloste kleur-, geur- en smaakstoffen']]){
  await select('mode','filter');await select('mix',mix);await select('filterPrediction',pred);if(mix==='thee')await click('extract');await click('placeFilter');await click('pour');await click('filterStart');await select('conclusion',answer);await click('labCheck');await feedback('labFeedback');await page.locator('#particle').check();
 }
 await shot('03-mengen-en-filtreren');
 await select('mode','solvent');await select('solventPrediction','Alcohol verdampt; minder vluchtige geurstof blijft deels achter');await click('dissolve');await click('evaporate');await select('conclusion','Alcohol is een oplosmiddel voor bepaalde geurstoffen');await click('labCheck');await feedback('labFeedback');
 await mod(2);await tab('Vrij proberen');await select('mode','scale');await click('weigh');await click('tare');await select('load','glas met vloeistof');await click('weigh');await fill('conclusion','40');await click('labCheck');await feedback('labFeedback');assert.match(await page.locator('#measurements').innerText(),/40 g/);
 await select('mode','cylinder');for(const max of [100,200,500]){await select('max',max);await select('eye',0);await fill('conclusion','40');await click('labCheck');await feedback('labFeedback');}await select('eye',1);await click('labCheck');assert.match(await page.locator('#labFeedback').innerText(),/ooghoogte/);
 await select('mode','box');await fill('conclusion',24);await click('labCheck');await feedback('labFeedback');await page.locator('#cubes').check();await click('play');
 await select('mode','immersion');
 for(const [object,v] of [['knikker',10],['steen',20],['metalen voorwerp',30]]){await select('object',object);await fill('beginRead',40);await fill('endPrediction',40+v);await click('immerse');await fill('endRead',40+v);await fill('conclusion',v);await click('labCheck');await feedback('labFeedback');await click('dim3');await click('dim2');}
 await shot('04-onderdompelmethode');
 await select('mode','units');for(const [from,to,value,result] of [['kg','g','1','1000'],['g','kg','1000','1'],['L','mL','1','1000'],['mL','L','1000','1'],['cm³','mL','1','1'],['dm³','L','1','1']]){await fill('convertValue',value);await select('from',from);await select('to',to);await fill('conclusion',result);await click('labCheck');await feedback('labFeedback');}
 await mod(3);await tab('Vrij proberen');await select('mode','compare');await click('fair');await select('conclusion','koper');await click('labCheck');await feedback('labFeedback');
 await select('mode','density');await click('measure');await fill('densityMass','54');await fill('densityVolume','20');await select('densityFormula','massa / volume');await fill('conclusion','2,7');await click('labCheck');await feedback('labFeedback');
 await select('mode','tank');for(const [material,pred,answer] of [['kurk','Drijft','Kleinere dichtheid: drijft'],['plastic','Zweeft','Gelijke dichtheid: zweeft'],['ijzer','Zinkt','Grotere dichtheid: zinkt']]){await select('material',material);await select('tankPrediction',pred);await click('drop');await select('conclusion',answer);await click('labCheck');await feedback('labFeedback');}
 await select('material','kurk');await select('tankPrediction','Drijft');await click('drop');await click('dim3');await shot('05-dichtheidstank-3d');await click('dim2');
 await select('mode','heat');await page.locator('#temp').fill('200');await select('conclusion','Neemt af: massa gelijk, volume groter');await click('labCheck');await feedback('labFeedback');
 // Rondes: dezelfde vaste toevalsstroom maakt de vragen reproduceerbaar.
 for(const random of [0,.75])for(let i=0;i<5;i++){
  await page.evaluate(r=>{Math.random=()=>r;},random);await mod(i);await tab('Oefenen');
  const questions=await page.evaluate(async i=>{const m=await import('./data.mjs');return m.round(i);},i);
  for(const q of questions){
   goals.add(q.goal);
   if(q.type==='choice'||q.type==='symbol')await page.locator(`input[name="answer"][value="${q.options.indexOf(q.answer)}"]`).check();
   else if(q.type==='match'){for(let j=0;j<q.pairs.length;j++)await select('match'+j,q.pairs[j][1]);}
   else if(q.type==='order'){for(let j=0;j<q.answer.length;j++){let values=await page.locator('.order-row span').allTextContents();let k=values.indexOf(q.answer[j]);while(k>j){await page.locator(`.move[data-i="${k}"][data-d="-1"]`).click();k--;}}}
   else{if(q.type==='density'){await fill('givenMass',q.given.m);await fill('givenVolume',q.given.v);await select('formula','massa / volume');}await fill('answer',String(q.answer).replace('.',','));await select('unit',q.unit);}
   await click('check');await feedback('quizFeedback');await click('next');states++;
  }
  assert.match(await page.locator('#activity h3').innerText(),/Ronde gehaald/);
 }
 assert.equal(goals.size,18,'Alle leerdoelen in oefenrondes doorlopen');
 const before=await page.locator('#progress').innerText();await page.reload();await page.locator('#activity h3').waitFor();assert.equal(await page.locator('#progress').innerText(),before);
 assert.match(await page.locator('main>a').getAttribute('href'),/#scheikunde$/);
 await page.setViewportSize({width:390,height:800});await mod(2);await tab('Vrij proberen');await select('mode','immersion');await noOverflow();await shot('06-mobiel');
 // Hint- en foutpad: een fout of hint mag later geen zelfstandige score krijgen.
 await mod(3);await tab('Oefenen');await click('hint');assert.match(await page.locator('#quizFeedback').innerText(),/Kleine hint/);await click('hint');assert.match(await page.locator('#quizFeedback').innerText(),/Meer hulp/);await click('retry');
 await page.keyboard.press('Tab');const focus=await page.evaluate(()=>getComputedStyle(document.activeElement).outlineWidth);assert.equal(focus,'3px');
 const blocked=await browser.newContext({reducedMotion:'reduce'});await blocked.addInitScript(()=>{Object.defineProperty(window,'localStorage',{get(){throw Error('Geblokkeerd');}});});const bp=await blocked.newPage();bp.on('pageerror',e=>errors.push(e.message));await bp.goto(base);await bp.locator('#activity h3').waitFor();await blocked.close();
 // Fallback: simuleer een apparaat zonder WebGL.
 const fallback=await browser.newContext();await fallback.addInitScript(()=>{const get=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(type,...args){return type.includes('webgl')?null:get.call(this,type,...args);};});const fp=await fallback.newPage();fp.on('pageerror',e=>errors.push(e.message));await fp.goto(base);await fp.locator('#dim3').click();await fp.getByText('3D is niet beschikbaar.',{exact:false}).waitFor();assert.ok(await fp.locator('#scene2').isVisible());await fallback.close();
 assert.deepEqual(errors,[],'Geen JavaScript-fouten');assert.deepEqual(missing,[],'Geen ontbrekende runtimebestanden');assert.deepEqual(external,[],'Geen externe runtimeverzoeken');
 fs.writeFileSync(path.join(shots,'testresultaten.json'),JSON.stringify({states,goals:[...goals].sort(),errors,missing,external,resolutions:['1280×900','390×800'],webgl:'SwiftShader',storage:'herladen en geblokkeerde opslag getest'},null,2));
 console.log(`Browsertests geslaagd: ${states} schermen/vragen, alle 18 leerdoelen, 2D/3D, 7 practicathema’s, opslag en WebGL-fallback.`);await browser.close();
})().catch(e=>{console.error(e);process.exit(1);});
