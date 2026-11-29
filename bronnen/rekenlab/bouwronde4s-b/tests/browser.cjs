const assert = require('node:assert/strict');
const { test } = require('node:test');
const { chromium, webkit } = require('playwright');
const { AxeBuilder } = require('@axe-core/playwright');

const url = process.env.REKENLAB_BRON_URL ?? 'http://127.0.0.1:8766/bronnen/rekenlab/bouwronde4s-b/';
for (const [engine, browserType] of Object.entries({ chromium, webkit })) for (const width of [390, 1280]) {
  test(`${engine} · ${width}px · bronproef B`, async () => {
    const { kandidaten } = await import('../index.mjs');
    const { orakel } = await import('./orakel.mjs');
    const browser = await browserType.launch();
    const mobile = width === 390;
    try {
      const context = await browser.newContext({ viewport: { width, height: 860 }, isMobile: mobile, hasTouch: mobile });
      const page = await context.newPage();
      const errors = [];
      page.on('pageerror', e => errors.push(e.message));
      await page.goto(url);
      const knop = naam => page.getByRole('button', { name: naam, exact: true });
      const use = control => mobile ? control.tap() : control.press('Enter');
      for (const maker of kandidaten) for (const variant of maker.vormen) {
        await page.locator('#vaardigheid').selectOption(maker.id);
        await page.locator('#tier').selectOption('5');
        await page.locator('#vorm').selectOption(variant);
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), variant);
        const { vraag } = maker.generate(5, variant, 1234);
        const verwacht = orakel(vraag);
        const beeld = page.locator('#beeld svg');
        assert.ok(await beeld.isVisible());
        if (variant === 'blokjes') {
          await use(knop('Volgende laag'));
          assert.ok(await beeld.locator('.actieve-laag').isVisible());
          assert.match(await page.getByRole('status').first().textContent(), /Laag 1/);
        }
        if (vraag.visual.soort === 'lichaam') {
          const voor = await beeld.innerHTML();
          await use(knop('Draai rechts'));
          assert.notEqual(await beeld.innerHTML(), voor);
          if (variant === 'herkennen') await use(page.locator('summary'));
        }
        if (variant === 'naar-werkelijkheid') {
          const verhouding = await beeld.evaluate(svg => {
            const [a,b] = svg.querySelectorAll('.meetpunt');
            return (Number(b.getAttribute('cx')) - Number(a.getAttribute('cx')))
              / Number(svg.querySelector('.schaalbalk').getAttribute('width'));
          });
          assert.equal(verhouding, vraag.visual.kaart / vraag.visual.lengteStaaf);
        }
        for (const veld of vraag.velden) {
          const control = page.locator(`[name="${veld.id}"]`);
          if (veld.options) await control.selectOption(String(verwacht[veld.id]));
          else await control.fill(String(verwacht[veld.id]).replace('.', ','));
        }
        await use(knop('Controleer'));
        assert.match(await page.locator('#melding').textContent(), variant === 'herkennen' ? /Goed met hulp/ : /Goed\./);
        const axe = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag22aa']).analyze();
        assert.deepEqual(axe.violations.map(v => v.id), []);
        if (process.env.REKENLAB_BRON_SCREENSHOTS) await page.screenshot({
          path: `${process.env.REKENLAB_BRON_SCREENSHOTS}/${engine}-${width}-${variant}.png`, fullPage: true,
        });
      }
      assert.deepEqual(errors, []);
    } finally {
      await browser.close();
    }
  });
}
