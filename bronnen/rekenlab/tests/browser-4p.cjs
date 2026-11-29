const assert = require('node:assert/strict');

module.exports = async function round4p({ browser, base, engine }) {
  const { generate } = await import('../../../site/wiskunde/rekenlab/generators.mjs');
  const { Practice } = await import('../../../site/wiskunde/rekenlab/session.mjs');
  const { answerFor } = await import('../historie/baseline.mjs');
  const { geometryIds } = await import('../../../site/wiskunde/rekenlab/meetkunde4p/runtime.mjs');

  for (const width of [390, 1280]) {
    const mobile = width === 390;
    const context = await browser.newContext({ viewport: { width, height: 860 }, hasTouch: mobile, isMobile: mobile });
    try {
      const page = await context.newPage();
      const path = base + '/wiskunde/rekenlab/';
      const errors = [];
      let auditActive = false;
      page.on('pageerror', error => errors.push(error.message));
      page.on('response', response => {
        if (auditActive && response.request().resourceType() === 'xhr' && response.url() === new URL('lettertypen.css', path).href) return;
        if (response.status() >= 400 && !response.url().endsWith('favicon.ico')) errors.push(response.url());
      });
      const saved = () => page.evaluate(() => JSON.parse(localStorage.getItem('rekenlab_v1')));
      const control = id => page.locator(`[data-field="${id}"] :is(input,select)`);
      const feedback = text => page.locator('#feedback').filter({ hasText: text }).waitFor();
      const submit = () => page.locator('#check').press('Enter');
      const geometry = page.locator('.rekenlab-geometry');

      async function fixture(skillId, tier, variant, seed = 42) {
        const practice = new Practice();
        practice.start({ skillIds: [skillId], seed });
        Object.assign(practice.session.pending, { tier, variant, seed });
        await page.evaluate(snapshot => localStorage.setItem('rekenlab_v1', JSON.stringify(snapshot)), practice.snapshot());
        const fixtureId = encodeURIComponent([skillId, tier, variant, seed].join('-'));
        await page.goto(path + '?proef=' + fixtureId, { waitUntil: 'domcontentloaded' });
        await geometry.waitFor();
        return generate(practice.session.pending);
      }

      await page.goto(path);
      await page.waitForFunction(() => !document.querySelector('#start').disabled);
      await page.locator('#module').selectOption('M');
      for (const id of geometryIds) assert.equal(await page.locator(`#skill option[value="${id}"]`).count(), 1);
      const cases = [
        ['rk.m.011', 4, 'vorm-a', 5], ['rk.m.012', 3, 'vorm-a'],
        ['rk.m.026', 2, 'vorm-a'], ['rk.m.026', 4, 'vorm-b']
      ];
      for (const [id, tier, variant, seed] of cases) {
        const q = await fixture(id, tier, variant, seed);
        const answers = answerFor(q);
        assert.equal(await geometry.locator('svg').count(), q.data.geometry.panels.length);
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
        await page.evaluate(() => document.fonts.ready);
        assert.ok(await geometry.locator('svg').evaluateAll(figures => figures.every(figure => {
          const bounds = Array.from(figure.querySelectorAll('text'), label => label.getBBox());
          return bounds.every((a, i) => a.x >= 0 && a.y >= 0 && a.x + a.width <= 320 && a.y + a.height <= 214
            && bounds.slice(i + 1).every(b => Math.min(a.x + a.width, b.x + b.width) - Math.max(a.x, b.x) <= 2
              || Math.min(a.y + a.height, b.y + b.height) - Math.max(a.y, b.y) <= 2));
        })), id + ' SVG-labels');

        const summary = geometry.locator('summary').first();
        await summary.press('Enter');
        await summary.locator('..').evaluate(el => { if (!el.open) throw Error('Tekstweergave niet geopend'); });
        const hasHelp = q.data.geometry.textProvidesHelp;
        if (hasHelp) {
          await page.waitForFunction(() => JSON.parse(localStorage.getItem('rekenlab_v1')).session.pending.helped);
          assert.match(await summary.locator('..').innerText(), /graden/);
        }
        assert.equal((await saved()).session.pending.helped, hasHelp);
        await summary.press('Enter');
        if (q.data.geometry.orienteerbaar) {
          const before = await geometry.locator('svg').first().innerHTML();
          const rotate = page.getByRole('button', { name: 'Draai figuur' });
          await rotate.press('Enter');
          assert.equal(await rotate.evaluate(el => document.activeElement === el), true);
          assert.notEqual(await geometry.locator('svg').first().innerHTML(), before);
        }
        if (q.data.geometry.panels[0].verken) {
          const slider = geometry.getByRole('slider');
          const before = await slider.inputValue();
          await slider.press('ArrowRight');
          assert.notEqual(await slider.inputValue(), before);
          assert.equal(await geometry.locator('.beginstand').count(), 1);
        }

        if (answers.rand && mobile) {
          const target = geometry.locator('.raakvlak').first();
          await target.scrollIntoViewIfNeeded();
          const point = await target.evaluate(line => {
            const p = new DOMPoint((+line.getAttribute('x1') + +line.getAttribute('x2')) / 2,
              (+line.getAttribute('y1') + +line.getAttribute('y2')) / 2).matrixTransform(line.getScreenCTM());
            return { x: p.x, y: p.y };
          });
          await page.touchscreen.tap(point.x, point.y);
          assert.equal(await geometry.locator('.geselecteerd').count(), 1);
        }
        for (const [field, value] of Object.entries(answers)) {
          const locator = control(field);
          if (Array.isArray(value)) {
            for (const item of value) {
              const box = locator.and(page.locator(`input[value="${item}"]`));
              if (await box.isChecked()) continue;
              if (mobile) await box.locator('..').tap();
              else {
                await box.focus();
                await page.keyboard.press('Shift+Tab');
                await page.keyboard.press('Tab');
                assert.equal(await box.evaluate(el => el.matches(':focus-visible')), true);
                await page.keyboard.press('Space');
              }
              assert.equal(await box.isChecked(), true);
            }
          } else if (await locator.evaluate(el => el.tagName === 'SELECT')) await locator.selectOption(String(value));
          else await locator.fill(String(value));
        }
        if (answers.rand) {
          assert.equal(await geometry.locator('.geselecteerd').count(), answers.rand.length);
          assert.notEqual(await geometry.locator('.geselecteerd').first().evaluate(el => getComputedStyle(el).strokeDasharray), 'none');
          await page.reload();
          await geometry.waitFor();
          assert.equal(await control('rand').count(), q.data.fields[0].options.length);
          assert.equal(await geometry.locator('.geselecteerd').count(), answers.rand.length);
          assert.equal(await control('omtrek').inputValue(), String(answers.omtrek));
          await control('omtrek').fill('');
          await submit();
          await feedback('gemarkeerde vakken');
          assert.equal(await control('omtrek').getAttribute('aria-invalid'), 'true');
          assert.equal(await control('eenheid').getAttribute('aria-invalid'), 'false');
          const first = (await saved()).session.results[0];
          assert.equal(first.correct, false);
          assert.equal(first.components.rand, true);
          await control('omtrek').fill(String(answers.omtrek));
          await submit();
          await feedback('✓ Goed');
          assert.deepEqual((await saved()).session.results, [first]);
          await page.locator('#reset').press('Enter');
          assert.equal(await geometry.locator('.geselecteerd').count(), 0);
        } else {
          await submit();
          await feedback('✓ Goed');
          assert.equal((await saved()).session.results[0].helped, hasHelp);
          assert.equal((await saved()).session.results[0].correct, true);
        }
        if (process.env.REKENLAB_4R_AXE) {
          await page.addScriptTag({ path: require.resolve('axe-core/axe.min.js') });
          auditActive = true;
          const violations = await page.evaluate(async () => (await axe.run({ include: ['.rekenlab-geometry', '#inputs'] }, {
            runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'] }
          })).violations.map(({ id, nodes }) => [id, nodes.map(node => node.target)]));
          auditActive = false;
          assert.deepEqual(violations, []);
        }
      }
      assert.deepEqual(errors, []);
      console.log(`PASS 4P ${engine} ${width}px: meetkundige figuren, invoer, tekst en hulp, concept en verbetering`);
    } finally { await context.close(); }
  }
};
