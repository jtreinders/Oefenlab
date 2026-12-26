import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {runInNewContext} from 'node:vm';
import {COMPONENTEN} from '../../site/techniek/warmtepomplab/componenten.js';
const map=new URL('../../site/techniek/warmtepomplab/',import.meta.url);
const html=readFileSync(new URL('index.html',map),'utf8');
test('vier praktijkfoto-kaarten wisselen mee met echte componentkeuze, met complete bron en ongewijzigd beeld',()=>{
 const foto={dataset:{},innerHTML:''};
 const panel={querySelectorAll:()=>[]};
 const context={COMPONENTEN,$:s=>s==='#wp-component-foto'?foto:s==='#wp-component-panel'?panel:null,
   tekenComponent:()=>{},syncComponentAnimatie:()=>{}};
 const start=html.indexOf('const COMPONENT_FOTOS=');
 const stop=html.indexOf('// Op de telefoon:',start);
 const chooseStart=html.indexOf('function kiesComponent(');
 const chooseStop=html.indexOf('function bindComponent(',chooseStart);
 runInNewContext(html.slice(start,stop)+html.slice(chooseStart,chooseStop)+'\nthis.kaart=componentPanel;this.kies=kiesComponent;',context);
 const hashes={
 'koelunit-condensor-filterdroger.jpg':'d3dd388cb7ea278eceb1e729aba4cacba7342bbf3094ee80db23d6323e37997c',
 'expansieventiel-neurotronix.jpg':'284250b671bb984905e8740c8a0e53a658f23208a4d788ea9698b2e077768e58',
 'verdamper-echoray.jpg':'3a96157caa1ccf437892a88cb4fc62efd3ae328976ba49f2f9c5720529717d79'};
 for(const {id} of COMPONENTEN){
  const card=context.kaart(id);assert.match(card,/Bekijk dit onderdeel in het echt/);
  context.kies(id);assert.equal(foto.dataset.onderdeel,id);assert.ok(card.includes(foto.innerHTML));
  const filename=foto.innerHTML.match(/<img src="beelden\/([^"]+)"/)[1];
  assert.equal(createHash('sha256').update(readFileSync(new URL('beelden/'+filename,map))).digest('hex'),hashes[filename]);
  assert.match(foto.innerHTML,/alt="[^"]+"/);assert.match(foto.innerHTML,/commons\.wikimedia\.org\/wiki\/File:/);
  assert.match(foto.innerHTML,/creativecommons\.org\/licenses\/by-sa\/[34]\.0/);
  assert.match(foto.innerHTML,/foto onbewerkt, stip toegevoegd/);
  assert.match(foto.innerHTML,/Vergroot de originele foto/);
  assert.match(foto.innerHTML,/^<figure>/);
 }
 const prev=foto.innerHTML;context.kies('onbekend');assert.equal(foto.innerHTML,prev);
});
