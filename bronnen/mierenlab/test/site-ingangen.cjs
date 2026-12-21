const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const base = process.env.BASE_URL || 'http://127.0.0.1:8431';
(async () => {
  const b = await chromium.launch({executablePath:process.env.CHROME_BIN || '/tmp/ant2-browser/chrome-headless-shell-linux64/chrome-headless-shell',args:['--no-sandbox']});
  try {
    for (const [width,height,touch] of [[1280,920,false],[390,844,true]]) {
      const p=await b.newPage({viewport:{width,height},isMobile:touch,hasTouch:touch,reducedMotion:'reduce'});
      const errs=[];
      p.on('pageerror', e=>errs.push(e.message));
      p.on('response', r=>{if(r.status()>=400) errs.push(r.status()+' '+r.url());});
      await p.goto(base+'/#vak-biologie');
      await p.locator('a[href="biologie/simmier/index.html"]').first().click();
      const menu=p.locator('#start');
      assert.equal(await menu.locator('input:checked').inputValue(),'snel');
      assert.equal(await menu.locator('input[name=modus]').count(),5);
      await menu.getByRole('button',{name:'Makkelijk',exact:true}).click();
      await p.locator('#wereldMaquette').waitFor();
      assert.equal(await p.evaluate(()=>MLUI.wereld.scenario),'snel');
      await p.goto(base+'/speelhal/');
      const kast=p.locator('#kast-simmier');
      await kast.locator('.munt').click();
      assert.equal(await menu.locator('input:checked').inputValue(),'kort');
      assert.equal(await menu.locator('input[name=modus]').count(),5);
      assert.equal(await menu.locator('#bLaadWereld').isVisible(),true);
      await menu.getByRole('button',{name:'Makkelijk',exact:true}).click();
      assert.equal(await p.evaluate(()=>MLUI.wereld),null);
      assert.equal(await p.evaluate(()=>MLUI.view),'tuin');
      await p.waitForTimeout(380);
      if(!touch && process.env.SIMMIER_CAPTURE) await p.locator('#veld').screenshot({path:process.env.SIMMIER_CAPTURE});
      await p.locator('#terugNaarHal').click();
      await kast.waitFor();
      assert.deepEqual(errs,[]);
      console.log(width+': Biologie → Snelle start; Speelhal → Kort spel; gedeelde save en terugroute werken.');
      await p.close();
    }
  } finally {await b.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
