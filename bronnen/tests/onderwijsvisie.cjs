/* Gebruik: node bronnen/tests/onderwijsvisie.cjs [basis-url]
 * Start vooraf: python3 -m http.server 8000 --directory site
 * Geen npm-afhankelijkheden op de website; Playwright is alleen testgereedschap.
 */
const {chromium} = require('playwright');
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const {execFileSync} = require('node:child_process');
const root = path.resolve(__dirname, '../..');
const rows = JSON.parse(fs.readFileSync(path.join(root, 'overdracht/onderwijsvisie/paginas.json')));
const base = process.argv[2] || 'http://127.0.0.1:8000/';
const motto = 'Uitleg wijst je de weg. Leren doe je zelf.';
const paragraphs = [
  'Of de uitleg nu komt van je docent, een video of AI: begrijpen is pas het begin.',
  'Leren lijkt op het maken van een geitenpaadje in je hersenen. De eerste keer is de weg nog moeilijk te vinden. Maar door zelf na te denken, te oefenen, fouten te maken en het opnieuw te proberen, wordt het pad steeds duidelijker.',
  'Hoe vaker je zelf de weg vindt, hoe beter je hem leert kennen.'
];
function htmlFiles(dir) { return fs.readdirSync(dir, {withFileTypes:true}).flatMap(x => x.isDirectory() ? htmlFiles(path.join(dir,x.name)) : x.name.endsWith('.html') ? [path.relative(path.join(root,'site'),path.join(dir,x.name))] : []); }
assert.deepEqual(rows.map(r=>r.path).sort(), htmlFiles(path.join(root,'site')).sort(), 'Elke HTML-pagina moet een auditbesluit hebben');
for(const row of rows) {
  const html = fs.readFileSync(path.join(root,'site',row.path),'utf8');
  assert.equal((html.match(/<oefenlab-visie>/g)||[]).length, row.placed ? 1 : 0, row.path);
  if(row.placed) {
    assert.match(html, /<\/h1><oefenlab-visie>/, row.path);
    assert.equal((html.match(/src="[^"]*onderwijsvisie.js"/g)||[]).length,1,row.path);
    assert(!html.includes(motto), 'Tekst blijft centraal: '+row.path);
  }
}
(async()=>{
  const browser = await chromium.launch({headless:true, ...(process.env.CHROMIUM_PATH ? {executablePath:process.env.CHROMIUM_PATH} : {})});
  const failures=[], existingErrors=[], results=[];
  const queue = rows.filter(r=>r.placed);
  async function worker() {
    const context=await browser.newContext({reducedMotion:'reduce'});
    const page=await context.newPage();
    let errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    for(;;) {
      const row=queue.shift(); if(!row)break;
      errors=[];
      try {
        for(const width of [1280,768,390,320]) {
          await page.setViewportSize({width,height:900});
          await page.goto(new URL(row.path,base).href,{waitUntil:'load'});
          await page.evaluate(()=>document.fonts.ready);
          // Doorloop de bestaande welkomstmodal van Boerenlab zoals een leerling.
          if(row.path.includes('boerenlab-') && await page.locator('#venster').isVisible()) {
            const verder=page.locator('#kVerder');
            await (await verder.count() ? verder : page.locator('#kNieuw')).click();
          }
          const component=page.locator('oefenlab-visie');
          await assert.equal(await component.count(),1);
          await component.waitFor({state:'visible'});
          const data=await component.evaluate(el=>{
            const shadow=el.shadowRoot;
            const h=el.previousElementSibling;
            const r=el.getBoundingClientRect(), t=h.getBoundingClientRect();
            const q=shadow.querySelector('.question').getBoundingClientRect();
            return {motto:shadow.querySelector('.motto').textContent,
              text:[...shadow.querySelectorAll('p')].map(x=>x.textContent),
              title:h.tagName,below:r.top>=t.bottom-1,
              width:r.width,right:r.right,left:r.left,touch:[q.width,q.height],
              open:shadow.querySelector('details').open};
          });
          assert.equal(data.motto,motto);assert.deepEqual(data.text,paragraphs);
          assert.equal(data.title,'H1');assert(data.below,'Onder juiste titel');
          assert(!data.open,'Standaard ingeklapt');
          assert(data.left>=-1 && data.right<=width+1,'Motto past in viewport: '+JSON.stringify(data));
          assert(data.touch.every(n=>n>=44),'Aanraakgebied 44×44');
          const summary=component.locator('summary');
          await summary.focus();await page.keyboard.press('Enter');
          assert(await component.locator('details').evaluate(el=>el.open));
          await page.keyboard.press('Space');
          assert(!await component.locator('details').evaluate(el=>el.open));
          await component.locator('.question').click();
          assert(await component.locator('details').evaluate(el=>el.open));
          await summary.click();
          const name=await summary.ariaSnapshot();assert(name.includes('Waarom zelf oefenen?'));
          // Herhaald laden van de component mag geen duplicaten of fouten geven.
          await page.addScriptTag({url:new URL('gedeeld/onderwijsvisie.js',base).href});
          assert.equal(await component.locator('summary').count(),1);
        }
        results.push(row.path);
      } catch(e) { failures.push({path:row.path,error:e.message}); console.error(row.path,e.message); }
      if(errors.length) {
        // Vergelijk fouten met main op dezelfde pagina; bestaande fouten niet als nieuw rapporteren.
        const main=execFileSync('git',['show','origin/main:site/'+row.path],{cwd:root,encoding:'utf8',maxBuffer:30*1024*1024});
        const before=[]; const listener=e=>before.push(e.message);
        page.on('pageerror',listener);
        const url=new URL(row.path,base).href;
        await page.route(url,route=>route.fulfill({status:200,contentType:'text/html',body:main}));
        await page.goto(url,{waitUntil:'load'});await page.waitForTimeout(150);
        await page.unroute(url);page.off('pageerror',listener);
        const added=[...new Set(errors)].filter(e=>!before.includes(e));
        if(added.length)failures.push({path:row.path,newErrors:added});
        existingErrors.push({path:row.path,errors:[...new Set(before)]});
      }
      if((results.length+failures.length)%20===0)console.log('Gecontroleerd:',results.length,'fouten:',failures.length);
    }
    await context.close();
  }
  await Promise.all(Array.from({length:4},worker));
  // Geen tweede motto in een ingebed werkblad, geen globale listeners of dubbele registratie.
  const page=await browser.newPage();await page.goto(base);
  const frame=await page.evaluateHandle(()=>{const f=document.createElement('iframe');f.src='wiskunde/vergelijkingen/balansmethode.html';document.body.append(f);return f;});
  const iframe=await frame.asElement().contentFrame();await iframe.waitForLoadState('load');
  assert(await iframe.locator('oefenlab-visie').evaluate(el=>el.hidden));
  await browser.close();
  const report={passed:results.length,viewports:[1280,768,390,320],failures,existingErrors};
  fs.writeFileSync('/tmp/onderwijsvisie-browser.json',JSON.stringify(report,null,2));
  console.log(JSON.stringify(report,null,2));
  if(failures.length)process.exitCode=1;
})().catch(e=>{console.error(e);process.exitCode=1});
