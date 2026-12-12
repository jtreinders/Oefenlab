import { chromium, firefox, webkit } from 'playwright';
import { spawn } from 'node:child_process';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { setTimeout } from 'node:timers/promises';

const repo = fileURLToPath(new URL('../../../', import.meta.url));
const path = '/bronnen/schaallab/prototype.html';
const url = 'http://127.0.0.1:8767' + path;
const sources = [['herstel', await readFile(repo + path, 'utf8')]];
if (process.env.SCHAALLAB_BASELINE) {
  sources.unshift(['basis', await readFile(process.env.SCHAALLAB_BASELINE, 'utf8')]);
}
const server = spawn('python3', ['-m', 'http.server', '8767', '--bind', '127.0.0.1'], { cwd: repo, stdio: 'ignore' });
const engines = { chromium, firefox, webkit };
const selectedEngines = (process.env.SCHAALLAB_ENGINES || 'chromium,firefox,webkit').split(',');

async function waitForServer() {
  for (let attempt = 0; attempt < 30; attempt++) {
    try {
      if ((await fetch(url)).ok && server.exitCode === null) return;
    } catch {}
    await setTimeout(100);
  }
  throw new Error('De lokale HTTP-server kwam niet op.');
}

async function measure(browser, browserName, html, viewport, mobile) {
  const context = await browser.newContext({ viewport, deviceScaleFactor: mobile ? 2 : 1, hasTouch: mobile,
    isMobile: mobile && browserName !== 'firefox' });
  try {
    const page = await context.newPage();
    await page.route(url, route => route.fulfill({ contentType: 'text/html; charset=UTF-8', body: html }));
    await page.goto(url);
    const illustrations = await page.evaluate(async () => {
      const timings = {};
      for (const [id, asset] of Object.entries(imageManifest)) {
        // Gebruik de normale luie laadroute en decodeer dezelfde afbeelding.
        const o = objects.find(item => item.id === id);
        const start = performance.now();
        if (!imageCache.has(id)) imageFor(o);
        await imageCache.get(id).img.decode();
        const resource = performance.getEntriesByName(new URL(asset.src, location.href).href).at(-1);
        timings[id] = { httpMs: resource?.duration ?? null, readyMs: performance.now() - start,
          bytes: resource?.decodedBodySize ?? null };
      }
      return timings;
    });
    await page.evaluate(() => {
      for (let i = 0; i < 220; i++) {
        const meters = 10 ** (-1.35 + i / 219 * 1.5);
        objects.push({ id: 'proef-' + i, name: 'Testobject ' + i, meters, log: Math.log10(meters),
          kind: 'diameter', color: '#7489ab' });
      }
    });
    const cdp = browserName === 'chromium' ? await context.newCDPSession(page) : null;
    if (cdp) {
      await cdp.send('HeapProfiler.collectGarbage');
    }
    const heapBefore = cdp ? await cdp.send('Runtime.getHeapUsage') : null;
    const result = await page.evaluate(async () => {
      const run = draw;
      const durations = [];
      let peakLabels = 0;
      let added = 0, removed = 0, domMs = 0;
      const collect = records => {
        for (const record of records) {
          added += [...record.addedNodes].filter(node => node.classList?.contains('item')).length;
          removed += [...record.removedNodes].filter(node => node.classList?.contains('item')).length;
        }
      };
      const observer = new MutationObserver(collect);
      observer.observe(stage, { childList: true });
      const create = document.createElement;
      document.createElement = function (name, ...args) {
        const start = performance.now();
        const node = create.call(this, name, ...args);
        if (name === 'button') domMs += performance.now() - start;
        return node;
      };
      const append = stage.append;
      stage.append = function (...args) {
        const start = performance.now();
        append.apply(this, args);
        domMs += performance.now() - start;
      };
      const remove = Element.prototype.remove;
      Element.prototype.remove = function () {
        const start = performance.now();
        remove.call(this);
        if (this.classList.contains('item')) domMs += performance.now() - start;
      };
      draw = function () {
        const start = performance.now();
        run();
        durations.push(performance.now() - start);
        peakLabels = Math.max(peakLabels, stage.getElementsByClassName('item').length);
      };
      const timestamps = [];
      const frame = () => new Promise(done => requestAnimationFrame(done));
      for (let i = 0; i < 121; i++) {
        timestamps.push(await frame());
        if (i < 120) set(.2 + .55 * Math.sin(i / 10));
      }
      collect(observer.takeRecords());
      observer.disconnect();
      draw = run;
      document.createElement = create;
      stage.append = append;
      Element.prototype.remove = remove;
      const sorted = durations.toSorted((a, b) => a - b);
      return {
        catalogus: objects.length,
        frames: durations.length,
        fps: 120000 / (timestamps.at(-1) - timestamps[0]),
        renderMediaanMs: sorted[Math.floor(sorted.length / 2)],
        renderP95Ms: sorted[Math.ceil(sorted.length * .95) - 1],
        piekLabels: peakLabels,
        domToegevoegd: added,
        domVerwijderd: removed,
        domMutatieMs: domMs,
        canvasBytesRgba: canvas.width * canvas.height * 4,
      };
    });
    if (cdp) await cdp.send('HeapProfiler.collectGarbage');
    const heapAfter = cdp ? await cdp.send('Runtime.getHeapUsage') : null;
    return { ...result, heapVoorBytes: heapBefore?.usedSize ?? null, heapNaBytes: heapAfter?.usedSize ?? null, illustrations };
  } finally {
    await context.close();
  }
}

try {
  await waitForServer();
  const results = [];
  for (const name of selectedEngines) {
    const browser = await engines[name].launch();
    try {
      for (const [version, html] of sources) {
        for (const [device, viewport] of [
          ['desktop', { width: 1440, height: 900 }],
          ['mobiel', { width: 390, height: 844 }],
        ]) {
          const result = await measure(browser, name, html, viewport, device === 'mobiel');
          results.push({ browser: name, browserVersion: browser.version(), versie: version, apparaat: device, ...result });
        }
      }
    } finally {
      await browser.close();
    }
  }
  console.log(JSON.stringify(results, null, 2));
} finally {
  server.kill();
}
