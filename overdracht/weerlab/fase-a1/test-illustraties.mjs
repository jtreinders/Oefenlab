import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {terreinhoogte} from '../../../bronnen/weerlab/kern/landschap.mjs';
import {SCENARIOS,scenario} from './modeladapter.mjs';
import {LAGEN,assetVoorLaag,controleerAsset,WEERASSETS} from './assets.mjs';
const require=createRequire(import.meta.url),sharp=require(process.env.SHARP_MODULE||'sharp');
const get=src=>sharp(new URL(src,import.meta.url).pathname);
const exports=new Set();
for(const s of SCENARIOS){const m=scenario(s.id);for(const l of LAGEN.filter(l=>!['weer','processen'].includes(l.id))){const a=assetVoorLaag(l.id,m);assert.equal(controleerAsset(a,l,m),'beschikbaar');exports.add(a.src);if(['relief','water','vegetatie'].includes(l.id))assert.equal(a.berghoogte,m.invoer.berghoogte)}}
for(const src of exports){const meta=await get(src).metadata();assert.equal(meta.width,1600,src);assert.equal(meta.height,900,src);if(!src.endsWith('lucht.webp'))assert.equal(meta.hasAlpha,true,src);console.log('Decode/registratie:',src)}
for(const [name,a] of Object.entries(WEERASSETS)){const meta=await get(a.src).metadata();assert.equal(meta.hasAlpha,true);if(name!=='wolk'){assert.equal(meta.width,64);assert.equal(meta.height,96)}console.log('Weerasset:',name)}
for(const h of[500,3000]){const {data}=await get('assets/relief-'+h+'.webp').ensureAlpha().raw().toBuffer({resolveWithObject:true});let max=0,samples=0;for(let x=385;x<1280;x++){const expected=650-terreinhoogte(x/32,h)*.16;if(650-expected<2)continue;let first=-1;for(let y=0;y<650;y++)if(data[(y*1600+x)*4+3]>=128){first=y;break}assert.ok(first>=0,'ontbrekende contour bij '+x);max=Math.max(max,Math.abs(first-expected));samples++}assert.ok(max<=2,`contour ${h}: ${max}px`);console.log(`Contour ${h}: ${samples} kolommen, maximale afwijking ${max.toFixed(3)} px`)}
console.log('Illustratie-exports, juiste scenario-varianten en beide werkelijke alfasilhouetten geslaagd.');
