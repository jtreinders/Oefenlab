// Gebruik: node bronnen/rekenlab/tests/browser.cjs (playwright geïnstalleerd).
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const {spawn}=require('node:child_process');
const fs=require('node:fs');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const root=path.resolve(__dirname,'../../..'),base='http://127.0.0.1:8098';
let server,browser;
async function main(){
 const {Practice}=await import(pathToFileURL(path.join(root,'site/wiskunde/rekenlab/session.mjs')));
 const {generate}=await import(pathToFileURL(path.join(root,'site/wiskunde/rekenlab/generators.mjs')));
 const {skills}=await import(pathToFileURL(path.join(root,'site/wiskunde/rekenlab/skills.mjs')));
 server=spawn(process.env.PYTHON||'python',['-m','http.server','8098','--bind','127.0.0.1','--directory',path.join(root,'site')],{stdio:'ignore'});
 await new Promise((resolve,reject)=>{const started=Date.now();async function probe(){try{const res=await fetch(base+'/wiskunde/rekenlab/');if(res.ok)return resolve();}catch{}if(Date.now()-started>10000)return reject(Error('Server start niet'));setTimeout(probe,100);}probe();});
 browser=await chromium.launch(process.env.REKENLAB_BROWSER?{executablePath:process.env.REKENLAB_BROWSER}:{});
 let count=0;const failures=[];
 async function context(width,touch=false,blocked=false){const ctx=await browser.newContext({viewport:{width,height:900},hasTouch:touch});const pg=await ctx.newPage();pg.on('pageerror',e=>failures.push(e.message));pg.on('response',r=>{if(r.status()>=400&&!r.url().endsWith('favicon.ico'))failures.push(r.status()+' '+r.url());});pg.on('request',r=>{if(!r.url().startsWith(base)&&!r.url().startsWith('data:'))failures.push('extern '+r.url());});if(blocked)await ctx.addInitScript(()=>{Object.defineProperty(window,'localStorage',{get(){throw Error('geblokkeerd');}});});return {ctx,pg};}
 async function fixture(pg,id,tier=1,variant=skills[id].variants[0]){
  const p=new Practice();p.start({skillIds:[id],sessionId:'browser-'+id+'-'+tier,seed:42});p.session.pending.tier=tier;p.session.pending.variant=variant;p.internal=null;
  await pg.goto(base+'/wiskunde/rekenlab/');await pg.locator('#storage').filter({hasText:/bewaard/}).waitFor();await pg.evaluate(saved=>localStorage.setItem('rekenlab_v1',JSON.stringify(saved)),p.snapshot());await pg.reload();await pg.locator('#prompt').waitFor({state:'visible'});return generate(p.session.pending);
 }
 async function fill(pg,q,method='keyboard'){
  const a=q.answer;
  if(a.kind==='table'||a.kind==='graph'){for(let i=0;i<a.values.length;i++)await pg.locator('.table-value').nth(i).fill(a.values[i]);}
  else if(q.presentation==='table-fill')await pg.locator('.table-value').fill(a.value);
  else if(!['coordinates'].includes(a.kind))await pg.locator('#answer').fill(a.kind==='remainder'?`${a.quotient} rest ${a.remainder}`:a.kind==='sequence'?a.values.join(';'):a.denominator?`${Number(a.value.split('/')[0])*a.denominator/Number(a.value.split('/')[1]||1)}/${a.denominator}`:a.kind==='fraction'&&a.simplified&&!a.value.includes('/')?a.value+'/1':a.value);
  if(a.kind==='coordinates'||a.kind==='graph'){
   const points=a.points;
   async function place(point){if(method==='keyboard'){await pg.locator('#coord-x').fill(String(point.x));await pg.locator('#coord-y').fill(String(point.y));await pg.locator('#add-point').press('Enter');}
    else {await pg.locator('#plot').scrollIntoViewIfNeeded();const box=await pg.locator('#plot').boundingBox(),s=q.data.bounds,x=box.x+(54+(point.x-s.xMin)/(s.xMax-s.xMin)*510)*box.width/600,y=box.y+(340-(point.y-s.yMin)/(s.yMax-s.yMin)*310)*box.height/390;if(method==='touch')await pg.touchscreen.tap(x,y);else await pg.mouse.click(x,y);}}
   for(const point of points)await place(point);
   if(a.kind==='graph'){await pg.locator('#line-mode').click();for(const point of [a.points[0],a.points.at(-1)])await place(point);}
  }
  await pg.locator('#check').press('Enter');await pg.locator('#feedback').filter({hasText:'✓ Goed'}).waitFor({state:'visible'});const feedback=await pg.locator('#feedback').innerText();assert.match(feedback,/✓ Goed/);
 }
 for(const width of (process.env.REKENLAB_QUICK?[1280]:[390,768,1280])){const {ctx,pg}=await context(width);for(const id of (process.env.REKENLAB_QUICK?[]:Object.keys(skills)))for(const tier of [1,5]){
   const q=await fixture(pg,id,tier,skills[id].variants[tier===1?0:1]);await pg.locator('#reset').click();await fill(pg,q);assert.ok(await pg.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1),`${id} ${width}: overloop`);count++;
  }
  if(width===1280){const q=await fixture(pg,'c.graph',3);await fill(pg,q,'mouse');await pg.screenshot({path:path.join(root,'../rekenlab-desktop.png'),fullPage:true});}
  await ctx.close();
 }
 {const {ctx,pg}=await context(390,true);const q=await fixture(pg,'c.graph',2);await fill(pg,q,'touch');await pg.screenshot({path:path.join(root,'../rekenlab-mobiel.png'),fullPage:true});await ctx.close();}
 {const {ctx,pg}=await context(1280);const q=await fixture(pg,'a.mul');await pg.locator('#hint').click();await pg.locator('#answer').fill('fout');await pg.locator('#check').click();await pg.locator('#next').waitFor({state:'visible'});await fill(pg,q);let saved=await pg.evaluate(()=>JSON.parse(localStorage.getItem('rekenlab_v1')));assert.equal(saved.session.results.length,1);assert.equal(saved.session.results[0].correct,false);assert.equal(saved.session.results[0].helped,true);await pg.reload();await pg.locator('#progress').filter({hasText:'Opgave 2 van 10'}).waitFor();await pg.locator('#abort').click();await pg.locator('#result').waitFor({state:'visible'});assert.match(await pg.locator('#result-text').innerText(),/afgebroken/);await ctx.close();}
 {const {ctx,pg}=await context(390,false,true);await pg.goto(base+'/wiskunde/rekenlab/');await pg.locator('#skill').selectOption('a.mul');await pg.locator('#start').click();await pg.locator('#prompt').waitFor();assert.match(await pg.locator('#storage').innerText(),/geblokkeerd/);await pg.locator('#abort').click();await pg.locator('#again').click();await pg.getByRole('button',{name:'Vrij proberen',exact:true}).click();await pg.locator('#start').click();await pg.locator('#prompt').waitFor();assert.match(await pg.locator('#progress').innerText(),/telt niet mee/);await ctx.close();}
 {const {ctx,pg}=await context(1280);await fixture(pg,'a.mul');for(let i=0;i<10;i++){const pending=await pg.evaluate(()=>JSON.parse(localStorage.getItem('rekenlab_v1')).session.pending);await fill(pg,generate(pending));await pg.locator('#next').click();if(i<9)await pg.locator('#progress').filter({hasText:`Opgave ${i+2} van 10`}).waitFor();}await pg.locator('#result').waitFor({state:'visible'});assert.match(await pg.locator('#result-text').innerText(),/Reeks afgerond: 10 van 10/);await ctx.close();}
 assert.deepEqual(failures,[]);console.log(`PASS: ${count} vaardigheid/niveau/schermcombinaties; grafiek met muis, touch en toetsen; hints, verbeteren, herladen, afbreken, vrije modus, tien opgaven afronden en geblokkeerde opslag. Geen consolefouten, 404 of externe verzoeken.`);
}
main().catch(e=>{console.error(e);process.exitCode=1;}).finally(async()=>{await browser?.close();server?.kill();});
