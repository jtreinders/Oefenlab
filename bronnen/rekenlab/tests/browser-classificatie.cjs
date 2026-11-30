const assert = require('node:assert/strict');
const fs = require('node:fs/promises');

module.exports = async function classification({ browser, base, engine }) {
  const { generate, publicQuestion } = await import('../../../site/wiskunde/rekenlab/generators.mjs');
  const { Practice } = await import('../../../site/wiskunde/rekenlab/session.mjs');
  const { validateResult } = await import('../../../site/wiskunde/rekenhuis/results.mjs');
  const { meta } = await import('../bouwronde4p/rk-m-025.mjs');
  const { classificatieAntwoord, kenmerken } = await import('../bouwronde4p/tests/classificatie-orakel.mjs');
  const url = `${base}/wiskunde/rekenlab/`;
  const { id } = meta;
  let serial = 0;

  for (const width of [390, 1280]) {
    const mobile = width === 390;
    const context = await browser.newContext({ viewport: { width, height: 860 }, hasTouch: mobile, isMobile: mobile });
    try {
      const page = await context.newPage();
      const geometry = page.locator('.rekenlab-geometry');
      const control = key => page.locator(`[data-field="${key}"] :is(input,select)`);
      const use = locator => mobile ? locator.tap() : locator.press('Enter');
      const saved = () => page.evaluate(() => JSON.parse(localStorage.getItem('rekenlab_v1')));
      const feedback = text => page.locator('#feedback').filter({ hasText: text }).waitFor();
      const errors = [];
      let audit = false;
      page.on('pageerror', error => errors.push(error.message));
      page.on('response', response => {
        if (audit && response.request().resourceType() === 'xhr' && response.url() === new URL('lettertypen.css', url).href) return;
        if (response.status() >= 400 && !response.url().endsWith('favicon.ico')) errors.push(response.url());
      });
      page.on('request', request => {
        if (!request.url().startsWith(base + '/') && !/^(data|blob):/.test(request.url())) errors.push(request.url());
      });

      async function fixture(tier, variant) {
        const practice = new Practice();
        practice.start({ skillIds: [id], sessionId: `classificatie-browser-${++serial}`, seed: 42 });
        Object.assign(practice.session.pending, { tier, variant, seed: 42 });
        await page.evaluate(snapshot => localStorage.setItem('rekenlab_v1', JSON.stringify(snapshot)), practice.snapshot());
        await page.goto(url + '?proef=' + serial, { waitUntil: 'domcontentloaded' });
        await geometry.waitFor();
        assert.deepEqual((await saved()).session.pending, practice.session.pending);
        return publicQuestion(generate(practice.session.pending));
      }

      async function solve(q) {
        const vorm = meta.tiers[q.tier - 1][q.variant === 'vorm-a' ? 0 : 1].naam;
        const points = await geometry.locator('polygon.vlak').evaluateAll(polygons => polygons.map(polygon =>
          polygon.getAttribute('points').trim().split(/\s+/).map(point => point.split(',').map(Number))));
        const original = q.data.geometry.panels;
        assert.equal(points.length, original.length);
        const panels = original.map((panel, i) => ({ ...panel, punten: points[i] }));
        assert.deepEqual(panels.map(panel => kenmerken(panel.punten)), original.map(panel => kenmerken(panel.punten)));
        return classificatieAntwoord(panels, vorm, q.prompt);
      }

      async function toggle(box) {
        if (mobile) await box.locator('..').tap();
        else {
          await box.focus();
          await page.keyboard.press('Shift+Tab');
          await page.keyboard.press('Tab');
          assert.ok(await box.evaluate(input => input.matches(':focus-visible')));
          await page.keyboard.press('Space');
        }
      }

      async function fill(q) {
        const answers = await solve(q);
        for (const field of q.data.fields) {
          const input = control(field.id);
          const value = answers[field.id];
          if (field.kind === 'selectie') {
            for (const option of field.options) {
              const box = input.and(page.getByRole('checkbox', { name: option, exact: true }));
              if (await box.isChecked() !== value.includes(option)) await toggle(box);
              assert.equal(await box.isChecked(), value.includes(option));
            }
          } else if (field.kind === 'keuze') await input.selectOption(String(value));
          else await input.fill(String(value));
        }
      }

      async function auditFields() {
        if (!process.env.REKENLAB_4R_AXE) return;
        await page.addScriptTag({ path: require.resolve('axe-core/axe.min.js') });
        audit = true;
        const violations = await page.evaluate(async () => (await axe.run({ include: ['.rekenlab-geometry', '#inputs'] }, {
          runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'] }
        })).violations.map(({ id, nodes }) => [id, nodes.map(node => node.target)]));
        audit = false;
        assert.deepEqual(violations, []);
      }

      await page.goto(url);
      await page.waitForFunction(() => !document.querySelector('#start').disabled);
      for (let tier = 1; tier <= 5; tier++) for (const variant of ['vorm-a', 'vorm-b']) {
        const q = await fixture(tier, variant);
        assert.equal(await page.locator('#prompt').innerText(), q.prompt);
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
        assert.equal(await geometry.getByRole('img', { name: /Meetkundige figuur/ }).count(), q.data.geometry.panels.length);
        if (tier === 4 && variant === 'vorm-a') {
          for (const name of ['Draai figuur', 'Spiegel figuur']) {
            const polygon = geometry.locator('polygon.vlak');
            const before = await polygon.getAttribute('points');
            await use(geometry.getByRole('button', { name }));
            assert.notEqual(await polygon.getAttribute('points'), before);
          }
          await auditFields();
        }
        await fill(q);
        await use(page.locator('#check'));
        await feedback('✓ Goed');
        assert.equal((await saved()).session.results[0].helped, false);
      }

      const q = await fixture(4, 'vorm-a');
      const square = page.getByRole('checkbox', { name: 'vierkant', exact: true });
      await toggle(square);
      await page.reload();
      await geometry.waitFor();
      assert.equal(await square.isChecked(), true);
      const summary = geometry.locator('summary');
      assert.match(await page.locator(`#${await summary.getAttribute('aria-describedby')}`).textContent(), /met hulp/);
      await use(summary);
      await page.waitForFunction(() => JSON.parse(localStorage.getItem('rekenlab_v1')).session.pending.helped);
      assert.match(await summary.locator('..').innerText(), /Lengte.*vakjes.*Opening/s);
      assert.doesNotMatch(await summary.locator('..').innerText(), /rechthoek|ruit|trapezium/i);
      await page.reload();
      await geometry.waitFor();
      assert.equal((await saved()).session.pending.helped, true);
      for (let hint = 0; hint < 3; hint++) {
        const text = await page.locator('#feedback').textContent();
        await use(page.locator('#hint'));
        await page.waitForFunction(previous => document.querySelector('#feedback').textContent !== previous, text);
      }
      await use(page.locator('#check'));
      const guidance = page.locator('#structured-feedback-namen').filter({ hasText: 'Meer dan één naam kan kloppen.' });
      await guidance.waitFor();
      const first = (await saved()).session.results[0];
      assert.equal(first.helped, true);
      assert.equal(first.correct, false);
      await page.reload();
      await guidance.waitFor();
      assert.equal(await page.locator('#progress').innerText(), 'Opgave 1 van 10');
      assert.equal(await square.getAttribute('aria-invalid'), 'true');
      await fill(q);
      await use(page.locator('#check'));
      await feedback('✓ Goed');
      await feedback('Uitleg: Vier rechte hoeken');
      let session = (await saved()).session;
      assert.deepEqual(session.results, [first]);
      assert.equal(session.improvements.length, 1);

      await page.evaluate(() => localStorage.removeItem('rekenlab_v1'));
      await page.reload();
      await page.waitForFunction(() => !document.querySelector('#start').disabled);
      await page.getByLabel('Module').selectOption('M');
      await page.locator('#skill').selectOption(id);
      await use(page.locator('#start'));
      for (let index = 1; index <= 10; index++) {
        await page.locator('#progress').filter({ hasText: `Opgave ${index} van 10` }).waitFor();
        session = (await saved()).session;
        assert.equal(session.pending.skillId, id);
        if (index === 5) {
          await page.reload();
          await geometry.waitFor();
          assert.deepEqual((await saved()).session, session);
        }
        await fill(publicQuestion(generate(session.pending)));
        await use(page.locator('#check'));
        await feedback('✓ Goed');
        await use(page.locator('#next'));
      }
      await page.locator('#result').waitFor();
      await page.locator('#reward-status').filter({ hasText: 'Beloning verwerkt' }).waitFor();
      assert.equal(await page.locator('#result-list li').count(), 10);
      const download = page.waitForEvent('download');
      await use(page.locator('#export'));
      const result = JSON.parse(await fs.readFile(await (await download).path(), 'utf8'));
      assert.equal(validateResult(result).contractVersion, '1.0');
      assert.equal(result.allTenCorrect, true);
      const rewards = () => page.evaluate(() => JSON.parse(localStorage.getItem('rekenhuis_v1')));
      const rewarded = await rewards();
      await page.reload();
      await page.locator('#reward-status').filter({ hasText: 'al verwerkt' }).waitFor();
      assert.deepEqual(await rewards(), rewarded);
      assert.deepEqual(errors, []);
      console.log(`PASS rk.m.025 ${engine} ${width}px: tien vormen, bediening, hulp, hervatten, verbetering en resultaat 1.0`);
    } finally {
      await context.close();
    }
  }
};
