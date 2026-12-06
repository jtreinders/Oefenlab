if (process.env.REKENLAB_BROWSER_VOLLEDIG !== '1') {
  require('./browser-rooktest.cjs').runSuite('bediening').catch(error=>{console.error(error);process.exitCode=1;});
} else {
// Gebruik: node bronnen/rekenlab/tests/browser.cjs (playwright geïnstalleerd).
require('./browser-test-temp.cjs')();
const fs=require('node:fs');
const path=require('node:path');
const {chromium,webkit}=require('playwright');
const assert=require('node:assert/strict');
const startBrowserServer=require('./browser-server.cjs');
const runNavigation=require('../../rekenhuis/tests/browser-navigation.cjs');
const {pathToFileURL}=require('node:url');
const root=path.resolve(__dirname,'../../..'),base='http://127.0.0.1:8098';
let server,browser,arithmetic,reading;
// Elke engine doorloopt de volledige navigatieproef op een eigen origin.
const navigationEngines=process.env.NAV_WEBKIT_ONLY?[webkit]:process.env.NAV_CHROMIUM_ONLY?[chromium]:[chromium,webkit];
const navigation=Promise.allSettled(navigationEngines.map(engine=>runNavigation({engines:[engine]})))
 .then(results=>results.find(result=>result.status==='rejected')?.reason??null);
async function main(){
 const {Practice}=await import(pathToFileURL(path.join(root,'site/wiskunde/rekenlab/session.mjs')));
 const {generate,generatorVersion,publicQuestion}=await import(pathToFileURL(path.join(root,'site/wiskunde/rekenlab/generators.mjs')));
 const {skills:allSkills,v22Variants}=await import(pathToFileURL(path.join(root,'site/wiskunde/rekenlab/skills.mjs')));
 const skills=Object.fromEntries(Object.keys(v22Variants).map(id=>[id,allSkills[id]]));
 server=startBrowserServer(8098);
 await new Promise((resolve,reject)=>{const started=Date.now();async function probe(){try{const res=await fetch(base+'/wiskunde/rekenlab/');if(res.ok)return resolve();}catch{}if(Date.now()-started>10000)return reject(Error('Server start niet'));setTimeout(probe,100);}probe();});
 browser=await chromium.launch(process.env.REKENLAB_BROWSER?{executablePath:process.env.REKENLAB_BROWSER}:{});
 // Per engine gaat de rekenmatrix verder zodra de meetprecisieproef klaar is.
 arithmetic=require('./browser-arithmetic.cjs')({
  base,part:'basis-eerste',
  prepare:({browser,engine})=>require('./browser-precision.cjs')({base,engines:[engine],sharedBrowser:browser}),
  companion:async browserSetup=>{
   // Deze leerlingproeven gebruiken eigen contexten van dezelfde engines.
   await require('./browser-4p.cjs')(browserSetup);
   await require('./browser-classificatie.cjs')(browserSetup);
   await require('../integratie4t/browser.cjs')(browserSetup);
   await require('../integratie4u/browser.cjs')(browserSetup);
  },
 }).then(()=>({ok:true}),error=>({ok:false,error}));
 let count=0,fixtureNumber=0;const failures=[];
 async function context(width,touch=false,blocked=false){const ctx=await browser.newContext({viewport:{width,height:900},hasTouch:touch});const pg=await ctx.newPage();pg.on('pageerror',e=>failures.push(e.message));pg.on('response',r=>{if(r.status()>=400&&!r.url().endsWith('favicon.ico'))failures.push(r.status()+' '+r.url());});pg.on('request',r=>{if(!r.url().startsWith(base)&&!r.url().startsWith('data:'))failures.push('extern '+r.url());});if(blocked)await ctx.addInitScript(()=>{Object.defineProperty(window,'localStorage',{get(){throw Error('geblokkeerd');}});});return {ctx,pg};}
 async function fixture(pg,id,tier=1,variant=skills[id].variants[0],seed=42){
  const p=new Practice();p.start({skillIds:[id],sessionId:'browser-'+id+'-'+tier,seed});p.session.pending.tier=tier;p.session.pending.variant=variant;p.session.pending.seed=seed;p.internal=null;
  await load(pg,p);return generate(p.session.pending);
 }
 async function load(pg,p){
  const url=base+'/wiskunde/rekenlab/';
  const ready=()=>{const raw=localStorage.getItem('rekenlab_v1');if(!raw)return false;const s=JSON.parse(raw)?.session;return !document.getElementById(s?.status==='active'?'exercise':s?'result':'setup').hidden;};
  if(pg.url().split('?')[0]!==url||!(await pg.evaluate(ready).catch(()=>false)))await pg.goto(url);
  await pg.locator('#storage').filter({hasText:/bewaard/}).waitFor();
  // Wacht op de UI-route, omdat herstel nog next() kan uitvoeren na opslag.
  await pg.waitForFunction(ready);
  await pg.evaluate(saved=>localStorage.setItem('rekenlab_v1',JSON.stringify(saved)),p.snapshot());
  // Start een nieuw testgeval vanuit opslag met dezelfde origin en assetcache.
  await pg.goto(url+'?proef='+(++fixtureNumber),{waitUntil:'domcontentloaded'});await pg.locator('#prompt').waitFor({state:'visible'});}
 async function saved(pg){return pg.evaluate(()=>JSON.parse(localStorage.getItem('rekenlab_v1')));}
 async function fill(pg,q,method='keyboard'){
  const a=q.answer;
  if(q.data.round4t||q.data.round4u||q.data.round4v){
   const {oplossing}=await import(q.data.round4v?'../integratie4v/orakel.mjs':q.data.round4u?'../integratie4u/orakel.mjs':'../integratie4t/orakel.mjs');
   const input=oplossing(publicQuestion(q));
   if(q.variant==='samenstellen'){
    for(let i=1;i<=input.aantal;i++){
     const knop=pg.getByRole('button',{name:`Vakje ${i}`,exact:true});
     if(await knop.getAttribute('aria-pressed')==='false')await knop.press('Enter');
    }
    await pg.getByRole('button',{name:'Leg deze verzameling vast'}).press('Enter');
   }else for(const field of q.data.fields){
    const control=pg.locator(`[data-field="${field.id}"] :is(input,select)`);
    if(field.kind==='enkele-keuze')await pg.locator(`[data-field="${field.id}"]`).getByRole('radio',{name:input[field.id],exact:true}).press('Space');
    else if(field.options)await control.selectOption(String(input[field.id]));
    else await control.fill(String(input[field.id]));
   }
  }
  else if(q.data.options)await pg.locator(`[data-choice="${a.value}"]`).click();
  else if(a.kind==='table'||a.kind==='graph'){for(let i=0;i<a.values.length;i++)await pg.locator('.table-value').nth(i).fill(a.values[i]);}
  else if(q.presentation==='table-fill')await pg.locator('.table-value').fill(a.value);
  else if(a.kind==='remainder'){await pg.locator('#groups').fill(String(a.quotient));await pg.locator('#remainder').fill(String(a.remainder));}
  else if(!['coordinates'].includes(a.kind))await pg.locator('#answer').fill(a.kind==='remainder'?`${a.quotient} rest ${a.remainder}`:a.kind==='sequence'?a.values.join(';'):a.denominator?`${Number(a.value.split('/')[0])*a.denominator/Number(a.value.split('/')[1]||1)}/${a.denominator}`:a.kind==='fraction'&&a.simplified&&!a.value.includes('/')?a.value+'/1':a.value);
  if(a.kind==='coordinates'||a.kind==='graph'){
   const points=a.points;
   async function place(point){if(method==='keyboard'){await pg.locator('#coord-x').fill(String(point.x));await pg.locator('#coord-y').fill(String(point.y));await pg.locator('#add-point').press('Enter');}
    else {await pg.locator('#plot').scrollIntoViewIfNeeded();const box=await pg.locator('#plot').boundingBox(),s=q.data.bounds,x=box.x+(54+(point.x-s.xMin)/(s.xMax-s.xMin)*510)*box.width/600,y=box.y+(340-(point.y-s.yMin)/(s.yMax-s.yMin)*310)*box.height/390;if(method==='touch')await pg.touchscreen.tap(x,y);else await pg.mouse.click(x,y);}}
   for(const point of points)await place(point);
   if(a.kind==='graph'){await pg.locator('#line-mode').click();for(const point of [a.points[0],a.points.at(-1)])await place(point);}
  }
  await pg.locator('#check').press('Enter');try{await pg.locator('#feedback').filter({hasText:'✓ Goed'}).waitFor({state:'visible'});}catch(error){throw Error(JSON.stringify({skill:q.skillId,tier:q.tier,variant:q.variant,feedback:await pg.locator('#feedback').innerText(),pending:(await saved(pg))?.session?.pending})+' '+error.message);}const feedback=await pg.locator('#feedback').innerText();assert.match(feedback,/✓ Goed/);
 }
 async function screen(width,ids,desktopPlot=false){
  const {ctx,pg}=await context(width);
  let checked=0;
  try{
   for(const id of ids)for(const tier of (width===1280?[1,2,3,4,5]:[1,5]))for(const variant of (width===1280?skills[id].variants:[skills[id].variants[tier===1?0:1]])){
    const q=await fixture(pg,id,tier,variant);
    await pg.locator('#reset').press('Enter');
    await fill(pg,q);
    assert.ok(await pg.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1),`${id} ${width}: overloop`);
    checked++;
   }
   if(desktopPlot){
    const q=await fixture(pg,'c.graph',3);
    await fill(pg,q,'mouse');
    await pg.screenshot({path:path.join(root,'../rekenlab-desktop.png'),fullPage:true});
   }
   count+=checked;
   console.log(`PASS basisscherm ${width}px: ${checked} combinaties`);
  }finally{await ctx.close();}
 }
 {const {ctx,pg}=await context(390);
  try{
   const lab=base+'/wiskunde/rekenlab/';
   await pg.goto(lab+'index.html?module=B&vaardigheid=b.add&tab=uitleg');
   await pg.locator('#explain').waitFor();
   await pg.getByRole('heading',{name:'Zo werkt het',exact:true}).waitFor();
   await pg.locator('#explain-skill').selectOption('rk.g.025');
   await pg.locator('#skill-explanation').getByRole('heading',{name:'Breuken op een getallenlijn',exact:true}).waitFor();
   assert.match(await pg.locator('#skill-explanation').innerText(),/Verdeel de afstand van 0 tot 1 in vier gelijke stukken/);
   await pg.locator('#explain-skill').selectOption('b.add');
   await pg.getByRole('heading',{name:'Zo werkt het',exact:true}).waitFor();
   console.log('PASS vakuitleg: een specifieke vaardigheid toont het voorbeeld; ontbrekende uitleg valt terug op Zo werkt het.');
   await pg.getByRole('tab',{name:'Oefenen',exact:true}).or(pg.getByRole('button',{name:'Oefenen',exact:true})).click();
   assert.equal(await pg.locator('#module').inputValue(),'B');
   assert.equal(await pg.locator('#skill').inputValue(),'b.add');
   await pg.goto(lab+'voorbeelden/breuken.html?module=onbekend&vaardigheid=onbekend&tab=onbekend');
   await pg.getByRole('heading',{name:'Rekenen, Breuken',exact:true}).waitFor();
   await pg.locator('#start').filter({hasText:'Probeer een losse opgave'}).waitFor();
   assert.deepEqual(await pg.locator('#skill option').evaluateAll(options=>options.map(o=>o.value)),['all','b.add','rk.g.025']);
   await pg.locator('#skill').selectOption('b.add');
   await pg.locator('#start').click();
   await pg.locator('#answer').fill('1/2');
   await pg.getByRole('tab',{name:'Oefenen',exact:true}).or(pg.getByRole('button',{name:'Oefenen',exact:true})).click();
   await pg.locator('#start').click();
   await pg.locator('#prompt').waitFor();
   const sessionId=(await saved(pg)).session.sessionId;
   await pg.getByRole('tab',{name:'Vrij proberen',exact:true}).or(pg.getByRole('button',{name:'Vrij proberen',exact:true})).click();
   assert.equal(await pg.locator('#answer').inputValue(),'1/2');
   await pg.getByRole('tab',{name:'Oefenen',exact:true}).or(pg.getByRole('button',{name:'Oefenen',exact:true})).click();
   assert.equal((await saved(pg)).session.sessionId,sessionId);
   for(let i=0;i<10;i++){
    await fill(pg,generate((await saved(pg)).session.pending));
    await pg.locator('#next').click();
    if(i<9)await pg.locator('#progress').filter({hasText:`Opgave ${i+2} van 10`}).waitFor();
   }
   const reward=pg.locator('#reward-status').filter({hasText:'Beloning verwerkt en opgeslagen'});
   await reward.waitFor();
   const amount=Number((await reward.innerText()).match(/(\d+) munten verdiend/)[1]);
   assert.ok(amount>0);
   await pg.getByRole('link',{name:'Naar mijn Rekenhuis',exact:true}).click();
   await pg.locator('#earned').filter({hasText:`${amount} verdiend`}).waitFor();
   console.log(`PASS rekenonderdeel: directe link, tabinvoer, 10 opgaven en ${amount} munten in Rekenhuis.`);
  }finally{await ctx.close();}
 }
 {const {ctx,pg}=await context(390);
  try{
   await pg.goto(base+'/wiskunde/rekenlab/index.html?module=C&vaardigheid=rk.b.013&tab=oefenen');
   await pg.locator('#start').click();
   await pg.locator('svg.graph polyline').waitFor();
   await pg.getByText('Grafiekpunten als tabel',{exact:true}).click();
   await pg.getByRole('table',{name:'Tabel met x en y'}).waitFor();
   for(let i=0;i<2;i++){
    const full=generate((await saved(pg)).session.pending);
    assert.equal(full.skillId,'rk.b.013');
    assert.equal(full.variant,['verschil','per-eenheid'][i]);
    for(const [id,value] of Object.entries(full.answer.oplossingen[0])){
     await pg.locator(`[data-field="${id}"] input`).fill(String(value));
    }
    await pg.locator('#check').click();
    await pg.locator('#feedback').filter({hasText:'✓ Goed'}).waitFor();
    if(i===0){
     await pg.locator('#next').click();
     await pg.locator('#progress').filter({hasText:'Opgave 2 van 10'}).waitFor();
    }
   }
   await pg.locator('#reset').click();
   await pg.locator('svg.graph polyline').waitFor();
   await pg.reload();
   await pg.locator('svg.graph polyline').waitFor();
   console.log('PASS grafiekopgave: aflezen, tabel, exacte antwoorden en hervatten.');
  }finally{await ctx.close();}
 }
 const ids=Object.keys(skills);
 const narrow=Promise.allSettled(process.env.REKENLAB_QUICK?[]:[screen(390,ids),screen(768,ids)]);
 const desktop=Promise.allSettled(process.env.REKENLAB_QUICK?[screen(1280,[],true)]:[
  screen(1280,ids.filter((_,index)=>index%2===0),true),
  screen(1280,ids.filter((_,index)=>index%2===1)),
 ]);
 // De leesproef hergebruikt de capaciteit zodra de korte matrices klaar zijn.
 reading=narrow.then(()=>require('./browser-reading.cjs')({context,fixture,load,saved,fill,skills,Practice,generate,root,base}))
  .then(()=>null,error=>error);
 const screens=(await Promise.all([narrow,desktop])).flat();
 const screenErrors=screens.filter(r=>r.status==='rejected');if(screenErrors.length)throw new AggregateError(screenErrors.map(r=>r.reason),screenErrors.map(r=>r.reason.stack).join('\n'));
 {const {ctx,pg}=await context(390,true);const q=await fixture(pg,'c.graph',2);await fill(pg,q,'touch');await pg.screenshot({path:path.join(root,'../rekenlab-mobiel.png'),fullPage:true});await ctx.close();}
 {const {ctx,pg}=await context(1280);const q=await fixture(pg,'a.mul');await pg.locator('#hint').click();await pg.locator('#answer').fill('fout');await pg.locator('#check').click();await pg.locator('#next').waitFor({state:'visible'});await fill(pg,q);let saved=await pg.evaluate(()=>JSON.parse(localStorage.getItem('rekenlab_v1')));assert.equal(saved.session.results.length,1);assert.equal(saved.session.results[0].correct,false);assert.equal(saved.session.results[0].helped,true);await pg.reload();await pg.locator('#progress').filter({hasText:'Opgave 2 van 10'}).waitFor();await pg.locator('#abort').click();await pg.locator('#result').waitFor({state:'visible'});assert.match(await pg.locator('#result-text').innerText(),/afgebroken/);await ctx.close();}
 {const {ctx,pg}=await context(390,false,true);await pg.goto(base+'/wiskunde/rekenlab/');await pg.locator('#skill').selectOption('a.mul');await pg.locator('#start').click();await pg.locator('#prompt').waitFor();assert.match(await pg.locator('#storage').innerText(),/geblokkeerd/);await pg.locator('#abort').click();await pg.locator('#again').click();await pg.getByRole('tab',{name:'Vrij proberen',exact:true}).or(pg.getByRole('button',{name:'Vrij proberen',exact:true})).click();await pg.locator('#start').click();await pg.locator('#prompt').waitFor();assert.match(await pg.locator('#progress').innerText(),/telt niet mee/);await ctx.close();}
 {const {ctx,pg}=await context(1280);await fixture(pg,'a.mul');for(let i=0;i<10;i++){const pending=await pg.evaluate(()=>JSON.parse(localStorage.getItem('rekenlab_v1')).session.pending);await fill(pg,generate(pending));await pg.locator('#next').click();if(i<9)await pg.locator('#progress').filter({hasText:`Opgave ${i+2} van 10`}).waitFor();}await pg.locator('#result').waitFor({state:'visible'});assert.match(await pg.locator('#result-text').innerText(),/Reeks afgerond: 10 van 10/);await ctx.close();}
 // G1: een echte worker hervat een hulproute, bewaart zelfstandige successen
 // en keert ook na afbreken terug naar de oorspronkelijke vaardigheid.
 {const {ctx,pg}=await context(1280),p=new Practice();
  p.start({skillIds:['b.add'],sessionId:'browser-g1-route'});
  for(let i=0;i<3;i++){const q=p.next();p.submit(q.questionId,'onjuist');}p.next();
  const original=structuredClone(p.learner.skills['b.add']);await load(pg,p);
  await fill(pg,generate((await saved(pg)).session.pending));await pg.reload();
  await pg.locator('#progress').filter({hasText:'Opgave 5 van 10'}).waitFor();
  assert.equal((await saved(pg)).session.pending.skillId,'b.equivalent');
  await fill(pg,generate((await saved(pg)).session.pending));await pg.locator('#next').click();
  await pg.locator('#level').filter({hasText:'Breuken optellen'}).waitFor();
  const returned=await saved(pg);assert.equal(returned.session.pending.skillId,'b.add');assert.deepEqual(returned.learner.skills['b.add'],original);
  await pg.locator('#abort').click();await pg.locator('#again').click();await pg.locator('#module').selectOption('B');await pg.locator('#skill').selectOption('b.add');await pg.locator('#start').click();
  await pg.locator('#prompt').waitFor({state:'visible'});assert.equal((await saved(pg)).session.pending.skillId,'b.add');await ctx.close();
 }
 // G1: twee gemengde reeksen van tien via de UI, met herladen en JSON-export.
 {const {ctx,pg}=await context(390);let p=new Practice();
  p.learner.skills['a.mul']={tier:5,streak:0,errors:0,history:[],mastered:false,lastPractice:null,reviewPassedAt:null};
  for(let session=0;session<2;session++){
   p.start({skillIds:['a.mul','b.add'],sessionId:'browser-g1-mixed-'+session,seed:42});await load(pg,p);
   for(let i=0;i<10;i++){
    const q=generate((await saved(pg)).session.pending);
    if(q.skillId==='a.mul')await fill(pg,q);
    else{await pg.locator('#answer').fill('onjuist');await pg.locator('#check').click();await pg.locator('#next').waitFor({state:'visible'});}
    if(i===4){await pg.reload();await pg.locator('#progress').filter({hasText:'Opgave 6 van 10'}).waitFor();}
    else{await pg.locator('#next').click();if(i<9)await pg.locator('#progress').filter({hasText:`Opgave ${i+2} van 10`}).waitFor();}
   }
   await pg.locator('#result').waitFor({state:'visible'});const state=await saved(pg),rows=state.session.results;
   assert.equal(rows.length,10);assert.ok(rows.some(r=>r.skillId==='a.mul'));assert.ok(rows.some(r=>r.skillId==='b.add'));
   assert.equal(state.learner.skills['a.mul'].tier,5);assert.equal(state.learner.skills['b.add'].mastered,false);
   const download=pg.waitForEvent('download');await pg.locator('#export').click();const stream=await(await download).createReadStream();let data='';for await(const chunk of stream)data+=chunk;
   const result=JSON.parse(data);assert.deepEqual(Object.keys(result).sort(),['contractVersion','sessionId','eventId','status','completedTen','allTenCorrect','results','firstMasteredSkills','events'].sort());
   assert.equal(result.contractVersion,'1.0');assert.equal(result.completedTen,true);assert.equal(result.allTenCorrect,false);assert.deepEqual(result.results,rows);
   p=new Practice(state.learner,state.session);
  }await ctx.close();
 }
 function find(id,tier,variant,predicate){for(let seed=0;seed<2000;seed++){const q=generate({skillId:id,tier,variant,seed});if(predicate(q))return seed;}throw Error('Geen browserfixture '+id);}
 // G2: de bestaande modellen tonen ook meer dan één geheel correct.
 {const {ctx,pg}=await context(390);
  for(const variant of ['strip','numberline']){
   const seed=find('b.recognize',5,variant,q=>q.data.n>q.data.d),q=await fixture(pg,'b.recognize',5,variant,seed);
   if(variant==='strip'){assert.equal(await pg.locator('#visual .strip').count(),q.data.units);assert.equal(await pg.locator('#visual .filled').count(),q.data.n);assert.equal(await pg.locator('#visual .strip span').count(),q.data.units*q.data.d);assert.match(await pg.locator('#visual').innerText(),/Geheel 1/);assert.match(await pg.locator('#visual').innerText(),new RegExp('Geheel '+q.data.units));await pg.screenshot({path:path.join(root,'../rekenlab-g2-breuk.png'),fullPage:true});}
   else{const end=Number(await pg.locator('#visual svg line[stroke-width="8"]').getAttribute('x2'));assert.ok(Math.abs(end-(30+540*q.data.n/(q.data.units*q.data.d)))<1e-8);assert.ok(end<=570);assert.match(await pg.locator('#visual svg').getAttribute('aria-label'),new RegExp('tot '+q.data.units));}
   await fill(pg,q);assert.ok(await pg.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1));
  }await ctx.close();
 }
 // G2: negatieve halve coördinaten via touch en lijnconstructie met andere schaal.
 {const {ctx,pg}=await context(390,true),seed=find('c.point',5,'two',q=>q.data.wanted.some(p=>p.x<0||p.y<0)),q=await fixture(pg,'c.point',5,'two',seed);await fill(pg,q,'touch');await ctx.close();}
 {const {ctx,pg}=await context(1280),q=await fixture(pg,'c.graph',5,'verband',123);
  const scale={xMin:q.data.bounds.xMin-2,xMax:q.data.bounds.xMax+2,yMin:q.data.bounds.yMin-2,yMax:q.data.bounds.yMax+2,xStep:.5,yStep:2};
  for(const [key,value] of Object.entries(scale))await pg.locator('#scale-'+key).fill(String(value));await pg.locator('#apply-scale').click();await fill(pg,q);
  assert.deepEqual((await saved(pg)).session.results[0].components,{values:true,scale:true,points:true,line:true});await pg.screenshot({path:path.join(root,'../rekenlab-g2-grafiek.png'),fullPage:true});await ctx.close();
 }
 {const {ctx,pg}=await context(390),q=await fixture(pg,'b.equivalent',4,'denominator',24);await fill(pg,q);await ctx.close();}
 {const {ctx,pg}=await context(390),seed=find('b.simplify',3,'proper',q=>q.answer.value==='1/2'),q=await fixture(pg,'b.simplify',3,'proper',seed);
  await pg.locator('#answer').fill('0,5');await pg.locator('#check').click();await pg.locator('#next').waitFor({state:'visible'});
  const row=(await saved(pg)).session.results[0];assert.equal(row.numericCorrect,true);assert.equal(row.notationCorrect,false);assert.equal(row.candidate,null);await fill(pg,q);await ctx.close();
 }
 {const {ctx,pg}=await context(390),seed=find('a.remainder',5,'context',q=>q.data.task==='containers'&&q.data.n%q.data.divisor>0),q=await fixture(pg,'a.remainder',5,'context',seed);
  await pg.locator('#answer').fill(String(Math.floor(q.data.n/q.data.divisor)));await pg.locator('#check').click();await pg.locator('#next').waitFor({state:'visible'});await fill(pg,q);assert.equal((await saved(pg)).session.results[0].correct,false);await ctx.close();
 }
 // G2: echte versie-1-opslag via UI/worker, zonder nieuwe uitkomst of stille reset.
 {const {ctx,pg}=await context(1280),old=JSON.parse(fs.readFileSync(path.join(__dirname,'fixtures/v1-compat.json'),'utf8'));
  for(const snap of old.snapshots){const p=new Practice(structuredClone(snap.learner),structuredClone(snap.session)),q=generate(p.session.pending);await load(pg,p);await fill(pg,q);await pg.reload();await pg.locator('#progress').filter({hasText:'Opgave 2 van 10'}).waitFor();const state=await saved(pg);assert.equal(state.session.pending.generatorVersion,'1.0.0');assert.equal(state.session.results[0].correct,true);assert.equal(state.session.results[0].seed,q.seed);}
  await ctx.close();
 }
 // G3: herhaling door de echte UI/worker, met onderbreken en eerste-feitbehoud.
 {const {ctx,pg}=await context(390),p=new Practice(),old=Date.now()-8*86400000;let serial=0;
  for(let i=0;i<41;i++){if(p.session?.status!=='active')p.start({skillIds:['a.mul'],sessionId:'browser-g3-warm-'+serial,seed:1234+serial++,now:old});const q=generate(p.next(old));p.submit(q.questionId,q.answer.value,old);}
  assert.equal(p.learner.skills['a.mul'].mastered,true);const ledger=structuredClone(p.learner.firstMastery);p.abort();p.start({skillIds:['a.mul'],sessionId:'browser-g3-review',seed:812});await load(pg,p);
  await fill(pg,generate((await saved(pg)).session.pending));let state=await saved(pg);assert.equal(state.learner.skills['a.mul'].review.consecutive,1);assert.equal(state.learner.skills['a.mul'].reviewPassedAt,null);
  await pg.reload();await pg.locator('#progress').filter({hasText:'Opgave 2 van 10'}).waitFor();
  await pg.locator('#answer').fill('onjuist');await pg.locator('#check').click();await pg.locator('#next').waitFor({state:'visible'});const q=generate((await saved(pg)).session.results.at(-1));await fill(pg,q);
  state=await saved(pg);assert.equal(state.learner.skills['a.mul'].review.failures,1);assert.equal(state.learner.skills['a.mul'].review.consecutive,0);assert.equal(state.session.improvements.length,1);assert.equal(state.session.results[1].correct,false);
  await pg.reload();await pg.locator('#progress').filter({hasText:'Opgave 3 van 10'}).waitFor();state=await saved(pg);assert.equal(state.session.improvements.length,1);assert.deepEqual(state.learner.firstMastery,ledger);await pg.locator('#abort').click();await ctx.close();
 }
 // G3: actieve voortgang uit een afzonderlijke echte module-worker krijgt een
 // andere identiteit na een antwoord; dezelfde export blijft exact gelijk.
 {const {ctx,pg}=await context(1280),p=new Practice();p.start({skillIds:['a.mul'],sessionId:'browser-g3-active'});await load(pg,p);const q=generate(p.session.pending);
  const exports=await pg.evaluate(async({snapshot,answer})=>{const w=new Worker(new URL('./browser/worker.js',location.href),{type:'module'});let id=0;
   async function rpc(method,...args){return new Promise((resolve,reject)=>{w.onmessage=({data})=>data.error?reject(Error(data.error)):resolve(data);w.postMessage({id:++id,method,args});});}
   try{const r=await rpc('restore',snapshot),before=r.value.summary;await rpc('submit',snapshot.session.pending.questionId,answer);const after=(await rpc('summary')).value,repeated=(await rpc('summary')).value;return {before,after,repeated};}finally{w.terminate();}
  },{snapshot:p.snapshot(),answer:q.answer.value});assert.notEqual(exports.before.eventId,exports.after.eventId);assert.deepEqual(exports.after,exports.repeated);await ctx.close();
 }
 // G3: een defecte sessie en onleesbare JSON krijgen een herstelkopie; de
 // geldige historische leerlingregistratie overleeft het wegvallen van de reeks.
 {const {ctx,pg}=await context(1280),p=new Practice();p.learner.firstMastery['a.mul']={skillId:'a.mul',eventId:'browser-old-first',at:1000};p.start({skillIds:['a.mul'],sessionId:'browser-g3-corrupt'});const snap=p.snapshot();snap.session.pending.generatorVersion='onbekend';
  await pg.goto(base+'/wiskunde/rekenlab/');await pg.locator('#storage').filter({hasText:/bewaard/}).waitFor();await pg.evaluate(s=>localStorage.setItem('rekenlab_v1',JSON.stringify(s)),snap);await pg.reload();await pg.locator('#storage').filter({hasText:/historische feiten/}).waitFor();
  let state=await saved(pg);assert.deepEqual(state.learner.firstMastery,p.learner.firstMastery);assert.equal(state.session,null);assert.deepEqual(await pg.evaluate(()=>JSON.parse(localStorage.getItem('rekenlab_recovery_v1'))),snap);
  await pg.locator('#skill').selectOption('a.mul');await pg.locator('#start').click();await pg.locator('#prompt').waitFor();assert.deepEqual((await saved(pg)).learner.firstMastery,p.learner.firstMastery);
  await pg.evaluate(()=>localStorage.setItem('rekenlab_v1','{kapot'));await pg.reload();await pg.locator('#storage').filter({hasText:/beschadigd/}).waitFor();assert.equal(await pg.evaluate(()=>localStorage.getItem('rekenlab_recovery_v1')),'{kapot');await ctx.close();
 }
 // Bouwronde 1a: echte modulekeuze/worker, zichtbare opties, nieuwe versie,
 // nul/sequence en herstel; oude selectie/mastery wordt niet omgezet.
 {const {ctx,pg}=await context(390);await pg.goto(base+'/wiskunde/rekenlab/');await pg.locator('#storage').filter({hasText:/bewaard/}).waitFor();
  const moduleIds=Object.values(allSkills).filter(s=>s.module==='G').map(s=>s.id);
  await pg.locator('#module').selectOption('G');assert.deepEqual(await pg.locator('#skill option').evaluateAll(options=>options.map(o=>o.value)),['all',...moduleIds]);
  await pg.locator('#start').click();await pg.locator('#prompt').waitFor();
  let state=await saved(pg);assert.deepEqual(state.session.skillIds,moduleIds);assert.equal(state.session.generatorVersion,generatorVersion);
  const before=state.session.pending;await pg.reload();await pg.locator('#prompt').waitFor();assert.deepEqual((await saved(pg)).session.pending,before);
  await fill(pg,generate(before));await pg.locator('#next').click();await pg.locator('#progress').filter({hasText:'Opgave 2 van 10'}).waitFor();
  await pg.locator('#hint').click();const q=generate((await saved(pg)).session.pending);if(!q.data.round4t&&!q.data.round4u)await pg.locator('#answer').fill('fout');await pg.locator('#check').click();await pg.locator('#next').waitFor({state:'visible'});await fill(pg,q);
  state=await saved(pg);assert.equal(state.session.results.length,2);assert.equal(state.session.results[1].helped,true);assert.equal(state.session.results[1].correct,false);
  await pg.locator('#abort').click();await pg.locator('#result').waitFor();assert.equal((await saved(pg)).session.status,'aborted');await ctx.close();
 }
 for(const id of ['rk.g.003','rk.g.004','rk.g.006','rk.g.007','rk.g.008','rk.g.009']){const {ctx,pg}=await context(390);
  for(const tier of [3,5])for(const variant of skills[id].variants){const q=await fixture(pg,id,tier,variant,73);if(q.data.options)for(const option of q.data.options)assert.ok((await pg.locator('#inputs').innerText()).includes(option.label));await fill(pg,q);assert.ok(await pg.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));}
  await ctx.close();
 }
 {const {ctx,pg}=await context(390,false,true);await pg.goto(base+'/wiskunde/rekenlab/');await pg.locator('#module').selectOption('G');await pg.locator('#skill').selectOption('rk.g.007');await pg.locator('#start').click();await pg.locator('#prompt').waitFor();assert.match(await pg.locator('#storage').innerText(),/geblokkeerd/);await ctx.close();}
 // Versie-2-snapshot blijft exact versie 2 na herladen/antwoord/volgende.
 {const {ctx,pg}=await context(1280),old=JSON.parse(fs.readFileSync(path.join(__dirname,'fixtures/v2-compat.json'),'utf8'));
  for(const snap of old.snapshots){const p=new Practice(structuredClone(snap.learner),structuredClone(snap.session)),q=generate(p.session.pending);await load(pg,p);await fill(pg,q);await pg.reload();await pg.locator('#progress').filter({hasText:'Opgave 2 van 10'}).waitFor();assert.equal((await saved(pg)).session.pending.generatorVersion,'2.0.0');}await ctx.close();
 }
 const readingError=await reading;
 if(readingError)throw readingError;
 assert.deepEqual(failures,[]);
 const [navigationError,arithmeticResult]=await Promise.all([navigation,arithmetic]);
 if(navigationError)throw navigationError;
 if(!arithmeticResult.ok)throw arithmeticResult.error;
 console.log(`PASS: ${count} vaardigheid/niveau/variant/schermcombinaties; oorspronkelijke bediening en G1-regressies; 1a: zes nieuwe IDs, module G, zichtbare keuzes, mobiel, geblokkeerde opslag en v2-herstel. G2: modellen boven 1, negatieve halve coördinaten via touch, alternatieve grafiekschaal, ontbrekende noemer, restbetekenis en drie oude sessies via UI/worker. G3: gedeeltelijke herhaling, verbeterlog, actieve export-ID’s en herstel van beschadigde opslag via echte workers. Geen consolefouten, 404 of externe verzoeken.`);
}
main().catch(e=>{console.error(e);process.exitCode=1;}).finally(async()=>{await reading;await browser?.close();await arithmetic;server?.kill();await navigation;});
}
