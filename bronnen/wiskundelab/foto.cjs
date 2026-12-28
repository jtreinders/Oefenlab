/* Bekijkt een gebouwd wiskundelab in Chromium en maakt foto's. Start eerst: cd site && python3 -m http.server 8000
   node bronnen/wiskundelab/foto.cjs <id> <map>              alle uitlegstappen, elk oefenonderdeel en Vrij proberen; meldt fouten in de console en breedte op 390 px
   node bronnen/wiskundelab/foto.cjs <id> <map> hulp         ook elke hulptekst open, met het laatste beeld van de animatie
   node bronnen/wiskundelab/foto.cjs <id> --plaatje [x,y,b,h] kaartplaatje site/img/<id>.jpg (480 × 240) uit het beeld van Vrij proberen; het vak is in delen van het beeld (0 tot 1) */
const { chromium } = require('playwright'), path = require('node:path'), fs = require('node:fs'), { execFileSync } = require('node:child_process');
const [id, map, extra] = process.argv.slice(2), URL_ = `${process.env.BASIS || 'http://localhost:8000'}/wiskunde/${id}.html`;
(async () => {
  const br = await chromium.launch(), fouten = [];
  if (map === '--plaatje') {
    const p = await br.newPage({ viewport: { width: 1280, height: 900 }, deviceScaleFactor: 2 }); await p.goto(URL_); await p.waitForTimeout(500);
    const b = await p.locator('#beeld').boundingBox(), v = (extra || '0,0.2,1,0.5').split(',').map(Number), png = path.join(require('node:os').tmpdir(), id + '.png');
    await p.screenshot({ path: png, clip: { x: b.x + v[0] * b.width, y: b.y + v[1] * b.height, width: v[2] * b.width, height: v[3] * b.height } });
    execFileSync('convert', [png, '-resize', '480x240^', '-gravity', 'center', '-background', 'white', '-extent', '480x240', '-strip', '-quality', '88', path.resolve(__dirname, `../../site/img/${id}.jpg`)]);
    return br.close();
  }
  fs.mkdirSync(map, { recursive: true });
  for (const [w, h] of [[1280, 900], [390, 844]]) {
    const p = await br.newPage({ viewport: { width: w, height: h }, reducedMotion: 'reduce' }); p.on('pageerror', e => fouten.push(`${w}: ${e.message}`)); p.on('console', m => m.type() === 'error' && fouten.push(`${w}: ${m.text()}`));
    const foto = async n => { const over = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth); if (over > 0) fouten.push(`${w} ${n}: ${over} px te breed`); if (w === 1280 || /vrij|leerpad|uitleg-0-0|oefen-0/.test(n)) await p.screenshot({ path: path.join(map, `${w}-${n}.png`), fullPage: w === 390 }); };
    const tab = t => p.click(`nav.tabs [data-tab="${t}"]`);
    await p.goto(URL_); await p.waitForTimeout(300); await foto('vrij');
    await tab('uitleg');
    const n = await p.locator('[data-wi]').count();
    for (let i = 0; i < n; i++) { await p.$eval(`[data-wi="${i}"]`, b => b.click()); const m = await p.locator('[data-w]').count();
      for (let j = 0; j < m; j++) { await p.$eval(`[data-w="${j}"]`, b => b.click()); await foto(`uitleg-${i}-${j}`);
        if (extra === 'hulp' && w === 1280) for (let k = 0, a = await p.locator('.uh-knop').count(); k < a; k++) { await p.locator('.uh-knop').nth(k).click(); await p.waitForTimeout(150); await p.locator('.uhulp').first().screenshot({ path: path.join(map, `hulp-${i}-${j}-${k}.png`) }); await p.locator('.uh-knop').nth(k).click(); } } }
    await tab('oefen'); await foto('leerpad');
    for (let i = 0, m = await p.locator('[data-start]').count(); i < m; i++) { await p.locator('[data-start]').nth(i).click(); await foto(`oefen-${i}`);
      for (let s = 0; s < 6 && await p.locator('[data-voor]:not([disabled]),[data-tv]:not([disabled]),section.step:not(.done) .choice:not([disabled])').count(); s++) { const d = p.locator('[data-voor]:not([disabled]),[data-tv]:not([disabled])'); if (await d.count()) await d.first().click(); else { const c = p.locator('section.step:not(.done) .choice:not([disabled])'); for (let k = 0; k < 8 && await c.count(); k++) { const stap = await p.locator('section.step.done').count(); await c.first().click(); if (await p.locator('section.step.done').count() > stap) break; } } }
      if (!await p.locator('#verder').count()) fouten.push(`${w} oefen-${i}: vraag niet af te maken`); await foto(`oefen-${i}-klaar`); await p.click('#stop'); }
    await p.close();
  }
  await br.close(); console.log(fouten.length ? fouten.join('\n') : 'Geen fouten, geen horizontaal scrollen.'); process.exit(fouten.length ? 1 : 0);
})();
