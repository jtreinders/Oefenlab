import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {catalog} from '../../../site/wiskunde/rekenhuis/config.mjs';
import {newGame,exportGame,importGame} from '../../../site/wiskunde/rekenhuis/storage.mjs';
import {trialAssets,trialIds,qualityApplies,inTrialGarden} from '../../../site/wiskunde/rekenhuis/visual-quality.mjs';
test('72 proefassets behouden bronmaat, vloeranker en oorspronkelijke geometrie; alle verwijzingen zijn lokaal',()=>{
 let count=0;
 for(const id of trialIds){const item=catalog.find(p=>p.id===id);for(let r=0;r<4;r++){
  const original=readFileSync(new URL('../../../site/wiskunde/rekenhuis/'+item.visual.views[r],import.meta.url),'utf8'),next=readFileSync(new URL('../../../site/wiskunde/rekenhuis/'+trialAssets[id][r],import.meta.url),'utf8');
  for(const attr of ['viewBox','width','height'])assert.equal(next.match(new RegExp(attr+'="([^"]+)"'))[1],original.match(new RegExp(attr+'="([^"]+)"'))[1]);
  for(const match of original.matchAll(/(?:points| d)="([^"]+)"/g))assert.ok(next.includes(match[0]),id+' geometrie veranderd');
  assert.doesNotMatch(next,/<script|(?:href|src)="https?:|@import/);assert.match(next,/data-visual-quality="trial"/);
  const ids=new Set([...next.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]));for(const ref of next.matchAll(/url\(#([^)]+)\)/g))assert.ok(ids.has(ref[1]),id+' ontbrekende SVG-definitie '+ref[1]);count++;
 }}assert.equal(count,72);
});
test('proef beperkt zich tot Cozy-startkamer en eerste tuin; de spelstaat verandert niet',()=>{
 const s=newGame(),before=exportGame(s);s.design.mode='own';assert.equal(qualityApplies(s,false,'room-1'),true);
 s.world.rooms[0].style='hardcore-gaming';assert.equal(qualityApplies(s,false,'room-1'),false);s.world.rooms[0].style='cozy-nature';assert.equal(qualityApplies(s,false,'another'),false);
 assert.equal(qualityApplies(s,true,'room-1'),true);s.design.estate.zoneId='other';assert.equal(qualityApplies(s,true,'room-1'),false);s.design.estate.zoneId='garden-1';
 const item={catalogId:'garden-bench',placement:{roomId:'outdoors',x:-4,y:-4,rotation:0}};assert.equal(inTrialGarden(s,item),true);assert.equal(inTrialGarden(s,{...item,placement:{...item.placement,x:19}}),false);assert.equal(inTrialGarden(s,{...item,placement:{...item.placement,roomId:'room-1'}}),false);
 s.design.mode='cozy-nature';assert.equal(exportGame(s),before);assert.ok(!trialIds.some(id=>id.startsWith('gaming-')||id.startsWith('sport-')));
});
export function contrast(a,b){const l=hex=>{const c=hex.slice(1).match(/../g).map(n=>parseInt(n,16)/255).map(n=>n<=.04045?n/12.92:((n+.055)/1.055)**2.4);return .2126*c[0]+.7152*c[1]+.0722*c[2];};const x=l(a),y=l(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05);}
test('voorgestelde tekst-/knopcombinaties halen minimaal 4,5:1 contrast',()=>{
 for(const [fg,bg]of [['#163345','#ffffff'],['#163345','#eff8df'],['#ffffff','#1d4fd8'],['#23422d','#fffef1'],['#163345','#58ad32']])assert.ok(contrast(fg,bg)>=4.5,fg+' op '+bg);
 assert.ok(contrast('#669d3c','#ffffff')>=3,'afzonderlijke proefrand is herkenbaar');
});
test('het originele, door de opdrachtgever aangeleverde referentiebestand is ongewijzigd vastgelegd',()=>{
 const bytes=readFileSync(new URL('../visueel/rekenhuis-goedgekeurd-concept.jpg',import.meta.url));assert.equal(createHash('sha256').update(bytes).digest('hex'),'7ac5fc23c71ab5e2b99a43e36668cb60392621883cf242d46a0cd1af19e1437a');
});
test('los beoordelingsbestand bevat één valide kamer en tuin, zonder nieuwe gebieden of proefopslagvelden',()=>{
 const s=importGame(readFileSync(new URL('../visueel/voorbeeld-tuin.json',import.meta.url),'utf8'));
 assert.equal(s.world.rooms.length,1);assert.equal(s.estate.parcels.length,1);assert.equal(s.estate.projects.length,0);assert.equal(s.inventory.filter(i=>i.placement?.roomId==='room-1').length,10);assert.ok(s.inventory.filter(i=>i.placement?.roomId==='outdoors').length>15);assert.equal(s.schemaVersion,newGame().schemaVersion);assert.ok(!JSON.stringify(s).includes('visual-quality/'));
});
