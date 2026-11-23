const assert = require('node:assert/strict');
const path = require('node:path');
const {chromium} = require('playwright');

const root = path.resolve(__dirname, '../../../..');
const base = 'http://rekenlab-4q.test';
const source = '/bronnen/rekenlab/bouwronde4q/';
const fixture = `<!doctype html><html lang="nl"><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Rekenlab 4Q bronproef</title>
<link rel="stylesheet" href="/site/gedeeld/oefenlab.css">
<link rel="stylesheet" href="/site/wiskunde/rekenlab/style.css">
<link rel="stylesheet" href="${source}onderdelen.css">
<body data-vak="wiskunde"><main class="ol-wrap"><section class="ol-card">
<h2 id="prompt"></h2><div id="visual"></div>
<form id="answer-form"><div id="inputs"></div><p id="instruction"></p>
<button type="submit" class="ol-btn">Controleer</button>
<button type="button" class="ol-btn-ghost" id="reset">Opnieuw</button></form>
<div role="status" id="feedback"></div></section></main>
<script type="module">
import {statisticsExample, statisticsRows} from '${source}index.mjs';
import {mountStatistics} from '${source}onderdelen.mjs';
import {check} from '/site/wiskunde/rekenlab/check.mjs';

const key = 'rekenlab_4q_browser_fixture';
const byId = id => document.getElementById(id);
window.rows = statisticsRows;
window.fixture = (skillId, tier, variant, seed = 123, customChart = null) => {
  const q = statisticsExample(skillId, tier, variant, seed);
  const questionId = [skillId, tier, variant, seed, !!customChart].join(':');
  if (customChart) q.data.visuals = [customChart];
  let saved;
  try { saved = JSON.parse(localStorage.getItem(key)); } catch {}
  byId('prompt').textContent = q.prompt;
  byId('instruction').textContent = q.instruction;
  const component = mountStatistics(byId('visual'), byId('inputs'), q.data, {
    questionId, saved, formId: 'answer-form', instructionId: 'instruction',
    onDraft(draft) { try { localStorage.setItem(key, JSON.stringify(draft)); } catch {} },
  });
  byId('answer-form').onsubmit = event => {
    event.preventDefault();
    const result = check({...q, rules: {}}, component.answer());
    component.showFeedback(result.components);
    byId('feedback').textContent = result.feedback;
  };
  byId('reset').onclick = () => component.reset();
  window.current = {component, data: q.data};
};
const params = new URLSearchParams(location.search);
fixture(params.get('skill') || 'rk.b.021', Number(params.get('tier') || 2), params.get('form') || 'maken');
</script></body></html>`;

function axis(min, max, step, ticks, values) {
  return {
    kind: 'bars', caption: 'Aantal per kleur', min, max, step, ticks, categoryLabel: 'Kleur', valueLabel: 'Aantal',
    bars: ['Rood', 'Geel', 'Groen'].map((label, i) => ({label, value: values[i]})),
  };
}

async function checkGeometryAtExtremes(page) {
  const chart = axis(0, 6e12, 1e12, [0, 1e12, 2e12, 3e12, 4e12, 5e12, 6e12], [0, 3e12, 6e12]);
  await page.evaluate(chart => fixture('rk.b.021', 1, 'lezen', 123, chart), chart);
  assert.equal(await page.locator('.statistics-zero').count(), 1);
  assert.deepEqual(await page.locator('.statistics-bar').evaluateAll(rects =>
    rects.map(rect => [Number(rect.getAttribute('y')), Number(rect.getAttribute('height'))])),
  [[123, 93], [30, 186]]);
  assert.equal(await page.locator('svg text').filter({hasText: /^6000000000000$/}).count(), 1);
  const cut = axis(10, 60, 10, [10, 20, 30, 40, 50, 60], [10, 20, 60]);
  await page.evaluate(chart => fixture('rk.b.021', 1, 'lezen', 123, chart), cut);
  assert.equal(await page.locator('.statistics-zero').count(), 1);
  const height = Number(await page.locator('.statistics-bar').first().getAttribute('height'));
  assert(Math.abs(height - 37.2) < 1e-9);
  const wrong = axis(0, 60, 10, [0, 10, 20, 34, 40, 50, 60], [10, 30, 60]);
  await page.evaluate(chart => fixture('rk.b.021', 1, 'lezen', 123, chart), wrong);
  assert.equal(await page.locator('svg text').filter({hasText: /^34$/}).count(), 1);
  assert.equal(await page.locator('.statistics-bar').nth(1).getAttribute('y'), '123');
}

async function checkLayout(page) {
  const problems = await page.evaluate(() => {
    const issues = [];
    for (const row of rows) for (const variant of row.variants) for (let tier = 1; tier <= 5; tier++) {
      fixture(row.id, tier, variant);
      const fields = document.querySelectorAll('[data-statistics-field]');
      if (fields.length !== current.data.fields.length) issues.push([row.id, tier, variant, 'fields']);
      for (const field of fields) {
        if (field.value || !field.labels?.length || field.getBoundingClientRect().height < 44
            || field.form?.id !== 'answer-form') issues.push([row.id, tier, variant, field.dataset.statisticsField]);
      }
      const wideTable = [...document.querySelectorAll('.table-wrap')].some(table => table.scrollWidth > table.clientWidth + 1);
      if (wideTable || document.documentElement.scrollWidth > innerWidth) issues.push([row.id, tier, variant, 'overflow']);
    }
    return issues;
  });
  assert.deepEqual(problems, []);
}

async function checkInteraction(page) {
  const bar = id => page.locator(`[data-statistics-field="${id}"]`);
  await page.goto(base + '/?skill=rk.b.021&tier=2&form=maken');
  await bar('staaf1').focus();
  await page.keyboard.press('ArrowDown');
  assert.equal(await bar('staaf1').inputValue(), '0');
  let svg = page.locator('.statistics-chart');
  const target = svg.locator('[data-bar-field="staaf2"]');
  const {max} = await page.evaluate(() => current.data.visuals.at(-1));
  const bounds = await target.boundingBox();
  await target.tap({position: {x: bounds.width / 2, y: bounds.height / 2}});
  assert.equal(Number(await bar('staaf2').inputValue()), Math.round(max / 2));
  await bar('staaf2').fill('');
  await page.reload();
  assert.equal(await bar('staaf1').inputValue(), '0');
  assert.equal(await bar('staaf2').inputValue(), '');
  assert.equal(await svg.locator('.statistics-zero').count(), 1);
  assert.equal(await page.evaluate(() => current.component.answer()), 'hoogte=0;');
  await bar('staaf2').fill('geen getal');
  assert.equal(await bar('staaf2').getAttribute('aria-invalid'), 'true');
  await page.getByRole('button', {name: 'Controleer'}).click();
  assert.equal(await bar('staaf1').getAttribute('aria-invalid'), null);
  assert.equal(await bar('staaf2').getAttribute('aria-invalid'), 'true');
  await page.getByRole('button', {name: 'Opnieuw'}).click();
  assert.equal(await page.evaluate(() => current.component.answer()), ';');
  assert.equal(await svg.locator('.statistics-zero').count(), 0);

  // Een tap net naast een roosterlijn op een schaal met stap 25 houdt die exacte waarde.
  await page.goto(base + '/?skill=rk.b.021&tier=5&form=maken');
  const coarse = page.locator('[data-bar-field="staaf0"]');
  const targetPoint = await coarse.evaluate(rect => {
    const point = new DOMPoint(Number(rect.getAttribute('x')) + Number(rect.getAttribute('width')) / 2, 94)
      .matrixTransform(rect.ownerSVGElement.getScreenCTM());
    return {x: point.x, y: point.y};
  });
  await page.touchscreen.tap(targetPoint.x, targetPoint.y);
  assert.equal(await bar('staaf0').inputValue(), '100');

  await page.goto(base + '/?skill=rk.b.020&tier=3&form=omrekenen');
  const half = page.getByRole('button', {name: 'Half symbool markeren'}).first();
  await half.focus();
  await page.keyboard.press('Space');
  assert.equal(await half.getAttribute('aria-pressed'), 'true');
  assert.equal(await page.getByText('Half symbool = 2 broodjes').count(), 1);
  assert.equal(await half.locator('svg svg').getAttribute('width'), '12');
  const whole = page.getByRole('button', {name: 'Heel symbool markeren'}).first();
  assert.equal(await half.locator('path').first().getAttribute('d'),
    await whole.locator('path').first().getAttribute('d'));
  await page.reload();
  assert.equal(await half.getAttribute('aria-pressed'), 'true');

  await page.goto(base + '/?skill=rk.b.003&tier=2&form=ordenen');
  const turf = page.getByRole('textbox', {name: /Turven bij/}).first();
  await turf.fill('||');
  await turf.press('Enter');
  assert(await page.getByRole('status').textContent());
}

async function main() {
  const browser = await chromium.launch(process.env.REKENLAB_BROWSER ? {executablePath: process.env.REKENLAB_BROWSER} : {});
  try {
    for (const width of [390, 1280]) {
      const page = await browser.newPage({viewport: {width, height: 850}, hasTouch: true});
      const errors = [];
      page.on('pageerror', error => errors.push(error.message));
      await page.route('**/*', async route => {
        const url = new URL(route.request().url());
        if (url.origin !== base) {
          errors.push('Extern verzoek: ' + url.href);
          return route.abort();
        }
        if (url.pathname === '/') return route.fulfill({contentType: 'text/html', body: fixture});
        if (url.pathname === '/favicon.ico') return route.fulfill({status: 204});
        const contentType = url.pathname.endsWith('.mjs') ? 'text/javascript' : undefined;
        return route.fulfill({path: path.join(root, url.pathname), contentType});
      });
      await page.goto(base);
      await page.waitForFunction(() => !!window.current);
      await checkLayout(page);
      await checkGeometryAtExtremes(page);
      await checkInteraction(page);
      assert.deepEqual(errors, []);
      await page.close();
      console.log(`Chromium ${width}px · 40 vormen, SVG-geometrie, toetsenbord, aanraking en herladen geslaagd`);
    }
  } finally {
    await browser.close();
  }
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
