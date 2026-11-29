const assert = require('node:assert/strict');

module.exports = async function round4q({ browser, base, engine }) {
  const { generate, publicQuestion } = await import('../../../site/wiskunde/rekenlab/generators.mjs');
  const { Practice } = await import('../../../site/wiskunde/rekenlab/session.mjs');
  const { statisticsRows } = await import('../bouwronde4q/index.mjs');
  const { solutionFor } = await import('../bouwronde4q/tests/orakel.mjs');
  const url = base + '/wiskunde/rekenlab/';

  async function runWidth(width) {
    const mobile = width === 390;
    const context = await browser.newContext({ viewport: { width, height: 860 }, hasTouch: mobile, isMobile: mobile });
    try {
      const page = await context.newPage();
      const errors = [];
      page.on('pageerror', error => errors.push(error.message));
      page.on('response', response => {
        if (response.status() >= 400 && !response.url().endsWith('favicon.ico')) errors.push(response.url());
      });
      page.on('request', request => {
        if (!request.url().startsWith(base + '/') && !/^(data|blob):/.test(request.url())) errors.push(request.url());
      });
      const state = () => page.evaluate(() => JSON.parse(localStorage.getItem('rekenlab_v1')));
      const control = key => page.locator(`[data-statistics-field="${key}"]`);
      const submit = () => page.locator('#check').press('Enter');
      const feedback = text => page.locator('#feedback').filter({ hasText: text }).waitFor();
      const load = () => page.locator('.statistics-presentation').waitFor();
      const assertFits = async () => assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
      let trial = 0;
      async function fixture(skillId, tier, variant) {
        const practice = new Practice();
        practice.start({ skillIds: [skillId], sessionId: `4q-browser-${++trial}`, seed: 42 });
        Object.assign(practice.session.pending, { tier, variant, seed: 42 });
        await page.evaluate(snapshot => localStorage.setItem('rekenlab_v1', JSON.stringify(snapshot)), practice.snapshot());
        // Een nieuwe testopgave opent een eigen document op dezelfde origin.
        // De herlaadproeven verderop gebruiken de lopende leerlingreeks.
        await page.goto(`${url}?proef=${trial}`);
        await load();
        const q = publicQuestion(generate(practice.session.pending));
        assert.deepEqual((await state()).session.pending, practice.session.pending);
        assert.equal(await page.locator('#prompt').innerText(), q.prompt);
        assert.deepEqual(await page.locator('[data-statistics-field]').evaluateAll(fields => fields.map(field => field.dataset.statisticsField).sort()),
          q.data.fields.map(field => field.id).sort());
        await assertFits();
        return q;
      }
      async function fill(q, skip) {
        const answers = solutionFor[q.skillId](q, q.tier, q.variant);
        for (const field of q.data.fields) {
          if (field.id === skip) continue;
          const locator = control(field.id);
          assert.equal(await locator.getAttribute('form'), 'answer-form');
          if (field.options) await locator.selectOption(String(answers[field.id]));
          else await locator.fill(String(answers[field.id]));
        }
      }

      await page.goto(url);
      for (const { id } of statisticsRows) {
        await page.waitForFunction(() => !document.querySelector('#start').disabled);
        await page.locator('#module').selectOption('C');
        await page.locator('#skill').selectOption(id);
        if (mobile) await page.locator('#start').tap();
        else await page.locator('#start').press('Enter');
        await load();
        const q = publicQuestion(generate((await state()).session.pending));
        assert.equal(q.skillId, id);
        assert.equal(await page.locator('#prompt').innerText(), q.prompt);
        await fill(q);
        await submit();
        await feedback('✓ Goed');
        assert.equal((await state()).session.results[0].correct, true);
        await page.evaluate(() => localStorage.removeItem('rekenlab_v1'));
        await page.reload();
      }

      // De lege sessie moet zijn opgeslagen voordat de eerste proefopgave wordt klaargezet.
      await page.waitForFunction(() => !document.querySelector('#start').disabled, undefined, { polling: 50 });
      for (const { id, variants } of statisticsRows) {
        for (let tier = 1; tier <= 5; tier++) for (const variant of variants) {
          const q = await fixture(id, tier, variant);
          if (tier <= 2 || tier === 5) {
            await fill(q);
            await submit();
            await feedback('✓ Goed');
          }
        }
      }

      const tally = await fixture('rk.b.003', 2, 'ordenen');
      const values = solutionFor[tally.skillId](tally, tally.tier, tally.variant);
      const blank = Object.keys(values).find(key => key.startsWith('turf') && values[key] === '0');
      await fill(tally, blank);
      await control(blank).press('Enter');
      await feedback(tally.data.fields.find(field => field.id === blank).label);
      const first = (await state()).session.results[0];
      assert.equal(first.correct, false);
      assert.equal(first.components[blank], false);
      const initial = (await state()).session.firstAnswers[first.questionId];
      await page.reload();
      await load();
      assert.equal(await control(blank).inputValue(), '');
      assert.equal(await page.locator('#progress').innerText(), 'Opgave 1 van 10');
      for (let i = 0; i < 3; i++) {
        const before = await page.locator('#feedback').innerText();
        await page.locator('#hint').press('Enter');
        await page.waitForFunction(previous => document.querySelector('#feedback').innerText !== previous, before);
      }
      await control(blank).fill('0');
      await submit();
      await feedback('✓ Goed');
      const improved = (await state()).session;
      assert.deepEqual(improved.results, [first]);
      assert.equal(improved.firstAnswers[first.questionId], initial);
      assert.equal(improved.improvements.length, 1);
      await page.locator('#next').press('Enter');
      await page.locator('#progress').filter({ hasText: 'Opgave 2' }).waitFor();
      assert.equal((await state()).session.pending.questionId, first.questionId.replace(/q1$/, 'q2'));

      await fixture('rk.b.020', 3, 'omrekenen');
      const mark = page.locator('.statistics-mark').first();
      if (mobile) await mark.tap(); else await mark.press('Space');
      assert.equal(await mark.getAttribute('aria-pressed'), 'true');
      await page.reload();
      await load();
      assert.equal(await mark.getAttribute('aria-pressed'), 'true');

      const bars = await fixture('rk.b.021', 2, 'maken');
      const zero = bars.data.fields[0].id;
      assert.equal(await control(zero).inputValue(), '');
      assert.equal(await page.locator('.statistics-zero').count(), 0);
      await control(zero).press('ArrowUp');
      assert.equal(await control(zero).inputValue(), '0');
      assert.equal(await page.locator('.statistics-zero').count(), 1);
      const other = bars.data.fields[1].id;
      const target = page.locator(`[data-bar-field="${other}"]`);
      await target.scrollIntoViewIfNeeded();
      const point = await target.evaluate(rect => {
        const x = Number(rect.getAttribute('x')) + Number(rect.getAttribute('width')) / 2;
        const y = Number(rect.getAttribute('y')) + Number(rect.getAttribute('height')) / 2;
        const point = new DOMPoint(x, y).matrixTransform(rect.ownerSVGElement.getScreenCTM());
        return { x: point.x, y: point.y };
      });
      if (mobile) await page.touchscreen.tap(point.x, point.y); else await page.mouse.click(point.x, point.y);
      assert.equal(await control(other).inputValue(), '6');
      await page.reload();
      await load();
      assert.equal(await control(zero).inputValue(), '0');
      assert.equal(await control(other).inputValue(), '6');
      await page.locator('#reset').press('Enter');
      assert.equal(await control(zero).inputValue(), '');
      assert.equal(await page.locator('.statistics-zero').count(), 0);
      assert.deepEqual(errors, []);
      console.log(`PASS 4Q ${engine} ${width}px: 40 vormen, toetsenbord, touch, hervatten en verbeteren`);
    } finally {
      await context.close();
    }
  }
  // Beide schermmaten hebben een eigen browsercontext, opslag en invoer.
  const outcomes = await Promise.allSettled([390, 1280].map(runWidth));
  const failures = outcomes.filter(outcome => outcome.status === 'rejected').map(outcome => outcome.reason);
  if (failures.length) throw new AggregateError(failures, `4Q ${engine} mislukt`);
};
