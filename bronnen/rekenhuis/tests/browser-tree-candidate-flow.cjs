// Hergebruik dezelfde bedieningsproef voor de kandidaatstand, los van de volledige regressie.
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path'),fs=require('node:fs');
const root=path.resolve(__dirname,'../../..'),base=process.env.REKENHUIS_BASE||'http://127.0.0.1:8000',failures=[];
(async()=>{const browser=await chromium.launch({executablePath:process.env.REKENHUIS_BROWSER||'/usr/bin/chromium'});
try{
 const state=async pg=>{await pg.waitForFunction(()=>document.querySelector('main').getAttribute('aria-busy')!=='true');return pg.evaluate(()=>JSON.parse(localStorage.getItem('rekenhuis_v1')));};
 async function feedback(pg,pattern){await pg.locator('#feedback').filter({hasText:pattern}).waitFor();}
 async function page(width,{touch=false,blocked=false,own=true,fixture=null,reduced=false,trial=false,treeTrial=false,treeCandidate=true}={}){
  const context=await browser.newContext({viewport:{width,height:1000},hasTouch:touch,acceptDownloads:true,reducedMotion:reduced?'reduce':'no-preference'});
  if(blocked)await context.addInitScript(()=>{Object.defineProperty(window,'localStorage',{get(){throw Error('blocked');}});});
  if(fixture)await context.addInitScript(value=>{if(!localStorage.getItem('rekenhuis_v1'))localStorage.setItem('rekenhuis_v1',JSON.stringify(value));},fixture);
  const pg=await context.newPage();pg.on('pageerror',e=>failures.push(e.message));pg.on('response',r=>{if(r.status()>=400)failures.push(r.status()+' '+r.url());});pg.on('requestfailed',r=>failures.push('laden mislukt '+r.url()+' '+r.failure()?.errorText));pg.on('request',r=>{if(!r.url().startsWith(base)&&!r.url().startsWith('data:')&&!r.url().startsWith('blob:'))failures.push('extern '+r.url());});
  await pg.goto(base+'/wiskunde/rekenhuis/'+(treeCandidate?'?boomkandidaat=1':treeTrial?'?boomproef=1':trial?'?ontwerpproef=1':''));await pg.locator('#room-mode').waitFor();await pg.waitForFunction(()=>document.querySelectorAll('#world .tile').length>0||document.querySelectorAll('[data-house-room]').length>0);await pg.waitForLoadState('networkidle');
  if(own){await pg.locator('#room-mode').selectOption('own');await pg.waitForFunction(()=>document.querySelector('main').getAttribute('aria-busy')!=='true');}return {context,pg};
 }
 async function panel(pg,type){if(type==='inventory'&&pg.url().endsWith('#winkel')){await pg.locator('#shop-place').click();return;}const button=pg.locator('#open-'+type);if(await button.getAttribute('aria-expanded')!=='true')await button.click();}
 async function coordinates(pg,x,y){if(!await pg.locator('.coordinate-details').getAttribute('open')){if(!await pg.locator('#tile-x').isVisible())await pg.locator('.coordinate-details summary').click();}await pg.locator('#tile-x').fill(String(x));await pg.locator('#tile-y').fill(String(y));await pg.getByRole('button',{name:'Plaats op tegel',exact:true}).click();}
 async function buy(pg,name){await panel(pg,'shop');await pg.getByRole('button',{name:'Koop '+name,exact:true}).click();}
 async function choose(pg,name){await panel(pg,'inventory');await pg.getByRole('button',{name,exact:true}).click();}
 async function lab(pg){if(!await pg.locator('#simulate').isVisible())await pg.locator('#test-lab summary').click();}
 async function screenPoint(pg,x,y,z=0){return pg.evaluate(({x,y,z})=>{const svg=document.querySelector('#world'),p=svg.createSVGPoint();p.x=300+(x-y)*40;p.y=100+(x+y)*20-z;const q=p.matrixTransform(document.querySelector('#scene').getScreenCTM());return {x:q.x,y:q.y};},{x,y,z});}
 async function drag(pg,from,to,touch){await pg.locator('#world').scrollIntoViewIfNeeded();const a=await screenPoint(pg,...from),b=await screenPoint(pg,...to);if(touch){const cdp=await pg.context().newCDPSession(pg);await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:a.x,y:a.y,id:1}]});for(let i=1;i<=6;i++)await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:a.x+(b.x-a.x)*i/6,y:a.y+(b.y-a.y)*i/6,id:1}]});await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});}else{await pg.mouse.move(a.x,a.y);await pg.mouse.down();await pg.mouse.move(b.x,b.y,{steps:6});await pg.mouse.up();}}
 await require('./browser-tree-quality.cjs')({page,state,buy,coordinates,feedback,drag});
 await require('./browser-tree-review.cjs')({page,state});
 assert.deepEqual(failures,[]);console.log('Kandidaat: volledige 4C-bedieningsproef en extra kavel groen.');
}finally{await browser.close();}})().catch(e=>{console.error(e);process.exitCode=1;});
