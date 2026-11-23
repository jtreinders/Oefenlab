// Automatische rekentests voor de ontwerpgeneratoren optellen en aftrekken (rk.g.007–rk.g.009).
// Draaien vanuit de repositoryroot: node --test bronnen/rekenlab/optellen-aftrekken/tests/optellen-aftrekken.test.mjs
// Meer seeds: OPTAF_N=2000 node --test …
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';
import {generate,explain,skills,foutpatronen} from '../index.mjs';
import {check} from '../../../../site/wiskunde/rekenlab/check.mjs';
import {generate as productieGenerate,publicQuestion} from '../../../../site/wiskunde/rekenlab/generators.mjs';
import {skills as productie} from '../../../../site/wiskunde/rekenlab/skills.mjs';
import * as getalbegrip from '../../getalbegrip/index.mjs';
import {orakel,foutWaarden,getallen,stappenUit} from './orakel.mjs';
import {oracle as productieOrakel} from '../../tests/oracle-v2.mjs';

const ids=['rk.g.007','rk.g.008','rk.g.009'];
const N=Number(process.env.OPTAF_N||300);
const seedVan=i=>i%2?Math.imul(i+1,2654435761)>>>0:i;
const tel={opgaven:0,orakel:0,controles:0,foutpatronen:0,foutAntwoorden:0,lekcontroles:0};
// Alle getalwaarden in een object (tekstlabels zoals 'Stap 2' tellen niet, getallen in tekst van stappen wel).
const getalIn=x=>{const out=[];(function walk(v,key){if(typeof v==='number')out.push(BigInt(v));else if(typeof v==='string'&&key==='text'){for(const n of getallen(v))out.push(n);}else if(v&&typeof v==='object')Object.entries(v).forEach(([k,w])=>walk(w,k));})(x);return out;};

test(`Alle vaardigheden × 5 tiers × alle varianten × ${N} seeds: orakel, controle, foutpatronen, uitleg, geen lekken`,t=>{
 for(const id of ids)for(let tier=1;tier<=5;tier++)for(const variant of skills[id].variants)for(let i=0;i<N;i++){
  const params={skillId:id,tier,variant,seed:seedVan(i)},q=generate(params),where=JSON.stringify({params,prompt:q.prompt});
  tel.opgaven++;
  // 1. Onafhankelijk orakel = antwoordmodel, en de bestaande corrector keurt het goed.
  const expected=orakel(q);tel.orakel++;
  assert.equal(expected,q.answer.value,where);
  assert.equal(check(q,expected).correct,true,where);tel.controles++;
  // 2. Foute antwoorden worden fout gerekend.
  assert.equal(check(q,'onzin').correct,false);
  if(q.answer.kind==='number'){assert.equal(check(q,String(BigInt(expected)+1n)).correct,false);tel.foutAntwoorden+=2;}
  else{for(const o of q.data.options)if(o.value!==expected){assert.equal(check(q,o.value).correct,false);tel.foutAntwoorden++;}}
  // 3. Niet-negatief en geheel.
  if(q.answer.kind==='number')assert.match(q.answer.value,/^\d+$/,where);
  for(const s of q.data.steps||[])assert.ok(s.z>=0&&s.x>=0&&s.y>=0,where);
  // 4. Reproduceerbaar.
  assert.deepEqual(generate(params),q,'niet deterministisch '+where);
  // 5. Foutpatronen: wiskundig afgeleid uit de opgave, nooit goed, eenduidig herkend, met feedbacktekst.
  for(const p of q.patterns){
   assert.ok(foutpatronen[p.code],'geen feedbacktekst voor '+p.code);
   assert.ok(foutWaarden(q,p.code).has(p.value),`foutpatroon ${p.code}=${p.value} volgt niet uit de opgave ${where}`);
   const r=check(q,p.value);assert.equal(r.correct,false,'foutpatroon is goed '+where);assert.equal(r.candidate,p.code,'niet herkend: '+p.code+' '+where);
   tel.foutpatronen++;
  }
  // 6. Hints en uitleg.
  assert.equal(q.hints.length,3);assert.equal(q.hint,q.hints[0]);
  const hintNums=q.hints.flatMap(h=>getallen(h)),promptNums=getallen(q.prompt);
  if(q.answer.kind==='number'&&!promptNums.includes(BigInt(expected)))assert.equal(hintNums.includes(BigInt(expected)),false,'hint verklapt '+where);
  const uitleg=explain(q);assert.ok(uitleg.length>10);
  if(q.answer.kind==='number')assert.ok(getallen(uitleg).includes(BigInt(expected)),'uitleg mist antwoord '+where);
  else{const i='ABCD'.indexOf(expected),n=q.data.steps.length;assert.ok(i===n?uitleg.startsWith('Alle stappen kloppen'):uitleg.startsWith(`Stap ${i+1} is fout`),'uitleg past niet '+where);}
  // 7. Geen verborgen antwoorden in wat naar het scherm gaat.
  const pub=publicQuestion(q);assert.equal('answer' in pub,false);assert.equal('patterns' in pub,false);
  if(q.answer.kind==='number'&&!promptNums.includes(BigInt(expected))){
   const zichtbaar=[...getalIn(pub.data),...getalIn(pub.features.numberRange)];
   assert.equal(zichtbaar.includes(BigInt(expected)),false,'antwoord zit in leerlinggegevens '+where);
  }
  if(q.answer.kind==='choice')assert.equal(/error|fout/.test(JSON.stringify(pub.features)),false,'kenmerken verraden de fout '+where);
  assert.match(pub.features.contentKey,new RegExp(`^${id.replace(/\./g,'\\.')}:fam-[0-9a-f]{8}$`),'contentKey niet gehasht');
  tel.lekcontroles++;
  // 8. Kenmerken compleet; automatisering nooit als bewezen.
  for(const k of ['contentKey','coverageKey','operations','strategy','steps','conceptualComplexity','representation','variant','contextComplexity','prerequisiteSkills','numberRange','difficulty'])assert.ok(q.features[k]!==undefined,k+' '+where);
  assert.equal(q.features.automatization,'not-measured');
  assert.equal(q.status,'ontwerp-niet-geactiveerd');
 }
 t.diagnostic(`aantallen: ${JSON.stringify(tel)}`);
});

test('Tiers: getalstructuur, overschrijdingen, nullen en niet-negatieve uitkomsten',t=>{
 let n=0;
 for(let i=0;i<1500;i++){const s=seedVan(i);
  // rk.g.007: getallen tot 10 (tier 1–2) en tot 20; overschrijding pas vanaf tier 4.
  for(let tier=1;tier<=5;tier++)for(const v of skills['rk.g.007'].variants){const q=generate({skillId:'rk.g.007',tier,variant:v,seed:s});n++;
   const alle=[...getallen(q.prompt).map(Number),Number(q.answer.value)];assert.ok(Math.max(...alle)<=(tier<=2?10:20),q.prompt);
   if(tier<=3)assert.equal(q.features.difficulty.arithmetic.bridge,false,q.prompt);
   if(tier===4&&['feit','splitsen','ontbrekend-plus','ontbrekend-min','inverse'].includes(v))assert.equal(q.features.difficulty.arithmetic.bridge,true,q.prompt);
   if(tier===1&&v==='feit')assert.ok(q.prompt.includes('+'),q.prompt);
   if(tier===1&&v==='ontbrekend-plus')assert.equal(q.prompt.startsWith('…'),false,q.prompt);
   if(tier===5&&v==='ontbrekend-min')assert.ok(q.prompt.startsWith('…'),q.prompt);}
  // rk.g.008: overschrijdingen per tier.
  for(let tier=1;tier<=5;tier++){const q=generate({skillId:'rk.g.008',tier,variant:'kaal',seed:s}),terms=getallen(q.prompt).map(Number),c=q.features.regrouping;n++;
   if(tier===1)assert.equal(c.length,0);if(tier===2){assert.deepEqual(c,[0]);assert.ok(terms[0]+terms[1]<100);}
   if(tier===3){assert.ok(c.includes(1));assert.ok(Math.max(...terms)<1000);}if(tier===4)assert.ok(c.length>=2);if(tier===5)assert.equal(terms.length,3);}
  // rk.g.009: lenen per tier, nullen vanaf tier 3.
  for(let tier=1;tier<=5;tier++){const q=generate({skillId:'rk.g.009',tier,variant:'kaal',seed:s}),[a,b]=getallen(q.prompt).map(Number),l=q.features.regrouping;n++;
   assert.ok(a>b,q.prompt);
   if(tier===1)assert.equal(l.length,0);if(tier===2)assert.deepEqual(l,[0]);if(tier===3)assert.ok(l.includes(0)&&l.includes(1));if(tier>=4)assert.ok(l.length>=2);
   if(q.features.coverageKey==='zero-in-minuend')assert.equal(String(a)[1],'0');if(q.features.coverageKey==='zeros-chain')assert.ok((String(a).slice(1).match(/0/g)||[]).length>=2);}
 }
 t.diagnostic(`structuurcontroles: ${n}`);
});

test('Tussenstappen: precies nul of één foute stap, keten consistent, verschillende fouttypen komen voor',t=>{
 const soorten=new Map();let n=0;
 for(const id of ['rk.g.008','rk.g.009'])for(let tier=1;tier<=5;tier++)for(let i=0;i<600;i++){
  const q=generate({skillId:id,tier,variant:'tussenstap',seed:seedVan(i)}),st=stappenUit(q.prompt);n++;
  assert.equal(st.length,q.data.steps.length);assert.ok(st.length>=2);
  const onwaar=st.filter(s=>(s.op==='+'?s.x+s.y:s.x-s.y)!==s.z);assert.ok(onwaar.length<=1,q.prompt);
  const code=q.answer.uitleg.fout||'geen';soorten.set(id+':'+code,(soorten.get(id+':'+code)||0)+1);
 }
 for(const k of ['rk.g.008:geen','rk.g.008:carry-forgotten','rk.g.008:place-value-mixing','rk.g.009:geen','rk.g.009:smaller-from-larger','rk.g.009:borrow-not-reduced','rk.g.009:zero-skipped','rk.g.009:compensation-direction','rk.g.009:place-value-mixing'])assert.ok(soorten.get(k)>0,'komt niet voor: '+k);
 for(const id of ['rk.g.008','rk.g.009']){const geen=soorten.get(id+':geen'),totaal=[...soorten].filter(([k])=>k.startsWith(id)).reduce((a,[,v])=>a+v,0);assert.ok(geen/totaal>0.1&&geen/totaal<0.45,`${id}: aandeel zonder fout ${geen}/${totaal}`);}
 t.diagnostic(`tussenstapopgaven: ${n}; verdeling: ${JSON.stringify(Object.fromEntries(soorten))}`);
});

test('Variatie: dekking per tier volgens het bestaande beleid en spreiding tussen seeds',()=>{
 for(const id of ids)for(let tier=1;tier<=5;tier++){
  const c=new Set(),s=new Set();for(let seed=0;seed<60;seed++){const q=generate({skillId:id,tier,seed});c.add(q.features.contentKey);s.add(q.features.coverageKey);}
  // Inhoud telt per getalfamilie; tier 1 van rk.g.007 heeft maar ±25 feiten. Bestaand beleid vraagt ≥4.
  assert.ok(c.size>=12,`${id} ${tier} inhoud ${c.size}`);assert.ok(s.size>=2,`${id} ${tier} structuren ${s.size}`);
  for(const v of skills[id].variants){const cv=new Set();for(let seed=0;seed<30;seed++)cv.add(generate({skillId:id,tier,variant:v,seed}).features.contentKey);// Aanvullen tot 10 heeft maar 5 families ({1,9} … {5,5}).
   assert.ok(cv.size>=(id==='rk.g.007'&&v==='tiental'&&tier<=2?5:6),`${id} ${tier} ${v} spreiding ${cv.size}`);}
 }
});

test('Inhoudssleutel = getalfamilie: omwisselen, inverse en plaats van de onbekende geven geen nieuwe inhoud',t=>{
 // Onafhankelijke familie uit opgave + antwoord: {klein deel, groot deel, geheel}.
 const fam=q=>{const p=q.prompt,v=BigInt(q.answer.value),n=getallen(p.split(' Typ')[0]);
  let parts,whole;
  if(/^… [+] |^\d+ [+] … =|^Splits \d+: /.test(p)||/^\d+ [+] \d+ = …/.test(p)){whole=p.startsWith('Splits')?n[0]:n.at(-1);if(/= …/.test(p)){parts=n;whole=v;}else parts=[p.startsWith('Splits')?n[2]:n[0],v];}
  else if(/− … =|^\d+ − \d+ = …/.test(p)){whole=n[0];parts=/= …/.test(p)?[n[1],v]:[n[1],v];}
  else if(/^… − /.test(p)){whole=v;parts=[n[0],n[1]];}
  else return null;
  parts.sort((x,y)=>x<y?-1:x>y?1:0);return parts.join(',')+'|'+whole;};
 const perSleutel=new Map(),perFamilie=new Map();let n=0;
 for(const v of ['feit','splitsen','ontbrekend-plus','ontbrekend-min'])for(let tier=1;tier<=5;tier++)for(let i=0;i<400;i++){
  const q=generate({skillId:'rk.g.007',tier,variant:v,seed:seedVan(i)}),f=fam(q);if(!f)continue;n++;
  const k=q.features.contentKey;(perSleutel.get(k)||perSleutel.set(k,new Set()).get(k)).add(f);(perFamilie.get(f)||perFamilie.set(f,new Set()).get(f)).add(k);
 }
 for(const [k,fs] of perSleutel)assert.equal(fs.size,1,'één sleutel, meerdere families: '+k);
 for(const [f,ks] of perFamilie)assert.equal(ks.size,1,'één familie, meerdere sleutels: '+f);
 // Vaste voorbeelden: dezelfde familie via verschillende vormen.
 const zoek=(pred)=>{for(let s=0;s<200000;s++){for(const v of ['feit','ontbrekend-plus','ontbrekend-min']){const q=generate({skillId:'rk.g.007',tier:4,variant:v,seed:s});if(pred(q))return q;}}};
 const a=zoek(q=>q.prompt==='8 + 5 = …'),b=zoek(q=>q.prompt==='5 + 8 = …'),c=zoek(q=>q.prompt==='13 − … = 5'||q.prompt==='13 − … = 8');
 if(a&&b)assert.equal(a.features.contentKey,b.features.contentKey);if(a&&c)assert.equal(a.features.contentKey,c.features.contentKey);
 t.diagnostic(`familiecontroles: ${n}; sleutels: ${perSleutel.size}`);
});

test('Vertaling naar fase-38-kernstructuren: alleen toegestane waarden, consistent met de getallen',()=>{
 const toegestaan={'rk.g.007':['sum','difference','missing-addend','missing-minuend','missing-subtrahend',null],'rk.g.008':['no-carry','one-carry','chain-carry','missing-addend'],'rk.g.009':['no-borrow','one-borrow','zero-chain-borrow','missing-minuend','missing-subtrahend']};
 for(const id of ids)for(let tier=1;tier<=5;tier++)for(const v of skills[id].variants)for(let i=0;i<100;i++){
  const q=generate({skillId:id,tier,variant:v,seed:i}),s=q.features.fase38Structure;assert.ok(toegestaan[id].includes(s),id+' '+s);
  if(id==='rk.g.008'&&v==='kaal'){const c=q.features.regrouping.length;assert.equal(s,c===0?'no-carry':c===1?'one-carry':'chain-carry');}
  if(id==='rk.g.009'&&v==='kaal'&&tier===1)assert.equal(s,'no-borrow');
  if(id==='rk.g.009'&&v==='kaal'&&q.features.coverageKey==='zero-in-minuend')assert.equal(s,'zero-chain-borrow');
 }
});

test('Ongeldige invoer wordt geweigerd',()=>{
 assert.throws(()=>generate({skillId:'rk.g.002',tier:1,seed:1}));
 assert.throws(()=>generate({skillId:'rk.g.008',tier:0,seed:1}));
 assert.throws(()=>generate({skillId:'rk.g.008',tier:1,seed:2.5}));
 assert.throws(()=>generate({skillId:'rk.g.009',tier:1,seed:1,variant:'lenen'}));
});

test('Bestaande vaardigheden blijven werken: 20 productievaardigheden en 5 getalbegripgeneratoren',t=>{
 let n=0;
 assert.equal(Object.keys(productie).length,102);assert.deepEqual(Object.keys(productie).filter(k=>productie[k].module==='G'&&!['rk.g.012','rk.g.014','rk.g.022','rk.g.023','rk.g.026','rk.g.033','rk.g.034','rk.g.035','rk.g.010','rk.g.013','rk.g.044','rk.g.045','rk.g.046','rk.g.024','rk.g.054','rk.g.025'].includes(k)).sort(),['rk.g.002','rk.g.003','rk.g.004','rk.g.005','rk.g.006','rk.g.007','rk.g.008','rk.g.009']);
 for(const s of Object.values(productie).filter(s=>!s.id.startsWith('rk.')))for(let tier=1;tier<=5;tier++)for(const variant of s.variants)for(let seed=0;seed<20;seed++){
  // Het bestaande onafhankelijke orakel (oracle-v2) van de productievaardigheden.
  const q=productieGenerate({skillId:s.id,tier,variant,seed});assert.equal(check(q,productieOrakel(q)).correct,true,s.id);n++;
 }
 for(const s of Object.values(getalbegrip.skills))for(let tier=1;tier<=5;tier++)for(const variant of s.variants)for(let seed=0;seed<20;seed++){
  const q=getalbegrip.generate({skillId:s.id,tier,variant,seed}),a=q.answer.kind==='sequence'?q.answer.values.join(';'):q.answer.value;assert.equal(check(q,a).correct,true,s.id);n++;
 }
 t.diagnostic(`regressie-opgaven: ${n}`);
});

test('Ontwerpindex niet geladen: app gebruikt de versievaste productie-adapter',()=>{
 const dir=new URL('../../../../site/wiskunde/rekenlab/',import.meta.url);
 for(const f of readdirSync(dir))if(/\.(mjs|html|js)$/.test(f))assert.equal(readFileSync(new URL(f,dir),'utf8').includes('optellen-aftrekken'),false,f);
});
