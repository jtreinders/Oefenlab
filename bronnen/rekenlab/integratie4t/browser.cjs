const assert = require('node:assert/strict');

module.exports = async function round4t({ browser, base, engine }) {
  const { Practice } = await import('../../../site/wiskunde/rekenlab/session.mjs');
  const { generate, publicQuestion } = await import('../../../site/wiskunde/rekenlab/generators.mjs');
  const { oplossing } = await import('./orakel.mjs');
  const cases = [
    ['rk.g.001', 'samenstellen'], ['rk.g.001', 'tellen'], ['rk.g.018', 'herschrijven'],
    ['rk.g.050', 'grootte-controleren'], ['rk.v.006', 'doorlopende-maat'], ['rk.m.018', 'prisma'],
    ['rk.m.031', 'kijklijn'], ['rk.b.005', 'as-kiezen'], ['rk.b.031', 'dobbelsteen'],
  ];
  for (const width of [390, 1280]) {
    const mobile = width === 390;
    const ctx = await browser.newContext({ viewport: { width, height: 900 }, hasTouch: mobile, isMobile: mobile });
    try {
      const page = await ctx.newPage();
      page.setDefaultTimeout(8000);
      const fouten = [];
      page.on('pageerror', fout => fouten.push(fout.message));
      const url = base + '/wiskunde/rekenlab/';
      await page.goto(url);
      const visual = page.locator('.round4t');
      const use = locator => mobile ? locator.tap() : locator.press('Enter');
      const snap = () => page.evaluate(() => JSON.parse(localStorage.getItem('rekenlab_v1')));
      const maak = async (skillId, variant) => {
        const p = new Practice();
        p.start({ skillIds: [skillId], sessionId: `4t-${skillId}-${variant}`, seed: 42 });
        Object.assign(p.session.pending, { tier: 5, variant, seed: 1234 });
        const q = publicQuestion(generate(p.session.pending));
        await page.evaluate(s => localStorage.setItem('rekenlab_v1', JSON.stringify(s)), p.snapshot());
        await page.goto(url + '?proef=' + encodeURIComponent(skillId + '-' + variant));
        await visual.waitFor();
        return q;
      };
      const veld = id => page.locator(`[data-field="${id}"] :is(input,select)`);
      for (const [skillId, variant] of cases) {
        const q = await maak(skillId, variant);
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), skillId);
        const juist = oplossing(q);
        if (variant === 'samenstellen') {
          for (let i = 1; i <= juist.aantal; i++) await use(visual.getByRole('button', { name: `Vakje ${i}`, exact: true }));
          await page.reload();
          await visual.waitFor();
          assert.equal(await visual.locator('[aria-pressed="true"]').count(), juist.aantal);
          assert.equal(await veld('aantal').inputValue(), '');
          await use(visual.getByRole('button', {name: 'Leg deze verzameling vast'}));
          await page.reload();
          await visual.waitFor();
          assert.equal(await veld('aantal').inputValue(), String(juist.aantal));
        } else {
          for (const field of q.data.fields) {
            if (field.options) await veld(field.id).selectOption(String(juist[field.id]));
            else await veld(field.id).fill(String(juist[field.id]).replace('.', ','));
          }
          if (variant === 'as-kiezen') {
            await page.reload();
            await visual.waitFor();
            assert.equal(await veld('ystap').inputValue(), juist.ystap);
            assert.match(await visual.textContent(), /Verticale labels:/);
          }
        }
        assert.ok(await page.evaluate(() => document.body.scrollWidth <= innerWidth), skillId + ' ' + variant);
        await use(page.locator('#check'));
        await page.locator('#feedback').filter({hasText:'✓ Goed'}).waitFor();
        assert.equal((await snap()).session.results.length, 1);
        assert.equal((await snap()).session.results[0].correct, true);
      }
      assert.deepEqual(fouten, []);
    } finally {
      await ctx.close();
    }
  }
  console.log(`PASS 4T ${engine}: acht leerlingroutes en concepten op 390/1280 px.`);
};
