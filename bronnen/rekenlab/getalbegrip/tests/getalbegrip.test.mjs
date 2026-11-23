// Automatische rekentests voor de ontwerpgeneratoren getalbegrip (rk.g.002–rk.g.006).
// Draaien vanuit de repositoryroot: node --test bronnen/rekenlab/getalbegrip/tests/
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';
import {generate,explain,skills,foutpatronen} from '../index.mjs';
import {getalnaam} from '../getalnamen.mjs';
import {check} from '../../../../site/wiskunde/rekenlab/check.mjs';
import {publicQuestion} from '../../../../site/wiskunde/rekenlab/generators.mjs';
import {skills as productie} from '../../../../site/wiskunde/rekenlab/skills.mjs';
import {orakel,leesNaam,getallenUit} from './orakel.mjs';

const ids=['rk.g.002','rk.g.003','rk.g.004','rk.g.005','rk.g.006'];
const seedVan=i=>i%2?Math.imul(i+1,2654435761)>>>0:i;
const antwoordTekst=q=>q.answer.kind==='sequence'?q.answer.values.join(';'):q.answer.value;
const N=Number(process.env.GETALBEGRIP_N||250);

test('Getalnamen volgen de Taalunie-spelling (vaste voorbeelden)',()=>{
 const vast={0:'nul',1:'één',11:'elf',18:'achttien',21:'eenentwintig',22:'tweeëntwintig',23:'drieëntwintig',28:'achtentwintig',40:'veertig',99:'negenennegentig',
  100:'honderd',101:'honderdeen',105:'honderdvijf',122:'honderdtweeëntwintig',300:'driehonderd',1000:'duizend',1005:'duizend vijf',1200:'duizend tweehonderd',
  4072:'vierduizend tweeënzeventig',12006:'twaalfduizend zes',100000:'honderdduizend',123456:'honderddrieëntwintigduizend vierhonderdzesenvijftig',
  250000:'tweehonderdvijftigduizend',1000000:'één miljoen',3040000:'drie miljoen veertigduizend',7000450:'zeven miljoen vierhonderdvijftig',
  12004020:'twaalf miljoen vierduizend twintig',999999999:'negenhonderdnegenennegentig miljoen negenhonderdnegenennegentigduizend negenhonderdnegenennegentig'};
 for(const [n,w] of Object.entries(vast))assert.equal(getalnaam(Number(n)),w,n);
});

test('Getalnamen: eigen ontleder leest elke naam terug (0–200 000 en steekproef tot 1 miljard), namen zijn uniek',()=>{
 const seen=new Set();
 for(let n=0;n<=200000;n++){const w=getalnaam(n);assert.equal(leesNaam(w),n,w);assert.ok(!seen.has(w));seen.add(w);}
 let x=12345;for(let i=0;i<50000;i++){x=(Math.imul(x,1103515245)+12345)>>>0;const n=x%1e9;assert.equal(leesNaam(getalnaam(n)),n);}
 assert.throws(()=>getalnaam(-1));assert.throws(()=>getalnaam(1.5));
});

test(`Alle vaardigheden, tiers en varianten: orakel, controle, determinisme, foutpatronen (${N} seeds per combinatie)`,()=>{
 for(const id of ids)for(let tier=1;tier<=5;tier++)for(const variant of skills[id].variants)for(let i=0;i<N;i++){
  const params={skillId:id,tier,variant,seed:seedVan(i)},q=generate(params),where=JSON.stringify({params,prompt:q.prompt});
  const expected=orakel(q);
  assert.equal(expected,antwoordTekst(q),where);
  assert.equal(check(q,expected).correct,true,where);
  assert.deepEqual(generate(params),q,'niet deterministisch '+where);
  assert.equal(check(q,'onzin').correct,false);
  const pub=publicQuestion(q);assert.equal('answer' in pub,false);assert.equal('patterns' in pub,false);
  assert.equal(JSON.stringify(pub).includes('"solution"'),false);
  for(const key of ['contentKey','coverageKey','operations','strategy','steps','conceptualComplexity','representation','variant','contextComplexity','prerequisiteSkills','numberRange'])assert.ok(q.features[key]!==undefined,key+' '+where);
  assert.equal(q.skillId,id);assert.equal(q.status,'ontwerp-niet-geactiveerd');
  assert.equal(q.hints.length,3);assert.equal(q.hint,q.hints[0]);
  // Foutpatronen: nooit goed, en de bestaande corrector herkent ze eenduidig.
  const codes=new Map();for(const p of q.patterns)codes.set(p.value,[...(codes.get(p.value)||[]),p.code]);
  for(const p of q.patterns){
   assert.ok(foutpatronen[p.code],'geen tekst voor '+p.code);
   const r=check(q,p.value);assert.equal(r.correct,false,'foutpatroon is goed: '+p.code+' '+where);
   if(q.answer.kind!=='sequence')assert.equal(r.candidate,p.code,'foutpatroon niet herkend: '+p.code+' '+where);
  }
  // Meerkeuze: unieke opties, antwoordsleutel bestaat.
  if(q.answer.kind==='choice'){const o=q.data.options;assert.ok(o.length>=3);assert.equal(new Set(o.map(x=>x.label)).size,o.length);assert.ok(o.some(x=>x.value===q.answer.value));}
  // Hints verklappen het antwoord niet.
  const hintText=q.hints.join(' ');
  if(q.answer.kind==='number'&&Number(q.answer.value)>=10)assert.equal(getallenUit(hintText).includes(Number(q.answer.value)),false,'hint verklapt '+where);
  if(q.answer.kind==='choice'&&(variant==='naar-naam'||variant==='context')){const label=q.data.options.find(x=>x.value===q.answer.value).label;assert.equal(new RegExp(`(^|[\\s"(])${label}([\\s.,:;")]|$)`).test(hintText),false,'hint verklapt '+where);}
  // Uitleg na afloop bevat het antwoord.
  const uitleg=explain(q),norm=s=>s.replace(/ /g,'');
  if(q.answer.kind==='number')assert.ok(getallenUit(uitleg).includes(Number(q.answer.value)),'uitleg mist antwoord '+where);
 }
});

test('Tierdescriptoren: getalgebied en valkuilen zitten echt in de opgaven',()=>{
 const max={1:100,2:1000,3:10000,4:1000000,5:1000000000};
 for(let i=0;i<400;i++){
  const s=seedVan(i);
  for(let tier=1;tier<=5;tier++){
   for(const variant of ['naar-cijfers','naar-naam']){const q=generate({skillId:'rk.g.002',tier,variant,seed:s}),n=q.data.n;assert.ok(n<max[tier]&&n>={1:11,2:100,3:1000,4:10000,5:1000000}[tier],`${tier} ${n}`);
    if(tier>=3)assert.match(String(n).slice(1),/0/,'tier '+tier+' zonder nul: '+n);if(n>1000)assert.notEqual(n%1000,1);}
   const pv=generate({skillId:'rk.g.003',tier,variant:'cijferwaarde',seed:s}).data.n;if(tier>=3)assert.match(String(pv).slice(1,-1),/0/);
   const nl=generate({skillId:'rk.g.005',tier,variant:'positie',seed:s}).data;assert.ok(Number.isInteger(nl.step)&&nl.step>0);
   const rd=generate({skillId:'rk.g.006',tier,variant:'afronden',seed:s});assert.ok(rd.data.n<max[tier]);
  }
  for(const tier of [3,4,5]){const q=generate({skillId:'rk.g.004',tier,variant:'ordenen',seed:s});if(q.features.coverageKey==='length-trap'){const xs=q.data.shown,lex=[...xs].map(String).sort().join(),num=[...xs].sort((a,b)=>a-b).map(String).join();assert.notEqual(lex,num);}}
  for(const tier of [4,5]){const q=generate({skillId:'rk.g.006',tier,variant:'afronden',seed:s}),P=10**q.data.place;if(q.features.coverageKey==='chain-trap'){assert.ok(q.patterns.some(p=>p.code==='chain-rounding'));assert.equal(Math.floor(q.data.n/(P/10))%10,4);}}
  {const q=generate({skillId:'rk.g.006',tier:2,variant:'afronden',seed:s}),P=10**q.data.place;if(q.features.coverageKey==='five')assert.equal(Math.floor(q.data.n/(P/10))%10,5);}
  {const q=generate({skillId:'rk.g.006',tier:3,variant:'afronden',seed:s}),P=10**q.data.place;if(q.features.coverageKey==='carry')assert.equal(Math.floor(q.data.n/P)%10,9);}
  {const q=generate({skillId:'rk.g.006',tier:1,variant:'afronden',seed:s});assert.notEqual(q.data.n%10,5);}
  {const q=generate({skillId:'rk.g.003',tier:5,variant:'samenstellen',seed:s});if(q.features.coverageKey==='regroup')assert.ok(q.data.parts.some(p=>p.count>=10));}
  {const q=generate({skillId:'rk.g.005',tier:4,variant:'ontbrekend',seed:s}),k=Object.keys(q.data.labels).map(Number).filter(x=>q.data.labels[x]!=='?');assert.ok(k[1]-k[0]>=2);}
 }
});

test('Dekking per tier voldoet aan het bestaande beheersingsbeleid (≥4 inhouden, ≥2 structuren) en seeds spreiden',()=>{
 for(const id of ids)for(let tier=1;tier<=5;tier++){
  const contents=new Set(),structures=new Set();
  for(let seed=0;seed<40;seed++){const q=generate({skillId:id,tier,seed});contents.add(q.features.contentKey);structures.add(q.features.coverageKey);}
  assert.ok(contents.size>=20,`${id} ${tier} inhoud ${contents.size}`);assert.ok(structures.size>=2,`${id} ${tier} structuren`);
  for(const variant of skills[id].variants){const c=new Set();for(let seed=0;seed<20;seed++)c.add(generate({skillId:id,tier,variant,seed}).features.contentKey);assert.ok(c.size>=10,`${id} ${tier} ${variant} spreiding ${c.size}`);}
 }
});

test('Notatie: punt als duizendtalscheiding wordt herkend als notatiefout, niet als goed',()=>{
 const q=generate({skillId:'rk.g.002',tier:4,variant:'naar-cijfers',seed:3}),n=q.data.n,s=String(n);
 const r=check(q,s.slice(0,-3)+'.'+s.slice(-3));assert.equal(r.correct,false);assert.equal(r.candidate,'notation-thousands-point');
 // Correct gegroepeerde spaties worden nu geaccepteerd; de punt blijft een decimaalteken.
 assert.equal(check(q,s.slice(0,-3)+' '+s.slice(-3)).correct,true);
});

test('Ongeldige invoer wordt geweigerd',()=>{
 assert.throws(()=>generate({skillId:'a.mul',tier:1,seed:1}));
 assert.throws(()=>generate({skillId:'rk.g.002',tier:6,seed:1}));
 assert.throws(()=>generate({skillId:'rk.g.002',tier:1,seed:1.5}));
 assert.throws(()=>generate({skillId:'rk.g.002',tier:1,seed:1,variant:'bestaat-niet'}));
});

test('Ontwerpindex niet geladen: alleen de vrijgegeven runtime-IDs bestaan',()=>{
 assert.equal(Object.keys(productie).length,102);
 assert.deepEqual(Object.keys(productie).filter(k=>productie[k].module==='G'&&!['rk.g.012','rk.g.014','rk.g.022','rk.g.023','rk.g.026','rk.g.033','rk.g.034','rk.g.035','rk.g.010','rk.g.013','rk.g.044','rk.g.045','rk.g.046','rk.g.024','rk.g.054','rk.g.025'].includes(k)).sort(),['rk.g.002','rk.g.003','rk.g.004','rk.g.005','rk.g.006','rk.g.007','rk.g.008','rk.g.009']);
 const dir=new URL('../../../../site/wiskunde/rekenlab/',import.meta.url);
 for(const f of readdirSync(dir))if(/\.(mjs|html|js)$/.test(f))assert.equal(readFileSync(new URL(f,dir),'utf8').includes('getalbegrip'),false,f);
});
