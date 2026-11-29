const assert = require('node:assert/strict');
const { test } = require('node:test');
const { chromium, webkit } = require('playwright');
const { AxeBuilder } = require('@axe-core/playwright');

const url = process.env.REKENLAB_BRON_URL ?? 'http://127.0.0.1:8765/bronnen/rekenlab/bouwronde4s-a/';
const seed = 1234;

for (const [engine, browserType] of Object.entries({ chromium, webkit })) {
  for (const width of [390, 1280]) {
    test(`${engine} · ${width}px · bronproef A`, async () => {
      const { kandidaten } = await import('../index.mjs');
      const { orakel } = await import('./orakel.mjs');
      const browser = await browserType.launch();
      const mobile = width === 390;
      const context = await browser.newContext({ viewport: { width, height: 860 }, isMobile: mobile, hasTouch: mobile });
      try {
        const page = await context.newPage();
        const errors = [];
        page.on('pageerror', e => errors.push(e.message));
        await page.goto(url);
        const go = async (maker, variant, tier) => {
          await page.locator('#vaardigheid').selectOption(maker.id);
          await page.locator('#tier').selectOption(String(tier));
          await page.locator('#vorm').selectOption(variant);
          assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
        };
        const submit = page.getByRole('button', { name: 'Controleer' });
        const use = knop => mobile ? knop.tap() : knop.press('Enter');
        const feedback = page.locator('#melding');
        for (const maker of kandidaten) {
          for (const variant of maker.vormen) {
            const tier = 5;
            await go(maker, variant, tier);
            const { vraag } = maker.generate(tier, variant, seed);
            const [antwoord] = orakel(vraag);
            if (Object.hasOwn(antwoord, 'stand')) {
              const kort = page.locator('svg .uurwijzer');
              const lang = page.locator('svg .minuutwijzer');
              await use(submit);
              assert.match(await feedback.textContent(), /Controleer/);
              const uur = Math.floor(antwoord.stand / 60);
              const minuut = antwoord.stand % 60;
              for (let i = 0; i < uur; i++) await use(page.getByRole('button', { name: 'Uur verder' }));
              for (let i = 0; i < minuut; i++) await use(page.getByRole('button', { name: '+1 min' }));
              if (antwoord.stand === 0) await use(page.getByRole('button', { name: 'Zet beide op 12' }));
              const [x, y] = await kort.evaluate(l => [Number(l.getAttribute('x2')), Number(l.getAttribute('y2'))]);
              assert.ok(Math.abs(Math.atan2(x - 100, 100 - y) / (2 * Math.PI) - antwoord.stand / 720) < 1e-8
                || Math.abs(Math.atan2(x - 100, 100 - y) / (2 * Math.PI) + 1 - antwoord.stand / 720) < 1e-8);
              assert.ok(await lang.isVisible());
            } else {
              for (const veld of vraag.velden) {
                const control = page.locator(`[name="${veld.id}"]`);
                if (veld.options) await control.selectOption(String(antwoord[veld.id]));
                else await control.fill(String(antwoord[veld.id]));
              }
              if (variant === 'aflezen') {
                await use(page.locator('summary'));
                await page.waitForFunction(() => document.querySelector('details').open);
              }
              if (variant === 'ontleden') {
                assert.ok(await page.locator('svg .deel-a').isVisible());
                assert.ok(await page.locator('svg .deel-b').isVisible());
              }
            }
            await use(submit);
            assert.match(await feedback.textContent(), variant === 'aflezen' ? /Goed met hulp/ : /Goed\./);
            if (variant === 'aflezen' || variant === 'instellen' || variant === 'ontleden' || variant === 'dienstregeling') {
              const axe = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag22aa']).analyze();
              assert.deepEqual(axe.violations.map(v => v.id), []);
            }
            if (process.env.REKENLAB_BRON_SCREENSHOTS) {
              await page.screenshot({ path: `${process.env.REKENLAB_BRON_SCREENSHOTS}/${engine}-${width}-${variant}.png`, fullPage: true });
            }
          }
        }
        assert.deepEqual(errors, []);
      } finally {
        await browser.close();
      }
    });
  }
}
