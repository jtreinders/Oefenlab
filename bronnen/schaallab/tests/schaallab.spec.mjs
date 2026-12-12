import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { mkdir, readdir } from 'node:fs/promises';

const app = '/bronnen/schaallab/prototype.html';
const illustrated = ['rode-bloedcel', 'voetbal', 'aarde', 'jupiter'];
const objectButton = (page, id) => page.locator(`.item[data-object-id="${id}"]`);
const choose = (page, id) => page.locator('#chooser').selectOption(id);
const exponent = async page => Number(await page.locator('#zoom').inputValue());
const nextDraw = page => page.evaluate(() => new Promise(done => requestAnimationFrame(() => requestAnimationFrame(done))));
async function setSlider(page, value) {
  await page.locator('#zoom').evaluate((input, number) => {
    input.value = number;
    input.dispatchEvent(new Event('input', { bubbles: true }));
  }, value);
  await nextDraw(page);
}
async function open(page) {
  await page.goto(app);
  await expect(page.locator('#status')).toContainText('in de catalogus');
}
async function waitForImage(page, id) {
  await expect.poll(() => page.evaluate(key => imageCache.get(key)?.state, id)).toBe('ready');
  await nextDraw(page);
}

test('laadt de catalogus en alle primaire WebP’s zonder console- of netwerkfouten', async ({ page }) => {
  const errors = [];
  const imageResponses = new Map();
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => {
    if (message.type() === 'error') errors.push(message.text());
  });
  page.on('response', response => {
    if (!response.ok() || new URL(response.url()).origin !== 'http://127.0.0.1:8766') errors.push(response.url());
    if (response.request().resourceType() === 'image') {
      imageResponses.set(new URL(response.url()).pathname, response.headers()['content-type']);
    }
  });
  page.on('requestfailed', request => errors.push(request.url()));
  await open(page);
  const ids = await page.locator('#chooser option').evaluateAll(options => options.map(o => o.value).filter(Boolean));
  expect(new Set(ids).size).toBe(ids.length);
  expect(ids.length).toBeGreaterThanOrEqual(20);
  expect(ids.every(id => /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id))).toBe(true);
  const files = await readdir(new URL('../assets/', import.meta.url));
  const manifest = await page.evaluate(() => Object.entries(imageManifest));
  expect(manifest.map(([id]) => id).sort()).toEqual([...illustrated].sort());
  const expectedResponses = {};
  for (const [id, asset] of manifest) {
    expect(ids).toContain(id);
    expect(asset.src).toBe(`assets/${id}.webp`);
    expect(asset.fallback).toBe(`assets/${id}.svg`);
    expect(files).toEqual(expect.arrayContaining([`${id}.webp`, `${id}.svg`]));
    expect(asset.credit).toBeTruthy();
    expect(asset.license).toBeTruthy();
    await choose(page, id);
    await waitForImage(page, id);
    const source = await page.evaluate(key => new URL(imageCache.get(key).img.currentSrc).pathname, id);
    expect(source).toBe(`/bronnen/schaallab/${asset.src}`);
    expectedResponses[source] = 'image/webp';
  }
  expect(Object.fromEntries(imageResponses)).toEqual(expectedResponses);
  expect(errors).toEqual([]);
});

test('alle objecten zijn zichtbaar bij selectie en hebben een eigen maat', async ({ page }) => {
  await open(page);
  const catalog = await page.evaluate(() => objects.map(({ id, name, meters, kind }) => ({ id, name, meters, kind })));
  for (const { id, name, meters, kind } of catalog) {
    await choose(page, id);
    const button = objectButton(page, id);
    await expect(button).toBeInViewport();
    const drawnSize = 100 * meters / 10 ** await exponent(page);
    expect(drawnSize, id).toBeGreaterThan(95);
    expect(drawnSize, id).toBeLessThan(152);
    await expect(page.getByRole('region', { name, exact: true })).toBeVisible();
    await expect(page.locator('#measure')).toContainText(new RegExp(`^${kind}:`, 'i'));
    await expect(page.getByRole('button', { name: 'Sluiten' })).toBeFocused();
  }
  for (const [id, expected] of [
    ['zonnestelsel', 'Afstand:'], ['eiffeltoren', 'Hoogte:'], ['blauwe-vinvis', 'Lengte:'],
    ['voetbal', 'Diameter:'], ['proton', 'Karakteristieke maat:'],
  ]) {
    await choose(page, id);
    await expect(page.locator('#measure')).toContainText(expected);
  }
});

test('toont de echte exponent en zoomt via slider, knoppen, wiel, toetsen en slepen', async ({ page, browserName, isMobile }, info) => {
  await open(page);
  await setSlider(page, 0.25);
  await expect(page.locator('#scale')).toHaveText('100,25 m per 100 px');
  await expect(page.locator('#scale sup')).toHaveText('0,25');
  await expect(page.locator('#zoom')).toHaveAttribute('aria-valuetext', '10 tot de macht 0,25 meter per 100 pixels');
  await page.getByRole('button', { name: 'Inzoomen' }).click();
  await expect.poll(() => exponent(page)).toBe(-0.75);
  await page.getByRole('button', { name: 'Uitzoomen' }).click();
  await expect.poll(() => exponent(page)).toBe(0.25);

  await page.locator('#zoom').focus();
  await page.keyboard.press('ArrowRight');
  await expect.poll(() => exponent(page)).toBe(0.26);
  await page.locator('#plus').focus();
  await page.keyboard.press('+');
  await expect.poll(() => exponent(page)).toBe(-0.14);
  const stage = await page.locator('#stage').boundingBox();
  await page.mouse.move(stage.x + 25, stage.y + 30);
  if (browserName === 'webkit' && isMobile) {
    info.annotations.push({ type: 'wheel', description: 'Mobiele WebKit ondersteunt Playwright-muiswiel niet. De handler is getest met WheelEvent.' });
    await page.locator('#stage').dispatchEvent('wheel', { deltaY: 100 });
  } else {
    await page.mouse.wheel(0, 100);
  }
  await expect.poll(() => exponent(page)).toBe(0.04);
  await page.mouse.down();
  await page.mouse.move(stage.x + 120, stage.y + 30, { steps: 4 });
  await page.mouse.up();
  await expect.poll(() => exponent(page)).toBeLessThan(-0.5);
  await setSlider(page, -16);
  await page.locator('#plus').click();
  await expect.poll(() => exponent(page)).toBe(-16);
});

test('informatieknop behoudt focus na zoom en sluit met Escape en de sluitknop', async ({ page }) => {
  await open(page);
  await choose(page, 'aarde');
  await page.keyboard.press('Escape');
  await expect(page.locator('#detail')).toBeHidden();
  await expect(page.locator('#chooser')).toBeFocused();
  const button = objectButton(page, 'aarde');
  await button.focus();
  const element = await button.elementHandle();
  const start = await exponent(page);
  await setSlider(page, start + .1);
  await expect(button).toBeFocused();
  expect(await button.evaluate((current, previous) => current === previous, element)).toBe(true);
  await page.keyboard.press('Enter');
  await expect(page.locator('#detail')).toBeVisible();
  await page.getByRole('button', { name: 'Sluiten' }).click();
  await expect(button).toBeFocused();
});

test('schaalverhouding van zeven paren en constante zoomfactor in canvas', async ({ page }) => {
  await page.addInitScript(() => {
    const original = CanvasRenderingContext2D.prototype.clearRect;
    CanvasRenderingContext2D.prototype.clearRect = function (...args) {
      this.drawnSizes = [];
      this.measureLines = {};
      this.imageWidths = {};
      return original.apply(this, args);
    };
  });
  await open(page);
  const pairs = [
    ['aarde', 'jupiter'], ['jupiter', 'zon'], ['voetbal', 'mens'], ['zandkorrel', 'mier'],
    ['blauwe-vinvis', 'eiffeltoren'], ['eiffeltoren', 'mount-everest'], ['waterstofatoom', 'dna-diameter'],
  ];
  await page.evaluate(() => {
    const paint = drawShape;
    const fillRect = ctx.fillRect;
    const drawImage = ctx.drawImage;
    let id;
    ctx.drawImage = function (image, x, y, width, height) {
      this.imageWidths[id] = width;
      return drawImage.call(this, image, x, y, width, height);
    };
    ctx.fillRect = function (...coordinates) {
      (this.measureLines[id] ??= []).push(coordinates);
      return fillRect.apply(this, coordinates);
    };
    drawShape = function (placement) {
      id = placement.o.id;
      ctx.drawnSizes.push([id, placement.size]);
      paint(placement);
    };
  });
  for (const [small, large] of pairs) {
    const [a, b] = await page.evaluate(([small, large]) => [small, large].map(id => objects.find(o => o.id === id).meters), [small, large]);
    await setSlider(page, small === 'aarde' ? 8 : Math.log10(100 * b / 130));
    const n = await exponent(page);
    const sizes = Object.fromEntries(await page.evaluate(() => ctx.drawnSizes));
    expect(sizes[small], small).toBeCloseTo(100 * a / 10 ** n, 8);
    expect(sizes[large], large).toBeCloseTo(100 * b / 10 ** n, 8);
    expect(sizes[large] / sizes[small]).toBeCloseTo(b / a, 8);
    if (small === 'aarde') {
      await waitForImage(page, small);
      await waitForImage(page, large);
      const widths = await page.evaluate(() => ctx.imageWidths);
      expect(widths.aarde).toBeCloseTo(sizes.aarde, 8);
      expect(widths.jupiter).toBeCloseTo(sizes.jupiter, 8);
      expect(widths.jupiter / widths.aarde).toBeCloseTo(10.97316, 4);
    }
    const lines = await page.evaluate(() => ctx.measureLines);
    if (sizes.mens && [small, large].includes('mens')) expect(lines.mens[0][2]).toBeCloseTo(sizes.mens, 8);
    if ([small, large].includes('eiffeltoren')) expect(lines.eiffeltoren[0][3]).toBeCloseTo(sizes.eiffeltoren, 8);
  }
  await choose(page, 'zonnestelsel');
  await nextDraw(page);
  const orbit = await page.evaluate(() => [ctx.measureLines.zonnestelsel[0], Object.fromEntries(ctx.drawnSizes).zonnestelsel]);
  expect(orbit[0][2]).toBeCloseTo(orbit[1], 8);
  expect(orbit[0][3]).toBe(1.5);

  await choose(page, 'jupiter');
  await page.keyboard.press('Escape');
  await nextDraw(page);
  const initial = await exponent(page);
  const measure = () => page.evaluate(() => Object.fromEntries(ctx.drawnSizes).jupiter);
  const position = () => objectButton(page, 'jupiter').evaluate(button => [button.dataset.x, button.dataset.y]);
  const startSize = await measure();
  const startPosition = await position();
  await setSlider(page, initial + .5);
  expect(startSize / await measure()).toBeCloseTo(Math.sqrt(10), 8);
  expect(await position()).toEqual(startPosition);
  await setSlider(page, initial);
  expect(await measure()).toBeCloseTo(startSize, 8);
});

test('WebP-silhouetten vullen hun fysieke breedte op het canvas', async ({ page }) => {
  await open(page);
  for (const id of illustrated) {
    await choose(page, id);
    await waitForImage(page, id);
    const dimensions = await page.evaluate(key => {
      const object = objects.find(o => o.id === key);
      const size = sizeInPixels(object.meters, center);
      const button = buttons.get(key);
      const dpr = Math.min(devicePixelRatio, 2);
      const x = Number(button.dataset.x), y = Number(button.dataset.y);
      const left = Math.floor((x - size / 2) * dpr) - 2;
      const right = Math.ceil((x + size / 2) * dpr) + 2;
      const width = right - left;
      const image = imageCache.get(key).img;
      const halfHeight = size * image.naturalHeight / image.naturalWidth / 2;
      const top = Math.floor((y - halfHeight) * dpr);
      const bottom = Math.ceil((y + halfHeight) * dpr);
      const pixels = ctx.getImageData(left, top, width, bottom - top).data;
      const alpha = new Uint8Array(width);
      for (let i = 3; i < pixels.length; i += 4) {
        const x = ((i - 3) / 4) % width;
        alpha[x] = Math.max(alpha[x], pixels[i]);
      }
      return {
        expected: size * dpr,
        actual: alpha.findLastIndex(a => a >= 128) - alpha.findIndex(a => a >= 128) + 1,
      };
    }, id);
    expect(Math.abs(dimensions.actual - dimensions.expected), id).toBeLessThan(3);
  }
});

test('WebP-laadfout schakelt over op de SVG en past de bronvermelding aan', async ({ page }) => {
  await page.route('**/assets/aarde.webp', route => route.abort());
  await open(page);
  await choose(page, 'aarde');
  await waitForImage(page, 'aarde');
  expect(await page.evaluate(() => imageCache.get('aarde').img.currentSrc)).toMatch(/aarde\.svg$/);
  await expect(page.locator('#credit')).toContainText('oorspronkelijke schematische SVG');
});

test('twee laadfouten houden schaalbeeld, selectie en informatie bereikbaar', async ({ page }) => {
  await page.route('**/assets/aarde.webp', route => route.abort());
  await page.route('**/assets/aarde.svg', route => route.abort());
  await open(page);
  await choose(page, 'aarde');
  await expect.poll(() => page.evaluate(() => imageCache.get('aarde')?.state)).toBe('error');
  await expect(page.locator('#credit')).toHaveText('Weergave: schematische maat.');
  await expect(objectButton(page, 'aarde')).toBeInViewport();
  await expect(page.getByRole('region', { name: 'Aarde', exact: true })).toBeVisible();
});

test('plaatsing, targets en gekozen object blijven bruikbaar na draaien en verkleinen', async ({ page }) => {
  await open(page);
  const original = page.viewportSize();
  for (const viewport of [original, { width: original.height, height: original.width }, { width: 320, height: 568 }]) {
    await page.setViewportSize(viewport);
    for (const id of [...illustrated, 'waarneembare-heelal']) {
      await choose(page, id);
      await expect(objectButton(page, id)).toBeVisible();
      if (illustrated.includes(id)) await waitForImage(page, id);
      else await nextDraw(page);
      const geometry = await page.evaluate(() => {
        const sr = stage.getBoundingClientRect();
        const statusBounds = status.getBoundingClientRect();
        const overlaps = (a, b) => a.right > b.left && a.left < b.right && a.bottom > b.top && a.top < b.bottom;
        const all = [...buttons].map(([id, button]) => {
          const r = button.getBoundingClientRect();
          const size = sizeInPixels(objects.find(o => o.id === id).meters, center);
          const x = Number(button.dataset.x) + sr.left, y = Number(button.dataset.y) + sr.top;
          const entry = imageCache.get(id);
          const height = entry?.state === 'ready' ? size * entry.img.naturalHeight / entry.img.naturalWidth : size;
          return { id, label: r, shape: { left: x-size/2, right: x+size/2, top: y-height/2, bottom: y+height/2 } };
        });
        const failures = [];
        for (const { id, label, shape } of all) {
          if (label.width < 43.99 || label.height < 43.99) failures.push(id + ' doel');
          for (const bounds of [label, shape]) {
            if (bounds.left < sr.left || bounds.right > sr.right || bounds.top < sr.top || bounds.bottom > sr.bottom) failures.push(id + ' buiten beeld');
            if (overlaps(bounds, statusBounds)) failures.push(id + ' status');
            if (all.some(other => other.id !== id && (overlaps(bounds, other.label) || overlaps(bounds, other.shape)))) failures.push(id + ' overlap');
          }
        }
        return { failures, overflow: document.documentElement.scrollWidth - innerWidth };
      });
      expect(geometry, `${viewport.width} × ${viewport.height}, ${id}`).toEqual({ failures: [], overflow: 0 });
    }
  }
});

test('focus, contrast, namen en aanraakdoelen in hoofdscherm en informatiepaneel', async ({ page }) => {
  await open(page);
  await page.keyboard.press('Tab');
  const focus = await page.evaluate(() => ({
    button: document.activeElement.matches('button'),
    width: getComputedStyle(document.activeElement).outlineWidth,
    style: getComputedStyle(document.activeElement).outlineStyle,
  }));
  expect(focus).toEqual({ button: true, width: '3px', style: 'solid' });
  const controls = ['chooser', 'minus', 'plus', 'zoom', 'close'];
  if (await page.locator('#fullscreen').isVisible()) controls.push('fullscreen');
  for (const id of controls) {
    if (id === 'close') await choose(page, 'aarde');
    const box = await page.locator('#' + id).boundingBox();
    expect(box.height, id).toBeGreaterThanOrEqual(43.99);
    expect(box.width, id).toBeGreaterThanOrEqual(43.99);
  }
  const audit = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze();
  expect(audit.violations.map(({ id, nodes }) => ({ id, targets: nodes.map(node => node.target) }))).toEqual([]);
});

test('volledig scherm schakelt in en uit via toetsenbord', async ({ page }, info) => {
  await open(page);
  const enabled = await page.evaluate(() => document.fullscreenEnabled);
  const button = page.locator('#fullscreen');
  if (!enabled) {
    info.annotations.push({ type: 'platform', description: 'Fullscreen API niet beschikbaar' });
    await expect(button).toBeHidden();
    return;
  }
  await button.focus();
  await page.keyboard.press('Enter');
  await expect(button).toHaveAttribute('aria-pressed', 'true');
  expect(await page.evaluate(() => document.fullscreenElement === document.documentElement)).toBe(true);
  await page.keyboard.press('Enter');
  await expect(button).toHaveAttribute('aria-pressed', 'false');
});

test('touch-tik, sleep, pinch en herstel na beëindiging', async ({ browser, browserName, page, baseURL, isMobile, deviceScaleFactor }, info) => {
  const context = await browser.newContext({ viewport: page.viewportSize(), hasTouch: true, baseURL, isMobile, deviceScaleFactor });
  try {
    const touchPage = await context.newPage();
    await open(touchPage);
    await touchPage.locator('#plus').tap();
    await expect.poll(() => exponent(touchPage)).toBe(-1);
    const stage = await touchPage.locator('#stage').boundingBox();
    if (browserName === 'chromium') {
      const cdp = await context.newCDPSession(touchPage);
      const touch = (type, points) => cdp.send('Input.dispatchTouchEvent', {
        type, touchPoints: points.map(([x, y], id) => ({ x: stage.x + x, y: stage.y + y, id })),
      });
      await touch('touchStart', [[35, 35]]);
      await touch('touchMove', [[105, 35]]);
      await touch('touchEnd', []);
      await expect.poll(() => exponent(touchPage)).toBeLessThan(-1.4);
      await setSlider(touchPage, 0);
      await touch('touchStart', [[100, 35], [160, 35]]);
      await touch('touchMove', [[70, 35], [190, 35]]);
      await touch('touchEnd', []);
    } else {
      info.annotations.push({ type: 'touch', description: 'Tik via Playwright. Sleep en pinch via gesynthetiseerde PointerEvents.' });
      await touchPage.evaluate(() => {
        // Synthetische PointerEvents krijgen geen native pointer capture.
        stage.setPointerCapture = () => {};
        const emit = (type, pointerId, clientX) => stage.dispatchEvent(new PointerEvent(type, {
          pointerId, pointerType: 'touch', clientX, clientY: 35, button: 0,
        }));
        emit('pointerdown', 1, 35);
        emit('pointermove', 1, 105);
        emit('pointercancel', 1, 105);
      });
      await expect.poll(() => exponent(touchPage)).toBeLessThan(-1.4);
      await setSlider(touchPage, 0);
      await touchPage.evaluate(() => {
        const emit = (type, pointerId, clientX) => stage.dispatchEvent(new PointerEvent(type, {
          pointerId, pointerType: 'touch', clientX, clientY: 35, button: 0,
        }));
        emit('pointerdown', 1, 100);
        emit('pointerdown', 2, 160);
        emit('pointermove', 1, 70);
        emit('pointermove', 2, 190);
        emit('pointerup', 2, 190);
        emit('pointerup', 1, 70);
      });
    }
    await expect.poll(() => exponent(touchPage)).toBe(-.3);
    await expect.poll(() => touchPage.evaluate(() => pointers.size)).toBe(0);
    await touchPage.locator('#minus').tap();
    await expect.poll(() => exponent(touchPage)).toBe(.7);
  } finally {
    await context.close();
  }
});
