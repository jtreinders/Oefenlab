/* Uitvoeren met Playwright en een lokale server: BASE_URL=http://127.0.0.1:8000 node site/ontwerp/tests/homepage-b.cjs.
   Optioneel: BROWSER_CHANNEL=msedge, OUTPUT_DIR=<rapportmap>. */
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const vm = require('node:vm');
const root = path.resolve(__dirname, '../..');
const context = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(root, 'onderdelen.js'), 'utf8'), context);
const catalog = JSON.parse(JSON.stringify(context.window.ONDERDELEN));
const subjectOf = item => item.vak;
// Besluit JT 17-12-2026: onderwerpen met een tussenpagina staan alleen los op de homepage als je zoekt.
const tussenpaginaVan = item => context.window.VAKKEN.find(s => s.id === item.vak)?.onderwerpen.find(t => t.id === item.onderwerp)?.tussenpagina;
const opHome = list => list.filter(x => !tussenpaginaVan(x));
const base = (process.env.BASE_URL || 'http://127.0.0.1:8000').replace(/\/$/, '');
const finalHome = (process.env.HOME_PATH || '/index.html') === '/index.html';
const url = base + (process.env.HOME_PATH || '/index.html');
// Sinds 5-12-2026 (#1079) toont de startpagina eerst Uitgelicht; de volledige catalogus staat onder #alle-vakken.
const allUrl = url + (finalHome ? '#alle-vakken' : '');
const output = process.env.OUTPUT_DIR || fs.mkdtempSync(path.join(os.tmpdir(), 'homepage-b-'));
fs.mkdirSync(output, { recursive: true });
const report = { catalog: catalog.length, tests: [], errors: [], externalRequests: [], failedResponses: [] };
async function test(name, run) {
  try { await run(); report.tests.push({ name, passed: true }); console.log('OK ' + name); }
  catch (error) { report.tests.push({ name, passed: false, error: error.message }); console.log('FOUT ' + name + ': ' + error.message); }
}
function contrast(foreground, background) {
  const lum = hex => {
    const rgb = hex.match(/\w\w/g).map(v => parseInt(v, 16) / 255).map(v => v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4);
    return .2126 * rgb[0] + .7152 * rgb[1] + .0722 * rgb[2];
  };
  const a = lum(foreground), b = lum(background);
  return (Math.max(a,b)+.05)/(Math.min(a,b)+.05);
}
(async () => {
  const browser = await chromium.launch({ headless: true, ...(process.env.BROWSER_EXECUTABLE ? { executablePath: process.env.BROWSER_EXECUTABLE } : process.env.BROWSER_CHANNEL ? { channel: process.env.BROWSER_CHANNEL } : {}) });
  report.browser = browser.version();
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 }, locale: 'nl-NL' });
  page.setDefaultTimeout(5000);
  page.on('pageerror', e => report.errors.push(e.message));
  page.on('request', r => { if (!r.url().startsWith(base + '/') && !/^(data:|blob:|about:)/.test(r.url())) report.externalRequests.push(r.url()); });
  page.on('response', r => { if (r.status() >= 400) report.failedResponses.push({ url: r.url(), status: r.status() }); });
  const titles = () => page.locator('#results .app-link:not(.vak-uitgelicht .app-link), #results .tile > strong').allTextContents();
  const expectedTitles = list => list.map(x => x.titel).sort();
  async function checkTitles(expected) { assert.deepEqual((await titles()).sort(), expectedTitles(opHome(expected))); }
  // Verborgen compatibiliteitsvelden zijn niet meer rechtstreeks klikbaar in Playwright.
  // Gebruik de zichtbare vaktegels; Rekenen navigeert naar Rekenhuis.
  // Het bestaande Rekenen-filter en typeveld blijven via de DOM toetsbaar.
  const selectFilter = async (id, value) => {
    // Hulpmiddelen (Oefentoetsen, Presentaties, Examentrainer) hebben geen vaktegel; dan via de keuzelijst.
    if (id === 'subject' && await page.locator('[data-filter-vak="' + value + '"]').count()) {
      const selector = '[data-filter-vak="' + value + '"]';
      await page.locator(selector).click();
    } else {
      await page.locator('#' + id).evaluate((element, next) => {
        element.value = next;
        element.dispatchEvent(new Event('change', { bubbles:true }));
      }, value);
    }
  };
  // In de startweergave (Uitgelicht) is Wis filters verborgen; dan toont de tegel Alle vakken alles.
  const reset = async () => {
    const knop = page.locator('#reset-filters');
    if (await knop.isVisible()) await knop.click(); else await page.locator('[data-filter-vak="all"]').click();
  };
  // Sinds 21-12-2026 staan de filters ingeklapt onder Uitgebreid zoeken (besluit JT). Open ze zoals een leerling.
  const openFilters = async (p = page) => {
    const blok = p.locator('#uitgebreid');
    if (!await blok.count()) return;
    if (await blok.getAttribute('open') === null) await blok.locator('summary').click();
  };
  async function checkOverflow(label) {
    await page.evaluate(()=>document.fonts.ready);
    const dimensions=await page.evaluate(()=>({inner:innerWidth,client:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth,zoom:getComputedStyle(document.documentElement).zoom}));
    (report.layoutChecks ||= []).push({label,...dimensions});
    if(dimensions.scroll>dimensions.inner+1){
      const elements=await page.evaluate(()=>{
        const selector=e=>e.id?'#'+CSS.escape(e.id):e.parentElement?selector(e.parentElement)+' > '+e.localName+':nth-child('+([...e.parentElement.children].indexOf(e)+1)+')':e.localName;
        return [...document.querySelectorAll('body *')].filter(e=>e.getClientRects().length&&getComputedStyle(e).visibility!=='hidden').flatMap(e=>{
          const r=e.getBoundingClientRect(),s=getComputedStyle(e);
          const textRects=[...e.childNodes].filter(n=>n.nodeType===Node.TEXT_NODE&&n.textContent.trim()).flatMap(n=>{const range=document.createRange();range.selectNodeContents(n);return [...range.getClientRects()].map(r=>({left:r.left,right:r.right}));});
          if(r.right<=innerWidth+1&&r.left>=-1&&e.scrollWidth<=e.clientWidth+1&&textRects.every(r=>r.right<=innerWidth+1&&r.left>=-1))return [];
          return [{selector:selector(e),text:e.textContent.trim().replace(/\s+/g,' ').slice(0,100),left:r.left,right:r.right,width:r.width,client:e.clientWidth,scroll:e.scrollWidth,minWidth:s.minWidth,overflowX:s.overflowX,overflowWrap:s.overflowWrap,grid:s.gridTemplateColumns,textRects}];
        });
      });
      const diagnosis={label,...dimensions,elements};
      (report.overflows ||= []).push(diagnosis);
      const screenshot='overloop-'+report.overflows.length+'.png';
      await page.screenshot({path:path.join(output,screenshot)});
      diagnosis.screenshot=screenshot;
      console.log('OVERLOOP '+JSON.stringify({...diagnosis,elementCount:elements.length,elements:elements.filter(e=>e.selector.startsWith('#result-vak-')).concat(elements.slice(0,12))}));
    }
    assert.ok(dimensions.scroll<=dimensions.inner+1,label+': '+JSON.stringify(dimensions));
  }
  await page.goto(allUrl);
  if (finalHome) await test('Homepage behoudt de beschrijvende paginatitel na JavaScript', async () => {
    await page.locator('#results .app-link').first().waitFor();
    assert.equal(await page.title(), 'Oefenlab – oefeningen en simulaties voor het voortgezet onderwijs');
  });
  await test('Catalogus: elk onderdeel precies eenmaal en bij het juiste vak', async () => {
    const registered = context.window.VAKKEN;
    assert.equal(registered.filter(s=>s.id==='rekenen').length,1,'Rekenen moet in VAKKEN geregistreerd zijn');
    assert.ok(!catalog.some(x=>x.vak==='wiskunde'&&x.onderwerp==='rekenen'),'Geen virtuele herindeling van Rekenen');
    for(const item of catalog)assert.ok(registered.some(s=>s.id===item.vak&&s.onderwerpen.some(t=>t.id===item.onderwerp)),item.titel);
    await checkTitles(catalog);
    const groups = await page.locator('#results > section').evaluateAll(sections => sections.map(s => ({ subject:s.querySelector('h2').textContent, titles:[...s.querySelectorAll('.app-link, .tile > strong')].map(a=>a.textContent) })));
    const subjects = [...context.window.VAKKEN, {id:'rekenen',naam:'Rekenen'}];
    for (const group of groups) {
      const id = subjects.find(s=>s.naam===group.subject).id;
      assert.deepEqual(group.titles.sort(), expectedTitles(opHome(catalog).filter(x=>subjectOf(x)===id)));
    }
  });
  await test('Vakfilter: precies de vakken met catalogusonderdelen', async () => {
    for (const id of new Set(catalog.map(subjectOf))) {
      await selectFilter('subject',id);
      await checkTitles(catalog.filter(x=>subjectOf(x)===id));
    }
    const options = await page.locator('#subject option').evaluateAll(items => items.map(item => item.value).filter(value => value !== 'all'));
    assert.deepEqual(options.sort(), [...new Set(catalog.map(subjectOf))].sort());
    await reset();
  });
  if (finalHome) await test('Uitgelicht per groot vak, zonder dubbele zoekresultaten', async () => {
    const featured = page.locator('.vak-uitgelicht');
    const links = featured.locator('.app-link');
    await page.goto(url + '#vak-scheikunde');
    await links.first().waitFor();
    assert.deepEqual(await links.allTextContents(), ['Reactievergelijkingen', 'Titreren', 'Buffers']);
    for (const id of ['wiskunde', 'rekenen', 'natuurkunde', 'scheikunde', 'biologie', 'aardrijkskunde', 'techniek', 'nederlands']) {
      await page.goto(url + '#vak-' + id);
      await page.locator('#result-vak-' + id).waitFor();
      const urls = await links.evaluateAll(items => items.map(item => item.href));
      assert.equal(new Set(urls).size, 3, id);
      assert.equal(await featured.locator('.kwaliteitslabel-ontwikkeling').count(), 0, id);
      const regular = await page.locator('.topic-list .app-link').evaluateAll(items => items.map(item => item.href));
      assert.ok(urls.every(href => regular.includes(href)), id);
    }
    await page.goto(url + '#vak-geschiedenis');
    await page.locator('#result-vak-geschiedenis').waitFor();
    assert.equal(await featured.count(), 0);
    await page.goto(url + '#vak-scheikunde');
    await page.locator('#q').fill('Reactievergelijkingen');
    assert.equal(await featured.count(), 0);
    assert.equal((await titles()).filter(title => title === 'Reactievergelijkingen').length, 1);
    await page.locator('#q').clear();
    await links.first().waitFor();
    await openFilters();
    for (const [id, value] of [['level', 'vwo'], ['bouw', 'bovenbouw'], ['kind', 'Lab']]) {
      await selectFilter(id, value);
      assert.equal(await featured.count(), 0, id);
      await selectFilter(id, 'all');
      await links.first().waitFor();
    }
    await page.goto(allUrl);
    assert.equal(await featured.count(), 0);
  });
  await test('B2-vaktegels: zichtbare selectie, toegankelijke naam en vinkje', async () => {
    await reset();
    const wiskunde = page.locator('[data-filter-vak="wiskunde"]');
    assert.equal(await wiskunde.innerText(), 'Wiskunde');
    await wiskunde.click();
    assert.equal(await wiskunde.getAttribute('aria-current'), 'true');
    assert.equal(await wiskunde.evaluate(e => getComputedStyle(e, '::after').content), '"✓"');
    const alles = page.locator('[data-filter-vak="all"]');
    await alles.click();
    assert.equal(await alles.getAttribute('aria-current'), 'true');
    assert.equal(await wiskunde.getAttribute('aria-current'), null);
    await checkTitles(catalog);
  });
  // Besluit JT 5-12-2026: de Rekenen-tegel werkt als de andere vakken en toont alle rekentegels.
  await test('Rekenen-tegel toont de rekenonderdelen met muis en Enter', async () => {
    for (const input of ['click', 'Enter']) {
      await page.goto(url);
      const rekenen = page.getByRole('navigation',{name:'Kies een vak'}).getByRole('link', { name:'Rekenen', exact:true });
      assert.equal(await rekenen.getAttribute('href'), '#vak-rekenen');
      assert.equal(await rekenen.getAttribute('data-filter-vak'), 'rekenen');
      if (input === 'click') await rekenen.click(); else await rekenen.press('Enter');
      // Het vinkje (::after) telt mee in de toegankelijke naam; zoek de tegel daarom op data-attribuut.
      assert.equal(await page.locator('[data-filter-vak="rekenen"]').getAttribute('aria-current'), 'true');
      await checkTitles(catalog.filter(x=>subjectOf(x)==='rekenen'));
      assert.equal(new URL(page.url()).hash, '#vak-rekenen');
    }
    await reset();
  });
  await test('Zoeken: alle titels, hoofdletters, witruimte en lege resultaten', async () => {
    for (const item of catalog) {
      await page.locator('#q').fill('  ' + item.titel.toLocaleUpperCase('nl') + '  ');
      assert.ok((await titles()).includes(item.titel),item.titel);
    }
    await page.locator('#q').fill('onbestaand-onderdeel-xyz');
    assert.equal((await titles()).length,0);
    assert.match(await page.locator('#results').innerText(),/Geen resultaten/);
    await reset();
  });
  const DEKT = {vmbo:['vmbo','vmbo/havo','vmbo/vwo','beide'],havo:['havo','vmbo/havo','havo/vwo','beide'],vwo:['vwo','havo/vwo','vmbo/vwo','beide'],mbo:['mbo'],hoger:['hoger'],volwassen:['volwassen'],geen:['geen']};
  const matches = (item, school, bouw) =>
    (school === 'all' || DEKT[school].includes(item.schooltype) || (school === 'mbo' && item.mbo === true) || (school === 'hoger' && item.hogeronderwijs === true)) &&
    (bouw === 'all' || item.bouw === bouw || (['onderbouw','bovenbouw'].includes(bouw) && item.bouw === 'beide'));
  await test('Schooltype, bouw en soort: onafhankelijke filters en alle combinaties', async () => {
    await openFilters();
    if (!finalHome) {
      // Historische ontwerpstudies behouden hun bestaande letterlijke demofilter.
      for (const level of new Set(catalog.map(x=>x.niveau).filter(Boolean))) {
        await page.locator('#level').selectOption(level);
        for (const kind of ['all',...new Set(catalog.map(x=>x.soort).filter(Boolean))]) {
          await selectFilter('kind',kind);
          await checkTitles(catalog.filter(x=>x.niveau===level&&(kind==='all'||x.soort===kind)));
        }
      }
      await reset();
      for (const kind of new Set(catalog.map(x=>x.soort).filter(Boolean))) {
        await selectFilter('kind',kind);
        await checkTitles(catalog.filter(x=>x.soort===kind));
      }
      await reset();
      return;
    }
    const schooltypen = ['all','vmbo','havo','vwo','mbo','hoger','volwassen','geen'];
    assert.deepEqual(await page.locator('#level option').evaluateAll(xs=>xs.map(x=>x.value)),schooltypen);
    assert.deepEqual(await page.locator('#bouw option').evaluateAll(xs=>xs.map(x=>x.value)),['all','onderbouw','bovenbouw','geen']);
    for (const school of schooltypen) {
      await page.locator('#level').selectOption(school);
      for (const bouw of ['all','onderbouw','bovenbouw','geen']) {
        await page.locator('#bouw').selectOption(bouw);
        for (const kind of ['all',...new Set(catalog.map(x=>x.soort).filter(Boolean))]) {
          await selectFilter('kind',kind);
          await checkTitles(catalog.filter(x=>matches(x,school,bouw)&&(kind==='all'||x.soort===kind)));
        }
      }
    }
    await reset();
  });
  if(finalHome) await test('Expliciete classificatie, onbekende gegevens en afzonderlijke kaartlabels', async () => {
    const details=await page.evaluate(()=>({
      missing:HOME_NIVEAUS.matches({},'vmbo','onderbouw'),
      unclassified:HOME_NIVEAUS.matches({},'all','all'),
      deliberate:HOME_NIVEAUS.matches({schooltype:'geen',bouw:'geen'},'vmbo','onderbouw'),
      unknownSchool:HOME_NIVEAUS.schoolLabels({schooltype:'onbekend'}).length,
      unknownBouw:HOME_NIVEAUS.bouwLabel('onbekend'),
      invalid:HOME_NIVEAUS.matches({schooltype:'beide',bouw:'beide'},'onbekend','onbekend')
    }));
    assert.deepEqual(details,{missing:false,unclassified:true,deliberate:false,unknownSchool:0,unknownBouw:'',invalid:false});
    // Alle combinaties van precies twee VO-schooltypen behouden hun eigen labels en bouw.
    const dubbels=[
      {schooltype:'vmbo/havo',labels:['Vmbo','Havo'],schools:['vmbo','havo']},
      {schooltype:'vmbo/vwo',labels:['Vmbo','Vwo'],schools:['vmbo','vwo']},
      {schooltype:'havo/vwo',labels:['Havo','Vwo'],schools:['havo','vwo']}
    ];
    for(const {schooltype,labels,schools} of dubbels){
      for(const bouw of ['onderbouw','bovenbouw','beide','geen']){
        const actual=await page.evaluate(({schooltype,bouw})=>{
          const item={schooltype,bouw};
          return {
            labels:HOME_NIVEAUS.schoolLabels(item).map(x=>x[0]),
            matches:['all','vmbo','havo','vwo','mbo','hoger','volwassen','geen'].map(school=>
              ['all','onderbouw','bovenbouw','geen'].map(filter=>HOME_NIVEAUS.matches(item,school,filter)))
          };
        },{schooltype,bouw});
        assert.deepEqual(actual.labels,labels,schooltype);
        const expected=['all','vmbo','havo','vwo','mbo','hoger','volwassen','geen'].map(school=>
          ['all','onderbouw','bovenbouw','geen'].map(filter=>
            (school==='all'||schools.includes(school))&&
            (filter==='all'||filter===bouw||(bouw==='beide'&&filter!=='geen'))));
        assert.deepEqual(actual.matches,expected,schooltype+': '+bouw);
      }
    }
    await reset();
    // Besluit JT 10-12-2026: een label per niveau, bouw alleen als die beperkt, alleen nog "In ontwikkeling".
    const schoolLabels={vmbo:['Vmbo'],havo:['Havo'],vwo:['Vwo'],'havo/vwo':['Havo','Vwo'],'vmbo/havo':['Vmbo','Havo'],'vmbo/vwo':['Vmbo','Vwo'],beide:['Alle niveaus'],mbo:['Mbo'],hoger:['Hoger onderwijs'],volwassen:['Volwassenonderwijs']};
    const bouwLabels={onderbouw:'Onderbouw',bovenbouw:'Bovenbouw'};
    const kwaliteitLabels={ontwikkeling:'In ontwikkeling'};
    for(const item of opHome(catalog)){
      // Een app kan bewust bij twee vakken staan (bijv. Elektromotoren), per vak met andere labels:
      // vergelijk alle kaarten van dat bestand samen met alle vermeldingen.
      const labels=x=>JSON.stringify([[...(schoolLabels[x.schooltype]||[]),...(x.mbo===true&&x.schooltype!=='mbo'?['Mbo']:[]),...(x.hogeronderwijs===true&&x.schooltype!=='hoger'?['Hoger onderwijs']:[])],
        [bouwLabels[x.bouw]].filter(Boolean),[kwaliteitLabels[x.kwaliteitsstatus]].filter(Boolean)]);
      const cards=await page.locator('.app-card').filter({has:page.locator('a.app-link[href='+JSON.stringify(item.bestand)+']')}).all();
      const gezien=[];
      for(const card of cards)gezien.push(JSON.stringify([await card.locator('.niveau-label').allTextContents(),await card.locator('.bouw-label').allTextContents(),await card.locator('.kwaliteitslabel').allTextContents()]));
      assert.deepEqual(gezien.sort(),opHome(catalog).filter(x=>x.bestand===item.bestand).map(labels).sort(),item.titel);
    }
    assert.equal(await page.locator('#voettekst').innerText(),context.window.SITE.voettekst);
    // Sinds de nieuwe huisstijl staat de sitenaam in het logo en de paginatitel; er is geen #titel meer.
    assert.match(await page.title(),new RegExp('^'+context.window.SITE.titel));
    // Besluit JT 21-12-2026: onderwerpen met dezelfde groep staan onder één kop; één groep in beeld = geen kop.
    const topics=await page.locator('.topic-heading').allTextContents();
    for(const subject of context.window.VAKKEN){
      const groepen=new Set((subject.onderwerpen||[]).filter(topic=>opHome(catalog).some(x=>x.vak===subject.id&&x.onderwerp===topic.id)).map(topic=>topic.groep||topic.naam));
      if(groepen.size>1)for(const groep of groepen)assert.ok(topics.includes(groep),subject.naam+': '+groep);
    }
  });
  await test('Vakfilter schrijft deelbaar URL-fragment; terug en vooruit', async () => {
    await reset();
    await selectFilter('subject','wiskunde');
    assert.ok(page.url().endsWith('#vak-wiskunde'));
    await selectFilter('subject','rekenen');
    await page.goBack();
    await page.waitForFunction(()=>document.querySelector('#subject').value==='wiskunde');
    await checkTitles(catalog.filter(x=>subjectOf(x)==='wiskunde'));
    await page.goForward();
    await page.waitForFunction(()=>document.querySelector('#subject').value==='rekenen');
    await checkTitles(catalog.filter(x=>subjectOf(x)==='rekenen'));
  });
  await test('Vaklinks met Enter: andere filters wissen en focus naar resultaten', async () => {
    await reset();
    await page.locator('#q').fill('onbestaand');
    await page.locator('#subject-nav a[data-filter-vak="wiskunde"]').press('Enter');
    await checkTitles(catalog.filter(x=>subjectOf(x)==='wiskunde'));
    assert.equal(await page.locator('#q').inputValue(),'');
    assert.equal(await page.evaluate(()=>document.activeElement.tagName),'H2');
    assert.equal(await page.locator('#subject-nav [aria-current="true"]').count(),1);
  });
  await test('Directe nieuwe en oude vakfragmenten bij laden', async () => {
    for (const id of new Set(catalog.map(subjectOf))) {
      for (const prefix of ['vak-','']) {
        await page.goto(url+'#'+prefix+id);
        await page.reload();
        await checkTitles(catalog.filter(x=>subjectOf(x)===id||(finalHome&&prefix===''&&id==='wiskunde'&&subjectOf(x)==='rekenen')));
      }
    }
  });
  await test('Ongeldige en fout gecodeerde fragmenten blokkeren de pagina niet', async () => {
    for (const hash of ['#vak-onbekend','#%E0%A4%A']) {
      // Sinds #1079 geeft een onbekend fragment de startweergave (Uitgelicht), net als zonder fragment.
      await page.goto(url+hash);await page.reload();
      assert.equal(await page.locator('#resultatenkop').innerText(),'Uitgelicht');
      assert.ok((await titles()).length>0);
    }
  });
  if(finalHome) await test('Oude Wiskunde-link behoudt Rekenen tijdens zoeken; Alles herstelt catalogus', async () => {
    await page.goto(url+'#wiskunde');await page.reload();
    await page.locator('#q').fill('Bouw je rekenhuis');
    assert.ok((await titles()).includes('Bouw je rekenhuis'),'Rekenen blijft zichtbaar onder de oude #wiskunde-link');
    await page.locator('#subject-nav [data-filter-vak="all"]').click();
    await checkTitles(catalog);
  });
  await test('Filterreset wist alles, zet focus op zoeken en bewaart teruggeschiedenis', async () => {
    await page.goto(url);await reset();await openFilters();
    await selectFilter('subject','rekenen');
    await page.locator('#q').fill('rekenhuis');
    await page.locator('#level').selectOption('vmbo');
    await page.locator('#bouw').selectOption('bovenbouw');
    await selectFilter('kind','Spel');
    await checkTitles(catalog.filter(x=>x.titel==='Bouw je rekenhuis'));
    await page.locator('#reset-filters').press('Space');
    await checkTitles(catalog);
    // Wis filters toont de volledige catalogus en schrijft daarom #alle-vakken (#1079).
    assert.equal(new URL(page.url()).hash,finalHome?'#alle-vakken':'');
    assert.equal(await page.evaluate(()=>document.activeElement.id),'q');
    await page.goBack();
    await page.waitForFunction(()=>document.querySelector('#subject').value==='rekenen');
    assert.equal(await page.locator('#q').inputValue(),'rekenhuis');
    assert.equal(await page.locator('#level').inputValue(),'vmbo');
    assert.equal(await page.locator('#bouw').inputValue(),'bovenbouw');
    assert.equal(await page.locator('#kind').inputValue(),'Spel');
    await reset();
  });
  await test('Alle hoofd- en variantlinks behouden hun bestaande bestemming', async () => {
    await page.goto(url);await reset();
    const links=await page.locator('#results a').evaluateAll(links=>links.map(a=>({text:a.textContent,href:a.href})));
    // Elk onderdeel dat niet op de homepage staat, moet op zijn tussenpagina staan (anders: bronnen/tussenpaginas/bouw.py draaien).
    for(const item of catalog.filter(tussenpaginaVan)){
      const tussen=tussenpaginaVan(item),bron=fs.readFileSync(path.join(root,tussen),'utf8');
      assert.ok(bron.includes('href="../../'+item.bestand+'"'),tussen+' mist '+item.titel);
      assert.ok(links.some(a=>a.href===base+'/'+tussen),tussen);
    }
    for(const item of opHome(catalog)){
      assert.ok(links.some(a=>a.text===item.titel&&a.href===new URL(item.bestand,base+'/').href),item.titel);
      for(const variant of item.varianten||[])assert.ok(links.some(a=>a.text===variant.naam&&a.href===new URL(variant.bestand,base+'/').href),variant.naam);
    }
    for(const destination of new Set(catalog.flatMap(x=>[x.bestand,...(x.varianten||[]).map(v=>v.bestand)]))){
      const response=await page.request.get(base+'/'+destination);
      assert.equal(response.status(),200,destination);
    }
  });
  await test('Alle kaartafbeeldingen laden, zijn decoratief en hebben een uitsnede van 2:1', async () => {
    await reset();
    report.images=[];
    for(const item of opHome(catalog).filter(x=>x.plaatje)){
      const link=page.getByRole('link',{name:item.titel,exact:true}).and(page.locator('a[href='+JSON.stringify(item.bestand)+']'));
      const card=page.locator('#results .tile').filter({has:link}).first();
      await card.scrollIntoViewIfNeeded();
      try{
        const img=card.locator('img');
        await img.evaluate(el=>el.decode());
        assert.equal(await img.getAttribute('alt'),'',item.titel);
        assert.equal(await img.evaluate(el=>Boolean(el.closest('a,button,[role=link],[role=button]'))),false,item.titel);
        const size=await card.locator('img').evaluate(img=>({w:img.getBoundingClientRect().width,h:img.getBoundingClientRect().height}));
        assert.ok(Math.abs(size.w/size.h-2)<.02,JSON.stringify(size));
        report.images.push({title:item.titel,loaded:true,...size});
      }catch(error){report.images.push({title:item.titel,loaded:false,error:error.message})}
    }
    assert.deepEqual(report.images.filter(x=>!x.loaded).map(x=>x.title),[],'Niet geladen: '+report.images.filter(x=>!x.loaded).map(x=>x.title).join(', '));
    assert.equal(await page.locator('#results img').count(),opHome(catalog).filter(x=>x.plaatje).length);
    assert.equal(await page.locator('.image-fallback').count(),0);
  });
  if (finalHome) await test('Zoekkaarten worden hergebruikt bij het aanvullen van een zoekterm', async () => {
    await page.goto(url+'#vak-scheikunde');
    const invoer=page.locator('#q');
    await invoer.fill('reactie');
    const link=page.getByRole('link',{name:'Reactievergelijkingen',exact:true});
    const eerste=await link.elementHandle();
    assert.ok(eerste);
    await invoer.fill('reactievergelijkingen');
    assert.equal(await link.count(),1);
    assert.ok(await eerste.evaluate(a=>a.isConnected));
    assert.ok(await invoer.evaluate(a=>a===document.activeElement));
    await reset();
  });
  if (finalHome) await test('Nieuws laadt pas onderaan de startpagina en behoudt de focus', async () => {
    const nieuwsPage=await browser.newPage({viewport:{width:1280,height:900}});
    try {
      let requests=0;
      await nieuwsPage.route('**/wat-is-er-nieuw/berichten.json', route => {
        requests++;
        return route.fulfill({json:[{
          type:'nieuw', url:'scheikunde/titreerlab.html', publicatiedatum:'2026-12-25'
        }]});
      });
      await nieuwsPage.goto(url+'#vak-scheikunde');
      await nieuwsPage.locator('#result-vak-scheikunde').waitFor();
      assert.equal(requests,0);
      await nieuwsPage.goto(url);
      const alles=nieuwsPage.getByRole('link',{name:'Bekijk alle onderdelen'});
      await alles.waitFor();
      assert.equal(requests,0);
      await alles.focus();
      const nieuws=nieuwsPage.getByRole('region',{name:'Nieuw op Oefenlab'});
      await nieuws.getByRole('link',{name:'Titreren'}).waitFor();
      assert.equal(requests,1);
      assert.ok(await alles.evaluate(a=>document.activeElement===a));
    } finally { await nieuwsPage.close(); }
  });
  await test('Afbeeldingsfout: leesbare fallback, kaart en link blijven bereikbaar', async () => {
    await page.route('**/img/rekenhuis.jpg',route=>route.abort());
    await page.goto(url+'#vak-rekenen');await page.reload();
    // Kaartplaatjes laden lui: scroll eerst naar de kaart, anders wordt het plaatje nooit opgevraagd.
    await page.getByRole('link',{name:'Bouw je rekenhuis',exact:true}).scrollIntoViewIfNeeded();
    await page.locator('.image-fallback').waitFor();
    assert.match(await page.locator('.image-fallback').innerText(),/Afbeelding niet beschikbaar/);
    assert.ok(await page.getByRole('link',{name:'Bouw je rekenhuis',exact:true}).isVisible());
    await page.unroute('**/img/rekenhuis.jpg');await page.goto(url);await reset();
  });
  await test('320–1920 px, alle vakken en filters: geen horizontale overloop', async () => {
    report.viewports=[];
    for(const width of [320,375,390,414,430,640,768,940,1024,1280,1920]){
      await page.setViewportSize({width,height:900});
      const dimensions=await page.evaluate(()=>({inner:innerWidth,scroll:document.documentElement.scrollWidth}));
      report.viewports.push({width,...dimensions});
      if(finalHome){
        for(const id of new Set(catalog.map(subjectOf))){
          await selectFilter('subject',id);
          await checkOverflow(`${width}px / ${id}`);
        }
        await reset();
      }
      await checkOverflow(`${width}px / Alles`);
      const fields=await page.locator('input,select,button,#subject-nav a,.comparison-links a,.wrap>a,.variant-link').evaluateAll(nodes=>nodes.filter(n=>n.getClientRects().length && getComputedStyle(n).visibility!=='hidden').map(n=>({name:n.textContent||n.id,height:n.getBoundingClientRect().height,width:n.getBoundingClientRect().width})));
      assert.ok(fields.every(x=>x.height>=44&&x.width>=44),JSON.stringify(fields.filter(x=>x.height<44||x.width<44)));
      if([320,375,390,430,768,1280].includes(width)){
        await page.evaluate(()=>window.scrollTo(0,0));
        await page.screenshot({path:path.join(output,'homepage-b-'+width+'.png')});
        if(finalHome&&width===1280)await page.locator('#results > section').first().screenshot({path:path.join(output,'homepage-b-kaarten-1280.png')});
      }
    }
    await page.setViewportSize({width:1280,height:900});
  });
  if(finalHome) for(const width of [320,375,390,414,430,768]){
    // CSS-zoom blijft als regressieproef behouden. Een gehalveerde viewport
    // controleert daarnaast de reflow van 200% browserzoom, inclusief mediaqueries.
    // Dit automatiseert geen echte browserzoom, pinchzoom of tekstvergroting.
    for(const mode of ['100%','200% CSS-zoom','200% reflow']){
      const viewport=mode==='200% reflow'?Math.floor(width/2):width;
      const label=`Stap 9: ${width}px / ${mode} / viewport ${viewport}px`;
      await test(label,async()=>{
        try{
          await page.setViewportSize({width:viewport,height:mode==='200% reflow'?390:780});
          await page.goto(url);
          if(mode==='200% CSS-zoom')await page.evaluate(()=>{document.documentElement.style.zoom='2'});
          await checkOverflow(label+' / Alles');
          for(const id of new Set(catalog.map(subjectOf))){
            await selectFilter('subject',id);
            await checkTitles(catalog.filter(x=>subjectOf(x)===id));
            await checkOverflow(label+' / '+id);
          }
          await page.locator('[data-filter-vak="wiskunde"]').focus();
          await page.keyboard.press('Enter');
          assert.equal(await page.locator('[data-filter-vak="wiskunde"]').getAttribute('aria-current'),'true');
          assert.equal(await page.evaluate(()=>document.activeElement.id),'result-vak-wiskunde');
          await selectFilter('subject','rekenen');
          await page.locator('#q').fill('Bouw je rekenhuis');
          // Toetsenbordvolgorde sinds 21-12-2026: zoekveld, Zoeken, Uitgebreid zoeken (openen), Vak, Soort, Schooltype, Bouw.
          await page.locator('#q').press('Tab');
          assert.ok(await page.evaluate(()=>document.activeElement.classList.contains('search-submit')));
          await page.keyboard.press('Tab');
          assert.equal(await page.evaluate(()=>document.activeElement.tagName),'SUMMARY');
          await page.keyboard.press('Space');
          assert.equal(await page.locator('#uitgebreid').getAttribute('open'),'');
          for(const id of ['subject','kind','level']){await page.keyboard.press('Tab');assert.equal(await page.evaluate(()=>document.activeElement.id),id);}
          await page.keyboard.press('Home');
          await page.keyboard.press('ArrowDown');
          assert.notEqual(await page.locator('#level').inputValue(),'all');
          await page.locator('#level').selectOption('vmbo');
          assert.ok((await titles()).includes('Bouw je rekenhuis'));
          await page.locator('#level').press('Tab');
          assert.equal(await page.evaluate(()=>document.activeElement.id),'bouw');
          for(const keuze of ['vrij','uitleg','oefen']){await page.keyboard.press('Tab');assert.equal(await page.evaluate(()=>document.activeElement.dataset.start),keuze);} // startkeuze
          await page.keyboard.press('Tab');
          assert.equal(await page.evaluate(()=>document.activeElement.dataset.filterVak),'all');
          await checkOverflow(label+' / zoeken, niveau en uitgebreid zoeken');
          // Na de filters volgen de vaktegels en tools; spring daarom direct naar Wis filters.
          await page.locator('#reset-filters').focus();
          await page.keyboard.press('Space');
          await checkTitles(catalog);
          assert.equal(await page.locator('[data-filter-vak="all"]').getAttribute('aria-current'),'true');
          assert.equal(await page.locator('#q').inputValue(),'');
          assert.equal(await page.locator('#level').inputValue(),'all');
          assert.equal(await page.evaluate(()=>document.activeElement.id),'q');
          await checkOverflow(label+' / reset');
        }finally{
          await page.evaluate(()=>{document.documentElement.style.zoom=''});
          await page.setViewportSize({width:1280,height:900});
          await page.goto(allUrl);
        }
      });
    }
  }
  await test('Lokale fonts zijn werkelijk geladen: Bricolage koppen, Atkinson tekst en bediening', async () => {
    await page.evaluate(()=>document.fonts.ready);
    const fonts=await page.evaluate(()=>({h1:getComputedStyle(document.querySelector('h1')).fontFamily,h3:getComputedStyle(document.querySelector('#results h3')).fontFamily,body:getComputedStyle(document.body).fontFamily,input:getComputedStyle(document.querySelector('#q')).fontFamily,nav:getComputedStyle(document.querySelector('#subject-nav a')).fontFamily,loaded:[...document.fonts].filter(f=>f.status==='loaded').map(f=>({family:f.family,weight:f.weight}))}));
    report.fonts=fonts;
    assert.match(fonts.h1,/Bricolage Grotesque/);assert.match(fonts.h3,/Bricolage Grotesque/);
    for(const value of [fonts.body,fonts.input,fonts.nav])assert.match(value,/Atkinson Hyperlegible/);
    for(const family of ['Atkinson Hyperlegible','Bricolage Grotesque'])assert.ok(fonts.loaded.some(f=>f.family.includes(family)),family);
  });
  await test('Labels, enkele statusmelding, focusrand en toetsenbordroute', async () => {
    assert.equal(await page.getByRole('search').count(),1);
    assert.equal(await page.getByLabel('Zoek een oefening',{exact:true}).count(),1);
    await openFilters();
    // De keuzelijsten staan in hun label; de toegankelijke naam begint met het labelwoord.
    for(const name of finalHome?['Vak','Soort materiaal','Schooltype','Bouw']:['Niveaulabel'])assert.equal(await page.getByRole('combobox',{name:new RegExp('^'+name+'\\b')}).count(),1,name);
    assert.equal(await page.locator('#results[aria-live]').count(),0);
    assert.equal(await page.locator('#result-count[role="status"][aria-atomic="true"]').count(),1);
    if(finalHome){
      assert.equal(await page.getByRole('navigation',{name:'Kies een vak'}).count(),1);
      assert.equal(await page.getByRole('navigation',{name:'Kies een vak'}).getByRole('link',{name:'Rekenen',exact:true}).count(),1);
      await page.locator('#q').focus();
      await page.keyboard.press('Tab');
      assert.ok(await page.evaluate(()=>document.activeElement.classList.contains('search-submit')));
      await page.keyboard.press('Tab');
      assert.equal(await page.evaluate(()=>document.activeElement.tagName),'SUMMARY');
      for(const id of ['subject','kind','level']){await page.keyboard.press('Tab');assert.equal(await page.evaluate(()=>document.activeElement.id),id);}
      await page.keyboard.press('Tab');
      assert.equal(await page.evaluate(()=>document.activeElement.id),'bouw');
      for(const keuze of ['vrij','uitleg','oefen']){await page.keyboard.press('Tab');assert.equal(await page.evaluate(()=>document.activeElement.dataset.start),keuze);} // startkeuze
      await page.keyboard.press('Tab');
      assert.equal(await page.evaluate(()=>document.activeElement.dataset.filterVak),'all');
    }else{
      for(const name of ['Vak','Type'])assert.equal(await page.getByLabel(name,{exact:true}).count(),1);
      await page.locator('#q').press('Tab');
      assert.equal(await page.evaluate(()=>document.activeElement.id),'subject');
    }
    await page.locator('.app-link').first().focus();
    assert.equal(await page.locator('.app-card:focus-within').first().evaluate(e=>getComputedStyle(e).outlineWidth),'3px');
  });
  await test('Tekstcontrast van gebruikte kleuren voldoet aan 4,5:1', async () => {
    report.contrast=[];
    for(const [fg,bg] of [['16233b','ffffff'],['55647e','ffffff'],['16233b','f3f6fb'],['55647e','f3f6fb'],['16233b','eaf3ff']]){
      const ratio=contrast(fg,bg);report.contrast.push({foreground:fg,background:bg,ratio});assert.ok(ratio>=4.5);
    }
  });
  await test('Proef A en labdemo: gedeeld script blijft werken', async () => {
    await page.goto(base+'/ontwerp/homepage-a.html');assert.deepEqual((await titles()).sort(),expectedTitles(catalog));
    await page.goto(base+'/ontwerp/lab-navigatie.html');
    await page.getByLabel('Lengte van de pijl in centimeter').fill('4');
    await page.getByRole('button',{name:'Controleer',exact:true}).click();
    assert.match(await page.locator('#mode-content').innerText(),/Goed/);
    await page.locator('[data-mode="u"]').click();await page.locator('[data-mode="o"]').click();
    assert.equal(await page.getByLabel('Lengte van de pijl in centimeter').inputValue(),'4');
  });
  if(finalHome) await test('Ontbrekende catalogus en uitgeschakeld JavaScript geven zichtbare uitleg', async () => {
    const broken=await browser.newPage();
    await broken.route('**/onderdelen.js',route=>route.abort());
    await broken.goto(url);
    await broken.getByText('De lijst met onderdelen kan niet worden gelezen.',{exact:false}).waitFor();
    await broken.close();
    const noJS=await browser.newContext({javaScriptEnabled:false});
    const fallback=await noJS.newPage();await fallback.goto(url);
    assert.ok(await fallback.locator('#inhoud noscript').isVisible());await noJS.close();
  });
  if(finalHome) await test('Springlink zet zoekfocus zonder vak of filters te wijzigen', async () => {
    await page.goto(url+'#vak-rekenen');
    await page.locator('#q').fill('Bouw je rekenhuis');
    await page.locator('.skip-link').focus();
    const before=page.url();
    await page.keyboard.press('Enter');
    assert.equal(await page.evaluate(()=>document.activeElement.id),'q');
    assert.equal(page.url(),before);
    assert.ok((await titles()).includes('Bouw je rekenhuis'));
    await reset();
  });
  if(finalHome) await test('Teruglinks volgen de catalogus, zonder individuele labs te wijzigen', async () => {
    const terug=fs.readFileSync(path.join(root,'terug.js'),'utf8');
    const siteRoot=new URL('./',url).href;
    const originalSubject=item=>item.vak==='rekenen'?'rekenen':item.bestand.split('/')[0];
    for(const item of catalog){
      // Test het gedeelde script met dezelfde URL en een neutrale pagina; bedien geen beschermd lab.
      await page.goto(url);
      // Een pagina kan haar vak zelf noemen met data-terug op <body>; neem die instelling over van de echte pagina.
      const bestand=path.join(root,item.bestand.split(/[?#]/)[0].replace(/\/$/,'/index.html'));
      const body=(fs.existsSync(bestand)?fs.readFileSync(bestand,'utf8'):'').match(/<body\b[^>]*>/)?.[0]||'';
      const dataTerug=body.match(/\bdata-terug="([^"]*)"/)?.[1]||'';
      const result=await page.evaluate(({script,appUrl,siteRoot,dataTerug})=>{
        const doc=document.implementation.createHTMLDocument('Teruglinktest');
        if(dataTerug)doc.body.dataset.terug=dataTerug;
        const node=doc.createElement('script');node.src=siteRoot+'terug.js';
        Object.defineProperty(doc,'currentScript',{value:node});
        const sandboxWindow={};sandboxWindow.self=sandboxWindow;sandboxWindow.top=sandboxWindow;
        new Function('document','window','location',script)(doc,sandboxWindow,{href:appUrl});
        const a=doc.querySelector('a');return {href:a.href,text:a.textContent,label:a.getAttribute('aria-label')||a.title||''};
      },{script:terug,appUrl:new URL(item.bestand,siteRoot).href,siteRoot,dataTerug});
      // Teruglinks openen het vak van de app (#vak-<vak>) en noemen dat vak bij naam.
      assert.equal(result.href,siteRoot+'index.html#vak-'+encodeURIComponent(originalSubject(item)),item.titel);
      assert.match(result.text+' '+result.label,/Terug naar /,item.titel);
    }
    await page.goto(url);
  });
  if (finalHome) await test('Installatie op verzoek met manifest en behoud van het gekozen vak', async () => {
    const installPage=await browser.newPage({viewport:{width:390,height:844}});
    try {
      await installPage.goto(url+'#vak-scheikunde');
      const manifestUrl=await installPage.locator('link[rel="manifest"]').evaluate(link=>link.href);
      const manifest=await (await installPage.request.get(manifestUrl)).json();
      assert.equal(manifest.display,'standalone');
      assert.equal(new URL(manifest.start_url,manifestUrl).href,base+'/');
      for(const size of ['192x192','512x512']){
        const icon=manifest.icons.find(icon=>icon.sizes===size&&icon.purpose==='any');
        assert.equal((await installPage.request.get(new URL(icon.src,manifestUrl).href)).status(),200);
      }
      const details=installPage.locator('#installeren');
      assert.equal(await details.getAttribute('open'),null);
      await installPage.locator('#q').fill('buffers');
      await installPage.locator('.home-menu summary').press('Enter');
      await installPage.getByRole('link',{name:'Oefenlab installeren'}).press('Enter');
      assert.notEqual(await details.getAttribute('open'),null);
      assert.equal(await installPage.locator('#q').inputValue(),'buffers');
      assert.equal(new URL(installPage.url()).hash,'#vak-scheikunde');
      assert.match(await details.innerText(),/Je oude voortgang blijft in Safari/);
      const knop=installPage.getByRole('button',{name:'Installeer Oefenlab'});
      assert.equal(await knop.isVisible(),false);
      await installPage.evaluate(()=>{
        window.installatiepogingen=0;
        const aanbod=new Event('beforeinstallprompt',{cancelable:true});
        aanbod.prompt=async()=>{window.installatiepogingen++;return {outcome:'accepted'};};
        window.dispatchEvent(aanbod);
      });
      assert.equal(await installPage.evaluate(()=>window.installatiepogingen),0);
      await knop.press('Enter');
      assert.equal(await installPage.evaluate(()=>window.installatiepogingen),1);
      assert.ok(await details.locator('summary').evaluate(e=>e===document.activeElement));
    } finally { await installPage.close(); }
  });
  if(finalHome) await test('Touch, landscape, geblokkeerde opslag en submap blijven bruikbaar', async () => {
    const mobile=await browser.newContext({viewport:{width:320,height:740},isMobile:true,hasTouch:true});
    await mobile.addInitScript(()=>{
      Object.defineProperty(window,'localStorage',{get(){throw new DOMException('Geblokkeerd','SecurityError')}});
    });
    const phone=await mobile.newPage();
    const errors=[];phone.on('pageerror',e=>errors.push(e.message));
    await phone.goto(url);
    // De Rekenen-tegel filtert sinds 5-12-2026 net als de andere vakken.
    await phone.getByRole('navigation',{name:'Kies een vak'}).getByRole('link',{name:'Rekenen',exact:true}).tap();
    await phone.waitForURL(url+'#vak-rekenen');
    assert.equal(await phone.locator('#subject').inputValue(),'rekenen');
    await openFilters(phone);
    await phone.locator('#level').selectOption('vmbo');
    await phone.locator('#reset-filters').tap();
    assert.equal(await phone.locator('.app-link').count(),opHome(catalog).length);
    await phone.setViewportSize({width:740,height:320});
    assert.ok(await phone.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
    assert.deepEqual(errors,[]);await mobile.close();
    const sub=await browser.newPage();
    // Een virtuele submap gebruikt exact dezelfde bestanden via de lokale server.
    await sub.route(base+'/submap/**',async route=>{
      const source=route.request().url().replace(base+'/submap/',base+'/');
      const response=await sub.request.get(source);await route.fulfill({response});
    });
    await sub.goto(base+'/submap/index.html#vak-rekenen');
    const links=await sub.locator('.topic-list .app-link').evaluateAll(nodes=>nodes.map(a=>a.href));
    const featured=await sub.locator('.vak-uitgelicht .app-link').evaluateAll(nodes=>nodes.map(a=>a.href));
    assert.equal(featured.length, 3);
    assert.ok(featured.every(href => links.includes(href)));
    assert.deepEqual(links.sort(),catalog.filter(x=>x.vak==='rekenen').map(x=>base+'/submap/'+x.bestand).sort());
    // Rekenen heeft nu veel kaarten; laat nog lopende plaatjesverzoeken netjes los vóór het sluiten.
    await sub.unrouteAll({behavior:'ignoreErrors'});
    await sub.close();
  });
  await test('Geen JavaScript-fouten of externe verzoeken', async () => {
    assert.deepEqual(report.errors,[]);assert.deepEqual(report.externalRequests,[]);
  });
  await browser.close();
  report.failedResponses=[...new Map(report.failedResponses.map(r=>[r.url,r])).values()];
  fs.writeFileSync(path.join(output,'results.json'),JSON.stringify(report,null,2)+'\n');
  console.log('Rapport: '+output);
  process.exitCode=report.tests.some(t=>!t.passed)?1:0;
})().catch(e=>{console.error(e);process.exitCode=1});
