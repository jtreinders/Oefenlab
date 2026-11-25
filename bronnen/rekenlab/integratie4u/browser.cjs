const assert = require('node:assert/strict');
const {readFile} = require('node:fs/promises');

module.exports = async function round4u({browser, base, engine}) {
  const {Practice} = await import('../../../site/wiskunde/rekenlab/session.mjs');
  const {generate, publicQuestion} = await import('../../../site/wiskunde/rekenlab/generators.mjs');
  const {validateResult} = await import('../../../site/wiskunde/rekenhuis/results.mjs');
  const {round4uRows} = await import('./runtime.mjs');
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
      const field = id => page.locator(`[data-field="${id}"]`);
      await page.goto(url);
      await page.waitForFunction(() => !document.querySelector('#start').disabled);
      assert.equal(await page.locator('#skill option[value="rk.m.001"]').count(), 0);
      for (const {id, module} of round4uRows) {
        await page.locator('#module').selectOption(module);
        assert.equal(await page.locator(`#skill option[value="${id}"]`).count(), 1);
      }

      for (const {id, variants} of round4uRows) for (const variant of variants) {
        const practice = new Practice();
        practice.start({skillIds: [id], seed: 42, sessionId: `4u-${id}-${variant}`});
        Object.assign(practice.session.pending, {tier: 5, variant, seed: 1234});
        const question = publicQuestion(generate(practice.session.pending));
        await page.evaluate(snapshot => localStorage.setItem('rekenlab_v1', JSON.stringify(snapshot)), practice.snapshot());
        await page.goto(url + '?opgave=' + encodeURIComponent(variant));
        await page.locator('.structured-fields').waitFor();
        const answer = oplossing(question);
        if (id === 'rk.b.001') {
          assert.ok(await page.locator('.round4u th[scope="col"]').count());
          assert.ok(await page.locator('.round4u th[scope="row"]').count());
        }
        if (variant === 'uitslag') assert.ok(await page.locator('.round4u figure svg').count() >= 3);
        let eerste;
        if (mobile && variant === 'bewerking-naar-situatie') {
          await use(page.locator('#hint'));
          await page.waitForFunction(() => JSON.parse(localStorage.getItem('rekenlab_v1')).session.pending.helped);
          await use(page.locator('#check'));
          await page.locator('#next').waitFor();
          eerste = await saved();
          assert.equal(eerste.session.results[0].correct, false);
          assert.equal(eerste.session.results[0].helped, true);
        }
        for (const {id: key, kind, options} of question.data.fields) {
          const value = String(answer[key]);
          if (kind === 'enkele-keuze') {
            const radio = field(key).getByRole('radio', {name: value, exact: true});
            if (mobile) await radio.locator('..').tap();
            else await radio.press('Space');
            assert.ok(await radio.isChecked());
          } else if (options) await field(key).locator('select').selectOption(value);
          else await field(key).locator('input').fill(value.replace('.', ','));
        }
        if (variant === 'blokkenbouw') {
          const blokken = Object.values(answer).reduce((sum, n) => sum + Number(n), 0);
          assert.equal(await page.locator('.round4u .bouw-boven').count(), blokken);
          await page.reload();
          await page.locator('.structured-fields').waitFor();
          assert.equal(await page.locator('.round4u .bouw-boven').count(), blokken);
          assert.equal(await field('r1k1').locator('input').inputValue(), String(answer.r1k1));
        }
        if (variant === 'bewerking-naar-situatie') {
          await page.reload();
          await page.locator('.structured-fields').waitFor();
          assert.ok(await field('model').getByRole('radio', {name: answer.model, exact: true}).isChecked());
        }
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth && document.body.scrollWidth <= innerWidth), id + ' ' + variant);
        await use(page.locator('#check'));
        await good();
        const snapshot = await saved();
        assert.equal(snapshot.session.results.length, 1);
        if (eerste) {
          assert.deepEqual(snapshot.session.results, eerste.session.results);
          assert.deepEqual(snapshot.learner, eerste.learner);
          assert.equal(snapshot.session.improvements.length, 1);
        } else {
          assert.ok(snapshot.session.results[0].correct);
          assert.equal(snapshot.session.results[0].helped, false);
        }
        if (variant === 'gewogen-opbrengst') {
          await page.reload();
          await good();
          assert.equal((await saved()).session.results.length, 1);
        }
      }
      if (!mobile) {
        await use(page.locator('#abort'));
        await use(page.locator('#again'));
        await page.locator('#module').selectOption('C');
        await page.locator('#skill').selectOption('rk.b.001');
        await use(page.locator('#start'));
        for (let i = 1; i <= 10; i++) {
          await page.locator('#progress').filter({hasText: `Opgave ${i} van 10`}).waitFor();
          const q = publicQuestion(generate((await saved()).session.pending));
          const antwoord = oplossing(q);
          for (const {id, options} of q.data.fields) {
            if (options) await field(id).locator('select').selectOption(String(antwoord[id]));
            else await field(id).locator('input').fill(String(antwoord[id]).replace('.', ','));
          }
          await use(page.locator('#check'));
          await good();
          await use(page.locator('#next'));
        }
        const beloning = page.locator('#reward-status').filter({hasText: 'Beloning verwerkt'});
        await beloning.waitFor();
        const download = page.waitForEvent('download');
        await use(page.locator('#export'));
        const resultaat = JSON.parse(await readFile(await (await download).path(), 'utf8'));
        assert.equal(validateResult(resultaat).contractVersion, '1.0');
        assert.equal(resultaat.allTenCorrect, true);
        const munten = () => page.evaluate(() => JSON.parse(localStorage.getItem('rekenhuis_v1')).coins);
        const totaal = await munten();
        assert.ok(totaal > 25);
        await page.reload();
        await beloning.waitFor();
        assert.equal(await munten(), totaal);
      }
      assert.deepEqual(errors, []);
    } finally {
      await context.close();
    }
  }
  console.log(`PASS 4U ${engine}: veertien bronvormen, bediening, concepten en resultaat op 390/1280 px.`);
};
