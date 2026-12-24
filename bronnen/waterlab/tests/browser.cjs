/* Browsertest Waterlab (alleen op verzoek van JT of door een agent vóór een merge).
   node bronnen/waterlab/tests/browser.cjs   — CHROME=/pad/naar/chrome als Playwright er geen eigen heeft.
   Doet per onderdeel een ronde van 6 vragen foutloos, opent Vrij proberen en loopt alle uitlegstappen door,
   op 1280 en 390 px. Faalt bij JavaScript-fouten, verzoeken naar buiten, horizontaal scrollen of een vastgelopen ronde. */
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path'), http = require('http');
const ROOT = path.resolve(__dirname, '../../../site');
const TYPES = {'.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2', '.jpg': 'image/jpeg'};
const srv = http.createServer((q, s) => { const p = path.join(ROOT, decodeURIComponent(q.url.split('?')[0]));
  if (!p.startsWith(ROOT) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) { s.writeHead(404); s.end(); return; }
  s.writeHead(200, {'Content-Type': TYPES[path.extname(p)] || 'application/octet-stream'}); fs.createReadStream(p).pipe(s); });

(async () => {
  await new Promise(r => srv.listen(0, '127.0.0.1', r));
  const BASE = `http://127.0.0.1:${srv.address().port}/natuurkunde/waterlab/index.html`;
  const b = await chromium.launch({...(process.env.CHROME ? {executablePath: process.env.CHROME} : {}), args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader']});
  const fout = [];
  for (const w of [1280, 390]) {
    const p = await b.newPage({viewport: {width: w, height: 900}});
    p.on('pageerror', e => fout.push(`${w}: JS-fout ${e.message}`));
    p.on('console', m => { if (m.type() === 'error') fout.push(`${w}: console ${m.text()}`); });
    p.on('request', r => { const u = r.url(); if (!u.startsWith('http://127.0.0.1') && !u.startsWith('data:')) fout.push(`${w}: verzoek naar buiten ${u}`); });
    await p.goto(BASE + '?tab=oefen'); await p.waitForFunction(() => window.WATERLAB);
    const ids = await p.evaluate(() => WATERLAB.ONDERDELEN.map(o => o.id));
    // Oefenen: per onderdeel een ronde foutloos
    for (const id of ids) {
      await p.click(`[data-start="${id}"]`);
      for (let v = 0; v < 6; v++) {
        for (let k = 0; k < 4; k++) {
          const st = await p.evaluate(() => { const Q = WATERLAB.Q; if (!Q || Q.si >= Q.stappen.length) return 'klaar'; return {i: Q.si, ...Q.stappen[Q.si]}; });
          if (st === 'klaar') break;
          if (st.soort === 'kies') await p.locator(`.choice[data-i="${st.i}"]`).filter({hasText: st.goed}).first().click();
          else { await p.fill(`#in${st.i}`, String(st.goed).replace('.', ',')); await p.click(`form[data-form="${st.i}"] button`); }
        }
        const ok = await p.evaluate(() => WATERLAB.Q && WATERLAB.Q.si >= WATERLAB.Q.stappen.length && !WATERLAB.Q.fout);
        if (!ok) { fout.push(`${w}: ${id} vraag ${v + 1} niet foutloos af te ronden: ${await p.evaluate(() => JSON.stringify(WATERLAB.Q && {big: WATERLAB.Q.big, si: WATERLAB.Q.si}))}`); break; }
        await p.click('#verder');
      }
      const res = await p.evaluate(() => document.querySelector('.sumgrid b')?.textContent);
      if (res !== '6') fout.push(`${w}: ${id} resultaat ${res}`);
      await p.click('#terugpad');
    }
    const beheerst = await p.evaluate(() => document.querySelectorAll('ol.path li.mastered').length);
    if (beheerst !== ids.length) fout.push(`${w}: ${beheerst} van ${ids.length} onderdelen beheerst`);
    // Vrij proberen en Uitleg per onderdeel
    for (const id of ids.filter(x => x !== 'door')) {
      await p.goto(`${BASE}?tab=vrij&onderdeel=${id}`); await p.waitForTimeout(300);
      for (const sel of ['#gas', '[data-n="2"]', '[data-o="3"]', '[data-d="reservoir"]', '[data-a="ijs"]', '#zout']) { const el = await p.$(sel); if (el && await el.isEnabled()) { await el.click(); await p.waitForTimeout(150); } }
      await p.goto(`${BASE}?tab=uitleg&onderdeel=${id}`); await p.waitForTimeout(200);
      for (let s = 0; s < 8; s++) { const nx = await p.$('#wvol'); if (!nx || !(await nx.isEnabled())) break; await nx.click(); await p.waitForTimeout(120); }
      const sw = await p.evaluate(() => document.documentElement.scrollWidth);
      if (sw > w + 1) fout.push(`${w}: ${id} horizontaal scrollen (${sw} px)`);
    }
    // De echte nieuwe Uitleg-route: beide temperaturen, pauze/reduced motion, feedback zonder score.
    await p.emulateMedia({reducedMotion:'reduce'});
    await p.goto(`${BASE}?tab=uitleg&onderdeel=koken`);
    await p.waitForFunction(()=>window.WATERLAB);
    await p.locator('.walkdots [data-i="4"]').click();
    await p.locator('[data-kookvergelijk="verdampen"]').waitFor();
    await p.locator('#pauze').click();
    const vergelijkBellen = p.locator('#scene ellipse[fill="url(#water-dampbel)"]');
    const voortgang = await p.evaluate(()=>localStorage.getItem('waterlab-voortgang'));
    if (await vergelijkBellen.count() || !await p.evaluate(()=>WATERLAB.S.T===20&&WATERLAB.V.kijk==='oppervlak'&&WATERLAB.V.pauze))
      fout.push(`${w}: vergelijkingsbeeld start niet bij verdamping zonder dampbellen`);
    await p.locator('[data-kookvergelijk="koken"]').click();
    if (!await p.locator('#kookvergelijk-fb.bad').count() || !await vergelijkBellen.count() ||
        !await p.evaluate(()=>WATERLAB.S.T===100&&WATERLAB.S.gas&&WATERLAB.V.pauze))
      fout.push(`${w}: bij koken ontbreken dampbellen, temperatuur of feedback in gepauzeerd beeld`);
    await p.locator('[data-kookvergelijk="verdampen"]').click();
    if (!await p.locator('#kookvergelijk-fb.good').count() || await vergelijkBellen.count() ||
        !await p.evaluate(()=>WATERLAB.S.T===20&&!WATERLAB.S.gas&&WATERLAB.V.pauze))
      fout.push(`${w}: terugschakelen naar verdampen werkt niet`);
    if (voortgang !== await p.evaluate(()=>localStorage.getItem('waterlab-voortgang')) ||
        await p.evaluate(()=>document.documentElement.scrollWidth) > w + 1)
      fout.push(`${w}: uitleg wijzigt voortgang of veroorzaakt horizontaal scrollen`);
    await p.locator('#wvol').click();
    if (await p.locator('[data-kookvergelijk]').count()) fout.push(`${w}: volgende uitlegstap toont nog de vergelijking`);
    await p.locator('#wvor').click();
    if (await p.locator('#kookvergelijk-fb').textContent()) fout.push(`${w}: herhaalde uitleg houdt oude feedback vast`);
    await p.emulateMedia({reducedMotion:'no-preference'});
    // Branderproef: echte verandering van massa, twee vlakke stukken, één voorspelling.
    await p.goto(`${BASE}?tab=vrij&onderdeel=fasen`);
    await p.locator('#vkies').selectOption('ijs0');
    await p.locator('[data-waterloep="smelten"]').waitFor({state:'attached'});
    if (!(await p.locator('[data-waterfase="ijs"]').count())||!(await p.locator('[data-waterfase="water"]').count())) fout.push(`${w}: smeltende ijsrand toont niet tegelijk ijs en water`);
    await p.locator('#vsp').getByRole('button', {name: 'Die blijft 0 °C'}).click();
    if (await p.locator('#fase-observatie p').count() || !await p.locator('#vfb.info').count()) fout.push(`${w}: verklapt de smeltvoorspelling vóór het verwarmen`);
    await p.locator('#snel').click();
    await p.locator('#gas').click();
    await p.locator('[data-fasevlak="smelten"]').waitFor({state: 'attached'});
    await p.locator('#vfb.good').waitFor();
    if (!await p.evaluate(() => WATERLAB.S.T === 0 && WATERLAB.S.ijs < 90)) fout.push(`${w}: smeltvlak komt niet overeen met de verandering in het model`);
    if (!(await p.locator('#fase-observatie').textContent()).includes('vaste patroon')) fout.push(`${w}: koppeling met het ijsrooster ontbreekt`);
    await p.locator('[data-fasevlak="koken"]').waitFor({state: 'attached'});
    if (!await p.evaluate(() => WATERLAB.S.T === 100 && WATERLAB.S.damp > 0)) fout.push(`${w}: kookvlak komt niet overeen met de verandering in het model`);
    if (await p.locator('#fase-observatie p').count() !== 2) fout.push(`${w}: beide waarnemingen ontbreken op hetzelfde diagram`);
    if (await p.evaluate(() => document.documentElement.scrollWidth) > w + 1) fout.push(`${w}: grafiekfeedback veroorzaakt horizontaal scrollen`);
    await p.locator('#opnieuw').click();
    if (await p.locator('#fase-observatie p, [data-fasevlak]').count()) fout.push(`${w}: Opnieuw wist de waarnemingen niet`);
    await p.locator('#vkies').selectOption('heet');
    await p.locator('[data-wateroppervlak]').waitFor({state:'attached'});
    await p.locator('[data-waterfase="damp"]').first().waitFor({state:'attached'});
    if (!await p.evaluate(() => WATERLAB.S.T < 100 && !WATERLAB.S.gas)) fout.push(`${w}: verdamping beneden het kookpunt ontbreekt`);
    await p.locator('#vsp').getByRole('button', {name: 'Die stijgt verder'}).click();
    if (await p.locator('#vsp').count() !== 1 || !await p.locator('#vfb.info').count()) fout.push(`${w}: kookproef mist de enkele, uitgestelde voorspelling`);
    await p.locator('#gas').click();
    await p.locator('#vfb.bad').waitFor();
    if (await p.locator('#fase-observatie p').count() !== 1 || !(await p.locator('#fase-observatie').textContent()).includes('dampbellen')) fout.push(`${w}: kookproef mist de uitleg over waterdamp`);
    // 3D-moleculen: ijs, water, lucht en terug naar 2D bij een ander beeld
    await p.goto(`${BASE}?tab=vrij&onderdeel=fasen`); await p.waitForSelector('.ol-ruimte [data-view="3d"]', {state: 'visible'});
    await p.click('.ol-ruimte [data-view="3d"]'); await p.waitForTimeout(600);
    const drie = async () => p.evaluate(() => { const e = document.querySelector('.ol-ruimte'); return {m: e.dataset.mode, k: e.dataset.sceneKey, f: e.dataset.error || '', s: e.querySelector('[data-status]').textContent}; });
    let d = await drie();
    if (/niet beschikbaar/.test(d.s)) console.log(`${w}: 3D niet beschikbaar in deze browser (geen WebGL); 3D-controle overgeslagen`);
    else {
      if (d.k !== 'ijs' || d.f) fout.push(`${w}: 3D ijs ${JSON.stringify(d)}`);
      await p.locator('#left select').nth(1).selectOption('water'); await p.waitForTimeout(600); d = await drie();
      if (d.k !== 'oppervlak' || d.f) fout.push(`${w}: 3D wateroppervlak ${JSON.stringify(d)}`);
      await p.locator('[data-k="water"]').click(); await p.waitForTimeout(600); d = await drie();
      if (d.k !== 'water' || d.f) fout.push(`${w}: 3D water ${JSON.stringify(d)}`);
      await p.click('text=de lucht erboven'); await p.waitForTimeout(600); d = await drie();
      if (!/^lucht/.test(d.k || '') || d.f) fout.push(`${w}: 3D lucht ${JSON.stringify(d)}`);
      await p.locator('#left select').first().selectOption('neerslag'); await p.waitForTimeout(600); d = await drie();
      if (d.m !== '2d') fout.push(`${w}: 3D blijft aan bij neerslag`);
    }
    await p.goto(`${BASE}?tab=vrij&onderdeel=fasen`);
    await p.locator('[data-fasen-beeld="deeltjes"]').click();
    await p.locator('#fase-temperatuur').fill('100');
    await p.locator('[data-fasebak-oppervlak]').waitFor({state:'attached'});
    const fasen=await p.locator('[data-waterbeeld="fasebak"]').getAttribute('data-fasen');
    if(fasen!=='vloeibaar gas'||await p.locator('[data-deeltje]').count()!==36) fout.push(`${w}: vergelijkingsbak mist zichtbare vloeistof en damp`);
    await p.close();
  }
  await b.close(); srv.close();
  if (fout.length) { console.log(fout.join('\n')); process.exit(1); }
  console.log('Water browsertest in orde: 8 rondes foutloos, Vrij proberen en Uitleg per onderdeel, 1280 en 390 px.');
})();
