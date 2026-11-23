// Productieacceptatie van alle 40 cellen, beide vormen, beide engines en maten.
const {chromium,webkit}=require('playwright');
const assert=require('node:assert/strict');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const root=path.resolve(__dirname,'../../..');
module.exports=async function run({base='http://127.0.0.1:8098',engines=['chromium','webkit'],part='all'}={}){
 const load=relative=>import(pathToFileURL(path.join(root,relative)));
 const {Practice}=await load('site/wiskunde/rekenlab/session.mjs');
 const {generate}=await load('site/wiskunde/rekenlab/generators.mjs');
 const {check}=await load('site/wiskunde/rekenlab/check.mjs');
 const {skills}=await load('site/wiskunde/rekenlab/skills.mjs');
 const {arithmeticIds}=await load('bronnen/rekenlab/integratie4l/runtime.mjs');
 const {answer}=await load('bronnen/rekenlab/integratie4l/antwoord.mjs');
 const selections={
  all:arithmeticIds,
  basis:arithmeticIds.slice(0,4),
  'basis-eerste':arithmeticIds.slice(0,2),
  'basis-tweede':arithmeticIds.slice(2,4),
  vervolg:arithmeticIds.slice(4),
 };
 assert.ok(Object.hasOwn(selections,part));
 const selectedIds=selections[part];
 let count=0;const errors=[];
 async function runEngine(engine){const browser=await {chromium,webkit}[engine].launch(engine==='chromium'&&process.env.REKENLAB_BROWSER?{executablePath:process.env.REKENLAB_BROWSER}:{});try{
  async function runLane(width,ids){
   const ctx=await browser.newContext({viewport:{width,height:900},hasTouch:width===390}),pg=await ctx.newPage();
   pg.on('pageerror',e=>errors.push(e.message));pg.on('response',r=>{if(r.status()>=400&&!r.url().endsWith('favicon.ico'))errors.push(r.status()+' '+r.url());});pg.on('request',r=>{if(!r.url().startsWith(base)&&!r.url().startsWith('data:'))errors.push('extern '+r.url());});
   await pg.goto(base+'/wiskunde/rekenlab/');await pg.waitForFunction(()=>!document.getElementById('start').disabled);
   for(const id of ids)for(let tier=1;tier<=5;tier++)for(const variant of skills[id].variants){
    const p=new Practice();p.start({skillIds:[id],sessionId:`4l-${engine}-${width}-${id}-${tier}-${variant}`,now:1000});
    p.learner.skills[id].tier=tier;Object.assign(p.session.pending,{tier,variant,seed:0});p.internal=null;
    const q=generate(p.session.pending),raw=answer(q),values=raw.split(';');
    await pg.evaluate(s=>localStorage.setItem('rekenlab_v1',JSON.stringify(s)),p.snapshot());await pg.reload();await pg.locator('.ratio-value').first().waitFor();
    const fields=pg.locator('.ratio-value');assert.equal(await fields.count(),values.length);
    for(let i=0;i<values.length;i++){await fields.nth(i).fill(values[i]);if(i<values.length-1){await fields.nth(i).press('Enter');assert.equal(await fields.nth(i+1).evaluate(el=>document.activeElement===el),true);}}
    // Elk veld heeft een eigen concept; ook wisselende lengtes worden hersteld.
    await pg.reload();await fields.first().waitFor();for(let i=0;i<values.length;i++)assert.equal(await fields.nth(i).inputValue(),values[i]);
    const bad=[...values];
    if(id==='rk.g.026'){
     const i=variant==='naar-breuk'?0:2,[n,d]=values[i].split('/').map(BigInt);bad[i]=`${2n*n}/${2n*d}`;
    }else bad[0]='';
    // De echte browserworker gebruikt exact dezelfde corrector, ook na restore.
    const checks=await pg.evaluate(async ({snapshot,question,bad,good})=>{
     const worker=new Worker('./browser/worker.js',{type:'module'});let next=0;
     const rpc=(method,...args)=>new Promise((resolve,reject)=>{const id=++next;const listener=({data})=>{if(data.id!==id)return;worker.removeEventListener('message',listener);data.error?reject(Error(data.error)):resolve(data.value);};worker.addEventListener('message',listener);worker.postMessage({id,method,args});});
     try{await rpc('restore',snapshot);const wrong=await rpc('submit',question.questionId,bad,1001);await rpc('restore',snapshot);const right=await rpc('submit',question.questionId,good,1001);return {wrong,right};}finally{worker.terminate();}
    },{snapshot:p.snapshot(),question:q,bad:bad.join(';'),good:raw});
    for(const [key,input] of [['wrong',bad.join(';')],['right',raw]]){const central=check(q,input);for(const field of Object.keys(central))assert.deepEqual(checks[key][field],central[field],`${id} worker ${field}`);}
    for(let i=0;i<values.length;i++)await fields.nth(i).fill(bad[i]);
    await fields.last().press('Enter');await pg.locator('#next').waitFor({state:'visible'});
    const saved=()=>pg.evaluate(()=>JSON.parse(localStorage.getItem('rekenlab_v1')));
    const first=(await saved()).session.results[0];assert.equal(first.correct,false);assert.equal(first.helped,false);assert.ok((await pg.locator('#feedback').innerText()).includes(q.data.fields[id==='rk.g.026'&&variant==='naar-gemengd'?2:0].label));
    const hints=[];for(let i=0;i<3;i++){const old=await pg.locator('#feedback').innerText();await pg.locator('#hint').click();await pg.waitForFunction(old=>document.getElementById('feedback').textContent!==old,old);hints.push(await pg.locator('#feedback').innerText());}assert.equal(new Set(hints).size,3);
    for(let i=0;i<values.length;i++)await fields.nth(i).fill(values[i]);await fields.last().press('Enter');await pg.locator('#feedback').filter({hasText:'✓ Goed'}).waitFor();
    assert.deepEqual((await saved()).session.results[0],first);assert.equal((await saved()).session.improvements.at(-1).helped,true);
    assert.ok(await pg.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),`${id}/${tier}/${variant}/${width}`);
    await pg.locator('#next').click();await pg.locator('#progress').filter({hasText:'Opgave 2 van 10'}).waitFor();await pg.reload();await pg.locator('#progress').filter({hasText:'Opgave 2 van 10'}).waitFor();assert.deepEqual((await saved()).session.results[0],first);
    count++;
   }
   await ctx.close();
  }
  // Vier onafhankelijke pagina's per engine; dezelfde 320 assertionscenario's.
  // Dit houdt de campagne binnen de bestaande suitegrens zonder gevallen weg te laten.
  const lanes=await Promise.allSettled([390,1280].flatMap(width=>[0,1].map(parity=>runLane(width,selectedIds.filter((_,i)=>i%2===parity)))));
  const rejected=lanes.filter(r=>r.status==='rejected');if(rejected.length)throw new AggregateError(rejected.map(r=>r.reason),rejected.map(r=>r.reason.stack).join('\n'));
 }finally{await browser.close();}}
 const outcomes=await Promise.allSettled(engines.map(runEngine));
 for(const [i,result]of outcomes.entries())if(result.status==='rejected')errors.push(engines[i]+': '+result.reason.stack);
 assert.deepEqual(errors,[]);assert.equal(count,selectedIds.length*5*2*2*engines.length);console.log(`PASS 4L runtime ${part} [${selectedIds.join(',')}]: ${count} gevallen, ${engines.join('/')}, ${selectedIds.length} vaardigheden × 5 tiers × 2 vormen × 390/1280; centrale corrector/worker/herstel, notatie, toetsenbord, concepten, drie hints, verbeteren en voortgang.`);
};
if(require.main===module){
 const {spawn}=require('node:child_process');const server=spawn('python3',['-m','http.server','8098','--protocol','HTTP/1.1','--bind','127.0.0.1','--directory',path.join(root,'site')],{stdio:'ignore'});
 (async()=>{const start=Date.now();while(true){try{if((await fetch('http://127.0.0.1:8098/wiskunde/rekenlab/')).ok)break;}catch{}if(Date.now()-start>10000)throw Error('Server start niet');await new Promise(r=>setTimeout(r,100));}await module.exports({engines:process.env.REKENLAB_ENGINE?[process.env.REKENLAB_ENGINE]:undefined});})().catch(e=>{console.error(e);process.exitCode=1;}).finally(()=>server.kill());
}
