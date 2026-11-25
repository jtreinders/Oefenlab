/* Contractcontrole Parabolen: zelfde leerdoelen als de Toetslab-bank, elk leerdoel dia's en vragen, lokale links. */
const fs = require('node:fs'), vm = require('node:vm'), assert = require('node:assert/strict'), path = require('node:path');
const root = path.resolve(__dirname, '../../..');
let b; vm.runInNewContext(fs.readFileSync(path.join(root, 'bronnen/toetslab/src/banken/parabolen.vragen.js'), 'utf8'), {TOETSLAB:{add:x=>b=x}});
let p; vm.runInNewContext(fs.readFileSync(path.join(root, 'site/presentatielab/dias/parabolen.dias.js'), 'utf8'), {PRESENTATIELAB:{add:x=>p=x}});
p = JSON.parse(JSON.stringify(p)); b = JSON.parse(JSON.stringify(b));
assert.deepEqual(p.leerdoelen.map(({id,t})=>({id,t})), b.leerdoelen.map(({id,t})=>({id,t})), 'leerdoelen gelijk aan de bank');
assert.equal(p.toets, b.id);
for (const l of p.leerdoelen) {
  assert(p.dias.some(d=>d.ld===l.id), l.id+': dia');
  assert(b.vragen.some(q=>q.ld===l.id), l.id+': vraag in de bank');
}
for (const d of p.dias) {
  assert(p.leerdoelen.some(l=>l.id===d.ld), 'onbekend leerdoel '+d.ld);
  if (d.grafiek) for (const lijn of d.grafiek.lijnen) for (const [x,y] of lijn.punten) {
    assert(Number.isFinite(x)&&Number.isFinite(y));
    assert(x>=d.grafiek.x[0]&&x<=d.grafiek.x[1]&&y>=d.grafiek.y[0]&&y<=d.grafiek.y[1], d.titel+': punt buiten het assenstelsel '+x+','+y);
  }
}
for (const url of [...p.leerdoelen.map(l=>l.lab[0]), ...p.dias.flatMap(d=>d.lab?[d.lab[0]]:[])]) {
  const u = new URL(url,'http://local/presentatielab/index.html');
  assert.equal(u.origin,'http://local'); assert(fs.existsSync(path.join(root,'site',u.pathname)), url);
}
assert(fs.readFileSync(path.join(root,'site/presentatielab/index.html'),'utf8').includes('dias/parabolen.dias.js'));
console.log('PASS: Parabolen — leerdoelen, dekking, grafieken binnen het assenstelsel, registratie en lokale paden.');
