// Gebruik: node bronnen/rekenlab/tests/browser-basisuitleg.cjs (met Playwright).
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const startBrowserServer = require('./browser-server.cjs');

const base = 'http://127.0.0.1:8098';
const lab = base + '/wiskunde/rekenlab/';
const gevallen = [
  ['rk.g.003', 3, 'place-transform'],
  ['rk.g.006', 2, 'choose-rounded'],
  ['rk.g.008', 3, 'sum'],
  ['rk.g.009', 3, 'difference'],
  ['rk.g.010', 2, 'bouw-groepen'],
  ['a.mul', 4, 'context'],
  ['a.divide', 2, 'inverse'],
  ['rk.g.012', 3, 'deelproducten'],
  ['rk.g.013', 2, 'groeperen'],
  ['rk.g.014', 3, 'deelstap'],
  ['rk.g.050', 3, 'grootte-controleren'],
];

async function vulAntwoord(page, vraag, oplossing) {
  if (oplossing) {
    for (const veld of vraag.data.fields) {
      const groep = page.locator(`[data-field="${veld.id}"]`);
      const waarde = String(oplossing[veld.id]);
      if (veld.kind === 'enkele-keuze') {
        await groep.getByRole('radio', { name: waarde, exact: true }).press('Space');
      } else if (veld.options) {
        await groep.locator('select').selectOption(waarde);
      } else {
        await groep.locator('input').fill(waarde);
      }
    }
  } else if (vraag.data.options) {
    await page.locator(`[data-choice="${vraag.answer.value}"]`).press('Enter');
  } else if (vraag.data.arithmetic4j || vraag.data.foundation4m) {
    const waarden = vraag.answer.values ?? vraag.answer.parts.map(deel => deel.value);
    for (const [index, waarde] of waarden.entries()) {
      await page.locator('.ratio-value').nth(index).fill(waarde);
    }
  } else {
    await page.locator('#answer').fill(vraag.answer.values?.join(';') ?? vraag.answer.value);
  }
}

async function main() {
  const begonnen = Date.now();
  const { Practice } = await import('../../../site/wiskunde/rekenlab/session.mjs');
  const { generate, publicQuestion } = await import('../../../site/wiskunde/rekenlab/generators.mjs');
  const { uitlegPerVaardigheid } = await import('../../../site/wiskunde/rekenlab/uitleg/index.mjs');
  const orakels = {
    'rekenlab.opgaven4v': (await import('../integratie4v/orakel.mjs')).oplossing,
    'rekenlab.opgaven4t': (await import('../integratie4t/orakel.mjs')).oplossing,
  };
  const server = startBrowserServer(8098);
  let browser;
  try {
    browser = await chromium.launch({ executablePath: process.env.REKENLAB_BROWSER });
    for (const width of [390, 1280]) {
      const context = await browser.newContext({ viewport: { width, height: 900 } });
      try {
        const page = await context.newPage();
        const errors = [];
        page.on('pageerror', error => errors.push(error.message));
        page.on('response', response => {
          if (response.status() >= 400 && !response.url().endsWith('/favicon.ico')) {
            errors.push(`${response.status()} ${response.url()}`);
          }
        });
        page.on('request', request => {
          if (!request.url().startsWith(base + '/')) errors.push('Extern verzoek ' + request.url());
        });
        page.setDefaultTimeout(5000);
        await page.goto(lab + '?tab=vrij');
        await page.locator('#start').filter({ hasText: 'Probeer een losse opgave' }).waitFor();
        await page.getByRole('button', { name: 'Uitleg', exact: true }).press('Enter');
        await page.getByRole('heading', { name: 'Zo werkt het', exact: true }).waitFor();
        for (const [index, [id, tier, variant]] of gevallen.entries()) {
          const seed = 42 + index + width;
          const practice = new Practice();
          practice.start({ skillIds: [id], seed, sessionId: 'basisuitleg-' + id });
          Object.assign(practice.session.pending, { tier, variant, seed });
          const vraag = generate(practice.session.pending);
          const uitleg = uitlegPerVaardigheid.get(id);
          const orakel = orakels[vraag.generatorId];
          await page.evaluate(snapshot => localStorage.setItem('rekenlab_v1', JSON.stringify(snapshot)), practice.snapshot());
          await page.goto(lab + '?tab=uitleg&vaardigheid=' + id);
          const artikel = page.locator('#skill-explanation');
          await artikel.getByRole('heading', { name: uitleg.titel, exact: true }).waitFor();
          assert.deepEqual(await artikel.getByRole('heading', { level: 3 }).allTextContents(),
            ['Dit weet je al', 'Voorbeeld', 'Let op', 'Oefenen', 'Toepassen', 'Herhalen'], id);
          assert.deepEqual(await artikel.locator('li').allTextContents(), uitleg.stappen, id);
          assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${id} uitleg ${width}px`);
          await page.getByRole('button', { name: 'Oefenen', exact: true }).press('Enter');
          await page.locator('#prompt').waitFor();
          assert.equal(await page.locator('#skill').inputValue(), id);
          const prompt = await page.locator('#prompt').textContent();
          await page.locator('#hint').press('Enter');
          await page.locator('#feedback').filter({ hasText: /^! .+/ }).waitFor();
          await vulAntwoord(page, vraag, orakel?.(publicQuestion(vraag)));
          await page.getByRole('button', { name: 'Uitleg', exact: true }).press('Enter');
          await artikel.waitFor();
          await page.getByRole('button', { name: 'Oefenen', exact: true }).press('Enter');
          assert.equal(await page.locator('#prompt').textContent(), prompt);
          await page.locator('#check').press('Enter');
          const feedback = page.locator('#feedback');
          await feedback.filter({ hasText: '✓ Goed' }).waitFor().catch(async error => {
            throw new Error(`${id} ${width}px: ${await feedback.textContent()}`, { cause: error });
          });
          assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${id} opgave ${width}px`);
          await page.locator('#next').press('Enter');
          await page.locator('#progress').filter({ hasText: 'Opgave 2 van 10' }).waitFor();
          console.log(`PASS ${id} ${variant} ${width}px`);
        }
        assert.deepEqual(errors, []);
      } finally {
        await context.close();
      }
    }
  } finally {
    await browser?.close();
    server.kill();
  }
  console.log(`PASS basisuitleg en leerlingroute in ${((Date.now() - begonnen) / 1000).toFixed(1)} s`);
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
