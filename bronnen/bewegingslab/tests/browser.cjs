// Browsercontrole (alleen op verzoek of vóór een merge): node bronnen/bewegingslab/tests/browser.cjs [poort]
// Start eerst in site/: python3 -m http.server 8765
const {chromium} = require('playwright');
(async () => {
  const poort = process.argv[2] || 8765, b = await chromium.launch(), fouten = [];
  for (const W of [390, 1280]) {
    const p = await b.newPage({viewport: {width: W, height: 900}});
    p.on('pageerror', e => fouten.push(W + ': ' + e.message)); p.on('console', m => { if (m.type() === 'error') fouten.push(W + ': ' + m.text()); });
    await p.goto(`http://localhost:${poort}/natuurkunde/bewegingslab/`); await p.waitForTimeout(300);
    const keys = await p.$$eval('#vkies option', os => os.map(o => o.value));
    for (const k of keys) { await p.selectOption('#vkies', k); for (const r of await p.$$('[data-sch]')) await r.evaluate(el => { if (el.tagName === 'INPUT') { el.value = el.max; el.dispatchEvent(new Event('input')); } }); await p.click('#vgo'); await p.waitForTimeout(150); if (/NaN|undefined/.test(await p.innerHTML('#scene'))) fouten.push(W + ': NaN in ' + k); }
    // De beeldronde hoort exact op het oude meetmodel te blijven aansluiten.
    await p.selectOption('#vkies', 'scooter');
    await p.locator('#scene [data-fototype=live] [data-bewegingsbeeld=scooter]').waitFor();
    await p.locator('#terug').press('End');
    const actuele = p.locator('#scene [data-fototype=live]');
    const gemeten = Number(await actuele.getAttribute('data-meetpunt'));
    const toestand = await p.evaluate(() => Bewegingslab.toestand().P);
    if (Math.abs(gemeten - (toestand.vb * toestand.t + .5 * toestand.a * toestand.t ** 2)) > 1e-8)
      throw Error('Beeldanker wijkt af van meetmodel');
    if (!await p.locator('#scene [data-fototype=flits][filter]').count()) throw Error('Flitslaag ontbreekt');
    // alle tien onderdelen: een volledige ronde goed beantwoorden
    for (let lv = 1; lv <= 10; lv++) {
      await p.evaluate(() => Bewegingslab.kiesTab('oefen')); await p.click(`[data-start="${lv}"]`);
      for (let i = 0; i < 6; i++) {
        for (let guard = 0; guard < 5; guard++) {
          const st = await p.evaluate(() => Bewegingslab.toestand().Q);
          if (st.af) break;
          const a = st.stappen[st.stap];
          if (typeof a === 'string') { await p.locator('.choice:not([disabled])', {hasText: a}).first().click(); }
          else { const inp = p.locator('form.inrow input:not([disabled])'); await inp.fill(String(Math.round(a * 1000) / 1000).replace('.', ',')); await inp.press('Enter'); }
          await p.waitForTimeout(30);
        }
        if (!(await p.evaluate(() => Bewegingslab.toestand().Q.af))) throw Error(`niveau ${lv} vraag ${i + 1} niet af te maken`);
        await p.click('#verder');
      }
      const r = await p.evaluate(() => Bewegingslab.toestand().R);
      if (r.goed !== 6) throw Error(`niveau ${lv}: ${r.goed} van 6 goed`);
      await p.click('#terugpad');
    }
    const v = await p.evaluate(() => JSON.parse(localStorage.getItem('bewegingslab-voortgang')));
    if (Object.values(v).filter(x => x.mastered).length !== 10) throw Error('voortgang niet bewaard');
    await p.evaluate(() => Bewegingslab.kiesTab('uitleg'));
    await p.click('[data-w="2"]');
    const toestandUitleg = await p.evaluate(() => Bewegingslab.toestand().P);
    if (toestandUitleg.t !== 4 || toestandUitleg.vb !== 6.5 || toestandUitleg.a !== -1.5) throw Error('Verkeerd afleesvoorbeeld');
    if (!await p.locator('#grafiek [data-helling-markering]').count()) throw Error('Hellingmarkering ontbreekt');
    if (Number(await p.locator('#scene [data-fototijd="2"]').getAttribute('data-meetpunt')) !== 10 || Number(await p.locator('#scene [data-fototijd="4"]').getAttribute('data-meetpunt')) !== 14) throw Error('Meetpunten niet gekoppeld');
    await p.locator('#terug').press('Home');
    if (await p.locator('#grafiek [data-helling-markering]').count()) throw Error('Toekomstige meetpunten staan al in grafiek');
    await p.locator('#terug').press('End');
    await p.click('[data-g="vt"]');
    if (await p.locator('#grafiek [data-helling-markering]').count()) throw Error('Hellingmarkering op verkeerde grafiek');
    await p.click('[data-g="st"]');
    if (!await p.locator('#grafiek [data-helling-markering]').count()) throw Error('Hellingmarkering niet hersteld');
    await p.click('[data-w="3"]');
    await p.click('#wsnelheid');
    if (!await p.locator('#wvergelijk-fb.bad').count() || (await p.locator('[data-fototype="live"]').getAttribute('data-meetpunt')) !== '8') throw Error('Onjuist antwoord of doorrijden niet zichtbaar');
    await p.click('#wplaats');
    if (!await p.locator('#wvergelijk-fb.good').count() || (await p.locator('[data-fototype="live"]').getAttribute('data-meetpunt')) !== '4') throw Error('Goed antwoord of stilstand niet zichtbaar');
    await p.locator('#terug').press('ArrowLeft');
    if ((await p.locator('[data-fototype="live"]').getAttribute('data-meetpunt')) !== '4') throw Error('Auto bewoog op horizontaal stuk');
    await p.click('[data-w="0"]'); for (let i = 0; i < 8; i++) await p.click('#wvol');
    if (await p.locator('#grafiek [data-helling-markering]').count()) throw Error('Lesoverlay lekt naar andere stap');
    const sw = await p.evaluate(() => document.documentElement.scrollWidth);
    if (sw > W) fouten.push(`${W}: horizontaal scrollen (${sw})`);
    await p.close();
  }
  await b.close();
  if (fouten.length) { console.error(fouten.join('\n')); process.exit(1); }
  console.log('PASS bewegingslab: alle situaties, 10 onderdelen × 6 vragen, voortgang, uitleg; 390 en 1280 px');
})();
