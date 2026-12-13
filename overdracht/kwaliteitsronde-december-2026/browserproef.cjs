const assert = require('node:assert/strict');
const { chromium, webkit } = require('playwright');

const oorsprong = process.env.K0_URL || 'http://127.0.0.1:3001';
const auto = '/techniek/autotechnieklab/index.html';
const heelal = '/natuurkunde/schaal-universum/index.html#uitleg';

async function controleerModules(pagina) {
  const mislukteImports = [];
  pagina.on('response', antwoord => {
    if (new URL(antwoord.url()).pathname.endsWith('.mjs')) mislukteImports.push(antwoord.url());
  });
  const start = () => pagina.waitForFunction(
    () => document.getElementById('simulatie-startmelding')?.hidden,
    null, { polling:100, timeout:30000 }
  );
  await pagina.goto(oorsprong + auto, { waitUntil:'domcontentloaded' });
  await start();
  const kiezer = pagina.locator('#module');
  assert.equal(await kiezer.locator('option').count(), 7);
  const laatste = await kiezer.selectOption({ index:6 });
  assert.match(await pagina.locator('main').innerText(), /Wielophanging/);
  const les = pagina.getByRole('tab', { name:'Uitleg' });
  await les.click();
  assert.equal(await les.getAttribute('aria-selected'), 'true');
  await pagina.reload({ waitUntil:'domcontentloaded' });
  await start();
  assert.equal(await kiezer.inputValue(), laatste[0]);

  await pagina.goto(oorsprong + heelal, { waitUntil:'domcontentloaded' });
  await start();
  const onderzoek = pagina.locator('#kos-proef');
  await onderzoek.scrollIntoViewIfNeeded();
  const worker = pagina.waitForResponse(
    antwoord => antwoord.url().endsWith('/getijden-worker.js') && antwoord.ok(),
    { timeout:30000 }
  );
  await onderzoek.selectOption('getij');
  const antwoord = await worker;
  assert.match(antwoord.headers()['content-type'], /javascript/);
  await pagina.waitForFunction(() => {
    const knop = document.getElementById('kos-speel');
    if (knop.getAttribute('aria-pressed') !== 'true') knop.click();
    return knop.getAttribute('aria-pressed') === 'true';
  }, null, { polling:100, timeout:30000 });
  await pagina.locator('#kos-speel').evaluate(knop => knop.click());
  const klok = pagina.locator('#kos-tijd');
  const vorigeTijd = await klok.inputValue();
  await klok.press('ArrowRight', { timeout:5000 });
  assert.notEqual(await klok.inputValue(), vorigeTijd);
  assert.deepEqual(mislukteImports, []);
}

async function controleerOpslag(browser) {
  const pagina = await browser.newPage();
  const route = oorsprong + '/techniek/procesindustrielab/index.html';
  const gestart = () => pagina.waitForFunction(
    () => document.getElementById('simulatie-startmelding')?.hidden,
    null, { polling:100 }
  );
  try {
    await pagina.goto(route, { waitUntil:'domcontentloaded' });
    await gestart();
    assert.equal(await pagina.evaluate(() => localStorage.getItem('procesindustrielab-instellingen')), null);
    await pagina.locator('#level').selectOption('1');
    await pagina.locator('#save-measurement').click();
    assert.match(await pagina.locator('#log-info').innerText(), /Meting 1 bewaard/);
    const sleutel = 'procesindustrielab-instellingen';
    const opgeslagen = await pagina.evaluate(naam => localStorage.getItem(naam), sleutel);
    assert.ok(opgeslagen);
    await pagina.reload({ waitUntil:'domcontentloaded' });
    await gestart();
    assert.equal(await pagina.locator('#level').inputValue(), '1');
    assert.equal(await pagina.evaluate(naam => localStorage.getItem(naam), sleutel), opgeslagen);
    assert.match(await pagina.locator('#log-data').innerText(), /1/);
  } finally {
    await pagina.close();
  }
}

async function controleerFoutmelding(pagina, oorzaak) {
  await pagina.route('**/autotechnieklab/' + oorzaak.bestand, oorzaak.antwoord);
  await pagina.goto(oorsprong + auto);
  await pagina.getByRole('status').filter({ hasText:'De simulatie kon niet starten' }).waitFor();
  assert.equal(await pagina.locator('#module option').count(), 0);
}

(async () => {
  for (const [naam, motor] of [['chromium', chromium], ['webkit', webkit]]) {
    const browser = await motor.launch({
      ...(naam === 'chromium' && process.env.K0_CHROMIUM ? { executablePath:process.env.K0_CHROMIUM } : {})
    });
    try {
      for (const width of [1280, 390]) {
        const context = await browser.newContext({ viewport:{ width, height:844 }, hasTouch:width === 390 });
        await controleerModules(await context.newPage());
        await context.close();
        console.log(naam, width, 'modulestart, hervatten via deeplink en getijdenworker geslaagd');
      }
      await controleerOpslag(browser);
      console.log(naam, 'Procesindustrie: niveau en meetboek bewaard na herladen');
      const oorzaken = [
        { bestand:'model.js', antwoord:req => req.fulfill({ status:404, body:'Test: bestand ontbreekt.' }) },
        { bestand:'app.js', antwoord:req => req.fulfill({ contentType:'application/javascript', body:'throw new Error("Test: initialisatie mislukt.");' }) }
      ];
      for (const oorzaak of oorzaken) {
        const pagina = await browser.newPage({ viewport:{ width:390, height:844 } });
        await controleerFoutmelding(pagina, oorzaak);
        await pagina.close();
        console.log(naam, oorzaak.bestand, 'leerlingmelding zichtbaar');
      }
    } finally {
      await browser.close();
    }
  }
})().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
