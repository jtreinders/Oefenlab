// Gerichte afrondingscontrole; geen productie- of historische browsermatrix.
const {chromium}=require('playwright');
const {spawn}=require('node:child_process');
const fs=require('node:fs');const path=require('node:path');const assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
const root=path.resolve(__dirname,'../../..'),output=path.join(__dirname,'beelden');fs.mkdirSync(output,{recursive:true});
(async()=>{
 const server=spawn('python3',['-u','-m','http.server','8257','--bind','127.0.0.1','--directory',root]);let browser;
 try{
  await new Promise((ok,fail)=>{server.stdout.once('data',ok);server.once('error',fail);});
  const {generate,publicQuestion,variantsByTier}=await import(pathToFileURL(path.join(root,'bronnen/rekenlab/bouwronde4h/index.mjs')));
  const {solve}=await import(pathToFileURL(path.join(root,'bronnen/rekenlab/bouwronde4h/tests/orakel.mjs')));
  const {generate:instrument}=await import(pathToFileURL(path.join(root,'bronnen/rekenlab/bouwronde4i/instrumenten.mjs')));
  browser=await chromium.launch({executablePath:'/usr/bin/chromium',args:['--no-sandbox']});const errors=[];let cases=0;const evidence=[];
  for(const width of [390,1280]){
   const context=await browser.newContext({viewport:{width,height:900}}),page=await context.newPage();
   page.on('pageerror',e=>errors.push(e.message));page.on('request',r=>{if(new URL(r.url()).origin!=='http://127.0.0.1:8257')errors.push('Extern: '+r.url());});page.on('response',r=>{if(r.status()>=400)errors.push('HTTP '+r.status()+': '+r.url());});
   const goto=part=>page.goto('http://127.0.0.1:8257/bronnen/rekenlab/'+part);
   const fit=async()=>assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'Horizontale overloop');
   const shot=async name=>{await page.evaluate(()=>document.fonts.ready);await fit();await page.screenshot({path:path.join(output,`${name}-${width}.png`),fullPage:true});};
   for(let tier=1;tier<=5;tier++)for(const variant of variantsByTier[tier-1]){
    await goto(`bouwronde4h/?task=${tier}:${variant}`);const q=generate({tier,variant,seed:17}),answer=solve(publicQuestion(q));
    await page.locator('#answer button[type=submit]').click();assert.match(await page.locator('#feedback').innerText(),/Controleer/);
    for(const f of q.fields){const input=page.locator(`[name="${f.id}"]`);if(f.kind==='number')await input.fill(answer[f.id]);else await input.selectOption(answer[f.id]);}
    await page.locator('#answer button[type=submit]').focus();await page.keyboard.press('Enter');assert.match(await page.locator('#feedback').innerText(),/Alle onderdelen zijn juist/);await fit();
    if(tier===1){const ax=await page.locator('#visual').ariaSnapshot();assert.match(ax,/Meetschaal/);assert.doesNotMatch(ax,/31|32|33|streepje 1/);evidence.push({width,variant,accessibleScale:ax,decision:'NO-GO: alleen globale SVG-naam, geen afleesroute'});}
    cases++;
   }
   for(const variant of ['vergelijk','beste']){
    await goto(`bouwronde4i/?task=${variant}`);const q=instrument({seed:17,variant});for(const [id,value]of Object.entries(q.expected)){const input=page.locator(`[name="${id}"]`);if(id.endsWith('Margin'))await input.fill(value);else await input.selectOption(value);}
    await page.locator('#answer button[type=submit]').focus();await page.keyboard.press('Enter');assert.match(await page.locator('#feedback').innerText(),/Alle criteria juist/);await fit();cases++;
   }
   await goto('bouwronde4i/?task=plan');await page.locator('[name=methode]').fill('Ik meet de gelijke plaatjes samen en deel door het aantal.');
   await page.locator('#task').selectOption('porties');await page.locator('#task').selectOption('plan');assert.match(await page.locator('[name=methode]').inputValue(),/gelijke plaatjes/);
   for(const [key,value]of Object.entries({bereik:'De hele verwachte stapel past in het bereik.',resolutie:'De halve stap draagt bij aan de grens.',uitvoerbaarheid:'Ik leg de plaatjes tegen elkaar.',aannamen:'De plaatjes zijn gelijk en vervormen niet.',foutgrenzen:'Ik deel de totale grens door het aantal.',conclusie:'De grens per plaatje moet binnen het doel vallen.'}))await page.locator(`[name=${key}]`).fill(value);
   await page.locator('#answer button[type=submit]').click();await page.locator('#calculation').click();await page.locator('#calculation-value').fill('1/80');await page.locator('#check-calculation').click();assert.match(await page.locator('#calculation-feedback').innerText(),/juist/);
   await page.locator('[name=methode]').fill('Verbeterd: ik onderbouw ook het hele bereik.');await page.locator('#answer button[type=submit]').click();assert.match(await page.locator('#attempt option').nth(1).innerText(),/geholpen/);
   for(const c of ['methode','bereik','resolutie','uitvoerbaarheid','aannamen','foutgrenzen','conclusie'])await page.locator(`#rating-${c}`).selectOption('bespreken');await page.locator('#comment').fill('Eerste versie: geef numerieke grenzen voor het bereik.');await page.locator('#teacher button').click();
   assert.match(await page.locator('#attempt-response').innerText(),/Ik meet de gelijke plaatjes/);assert.match(await page.locator('#attempt-response').innerText(),/bereik: bespreken/);
   await shot('docent-meetplan');const dp=page.waitForEvent('download');await page.locator('#download').click();const plan=JSON.parse(fs.readFileSync(await (await dp).path(),'utf8'));assert.equal(plan.attempts[0].helped,false);assert.equal(plan.attempts[1].helped,true);assert.ok(plan.events.some(e=>e.kind==='calculation'&&e.afterAttempt===1));assert.ok(plan.events.some(e=>e.kind==='feedback'));assert.equal(plan.reviews[0].attemptId,plan.attempts[0].id);cases++;
   await goto('open-antwoorden/');await page.locator('#value').fill('200');await page.locator('#unit').selectOption('cm');await page.locator('#reference').selectOption('persoon');await page.locator('#ref-value').fill('1,8');await page.locator('#ref-unit').selectOption('m');await page.locator('#count').fill('1,1');await page.locator('#explanation').fill('De deur is iets hoger dan een persoon. Daarom ongeveer twee meter.');await page.locator('#answer button[type=submit]').focus();await page.keyboard.press('Enter');assert.match(await page.locator('#feedback').innerText(),/Binnen een taakband/);
   await page.locator('#hint').click();await page.locator('#value').fill('210');await page.locator('#answer button[type=submit]').click();assert.match(await page.locator('#attempt option').nth(1).innerText(),/geholpen/);
   for(const c of ['eenheid','referentie','aannamen','samenhang','conclusie'])await page.locator(`#rating-${c}`).selectOption('voldoende');await page.locator('#comment').fill('Feedback hoort bij versie 1.');await page.locator('#teacher button').click();
   const downloaded=page.waitForEvent('download');await page.locator('#download').click();const file=await (await downloaded).path(),archive=JSON.parse(fs.readFileSync(file,'utf8'));assert.equal(archive.attempts.length,2);assert.ok(archive.events.some(e=>e.kind==='hint'));assert.ok(archive.events.some(e=>e.kind==='feedback'));
   await page.reload();await page.locator('#upload').setInputFiles(file);await page.locator('#import-feedback').filter({hasText:'Lokaal dossier geopend'}).waitFor();assert.match(await page.locator('#response').innerText(),/Ongeverifieerde geïmporteerde notitie/);assert.match(await page.locator('#response').innerText(),/Feedback hoort bij versie 1/);assert.match(await page.locator('#response').innerText(),/Schatting: 200 cm/);await shot('geopend-dossier');
   await page.locator('#upload').setInputFiles([]);await page.locator('#upload').setInputFiles(file);await page.locator('#import-feedback').filter({hasText:'al lokale antwoorden'}).waitFor();
   const broken={...archive,taskVersion:'verkeerd'};await page.reload();await page.locator('#upload').setInputFiles({name:'verkeerd.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(broken))});await page.locator('#import-feedback').filter({hasText:'Dossier niet geladen'}).waitFor();
   await page.locator('#task').selectOption('meetplan');for(const c of ['methode','bereik','resolutie','uitvoerbaarheid','aannamen','foutgrenzen','conclusie'])await page.locator(`[name=${c}]`).fill('Mijn eigen '+c);await page.locator('#answer button[type=submit]').click();assert.match(await page.locator('#feedback').innerText(),/Docentbeoordeling vereist/);const planDownload=page.waitForEvent('download');await page.locator('#download').click();const planFile=await(await planDownload).path();await page.reload();await page.locator('#upload').setInputFiles(planFile);await page.locator('#import-feedback').filter({hasText:'Lokaal dossier geopend'}).waitFor();assert.match(await page.locator('#response').innerText(),/Mijn eigen methode/);await fit();cases+=2;
   await context.close();
  }
  assert.deepEqual(errors,[]);const result={engine:'Chromium',widths:[390,1280],cases,errors,scaleAccessibility:evidence,limits:'Geen echte schermlezer. WebKit start niet wegens ontbrekende hostbibliotheken. Geen historische browsermatrix.'};fs.writeFileSync(path.join(__dirname,'browserresultaat.json'),JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify(result,null,2));
 }finally{if(browser)await browser.close();server.kill();}
})().catch(e=>{console.error(e);process.exitCode=1;});
