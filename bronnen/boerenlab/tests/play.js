const { chromium } = require('/opt/npm-tools/node_modules/playwright');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
  const errs=[]; p.on('pageerror', e=>errs.push(e.message));
  await p.route(/fonts\.(googleapis|gstatic)/, r=>r.abort());
  await p.goto('file://' + process.cwd() + '/boerenlab-sahel.html');
  await p.click('#kNieuw');
  let shotKeuze=false, shotMid=false;
  for (let y=0; y<30; y++) {
    // dilemma?
    if (await p.isVisible('#kJa')) { if(!shotKeuze){ await p.screenshot({path:'shots/keuze.png'}); shotKeuze=true;} await p.click(Math.random()<0.5?'#kJa':'#kNee'); }
    const st = await p.evaluate(()=>({jaar:__boer.s.jaar, geld:__boer.s.geld, klaar:__boer.s.klaar}));
    if (st.klaar) break;
    // buy stuff
    for (const [tab,id] of [['erf','schuur'],['erf','zai'],['dorp','coop'],['erf','compost'],['dorp','telefoon'],['werktuig','hakken'],['erf','put'],['dorp','school'],['werktuig','kar']]) {
      const prijs = await p.evaluate(id=>__boer.B.SCENARIO.spullen[id].prijs, id);
      const geld = await p.evaluate(()=>__boer.s.geld);
      const heb = await p.evaluate(id=>!!__boer.s.bezit[id], id);
      if (!heb && geld > prijs + 60) { await p.click(`[data-tab="${tab}"]`); await p.click(`[data-koop="${id}"]`); }
    }
    // goat
    await p.click('[data-tab="vee"]');
    if (await p.evaluate(()=>__boer.s.geld>120)) await p.click('[data-koopdier="geit"]');
    await p.click('[data-tab="akker"]');
    // school for Ali when possible
    const ali = await p.$('[data-taak="school"][data-p="4"][aria-pressed="false"]');
    if (ali && await p.evaluate(()=>__boer.s.geld>40)) await ali.click();
    // plant: pinda on one, sorghum others
    await p.click('[data-gewas="pinda"]');
    if (await p.evaluate(()=>__boer.s.geld>20)) { const a=await p.$('.akker[data-tuin="0"][data-i="0"]'); await a.click(); }
    await p.click('[data-gewas="sorghum"]');
    await p.click('[data-actie="vul"]');
    if (await p.evaluate(()=>__boer.s.bezit.put)) { await p.click('[data-gewas="groente"]'); for (let i=0;i<2;i++){ const a=await p.$(`.akker[data-tuin="1"][data-i="${i}"]`); await a.click(); } }
    if (!shotMid && st.jaar>=8) { await p.screenshot({path:'shots/mid-plan.png'}); shotMid=true; }
    await p.click('#knopStart');
    await p.waitForSelector('#kVerder', {timeout: 8000});
    if (st.jaar===8) await p.screenshot({path:'shots/mid-verslag.png'});
    await p.click('#kVerder');
    await p.waitForTimeout(150);
  }
  await p.waitForTimeout(300);
  await p.screenshot({path:'shots/einde.png'});
  const s = await p.evaluate(()=>({jaar:__boer.s.jaar, einde:__boer.s.einde, geld:__boer.s.geld, schuld:__boer.s.schuld, bezit:__boer.s.bezit}));
  console.log(JSON.stringify(s), 'errors', errs);
  await b.close();
})();
