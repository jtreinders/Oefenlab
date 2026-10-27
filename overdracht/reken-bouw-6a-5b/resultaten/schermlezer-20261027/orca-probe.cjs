const {chromium,firefox}=require('/deps/playwright'),assert=require('node:assert/strict'),fs=require('node:fs');
const {execFileSync}=require('node:child_process');
const key=value=>execFileSync('xdotool',['key','--clearmodifiers',value]);
async function focusControl(p,selector){await p.locator(selector).focus();key('shift+Tab');await p.waitForTimeout(400);key('Tab');await p.waitForTimeout(600);}
async function clickControl(p,selector){
 const el=p.locator(selector);await el.scrollIntoViewIfNeeded();const box=await el.boundingBox();
 const origin=await p.evaluate(()=>({x:window.mozInnerScreenX??screenX+(outerWidth-innerWidth)/2,y:window.mozInnerScreenY??screenY+outerHeight-innerHeight-(outerWidth-innerWidth)/2}));
 execFileSync('xdotool',['mousemove','--sync',String(Math.round(origin.x+box.x+box.width/2)),String(Math.round(origin.y+box.y+box.height/2)),'click','1']);
}
async function heard(text,offset=0){
 const end=Date.now()+25000;
 while(Date.now()<end){const log=fs.readFileSync('/artifacts/orca-debug.log','utf8').slice(offset);if(log.split('\n').some(line=>line.includes('SPEECH OUTPUT:')&&line.includes(text)))return;await new Promise(r=>setTimeout(r,200));}
 throw Error('Geen echte spraakaankondiging binnen 25s: '+text);
}
async function desktopFocus(p){
 await p.bringToFront();
 const title=await p.title(),ids=execFileSync('xdotool',['search','--onlyvisible','--name','.'],{encoding:'utf8'}).trim().split(/\s+/);
 const id=ids.find(id=>execFileSync('xdotool',['getwindowname',id],{encoding:'utf8'}).includes(title));assert(id,'Zichtbaar X11-venster voor '+title);
 execFileSync('xdotool',['windowfocus','--sync',id]);await p.waitForTimeout(1500);
}
(async()=>{const useFirefox=process.env.OEFENLAB_ORCA_BROWSER==='firefox';const b=await (useFirefox?firefox.launch({headless:false,firefoxUserPrefs:{'accessibility.force_disabled':0}}):chromium.launch({headless:false,args:['--force-renderer-accessibility','--disable-gpu']}));const rows=[];try{
 const p=await b.newPage({viewport:{width:390,height:844},reducedMotion:'reduce'});p.setDefaultNavigationTimeout(90000);await heard('Screen reader on.');
 const modalOnly=process.env.OEFENLAB_ORCA_MODAL_ONLY==='1';
 for(const [path,id]of (modalOnly?[]:[['rekenen/start/index.html','start'],['wiskunde/rekenlab/index.html','rekenen'],['wiskunde/rekenhuis/index.html','huis'],['wiskunde/rekenhuis/index.html#winkel','winkel'],['wiskunde/rekenhuis/album.html','album']])){
  await p.goto('http://127.0.0.1:8000/'+path);await p.locator('.spel-nav').waitFor();await desktopFocus(p);
  if(id==='rekenen')await p.waitForFunction(()=>!document.querySelector('#start').disabled);
  const current=p.locator('.spel-nav [aria-current=page]');assert.equal(await current.getAttribute('data-bestemming'),id);
  await current.focus();await heard((await current.innerText())+', huidige spelomgeving');
  await p.locator('.spel-nav a').first().focus();
  for(let i=0;i<5;i++){await p.waitForTimeout(1500);key('Tab');}
  const helpOffset=fs.readFileSync('/artifacts/orca-debug.log','utf8').length;
  await focusControl(p,'.spel-header button');key('Return');await heard('Hoe werkt het?',helpOffset);
  assert(await p.locator('.spel-help>h2').evaluate(e=>e===document.activeElement));await focusControl(p,'.spel-help>button');key('Return');
  rows.push({route:path,current:id,keyboard:true,helpFocus:true});console.log('ORCA UI',id,'OK');
 }
 await p.goto('http://127.0.0.1:8000/wiskunde/rekenlab/index.html');await p.waitForFunction(()=>!document.querySelector('#start').disabled);await desktopFocus(p);await p.locator('#skill').selectOption('a.mul');await clickControl(p,'#start');await p.locator('#answer').waitFor();await clickControl(p,'#answer');assert.equal(await p.evaluate(()=>document.activeElement.id),'answer');await p.locator('#answer').fill('123');assert.equal(await p.locator('#answer').inputValue(),'123');await p.waitForTimeout(1500);
 const dialogOffset=fs.readFileSync('/artifacts/orca-debug.log','utf8').length;
 await clickControl(p,'.spel-nav [data-bestemming=huis]');await p.locator('dialog[open]').waitFor();await p.waitForTimeout(2500);assert.equal(await p.evaluate(()=>document.activeElement.textContent),'Blijven en verder rekenen');
 key('Tab');await p.waitForTimeout(1000);key('shift+Tab');await p.waitForTimeout(2500);assert.equal(await p.evaluate(()=>document.activeElement.textContent),'Blijven en verder rekenen');
 await heard('Blijven en verder rekenen',dialogOffset);key('Return');await p.locator('dialog[open]').waitFor({state:'hidden'});assert.equal(await p.locator('#answer').inputValue(),'123');
 fs.writeFileSync('/artifacts/orca-ui-resultaat.json',JSON.stringify(rows,null,2));console.log('ORCA UI vertrekdialoog en veilige standaard OK');
 await p.waitForTimeout(2000);const speech=fs.readFileSync('/artifacts/orca-debug.log','utf8').split('\n').filter(line=>line.includes('SPEECH OUTPUT:')).join('\n');
 for(const label of (modalOnly?['Blijven en verder rekenen']:['Start','Rekenen','Huis','Winkel','Album','Hoe werkt het','Blijven en verder rekenen']))assert(speech.includes(label),'Werkelijke schermlezeruitvoer ontbreekt: '+label);
 if(!modalOnly){for(const label of ['Start','Rekenen','Huis','Winkel','Album'])assert(speech.includes(label+', huidige spelomgeving'),'Schermlezer kondigt huidige omgeving aan: '+label);assert(/link/i.test(speech),'Schermlezer kondigt linkrol aan');}
 fs.writeFileSync('/artifacts/orca-spraakuitvoer.txt',speech+'\n');console.log(modalOnly?'ORCA spraakuitvoer: veilige vertrekkeuze en invoerbehoud OK':'ORCA spraakuitvoer: vijf links, huidige pagina, uitleg en veilige vertrekkeuze OK');
 }finally{await b.close();}})().catch(e=>{console.error(e);process.exitCode=1});
