/* Compatibiliteitsbewaking: controleert contract van bestaand hart vóór V3-vervanging.
 * Voer uit: node bronnen/bloedsomlooplab/test-hart-v3-compat.cjs
 */
'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'../..');
const fig=fs.readFileSync(path.join(root,'site/biologie/bloedsomloop/bloedsomloop-tekeningen.js'),'utf8');
const page=fs.readFileSync(path.join(root,'site/biologie/bloedsomloop/bloedsomlooplab.html'),'utf8');
const ids=['rechterboezem','rechterkamer','linkerboezem','linkerkamer','bovenste-holle-ader','onderste-holle-ader','longslagader','aorta','longader','hartklep','halvemaanklep','wand'];
for(const id of ids)assert.match(fig,new RegExp("'"+id+"'\\s*:"),'Ontbrekend onderdeel: '+id);
for(const token of ['F.hart = function','root._hart = api','api.zetFase = function','api.periode = function','api.route = function','function standen(','opt.opFase','opt.namen','opt.klik','opt.hl','opt.bpm','opt.traag','opt.cyclus','opt.route','opt.speel','prefers-reduced-motion'])assert.ok(fig.includes(token),'Ontbrekende contractfunctie: '+token);
for(const id of ['h-speel','h-stap','h-namen','h-bpm','h-fase','k-namen','k-info'])assert.ok(page.includes('id="'+id+'"'),'Ontbrekende bediening: '+id);
assert.match(page,/min="40" max="190"/);
console.log('Hart V3 compatibiliteitscontract: '+ids.length+' onderdelen en bestaande interface aanwezig.');
