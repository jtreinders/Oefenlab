import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { createContext, runInContext } from 'node:vm';

const path = name => new URL(`../../site/biologie/cellen/${name}`, import.meta.url);
const uitleg = readFileSync(path('cellen-uitleg.js'), 'utf8');
const app = readFileSync(path('cellen-app.js'), 'utf8');
const html = readFileSync(path('cellenlab.html'), 'utf8');
const bronnen = readFileSync(path('beelden/bronnen.csv'), 'utf8');
const ctx = createContext({ window: {} });
runInContext(uitleg, ctx);
const onderdelen = ctx.window.UITLEG;
const cellen = onderdelen.find(o => o.id === 'cel');
const vergelijking = cellen.stappen.find(s => s.fig === 'fotopaar');

test('verschillen tussen typische planten- en diercellen maken voorbehoud expliciet', () => {
  const plant = cellen.stappen.find(s => s.fig === 'plantcel');
  const verschillen = cellen.stappen.find(s => s.fig === 'vergelijk');
  assert.match(plant.tekst, /getekende groene plantencel/);
  assert.match(verschillen.tekst, /Niet elke plantencel heeft bladgroenkorrels/);
  assert.match(verschillen.tekst, /ondergrondse bol van een ui/);
  assert.match(verschillen.tekst, /Die cellen hebben wel een celwand/);
});

test('vergelijking van beide echte preparaten heeft een zelfcheck met verborgen antwoord', () => {
  assert.ok(vergelijking);
  assert.equal(vergelijking.opt.fotos.length, 2);
  const [ui, waterpest] = vergelijking.opt.fotos;
  assert.equal(ui.src, 'rode-ui');
  assert.equal(waterpest.src, 'veld-waterpest');
  assert.match(ui.bij, /200 µm/);
  assert.match(waterpest.bij, /niet op dezelfde schaal/);
  assert.match(vergelijking.tekst, /<details class="vraagje"><summary>Controlevraag:[^<]*<\/summary><p><b>Antwoord: de celwand\.<\/b>/);
  assert.match(vergelijking.tekst, /Dan kan het nog steeds een plantencel zijn/);
  for (const f of vergelijking.opt.fotos) {
    assert.match(f.alt, /celwanden/);
    assert.ok(existsSync(fileURLToPath(path(`beelden/${f.src}.webp`))), `Ontbrekende foto ${f.src}`);
    assert.ok(f.bij.includes('Celwanden:'));
  }
  assert.match(bronnen, /rode-ui;[^\n]*CC BY-SA 3\.0;Adrian J\. Hunter/);
  assert.match(bronnen, /waterpest;[^\n]*CC BY 4\.0;M\. Aderholt/);
});

test('de werkelijk gebruikte beeldfunctie maakt twee foto’s inclusief bronvermelding', () => {
  const extract = (start, end) => app.slice(app.indexOf(start), app.indexOf(end));
  runInContext(extract('function esc(', 'function hoofd(') + extract('var FOTO =', 'function schaal(') + extract('function toonFig(', 'function mLegenda('), ctx);
  const doos = { innerHTML: '' };
  assert.equal(ctx.toonFig(doos, vergelijking.fig, vergelijking.opt), null);
  assert.equal((doos.innerHTML.match(/<figure class="foto">/g) || []).length, 2);
  assert.match(doos.innerHTML, /class="naast"/);
  assert.match(doos.innerHTML, /beelden\/rode-ui\.webp/);
  assert.match(doos.innerHTML, /beelden\/veld-waterpest\.webp/);
  assert.match(doos.innerHTML, /Adrian J\. Hunter, CC BY-SA 3\.0/);
  assert.match(doos.innerHTML, /M\. Aderholt, CC BY 4\.0 \(uitsnede\)/);
  // Een bestaande enkelvoudige foto moet via dezelfde functie blijven werken.
  const foto = onderdelen.flatMap(o => o.stappen).find(s => s.fig === 'foto');
  ctx.toonFig(doos, foto.fig, foto.opt);
  assert.equal((doos.innerHTML.match(/<figure class="foto">/g) || []).length, 1);
  assert.match(html, /cellen-uitleg\.js\?v=ui-waterpest-1/);
  assert.match(html, /cellen-app\.js\?v=ui-waterpest-1/);
  assert.match(html, /@media \(max-width:520px\)\{\.naast\{grid-template-columns:1fr\}\}/);
});
