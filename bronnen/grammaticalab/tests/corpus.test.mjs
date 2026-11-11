import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { convert } from '../corpus/koppel.mjs';
import corpus from '../../../site/nederlands/grammaticalab/corpus-production.mjs';
import base from '../../../site/nederlands/grammaticalab/production.mjs';
import { assertProduction, selectSentences } from '../../../site/nederlands/grammaticalab/bank-runtime.mjs';
import { admitted, payloadHash } from '../../../site/nederlands/grammaticalab/quality.mjs';
import { topics } from '../../../site/nederlands/grammaticalab/catalog.mjs';
const fixture = {
 id:'zc-test', zin:'Noor geeft hem een boek.', niveau_indicatie:'1F',
 tokens:[['Noor','zn'],['geeft','ww'],['hem','vn'],['een','lw'],['boek','zn'],['.','lt']].map(([tekst,woordsoort],i)=>({i:i+1,tekst,woordsoort})),
 analyse_hoofdzin:{onderwerp:[1],persoonsvorm:[2],werkwoordelijk_gezegde:[2],lijdend_voorwerp:[4,5],meewerkend_voorwerp:[3]},
 geschikt_voor:['pv','mv'], bron:'Tatoeba', herkomst:'Tatoeba · maker',licentie:'CC BY 2.0 FR',tatoeba:{id:123,bijdrager:'maker'},
};
test('corpus koppelt ééngebaseerde tokens en uitsluitend geschikte antwoorden',()=>{
 const s=convert(fixture);
 assert.deepEqual(s.answers.mv,{woorden:[s.id+':2']});
 assert.deepEqual(s.answers.pv,{woorden:[s.id+':1']});
 assert.equal(s.answers.lv,undefined);
 assert.equal(s.tokens[5].pos,'punct');
 assert.equal(s.source.contributor,'maker');
 assert.equal(admitted(s,'teacher','mv'),true);
 assert.equal(admitted(s,'experimental','lv'),false);
 s.tokens[2].text='haar';
 assert.equal(admitted(s,'teacher','mv'),false);
});
test('een onbepaald antwoord wordt niet als afwezig geëxporteerd',()=>{
 assert.throws(()=>convert({...fixture,analyse_hoofdzin:{...fixture.analyse_hoofdzin,meewerkend_voorwerp:null}}),/Onbepaald/);
});
test('corpusgoedkeuring omzeilt geen bestaande blokkaderegels',()=>{
 const s=convert({...fixture,zin:'Jij bent een idioot.'});
 assert.equal(s.admission.safety.rulesPassed,false);
 assert.equal(admitted(s,'teacher','pv'),false);
});
test('samengevoegde leerlingbank en corpusselecties werken op alle onderwerp/niveaucellen',()=>{
 const texts = new Set(corpus.map(s=>s.text));
 const bank=assertProduction({...base,sentences:[...base.sentences.filter(s=>!texts.has(s.text)),...corpus]});
 const corpusBank={...bank,sentences:corpus};
 for(const level of ['1F','2F','3F']) for(const {id:topic} of topics) {
   const available=corpus.filter(s=>s.level===level && admitted(s,'teacher',topic));
   assert.ok(available.length>=10, `${topic}/${level}: ${available.length}`);
   const round=selectSentences(corpusBank,{topic,level,quality:'teacher',count:10});
   assert.equal(new Set(round.map(s=>s.id)).size,10);
 }
 for(const s of corpus) {
   assert.equal(s.admission.payloadHash,payloadHash(s));
   assert.ok(s.source.license.startsWith('CC '));
   assert.ok(!s.source.name.includes('Aangeleverd lesmateriaal'));
 }
});
test('bronvermelding en herkomst horen bij de leerlingexport',()=>{
 const html=readFileSync(new URL('../../../site/nederlands/grammaticalab/index.html',import.meta.url),'utf8');
 assert.match(html,/Voor de docent/);
 assert.match(html,/G\. Bouma, G\. van Noord/);
 assert.match(html,/creativecommons.org\/licenses\/by-sa\/4.0/);
 assert.ok(corpus.some(s=>s.source.url?.startsWith('https://tatoeba.org/') && s.source.contributor));
});
