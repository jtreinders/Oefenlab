const assert = require('node:assert/strict');
const {mkdirSync, readFileSync} = require('node:fs');
const {chromium, webkit} = require('playwright');
const {AxeBuilder} = require('@axe-core/playwright');

const base = process.env.WERELDCIJFERS_BASE ?? 'http://127.0.0.1:8765/';
const path = 'aardrijkskunde/wereldcijferslab/index.html';
const reportDir = process.env.WERELDCIJFERS_BEELDEN;
const origin = new URL(base).origin;
const time = new Date('2026-11-20T12:00:00Z');
const axes = [390, 768, 1024, 1280, 1920];

async function checkLayout(page, width, label) {
  const [scroll, viewport] = await page.evaluate(() => [document.documentElement.scrollWidth, innerWidth]);
  assert.ok(scroll <= viewport, `${label} geeft op ${width}px horizontale overloop: ${scroll} > ${viewport}`);
}

async function checkAxe(page, label) {
  const {violations} = await new AxeBuilder({page}).analyze();
  assert.deepEqual(violations.map(v => [v.id, v.nodes.map(n => n.target)]), [], label);
}

async function checkPage(engine, browser, data, tasks) {
  const main = await browser.newContext({locale: 'nl-NL', timezoneId: 'Europe/Amsterdam', reducedMotion: 'reduce'});
  const page = await main.newPage();
  const requests = [];
  const errors = [];
  page.on('request', request => {
    if (new URL(request.url()).origin !== origin) requests.push(request.url());
  });
  page.on('response', response => {
    if (response.status() >= 400) errors.push(`HTTP ${response.status()} ${response.url()}`);
  });
  page.on('console', message => {
    if (message.type() === 'error') errors.push(message.text());
  });
  page.on('pageerror', error => errors.push(error.message));
  const go = async (suffix = '') => {
    await page.goto(new URL(path + suffix, base).href);
    await page.locator('#laden').waitFor({state:'hidden'});
  };
  await page.clock.setFixedTime(time);
  await go();
  const heroNumber = area => new Intl.NumberFormat('nl-NL').format(data.snapshot.series.population.observations[area].at(-1)[1]);
  // Het grote getal is een lopende schatting; de gepubliceerde stand staat eronder.
  const latest = page.locator('.hero-published');
  const digits = text => Number(text.replace(/\D/g, ''));
  assert.match(await latest.innerText(), new RegExp(heroNumber('NLD').replaceAll('.', '\\.')));
  assert.ok(digits(await page.locator('.hero-number').innerText()) > digits(heroNumber('NLD')));
  assert.equal(await page.locator('#pauze').innerText(), 'Tellers laten lopen');
  assert.equal(await page.locator('link[rel=canonical]').getAttribute('href'), 'https://jtreinders.nl/' + path);
  assert.match(await page.getByRole('link', {name: /Terug naar Aardrijkskunde/}).getAttribute('href'), /index.html#vak-aardrijkskunde$/);

  for (const width of axes) {
    await page.setViewportSize({width, height: 1020});
    await checkLayout(page, width, 'bevolkingsoverzicht');
    await page.locator('#gebieden').getByRole('button', {name:'Wereld'}).click();
    assert.match(await latest.innerText(), new RegExp(heroNumber('WLD').replaceAll('.', '\\.')));
    await page.locator('#teller-population > summary').press('Enter');
    await page.locator('#teller-population .history').waitFor();
    await checkLayout(page, width, 'wereldcijfers met grafiek');
    await page.locator('#teller-population > summary').press('Space');
    await page.getByRole('tab', {name:'Vrij proberen'}).press('ArrowLeft');
    assert.equal(await page.getByRole('tab', {name:'Oefenen'}).getAttribute('aria-selected'), 'true');
    await checkLayout(page, width, 'onderzoek');
    await page.getByRole('tab', {name:'Vrij proberen'}).press('ArrowRight');
    await checkLayout(page, width, 'uitleg');
    await page.getByRole('tab', {name:'Vrij proberen'}).click();
    await page.locator('#gebieden').getByRole('button', {name:'Nederland'}).click();
  }

  await page.setViewportSize({width: 1280, height: 1020});
  for (const [key, name] of Object.entries(data.catalog.categories)) {
    await page.locator('#categorieen').getByRole('button', {name, exact:true}).click();
    for (const indicator of data.catalog.indicators.filter(item => item.category === key)) {
      const details = page.locator('#teller-' + indicator.code);
      await details.locator(':scope > summary').click();
      await details.locator('.counter-detail').waitFor();
      assert.ok(await details.locator('.sources a').count(), indicator.code);
      await details.locator(':scope > summary').click();
    }
  }
  await page.locator('#categorieen').getByRole('button', {name:'Bevolking', exact:true}).click();
  await page.locator('#teller-population > summary').click();
  const population = page.locator('#teller-population');
  const graph = population.locator('.history');
  await graph.getByLabel('Periode').selectOption('20');
  await graph.getByLabel('Grafiektype').selectOption('bars');
  assert.equal(await graph.locator('.chart-bar').count(), 20);
  assert.match(await graph.locator('.chart-note').innerText(), /vanaf 0 inwoners/);
  await graph.getByRole('slider').press('ArrowLeft');
  assert.match(await graph.locator('.graph-selected').innerText(), /2024/);
  await graph.locator('summary').click();
  assert.equal(await graph.locator('tbody tr').count(), 20);
  assert.equal(await graph.locator('tbody tr').last().locator('td').innerText(), heroNumber('NLD'));
  assert.ok(await population.getByRole('link', {name: /Wereldbank WDI/}).count());
  await checkAxe(page, engine + ' Vrij proberen met grafiek en open informatiepaneel');
  const populationLink = population.getByRole('link', {name:/Onderzoek hoe de bevolking verandert in Bevolking/});
  const href = new URL(await populationLink.getAttribute('href'), page.url());
  assert.equal(href.pathname, '/aardrijkskunde/bevolkingslab/index.html');
  // Het doel blijft bereikbaar onafhankelijk van de afzonderlijke startreparatie daar.
  assert.ok((await page.request.get(href.href)).ok());
  await go();

  await page.getByRole('button', {name:'Milieu en energie', exact:true}).click();
  await page.locator('#teller-co2 summary').click();
  const co2 = page.locator('#teller-co2');
  await co2.locator('.history').getByLabel('Eenheid').selectOption('relative');
  assert.match(await co2.locator('.graph-selected').innerText(), /ton CO₂ per inwoner/);
  const compare = page.locator('#vergelijking');
  assert.equal(await compare.locator('.comparison-bars li').count(), 3);
  const defaultYear = await compare.getByLabel('Gezamenlijk meetjaar').inputValue();
  await compare.getByLabel('Gezamenlijk meetjaar').selectOption(String(Number(defaultYear) - 1));
  assert.equal(await compare.getByLabel('Gezamenlijk meetjaar').inputValue(), String(Number(defaultYear) - 1));
  await compare.getByLabel('Indicator').selectOption('internet');
  assert.match(await compare.locator('.compare-warning').innerText(), /andere noemer/);
  assert.equal(await compare.locator('.comparison-bars li').count(), 2);
  await compare.getByRole('checkbox', {name:'Wereld'}).uncheck();
  assert.equal(await compare.locator('.comparison-bars li').count(), 0);
  await compare.getByRole('checkbox', {name:'Wereld'}).check();
  await compare.getByLabel('Indicator').selectOption('cars');
  assert.match(await compare.locator('.compare-warning').innerText(), /Vergelijking niet verantwoord/);
  await page.locator('#gebieden').getByRole('button', {name:'EU-27'}).click();
  await page.getByRole('button', {name:'Gezondheid en maatschappij', exact:true}).click();
  assert.match(await page.locator('#teller-undernourishment > summary').innerText(), /Minder dan 2,5%/);
  assert.match(await page.locator('#teller-internet > summary').innerText(), /Geen betrouwbare gegevens/);
  await page.locator('#teller-internet > summary').click();
  assert.match(await page.locator('#teller-internet .counter-detail').innerText(), /andere noemer/);

  await page.getByRole('tab', {name:'Oefenen'}).click();
  assert.equal(await page.getByLabel('Opdracht', {exact:true}).locator('option').count(), tasks.vmbo.length);
  await page.getByRole('button', {name:'Controleer', exact:true}).click();
  assert.match(await page.locator('.ol-feedback').innerText(), /Geef eerst een antwoord/);
  await page.getByRole('button', {name:'Hint', exact:true}).click();
  assert.match(await page.locator('.is-hint').innerText(), /peildatum|één moment/);
  await page.getByRole('radio', {name:tasks.vmbo[0].distractors[0], exact:true}).check();
  await page.getByRole('button', {name:'Controleer', exact:true}).click();
  assert.match(await page.locator('.is-fout').innerText(), /Probeer opnieuw/);
  await page.getByRole('radio', {name:tasks.vmbo[0].correct, exact:true}).check();
  await page.getByRole('button', {name:'Controleer', exact:true}).click();
  assert.match(await page.locator('.is-goed').innerText(), /Goed!/);
  await page.getByRole('button', {name:'Bekijk de indicator'}).click();
  assert.equal(await page.locator('#teller-population').getAttribute('open'), '');
  await page.getByRole('tab', {name:'Oefenen'}).click();
  assert.match(await page.locator('.is-goed').innerText(), /Goed!/);
  await go('#onderzoek');
  assert.match(await page.locator('.is-goed').innerText(), /Goed!/);
  await page.getByLabel('Niveau').selectOption('advanced');
  const calc = tasks.advanced.findIndex(task => task.id === 'co2-compare');
  await page.getByLabel('Opdracht', {exact:true}).selectOption(String(calc));
  await page.locator('#opdrachten').getByRole('textbox').fill(String(tasks.advanced[calc].solution).replace('.', ','));
  await page.getByRole('button', {name:'Controleer', exact:true}).click();
  assert.match(await page.locator('.is-goed').innerText(), /Goed!/);
  await checkAxe(page, engine + ' Oefenen');

  await page.getByRole('tab', {name:'Uitleg'}).click();
  await page.getByLabel('Geboorten', {exact:true}).fill('150');
  await page.getByRole('button', {name:'Bereken eindstand'}).click();
  assert.match(await page.locator('#model-result').innerText(), /10\.100 inwoners/);
  await checkAxe(page, engine + ' Uitleg met simulatie');
  assert.deepEqual(errors, []);
  assert.deepEqual(requests, []);
  await main.close();
}

async function checkMonitor(browser, save) {
  const context = await browser.newContext({viewport: {width: 1280, height: 1000}, reducedMotion: 'reduce'});
  const page = await context.newPage();
  await page.clock.install({time});
  await page.clock.pauseAt(new Date(+time + 1000));
  await page.goto(new URL(path, base).href);
  const monitor = page.locator('#bevolkingsmonitor');
  const value = code => monitor.locator(`[data-reading="${code}"] .monitor-value`);
  const pause = page.locator('#pauze');
  const digits = text => Number(text.replace(/[≈. ]/g, ''));
  await monitor.waitFor();
  assert.equal(await monitor.locator('dt').count(), 8);
  assert.match(await value('immigration').innerText(), /≈/);
  assert.match(await value('emigration').innerText(), /≈/);
  assert.match(await value('natural').innerText(), /−|-/);
  assert.match(await value('migration').innerText(), /≈/);
  assert.match(await monitor.getByRole('link', {name:'Onderzoek bevolkingsverandering in Bevolking'}).getAttribute('href'),
    /bevolkingslab\/index\.html$/);
  await page.getByRole('button', {name:'EU-27', exact:true}).click();
  assert.match(await value('current').innerText(), /≈/);
  assert.equal(await value('immigration').innerText(), 'Geen schatting');
  assert.equal(await value('migration').innerText(), 'Geen schatting');
  assert.match(await monitor.innerText(), /EU-buitengrens/);
  await page.getByRole('button', {name:'Wereld', exact:true}).click();
  assert.match(await monitor.innerText(), /Bronjaar 2024/);
  assert.match(await monitor.innerText(), /Modeltempo.*per seconde/);
  assert.match(await monitor.innerText(), /De wereld heeft geen buitengrens/);
  const official = await value('population').innerText();
  const initial = await Promise.all(['current', 'births', 'deaths'].map(code => value(code).innerText()));
  await page.clock.fastForward(60000);
  for (const [index, code] of ['current', 'births', 'deaths'].entries()) {
    assert.equal(await value(code).innerText(), initial[index], 'Verminderde beweging start gepauzeerd');
  }
  if (save) {
    mkdirSync(reportDir, {recursive:true});
    await monitor.screenshot({path:`${reportDir}/wereldcijfers-tellers.png`});
  }
  await pause.click();
  for (const [index, code] of ['current', 'births', 'deaths'].entries()) {
    assert.ok(digits(await value(code).innerText()) > digits(initial[index]), code);
  }
  assert.equal(await value('population').innerText(), official);
  if (save) await monitor.screenshot({path:`${reportDir}/wereldcijfers-na-een-minuut.png`});

  await pause.click();
  const paused = await value('current').innerText();
  await page.clock.fastForward(60000);
  assert.equal(await value('current').innerText(), paused);
  await pause.click();
  assert.ok(digits(await value('current').innerText()) > digits(paused));
  await context.close();
}

async function checkClock(browser) {
  const context = await browser.newContext({reducedMotion:'no-preference'});
  const page = await context.newPage();
  await page.clock.install({time:new Date('2026-12-31T23:59:56Z')});
  await page.clock.pauseAt(new Date('2026-12-31T23:59:58Z'));
  await page.goto(new URL(path, base).href);
  await page.locator('#laden').waitFor({state:'hidden'});
  const births = page.locator('#teller-births .counter-number');
  assert.notEqual(await births.innerText(), '0');
  await page.clock.fastForward(5000);
  assert.equal(await births.innerText(), '0');
  assert.match(await page.locator('#teller-births > summary').innerText(), /Sinds 1 januari 2027/);
  assert.match(await page.locator('#monitor-period').innerText(), /Sinds 1 januari 2027/i);
  assert.equal(await page.locator('[data-reading="current"] .monitor-value').innerText(), 'Geen schatting');
  await page.locator('#pauze').click();
  await page.clock.fastForward(4 * 24 * 3600 * 1000);
  assert.equal(await births.innerText(), '0');
  await page.locator('#pauze').click();
  const resumed = await births.innerText();
  assert.notEqual(resumed, '0');
  await page.evaluate(() => {
    Object.defineProperty(document, 'hidden', {configurable: true, value: true});
    document.dispatchEvent(new Event('visibilitychange'));
  });
  await page.clock.fastForward(4 * 24 * 3600 * 1000);
  assert.equal(await births.innerText(), resumed);
  await page.evaluate(() => {
    Object.defineProperty(document, 'hidden', {configurable: true, value: false});
    document.dispatchEvent(new Event('visibilitychange'));
  });
  assert.notEqual(await births.innerText(), resumed);
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.getByRole('button', {name:'Tellers laten lopen'}).waitFor();
  await context.close();
}

async function checkTouch(browser) {
  const context = await browser.newContext({viewport:{width:390,height:844}, isMobile:true, hasTouch:true});
  const page = await context.newPage();
  await page.goto(new URL(path, base).href);
  await page.getByRole('button', {name:'EU-27', exact:true}).tap();
  await page.locator('#teller-population > summary').tap();
  await page.locator('#teller-population .counter-detail').waitFor();
  await checkLayout(page, 390, 'telefoon met aanraakbediening');
  await context.close();
}

async function checkFailures(browser) {
  const context = await browser.newContext();
  const page = await context.newPage();
  await page.addInitScript(() => {
    Object.defineProperty(window, 'localStorage', {get() { throw new Error('Opslag geweigerd'); }});
  });
  for (const resource of ['momentopname.json', 'grafieken.js']) {
    await page.route('**/' + resource, route => route.fulfill({status:503, body:'Tijdelijk onbereikbaar'}));
    await page.goto(new URL(path, base).href);
    const retry = page.getByRole('button', {name:'Opnieuw laden'});
    await retry.waitFor();
    assert.match(await page.locator('#laden').innerText(), /tijdelijk onbereikbaar/);
    assert.equal(await page.locator('#cijfers').isHidden(), true);
    assert.equal(await page.getByRole('tablist').count(), 0);
    await page.unroute('**/' + resource);
    await retry.press('Enter');
    await page.getByRole('tab', {name:'Oefenen'}).click();
    assert.match(await page.locator('.exercise-prompt').innerText(), /voorraad/);
  }
  await context.close();
}

async function screenshots(browser) {
  mkdirSync(reportDir, {recursive:true});
  for (const [name, width, height] of [['desktop', 1280, 1080], ['mobiel', 390, 1100]]) {
    const context = await browser.newContext({viewport:{width,height}, deviceScaleFactor:1, reducedMotion:'reduce'});
    const page = await context.newPage();
    await page.clock.setFixedTime(time);
    await page.goto(new URL(path, base).href);
    await page.locator('#laden').waitFor({state:'hidden'});
    await page.evaluate(() => document.fonts.ready);
    if (name === 'mobiel') {
      await page.locator('#gebieden').getByRole('button', {name:'EU-27'}).click();
    }
    await page.screenshot({path:`${reportDir}/${name}.jpg`, quality:83, animations:'disabled'});
    await context.close();
  }
  const context = await browser.newContext({viewport:{width:620,height:850}, deviceScaleFactor:2, reducedMotion:'reduce'});
  const page = await context.newPage();
  await page.goto(new URL(path, base).href);
  await page.locator('#gebieden').getByRole('button', {name:'Wereld'}).click();
  await page.evaluate(() => document.fonts.ready);
  await page.locator('.feature').screenshot({path:`${reportDir}/tegel-bron.png`, animations:'disabled'});
  await context.close();
}

(async () => {
  const {buildQuestions} = await import('../../../site/aardrijkskunde/wereldcijferslab/opdrachten.js');
  const directory = new URL('../../../site/aardrijkskunde/wereldcijferslab/', `file://${__filename}`);
  const read = name => JSON.parse(readFileSync(new URL(name, directory), 'utf8'));
  const data = {catalog:read('indicatoren.json'),snapshot:read('momentopname.json')};
  const tasks = buildQuestions(data);
  const matrix = [
    ['Chromium', chromium, process.env.CHROMIUM_BIN ? {executablePath:process.env.CHROMIUM_BIN, args:['--no-sandbox']} : {}],
    ['WebKit', webkit, {}],
  ];
  for (const [name, engine, options] of matrix) {
    if (process.env.BROWSER && process.env.BROWSER !== name.toLowerCase()) continue;
    const browser = await engine.launch(options);
    try {
      await checkPage(name, browser, data, tasks);
      await checkClock(browser);
      await checkMonitor(browser, name === 'WebKit' && reportDir);
      await checkFailures(browser);
      await checkTouch(browser);
      if (name === 'Chromium' && reportDir) await screenshots(browser);
      console.log(`${name} ${browser.version()} · ${axes.join(', ')} px · functioneel, klok, terugval en axe geslaagd`);
    } finally {
      await browser.close();
    }
  }
})().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
