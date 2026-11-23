const assert = require('node:assert/strict');
const { mkdirSync } = require('node:fs');
const path = require('node:path');
const { chromium, webkit } = require('playwright');
const { AxeBuilder } = require('@axe-core/playwright');

const url = new URL('/aardrijkskunde/bevolkingslab/index.html', process.env.BASE_URL || 'http://127.0.0.1:8768');
const screenshots = process.env.BEVOLKINGSLAB_SCREENSHOTS;
const widths = [375, 390, 430, 768, 1024, 1280, 1920];

async function verifyWidth(page, label) {
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false, label);
}

async function audit(page, name) {
  const { violations } = await new AxeBuilder({ page }).analyze();
  assert.deepEqual(violations.map(({ id, nodes }) => [id, nodes.map(node => node.target)]), [], name);
}

async function shot(page, name, locator) {
  if (!screenshots) return;
  mkdirSync(screenshots, { recursive: true });
  await page.evaluate(() => document.fonts.ready.then(() => true));
  await (locator || page).screenshot({ path: path.join(screenshots, 'bevolkingslab-' + name + '.png'), animations: 'disabled' });
}

function watch(page) {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  page.on('request', request => { if (new URL(request.url()).origin !== url.origin) errors.push(request.url()); });
  page.on('requestfailed', request => errors.push(request.failure()?.errorText + ' ' + request.url()));
  page.on('response', response => {
    const path = new URL(response.url()).pathname;
    if (response.status() >= 400) errors.push(response.status() + ' ' + response.url());
    if (response.status() !== 304 && /\.m?js$/.test(path) && !/^(application|text)\/(x-)?(java|ecma)script\b/i.test(response.headers()['content-type'])) {
      errors.push('JavaScript-MIME ontbreekt: ' + path + ' ' + response.headers()['content-type']);
    }
  });
  return errors;
}

async function open(page) {
  await page.goto(url.href);
  await page.locator('#simulation').waitFor();
  assert.equal(await page.locator('#view-year').textContent(), '2025');
}
async function matrix(browser, engine) {
  for (const width of widths) {
    const context = await browser.newContext({ viewport: { width, height: width < 800 ? 844 : 1000 }, isMobile: width <= 430,
      reducedMotion: 'reduce', hasTouch: width <= 768 });
    try {
      const page = await context.newPage();
      const errors = watch(page);
      await open(page);
      const $ = selector => page.locator(selector);
      assert.equal(await $('#tab-free').getAttribute('aria-selected'), 'true');
      assert.match(await page.getByRole('img', { name: /Bevolkingspiramide/ }).getAttribute('aria-label'), /2025.*mannen links/);
      assert.match(await page.getByRole('link', { name: /Terug naar Aardrijkskunde/ }).getAttribute('href'), /#vak-aardrijkskunde/);
      assert.equal(await $('#pyramid .age-row').count(), 21);
      assert.deepEqual(await Promise.all(['#scenario', '#age-band', '#year-compare', '#compare', '#pyramid-unit', '#speed']
        .map(selector => $(selector + ' option').count())), [6, 21, 32, 12, 2, 3]);
      assert.deepEqual(await $('#year-compare option').evaluateAll(options => options.slice(1).map(option => +option.value)),
        Array.from({ length: 31 }, (_, index) => 2025 + index));
      for (const [name, min, max] of [['fertility', '0', '6'], ['mortality', '0', '3'],
        ['immigration', '0', '6000'], ['emigration', '0', '6000']]) {
        const slider = $('#settings #' + name);
        assert.ok(await slider.isVisible());
        assert.equal(await slider.getAttribute('min'), min);
        assert.equal(await slider.getAttribute('max'), max);
      }
      const widths = await $('#pyramid .bar-data:is(.men, .women)').evaluateAll(bars =>
        bars.map(bar => [bar.getBoundingClientRect().width, bar.getBoundingClientRect().height]));
      assert.equal(widths.length, 42);
      assert.ok(widths.every(([width, height]) => width > 0 && height > 0));
      assert.ok(widths[0][0] > widths[40][0] * 5, 'Jongste balk breder dan de open 100+-groep');
      assert.ok(widths[1][0] > widths[41][0] * 5);
      if (width <= 430) assert.ok(await $('#pyramid').evaluate(node => node.getBoundingClientRect().bottom < innerHeight));
      assert.equal(await $('.bar-data').first().evaluate(node => getComputedStyle(node).transitionDuration), '0s');
      if (width === 390) {
        if (engine === 'webkit' || process.env.BROWSER === 'chromium') {
          await shot(page, 'mobiel');
          await shot(page, 'piramide', $('#pyramid-view'));
          await $('#scenario').evaluate(select => { select.size = select.options.length; });
          await shot(page, 'zes-scenarios', $('#scenario'));
          await $('#scenario').evaluate(select => select.removeAttribute('size'));
          await shot(page, 'vier-instellingen', $('.controls'));
        }
        await $('[data-band="3"] .row-bg').tap();
        assert.equal(await $('#age-band').inputValue(), '3');
        assert.match(await $('#age-detail').innerText(), /15–19 jaar.*Mannen.*Vrouwen.*Totaal/);
        assert.ok(await $('#age-detail').evaluate(node => node.getBoundingClientRect().bottom <= innerHeight));
      }
      await $('#scenario').selectOption('immigratie');
      await $('#compare').selectOption('no-immigration');
      await $('#year').press('End');
      assert.equal(await $('#view-year').textContent(), '2055');
      assert.match(await $('#contrast').innerText(), /2055/);
      assert.equal(await $('#mark-legend').innerText(), 'Scenario ter vergelijking');
      await $('.profiles > summary').click();
      await $('.data > summary').click();
      await verifyWidth(page, 'Vrij proberen op ' + width);
      await $('#tab-free').press('ArrowRight');
      assert.equal(await $('#tab-explain').getAttribute('aria-selected'), 'true');
      await $('[data-lesson="6"]').click();
      await $('#lesson-play').click();
      await $('#lesson-result').waitFor();
      assert.match(await $('#mark-legend').innerText(), /Cohort 10–14/);
      await verifyWidth(page, 'Uitleg op ' + width);
      await $('#tab-practice').click();
      await $('[data-topic="0"]').click();
      assert.match(await $('#visual-note').innerText(), /mannen links/);
      await verifyWidth(page, 'Oefenen op ' + width);
      assert.deepEqual(errors, []);
    } finally {
      await context.close();
    }
    console.log(engine, width + 'px: drie werkvormen, toetsenbord, lokale bronnen en geen overloop.');
  }
}

async function flows(browser, engine) {
  const model = await import('../../../site/aardrijkskunde/bevolkingslab/model.mjs');
  const questions = await import('../../../site/aardrijkskunde/bevolkingslab/questions.mjs');
  const context = await browser.newContext({ viewport: { width: 1280, height: 1000 } });
  const page = await context.newPage();
  const errors = watch(page);
  try {
    const seed = 1073741824;
    await page.addInitScript(value => { Math.random = () => value / 4294967296; }, seed);
    await open(page);
    const $ = selector => page.locator(selector);
    await $('#prediction').fill('De jongste balk wordt breder.');
    await $('#age-band').selectOption('2');
    await $('#track').click();
    await $('#speed').selectOption('400');
    await $('#play').press('Enter');
    await page.waitForFunction(() => Number(document.querySelector('#view-year').textContent) >= 2026);
    assert.notEqual(await $('.bar-data').first().evaluate(node => getComputedStyle(node).transitionDuration), '0s');
    await $('#play').press('Space');
    const stopped = await $('#view-year').textContent();
    await page.waitForTimeout(550);
    assert.equal(await $('#view-year').textContent(), stopped);
    assert.equal(await $('#play').textContent(), 'Hervatten');
    await $('#play').click();
    await page.waitForFunction(year => document.querySelector('#view-year').textContent !== year, stopped);
    await $('#play').click();
    await $('#prev').click();
    await $('#next').click();
    assert.match(await $('#cohort-detail').innerText(), /Afgelopen jaar overleden/);
    assert.equal(await $('#prediction').inputValue(), 'De jongste balk wordt breder.');
    await $('#year').press('End');
    await $('#age-band').selectOption('8');
    await $('#year-compare').selectOption('2025');
    assert.match(await $('#age-reference').innerText(), /2025.*40–44/);
    await $('#pyramid-unit').selectOption('share');
    assert.match(await $('#unit-label').innerText(), /%/);
    assert.match(await $('#age-detail').innerText(), /%/);
    await $('#age-unit').selectOption('count');
    await $('.data > summary').click();
    let expected = model.simulate(model.initialPopulation(model.SCENARIOS[0].shape), model.SCENARIOS[0].settings).at(-1);
    const format = questions.number;
    await shot(page, '2055', $('.viewer-card'));
    assert.ok((await $('#population-chart p').innerText()).startsWith(format(expected.total)));
    for (const [age, [men, women]] of expected.bands.entries()) {
      const row = $('#data-table tbody tr').nth(20 - age);
      assert.equal(await row.locator('th').innerText(), model.LABELS[age]);
      assert.equal((await row.locator('td').first().innerText()).split('\n')[0], format(men));
      assert.equal((await row.locator('td').nth(1).innerText()).split('\n')[0], format(women));
    }
    assert.equal(await $('#age-values tbody tr').last().locator('td').first().innerText(), format(expected.ages[2]));
    assert.equal(await $('#flow-values tbody tr').first().locator('td').innerText(), '+' + format(expected.flows.births));
    await $('.data > summary').click();
    await $('#scenario').selectOption('immigratie');
    await $('#compare').selectOption('no-immigration');
    await $('#year').press('End');
    const plots = ['#population-chart', '#age-chart', '#flow-chart'].map(id => $(id + ' polyline').first());
    for (const parameter of Object.keys(model.PARAMETERS)) {
      const output = $('#' + parameter + '-value');
      const before = await output.textContent();
      const bars = await $('.bar-data.men').first().evaluate(node => node.style.transform);
      const lines = await Promise.all(plots.map(plot => plot.getAttribute('points')));
      await $('#' + parameter).press('End');
      assert.notEqual(await output.textContent(), before);
      assert.notEqual(await $('.bar-data.men').first().evaluate(node => node.style.transform), bars);
      for (const [index, plot] of plots.entries()) assert.notEqual(await plot.getAttribute('points'), lines[index]);
    }
    await $('#year').press('End');
    const finalSettings = { fertility: 6, mortality: 3, immigration: 6000, emigration: 6000 };
    expected = model.simulate(model.initialPopulation('evenwichtig'), finalSettings).at(-1);
    const alt = model.simulate(model.initialPopulation('evenwichtig'), { ...finalSettings, immigration: 0 }).at(-1);
    assert.deepEqual(await $('#contrast tbody tr').first().locator('td').allInnerTexts(), [format(expected.total), format(alt.total)]);
    const previous = model.simulate(model.initialPopulation('evenwichtig'), finalSettings).at(-2);
    assert.equal(previous.total + expected.flows.births - expected.flows.deaths
      + expected.flows.immigration - expected.flows.emigration, expected.total);
    assert.match(await $('#balance').textContent(), new RegExp('= ' + format(expected.total).replace('.', '\\.') + ' inwoners'));
    assert.equal(await $('#year-compare').inputValue(), '');
    assert.ok(await $('.reference-bar').filter({ visible: true }).count() > 0);
    await audit(page, 'Vrij proberen');

    // Sample frames while two 31-year series drive the view.
    await $('#reset').click();
    await $('#play').click();
    const frames = await page.evaluate(() => new Promise(resolve => {
      const gaps = [];
      let last;
      const capture = now => {
        if (last !== undefined) gaps.push(now - last);
        last = now;
        if (gaps.length < 90) requestAnimationFrame(capture);
        else resolve({ max: Math.max(...gaps), over50: gaps.filter(gap => gap > 50).length });
      };
      requestAnimationFrame(capture);
    }));
    await $('#play').click();
    console.log(engine, '90 frames:', frames.max.toFixed(1), 'ms maximaal,', frames.over50, 'boven 50 ms.');

    if (engine === 'webkit' || process.env.BROWSER === 'chromium') {
      await $('#scenario').selectOption('immigratie');
      await $('#pyramid-unit').selectOption('count');
      await $('#age-band').selectOption('5');
      await $('#track').click();
      await $('#year').press('End');
      await page.evaluate(() => scrollTo(0, 0));
      await shot(page, 'cohort', $('.viewer-card'));
      await shot(page, 'desktop');
      await shot(page, 'grafieken', $('#trends'));
    }
    await $('#tab-practice').click();
    await $('#level').selectOption('havo');
    await $('[data-topic="7"]').click();
    assert.equal(await $('#pyramid-view').isVisible(), false);
    await audit(page, 'Oefenen');
    const answerOption = value => $('[name="answer"][value="' + value + '"]');
    for (const [index, type] of questions.roundSchedule(seed % 5).entries()) {
      const q = questions.makeQuestion(7, type, seed + index * 7919, 'havo');
      if (index === 0) {
        await answerOption((q.answer + 1) % q.options.length).check();
        await $('#check').click();
        assert.match(await $('#feedback').innerText(), /Verbeter je antwoord/);
        assert.equal(await $('#pyramid-view').isVisible(), false);
        await $('#retry').click();
        assert.equal(await $('[name="answer"]:checked').count(), 0);
        await $('#tab-free').click();
        await $('#tab-practice').click();
        assert.equal(await $('#pyramid-view').isVisible(), false);
      }
      await answerOption(q.answer).check();
      await $('#check').click();
      assert.equal(await $('#pyramid-view').isVisible(), true);
      assert.match(await $('#feedback').innerText(), /Goed!/);
      if (index === 0 && engine === 'chromium') {
        await page.evaluate(() => scrollTo(0, 0));
        await shot(page, 'oefenen');
      }
      await $('#next-question').press('Enter');
    }
    assert.match(await $('#practice').innerText(), /9\/10.*beheerst/s);
    await page.reload();
    await $('#tab-practice').click();
    assert.doesNotMatch(await $('[data-topic="7"]').locator('../..').innerText(), /beheerst/);
    await $('#level').selectOption('havo');
    assert.match(await $('[data-topic="7"]').locator('../..').innerText(), /beheerst/);

    await $('#tab-explain').click();
    await page.emulateMedia({ reducedMotion: 'reduce' });
    for (let index = 0; index < 8; index++) {
      await $('[data-lesson="' + index + '"]').click();
      await $('#lesson-play').press('Enter');
      await $('#lesson-result').waitFor();
    }
    await audit(page, 'Uitleg');
    if (engine === 'chromium') {
      await $('[data-lesson="6"]').click();
      await $('#lesson-play').click();
      await $('#lesson-result').waitFor();
      await page.evaluate(() => scrollTo(0, 0));
      await shot(page, 'uitleg');
    }
    assert.deepEqual(errors, []);
  } finally {
    await context.close();
  }
  const blocked = await browser.newContext();
  try {
    const page = await blocked.newPage();
    await page.addInitScript(() => Object.defineProperty(window, 'localStorage', { get() { throw new Error('Opslag geblokkeerd'); } }));
    await open(page);
    await page.locator('#tab-practice').click();
    await page.locator('[data-topic="1"]').click();
    await page.locator('#answer-form').waitFor();
  } finally {
    await blocked.close();
  }
  console.log(engine, 'bediening, model-grafiekvergelijking, oefenronde, opslag en alle werkvormen met axe.');
}

async function startupFailure(browser) {
  for (const asset of ['model.js', 'animatie-bediening.js', 'start.js']) {
    const page = await browser.newPage();
    try {
      const errors = [];
      page.on('pageerror', error => errors.push(error.message));
      const pattern = '**/' + asset;
      await page.route(pattern, route => asset === 'model.js'
        ? route.fulfill({ contentType: 'application/octet-stream', body: 'export const START = 2025;' })
        : route.abort());
      await page.goto(url.href);
      await page.getByText(/De simulatie kon niet starten/).waitFor();
      assert.equal(await page.locator('#pyramid').isVisible(), false);
      assert.equal(await page.locator('#play').isVisible(), false);
      assert.equal(await page.getByRole('tablist').isVisible(), false);
      assert.deepEqual(errors, []);
      await page.unroute(pattern);
      await page.getByRole('button', { name: 'Opnieuw laden' }).click();
      await page.locator('#pyramid').waitFor();
    } finally {
      await page.close();
    }
  }
}

(async () => {
  const engines = { chromium, webkit };
  for (const engine of process.env.BROWSER ? [process.env.BROWSER] : Object.keys(engines)) {
    const executablePath = engine === 'chromium' ? process.env.CHROMIUM_PATH : undefined;
    const browser = await engines[engine].launch({ executablePath });
    try {
      console.log(engine, browser.version());
      await matrix(browser, engine);
      await flows(browser, engine);
      await startupFailure(browser);
    } finally {
      await browser.close();
    }
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
