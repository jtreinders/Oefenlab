/* Contractcontrole van de wiskundepresentaties met een Toetslab-bank (#751, #753, #758):
   zelfde leerdoelen als de Toetslab-bank, elk leerdoel dia's en toetsvragen,
   grafiekpunten binnen het assenstelsel, registratie en lokale links. */
const fs = require('node:fs'), vm = require('node:vm'), assert = require('node:assert/strict'), path = require('node:path');
const root = path.resolve(__dirname, '../../..');
const ids = ['parabolen','pythagoras','goniometrie','gelijkvormigheid','herleiden','ongelijkheden','lijnen','groei','verbanden','statistiek','procenten','kans','kwadratische-vergelijkingen','imaginaire-getallen','complexe-getallen','poolvorm-euler','complexe-vergelijkingen'];
const index = fs.readFileSync(path.join(root, 'site/presentatielab/index.html'), 'utf8');
let n = 0;
for (const id of ids) {
  let b; vm.runInNewContext(fs.readFileSync(path.join(root, 'bronnen/toetslab/src/banken', id + '.vragen.js'), 'utf8'), {TOETSLAB:{add:x=>b=x}});
  let p; vm.runInNewContext(fs.readFileSync(path.join(root, 'site/presentatielab/dias', id + '.dias.js'), 'utf8'), {PRESENTATIELAB:{add:x=>p=x}});
  p = JSON.parse(JSON.stringify(p)); b = JSON.parse(JSON.stringify(b));
  assert.equal(p.id, id); assert.equal(p.toets, b.id);
  assert.deepEqual(p.leerdoelen.map(({id,t})=>({id,t})), b.leerdoelen.map(({id,t})=>({id,t})), id + ': leerdoelen gelijk aan de bank');
  for (const l of p.leerdoelen) {
    assert(p.dias.some(d=>d.ld===l.id), id + '/' + l.id + ': dia');
    assert(b.vragen.some(q=>q.ld===l.id), id + '/' + l.id + ': vraag in de bank');
  }
  for (const d of p.dias) {
    assert(p.leerdoelen.some(l=>l.id===d.ld), id + ': onbekend leerdoel ' + d.ld);
    assert(!/NaN|undefined|Infinity/.test(JSON.stringify(d)), id + ': ' + d.titel);
    if (d.grafiek) {
      const g = d.grafiek;
      assert(g.alt, id + ': ' + d.titel + ' zonder alt');
      for (const lijn of g.lijnen) for (const [x,y] of lijn.punten)
        assert(x>=g.x[0]&&x<=g.x[1]&&y>=g.y[0]&&y<=g.y[1], `${id}: ${d.titel}: punt (${x}, ${y}) buiten het assenstelsel`);
      if (g.punt) assert(g.punt[0]>=g.x[0]&&g.punt[0]<=g.x[1]&&g.punt[1]>=g.y[0]&&g.punt[1]<=g.y[1], id + ': punt buiten');
    }
    if (d.figuur) assert(d.figuur.alt && d.figuur.viewBox && d.figuur.svg, id + ': figuur');
  }
  for (const url of [...p.leerdoelen.filter(l=>l.lab).map(l=>l.lab[0]), ...p.dias.flatMap(d=>d.lab?[d.lab[0]]:[])]) {
    const u = new URL(url, 'http://local/presentatielab/index.html');
    assert.equal(u.origin, 'http://local'); assert(fs.existsSync(path.join(root, 'site', u.pathname)), url);
  }
  assert(index.includes(`dias/${id}.dias.js`), id + ': niet geregistreerd');
  n += p.dias.length;
}
console.log(`PASS: ${ids.length} wiskundepresentaties (${n} eigen dia's): leerdoelen, dekking, grafieken, registratie en paden.`);
