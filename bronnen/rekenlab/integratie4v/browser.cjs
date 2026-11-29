const assert = require('node:assert/strict');

module.exports = async function round4v({browser, base, engine}) {
  const {Practice} = await import('../../../site/wiskunde/rekenlab/session.mjs');
  const {generate, publicQuestion} = await import('../../../site/wiskunde/rekenlab/generators.mjs');
  const {round4vRows} = await import('./runtime.mjs');
  const {oplossing} = await import('./orakel.mjs');
  const url = base + '/wiskunde/rekenlab/';

  for (const width of [390, 1280]) {
    const mobile = width === 390;
    const context = await browser.newContext({viewport: {width, height: 900}, hasTouch: mobile, isMobile: mobile});
    try {
      const page = await context.newPage();
      page.setDefaultTimeout(8000);
      const errors = [];
      page.on('pageerror', error => errors.push(error.message));
      page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
      page.on('response', response => {
        if (response.status() >= 400 && !response.url().endsWith('favicon.ico')) errors.push(response.url());
      });
      const saved = () => page.evaluate(() => JSON.parse(localStorage.getItem('rekenlab_v1')));
      const use = locator => mobile ? locator.tap() : locator.press('Enter');
      const good = () => page.locator('#feedback').filter({hasText: '✓ Goed'}).waitFor();
      const field = id => page.locator(`[data-field="${id}"] :is(input,select)`);
      await page.goto(url, {waitUntil: 'domcontentloaded'});
      // De worker kan klaar zijn terwijl Chromium geen animatieframes levert.
      await page.waitForFunction(() => !document.querySelector('#start').disabled, undefined, {polling: 50})
        .catch(async cause => {
          const status = await page.locator('#storage').textContent({timeout: 1000}).catch(() => 'onbekend');
          throw new Error(`4V ${engine} ${width}px kon niet starten. Opslagmelding: ${status}. Browserfouten: ${errors.join(', ') || 'geen'}.`, {cause});
        });

      for (const {id, variants} of round4vRows) for (const variant of variants) {
        const practice = new Practice();
        practice.start({skillIds: [id], seed: 42, sessionId: `4v-${id}-${variant}`});
        Object.assign(practice.session.pending, {tier: 5, variant, seed: 1234});
        const question = publicQuestion(generate(practice.session.pending));
        await page.evaluate(snapshot => localStorage.setItem('rekenlab_v1', JSON.stringify(snapshot)), practice.snapshot());
        await page.goto(url + '?proef=' + encodeURIComponent(variant), {waitUntil: 'domcontentloaded'});
        await page.locator('.round4v').waitFor();
        const answer = oplossing(question);
        for (const {id: key, options} of question.data.fields) {
          const value = String(answer[key]);
          if (options) await field(key).selectOption(value);
          else await field(key).fill(value.replace('.', ','));
        }
        if (id === 'rk.g.010') {
          assert.equal(await page.locator('.round4v .groepje').count(), answer.groepen);
          assert.equal(await page.locator('.round4v .groepje span').count(), answer.totaal);
          await page.reload();
          await page.locator('.round4v').waitFor();
          assert.equal(await field('groepen').inputValue(), String(answer.groepen));
          assert.equal(await page.locator('.round4v .groepje span').count(), answer.totaal);
        }
        if (id === 'rk.m.033') assert.match(await page.locator('.round4v').innerText(), /Noord wijst naar/);
        if (id === 'rk.b.006') assert.match(await page.locator('.round4v').innerText(), /van onder naar boven/);
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth && document.body.scrollWidth <= innerWidth),
          id + ' ' + variant);
        await use(page.locator('#check'));
        await good();
        const snapshot = await saved();
        assert.equal(snapshot.session.results.length, 1);
        assert.ok(snapshot.session.results[0].correct);
        assert.equal(snapshot.session.results[0].helped, false);
      }
      assert.deepEqual(errors, []);
    } finally {
      await context.close();
    }
  }
  console.log(`PASS 4V ${engine}: zestien bronvormen, bediening, concepten en bewijs op 390/1280 px.`);
};
