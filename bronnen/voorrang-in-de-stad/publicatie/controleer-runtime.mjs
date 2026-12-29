/** Gebruik de echte spel-runtime voor iedere gebouwde kaart, niet alleen de manifestvorm. */
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import assert from 'node:assert/strict';
import { pathToFileURL } from 'node:url';
const [kaart, runtime, dekking] = process.argv.slice(2);
if (!dekking || !runtime || !kaart) throw Error('Gebruik: controleer-runtime.mjs kaartpakket runtime-map controleer-netdekking.mjs');
const url = p => pathToFileURL(path.resolve(p)).href;
const [{ Net }, { uitpak }, { controleerDekking, controleerPakketten }] = await Promise.all([
  import(url(path.join(runtime,'verkeer.js'))), import(url(path.join(runtime,'uitpak.js'))), import(url(dekking))
]);
const D = JSON.parse(zlib.gunzipSync(fs.readFileSync(path.join(kaart,'net.bin'))));
const result = controleerDekking(D,Net);
const pakketten = controleerPakketten(D,path.join(kaart,'kaart'));
assert.ok(result.rijlijnpunten>0 && result.bochtpunten>0,'Geen echte route/bochtpunten');
assert.equal(result.rijlijnBuiten+result.bochtBuiten,0,'Rijlijn of bocht valt buiten kaart');
assert.deepEqual(pakketten.fouten,[]);assert.deepEqual(pakketten.extra,[]);
const gezien=new Set();
for (const naam of fs.readdirSync(path.join(kaart,'kaart'))) {
  const b=fs.readFileSync(path.join(kaart,'kaart',naam)), count=b.readUInt32LE(0);
  for(let t=0;t<count;t++){
    const h=4+t*12,i=b.readInt16LE(h),j=b.readInt16LE(h+2),o=b.readUInt32LE(h+4),l=b.readUInt32LE(h+8);
    const tile=b.subarray(o,o+l),n=tile.readUInt32LE(0),raw=zlib.gunzipSync(tile.subarray(8,8+n));
    const q=uitpak(raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.byteLength));
    assert.equal(q.H.subs.length,4);
    const [x0,y0]=D.x0||[-2000,-2000];
    const verwacht=[125,375].flatMap(a=>[125,375].map(b=>[x0+i*500+a,y0+j*500+b]));
    assert.deepEqual(q.H.subs.map(s=>s.c),verwacht);
    gezien.add(i+'_'+j);
  }
}
assert.deepEqual([...gezien].sort(),[...D.blok].sort());
console.log(JSON.stringify({wegen:result.wegen,blokken:result.blokken,rijlijnpunten:result.rijlijnpunten,
  rijlijnBuiten:result.rijlijnBuiten,bochtpunten:result.bochtpunten,bochtBuiten:result.bochtBuiten,
  pakketfouten:pakketten.fouten.length,uitgepakteBlokken:gezien.size}));
