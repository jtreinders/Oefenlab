// Gerichte browserrooktest volgens besluit #906. Volledige oude suites blijven
// beschikbaar met REKENLAB_BROWSER_VOLLEDIG=1. Geen wijziging in testworkflow.
require('./browser-test-temp.cjs')();
const assert=require('node:assert/strict');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const {chromium,webkit}=require('playwright');
const startBrowserServer=require('./browser-server.cjs');

const root=path.resolve(__dirname,'../../..');
const poorten={bediening:8119,mobiel:8120,antwoordvormen:8121,meten:8122,ruimte:8123,data:8124,algebra:8125};
const integerSeed=()=>{
 const value=Number(process.env.REKENLAB_ROOKTEST_SEED??17);
 if(!Number.isSafeInteger(value)||value<0||value>0xffffffff)throw Error('Ongeldige rooktestseed');
 return value;
};
const wachtServer=async base=>{
 const started=Date.now();
 for(;;){
  try{if((await fetch(base+'/wiskunde/rekenlab/')).ok)return;}catch{}
  if(Date.now()-started>10000)throw Error('Browserrooktest: testserver start niet');
  await new Promise(resolve=>setTimeout(resolve,100)); // Alleen serverstart, geen vaste UI-wachttijd
 }
};

async function runSuite(suite){
 if(!Object.hasOwn(poorten,suite))throw Error('Onbekende browserrooktest');
 const port=poorten[suite],base='http://127.0.0.1:'+port,started=Date.now(),seed=integerSeed();
 let server,browser,webkitBrowser;
 const errors=[];
 let count=0;
 try{
  const {Practice}=await import(pathToFileURL(path.join(root,'site/wiskunde/rekenlab/session.mjs')).href);
  const {generate}=await import(pathToFileURL(path.join(root,'site/wiskunde/rekenlab/generators.mjs')).href);
  const {skills}=await import(pathToFileURL(path.join(root,'site/wiskunde/rekenlab/skills.mjs')).href);
  const {round4xIds}=await import(pathToFileURL(path.join(root,'site/wiskunde/rekenlab/opgaven4x/runtime.mjs')).href);
  assert.equal(round4xIds.length,15,'Verifieer nieuw cohort voordat rookdekking wordt aangenomen');
  server=startBrowserServer(port);
  await wachtServer(base);
  browser=await chromium.launch(process.env.REKENLAB_BROWSER?{executablePath:process.env.REKENLAB_BROWSER}:{});

  async function context(engine,width){
   const ctx=await engine.newContext({viewport:{width,height:900},hasTouch:width<1000});
   ctx.setDefaultTimeout(15000);
   const pg=await ctx.newPage();
   pg.on('pageerror',error=>errors.push('JavaScript '+error.message));
   pg.on('response',response=>{
    if(response.status()>=400&&!response.url().endsWith('/favicon.ico'))errors.push('HTTP '+response.status()+' '+response.url());
   });
   pg.on('request',request=>{
    if(!request.url().startsWith(base)&&!request.url().startsWith('data:')&&!request.url().startsWith('blob:'))
     errors.push('Extern verzoek '+request.url());
   });
   return {ctx,pg};
  }

  let serial=0;
  async function prepare(pg,id,tier,variant,questionSeed){
   const p=new Practice();
   p.start({skillIds:[id],sessionId:'rook-'+suite+'-'+(++serial),seed:questionSeed});
   Object.assign(p.session.pending,{tier,variant,seed:questionSeed});
   p.internal=null;
   const url=base+'/wiskunde/rekenlab/';
   if(pg.url()==='about:blank'){
    await pg.goto(url,{waitUntil:'domcontentloaded'});
    await pg.locator('#storage').filter({hasText:/bewaard/}).waitFor();
   }
   await pg.evaluate(snapshot=>localStorage.setItem('rekenlab_v1',JSON.stringify(snapshot)),p.snapshot());
   await pg.goto(url+'?rook='+serial,{waitUntil:'domcontentloaded'});
   await pg.locator('#prompt').waitFor({state:'visible'});
   return generate(p.session.pending);
  }

  async function answer(pg,q,withHint=false){
   const a=q.answer;
   if(withHint){
    await pg.locator('#hint').click();
    await pg.locator('#feedback').waitFor({state:'visible'});
   }
   if(a.kind==='round4s-fields'){
    const values=a.oplossingen[0];
    assert.ok(values&&q.data.fields?.length,'Structuurvelden ontbreken: '+q.skillId);
    for(const f of q.data.fields){
     const control=pg.locator('[data-field="'+f.id+'"] :is(input,select)');
     const value=String(values[f.id]);
     if(f.options)await control.selectOption(value);
     else await control.fill(value.replace('.',','));
    }
   }else if(a.kind==='remainder'){
    await pg.locator('#groups').fill(String(a.quotient));
    await pg.locator('#remainder').fill(String(a.remainder));
   }else if(q.data.options){
    await pg.locator('[data-choice="'+a.value+'"]').click();
   }else if(a.kind==='sequence'){
    await pg.locator('#answer').fill(a.values.join(';'));
   }else if(typeof a.value==='string'||typeof a.value==='number'){
    await pg.locator('#answer').fill(String(a.value).replace('.',','));
   }else throw Error('Onbekende rooktest-antwoordvorm '+q.skillId+': '+a.kind);
   await pg.locator('#check').press('Enter');
   await pg.locator('#feedback').filter({hasText:'✓ Goed'}).waitFor({state:'visible'});
   assert.equal(await pg.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1),true,'Horizontale overloop '+q.skillId);
   count++;
  }

  async function newSkillMatrix(ids,naam){
   for(const width of [390,1280]){
    const {ctx,pg}=await context(browser,width);
    try{
     for(let i=0;i<ids.length;i++){
      const id=ids[i],variants=skills[id].variants;
      const tier=1+(seed+i)%5;
      const vasteVorm=suite==='meten'?{
       'rk.m.009':'aflezen','rk.m.019':'uitslag','rk.m.024':'begroting','rk.m.027':'construeren',
       'rk.m.028':'driehoek','rk.m.029':'herkennen',
      }[id]:suite==='ruimte'?{
       'rk.m.034':'spiegelen','rk.m.035':'draaien','rk.m.037':'schuine-zijde','rk.m.038':'zijde',
       'rk.m.042':'loodrecht-construeren',
      }[id]:suite==='data'?{
       'rk.b.014':'tabel-grafiek','rk.b.015':'snijpunt','rk.b.019':'periode','rk.b.022':'meting',
       'rk.b.023':'aandeel','rk.b.025':'asafsnijding',
      }[id]:suite==='algebra'?{'rk.b.033':'figuur','rk.b.036':'opstellen','rk.b.040':'routegewicht'}[id]:null;
      const variant=vasteVorm??variants[(seed+i)%variants.length];
      const q=await prepare(pg,id,tier,variant,(seed+i*7919)>>>0);
      assert.equal(q.skillId,id);
      if(q.data.meetbeeld||q.data.verbandbeeld||q.data.modelbeeld)await pg.locator('#visual svg').waitFor({state:'visible'});
      if(q.data.verbandbeeld?.soort==='reeksgrafiek'){
       assert.equal(await pg.locator('#plot polyline').count(),q.data.verbandbeeld.reeksen.length);
       await pg.getByText('Grafiekpunten als tabel',{exact:true}).click();
       await pg.locator('#visual details table').first().waitFor({state:'visible'});
      }
      if(id==='rk.m.027'&&suite==='meten'){
       const beeld=pg.locator('svg.meetbeeld-interactief');
       const box=await beeld.boundingBox();
       const doel=q.answer.oplossingen[0].waarde;
       const rad=(q.data.meetbeeld.links?180-doel:doel)*Math.PI/180;
       await pg.mouse.click(box.x+(180+141*Math.cos(rad))*box.width/360,box.y+(161-141*Math.sin(rad))*box.height/183);
       assert.equal(await pg.locator('[data-field="waarde"] input').inputValue(),String(doel));
      }
      if(q.data.meetbeeld?.soort==='coordinaten'&&q.data.meetbeeld.plaatsen){
       const { x, y }=q.answer.oplossingen[0];
       const max=Math.max(5,...q.data.meetbeeld.punten.flatMap(({positie})=>positie.map(Math.abs)));
       const stap=157/Math.min(24,Math.max(max+9,2*max));
       const beeld=pg.locator('svg.meetbeeld-interactief');
       await beeld.scrollIntoViewIfNeeded();
       const box=await beeld.boundingBox();
       await beeld.click({position:{x:(180+x*stap)*box.width/360,y:(180-y*stap)*box.height/360}});
       assert.equal(await pg.locator('[data-field="x"] input').inputValue(),String(x));
       assert.equal(await pg.locator('[data-field="y"] input').inputValue(),String(y));
      }
      await answer(pg,q,i===0);
      if(i===0){
       await pg.locator('#next').click();
       await pg.locator('#prompt').waitFor({state:'visible'});
       await pg.reload({waitUntil:'domcontentloaded'});
       await pg.locator('#prompt').waitFor({state:'visible'});
      }
     }
     console.log('PASS '+naam+' rooktest '+width+'px: '+ids.length+' vaardigheden, één opgave per ID');
    }finally{await ctx.close();}
   }
  }

  async function commonInteraction(){
   for(const width of [390,1280]){
    const {ctx,pg}=await context(browser,width);
    try{
     await pg.goto(base+'/wiskunde/rekenlab/index.html?module=A&vaardigheid=a.mul&tab=uitleg');
     await pg.locator('#explain').waitFor({state:'visible'});
     await pg.getByRole('tab',{name:'Vrij proberen',exact:true}).or(pg.getByRole('button',{name:'Vrij proberen',exact:true})).click();
     await pg.waitForURL(url=>url.searchParams.get('tab')==='vrij');
     const params=new URL(pg.url()).searchParams;
     assert.equal(params.get('module'),'A');
     assert.equal(params.get('vaardigheid'),'a.mul');
     await pg.locator('#start').click();
     await pg.locator('#prompt').waitFor({state:'visible'});
     await pg.locator('#hint').click();
     await pg.locator('#feedback').waitFor({state:'visible'});
     await pg.reload({waitUntil:'domcontentloaded'});
     await pg.locator('[data-tab="free"][aria-selected="true"]').waitFor();
     await pg.getByRole('button',{name:'Probeer een losse opgave',exact:true}).waitFor({state:'visible'});
     await pg.locator('#prompt').waitFor({state:'hidden'});

     await pg.getByRole('tab',{name:'Oefenen',exact:true}).or(pg.getByRole('button',{name:'Oefenen',exact:true})).click();
     await pg.waitForURL(url=>url.searchParams.get('tab')==='oefenen');
     await pg.locator('#start').click();
     await pg.locator('#prompt').waitFor({state:'visible'});
     const prompt=await pg.locator('#prompt').textContent();
     await pg.reload({waitUntil:'domcontentloaded'});
     await pg.locator('#prompt').waitFor({state:'visible'});
     assert.equal(await pg.locator('#prompt').textContent(),prompt);
     assert.equal(await pg.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1),true);
     const id='a.mul',q=await prepare(pg,id,1,skills[id].variants[0],seed);
     await answer(pg,q);
     await pg.locator('#next').click();
     await pg.locator('#prompt').waitFor({state:'visible'});
    }finally{await ctx.close();}
   }
  }

  async function answerForms(){
   for(const width of [390,1280]){
    const {ctx,pg}=await context(browser,width);
    try{
     for(const id of ['a.mul','a.remainder','rk.g.052','rk.b.013']){
      const variants=skills[id].variants,q=await prepare(pg,id,1,variants[seed%variants.length],seed+serial);
      await answer(pg,q,id==='a.remainder');
     }
    }finally{await ctx.close();}
   }
  }

  if(suite==='algebra'){
   const {algebraIds}=await import(pathToFileURL(path.join(root,'site/wiskunde/rekenlab/opgaven5c/runtime.mjs')).href);
   await newSkillMatrix(algebraIds,'Algebra en modellen');
   assert.deepEqual(errors,[]);
   return;
  }
  if(suite==='data'){
   const {dataIds}=await import(pathToFileURL(path.join(root,'site/wiskunde/rekenlab/opgaven5b/runtime.mjs')).href);
   await newSkillMatrix(dataIds,'Grafieken en statistiek');
   assert.deepEqual(errors,[]);
   return;
  }
  if(suite==='ruimte'){
   const {ruimteIds}=await import(pathToFileURL(path.join(root,'site/wiskunde/rekenlab/opgaven5a/runtime.mjs')).href);
   await newSkillMatrix(ruimteIds,'Ruimtelijke meetkunde');
   assert.deepEqual(errors,[]);
   return;
  }
  if(suite==='meten'){
   const {meetkundeIds}=await import(pathToFileURL(path.join(root,'site/wiskunde/rekenlab/opgaven4z/runtime.mjs')).href);
   await newSkillMatrix(meetkundeIds,'Meten en meetkunde');
   assert.deepEqual(errors,[]);
   return;
  }
  if(suite==='bediening')await newSkillMatrix(round4xIds,'4X/4Y');
  if(suite==='mobiel')await commonInteraction();
  if(suite==='antwoordvormen')await answerForms();

  // Eén beperkte WebKit-rondgang per suite, geen herhaalde combinatiematrix.
  webkitBrowser=await webkit.launch();
  const {ctx,pg}=await context(webkitBrowser,390);
  try{
   const id=suite==='bediening'?'rk.g.047':suite==='mobiel'?'a.mul':'rk.g.052';
   const q=await prepare(pg,id,1,skills[id].variants[0],seed);
   await answer(pg,q,true);
   await pg.reload({waitUntil:'domcontentloaded'});
   await pg.locator('#prompt').waitFor({state:'visible'});
  }finally{await ctx.close();}
  assert.deepEqual(errors,[]);
  console.log('PASS browserrooktest '+suite+': '+count+' opgaven; '+((Date.now()-started)/1000).toFixed(1)+' s; Chromium 390/1280, één WebKit-rondgang.');
 }finally{
  await Promise.allSettled([browser?.close(),webkitBrowser?.close()]);
  if(server)server.kill('SIGTERM');
 }
}
module.exports={runSuite};
