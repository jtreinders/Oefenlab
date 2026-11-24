const assert = require('node:assert/strict');
const { test } = require('node:test');
const { chromium, webkit } = require('playwright');
const { AxeBuilder } = require('@axe-core/playwright');

const url = process.env.REKENLAB_BRON_URL ?? 'http://127.0.0.1:8770/bronnen/rekenlab/bouwronde4u-a/';
for (const [engine, browserType] of Object.entries({ chromium, webkit })) for (const width of [390, 1280]) {
  test(`${engine} · ${width}px · 4U A`, async () => {
    const { kandidaten } = await import('../index.mjs');
    const { orakel } = await import('./orakel.mjs');
    const browser = await browserType.launch();
    const mobile = width === 390;
    try {
      const context = await browser.newContext({ viewport: { width, height: 860 }, isMobile: mobile, hasTouch: mobile });
      const page = await context.newPage();
      const errors = [];
      page.on('pageerror', error => errors.push(error.message));
      await page.goto(url);
      const button = name => page.getByRole('button', { name, exact: true });
      const use = control => mobile ? control.tap() : control.press('Enter');
      const feedback = page.locator('#melding');
      for (const maker of kandidaten) for (const variant of maker.vormen) {
        await page.locator('#vaardigheid').selectOption(maker.id);
        await page.locator('#tier').selectOption('5');
        await page.locator('#vorm').selectOption(variant);
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), variant);
        const { vraag } = maker.generate(5, variant, 1234);
        const antwoord = orakel(vraag);
        for (const veld of vraag.velden) {
          const input = page.locator(`[name="${veld.id}"]`);
          if (veld.id === 'model' && variant === 'bewerking-naar-situatie') {
            const keuze = page.getByRole('radio', {name: antwoord.model, exact: true});
            if (mobile) await keuze.locator('..').tap();
            else { await keuze.focus(); await keuze.press('Space'); }
            assert.ok(await keuze.isChecked());
          } else if (veld.options) await input.selectOption(String(antwoord[veld.id]));
          else await input.fill(String(antwoord[veld.id]));
        }
        if (vraag.visual.soort === 'tabellen') assert.ok(await page.locator('tbody th[scope=row]').count());
        await use(button('Controleer'));
        assert.match(await feedback.textContent(), /✓ Goed/);
        const audit = await new AxeBuilder({ page }).withTags(['wcag2a','wcag2aa','wcag22aa']).analyze();
        assert.deepEqual(audit.violations.map(v => v.id), []);
      }
      assert.deepEqual(errors, []);
    } finally {
      await browser.close();
    }
  });
}
