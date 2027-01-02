/* Contractcontrole: bestaande vragen bewaren, doelen/niveaus en lokale links. */
const fs = require('node:fs'), vm = require('node:vm'), assert = require('node:assert/strict');
const cp = require('node:child_process'), path = require('node:path');
const root = path.resolve(__dirname, '../../..');
function bank(code) { let b; vm.runInNewContext(code, {TOETSLAB:{add:x=>b=x}}); return JSON.parse(JSON.stringify(b)); }
const source = 'bronnen/toetslab/src/banken/hart-en-bloedvaten.vragen.js';
const b = bank(fs.readFileSync(path.join(root, source), 'utf8'));
const old = bank(cp.execFileSync('git', ['show', 'origin/main:'+source], {cwd:root, encoding:'utf8'}));
// Nieuwe vragen mogen erbij; elke bestaande vraag blijft exact gelijk en op volgorde.
// Alleen de soort (rtti: Weten, Toepassen of Inzicht) mag worden verbeterd, zie #3010.
const zonderSoort = ({rtti, ...rest}) => rest;
const bestaand = new Set(old.vragen.map(q=>q.id));
assert.deepEqual(b.vragen.filter(q=>bestaand.has(q.id)).map(zonderSoort), old.vragen.map(zonderSoort), 'Alle bestaande vragen blijven exact behouden');
assert.deepEqual(b.niveaus, old.niveaus);
assert.equal(new Set(b.vragen.map(q=>q.id)).size,b.vragen.length);
for (const q of b.vragen) {
  assert(b.leerdoelen.some(l=>l.id===q.ld), q.id+' leerdoel');
  assert(['R','T1','T2','I'].includes(q.rtti),q.id+' RTTI');
  assert(!q.niv || q.niv.every(n=>b.niveaus.includes(n)),q.id+' niveau');
  if(q.type==='mc')assert(q.a>=0&&q.a<q.opts.length,q.id+' antwoord');
  if(q.type==='mm')assert(q.a.every(i=>i>=0&&i<q.opts.length),q.id+' antwoorden');
}

let p; vm.runInNewContext(fs.readFileSync(path.join(root,'site/presentatielab/dias/hart-en-bloedvaten.dias.js'),'utf8'), {PRESENTATIELAB:{add:x=>p=x}});
p = JSON.parse(JSON.stringify(p));
assert.deepEqual(p.leerdoelen.map(({id,t})=>({id,t})), b.leerdoelen.map(({id,t})=>({id,t})));
assert.equal(p.toets,b.id);
assert.deepEqual(p.niveaus.map(x=>x[0]), ['b','k','t','h']);
const nivs = {'b':'vmbo-bk','k':'vmbo-kgt','t':'vmbo-gt','h':'havo'};
for (const [n,niv] of Object.entries(nivs)) for (const l of p.leerdoelen) {
  assert(p.dias.some(d=>d.ld===l.id&&(!d.lv||d.lv.includes(n))), n+'/'+l.id+' dia');
  assert(b.vragen.some(q=>q.ld===l.id&&(!q.niv||q.niv.includes(niv))), niv+'/'+l.id+' vragen');
}
for (const d of p.dias) {
  assert(p.leerdoelen.some(l=>l.id===d.ld));
  assert(!d.figuur, 'Gebruik bestaande labbeelden');
}
for (const url of [...p.leerdoelen.map(l=>l.lab[0]), ...p.dias.flatMap(d=>d.live?[d.live.src,d.live.open]:d.lab?[d.lab[0]]:[])]) {
  const u = new URL(url,'http://local/presentatielab/index.html');
  assert.equal(u.origin,'http://local'); assert(fs.existsSync(path.join(root,'site',u.pathname)));
}
assert(fs.readFileSync(path.join(root,'site/presentatielab/index.html'),'utf8').includes('dias/hart-en-bloedvaten.dias.js'));
console.log('PASS: vragen byte-inhoudelijk behouden; doelen, niveaus, dekking, registratie en lokale paden.');
