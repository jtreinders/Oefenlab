/* Controleer de dekking zonder browser of externe bestanden. */
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const root=path.resolve(__dirname,'../../..');
const ctx={console};
vm.createContext(ctx);
for(const n of ['data','meadow-data','art','meadow-view']){
  vm.runInContext(fs.readFileSync(path.join(__dirname,n+'.js'),'utf8'),ctx);
}
const expected=new Set(['bos','noordzee','weide','stronk']);
for(const hab of Object.values(ctx.ECO_DATA)){
  for(const species of hab.species)expected.add(species.id);
}
const base=path.join(root,'site','biologie','ecosysteemlab-beeld');
const entries=fs.readdirSync(base);
assert.deepEqual(entries.sort(),[...expected].map(id=>id+'.webp').sort());
for(const id of expected){
  const b=fs.readFileSync(path.join(base,id+'.webp'));
  assert.equal(b.toString('ascii',0,4),'RIFF',id);
  assert.equal(b.toString('ascii',8,12),'WEBP',id);
  assert.ok(b.length<280_000,id);
}
const rich=new Map();
const doc={documentElement:{style:{setProperty:(key,val)=>rich.set(key,val)}}};
ctx.document=doc;
ctx.Image=class {set src(value){this.onload?.()}};
for(const id of [...expected].filter(id=>!['bos','noordzee','weide','stronk'].includes(id))){
  const s=ctx.ECO_ART.icon(id);
  assert.ok(s.includes('/'+id+'.webp'),id);
  assert.ok(s.includes('reserve,visible'),id);
  assert.equal(rich.get('--eco-'+id+'-beeld'),'visible',id);
  assert.equal(rich.get('--eco-'+id+'-reserve'),'hidden',id);
}
console.log(expected.size+' beelden; alle soorten, reducenten, landschappen en reserve-SVG gekoppeld');
