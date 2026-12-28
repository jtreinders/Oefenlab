// BASE_URL=http://127.0.0.1:8766 node bronnen/tests/chemisch-rekenlab-browser.cjs
const assert=require('node:assert/strict');
const {mkdirSync}=require('node:fs');
const {join}=require('node:path');
const {chromium,webkit}=require('playwright');
const base=process.env.BASE_URL||'http://127.0.0.1:8766';
const lokaal='/scheikunde/chemisch-rekenlab/';
const screenshots=process.env.SCHERMAFBEELDINGEN;

async function rondVraag(page,q,seed,{fout=false,naVerhouding}={}){
  let vraag=await page.locator('#vraagbalk .wat').innerText();
  assert.ok(vraag.length>10);
  for(const [i,s] of q.stappen.entries()){
    const stap=page.locator('#stap-'+s.id);
    if(s.type==='keuze'){
      assert.equal(await stap.locator('.choice').nth(s.goed).textContent(),s.opties[s.goed],`seed ${seed}, stap ${s.id}`);
      await stap.locator('.choice').nth(s.goed).click();
    }else{
      if(s.id==='atomen'){
        const zoek=page.locator('[data-zoek]').first();
        if(await zoek.count()){
          assert.equal(await zoek.getAttribute('aria-expanded'),'false');
          await zoek.click();
          assert.equal(await zoek.getAttribute('aria-expanded'),'true');
        }
      }
      const velden=stap.locator('input');
      for(const [j,v] of s.velden.entries()){
        assert.equal(await velden.nth(j).getAttribute('inputmode'),'decimal');
        await velden.nth(j).fill(s.id==='herhaal'?v.goed.toFixed(3):String(v.goed).replace('.',','));
      }
      if(fout&&s.kern&&s.velden[0].eenheid){
        await velden.first().fill(s.velden[0].goed+' cm');
        await velden.last().press('Enter');
        assert.match(await stap.locator('.fb').innerText(),/eenheid/);
        await velden.first().fill(String(s.velden[0].goed));
      }
      await velden.last().press('Enter');
    }
    await stap.locator('.klaar').waitFor();
    assert.equal(await page.locator('#vraagbalk .wat').innerText(),vraag);
    if(s.id==='herhaal'&&naVerhouding)await naVerhouding();
  }
  await page.locator('#verder').waitFor();
}

async function opgave(page,level,support,seed){
  return page.evaluate(async({level,support,seed})=>{
    const K=await import(location.origin+'/scheikunde/chemisch-rekenlab/kern.js');
    const q=K.maakVraag(level,support,window.qaRng(seed));
    Math.random=window.qaRng(seed);
    return JSON.parse(JSON.stringify(q));
  },{level,support,seed});
}

async function geenOverflow(page,naam){
  const breed=await page.evaluate(()=>[document.documentElement.scrollWidth,innerWidth]);
  assert.ok(breed[0]<=breed[1]+1,`${naam}: ${breed.join('/')}`);
  for(const tabel of await page.locator('table.vt').all()){
    assert.ok(await tabel.evaluate(t=>[...t.querySelectorAll('td,th')].every(c=>c.scrollWidth<=c.clientWidth+2)),naam+' tabelcel');
  }
}

async function foto(page,naam){
  if(!screenshots)return;
  mkdirSync(screenshots,{recursive:true});
  await page.screenshot({path:join(screenshots,naam+'.png'),animations:'disabled'});
}

async function controle(engine,w,h,uitgebreid){
  const browser=await engine.launch(engine===chromium&&process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{});
  try{
    const page=await browser.newPage({viewport:{width:w,height:h},hasTouch:w<=768,reducedMotion:'reduce'});
    const errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    page.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url());});
    page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
    page.on('request',r=>{if(r.url().startsWith('http')&&!r.url().startsWith(base+'/'))errors.push('Externe aanvraag '+r.url());});
    await page.addInitScript(()=>{
      window.qaRng=seed=>()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32);
    });
    await page.goto(base+lokaal);
    const vrij=page.getByRole('tab',{name:'Vrij proberen'});
    assert.equal(await vrij.getAttribute('aria-selected'),'true');
    assert.equal(await page.locator('#score').isVisible(),false);
    await geenOverflow(page,'Vrij proberen');
    await page.locator('#vm').fill('25,5');
    await page.locator('#vm').press('Enter');
    assert.match(await page.locator('#vfb').innerText(),/25,5 g/);
    await page.locator('[data-soort=over]').click();
    assert.match(await page.locator('#caption').innerText(),/15,1 g MgO[\s\S]*zuurstof raakt op/i);
    if(engine===chromium&&(w===1440||w===390)){
      await page.locator('#viewer').scrollIntoViewIfNeeded();
      await foto(page,`overmaat-${w}`);
    }
    await geenOverflow(page,'Overmaat');
    for(const [id,v] of [['vmx','48,6'],['vmy','32']]){
      await page.locator('#'+id).fill(v);
      await page.locator('#'+id).press('Enter');
    }
    assert.match(await page.locator('#vfb').innerText(),/Beide stoffen/);
    await page.locator('[data-soort=pct]').click();
    await page.locator('#vpM').fill('0,1');
    await page.locator('#vpM').press('Enter');
    await page.locator('#vpp').fill('0,1');
    await page.locator('#vpp').press('Enter');
    assert.match(await page.locator('#vfb').innerText(),/0,0001 g suiker/);
    for(const [id,v] of [['vpp','0'],['vpp','100'],['vpp','101']]){
      await page.locator('#'+id).fill(v);
      await page.locator('#'+id).press('Enter');
    }
    assert.match(await page.locator('#vfb').innerText(),/tot en met 100/);
    await geenOverflow(page,'Massa%');
    await page.locator('#vkies').selectOption({label:'zuurstof in lucht (vol%)'});
    assert.match(await page.locator('#vfb').innerText(),/vol%/);
    await geenOverflow(page,'Volume%');
    await page.getByRole('tab',{name:'Uitleg'}).click();
    for(const knop of await page.locator('[data-vb]').all()){
      await knop.click();
      const eerst=await page.locator('.vraagkop').innerText();
      await page.locator('[data-w]').last().click();
      assert.equal(await page.locator('.vraagkop').innerText(),eerst);
      await geenOverflow(page,'Uitleg');
    }
    await page.locator('.ol-alles').click();      // Alle uitleg afspelen
    await page.locator('.ol-alles').click();      // Pauzeren
    const fase=await page.locator('.wprog').innerText();
    await page.waitForTimeout(2400);
    assert.equal(await page.locator('.wprog').innerText(),fase);
    await page.locator('[data-w]').first().click();
    assert.match(await page.locator('.wprog').innerText(),/^Stap 1 /);
    const oefen=page.getByRole('tab',{name:'Oefenen'});
    await oefen.focus();
    await oefen.press('Home');
    assert.equal(await oefen.getAttribute('aria-selected'),'true');
    assert.equal(await page.locator('#afspelen').isVisible(),false);
    const outline=await oefen.evaluate(x=>getComputedStyle(x).outlineWidth);
    assert.equal(outline,'3px');
    for(let level=1;level<=8;level++){
      const seed=40+level;
      const q=await opgave(page,level,'full',seed);
      await page.locator(`[data-start="${level}"]`).click();
      await geenOverflow(page,'Oefenen '+level);
      await rondVraag(page,q,seed,{fout:level===5,naVerhouding:level===3?async()=>{
        if(engine===chromium&&(w===1440||w===390)){
          if(w===390)await page.locator('#viewer').scrollIntoViewIfNeeded();
          await foto(page,`massaverhouding-${w}`);
        }
        await geenOverflow(page,'Verhouding');
      }:undefined});
      await page.locator('#stop').click();
    }
    if(uitgebreid){
      const start=async(seed,sup)=>{
        const q=await opgave(page,3,sup,seed);
        await page.locator('#verder').click();
        return q;
      };
      let q=await opgave(page,3,'full',617);
      await page.locator('[data-start="3"]').click();
      for(let i=0;i<6;i++){
        if(i===5){
          await page.locator('#stap-gevraagd .choice').nth(q.stappen[0].goed).click();
          assert.match(await page.locator('.qhead').innerText(),/Zelfstandig/);
          await page.locator('[data-hint]').click();
          await page.locator('#stap-antwoord input').fill('12,');
          await vrij.click();
          await oefen.click();
          assert.equal(await page.locator('#stap-antwoord input').inputValue(),'12,');
          assert.equal(await page.locator('[data-hint]').count(),0);
          await page.locator('#stap-antwoord input').fill(String(q.stappen[1].velden[0].goed));
          await page.locator('#stap-antwoord input').press('Enter');
          assert.match(await page.locator('.qhead').innerText(),/Zelfstandig/);
        }else{
          await rondVraag(page,q,617+i);
          q=await start(618+i,i<1?'full':i<4?'medium':'none');
        }
      }
      await page.locator('#verder').click();
      assert.match(await page.locator('#left').innerText(),/Onderdeel beheerst/);
      await page.reload();
      await oefen.click();
      assert.match(await page.locator('[data-start="3"]').locator('..').innerText(),/beheerst/);
      await page.locator('[data-start="3"]').click();
      await page.locator('#voordoen').click();
      assert.match(await page.locator('#nextwrap').innerText(),/Deze vraag telt niet als foutloos/);
      await page.locator('#stop').click();
      await page.getByRole('link',{name:'Oefentoets Chemisch rekenen'}).click();
      await page.locator('main').getByText('Chemisch rekenen',{exact:true}).first().waitFor();
      assert.match(await page.locator('main').innerText(),/Chemisch rekenen/);
      await page.goto(base+lokaal);
      await page.getByRole('link',{name:'Zo leer je dit'}).click();
      assert.match(await page.locator('#z-back').textContent(),/Chemisch rekenen/);
      await page.locator('#z-ldlist input').first().check();
      await page.locator('[data-s=inoefenen]').click();
      assert.match(await page.locator('#z-work a[data-venster]').getAttribute('href'),/tab=uitleg&onderdeel=1/);
      await page.locator('#z-stapklaar').click();
      assert.match(await page.locator('#z-work a[data-venster]').getAttribute('href'),/tab=oefen&onderdeel=1/);
      await page.locator('#z-back').click();
      assert.equal(await vrij.getAttribute('aria-selected'),'true');

      await page.goto(base+'/scheikunde/massalab.html');
      await page.waitForFunction(()=>window.ML);
      assert.equal(await page.evaluate(()=>window.ML.massOf('MgO')),40.3);
      assert.equal(await page.evaluate(()=>Math.round(window.ML.massOf('Ca(OH)2')*10)/10),74.1);
      assert.equal(await page.evaluate(()=>window.ML.pctOf('H2O','O')),16/18*100);
      await page.locator('#tab-verken').click();
      await page.locator('#vf').selectOption('Fe2O3');
      assert.match(await page.locator('body').innerText(),/159,6/);
      await page.locator('#tab-uitleg').click();
      await page.locator('#wnext').click();

      await page.goto(base+'/scheikunde/reactielab.html');
      await page.waitForFunction(()=>window.RL);
      const r=await page.evaluate(()=>{
        const {RX,isBalanced,SUB}=window.RL;
        const mg=RX.find(x=>x.id==='mg-o2');
        return {groep:mg.set,coefs:mg.sol,alles:RX.every(v=>isBalanced(v,v.sol)),naam:SUB.MgO.name};
      });
      assert.deepEqual(r,{groep:'e',coefs:[2,1,2],alles:true,naam:'magnesiumoxide'});
      await page.locator('#tab-verken').click();
      assert.match(await page.locator('#left').innerText(),/Kies een reactie/);
      await page.locator('#tab-uitleg').click();
      assert.match(await page.locator('#left').innerText(),/Stap voor stap/);
    }
    assert.deepEqual(errors,[]);
    console.log(`${engine.name()} ${w}×${h}: geslaagd`);
  }finally{await browser.close();}
}

(async()=>{
  for(const [w,h] of [[1440,900],[768,1024],[390,844],[360,800]])await controle(chromium,w,h,w===1440);
  if(process.env.WEBKIT==='1')await controle(webkit,390,844,true);
})().catch(e=>{console.error(e);process.exitCode=1;});
