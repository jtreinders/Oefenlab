const {chromium}=require('playwright');
const {spawn}=require('node:child_process');
const path=require('node:path');
(async()=>{const server=spawn('python3',['-m','http.server','8179','--bind','127.0.0.1','--directory',path.resolve(__dirname,'../../../site')],{stdio:'ignore'});let browser;try{
for(let i=0;i<100;i++){try{if((await fetch('http://127.0.0.1:8179/')).ok)break;}catch{}await new Promise(r=>setTimeout(r,100));}
browser=await chromium.launch({executablePath:'/usr/bin/chromium'});const context=await browser.newContext({viewport:{width:390,height:844}});await context.addInitScript(()=>Object.defineProperty(window,'localStorage',{get(){throw Error('blocked');}}));const pg=await context.newPage();let requests=0;const errors=[],pending=new Set();pg.on('request',r=>pending.add(r));pg.on('requestfinished',r=>pending.delete(r));pg.on('requestfailed',r=>pending.delete(r));pg.on('request',()=>requests++);pg.on('pageerror',e=>errors.push(e.message));await pg.goto('http://127.0.0.1:8179/wiskunde/rekenhuis/?tuinproef=1');
try{await pg.waitForLoadState('networkidle');console.log('networkidle: PASS');}catch(e){console.log('networkidle: FAIL '+e.message);process.exitCode=1;}
console.log(JSON.stringify({requests,pending:[...pending].map(r=>r.url()),errors,images:await pg.locator('#world image[href$=".webp"]').count(),storage:await pg.locator('#storage-status').textContent()}));
}finally{await browser?.close();server.kill();}})().catch(e=>{console.error(e);process.exitCode=1;});
