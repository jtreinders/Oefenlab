/* Snelle controle van het Meetlab-onderdeel Concentratie (src/concentratie.js).
   Maakt per niveau en hulpstand veel opgaven en rekent de goede antwoorden na,
   laadt de uitleg (met foto's) en het Vrij proberen, en meldt fouten in de console of ontbrekende bestanden.
   Gebruik (vanuit de repository): node bronnen/stoffenlab/tests/concentratie.cjs
   Nodig: Node met Playwright. Chromium: zet CHROME=/pad/naar/chrome als Playwright er geen eigen heeft. */
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path'), http = require('http');
const ROOT = path.resolve(__dirname, '../../../site');
const TYPES = {'.html':'text/html','.js':'text/javascript','.mjs':'text/javascript','.css':'text/css','.woff2':'font/woff2','.webp':'image/webp','.jpg':'image/jpeg','.png':'image/png','.svg':'image/svg+xml','.json':'application/json'};
const missend = [];
const srv = http.createServer((req, rsp) => {
  const p = path.join(ROOT, decodeURIComponent(req.url.split('?')[0]));
  if (!p.startsWith(ROOT) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) { missend.push(req.url); rsp.writeHead(404); rsp.end(); return; }
  rsp.writeHead(200, {'Content-Type': TYPES[path.extname(p)] || 'application/octet-stream'}); fs.createReadStream(p).pipe(rsp);
});
(async () => {
  await new Promise(r => srv.listen(0, '127.0.0.1', r));
  const url = `http://127.0.0.1:${srv.address().port}/scheikunde/meetlab.html?onderdeel=cn`;
  const browser = await chromium.launch(process.env.CHROME ? {executablePath: process.env.CHROME} : {});
  const page = await browser.newPage({viewport: {width: 1280, height: 900}});
  const fouten = [];
  page.on('pageerror', e => fouten.push('pagina: ' + e.message));
  page.on('console', m => { if (m.type() === 'error') fouten.push('console: ' + m.text()); });
  await page.goto(url); await page.waitForTimeout(400);
  const r = await page.evaluate(() => {
    const uit = {fout: [], soorten: {}, n: 0};
    if (!LEVELS.some(l => l.id === 'cn')) uit.fout.push('cn staat niet in het leerpad');
    for (const niv of ['vmbo', 'havo']) for (const sup of ['full', 'medium', 'none']) for (let i = 0; i < 150; i++) {
      let it; try { it = GEN.cn(sup, niv); } catch (e) { uit.fout.push(`${niv}/${sup}: ${e.message}`); continue; }
      uit.n++; uit.soorten[it.key.slice(0, 3)] = 1;
      if (!it.steps.length) uit.fout.push('geen stappen: ' + it.label);
      for (const s of it.steps) {
        if (s.t === 'num') for (const f of s.fields) if (!Number.isFinite(f.want) || f.want <= 0) uit.fout.push(`ongeldig antwoord ${f.want} in ${it.label}`);
        if (s.t === 'choice' && !s.opts.some(o => o.v === s.right)) uit.fout.push('goed antwoord ontbreekt bij keuze: ' + it.label);
      }
      // rekenkundige controle: c = m / V voor de berekenopgaven
      const last = it.steps[it.steps.length - 1];
      const m = it.prompt.match(/opgelost: <b>([\d,]+) g/), v = it.prompt.match(/volume oplossing: <b>([\d,]+) (m?L)/);
      if (m && v && last.fields) { const mm = +m[1].replace(',', '.'), vv = +v[1].replace(',', '.') / (v[2] === 'mL' ? 1000 : 1);
        if (Math.abs(mm / vv - last.fields[0].want) > last.fields[0].want * .012) uit.fout.push(`rekenfout: ${mm} g / ${vv} L ≠ ${last.fields[0].want}`); }
      try { const Qv = it.view({done: true, si: 0}); if (!Qv.html) uit.fout.push('leeg beeld: ' + it.label); } catch (e) { uit.fout.push('beeld: ' + e.message); }
    }
    const W = buildWalks().cn; if (!W || W.length < 6) uit.fout.push('uitleg ontbreekt');
    uit.fotos = W.map(s => s.v().html).join('').match(/concentratie\/[a-z-]+\.webp/g);
    if (!SAMV.cn) uit.fout.push('samenvatting ontbreekt');
    if (!LABFN.cn) uit.fout.push('vrij proberen ontbreekt');
    return uit;
  });
  // uitleg en vrij proberen echt tonen
  for (const t of ['Uitleg', 'Vrij proberen']) {
    const b = page.locator('button', {hasText: t}).first(); if (await b.count()) { await b.click(); await page.waitForTimeout(300); }
  }
  for (const f of new Set(r.fotos || [])) { const res = await page.request.get(`http://127.0.0.1:${srv.address().port}/img/meten/${f}`); if (!res.ok()) fouten.push('foto ontbreekt: ' + f); }
  await page.setViewportSize({width: 390, height: 844}); await page.waitForTimeout(200);
  const breed = await page.evaluate(() => document.documentElement.scrollWidth); if (breed > 392) fouten.push('horizontaal scrollen op 390 px: ' + breed);
  await browser.close(); srv.close();
  const alle = r.fout.concat(fouten, missend.filter(u => !u.includes('favicon')).map(u => '404: ' + u));
  console.log(`${r.n} opgaven gemaakt, soorten: ${Object.keys(r.soorten).sort().join(' ')}; ${new Set(r.fotos).size} foto's in de uitleg.`);
  if (alle.length) { [...new Set(alle)].slice(0, 30).forEach(x => console.log('FOUT', x)); process.exit(1); }
  console.log('Concentratie in orde.');
})().catch(e => { console.error(e); process.exit(1); });
