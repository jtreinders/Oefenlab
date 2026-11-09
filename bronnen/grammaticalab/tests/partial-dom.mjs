// Gedeeltelijke goedkeuring door de echte controller; synthetische data, geen browser.
import assert from 'node:assert/strict';import fs from 'node:fs';
const{parseHTML}=await import(process.env.GRAMMATICALAB_DOM_MODULE||'linkedom');
import production from '../../../site/nederlands/grammaticalab/production.mjs';
import{produce,exportProduction}from'../bank/model.mjs';
import{migrateAnnotations,reviewAnnotation}from'../bank/annotation-review.mjs';
import{topicHash,sentenceHash}from'../../../site/nederlands/grammaticalab/annotations.mjs';
const bank=produce({count:90}).bank;migrateAnnotations(bank);
for(const r of bank.records)reviewAnnotation(r,{kind:'teacher',actor:'SYNTHETIC-TEST',sourceVersion:'test-only',at:'2026-11-09T10:00:00.000Z',rationale:'Uitsluitend synthetische DOM-test',sentence:{hash:sentenceHash(r.sentence),verdict:'approved'},topics:[{topic:'lv',hash:topicHash(r,'lv'),verdict:'approved',analysis:r.sentence.answers.lv,differences:[],uncertainties:[]}]});
production.sentences=exportProduction(bank).sentences;
const root=new URL('../../../site/nederlands/grammaticalab/',import.meta.url),{window}=parseHTML(fs.readFileSync(new URL('index.html',root),'utf8'));
let memory=JSON.stringify({version:1,tab:'oefen',quality:'teacher',qualityExplicit:true,vrij:{settings:{topic:'lv',level:'3F',count:10},round:null},oefen:{settings:{topic:'lv',level:'3F',count:10},round:null},uitleg:{topic:'lv',revealed:false,step:0},progress:{}});
globalThis.window=window;globalThis.document=window.document;globalThis.location={search:''};
Object.defineProperty(window,'localStorage',{value:{getItem:k=>k==='grammaticalab-sessie-v1'?memory:null,setItem:(k,v)=>{if(k==='grammaticalab-sessie-v1')memory=v;}}});
await import(new URL('app.mjs?partial-only',root));
const panel=()=>document.querySelector('#panel-oefen'),state=()=>JSON.parse(memory);
panel().querySelector('[data-action="start"]').click();assert.deepEqual(state().oefen.round.route,['lv']);
const r=state().oefen.round,s=r.sentences[0];
for(const id of s.answers.lv.woorden)panel().querySelector(`[data-token="${id}"]`).click();
panel().querySelector('[data-action="check"]').click();assert.equal(state().oefen.round.question.feedback.type,'good');
panel().querySelector('[data-action="next"]').click();assert.deepEqual(state().oefen.round.route,['lv']);assert.equal(state().oefen.round.results.length,1);
console.log('Gedeeltelijke docentgoedkeuring: alleen gecontroleerd LV-antwoord, geen onbeoordeelde PV/onderwerp/WG-tussenstappen; score en volgende vraag werken.');

function quality(value){const select=panel().querySelector('[data-quality]');for(const o of select.querySelectorAll('option')){o.removeAttribute('selected');if(o.value===value)o.setAttribute('selected','');}select.dispatchEvent(new window.Event('change',{bubbles:true}));}
quality('experimental');panel().querySelector('[data-action="start"]').click();assert(state().oefen.round.route.includes('pv'));
panel().querySelector('[data-action="hint"]').click();
quality('teacher');assert(state().oefen.round.question.hinted);assert.deepEqual(state().oefen.round.route,['lv']);assert.equal(state().oefen.round.results.length,0);
console.log('Wisselen van experimenteel naar gedeeltelijke docentcontrole verwijdert onbeoordeelde tussenstappen vóór de volgende weergave.');
