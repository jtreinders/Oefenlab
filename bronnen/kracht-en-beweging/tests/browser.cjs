// Browsercontrole (alleen op verzoek of vóór een merge): node bronnen/kracht-en-beweging/tests/browser.cjs [poort]
// Start eerst in site/: python3 -m http.server 8765
const {chromium} = require('playwright');
(async () => {
  const poort = process.argv[2] || 8765, b = await chromium.launch(), fouten = [];
  for (const W of [390, 1280]) {
    const p = await b.newPage({viewport: {width: W, height: 900}});
    p.on('pageerror', e => fouten.push(W + ': ' + e.message + ' ' + (e.stack || '').split('\n').slice(1, 3).join(' '))); p.on('console', m => { if (m.type() === 'error') fouten.push(W + ': ' + m.text()); });
    await p.goto(`http://localhost:${poort}/natuurkunde/kracht-en-beweging/`); await p.waitForTimeout(300);
    if (await p.evaluate(() => KrachtBeweging.toestand().TAB) !== 'vrij') fouten.push(W + ': start niet in Vrij proberen');
    const nan = async w => { const h = await p.innerHTML('#scene') + await p.innerHTML('#grafiek') + await p.innerHTML('#uitlees'); if (/NaN|undefined|Infinity/.test(h)) fouten.push(`${W}: NaN in ${w}`); };
    for (const k of ['rit', 'trek', 'puck', 'arbeid', 'val', 'pijp']) {
      await p.selectOption('#vkies', k); await p.waitForTimeout(100);
      for (const r of await p.$$('#left input[type=range]')) await r.evaluate(el => { el.value = el.max; el.dispatchEvent(new Event('input')); });
      const go = await p.$('#vgo'); if (go) await go.click(); else await p.click('[data-duw="1,0"]');
      await p.waitForTimeout(1200); await nan(k);
      for (const r of await p.$$('#left input[type=range]')) await r.evaluate(el => { el.value = el.min; el.dispatchEvent(new Event('input')); });
      const go2 = await p.$('#vgo'); if (go2) await go2.click(); await p.waitForTimeout(600); await nan(k + ' (min)');
    }
    await p.selectOption('#vkies', 'arbeid'); await p.selectOption('#asoort', 'kraan'); await p.click('#vgo'); await p.waitForTimeout(800); await nan('kraan');
    await p.selectOption('#vkies', 'val'); await p.check('#vlucht'); await p.click('#vgo'); await p.waitForTimeout(800); await nan('val met lucht');
    // veel vragen per niveau genereren: elk antwoord een eindig getal of een van de keuzes, geen NaN in de tekst
    const slecht = await p.evaluate(() => { const uit = []; for (let lv = 1; lv <= 9; lv++) for (let n = 0; n < 300; n++) { const q = KrachtBeweging.MAAK[lv](); const txt = q.ask + q.big + q.t + JSON.stringify(q.stappen); if (/NaN|undefined|Infinity/.test(txt)) uit.push(lv + ': ' + txt.slice(0, 120)); q.stappen.forEach(s => { if (s.opts ? !s.opts.includes(s.a) : !Number.isFinite(s.a)) uit.push(lv + ': antwoord ' + s.a); }); } return [...new Set(uit)].slice(0, 5); });
    if (slecht.length) fouten.push(...slecht);
    for (let lv = 1; lv <= 9; lv++) {
      await p.evaluate(() => KrachtBeweging.kiesTab('oefen')); await p.click(`[data-start="${lv}"]`);
      for (let i = 0; i < 6; i++) {
        await nan(`niveau ${lv}`);
        for (let guard = 0; guard < 6; guard++) {
          const st = await p.evaluate(() => KrachtBeweging.toestand().Q);
          if (st.af) break;
          const a = st.stappen[st.stap];
          if (typeof a === 'string') await p.locator('.choice:not([disabled])', {hasText: a}).first().click();
          else { const inp = p.locator('form.inrow input:not([disabled])'); await inp.fill(String(Math.round(a * 1000) / 1000).replace('.', ',')); await inp.press('Enter'); }
          await p.waitForTimeout(30);
        }
        if (!(await p.evaluate(() => KrachtBeweging.toestand().Q.af))) throw Error(`niveau ${lv} vraag ${i + 1} niet af te maken`);
        await p.click('#verder');
      }
      const r = await p.evaluate(() => KrachtBeweging.toestand().R);
      if (r.goed !== 6) throw Error(`niveau ${lv}: ${r.goed} van 6 goed`);
      await p.click('#terugpad');
    }
    const v = await p.evaluate(() => JSON.parse(localStorage.getItem('kracht-en-beweging-voortgang')));
    if (Object.values(v).filter(x => x.mastered).length !== 9) throw Error('voortgang niet bewaard');
    await p.evaluate(() => KrachtBeweging.kiesTab('uitleg')); for (let i = 0; i < 9; i++) { await p.click('#wvol'); await p.waitForTimeout(150); await nan('uitleg ' + (i + 2)); }
    const sw = await p.evaluate(() => document.documentElement.scrollWidth);
    if (sw > W) fouten.push(`${W}: horizontaal scrollen (${sw})`);
    await p.close();
  }
  await b.close();
  if (fouten.length) { console.error([...new Set(fouten)].join('\n')); process.exit(1); }
  console.log('PASS kracht-en-beweging: 6 onderdelen (uitersten), 9 niveaus × 6 vragen, voortgang, uitleg; 390 en 1280 px');
})();
