const assert = require('node:assert/strict');
const path = require('node:path');
const { chromium, webkit } = require('playwright');

const base = process.env.OEFENLAB_URL || 'http://127.0.0.1:3000/natuurkunde/';
const screenshots = process.env.SCHAALLAB_SCREENSHOTS;
const engine = process.env.SCHAALLAB_BROWSER || 'chromium';
const chosen = engine==='webkit' ? webkit : chromium;

async function screenshot(locator,name) {
  if (screenshots) await locator.screenshot({path:path.join(screenshots,name+'.png'),animations:'disabled'});
}
async function overflow(page) {
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
}
async function setRange(page,id,value) {
  await page.locator(id).evaluate((element,value)=>{
    element.value=value;
    element.dispatchEvent(new Event('input',{bubbles:true}));
  },value);
}
async function scenario(browser,{name,viewport,mobile}) {
  const page=await browser.newPage({viewport,isMobile:mobile,hasTouch:mobile,deviceScaleFactor:1});
  page.setDefaultTimeout(7500);
  const errors=[];
  page.on('pageerror',error=>errors.push(String(error)));
  page.on('response',response=>{ if (response.status()>=400) errors.push(response.status()+' '+response.url()); });
  page.on('request',req=>{ if (!req.url().startsWith(base.split('/natuurkunde/')[0]) && !req.url().startsWith('data:')) errors.push('extern verzoek: '+req.url()); });
  let checkpoint='schaallab laden';
  try {
    await page.goto(base+'schaallab/');
    await page.waitForFunction(()=>document.querySelector('#gevonden').textContent.includes('336'));
    await overflow(page);
    if (name==='desktop') await screenshot(page.locator('.wrap'),'01-schaallab-desktop');
    const app=fn=>page.evaluate('(()=>{const z=document.querySelector("#zoomapp").contentWindow.zoomwereld;return '+fn+'})()');
    checkpoint='macht van 10 en klik in het beeld';
    await page.click('#macht-kleiner');
    await page.waitForFunction(()=>document.querySelector('#macht-groot').textContent==='10⁰ m');
    await page.click('#macht-groter');
    await page.waitForFunction(()=>document.querySelector('#macht-groot').textContent==='10¹ m');
    await page.waitForFunction(()=>document.querySelector('#zoomapp').contentWindow.zoomwereld.byId.mens.p);
    await app('z.kies(z.byId.mens)');
    assert.match(await page.locator('#voorwerp').innerText(),/Mens[^]*1,75 meter/);
    await page.locator('#catalogus').evaluate(element=>{ element.open=true; });
    const locate = async query=>{
      await page.fill('#zoek',query);
      await page.press('#zoek','Enter');
      await page.waitForFunction(()=>!document.querySelector('#detail').hidden);
    };
    checkpoint='zoeken, bron, favoriet en vergelijking';
    await locate('rode bloedcel');
    assert.match(await page.locator('#measure').innerText(),/8 µm/);
    await page.click('#favoriet');
    await page.click('#vergelijk');
    await locate('dna-diameter');
    await page.click('#vergelijk');
    assert.match(await page.locator('#vergelijk-inhoud').innerText(),/4 × 10³ keer/);
    await page.fill('#zoek','');
    await page.check('#alleen-favorieten');
    assert.match(await page.locator('#gevonden').innerText(),/^1 van/);
    await page.reload();
    await page.waitForFunction(()=>document.querySelector('#gevonden').textContent.includes('336'));
    await page.locator('#catalogus').evaluate(element=>{ element.open=true; });
    // Chromium can restore the checkbox during reload. Drive both states before checking persistence.
    await page.uncheck('#alleen-favorieten');
    await page.check('#alleen-favorieten');
    assert.match(await page.locator('#gevonden').innerText(),/^1 van/);
    await page.uncheck('#alleen-favorieten');

    checkpoint='theorie, zoomgrenzen en uitleg';
    await locate('plancklengte');
    assert.match(await page.locator('#measure').innerText(),/Theoretische lengteschaal/);
    await page.waitForFunction(()=>document.querySelector('#zoomapp').contentWindow.zoomwereld.doel<-34);
    await page.click('#tab-uitleg');
    await page.selectOption('#route','kosmos');
    await page.click('#route-verder');
    assert.match(await page.locator('#route-naam').innerText(),/Aarde–Maan/);
    await page.click('#tab-oefenen');
    for (const id of await page.locator('#kies-voorwerp option').evaluateAll(lijst=>lijst.map(o=>o.value).filter(Boolean))) {
      await page.selectOption('#kies-voorwerp',id);
      await page.click('#controleer');
      if (/Goed!/.test(await page.locator('#feedback').innerText())) break;
      assert.match(await page.locator('#feedback').innerText(),/te (groot|klein)/);
    }
    assert.match(await page.locator('#feedback').innerText(),/Goed!/);
    await page.selectOption('#soort-opgave','schat');
    // Probeer de opties tot het goede antwoord.
    const opties=await page.locator('#antwoorden input').count();
    for (let i=0;i<opties;i++) {
      await page.locator('#antwoorden input').nth(i).check();
      await page.click('#controleer');
      if (/Goed!/.test(await page.locator('#feedback').innerText())) break;
      assert.match(await page.locator('#feedback').innerText(),/Nog niet goed\..*te (groot|klein)/);
    }
    assert.match(await page.locator('#feedback').innerText(),/Goed!/);
    await page.selectOption('#soort-opgave','schrijf');
    await page.fill('#open-antwoord','abc');
    await page.click('#controleer');
    assert.match(await page.locator('#feedback').innerText(),/Typ eerst een getal/);
    await page.click('#tab-vrij');
    if (name==='mobiel') await screenshot(page.locator('#viewer'),'02-schaallab-mobiel');

    checkpoint='oriëntatie';
    if (mobile) {
      await page.setViewportSize({width:viewport.height,height:viewport.width});
      await overflow(page);
      await page.setViewportSize({width:320,height:viewport.height});
      await overflow(page);
      await page.setViewportSize(viewport);
    }

    checkpoint='Lokale Groep, scenario en tijd';
    await page.goto(base+'schaal-universum/#kosmische-proeven');
    await page.waitForFunction(()=>document.querySelector('#kos-grafiek-caption').textContent.includes('Gestreept'));
    await overflow(page);
    assert.match(await page.locator('#kos-grafiek-caption').innerText(),/39 kpc/);
    await page.selectOption('#kos-scenario','115');
    assert.match(await page.locator('#kos-grafiek-caption').innerText(),/392 kpc/);
    await page.selectOption('#kos-scenario','20');
    await page.selectOption('#kos-perspectief','boven');
    await setRange(page,'#kos-tijd',4.08);
    if (name==='desktop') await screenshot(page.locator('#kosmische-proeven'),'03-lokale-groep-desktop');
    await page.click('#kos-speel');
    await page.waitForFunction(()=>Number(document.querySelector('#kos-tijd').value)>4.12);
    await page.click('#kos-speel');

    checkpoint='getijdenmodel en foto';
    await page.selectOption('#kos-proef','getij');
    await page.waitForFunction(()=>document.querySelector('#kos-metingen').textContent.includes('Kernen op'));
    await setRange(page,'#kos-tijd',1.45);
    if (name==='desktop') await screenshot(page.locator('#kos-banen'),'04-getijden-desktop');
    assert.match(await page.locator('#kos-antennestelsels figcaption').innerText(),/CC BY 4.0/);

    checkpoint='uitdijing, tijdlijn en les';
    await page.selectOption('#kos-proef','expansie');
    await page.waitForFunction(()=>document.querySelector('#kos-uitvoer').textContent.includes('km/s'));
    await setRange(page,'#kos-rood',Math.log(4));
    assert.match(await page.locator('#kos-uitvoer').innerText(),/0,25/);
    assert.match(await page.locator('#kos-uitvoer').innerText(),/geen bruikbare benadering/);
    await page.selectOption('#kos-proef','tijdlijn');
    await page.selectOption('#kos-epoch','1100');
    assert.match(await page.locator('#kos-uitvoer').innerText(),/36[0-9][.  ]?[0-9]{3} jaar/);
    if (name==='mobiel') await screenshot(page.locator('#kos-ver'),'05-tijdlijn-mobiel');
    await page.click('#kos-tab-uitleg');
    await page.press('#kos-tab-uitleg','ArrowRight');
    await page.check('#kos-keuzes input[value="1"]');
    await page.click('#kos-controleer');
    assert.match(await page.locator('#kos-feedback').innerText(),/Goed!/);

    checkpoint='bestaande 3D-route';
    await page.click('#kos-tab-vrij');
    if (name==='desktop') {
      await page.click('#kos-web');
      await page.waitForFunction(()=>document.querySelector('body').classList.contains('s3-heelal'));
      await page.waitForFunction(()=>document.querySelector('#s3d canvas'));
    }
    assert.deepEqual(errors,[]);
    console.log(engine+' '+name+' geslaagd');
  } catch (error) {
    throw new Error(engine+' '+name+' · '+checkpoint+' · '+error.message+' · browser: '+errors.join('; '),{cause:error});
  } finally { await page.close(); }
}

(async()=>{
  const browser=await chosen.launch(engine==='chromium' ? {executablePath:process.env.CHROMIUM || '/usr/bin/chromium',args:['--no-sandbox','--enable-unsafe-swiftshader']} : {});
  console.log(engine,browser.version());
  try {
    const screen=[
      {name:'desktop',viewport:{width:1440,height:900},mobile:false},
      {name:'tablet',viewport:{width:768,height:1024},mobile:true},
      {name:'mobiel',viewport:{width:390,height:844},mobile:true},
    ];
    for (const profile of screen.filter(p=>!process.env.SCHAALLAB_PROFIEL || p.name===process.env.SCHAALLAB_PROFIEL)) await scenario(browser,profile);
  } finally { await browser.close(); }
})().catch(err=>{console.error(err);process.exitCode=1;});
