const assert = require('node:assert/strict');
const path = require('node:path');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');

const base = process.env.BASE_URL || 'http://127.0.0.1:3000';
const route = '/biologie/';
const labs = [
  ['fotosynthese/fotosyntheselab.html', [1,0,2,1,0,2]],
  ['ademhaling/temperatuurregeling.html', [0,1,2,0,1,2]],
  ['ademhaling/ademhaling-vwo.html', [1,2,0,1,2,0]]
];

// De antwoorden worden gehusseld: kies op waarde (index in de vragenlijst), niet op plek.
const optie = (page,n) => page.locator(`input[name="antwoord"][value="${n}"]`);
const veld = (page,id) => page.locator(`[data-instelling="${id}"]`);
const druk = (page,naam) => page.getByRole('button',{name:naam,exact:true}).click();
const caption = page => page.locator('#proef-caption').innerText();
const tab = (page,naam) => page.getByRole('tab',{name:naam,exact:true}).click();
const wacht = (page,tekst) => page.locator('#proef-caption').getByText(tekst,{exact:false}).first().waitFor();

async function meet(page, pad) {
  if (pad.startsWith('fotosynthese/')) {
    // Basisstof: belletjesproef, blad en verbranding
    await page.getByRole('img',{name:/Belletjesproef/}).waitFor();
    const begin = await caption(page);
    await veld(page,'afstand').fill('40');
    assert.notEqual(await caption(page),begin);
    await wacht(page,'Elk belletje');
    await veld(page,'lamp').selectOption('uit');
    await wacht(page,'De lamp is uit');
    await veld(page,'zicht').selectOption('blad');
    assert.equal(await page.evaluate(() => document.activeElement.dataset.instelling),'zicht');
    await page.getByRole('img',{name:/Doorsnede van een blad/}).waitFor();
    await veld(page,'huidmondje').selectOption('dicht');
    await wacht(page,'sluitcellen');
    await veld(page,'zicht').selectOption('reactie');
    await page.getByRole('img',{name:/koolstofdioxide plus water geeft glucose plus zuurstof/}).waitFor();
    await veld(page,'zicht').selectOption('vergelijk');
    await veld(page,'dag').selectOption('nacht');
    await wacht(page,'De plant verbrandt glucose');
    // Verdieping: responscurve
    await veld(page,'zicht').selectOption('grafiek');
    await druk(page,'Bewaar netto curve');
    await veld(page,'co2').fill('1000');
    await veld(page,'as').selectOption('temperatuur');
    await page.getByText('Meetwaarden van de grafiek',{exact:true}).click();
    await page.getByRole('columnheader',{name:'Netto referentie'}).waitFor();
    const oud = await caption(page);
    await veld(page,'temperatuur').fill('45');
    assert.notEqual(await caption(page),oud);
    await veld(page,'licht').fill('0');
    await wacht(page,'Licht');
    await veld(page,'zicht').selectOption('korrel');
    await page.getByRole('img',{name:/Sterk uitvergrote chloroplast/}).waitFor();
  } else if (pad.endsWith('temperatuurregeling.html')) {
    // Basislaag: situatie, vet en kleding, zonder watt.
    await veld(page,'situatie').selectOption('koud');
    await veld(page,'kleding').selectOption('geen');
    await druk(page,'Eén minuut');
    await wacht(page,'kippenvel');
    await veld(page,'kleding').selectOption('winter');
    assert.doesNotMatch(await caption(page),/ W\b/);
    await veld(page,'niveau').selectOption('verdieping');
    await veld(page,'kleding').selectOption('zomer');
    await druk(page,'Opnieuw');
    await veld(page,'omgeving').fill('5');
    await druk(page,'Eén minuut');
    await wacht(page,'vernauwen');
    await veld(page,'zicht').selectOption('balans');
    await page.getByRole('img',{name:/Energiebalans/}).waitFor();
    await veld(page,'zicht').selectOption('grafiek');
    await page.getByRole('img',{name:/Kerntemperatuur tijdens/}).waitFor();
    await druk(page,'Opnieuw');
    await veld(page,'omgeving').fill('40');
    await veld(page,'inspanning').fill('300');
    await druk(page,'Speel af');
    await wacht(page,'verwijden');
    await druk(page,'Pauzeren');
    const meting = await caption(page);
    await veld(page,'vocht').fill('100');
    assert.notEqual(await caption(page),meting);
  } else {
    await veld(page,'zicht').selectOption('ventilatie');
    await veld(page,'frequentie').fill('18');
    await wacht(page,'6,3 L/min');
    await page.getByText('Diffusie',{exact:true}).click();
    await veld(page,'dikte').fill('5');
    await page.getByRole('img',{name:/Partiële druk in het bloed/}).waitFor();
    const oud = await caption(page);
    await veld(page,'duur').fill('0.2');
    assert.notEqual(await caption(page),oud);
    await page.getByText('Hemoglobine en CO₂',{exact:true}).click();
    await veld(page,'co2').selectOption('hoog');
    await wacht(page,'4,3 kPa');
    await page.getByRole('img',{name:/Hemoglobineverzadiging/}).waitFor();
  }
}

// Fotosynthese heeft een leerpad met routes: hulpkeuze, hint na een klik, feedback per fout antwoord.
// Het goede antwoord heeft in de vragenlijst steeds index 0; op het scherm is de volgorde gehusseld.
async function oefenRoutes(page) {
  await page.locator('select[name="hulp"]').selectOption('0');
  await page.getByRole('button',{name:'Start',exact:true}).first().click();
  await page.getByText('Fotosynthese en het blad · vraag 1 van 13',{exact:true}).waitFor();
  assert.equal(await page.locator('#proef-stadium svg').count(),0);
  await druk(page,'Controleer');
  await page.getByText('Kies eerst een antwoord.').waitFor();
  assert.equal(await page.getByText('Hint:').count(),0);
  await druk(page,'Hint');
  await page.getByText('Hint:').waitFor();
  await optie(page,1).check();
  await druk(page,'Controleer');
  await page.locator('#feedback').getByText('Nog niet goed.').waitFor();
  await page.locator('#feedback').getByText(/grondstoffen/).waitFor();
  await page.reload();
  await page.locator('#feedback').getByText('Nog niet goed.').waitFor();
  for (let i = 0; i < 13; i++) {
    await optie(page,0).focus();
    await page.keyboard.press('Space');
    await page.getByRole('button',{name:'Controleer',exact:true}).focus();
    await page.keyboard.press('Enter');
    await page.getByText('Goed!',{exact:true}).waitFor();
    if (i === 1) assert.equal(await page.locator('#proef-stadium svg').count(),1);
    await druk(page,i === 12 ? 'Bekijk je resultaat' : 'Volgende vraag →');
  }
  await page.getByText('12 van 13 in één keer goed.',{exact:true}).waitFor();
  await druk(page,'Volgend onderdeel →');
  await page.getByText('Belletjesproef en verbranding · vraag 1 van 13',{exact:true}).waitFor();
  assert.equal(await page.locator('#proef-stadium svg').count(),1);
  await druk(page,'Stoppen');
  await page.locator('.path li.mastered').first().waitFor();
}

// Temperatuurregeling: drie onderdelen; in Warm en koud is het goede antwoord steeds index 0.
async function oefenTemperatuur(page) {
  await page.locator('select[name="hulp"]').selectOption('0');
  await page.getByRole('button',{name:'Start',exact:true}).first().click();
  await page.getByText('Warm en koud · vraag 1 van 10',{exact:true}).waitFor();
  await optie(page,2).check();
  await druk(page,'Controleer');
  await page.locator('#feedback').getByText(/levensgevaarlijk/).waitFor();
  await page.reload();
  await page.locator('#feedback').getByText('Nog niet goed.').waitFor();
  for (let i = 0; i < 10; i++) {
    await optie(page,0).check();
    await druk(page,'Controleer');
    await page.getByText('Goed!',{exact:true}).waitFor();
    await druk(page,i === 9 ? 'Bekijk je resultaat' : 'Volgende vraag →');
  }
  await page.getByText('9 van 10 in één keer goed.',{exact:true}).waitFor();
  await druk(page,'Volgend onderdeel →');
  await page.getByText('De regelkring · vraag 1 van 8',{exact:true}).waitFor();
  await druk(page,'Stoppen');
  await page.locator('.path li.mastered').first().waitFor();
}

// Osmose heeft een eigen opbouw: drie baden, niveaus en Oefenen met de gedeelde oefenmotor.
async function osmose(browser) {
  const page = await browser.newPage({ viewport:{width:1280,height:900}, reducedMotion:'reduce' });
  const fouten = [];
  page.on('pageerror',fout=>fouten.push(fout.message));
  page.on('console',bericht=>{ if (bericht.type() === 'error') fouten.push(bericht.text()); });
  page.on('response',resp=>{ if (resp.status() >= 400) fouten.push(`${resp.status()} ${resp.url()}`); });
  page.on('request',req=>{ if (!req.url().startsWith(base) && !req.url().startsWith('data:')) fouten.push(req.url()); });
  await page.goto(base+route+'osmose/osmoselab.html');
  await page.getByRole('heading',{name:'Drie baden',level:2}).waitFor();
  assert.equal(await page.getByRole('tab',{selected:true}).innerText(),'Vrij proberen');
  assert.match(await page.getByRole('link',{name:/Terug naar Biologie/i}).getAttribute('href'),/#vak-biologie/);
  await passen(page,1280);
  await page.addScriptTag({path:path.resolve(__dirname,'../../tools/vendor/axe.min.js')});
  const toegankelijkheid = await page.evaluate(async () => {
    const {violations} = await axe.run({runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']}});
    return violations.filter(v=>['serious','critical'].includes(v.impact)).map(v=>({id:v.id, nodes:v.nodes.map(n=>n.target)}));
  });
  assert.deepEqual(toegankelijkheid,[]);
  // Voorspellen en afspelen (minder beweging: direct naar het eind).
  await page.locator('[data-voorspel="zout"]').selectOption('krimpt');
  await page.locator('[data-voorspel="zoet"]').selectOption('krimpt');
  await druk(page,'Toon het eind');
  await page.locator('#vergelijk').getByText('Zout water: je voorspelde krimpt. Klopt.',{exact:false}).waitFor();
  await page.locator('#vergelijk').getByText('de cel zwelt op',{exact:false}).waitFor();
  await page.locator('#metingen').getByText('celinhoud los van de wand').waitFor();
  await page.getByRole('img',{name:/Zout water: plantencel, de celinhoud is gekrompen en losgelaten van de celwand/}).waitFor();
  await druk(page,'Dierlijke cel');
  await druk(page,'Toon het eind');
  await page.getByRole('img',{name:/Zoet water: dierlijke cel, de cel is gebarsten/}).waitFor();
  await druk(page,'Eén cel');
  await page.getByRole('img',{name:/Eén cel van dichtbij/}).waitFor();
  await druk(page,'Membraan');
  await page.getByRole('img',{name:/Sterk uitvergroot celmembraan/}).waitFor();
  await druk(page,'Foto · plasmolyse');
  await page.getByRole('img',{name:/Tradescantia/}).waitFor();
  await druk(page,'Foto · turgor');
  await page.getByRole('img',{name:/waterpest/}).waitFor();
  assert.equal(await page.locator('#metingen').getByText(/mOsm/).count(),0);
  // havo/vwo: eigen concentratie, mOsm en ψ.
  await druk(page,'havo/vwo');
  await druk(page,'Eén cel');
  await page.locator('#focus').selectOption('eigen');
  await page.locator('#eigen').fill('600');
  await page.locator('#metingen').getByText('600 mOsm/L').waitFor();
  await page.locator('#metingen').getByText('ψ buiten').waitFor();
  // Uitleg loopt mee en Vrij proberen blijft bewaard.
  await page.getByRole('tab',{name:'Vrij proberen'}).focus();
  await page.keyboard.press('ArrowRight');
  await page.getByRole('heading',{name:'Stap voor stap'}).waitFor();
  await druk(page,'Volgende →');
  await page.getByText(/^Stap 2 van \d+$/).waitFor();
  await tab(page,'Vrij proberen');
  assert.equal(await page.locator('#eigen').inputValue(),'600');
  // Oefenen op vmbo-b/k: fout antwoord met eigen feedback, daarna een ronde goed.
  await druk(page,'vmbo-b/k');
  await page.setViewportSize({width:390,height:844});
  await passen(page,390);
  await tab(page,'Oefenen');
  const goed = await page.evaluate(async () => {
    const { niveaus } = await import('./vragen.js');
    return Object.fromEntries(niveaus.bk.levels[0].vragen().map(q => [q.v, q.goed]));
  });
  await page.getByRole('button',{name:'Start Zoet, gelijk of zout'}).click();
  for (let i = 0; i < 6; i++) {
    const vraag = (await page.locator('#vraagkop').innerText()).trim();
    assert.ok(goed[vraag], `onbekende vraag: ${vraag}`);
    if (i === 0) {
      await druk(page,'Controleer');
      await page.getByText('Kies eerst een antwoord.').waitFor();
      await page.locator('#stage svg').waitFor();
      for (const optie of await page.locator('.answer input').all()) {
        if (await optie.getAttribute('value') !== goed[vraag]) { await optie.check(); break; }
      }
      await druk(page,'Controleer');
      await page.locator('#feedback').getByText('Nog niet goed.').waitFor();
      assert.ok((await page.locator('#feedback').innerText()).length > 40, 'eigen feedback');
    }
    await page.locator(`.answer input[value="${goed[vraag].replace(/"/g,'\\"')}"]`).check();
    await druk(page,'Controleer');
    await page.locator('#feedback').getByText('Goed!').waitFor();
    await druk(page,i === 5 ? 'Bekijk je resultaat' : 'Volgende vraag →');
  }
  await page.getByText('5 van 6 in één keer goed.',{exact:true}).waitFor();
  await page.setViewportSize({width:320,height:750});
  await passen(page,320);
  await tab(page,'Vrij proberen');
  await passen(page,320);
  await page.reload();
  await page.getByRole('heading',{name:'Drie baden',level:2}).waitFor();
  assert.equal(await page.getByRole('button',{name:'vmbo-b/k'}).getAttribute('aria-pressed'),'true');
  assert.deepEqual(fouten,[]);
  console.log('✓ osmose/osmoselab.html · drie baden, voorspellen, niveaus, uitleg, oefenronde, 1280/390/320 px, hervatten');
  await page.close();
}

async function passen(page,breedte) {
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `Geen overloop bij ${breedte}px op ${page.url()}`);
}

async function run() {
  const browser = await chromium.launch({ executablePath:process.env.CHROMIUM || undefined, args:['--enable-unsafe-swiftshader'] });
  try {
    await osmose(browser);
    for (const [pad, antwoorden] of labs) {
      const page = await browser.newPage({ viewport:{width:1280,height:940}, reducedMotion:'reduce' });
      const fouten = [];
      page.on('pageerror',fout=>fouten.push(fout.message));
      page.on('console',bericht=>{ if (bericht.type() === 'error') fouten.push(bericht.text()); });
      page.on('response',resp=>{ if (resp.status() >= 400) fouten.push(`${resp.status()} ${resp.url()}`); });
      page.on('request',req=>{ if (!req.url().startsWith(base) && !req.url().startsWith('data:')) fouten.push(req.url()); });
      await page.goto(base+route+pad);
      await page.getByRole('heading',{name:/onderzoeken|vinden|voedsel/i,level:2}).waitFor();
      assert.equal(await page.getByRole('tab',{selected:true}).innerText(),'Vrij proberen');
      const terug = page.getByRole('link',{name:/Terug naar Biologie/i});
      assert.match(await terug.getAttribute('href'),/#vak-biologie/);
      await passen(page,1280);
      await page.addScriptTag({path:path.resolve(__dirname,'../../tools/vendor/axe.min.js')});
      const toegankelijkheid = await page.evaluate(async () => {
        const {violations} = await axe.run({runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']}});
        return violations.filter(v=>['serious','critical'].includes(v.impact)).map(v=>({id:v.id, nodes:v.nodes.map(n=>n.target)}));
      });
      assert.deepEqual(toegankelijkheid,[]);
      if (process.env.BIOLAB_CAPTURES) {
        await page.locator('#proef-stadium').screenshot({path:`${process.env.BIOLAB_CAPTURES}/${pad.split('/').at(-1)}.png`});
        await page.screenshot({path:`${process.env.BIOLAB_CAPTURES}/breed-${pad.split('/').at(-1)}.png`});
      }
      await meet(page,pad);
      const vrij = await caption(page);
      await page.getByRole('tab',{name:'Vrij proberen'}).focus();
      await page.keyboard.press('ArrowRight');
      await page.getByRole('heading',{name:'Stap voor stap'}).waitFor();
      await druk(page,'Volgende →');
      await page.getByText(/^Stap 2 van \d+$/).waitFor();
      await veld(page,'les').selectOption('1');
      await page.getByText(/^Stap 1 van \d+$/).waitFor();
      await tab(page,'Vrij proberen');
      assert.equal(await caption(page),vrij);

      await page.setViewportSize({width:390,height:844});
      await passen(page,390);
      if (process.env.BIOLAB_CAPTURES) await page.screenshot({path:`${process.env.BIOLAB_CAPTURES}/smal-${pad.split('/').at(-1)}.png`,fullPage:true});
      await tab(page,'Oefenen');
      if (pad.startsWith('fotosynthese/')) await oefenRoutes(page);
      else if (pad.endsWith('temperatuurregeling.html')) await oefenTemperatuur(page);
      else {
      await druk(page,'Start');
      assert.equal(await page.locator('#proef-stadium svg').count(),0);
      await druk(page,'Controleer');
      await page.getByText('Kies eerst een antwoord.').waitFor();
      await optie(page,(antwoorden[0]+1)%3).check();
      await druk(page,'Controleer');
      await page.getByText('Nog niet goed.',{exact:false}).waitFor();
      await page.reload();
      await page.getByText('Nog niet goed.',{exact:false}).waitFor();
      for (const [i, antwoord] of antwoorden.entries()) {
        await optie(page,antwoord).focus();
        await page.keyboard.press('Space');
        await page.getByRole('button',{name:'Controleer',exact:true}).focus();
        await page.keyboard.press('Enter');
        await page.getByText('Goed!',{exact:true}).waitFor();
        await druk(page,i===antwoorden.length-1 ? 'Bekijk je resultaat' : 'Volgende vraag →');
      }
      await page.getByText('5 van 6 in één keer goed.',{exact:true}).waitFor();
      }
      await page.setViewportSize({width:320,height:750});
      await passen(page,320);
      await tab(page,'Vrij proberen');
      await passen(page,320);
      await page.reload();
      await page.locator('#proef-caption p').waitFor();
      assert.equal(await caption(page),vrij);
      assert.deepEqual(fouten,[]);
      console.log(`✓ ${pad} · 1280/390/320 px, modelbediening, uitleg, oefenronde, toetsenbord, hervatten`);
      await page.close();
    }

    const page = await browser.newPage();
    await page.addInitScript(() => Object.defineProperty(window,'localStorage',{get(){throw new Error('opslag geblokkeerd');}}));
    page.setDefaultTimeout(7500);
    await page.goto(base+route+'ademhaling/ademhalingslab.html#vrij');
    for (const naam of ['Strotklepje','Strottenhoofd']) {
      await page.locator(`#s-plaat [role="button"][aria-label="${naam}" i]`).press('Enter');
      await page.locator('#s-info').getByRole('heading',{name:naam,exact:true}).waitFor();
    }
    await druk(page,'3D-luchtwegen');
    await page.locator('#stagelw canvas').waitFor();
    console.log('✓ Ademhaling · anatomische klikvlakken en 3D-luchtwegen');
    await page.goto(base+route+'cellen/cellenlab.html');
    await druk(page,'Door de microscoop');
    assert.equal(await page.locator('#k-prep').isVisible(),true);
    console.log('✓ Cellen · virtuele microscoop');
    for (const [oud,labels] of [
      ['cellen/cellenlab.html',['Osmose','Fotosynthese']],
      ['ademhaling/ademhalingslab.html',['Temperatuurregeling','Gaswisseling en hemoglobine (vwo)']]
    ]) {
      for (const label of labels) {
        await page.goto(base+route+oud);
        await page.getByRole('link',{name:label,exact:true}).click();
        await page.getByRole('tab',{name:'Vrij proberen',selected:true}).waitFor();
        await page.locator(label === 'Osmose' ? '#caption p' : '#proef-caption p').waitFor();
        await tab(page,'Oefenen');
        await page.getByRole('button',{name:label === 'Osmose' ? /^Start/ : 'Start',exact:label !== 'Osmose'}).first().click();
        await page.getByRole('radio').first().waitFor();
        console.log(`✓ ${label} · route vanuit bestaand lab, bediening zonder opslag`);
      }
    }
  } finally { await browser.close(); }
}

run().catch(fout=>{ console.error(fout); process.exitCode = 1; });
