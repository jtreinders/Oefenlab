const assert = require('node:assert/strict');
const path = require('node:path');
const { chromium } = require('playwright');

const basis = process.env.REKENLAB_4P_URL || 'http://127.0.0.1:8174/bronnen/rekenlab/bouwronde4p/';
const beelden = process.env.REKENLAB_4P_BEELDEN;
const seed = 42;

async function main() {
  const makers = await Promise.all(['011', '012', '025', '026'].map(v => import(`../rk-m-${v}.mjs`)));
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_BIN || undefined });
  try {
    for (const width of [390, 1280]) {
      const mobiel = width === 390;
      const context = await browser.newContext({ viewport: { width, height: mobiel ? 844 : 920 }, hasTouch: mobiel, isMobile: mobiel });
      const page = await context.newPage();
      const fouten = [];
      page.on('pageerror', fout => fouten.push(fout.message));
      let auditActief = false;
      page.on('response', r => {
        // Axe 4.10 haalt een relatieve CSS-import als XHR opnieuw op vanaf de pagina-URL.
        if (auditActief && r.request().resourceType() === 'xhr' && r.url() === new URL('lettertypen.css', basis).href) return;
        if (r.status() >= 400 || new URL(r.url()).origin !== new URL(basis).origin) fouten.push(r.url());
      });
      await page.addInitScript(() => {
        Object.defineProperty(window, 'localStorage', { get() { throw new Error('Opslag geblokkeerd'); } });
      });
      let aantal = 0;
      for (const maker of makers) for (const [index, tier] of maker.meta.tiers.entries()) for (const { naam } of tier) {
        const q = maker.generate(index + 1, naam, seed);
        const query = new URLSearchParams({ skill: q.skillId, tier: q.tier, vorm: q.variant, seed });
        await page.goto(`${basis}?${query}`);
        assert.equal(await page.locator('#vraag').textContent(), q.prompt);
        const svgs = page.locator('figure svg');
        assert.equal(await svgs.count(), q.visual.panelen.length, `${naam}, ${width}px: ${fouten.join(", ")}`);
        assert(await page.evaluate(() => document.documentElement.scrollWidth === innerWidth), `Overloop bij ${naam}, ${width}px`);
        await page.evaluate(() => document.fonts.ready);
        const leesbareLabels = () => svgs.evaluateAll(figuren => figuren.every(figuur => {
          const boxes = Array.from(figuur.querySelectorAll('text'), t => {
            const { x, y, width, height } = t.getBBox();
            return { x, y, rechts: x + width, onder: y + height };
          });
          return boxes.every((a, i) => a.x >= 0 && a.y >= 0 && a.rechts <= 320 && a.onder <= 214
            && boxes.slice(i + 1).every(b => Math.min(a.rechts, b.rechts) - Math.max(a.x, b.x) <= 2
              || Math.min(a.onder, b.onder) - Math.max(a.y, b.y) <= 2));
        }));
        assert(await leesbareLabels(), `Afgesneden of overlappende SVG-tekst bij ${naam}, ${width}px`);
        const eersteBeschrijving = page.getByText('Figuur in woorden', { exact: true }).first();
        await eersteBeschrijving.focus();
        await page.keyboard.press('Enter');
        assert.equal(await page.locator('figure details').first().getAttribute('open'), '');
        await page.keyboard.press('Enter');
        assert.equal(await page.locator('figure details').first().getAttribute('open'), null);

        await page.getByRole('button', { name: 'Controleer' }).click();
        assert.match(await page.locator('#feedback').textContent(), /gemarkeerde velden/);
        assert.equal(await page.locator('.veld-fout:visible').count(), q.fields.length);
        for (const veld of q.fields) {
          const loc = page.locator(`#antwoord [name="${veld.id}"]`);
          if (veld.kind === 'getal') await loc.fill(String(veld.value));
          else if (veld.kind === 'keuze') await loc.selectOption(veld.value);
          else for (const value of veld.value) {
            const checkbox = loc.and(page.locator(`[value="${value}"]`));
            if (mobiel) await checkbox.locator('..').tap();
            else {
              await checkbox.focus();
              await page.keyboard.press('Shift+Tab');
              await page.keyboard.press('Tab');
              assert(await checkbox.evaluate(c => c.matches(':focus-visible') && getComputedStyle(c).outlineStyle === 'solid'));
              await page.keyboard.press('Space');
            }
            assert(await checkbox.isChecked());
          }
        }
        await page.getByRole('button', { name: 'Controleer' }).focus();
        await page.keyboard.press('Enter');
        assert.match(await page.locator('#feedback').textContent(), /Goed gedaan/);
        assert.equal(await page.locator('.veld-fout:visible').count(), 0);

        if (q.visual.orienteerbaar) {
          const figuur = async () => (await svgs.first().innerHTML());
          const eerst = await figuur();
          const draai = page.getByRole('button', { name: 'Draai figuur' });
          await draai.focus();
          await page.keyboard.press('Enter');
          const gedraaid = await figuur();
          assert.notEqual(gedraaid, eerst);
          const spiegel = page.getByRole('button', { name: 'Spiegel figuur' });
          if (mobiel) await spiegel.tap();
          else await spiegel.click();
          assert.notEqual(await figuur(), gedraaid);
          assert(await leesbareLabels(), `SVG-tekst na draaien en spiegelen bij ${naam}, ${width}px`);
          await page.getByRole('button', { name: 'Controleer' }).click();
          assert.match(await page.locator('#feedback').textContent(), /Goed gedaan/);
        }
        if (q.visual.panelen[0].verken) {
          const { as, min, max } = q.visual.panelen[0].verken;
          const slider = page.getByRole('slider');
          const eerder = await page.locator('.roosterlijn').count();
          await slider.focus();
          await page.keyboard.press(as === 'lengte' ? 'ArrowRight' : 'ArrowLeft');
          assert.equal(await page.locator('.roosterlijn').count(), eerder + (as === 'lengte' ? 1 : -1));
          assert.match(await page.locator('output').textContent(), new RegExp(as === 'lengte' ? `Lengte ${min + 1} cm` : `breedte ${max - 1} cm`));
          await slider.scrollIntoViewIfNeeded();
          const vak = await slider.boundingBox();
          const wijs = { x: vak.x + (as === 'lengte' ? vak.width - 8 : 8), y: vak.y + vak.height / 2 };
          if (mobiel) await page.touchscreen.tap(wijs.x, wijs.y);
          else await page.mouse.click(wijs.x, wijs.y);
          assert.equal(await slider.inputValue(), String(as === 'lengte' ? max : min));
        }
        if (naam === 'binnenlijn-uitsluiten') {
          const segment = page.locator('.raakvlak').last();
          await segment.scrollIntoViewIfNeeded();
          const pos = await segment.evaluate(node => {
            const p = node.getPointAtLength(node.getTotalLength() / 2);
            const { x, y } = p.matrixTransform(node.getScreenCTM());
            return { x, y };
          });
          if (mobiel) await page.touchscreen.tap(pos.x, pos.y);
          else await page.mouse.click(pos.x, pos.y);
          assert(await page.locator('#antwoord [name="rand"][value="AC"]').isChecked());
          await page.getByRole('button', { name: 'Controleer' }).click();
          assert.match(await page.locator('#fout-rand').textContent(), /buitenkant/);
        }

        await page.getByRole('button', { name: 'Opnieuw' }).click();
        assert.equal(await page.locator('#hint').getAttribute('aria-disabled'), 'false');
        if (index === 3) {
          for (let hint = 0; hint < 3; hint++) await page.getByRole('button', { name: 'Hint' }).click();
          assert.equal(await page.locator('#hints li').count(), 3);
          assert.equal(await page.locator('#hint').getAttribute('aria-disabled'), 'true');
        }
        if (['binnenlijn-uitsluiten', 'lengte-vergroten', 'trapezium-kiezen', 'hoek-bij-binnenlijn'].includes(naam)) {
          auditActief = true;
          await page.addScriptTag({ path: require.resolve('axe-core/axe.min.js') });
          const schendingen = await page.evaluate(async () => {
            const resultaat = await window.axe.run({ runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'] } });
            return resultaat.violations.map(({ id, nodes }) => ({ id, nodes: nodes.map(n => n.target) }));
          });
          auditActief = false;
          assert.deepEqual(schendingen, [], `axe ${naam}, ${width}px`);
          if (beelden && mobiel === ['binnenlijn-uitsluiten', 'lengte-vergroten'].includes(naam)) {
            if (naam === 'lengte-vergroten') {
              await page.getByRole('slider').focus();
              await page.keyboard.press('ArrowRight');
            }
            if (index === 3) await page.getByRole('button', { name: 'Opnieuw' }).click();
            if (naam === 'binnenlijn-uitsluiten') {
              await page.locator('#antwoord [name="rand"][value="FA"]').locator('..').tap();
            }
            await page.evaluate(() => document.fonts.ready);
            await page.locator('article').screenshot({ path: path.join(beelden, `${naam}-${width}.png`) });
          }
        }
        if (naam === tier.at(-1).naam && index === 4) {
          await page.getByRole('button', { name: 'Volgende' }).click();
          assert.equal(new URL(page.url()).searchParams.get('seed'), '43');
          assert.equal(new URL(page.url()).searchParams.get('vorm'), tier[0].naam);
        }
        aantal++;
      }
      assert.deepEqual(fouten, []);
      console.log(`${width}px: ${aantal} vormen, bediening en vier axe-controles geslaagd.`);
      await context.close();
    }
  } finally {
    await browser.close();
  }
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
