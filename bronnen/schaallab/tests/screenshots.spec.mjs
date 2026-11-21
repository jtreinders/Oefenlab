import { test, expect } from '@playwright/test';
import { mkdir } from 'node:fs/promises';
import { resolve } from 'node:path';

const pictures = ['rode-bloedcel', 'voetbal', 'aarde', 'jupiter'];
const views = [['microscopisch', -7.3], ['menselijke-schaal', .25], ['planeten', 8]];
const output = process.env.SCHAALLAB_SCREENSHOTS;

if (output) {
  test('legt acht schermbeelden vast', async ({ page }, info) => {
    const device = info.project.name.replace('chromium-', '');
    await mkdir(output, { recursive: true });
    await page.goto('/bronnen/schaallab/prototype.html');
    const save = name => page.screenshot({ path: resolve(output, `${device}-${name}.png`), fullPage: true, scale: 'css' });
    const draw = () => page.evaluate(() => new Promise(done => requestAnimationFrame(() => requestAnimationFrame(done))));
    for (const id of pictures) {
      await page.locator('#chooser').selectOption(id);
      await expect.poll(() => page.evaluate(key => imageCache.get(key)?.state, id)).toBe('ready');
      await draw();
      if (id === 'jupiter') await save('informatie-jupiter');
      await page.getByRole('button', { name: 'Sluiten' }).click();
      await draw();
      await save(id);
    }
    await page.locator('#chooser').selectOption('');
    for (const [name, exponent] of views) {
      await page.locator('#zoom').evaluate((input, number) => {
        input.value = number;
        input.dispatchEvent(new Event('input', { bubbles: true }));
      }, exponent);
      await draw();
      await save('overzicht-' + name);
    }
  });
}
