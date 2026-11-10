// Node + Playwright + Chromium. Alleen publieke GET-verzoeken, geen hostingwijzigingen.
// Standaard: homepage, vakfilters en de route die de favicon-404 reproduceert.
// --routes: ook alle lokale links op de homepage (de vastgelegde run deed dit).
const { chromium } = require('playwright');
const fs = require('node:fs');
const path = require('node:path');

(async () => {
  const output = process.env.OUTPUT_DIR || '/tmp/oefenlab-browser-evidence';
  fs.mkdirSync(output, { recursive: true });
  const browser = await chromium.launch({
    executablePath: process.env.BROWSER_EXECUTABLE || '/usr/bin/chromium',
    headless: process.env.HEADED !== '1',
    args: ['--no-sandbox', `--log-net-log=${path.join(output, 'netlog.json')}`],
    ...(process.env.HTTPS_PROXY ? { proxy: { server: process.env.HTTPS_PROXY } } : {}),
  });
  const results = [];
  function observe(page, url) {
    const record = { url, bad: [], errors: [] };
    page.on('response', response => {
      if (response.status() >= 400) record.bad.push({
        url: response.url(), status: response.status(), type: response.request().resourceType(),
      });
    });
    page.on('console', message => {
      if (message.type() === 'error') record.errors.push({ text: message.text(), location: message.location() });
    });
    page.on('pageerror', error => record.errors.push({ pageerror: error.message }));
    page.on('requestfailed', request => record.errors.push({ url: request.url(), failure: request.failure() }));
    results.push(record);
    return record;
  }
  try {
    const page = await browser.newPage({ viewport: { width: 1280, height: 850 } });
    const home = observe(page, 'https://jtreinders.nl/');
    await page.goto(home.url, { waitUntil: 'networkidle', timeout: 30000 });
    const links = await page.locator('a[href]').evaluateAll(elements => [...new Set(elements
      .map(element => element.href)
      .filter(url => url.startsWith('https://jtreinders.nl/') && !url.includes('#')))]);
    home.filters = await page.locator('[data-filter-vak]').evaluateAll(elements =>
      elements.map(element => element.getAttribute('data-filter-vak')));
    for (const filter of home.filters) {
      await page.locator(`[data-filter-vak="${filter}"]`).first().click();
      for (let y = 0; y < await page.evaluate(() => document.body.scrollHeight); y += 650) {
        await page.evaluate(position => scrollTo(0, position), y);
        await page.waitForTimeout(100);
      }
      await page.waitForTimeout(800);
      await page.evaluate(() => scrollTo(0, 0));
    }
    const routes = process.argv.includes('--routes') ? links : ['https://jtreinders.nl/rekenen/start/index.html'];
    for (const url of routes) {
      const tab = await browser.newPage();
      const record = observe(tab, url);
      try {
        await tab.goto(url, { waitUntil: 'load', timeout: 20000 });
        await tab.waitForTimeout(600);
        await tab.evaluate(() => scrollTo(0, document.body.scrollHeight));
        await tab.waitForTimeout(300);
      } catch (error) {
        record.errors.push({ navigation: error.message.split('\n')[0] });
      }
      await tab.close();
    }
    fs.writeFileSync(path.join(output, 'browser.json'), JSON.stringify({
      time: new Date().toISOString(), browser: await browser.version(), results,
    }, null, 2));
  } finally {
    await browser.close(); // Sluit NetLog af zodat HTTP-status en faviconrequest leesbaar zijn.
  }
})();
