// Browsercontrole (alleen op verzoek of vóór een merge): node bronnen/verkeerslab/tests/browser.cjs [poort]
// Start eerst in site/: python3 -m http.server 8765
const {chromium} = require('playwright');
(async () => {
  const poort = process.argv[2] || 8765, b = await chromium.launch(), fouten = [];
  for (const W of [390, 1280]) {
    const p = await b.newPage({viewport: {width: W, height: 900}});
    p.on('pageerror', e => fouten.push(W + ': ' + e.message)); p.on('console', m => { if (m.type() === 'error') fouten.push(W + ': ' + m.text()); });
    await p.goto(`http://localhost:${poort}/natuurkunde/verkeerslab.html`); await p.waitForTimeout(300);
    if (await p.evaluate(() => Verkeerslab.toestand().TAB) !== 'vrij') fouten.push(W + ': start niet in Vrij proberen');
    const nan = async w => { if (/NaN|undefined/.test(await p.innerHTML('#scene'))) fouten.push(`${W}: NaN in ${w}`); };
    // reageren en remmen, met vaste reactietijd, voor elk voertuig
    for (const v of ['car', 'train', 'bike', 'runner']) {
      await p.selectOption('#vehicle', v); await p.selectOption('#mode', 'fixed'); await p.click('#start');
      await p.waitForFunction(() => Verkeerslab.getResult(), null, {timeout: 90000}).catch(() => fouten.push(W + ': geen resultaat bij ' + v)); await nan('remmen ' + v);
      await p.click('#reset');
    }
    for (const [d, go] of [['twee', '#tgo'], ['apk', '#ago'], ['botsing', '#bgo'], ['hoofdsteun', '#hgo'], ['veilig', '#vgo']]) {
      await p.selectOption('#deel', d); await p.click(go); await p.waitForTimeout(2500); await nan(d);
    }
    for (const g of [[1, 1, 1], [0, 0, 0], [1, 0, 1], [0, 1, 1]]) { const w = await p.evaluate(g => Verkeerslab.botsWaarden(30, ...g), g); if (!(w.F > 0 && isFinite(w.F))) fouten.push('botsWaarden ' + g); }
    for (let lv = 1; lv <= 8; lv++) {
      await p.evaluate(() => Verkeerslab.kiesTab('oefen')); await p.click(`[data-start="${lv}"]`);
      for (let i = 0; i < 6; i++) {
        for (let guard = 0; guard < 6; guard++) {
          const st = await p.evaluate(() => Verkeerslab.toestand().Q);
          if (st.af) break;
          const a = st.stappen[st.stap];
          if (typeof a === 'string') await p.locator('.choice:not([disabled])', {hasText: a}).first().click();
          else { const inp = p.locator('form.inrow input:not([disabled])'); await inp.fill(String(Math.round(a * 1000) / 1000).replace('.', ',')); await inp.press('Enter'); }
          await p.waitForTimeout(30);
        }
        if (!(await p.evaluate(() => Verkeerslab.toestand().Q.af))) throw Error(`niveau ${lv} vraag ${i + 1} niet af te maken`);
        await p.click('#verder');
      }
      const r = await p.evaluate(() => Verkeerslab.toestand().R);
      if (r.goed !== 6) throw Error(`niveau ${lv}: ${r.goed} van 6 goed`);
      await p.click('#terugpad');
    }
    const v = await p.evaluate(() => JSON.parse(localStorage.getItem('verkeerslab-voortgang')));
    if (Object.values(v).filter(x => x.mastered).length !== 8) throw Error('voortgang niet bewaard');
    await p.evaluate(() => Verkeerslab.kiesTab('uitleg')); for (let i = 0; i < 7; i++) { await p.click('#wvol'); await p.waitForTimeout(100); }
    await nan('uitleg');
    const sw = await p.evaluate(() => document.documentElement.scrollWidth);
    if (sw > W) fouten.push(`${W}: horizontaal scrollen (${sw})`);
    await p.close();
  }
  await b.close();
  if (fouten.length) { console.error(fouten.join('\n')); process.exit(1); }
  console.log('PASS verkeerslab: 4 voertuigen, 5 onderdelen, 8 niveaus × 6 vragen, voortgang, uitleg; 390 en 1280 px');
})();
