const { chromium } = require('/opt/npm-tools/node_modules/playwright');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
  const errs=[]; p.on('pageerror', e=>errs.push(e.message));
  await p.route(/fonts\.(googleapis|gstatic)/, r=>r.abort());
  await p.goto('file://' + process.cwd() + '/boerenlab-groningen.html');
  await p.click('#kNieuw');
  let shots={};
  for (let y=0; y<30; y++) {
    for (let k=0;k<3;k++){
      if (await p.isVisible('#kOk')) { if(!shots.nieuws){await p.screenshot({path:'shots/gr-nieuws.png'});shots.nieuws=1;} await p.click('#kOk'); }
      if (await p.isVisible('#kJa')) { if(!shots.keuze){await p.screenshot({path:'shots/gr-keuze.png'});shots.keuze=1;} await p.click(Math.random()<0.6?'#kJa':'#kNee'); }
    }
    const st = await p.evaluate(()=>({jaar:__boer.s.jaar, klaar:__boer.s.klaar}));
    if (st.klaar) break;
    for (const id of ['vloer','zon','precisie','drainage','robot','loods','vergister','beregening','stal']) {
      const ok = await p.evaluate(id=>!__boer.s.bezit[id] && __boer.s.bank > __boer.B.SCENARIO.investeringen[id].prijs - 80000, id);
      if (ok) { await p.click('[data-tab="investeren"]'); await p.click(`[data-inv="${id}"]`); }
    }
    await p.click('[data-tab="land"]');
    await p.click('[data-actie="zelfde"]');
    if (st.jaar===10){ await p.click('[data-tab="regels"]'); await p.screenshot({path:'shots/gr-mid.png'}); }
    await p.click('#knopStart');
    await p.waitForSelector('#kVerder', {timeout: 8000});
    await p.click('#kVerder');
    await p.waitForTimeout(120);
  }
  await p.waitForTimeout(300);
  await p.screenshot({path:'shots/gr-einde.png'});
  console.log(JSON.stringify(await p.evaluate(()=>({jaar:__boer.s.jaar,einde:__boer.s.einde,bank:__boer.s.bank,bezit:__boer.s.bezit,regel:__boer.s.regel}))), errs);
  await b.close();
})();
