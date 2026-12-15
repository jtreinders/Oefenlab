import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { alsDiameter } from '../../../site/natuurkunde/schaallab/metingen.js';
import { beelden } from '../../../site/natuurkunde/schaallab/beelden.js';
import { detailbeeldenVoor } from '../../../site/natuurkunde/schaallab/detailbeelden.js';
import { aanvullendModelVoor } from '../../../site/natuurkunde/schaallab/aanvullende-beelden.js';
import { alleDetailbeeldenVoor, heeftDetailtype } from '../../../site/natuurkunde/schaallab/objectbeelden.js';
import { nieuweWaarnemingen } from '../../../site/natuurkunde/schaallab/waarnemingen.js';

const root=new URL('../../../site/natuurkunde/schaallab/',import.meta.url);
const catalogus=JSON.parse(readFileSync(new URL('catalogus.json',root))).map(alsDiameter);
const byId=new Map(catalogus.map(o=>[o.id,o]));
const svgUri=prefix=>decodeURIComponent(prefix.slice(prefix.indexOf(',')+1));
const periodiek='H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe Cs Ba La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn Fr Ra Ac Th Pa U Np Pu Am Cm'.toLowerCase().split(' ');

test('elk catalogusitem heeft een betekenisvol detailbeeld, 186 aanvullingen naast de bestaande 150',()=>{
 let aanvullingen=0;
 for(const o of catalogus) {
   const result=alleDetailbeeldenVoor(o);
   assert.ok(result.length,o.id);
   assert.ok(result[0].alt&&result[0].bron&&result[0].breedte>0&&result[0].hoogte>0,o.id);
   assert.ok(heeftDetailtype(o,''),o.id);
   if(!detailbeeldenVoor(o.id).length&&!Object.hasOwn(beelden,o.id)) {
     aanvullingen++;
     assert.ok(aanvullendModelVoor(o),o.id);
   }
   for(const b of result.filter(a=>a.ingebouwd)) {
     assert.match(b.bestand,/^data:image\/svg\+xml;charset=utf-8,/);
     assert.doesNotMatch(svgUri(b.bestand),/(?:NaN|undefined|<script|https?:[^"]+?href)/);
   }
 }
 assert.equal(aanvullingen,186);
 assert.equal(alleDetailbeeldenVoor(byId.get('voetbal'))[0].bestand,'assets/voetbal.webp');
});

test('69 covalente stralen en 90 atoomkernen gebruiken de oorspronkelijke straal en juiste elementgegevens',()=>{
 let atomen=0,kernen=0;
 for(const o of catalogus) {
   const kern=o.id.match(/^kern-([a-z]+)-(\d+)$/);
   const atoom=o.id.match(/^atoom-([a-z]+)$/);
   if(!kern&&!atoom&&o.id!=='proton') continue;
   const b=aanvullendModelVoor(o), svg=svgUri(b.bestand);
   const z=periodiek.indexOf((kern||atoom)?.[1]??'h')+1;
   assert.ok(z>0,o.id);
   assert.equal(b.z,z,o.id);
   assert.ok(o.bronStraal>0 && o.meter===2*o.bronStraal,o.id);
   if(kern||o.id==='proton') {
     kernen++;
     const n=Number(kern?.[2]??1)-z;
     assert.equal(b.n,n,o.id);
     assert.equal((svg.match(/data-nucleon="proton"/g)||[]).length,z,o.id);
     assert.equal((svg.match(/data-nucleon="neutron"/g)||[]).length,n,o.id);
     assert.match(svg,/RMS-ladingsstraal/);
   } else { atomen++; assert.match(svg,/Covalente straal/); }
 }
 assert.equal(atomen,69);
 assert.equal(kernen,90);
});

test('bronbeelden: onderscheid foto/model/impressie, lokaal bestand, attributie, integriteit en fallback',()=>{
 assert.ok(Object.keys(nieuweWaarnemingen).length>=6);
 for(const [id,b] of Object.entries(nieuweWaarnemingen)){
   const o=byId.get(id);
   assert.ok(o,id);
   assert.match(b.bestand,/^assets\/aanvullende-waarnemingen\/[a-z\d-]+\.webp$/,id);
   assert.equal(createHash('sha256').update(readFileSync(new URL(b.bestand,root))).digest('hex'),b.sha256);
   for(const veld of ['bron','origineel','licentie_url']) assert.match(b[veld],/^https:\/\//);
   assert.ok(b.maker&&b.licentie&&b.titel_bron&&b.aandachtspunt,id);
   assert.equal(alleDetailbeeldenVoor(o)[0].bestand,b.bestand);
   assert.ok(alleDetailbeeldenVoor(o)[0].fallback?.ingebouwd,id);
 }
 assert.equal(heeftDetailtype(byId.get('atoom-c'),'waarneming'),false);
 assert.equal(heeftDetailtype(byId.get('maan-514'),'waarneming'),true);
 assert.equal(alleDetailbeeldenVoor(byId.get('maan-514'),[], 'model')[0].modeltype,'hemelmaat');
 assert.equal(heeftDetailtype(byId.get('sb-10199'),'waarneming'),false);
});
