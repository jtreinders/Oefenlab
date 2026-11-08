// Eén gerichte Chromium-proef voor de drie inactieve prototypes. Geen productie-
// browsermatrix. Argumenten zijn checkouts A, B en C; na samenvoeging dezelfde root.
const {chromium}=require('playwright');const {spawn}=require('node:child_process');const fs=require('node:fs');const path=require('node:path');const assert=require('node:assert/strict');const {pathToFileURL}=require('node:url');
const roots=process.argv.slice(2).map(x=>path.resolve(x));if(roots.length!==3)throw Error('Geef checkouts A B C');
(async()=>{
 const common=path.dirname(roots[0]);assert.ok(roots.every(r=>path.dirname(r)===common),'Checkouts onder dezelfde bovenmap');
 const server=spawn('python3',['-u','-m','http.server','8249','--bind','127.0.0.1','--directory',common]);let browser;const failures=[];const screenshots=[];
 try{
  await new Promise((resolve,reject)=>{server.stdout.once('data',resolve);server.once('error',reject);server.once('exit',code=>reject(Error('Server '+code)));});
  const origin='http://127.0.0.1:8249',url=(i,part)=>origin+'/'+path.basename(roots[i])+'/bronnen/rekenlab/'+part;
  const {generate,publicQuestion,variantsByTier}=await import(pathToFileURL(path.join(roots[0],'bronnen/rekenlab/bouwronde4h/index.mjs')));const {solve}=await import(pathToFileURL(path.join(roots[0],'bronnen/rekenlab/bouwronde4h/tests/orakel.mjs')));
  const {generate:instruments}=await import(pathToFileURL(path.join(roots[1],'bronnen/rekenlab/bouwronde4i/instrumenten.mjs')));
  browser=await chromium.launch({executablePath:'/usr/bin/chromium',args:['--no-sandbox']});let cases=0;
  for(const width of [390,1280]){
   const context=await browser.newContext({viewport:{width,height:900}}),page=await context.newPage();page.on('pageerror',e=>failures.push(e.message));page.on('request',r=>{if(new URL(r.url()).origin!==origin)failures.push('Extern '+r.url());});page.on('response',r=>{if(r.status()>=400)failures.push('HTTP '+r.status()+' '+r.url());});
   const fit=async()=>assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'Geen horizontale overloop');
   const shot=async(i,name,folder)=>{await page.evaluate(()=>document.fonts.ready);await fit();const output=path.join(roots[i],'bronnen/rekenlab',folder,'beelden',`${name}-${width}.png`);await page.screenshot({path:output,fullPage:true});screenshots.push(output);};
   for(let tier=1;!process.env.FOCUS_REVIEW&&tier<=5;tier++)for(const variant of variantsByTier[tier-1]){
    await page.goto(url(0,`bouwronde4h/?task=${tier}:${variant}`));await page.locator('#fields input').first().waitFor();const q=generate({tier,variant,seed:17}),answer=solve(publicQuestion(q));
    if(tier===1){assert.equal(await page.locator('svg line').count(),q.data.scale.count+1);assert.ok(await page.locator('svg path').count());}
    for(const f of q.fields){const input=page.locator(`[name="${f.id}"]`);if(f.kind==='number')await input.fill(answer[f.id]);else await input.selectOption(answer[f.id]);}
    await page.locator('#answer button[type=submit]').focus();await page.keyboard.press('Enter');await page.locator('#feedback').filter({hasText:'Alle onderdelen zijn juist'}).waitFor();await fit();
    const names={wijzer:'schaal-aflezen',afronden:'afronden',interval:'meetinterval',budget:'foutbudget'};if(names[variant])await shot(0,names[variant],'bouwronde4h');
    if(variant==='verschoven'&&width===390)await shot(0,'verticale-schaal','bouwronde4h');
    await page.locator('#hint').click();await page.locator('#answer button[type=submit]').click();assert.match(await page.locator('#first').innerText(),/zelfstandig/);cases++;
   }
   for(const variant of process.env.FOCUS_REVIEW?[]:['vergelijk','beste']){
    await page.goto(url(1,`bouwronde4i/?task=${variant}`));const q=instruments({seed:17,variant});for(const [id,value]of Object.entries(q.expected)){const input=page.locator(`[name="${id}"]`);if(id.endsWith('Margin'))await input.fill(value);else await input.selectOption(value);}
    await page.locator('#answer button[type=submit]').focus();await page.keyboard.press('Enter');await page.locator('#feedback').filter({hasText:'Alle criteria juist'}).waitFor();await fit();if(variant==='beste')await shot(1,'instrumentvergelijking','bouwronde4i');cases++;
   }
   await page.goto(url(1,'bouwronde4i/?task=plan'));await page.locator('#calculation').click();assert.equal(await page.locator('#calculation-panel').isHidden(),true);
   for(const c of ['methode','bereik','resolutie','uitvoerbaarheid','aannamen','foutgrenzen','conclusie'])await page.locator(`[name="${c}"]`).fill({methode:'Ik meet de gelijke plaatjes samen en deel de maat door het aantal.',bereik:'De hele stapel past binnen het bereik van A.',resolutie:'De stap is 0,1 mm. Dat is een ander gegeven dan de totale foutgrens.',uitvoerbaarheid:'Ik leg de plaatjes zonder tussenruimte tegen elkaar.',aannamen:'De plaatjes zijn gelijk en vervormen niet.',foutgrenzen:'De totale foutgrens van de stapel deel ik door het aantal.',conclusie:'Zo kan ik een kleinere foutgrens per plaatje onderbouwen.'}[c]);
   await page.locator('#answer button[type=submit]').click();await page.locator('#calculation').click();await page.locator('#calculation-value').fill('1/80');await page.locator('#check-calculation').click();assert.match(await page.locator('#calculation-feedback').innerText(),/juist/);assert.match(await page.locator('#first').innerText(),/zelfstandig/);
   for(const c of ['methode','bereik','resolutie','uitvoerbaarheid','aannamen','foutgrenzen','conclusie'])await page.locator('#rating-'+c).selectOption('bespreken');await page.locator('#comment').fill('Werk het bereik voor de hele verwachte band numeriek uit.');await page.locator('#teacher button').click();await shot(1,'zelfstandig-meetplan','bouwronde4i');cases++;
   await page.goto(url(2,'open-antwoorden/'));await page.locator('#value').fill('200');await page.locator('#unit').selectOption('cm');await page.locator('#reference').selectOption('persoon');await page.locator('#ref-value').fill('1,8');await page.locator('#ref-unit').selectOption('m');await page.locator('#count').fill('1,1');await page.locator('#explanation').fill('De deur is iets hoger dan een persoon van ongeveer 1,8 meter. Daarom schat ik ongeveer 2 meter. Een andere deur kan afwijken.');await page.locator('#answer button[type=submit]').focus();await page.keyboard.press('Enter');await page.locator('#feedback').filter({hasText:'Binnen een taakband'}).waitFor();
   for(const c of ['eenheid','referentie','aannamen','samenhang','conclusie'])await page.locator('#rating-'+c).selectOption('voldoende');await page.locator('#comment').fill('De referentie en conclusie hangen samen.');await page.locator('#teacher button').click();await shot(2,'open-schatting','open-antwoorden');const downloadPromise=page.waitForEvent('download');await page.locator('#download').click();const download=await downloadPromise,file=await download.path();const archive=JSON.parse(fs.readFileSync(file,'utf8'));assert.equal(archive.attempts[0].helped,false);assert.equal(archive.reviews.length,1);
   await page.reload();assert.match(await page.locator('#response').innerText(),/De referentie en conclusie hangen samen/);await page.evaluate(()=>localStorage.removeItem('rekenlab_open_antwoorden_v1'));await page.reload();await page.locator('#upload').setInputFiles(file);await page.locator('#import-feedback').filter({hasText:'Lokaal dossier geopend'}).waitFor();assert.match(await page.locator('#response').innerText(),/De referentie en conclusie hangen samen/);assert.match(await page.locator('#response').innerText(),/Vrije onderbouwing/);await fit();cases++;
   // Conceptinvoer blijft bij taakwisselen behouden.
   await page.locator('#task').selectOption('meetplan');await page.locator('[name="methode"]').fill('Mijn eigen meetmethode');await page.locator('#task').selectOption('schatting-deur');await page.locator('#task').selectOption('meetplan');assert.equal(await page.locator('[name="methode"]').inputValue(),'Mijn eigen meetmethode');
   await context.close();
  }
  assert.deepEqual(failures,[]);const result={engine:'Chromium',widths:[390,1280],cases,screenshots:screenshots.map(x=>path.relative(common,x)),errors:failures,limits:'Geen WebKit, fysieke apparaten of schermlezer; geen productiematrix'};fs.writeFileSync(path.join(roots[0],'bronnen/rekenlab/bouwronde4h/'+(process.env.FOCUS_REVIEW?'browserresultaat-review.json':'browserresultaat.json')),JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify(result,null,2));
 }finally{if(browser)await browser.close();server.kill();}
})().catch(e=>{console.error(e);process.exitCode=1;});
