const assert = require('node:assert/strict');
const { chromium, devices } = require('playwright');
const { existsSync } = require('node:fs');
const { join, resolve } = require('node:path');
const publicRoot = resolve(__dirname, '../../../site');
const bestand = process.env.FIXTURE_BASE;
async function fixture(page) {
  if (!bestand) return;
  await page.route(basis + '/**', req => {
    let rel = new URL(req.request().url()).pathname;
    if (rel.endsWith('/')) rel += 'index.html';
    const lokaal = join(publicRoot, rel);
    const path = existsSync(lokaal) ? lokaal : join(bestand, rel);
    if (!existsSync(path)) return req.fulfill({ status:404 });
    return req.fulfill({ path });
  });
}

const basis = process.env.BASIS_URL || 'http://127.0.0.1:8000';
const route = basis + '/speelhal/paraboolpunt/';
const uitvoer = process.env.CHROMIUM || undefined;
async function desktop(browser) {
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await fixture(page);
  await page.goto(route);
  await page.waitForFunction(() => window.__pp?.SPR.ok && window.__pp.scherm === 'demo');
  await page.getByRole('button', { name: /WEDSTRIJD/ }).click();
  await page.getByRole('button', { name: /2 SPELERS/ }).click();
  await page.waitForFunction(() => __pp.wed.pauze <= 0);
  assert.equal(await page.evaluate(() => __pp.wed.leren), false);
  assert.equal(await page.evaluate(() => __pp.wed.sprites), true);
  const pos = () => page.evaluate(() => [__pp.spelers[0].z, __pp.spelers[2].x, __pp.spelers[2].armOp]);
  const voor = await pos();
  await page.keyboard.down('d');
  await page.keyboard.down('ArrowDown');
  await page.keyboard.down('k');
  await page.waitForFunction(([z,x]) => __pp.spelers[0].z < z - .25 && __pp.spelers[2].x > x + .25 && __pp.spelers[2].armOp, voor);
  await page.keyboard.up('d'); await page.keyboard.up('ArrowDown'); await page.keyboard.up('k');
  if (process.env.PP_PNG) await page.locator('#c').screenshot({path: process.env.PP_PNG});
  await page.keyboard.press('Escape');
  await page.getByRole('heading', { name: 'PAUZE' }).waitFor();
  await page.getByRole('button', { name: /VERDER/ }).click();
  await page.evaluate(() => {
    const [a,b,c,d] = __pp.spelers;
    Object.assign(a,{x:6,z:9,vx:0,vz:0});
    Object.assign(b,{x:8,z:9,vx:0,vz:0});
    Object.assign(c,{x:3,z:6,vx:0,vz:0});
    Object.assign(d,{x:12,z:6,vx:0,vz:0});
  });
  await page.keyboard.press('f');
  await page.waitForFunction(() => __pp.bal().doel || __pp.bal().houder === __pp.spelers[1]);
  await page.waitForFunction(() => __pp.bal().houder === __pp.spelers[1]);
  await page.keyboard.down('g');
  await page.waitForFunction(() => __pp.laad?.t > .25);
  await page.keyboard.up('g');
  await page.waitForFunction(() => __pp.bal().schot?.team === 'thuis');
  // Zet de losgelaten spelbal vlak boven de ring voor een reproduceerbare
  // score. De normale botsing, 2/3 punten en beurtwissel worden niet gemockt.
  await page.evaluate(() => {
    const {x,z,h} = __pp.RING;
    Object.assign(__pp.bal(), { x, z, h:h+.008, vx:0, vz:0, vh:-2 });
  });
  await page.waitForFunction(() => __pp.wed.thuis > 0);
  await page.waitForFunction(() => __pp.wed.aanval === 'gast' && __pp.wed.pauze <= 0);
  assert.equal(await page.evaluate(() => __pp.bal().houder.team), 'gast');
  await page.keyboard.down('l');
  await page.waitForFunction(() => __pp.laad && __pp.laad.speler.team === 'gast');
  await page.keyboard.up('l');
  await page.waitForFunction(() => __pp.bal().schot?.team === 'gast');
  // Verifieer echte klokovergangen zonder drie minuten te wachten.
  await page.evaluate(() => { __pp.wed.klok = .04; });
  await page.waitForFunction(() => __pp.wed.helft === 2);
  await page.waitForFunction(() => __pp.wed.pauze <= 0 && !__pp.wed.na);
  await page.evaluate(() => { __pp.wed.klok = .04; });
  await page.getByRole('heading', { name: 'SPELER 1 WINT!' }).waitFor();
  assert.equal(await page.locator('#eindRecord').isVisible(), false);
  await page.getByRole('button', { name: /OPNIEUW/ }).click();
  await page.waitForFunction(() => __pp.wed.twee && __pp.wed.helft === 1 && __pp.wed.thuis === 0);
  assert.deepEqual(errors, []);
  await page.close();
}
async function mobiel(browser) {
  const page = await browser.newPage({ ...devices['iPhone 13'] });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await fixture(page);
  await page.goto(route);
  await page.getByRole('button', {name: /TRAINING/}).tap();
  if (await page.locator('#draaiToch').isVisible()) await page.locator('#draaiToch').tap();
  await page.waitForFunction(() => __pp.wed.proef && __pp.bal().houder?.team === 'thuis');
  await page.locator('[data-knop=schiet]').tap();
  await page.locator('[data-knop=pauze]').tap();
  await page.getByRole('button', {name: 'Stoppen'}).tap();
  await page.getByRole('button', {name: /WEDSTRIJD/}).tap();
  assert.equal(await page.locator('#startTwee').isVisible(), false);
  await page.getByRole('button', {name: /SOLO/}).tap();
  await page.waitForFunction(() => !__pp.wed.twee && !__pp.wed.leren && __pp.wed.pauze <= 0);
  await page.locator('[data-knop=actie]').tap();
  await page.waitForFunction(() => __pp.bal().doel || __pp.bal().houder === __pp.spelers[1]);
  assert.deepEqual(errors, []);
  await page.close();
}
(async () => {
  const browser = await chromium.launch({executablePath: uitvoer, args: ['--no-sandbox']});
  try { await desktop(browser); await mobiel(browser); console.log('Paraboolpunt: duel, simultane toetsen, pass, score, balwissel, einde en herstart; Training en Solo op mobiel.'); }
  finally { await browser.close(); }
})().catch(err => { console.error(err); process.exitCode = 1; });
