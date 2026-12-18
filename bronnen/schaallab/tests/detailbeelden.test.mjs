import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { beelden } from '../../../site/natuurkunde/schaallab/beelden.js';
import { beeldregister, detailbeeldenVoor, detailAtlas } from '../../../site/natuurkunde/schaallab/detailbeelden.js';

const root = new URL('../../../site/natuurkunde/schaallab/', import.meta.url);
const catalogus = JSON.parse(readFileSync(new URL('catalogus.json',root)));
const perId = new Map(catalogus.map(o=>[o.id,o]));
const hash = (pad) => createHash('sha256').update(readFileSync(new URL(pad,root))).digest('hex');

test('beeldbank: oorspronkelijke schaalmaten en lokale beeldbestanden blijven correct', () => {
  assert.equal(beeldregister.length,150);
  assert.equal(new Set(beeldregister.map(b=>b.id)).size,149);
  assert.equal(new Set(beeldregister.map(b=>b.bestand)).size,150);
  assert.equal(new Set([...Object.keys(beelden), ...beeldregister.map(b=>b.id)]).size,150);
  assert.equal(Object.keys(beelden).length,16);
  for(const beeld of beeldregister) {
    const o = perId.get(beeld.id);
    assert.ok(o,beeld.id);
    assert.equal(o.meter,beeld.meter,beeld.id);
    assert.equal(o.maat,beeld.maat,beeld.id);
    assert.match(beeld.bestand,/^assets\/(detail|alternatieven|schaarse-waarnemingen)\/[a-z0-9-]+\.webp$/);
    assert.ok(beeld.breedte>0 && beeld.hoogte>0);
    assert.equal(hash(beeld.bestand),beeld.sha256,beeld.bestand);
    assert.ok(beeld.maker && beeld.titel_bron && beeld.alt && beeld.bewerking && beeld.aandachtspunt);
    assert.match(beeld.licentie,/^(Public domain|CC0|CC BY(?:-SA)? [234]\.[05](?: de)?)$/);
    for(const url of [beeld.bron,beeld.origineel,beeld.licentie_url]) assert.match(url,/^https:\/\//);
    assert.ok(detailbeeldenVoor(beeld.id).includes(beeld));
    assert.notEqual(beelden[beeld.id]?.src,beeld.bestand);
  }
  assert.equal(detailbeeldenVoor('eris').length,2);
  assert.equal(detailbeeldenVoor('plancklengte').length,0);
  assert.equal(hash(detailAtlas.bestand),detailAtlas.sha256);
});

test('de detailbank is niet de schaalbeeldentabel',async()=>{
  // Sinds #1717 staat deze logica in aanvullende-beelden.js; daarom test dit het gedrag en niet de broncode.
  const { schaalIllustratieVoor } = await import('../../../site/natuurkunde/schaallab/aanvullende-beelden.js');
  let illustraties=0;
  for (const [id,asset] of Object.entries(beelden)) {
    const schaal=schaalIllustratieVoor({id},asset);
    if (asset.foto) assert.equal(schaal,null,id);   // een foto wordt geen illustratie
    else { illustraties++; assert.equal(schaal.bestand,asset.src,id); }
    for (const d of detailbeeldenVoor(id)) assert.notEqual(d.bestand,asset.src,id);   // detailbank staat los van de schaalbeelden
  }
  assert.ok(illustraties>0);
  assert.equal(schaalIllustratieVoor({id:'x'},null),null);
  const script=readFileSync(new URL('schaallab.js',root),'utf8');
  assert.match(script,/const extra = detailbeeldenVoor\(o\.id\)/);
  assert.match(script,/niet op schaal/);
});
