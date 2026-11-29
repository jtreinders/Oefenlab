const assert = require('node:assert/strict');

module.exports = async function round4s({ browser, base, engine }) {
  const { Practice } = await import('../../../site/wiskunde/rekenlab/session.mjs');
  const { generate, publicQuestion } = await import('../../../site/wiskunde/rekenlab/generators.mjs');
  const { validateResult } = await import('../../../site/wiskunde/rekenhuis/results.mjs');
  const { oplossingen } = await import('../integratie4s/orakel.mjs');
  const cases = [
    ['rk.m.020', 'instellen'], ['rk.m.020', 'aflezen'], ['rk.m.022', 'kalender'], ['rk.m.022', 'dienstregeling'],
    ['rk.m.013', 'driehoek'], ['rk.m.014', 'ontleden'], ['rk.m.017', 'blokjes'], ['rk.v.019', 'naar-werkelijkheid'],
    ['rk.m.030', 'herkennen'], ['rk.b.030', 'noteren'], ['rk.b.030', 'duiden'],
  ];
  let serial = 0;
  for (const width of [390, 1280]) {
    const mobile = width === 390;
    const context = await browser.newContext({ viewport: { width, height: 900 }, isMobile: mobile, hasTouch: mobile });
    try {
      const page = await context.newPage();
      page.setDefaultTimeout(8000);
      const errors = [];
      page.on('pageerror', error => errors.push(error.message));
      page.on('response', response => {
        if (response.status() >= 400 && !response.url().endsWith('favicon.ico')) errors.push(response.url());
      });
      const url = base + '/wiskunde/rekenlab/';
      await page.goto(url, { waitUntil: 'domcontentloaded' });
      // De lege startpagina schrijft haar eerste workerantwoord naar opslag.
      // Laat die opslag afronden voordat fixture() de eerste opgave klaarzet.
      await page.waitForFunction(() => !document.getElementById('start').disabled, undefined, { polling: 50 });
      const panel = page.locator('.round4s');
      const button = name => panel.getByRole('button', { name, exact: true });
      const use = locator => mobile ? locator.tap() : locator.press('Enter');
      const controleer = page.locator('#check');
      async function verstuur() {
        // Ook de geselecteerde tekst in een keuzelijst moet binnen het scherm blijven.
        assert.ok(await page.evaluate(() => document.body.scrollWidth <= innerWidth), 'Antwoordvelden passen na invoer');
        await use(controleer);
      }
      const saved = () => page.evaluate(() => JSON.parse(localStorage.getItem('rekenlab_v1')));
      const control = id => page.locator(`[data-field="${id}"] :is(input,select)`);
      const good = () => page.locator('#feedback').filter({ hasText: '✓ Goed' }).waitFor();
      const currentQuestion = pending => publicQuestion(generate(pending));
      async function fixture(skillId, variant) {
        const practice = new Practice();
        practice.start({ skillIds: [skillId], seed: 42, sessionId: `4s-${++serial}` });
        Object.assign(practice.session.pending, { tier: 5, variant, seed: 1234 });
        await page.evaluate(snapshot => localStorage.setItem('rekenlab_v1', JSON.stringify(snapshot)), practice.snapshot());
        const fixtureUrl = url + '?proef=' + serial;
        const navOptions = { waitUntil: 'domcontentloaded' };
        try {
          await page.goto(fixtureUrl, navOptions);
        } catch (error) {
          if (engine !== 'webkit' || !error.message.includes('WebKit encountered an internal error')) throw error;
          console.warn(`WebKit-navigatie opnieuw voor ${skillId} ${variant} op ${width}px.`);
          await page.goto(fixtureUrl, navOptions);
        }
        await panel.waitFor();
        assert.deepEqual((await saved()).session.pending, practice.session.pending);
        return currentQuestion(practice.session.pending);
      }
      async function clock(target) {
        const minutes = panel.getByRole('button', { name: /^\+\d{1,2} min$/ }).first();
        const step = await minutes.count() ? Number(/\d+/.exec(await minutes.textContent())[0]) : 60;
        const hour = Math.floor(target / 60);
        const minute = target % 60;
        for (let i = 0; i < hour; i++) await use(button('Uur verder'));
        let passed = 0;
        if (step === 1) {
          for (; passed + 10 <= minute; passed += 10) await use(button('+10 min'));
        }
        for (; passed < minute; passed += step) await use(button(`+${step} min`));
        if (target === 0) await use(button('Zet beide op 12'));
      }
      async function fill(q) {
        const [answer] = oplossingen(q);
        if (Object.hasOwn(answer, 'stand')) {
          await clock(answer.stand);
          return;
        }
        for (const field of q.data.fields) {
          const fieldInput = control(field.id);
          if (field.options) await fieldInput.selectOption(String(answer[field.id]));
          else await fieldInput.fill(String(answer[field.id]).replace('.', ','));
        }
      }
      for (const [skillId, variant] of cases) {
        const question = await fixture(skillId, variant);
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), skillId);
        if (variant === 'aflezen' || variant === 'herkennen') {
          if (variant === 'herkennen') await use(button('Draai rechts'));
          await use(panel.locator('summary'));
          await page.waitForFunction(() => JSON.parse(localStorage.getItem('rekenlab_v1')).session.pending.helped);
        }
        if (variant === 'blokjes') {
          await use(button('Volgende laag'));
          assert.ok(await panel.locator('.actieve-laag').isVisible());
        }
        await fill(question);
        if (variant === 'instellen' || variant === 'ontleden') {
          const voor = await control(variant === 'instellen' ? 'stand' : 'indeling').inputValue();
          await page.reload();
          await panel.waitFor();
          assert.equal(await control(variant === 'instellen' ? 'stand' : 'indeling').inputValue(), voor);
          if (variant === 'ontleden') assert.ok(await panel.locator('.deel-b').isVisible());
        }
        await verstuur();
        await good();
        await page.reload();
        await good();
        const snapshot = await saved();
        assert.equal(snapshot.session.results.length, 1);
        assert.equal(snapshot.session.results[0].correct, true);
        assert.equal(snapshot.session.results[0].helped, variant === 'aflezen' || variant === 'herkennen');
      }

      await page.evaluate(() => localStorage.removeItem('rekenlab_v1'));
      await page.reload();
      await page.locator('[data-tab="practice"]').click();
      await page.locator('#module').selectOption('V');
      await page.locator('#skill').selectOption('rk.v.019');
      await page.waitForFunction(() => !document.querySelector('#start').disabled);
      await use(page.locator('#start'));
      await panel.waitFor();
      for (let i = 0; i < 10; i++) {
        await fill(currentQuestion((await saved()).session.pending));
        await verstuur();
        await good();
        if (i < 9) {
          await use(page.locator('#next'));
          await page.waitForFunction(n => document.querySelector('#progress').textContent.includes(`Opgave ${n} van 10`), i + 2);
        }
      }
      const snapshot = await saved();
      const restored = new Practice(snapshot.learner, snapshot.session);
      assert.ok(validateResult(restored.summary()));
      assert.equal(snapshot.session.results.filter(row => row.correct).length, 10);
      assert.equal(new Set(snapshot.session.results.map(row => row.eventId)).size, 10);
      assert.deepEqual(errors, []);
    } finally {
      await context.close();
    }
  }
  console.log(`PASS 4S ${engine}: leerlingroute, bronvelden, hervatten, hulp en tien opgaven op 390/1280 px.`);
};
