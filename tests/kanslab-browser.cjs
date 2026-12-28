// Gebruik: BASE_URL=http://127.0.0.1:8768 node tests/kanslab-browser.cjs
// Nodig: Playwright, axe-core en Chromium/WebKit. Zie het ontwikkelplan voor installatie.
'use strict';

const assert = require('node:assert/strict');
const {mkdirSync} = require('node:fs');
const {join} = require('node:path');
const {chromium, webkit} = require('playwright');
const {AxeBuilder} = require('@axe-core/playwright');
const M = require('../site/wiskunde/kanslab/model.js');

const engines = (process.env.KANSLAB_BROWSERS || 'chromium,webkit').split(',');
const base = process.env.BASE_URL || 'http://127.0.0.1:8768';
const screenshots = process.env.KANSLAB_SCREENSHOTS;
if (screenshots) mkdirSync(screenshots, {recursive: true});
const names = {coin: 'Kop of munt', dice: 'Dobbelstenen', galton: 'Galtonbord'};
const counter = (page, count, total) => page.waitForFunction(([done, n]) => {
  const value = document.querySelector('#counter').textContent.replace(/\D/g, '');
  return value === String(done) + String(n);
}, [count, total]);
const counts = page => page.locator('#result-table tr[data-count]').evaluateAll(rows => rows.map(row => Number(row.dataset.count)));
const button = (page, name) => page.getByRole('button', {name, exact: true});

async function openPage(browser, options = {}) {
  const context = await browser.newContext(options);
  const page = await context.newPage();
  const errors = [], external = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => {
    if (message.type() === 'error') errors.push(message.text());
  });
  page.on('requestfailed', request => errors.push(request.failure().errorText + ' ' + request.url()));
  page.on('request', request => {
    if (!request.url().startsWith(base + '/')) external.push(request.url());
  });
  page.on('response', response => {
    if (response.status() >= 400) errors.push(response.status() + ' ' + response.url());
  });
  await page.goto(base + '/wiskunde/kanslab/');
  assert.equal(await page.getByRole('tab', {selected: true}).textContent(), 'Vrij proberen');
  return {page, errors, external};
}

async function closePage({page, errors, external}) {
  assert.deepEqual(errors, [], 'Console- of laadfout');
  assert.deepEqual(external, [], 'Externe verzoeken');
  await page.context().close();
}

async function noOverflow(page) {
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
    'Horizontale overloop op ' + page.viewportSize().width + ' px');
}

async function seeded(page, seed) {
  await page.evaluate(value => { Math.random = Kansmodel.toevalMetZaad(value); }, seed);
}

async function accessibility(page) {
  const result = await new AxeBuilder({page}).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
  assert.deepEqual(result.violations.map(v => [v.id, v.nodes.map(n => n.target)]), []);
}

async function capture(page, engine, name) {
  if (!screenshots || engine !== 'chromium') return;
  await page.evaluate(() => { document.activeElement.blur(); window.scrollTo(0, 0); });
  await page.screenshot({path: join(screenshots, name + '.png'), fullPage: true});
}

async function animatedAndState(browser, engine) {
  const check = await openPage(browser, {viewport: {width: 1280, height: 1000}});
  const {page} = check;
  const activeTab = page.getByRole('tab', {name: 'Vrij proberen'});
  await activeTab.focus();
  await page.keyboard.press('ArrowLeft');
  assert.equal(await page.getByRole('tab', {selected: true}).textContent(), 'Oefenen');
  await page.keyboard.press('ArrowRight');
  assert.equal(await activeTab.getAttribute('aria-selected'), 'true');
  await page.locator('#experiment').selectOption('galton');
  await page.locator('#rows').selectOption('5');
  await page.locator('#n').selectOption('10');
  await page.locator('#speed').selectOption('0.5');
  await page.locator('#p').focus();
  await page.keyboard.press('ArrowRight');
  assert.equal(await page.locator('#p').inputValue(), '55');
  await page.locator('summary').filter({hasText: 'Noteer je voorspelling'}).click();
  await page.locator('#prediction').fill('Meer balletjes rechts');
  await seeded(page, 138);
  await button(page, 'Start').focus();
  await page.keyboard.press('Enter');
  const ball = page.locator('#mechanism [data-ball]');
  await page.waitForFunction(() => Number(document.querySelector('[data-ball]').getAttribute('cy')) > 50);
  await page.keyboard.press('Enter'); // Focus staat op Pauze.
  const pausedY = await ball.getAttribute('cy');
  await page.waitForTimeout(200);
  assert.equal(await ball.getAttribute('cy'), pausedY);
  assert.equal(await page.locator('#counter').textContent(), '0 / 10');
  assert.match(await page.locator('#status').textContent(), /Gepauzeerd/);
  await page.getByRole('tab', {name: 'Uitleg'}).click();
  const lessonVisuals = ['[data-coin]', '[data-eyes]', '.graph', 'table', '.trace', '.trace', '.pairs', '[data-ball]'];
  for (const [index, selector] of lessonVisuals.entries()) {
    await page.locator('#uitleg [data-step]').nth(index).click();
    assert.equal(await page.locator('#uitleg [aria-current=step]').getAttribute('data-step'), String(index));
    assert.ok(await page.locator('#uitleg .viewer-card ' + selector).first().isVisible());
  }
  assert.match(await page.locator('#uitleg .caption').textContent(), /tien routes/);
  assert.equal(await page.locator('#uitleg .graph .theory').count(), 6);
  await capture(page, engine, 'desktop-uitleg');
  await page.locator('#uitleg [data-step]').last().focus();
  await page.keyboard.press('ArrowLeft');
  assert.equal(await page.locator('#uitleg .pairs td.seven').count(), 6);
  await accessibility(page);
  await activeTab.click();
  assert.equal(await page.locator('#p').inputValue(), '55');
  assert.equal(await page.locator('#rows').inputValue(), '5');
  assert.equal(await page.locator('#speed').inputValue(), '0.5');
  assert.equal(await page.locator('#prediction').inputValue(), 'Meer balletjes rechts');
  assert.equal(await ball.getAttribute('cy'), pausedY);
  await button(page, 'Afspelen').focus();
  await page.keyboard.press('Enter');
  await counter(page, 1, 10);
  await button(page, 'Pauzeren').click();
  const reference = M.simulate('galton', {p: 55, rows: 5, n: 1}, M.toevalMetZaad(138));
  assert.deepEqual(await counts(page), reference.counts);
  const pathText = reference.laatste.rechts.map(v => v ? 'R' : 'L').join(' · ');
  assert.match(await page.locator('#last-result').textContent(), new RegExp(pathText + ' → vak ' + reference.laatste.index));
  assert.ok(Number(await page.locator('[data-fill]').nth(reference.laatste.index).getAttribute('height')) > 0);
  assert.equal(await page.locator('#distribution .theory').count(), 6);
  assert.ok(Number(await page.locator('#distribution .observed').nth(reference.laatste.index).getAttribute('height')) > 0);
  await accessibility(page);

  await page.locator('#experiment').selectOption('dice');
  await page.locator('#n').selectOption('10');
  await page.locator('#k').selectOption('3');
  await page.locator('#speed').selectOption('2');
  await seeded(page, 763);
  await button(page, 'Start').click();
  await page.waitForFunction(() => document.querySelector('[data-eyes]').dataset.face === 'rolling');
  await counter(page, 1, 10);
  await button(page, 'Pauzeren').click();
  const dice = M.simulate('dice', {k: 3, n: 1}, M.toevalMetZaad(763));
  assert.deepEqual(await counts(page), dice.counts);
  assert.equal(await page.locator('#distribution .theory').count(), 16);
  assert.ok(Number(await page.locator('#distribution .observed').nth(dice.laatste.index).getAttribute('height')) > 0);
  assert.equal(await page.locator('#last-result').textContent(), 'Laatste uitkomst · ' + dice.laatste.ogen.join(' + ') + ' = ' + M.som(dice.laatste.ogen));
  await page.locator('#motion').selectOption('fast');
  await button(page, 'Afspelen').click();
  await counter(page, 10, 10);
  assert.deepEqual(await page.locator('[data-eyes]').evaluateAll(eyes => eyes.map(die => die.querySelectorAll('.pip').length)),
    M.simulate('dice', {k: 3, n: 10}, M.toevalMetZaad(763)).laatste.ogen);

  await page.locator('#experiment').selectOption('coin');
  await page.locator('#n').selectOption('10');
  await seeded(page, 8);
  await button(page, 'Start').click();
  await page.waitForFunction(() => !document.querySelector('[data-coin]').getAttribute('transform').endsWith('scale(1 1)'));
  await counter(page, 10, 10);
  const coin = M.simulate('coin', {n: 10, p: 50}, M.toevalMetZaad(8));
  assert.deepEqual(await counts(page), coin.counts);
  assert.equal(await page.locator('[data-coin] text').textContent(), coin.laatste.index ? 'Kop' : 'Munt');
  await button(page, 'Herhaal proef').click();
  await button(page, 'Opnieuw').click();
  await counter(page, 0, 10);
  await page.locator('#experiment').selectOption('galton');
  assert.equal(await page.locator('#p').inputValue(), '55');
  assert.equal(await page.locator('#counter').textContent(), '1 / 10');
  await closePage(check);
}

async function exercise(browser, engine) {
  const check = await openPage(browser, {viewport: {width: 390, height: 844}});
  const {page} = check;
  await page.getByRole('tab', {name: 'Oefenen'}).click();
  await page.locator('#level').selectOption('havo');
  await seeded(page, 344);
  const round = await page.evaluate(() => Kansvragen.maakRonde('coin', 'havo', Math.floor(Math.random() * 2 ** 32)));
  await seeded(page, 344);
  await page.locator('#start-coin').click();
  await noOverflow(page);
  await page.locator('#answer').fill(String(round[0].answer));
  await page.getByRole('tab', {name: 'Uitleg'}).click();
  await page.getByRole('tab', {name: 'Oefenen'}).click();
  assert.equal(await page.locator('#answer').inputValue(), String(round[0].answer));
  await page.locator('#answer').press('Enter');
  assert.match(await page.locator('#feedback').textContent(), /Goed!/);
  await page.getByRole('tab', {name: 'Vrij proberen'}).click();
  await page.getByRole('tab', {name: 'Oefenen'}).click();
  assert.match(await page.locator('#feedback').textContent(), /Goed!/);
  await button(page, 'Volgende vraag →').click();
  for (let i = 1; i < round.length; i++) {
    const q = round[i];
    if (i === 2) {
      assert.match(await page.locator('#oefen .sup').textContent(), /Minder hulp/);
      await button(page, 'Hint').click();
      await page.getByRole('tab', {name: 'Vrij proberen'}).click();
      await page.getByRole('tab', {name: 'Oefenen'}).click();
      assert.match(await page.locator('#oefen .hand').textContent(), /Vergelijk de aantallen/);
    }
    if (q.after) {
      assert.equal(await page.locator('#oefen .graph').count(), 0);
      await button(page, 'Controleer').click();
      assert.equal(await page.locator('#oefen .graph').count(), 0);
      await page.locator('#oefen [name=answer]').nth((q.answer + 1) % q.options.length).check();
      await button(page, 'Controleer').click();
      assert.match(await page.locator('#feedback').textContent(), /Niet goed/);
      assert.equal(await page.locator('#oefen .graph').count(), 1);
      await capture(page, engine, 'mobiel-oefenen-feedback');
      await button(page, 'Opnieuw').click();
      await accessibility(page);
    }
    if (q.options) await page.locator('#oefen [name=answer]').nth(q.answer).check();
    else await page.locator('#answer').fill(String(q.answer).replace('.', ','));
    await button(page, 'Controleer').click();
    assert.match(await page.locator('#feedback').textContent(), /Goed!/);
    await button(page, i === 9 ? 'Bekijk je resultaat' : 'Volgende vraag →').click();
  }
  assert.match(await page.locator('#oefen').textContent(), /Onderdeel beheerst/);
  assert.equal(await page.locator('#oefen .sumgrid b').first().textContent(), '9');
  await page.reload();
  await page.getByRole('tab', {name: 'Oefenen'}).click();
  await page.locator('#level').selectOption('havo');
  assert.match(await page.locator('#start-coin + span').textContent(), /Beheerst · 9/);
  await page.locator('#level').selectOption('vmbo');
  assert.match(await page.locator('#start-coin + span').textContent(), /Nog niet gedaan/);
  await closePage(check);
}

async function fastAndScreenshots(browser, engine) {
  for (const [device, viewport] of Object.entries({desktop: {width: 1280, height: 1000}, mobiel: {width: 390, height: 844}})) {
    const check = await openPage(browser, {viewport, reducedMotion: device === 'mobiel' ? 'reduce' : 'no-preference'});
    const {page} = check;
    for (const [exp, settings] of [['coin', {p: 50}], ['dice', {k: 2}], ['galton', {p: 50, rows: 8}]]) {
      await page.locator('#experiment').selectOption(exp);
      await page.locator('#n').selectOption('10000');
      if (device === 'desktop') await page.locator('#motion').selectOption('fast');
      else {
        assert.match(await page.locator('#motion-note').textContent(), /Verminderde beweging/);
        assert.equal(await page.locator('#speed').isDisabled(), true);
      }
      await seeded(page, 777);
      await page.evaluate(() => {
        const timing = window.kanslabTestTiming = {frames: 0, largestGap: 0};
        let lastFrame = performance.now();
        function measure() {
          const now = performance.now();
          timing.frames++;
          timing.largestGap = Math.max(timing.largestGap, now - lastFrame);
          lastFrame = now;
          if (!document.querySelector('#again').disabled) return;
          requestAnimationFrame(measure);
        }
        requestAnimationFrame(measure);
      });
      const start = performance.now();
      await button(page, 'Start').click();
      await counter(page, 10000, 10000);
      const ms = Math.round(performance.now() - start);
      const {frames, largestGap} = await page.evaluate(() => window.kanslabTestTiming);
      assert.ok(frames >= 20, exp + ' blokkeerde tussentijdse schermupdates');
      assert.ok(largestGap < 250, exp + ' onderbrak schermupdates ' + Math.round(largestGap) + ' ms');
      assert.ok(ms < 5000, exp + ' te traag: ' + ms + ' ms');
      assert.deepEqual(await counts(page), M.simulate(exp, {...settings, n: 10000}, M.toevalMetZaad(777)).counts);
      assert.equal(await page.locator('#viewer-title').textContent(), names[exp]);
      await noOverflow(page);
      await accessibility(page);
      await capture(page, engine, device + '-' + exp);
      console.log(engine, device, exp, '10.000 ·', ms, 'ms · grootste frameafstand', Math.round(largestGap), 'ms');
    }
    await closePage(check);
  }
}

async function limitsAndNavigation(browser) {
  const check = await openPage(browser, {viewport: {width: 1280, height: 1000}, reducedMotion: 'reduce'});
  const {page} = check;
  await page.locator('#p').fill('75');
  for (const n of [100, 1000]) {
    await page.locator('#n').selectOption(String(n));
    await seeded(page, 190);
    await button(page, 'Start').click();
    await counter(page, n, n);
    assert.deepEqual(await counts(page), M.simulate('coin', {n, p: 75}, M.toevalMetZaad(190)).counts);
    assert.equal(await page.locator('#distribution .reference').getAttribute('y1'), '50.75');
    assert.match(await page.locator('#distribution .graph').getAttribute('aria-label'), /Theoretische kans 75%/);
  }
  await page.locator('#experiment').selectOption('dice');
  await page.locator('#k').selectOption('1');
  await page.locator('#n').selectOption('10');
  await seeded(page, 190);
  await button(page, 'Start').click();
  await counter(page, 10, 10);
  assert.deepEqual(await counts(page), M.simulate('dice', {n: 10, k: 1}, M.toevalMetZaad(190)).counts);
  assert.equal(await page.locator('#mechanism [data-eyes]').count(), 1);
  assert.equal(await page.locator('#distribution .theory').count(), 6);

  await page.getByRole('link', {name: 'Terug naar Wiskunde'}).click();
  await page.waitForURL(base + '/index.html#vak-wiskunde');
  await page.locator('#q').fill('Kanslab');
  const card = page.getByRole('region', {name: 'Wiskunde', exact: true})
    .getByRole('article').filter({hasText: 'Kanslab'});
  assert.match(await card.textContent(), /Proefversie/);
  assert.match(await card.textContent(), /vmbo-TL klas 2–4 en havo\/vwo onderbouw/);
  for (const school of ['vmbo', 'havo/vwo']) {
    await page.locator('#level').selectOption(school);
    await page.locator('#bouw').selectOption('onderbouw');
    assert.equal(await card.count(), 1);
  }
  await page.locator('#level').selectOption('vmbo');
  await page.locator('#bouw').selectOption('bovenbouw');
  const image = card.locator('img');
  await image.scrollIntoViewIfNeeded();
  await page.waitForFunction(() => document.querySelector('img[src="img/kanslab.jpg"]')?.naturalWidth === 480);
  assert.equal(await image.evaluate(img => img.naturalHeight), 240);
  await card.getByRole('link', {name: 'Kanslab', exact: true}).click();
  await page.waitForURL(base + '/wiskunde/kanslab/index.html');
  assert.equal(await page.getByRole('heading', {level: 1}).count(), 1);
  await closePage(check);
}

async function mobileFocus(browser) {
  const check = await openPage(browser, {viewport: {width: 390, height: 844}, hasTouch: true});
  const {page} = check;
  await page.locator('#experiment').selectOption('galton');
  await page.locator('#rows').selectOption('12');
  await page.getByRole('tab', {name: 'Vrij proberen'}).focus();
  const visited = [];
  for (let i = 0; i < 12; i++) {
    await page.keyboard.press('Tab');
    const position = await page.evaluate(async () => {
      await new Promise(resolve => requestAnimationFrame(resolve));
      const target = document.activeElement;
      const r = target.getBoundingClientRect();
      const viewer = document.querySelector('#vrij .viewer-card').getBoundingClientRect();
      return {id: target.id, inControls: Boolean(target.closest('#vrij .left')), top: r.top,
        bottom: r.bottom, covered: r.top < viewer.bottom && r.bottom > viewer.top, limit: innerHeight};
    });
    if (!position.inControls) continue;
    visited.push(position.id);
    assert.ok(!position.covered && position.top >= 0 && position.bottom <= position.limit,
      'Toetsenbordfocus buiten beeld: ' + JSON.stringify(position));
  }
  for (const id of ['experiment', 'rows', 'p', 'speed', 'run']) assert.ok(visited.includes(id), 'Geen tabstop voor ' + id);
  await closePage(check);
}

async function otherWidths(browser) {
  for (const width of [768, 1024, 1920]) {
    const check = await openPage(browser, {viewport: {width, height: 900}});
    const {page} = check;
    await page.locator('#experiment').selectOption('galton');
    await page.locator('#rows').selectOption('12');
    await noOverflow(page);
    for (const name of ['Oefenen', 'Uitleg']) {
      await page.getByRole('tab', {name}).click();
      await noOverflow(page);
    }
    await closePage(check);
  }
}

(async () => {
  for (const engine of engines) {
    const type = {chromium, webkit}[engine];
    const options = engine === 'chromium' && process.env.KANSLAB_CHROMIUM
      ? {executablePath: process.env.KANSLAB_CHROMIUM} : {};
    const browser = await type.launch(options);
    try {
      console.log(engine, browser.version());
      await animatedAndState(browser, engine);
      await exercise(browser, engine);
      await limitsAndNavigation(browser);
      await fastAndScreenshots(browser, engine);
      await mobileFocus(browser);
      await otherWidths(browser);
      console.log(engine, 'alle browsercontroles geslaagd');
    } finally { await browser.close(); }
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
