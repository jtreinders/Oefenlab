// Automatische tests voor bouwronde 2a (kommagetallen). Vanuit de repositoryroot:
//   node --test bronnen/rekenlab/bouwronde2a/tests/kommagetallen.test.mjs
//   KOMMA_N=3000 node --test bronnen/rekenlab/bouwronde2a/tests/kommagetallen.test.mjs   (zware run)
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';
import {generate,explain,skills,foutpatronen,decimalIds,decimalRows,decimalCoverage,decimalBasisCoverage,decimalPolicies,makeDecimalQuestion,proposedGeneratorVersion} from '../index.mjs';
import {D,plus,min,vergelijk,gelijk,rondAf,maalMacht,deelMacht,waarde,toon,lees as leesD,kort} from '../getal.mjs';
import {check} from '../../../../site/wiskunde/rekenlab/check.mjs';
import {publicQuestion,generatorVersion as actieveVersie,generate as productieGenerate} from '../../../../site/wiskunde/rekenlab/generators.mjs';
import {skills as productie} from '../../../../site/wiskunde/rekenlab/skills.mjs';
import * as O from './orakel.mjs';
import {random} from '../../../../site/wiskunde/rekenlab/generators-v1.mjs';

const N=Number(process.env.KOMMA_N||400);
const seedVan=i=>i%2?Math.imul(i+1,2654435761)>>>0:i;
const SP=/[   ]/g;
const tel={};const plus1=k=>{tel[k]=(tel[k]||0)+1;};

// ---------- 1. Verplichte exacte voorbeelden uit de opdracht ----------
test('Exacte voorbeelden: kern (getal.mjs), orakel en bestaande corrector',()=>{
 const L=leesD;
 assert.equal(waarde(plus(L('0,1'),L('0,2'))),'0.3');
 assert.equal(vergelijk(L('0,7'),L('0,65')),1);
 assert.ok(gelijk(L('0,40'),L('0,4')));
 assert.equal(waarde(plus(L('2,5'),L('0,37'))),'2.87');
 assert.equal(waarde(min(L('1'),L('0,01'))),'0.99');
 assert.equal(waarde(maalMacht(L('0,37'),2)),'37');
 assert.equal(waarde(deelMacht(L('37'),3)),'0.037');
 assert.equal(toon(rondAf(L('1,005'),2)),'1,01');
 assert.equal(toon(rondAf(L('9,995'),2)),'10,00');
 assert.equal(toon(rondAf(L('1,449'),1)),'1,4');       // rechtstreeks, niet via 1,45
 assert.equal(toon(rondAf(L('2,675'),2)),'2,68');
 assert.equal(toon(rondAf(L('1,004'),2)),'1,00');
 // Onafhankelijk orakel komt tot dezelfde waarden.
 assert.equal(O.str(O.som(O.lees('0,1'),O.lees('0,2'))),'0.3');
 assert.equal(O.cmp(O.lees('0,7'),O.lees('0,65')),1);
 assert.ok(O.is(O.lees('0,40'),O.lees('0,4')));
 assert.equal(O.str(O.afronden(O.lees('1,005'),2)),'1.01');
 assert.equal(O.str(O.afronden(O.lees('9,995'),2)),'10');
 assert.equal(O.str(O.stapjes(O.lees('1,449'),1)),'1.5'); // de foutprocedure, ter vergelijking
 // De bestaande corrector accepteert gelijkwaardige schrijfwijzen van een getalantwoord.
 const q=a=>({answer:{kind:'number',value:a},rules:{geometricTolerance:.12},patterns:[],skillId:'rk.g.039',generatorVersion:'2.2.0',data:{}});
 for(const [a,goed,fout] of [['0.3',['0,3','0.3','0,30','3/10'],['0,03','3']],['0.4',['0,4','0,40'],['0,04']],['2.87',['2,87'],['2,42','0,62']],['0.99',['0,99'],['1,01']],['37',['37','37,0'],['0,3700']],['0.037',['0,037'],['0,37']],['10',['10,00','10'],['9,1']]]){
  for(const g of goed)assert.equal(check(q(a),g).correct,true,a+' '+g);
  for(const f of fout)assert.equal(check(q(a),f).correct,false,a+' '+f);
 }
 // Komma-labels bij keuzes zijn stabiele letters: check vergelijkt de optiewaarde, niet het label.
 assert.equal(check({answer:{kind:'choice',value:'B'},rules:{},patterns:[],data:{}},'B').correct,true);
});

// ---------- 2. Hoofdtest: alle vaardigheden × tiers × varianten × N seeds ----------
const pluralFout=/\b1 (tienden|honderdsten|duizendsten|eenheden|tientallen|honderdtallen|stappen|plaatsen|intervallen)\b|\b([02-9]|\d{2,}) (tiende|honderdste|duizendste|eenheid|tiental|honderdtal|stap)\b/;
function teksten(q,pub){return [q.prompt,q.instruction,...q.answer.hints,q.answer.explanation,...(pub.data.options||[]).map(o=>o.label),pub.data.description||'',...Object.values(pub.data.labels||{}).map(String)];}
// Getoonde waarden in data (teksten, labels); losse gehele getallen zijn indexen of aantallen (intervallen, pijlpositie).
const getalWaarden=x=>{const out=[];(function w(v,k){if(typeof v==='string'&&k!=='description'&&k!=='label'&&k!=='value')for(const g of O.getallen(v))out.push(g);else if(v&&typeof v==='object')Object.entries(v).forEach(([kk,vv])=>w(vv,kk));})(x);return out;};

test(`Alle 5 vaardigheden × 5 tiers × alle varianten × ${N} seeds`,t=>{
 for(const id of decimalIds)for(let tier=1;tier<=5;tier++)for(const variant of skills[id].variants)for(let i=0;i<N;i++){
  const params={skillId:id,tier,variant,seed:seedVan(i)},q=generate(params),w=JSON.stringify({params,prompt:q.prompt});
  plus1('opgaven');
  // Onafhankelijk orakel = antwoordmodel; bestaande corrector keurt het goed (ook met komma en eindnul).
  const o=O.orakel(q);assert.equal(o,q.answer.value,w);plus1('orakel');
  assert.equal(check(q,o).correct,true,w);plus1('controle-goed');
  if(q.answer.kind==='number'){
   const komma=o.replace('.',',');assert.equal(check(q,komma).correct,true,w);
   if(o.includes('.'))assert.equal(check(q,komma+'0').correct,true,w);
   assert.equal(check(q,O.str(O.som(O.lees(komma),O.F(1n,1000n)))).correct,false,w);plus1('controle-fout');
   assert.ok(!O.lees(komma)[0].toString().startsWith('-'),'negatief '+w);
  }else for(const opt of q.data.options)if(opt.value!==o){assert.equal(check(q,opt.value).correct,false,w);plus1('controle-fout');}
  assert.equal(check(q,'onzin').correct,false);
  // Determinisme.
  assert.deepEqual(generate(params),q,'niet deterministisch '+w);
  // Foutpatronen: nooit goed, eenduidig herkend (met komma, zoals een leerling typt), onafhankelijk afgeleid.
  for(const p of q.patterns){
   assert.ok(foutpatronen[p.code],'geen feedback voor '+p.code);
   const invoer=q.answer.kind==='number'?p.value.replace('.',','):p.value,r=check(q,invoer);
   assert.equal(r.correct,false,'foutpatroon goed '+p.code+' '+w);
   assert.equal(r.candidate,p.code,`niet herkend ${p.code}=${invoer} → ${r.candidate} ${w}`);
   assert.ok(foutGeldig(q,p),`foutpatroon ${p.code}=${p.value} volgt niet uit de opgave ${w}`);
   plus1('foutpatronen');
   // Met een punt getypt: bekende botsing met de duizendtalregel van check.mjs (zie overdracht).
   if(q.answer.kind==='number'){const rp=check(q,p.value);if(rp.candidate!==p.code){assert.equal(rp.candidate,'notation-thousands-point',w);plus1('punt-botsing');}}
  }
  // Meerkeuze: unieke labels, precies één juiste, juiste ook volgens orakel.
  if(q.answer.kind==='choice'){const ls=q.data.options.map(x=>x.label);assert.equal(new Set(ls).size,ls.length,w);assert.ok(ls.length>=3,w);}
  // Hints en uitleg.
  assert.equal(q.answer.hints.length,3);assert.equal(q.hint,q.answer.hints[0]);
  const zichtbaar=q.answer.kind==='number'?[o.replace('.',','),q.answer.display].filter(Boolean):[q.data.options.find(x=>x.value===o).label];
  const inPrompt=zichtbaar.some(z=>q.prompt.replace(SP,' ').includes(z.replace(SP,' ')));
  // Vaste regelgetallen in hints (zoals 10, 100 en 1000 bij machten van tien) zijn geen antwoordlek.
  const regelgetal=q.answer.kind==='number'&&['1','5','9','10','100','1000'].includes(o);
  if(!inPrompt&&!regelgetal)for(const h of q.answer.hints)for(const z of zichtbaar)if(z.length>1||q.answer.kind==='number')assert.equal(new RegExp(`(^|[^\\d,])${z.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')}([^\\d,]|$)`).test(h),false,'hint verklapt '+w);
  const u=explain(q);assert.ok(u.length>20,w);
  if(q.answer.kind==='number')assert.ok(O.getallen(u).some(g=>O.is(O.lees(g),O.lees(o.replace('.',',')))),'uitleg mist antwoord '+w);
  // Geen zichtbaar correct antwoord in leerlinggegevens.
  const pub=publicQuestion(q);assert.equal('answer' in pub,false);assert.equal('patterns' in pub,false);
  assert.match(pub.features.contentKey,/^rk\.g\.0\d\d:[0-9a-f]{8}$/);
  if(q.answer.kind==='number'&&!inPrompt){const doel=O.lees(o.replace('.',','));assert.equal(getalWaarden(pub.data).some(g=>{try{return O.is(O.lees(String(g).replace('.',',')),doel);}catch{return false;}}),false,'antwoord in data '+w);}
  for(const k of ['start','step','tickIndex','correct','value'])assert.equal(k in pub.data,false,'privé veld in data: '+k);
  if(q.answer.tickIndex!==undefined)assert.equal(JSON.stringify(pub).includes('"tickIndex"'),false);
  plus1('lekcontroles');
  // Taal: decimale komma, geen kapotte tekst, enkelvoud/meervoud.
  for(const s of teksten(q,pub)){
   assert.equal(/\d\.\d/.test(s),false,'punt als decimaalteken: '+s);
   assert.equal(/undefined|NaN|\bnull\b|\[object/.test(s),false,'kapotte tekst: '+s);
   assert.equal(/ {2}|\s[.,?]/.test(s.replace(/…/g,'x')),false,'spaties: '+s);
   assert.equal(pluralFout.test(s),false,'enkelvoud/meervoud: '+s);
   plus1('taalcontroles');
  }
  assert.match(q.prompt,variant==='vergelijken'||q.prompt.includes('=')?/[?.…\d]$/:/[?.…]$/,'opgave eindigt niet met leesteken '+w);
  // Geen overlap met gehele-getallenvaardigheden: altijd een kommagetal in opgave of antwoord.
  const heeftKomma=/\d,\d/.test(q.prompt)||Object.values(q.data.labels||{}).some(l=>/,/.test(l))||(q.answer.kind==='number'&&o.includes('.'))||(q.data.options||[]).some(x=>/\d,\d/.test(x.label));
  assert.ok(heeftKomma,'geen kommagetal: '+w);
  // Contract en kenmerken.
  for(const k of ['contentKey','coverageKey','operations','strategy','steps','conceptualComplexity','contextComplexity','numberRange','difficulty'])assert.ok(q.features[k]!==undefined,k+' '+w);
  assert.ok(decimalCoverage[id].includes(q.features.coverageKey)||tier<=2&&decimalBasisCoverage[id].includes(q.features.coverageKey),'onbekende coverageKey '+q.features.coverageKey+' '+w);
  assert.equal(q.features.automatization,'not-measured');
 }
 t.diagnostic('aantallen: '+JSON.stringify(tel));
});

// ---------- 3. Onafhankelijke afleiding van foutpatronen ----------
const st=s=>O.str(s);
const nummers=p=>O.getallen(p).map(g=>g.replace(SP,''));
function foutGeldig(q,p){
 const pr=q.prompt.replace(SP,' '),ns=nummers(q.prompt),v=p.value,d=q.data,code=p.code,set=new Set(),add=x=>{try{if(x)set.add(typeof x==='string'?x:st(x));}catch{}};
 const choice=q.answer.kind==='choice',label=choice?d.options.find(o=>o.value===v)?.label:null;
 const pairs=(f)=>{for(const a of ns)for(const b of ns)try{if(O.cmp(O.lees(a),O.lees(b))>=0)add(f(a,b));}catch{}};
 const id=q.skillId;
 if(id==='rk.g.036'){
  if(choice){
   // Gelijkwaardige schrijfwijze: elke afleider is écht een ander getal; woordvorm-afleiders volgen uit het aantal.
   const doel=/even groot als ([\d,]+)\?/.exec(pr)?.[1]||/staat € ([\d,]+)\./.exec(pr)?.[1],w=/even groot als (\d+) (honderdsten|duizendsten)\?/.exec(pr);
   if(!label)return false;
   if(w){const n=BigInt(w[1]),k=w[2]==='honderdsten'?2:3,val=O.lees(label);
    if(code==='unit-ignored')return O.is(val,O.F(n));if(code==='place-off-by-one')return O.is(val,O.F(n,10n**BigInt(k+1)))||O.is(val,O.F(n,10n**BigInt(k-1)));return false;}
   return !O.is(O.lees(label),O.lees(doel));
  }
  const m=/cijfer (\d)/.exec(pr)||/plaats van de \w+ in [\d,]+/.exec(pr);
  if(['digit-not-value','place-off-by-one','tenths-as-tens'].includes(code)){
   const x=/in ([\d,]+)\?/.exec(pr)?.[1]||/€ ([\d,]+)/.exec(pr)[1],naam=/de plaats van de (\w+)/.exec(pr)?.[1];
   const [i,f]=x.split(','),c=m&&m[1]&&/^\d$/.test(m[1])?m[1]:null;
   const pos=c?(i.includes(c)?i.length-1-i.indexOf(c):-(f.indexOf(c)+1)):{tienden:-1,honderdsten:-2,duizendsten:-3}[naam];
   const dig=BigInt(c??f[-pos-1]),p10=k=>k>=0?O.F(10n**BigInt(k)):O.F(1n,10n**BigInt(-k));
   if(code==='digit-not-value')add(O.F(dig));if(code==='place-off-by-one'){add(O.maal(O.F(dig),p10(pos+1)));add(O.maal(O.F(dig),p10(pos-1)));}if(code==='tenths-as-tens')add(O.maal(O.F(dig),p10(-pos)));
  }
  if(['zero-omitted','no-regrouping','order-as-given'].includes(code)){
   const pl={eenheid:0,eenheden:0,tiende:-1,tienden:-1,honderdste:-2,honderdsten:-2,duizendste:-3,duizendsten:-3};
   const parts=[...pr.matchAll(/(\d+) ([a-z]+)/g)].map(([,n,w])=>({n,p:pl[w]}));
   const heel=parts.filter(x=>x.p>=0).reduce((a,x)=>a+Number(x.n),0),dec=parts.filter(x=>x.p<0),sorted=[...dec].sort((a,b)=>b.p-a.p);
   const plak=xs=>xs.length?`${heel},${xs.map(x=>x.n).join('')}`:null;
   add(plak(code==='order-as-given'?dec:sorted)&&O.lees(plak(code==='order-as-given'?dec:sorted)));
  }
  return set.has(v);
 }
 if(id==='rk.g.037'){
  if(q.variant==='vergelijken'){
   const [a,b]=O.getallen(pr).slice(-2).map(x=>x.replace(SP,''));const sym=c=>c<0?'<':c>0?'>':'=';
   const [ia,fa='']=a.split(','),[ib,fb='']=b.split(',');
   if(code==='decimal-part-as-whole')return v===(Number(ia)!==Number(ib)?sym(Number(ia)-Number(ib)):sym(Number(fa||0)-Number(fb||0)));
   if(code==='longer-is-larger'||code==='trailing-zero-larger')return v===sym(fa.length-fb.length);
   if(code==='symbol-direction')return v===(O.orakel(q)==='<'?'>':'<');
  }
  if(q.variant==='kiezen'){
   const most=pr.includes('grootst'),xs=d.options.map(o=>o.label),f=x=>(x.split(',')[1]||''),best=(sc)=>{const s=xs.map(sc),t=most?Math.max(...s):Math.min(...s);return xs.filter((_,i)=>s[i]===t);};
   if(code==='decimal-part-as-whole')return best(x=>Number(f(x)||0)).includes(label);
   if(code==='longer-is-larger')return best(x=>f(x).length).includes(label);
   if(code==='direction-confusion'){const ys=xs.map(O.lees),w=ys.reduce((a,b)=>(most?O.cmp(b,a)<0:O.cmp(b,a)>0)?b:a);return O.is(O.lees(label),w);}
  }
  // Lijnen: afgeleid uit de zichtbare labels.
  const bekend=Object.entries(d.labels).filter(([,x])=>x!=='?').map(([i,x])=>[Number(i),O.lees(x)]).sort((a,b)=>a[0]-b[0]);
  const [[i1,v1],[i2,v2]]=[bekend[0],bekend.at(-1)],diff=O.verschil(v2,v1),stap=O.deel(diff,O.F(BigInt(i2-i1))),at=k=>O.som(v1,O.maal(stap,O.F(BigInt(k-i1))));
  const dec=s=>{const t=st(s);return t.includes('.')?t.split('.')[1].length:0;},eenheid=O.F(1n,10n**BigInt(dec(stap)));
  if(q.variant==='aflezen'){const k=d.marker;if(code==='interval-off-by-one'){add(at(k+1));add(at(k-1));}if(code==='assumed-step-tenth')add(O.som(v1,O.maal(O.F(1n,10n),O.F(BigInt(k-i1)))));if(code==='assumed-unit-step')add(O.som(v1,O.maal(eenheid,O.F(BigInt(k-i1)))));return set.has(v);}
  if(q.variant==='stap'){if(code==='difference-not-divided')add(diff);if(code==='assumed-unit-step')add(eenheid);if(code==='interval-off-by-one')add(O.deel(diff,O.F(BigInt(i2-i1+1))));return set.has(v);}
  if(q.variant==='plaatsen'){const doel=O.lees(/hoort ([\d,]+)\?/.exec(pr)[1]),k=Object.keys(d.letters).map(Number).find(i=>O.is(at(i),doel));const at2=Object.entries(d.letters).find(([,c])=>c===v)?.[0];
   if(code==='interval-off-by-one')return Math.abs(Number(at2)-k)===1;
   if(code==='assumed-step-tenth')return O.is(O.som(v1,O.maal(O.F(1n,10n),O.F(BigInt(Number(at2)-i1)))),doel);}
  return false;
 }
 if(id==='rk.g.038'){
  if(q.variant==='grens'){
   const m=/met (.+?) is het (kleinste|grootste) getal dat afgerond op (.+?) ([\d,]+) wordt/.exec(pr),s=O.telwoord[m[1]],X=O.lees(m[4]),k=O.telwoord[m[3]],u=O.F(1n,10n**BigInt(s)),g=O.lees(O.orakel(q).replace('.',','));
   const map={'boundary-exclusive':O.som(g,u),'below-boundary':O.verschil(g,u),'five-included':O.som(g,u),'target-itself':X,'same-leading-digits':O.verschil(O.som(X,O.F(1n,10n**BigInt(k))),u)};return O.is(O.lees(v.replace('.',',')),map[code]);
  }
  const m=/(?:Rond ([\d,]+) af|Rond dit getal af|rondt ([\d,]+) af) op (.+?)\./.exec(pr),x=O.lees(m[1]??m[2]??O.getallen(pr)[0]),k=O.telwoord[m[3]],y=O.afronden(x,k);
  const e=10n**BigInt(k),af=O.F(x[0]*e/x[1],e),op=O.F(x[0]*e/x[1]+1n,e),last=(x[0]*e/x[1])%10n,zonder=O.F(x[0]*e/x[1]-last+(last+1n)%10n,e);
  const procs={truncate:[af],'five-down':[af],'always-up':[op],'chain-rounding':[O.stapjes(x,k)],'wrong-place':[O.afronden(x,k+1),...(k?[O.afronden(x,k-1)]:[])],'carry-dropped':[zonder]};
  if(!choice)return (procs[code]||[]).some(z=>O.is(z,O.lees(v.replace('.',','))));
  const claim=O.lees(/Het antwoord is ([\d,]+)\./.exec(pr)[1]);
  if(code==='error-not-noticed')return label==='Ja, dat klopt.'&&!O.is(claim,y);
  if(code==='correct-rejected')return /^Nee/.test(label)&&O.is(claim,y);
  const z=/^Nee, het moet ([\d,]+) zijn\.$/.exec(label);return !!z&&(procs[code]||[]).some(w=>O.is(w,O.lees(z[1])));
 }
 if(id==='rk.g.039'){
  const lhs=pr.includes('=')?pr.replace(/^Reken handig\. Vul in: /,'').split('=')[0]:pr,rhs=pr.includes('=')?pr.split('=')[1]:'';
  const lhsN=nummers(lhs),rhsN=nummers(rhs);
  if(code==='misaligned')pairs((a,b)=>O.rechts(a,b));
  if(code==='decimal-part-as-whole')pairs((a,b)=>O.deelGeheel(a,b)),pairs((a,b)=>O.deelGeheel(b,a));
  if(code==='carry-forgotten')pairs((a,b)=>O.zonderOnthouden(a,b));
  if(code==='digit-brought-down')pairs((a,b)=>O.naarBeneden(a,b));
  if(code==='smaller-from-larger')pairs((a,b)=>O.kleinVanGroot(a,b));
  if(code==='borrow-not-reduced')pairs((a,b)=>O.nietVerlaagd(a,b));
  if(code==='zero-skipped')pairs((a,b)=>O.nulOverslaan(a,b));
  if(['difference-as-sum','operation-swap','wrong-inverse'].includes(code)){pairs((a,b)=>O.som(O.lees(a),O.lees(b)));pairs((a,b)=>O.verschil(O.lees(a),O.lees(b)));}
  if(code==='full-sum'||code==='full-difference'){try{add(O.los(lhs+' = …'));}catch{}const xs=lhsN.map(O.lees);add(xs.reduce(O.som));if(xs.length===2&&O.cmp(xs[0],xs[1])>=0)add(O.verschil(xs[0],xs[1]));}
  if(code==='rounded-number')for(const g of rhsN)add(O.lees(g));
  if(code==='part-already-used')for(const g of lhsN)add(O.lees(g));
  return set.has(v);
 }
 if(id==='rk.g.042'){
  if(q.variant==='plaatswaarde'){
   const m=/van de (\w+)\. Je rekent [\d,]+ ([×:]) ([\d ]+)\./.exec(pr),pl={eenheden:0,tientallen:1,honderdtallen:2,duizendtallen:3,tienden:-1,honderdsten:-2,duizendsten:-3,tienduizendsten:-4};
   const p0=pl[m[1]],k=m[3].replace(/ /g,'').length-1,s=m[2]==='×'?1:-1,pz=pl[label];
   return code==='digit-stays'?pz===p0:code==='wrong-direction'?pz===p0-s*k:code==='count-off-by-one'?Math.abs(pz-(p0+s*k))===1:false;
  }
  const toks=pr.replace(/ = .*$/,'').match(/\d{1,3}(?: \d{3})+|[\d,]+|[×:…]/g),p10=k=>O.F(10n**BigInt(k));
  const val=O.lees(v.replace('.',','));
  if(q.variant==='ontbrekend'){
   if(code==='count-off-by-one')return ['10','100','1000'].includes(v)&&v!==O.orakel(q);
   const raw=q.prompt,y=O.lees(nummers(raw.split('=')[1])[0]),k=nummers(raw.split('=')[0])[0].length-1,mul=raw.includes('×');
   if(code==='wrong-inverse')return O.is(val,mul?O.maal(y,p10(k)):O.deel(y,p10(k)));
   if(code==='wrong-count')return [k-1,k+1].filter(j=>j>=1).some(j=>O.is(val,mul?O.deel(y,p10(j)):O.maal(y,p10(j))));
  }
  const x=O.lees(toks[0]),ops=[];for(let i=1;i<toks.length;i+=2)ops.push([toks[i],toks[i+1].replace(/ /g,'').length-1]);
  const doe=(z,o,k)=>o==='×'?O.maal(z,p10(k)):O.deel(z,p10(k));
  if(code==='zeros-appended')return O.is(val,x)&&v.replace('.','').endsWith(String(x[0]).slice(-1))||O.is(val,x);
  if(code==='wrong-direction')return O.is(val,doe(x,ops[0][0]==='×'?':':'×',ops[0][1]));
  if(code==='wrong-count')return [ops[0][1]-1,ops[0][1]+1].filter(j=>j>=1).some(j=>O.is(val,doe(x,ops[0][0],j)));
  if(code==='one-step-only')return O.is(val,doe(x,ops[0][0],ops[0][1]));
  if(code==='both-multiply')return O.is(val,O.maal(x,p10(ops[0][1]+ops[1][1])));
  if(code==='both-divide')return O.is(val,O.deel(x,p10(ops[0][1]+ops[1][1])));
 }
 return false;
}

// ---------- 4. Tiers: bedoelde structuren zitten er echt in ----------
test('Tiers: decimalen, nullen, overschrijdingen, grensgevallen en lijnen per tier',t=>{
 let n=0;
 for(let i=0;i<1500;i++){const s=seedVan(i);
  for(let tier=1;tier<=5;tier++){
   const a=generate({skillId:'rk.g.036',tier,variant:'cijferwaarde',seed:s}),x=/in ([\d,]+)\?|€ ([\d,]+)/.exec(a.prompt);n++;
   const dec=(x[1]||x[2]).split(',')[1].length;assert.equal(dec,[1,2,3,3,3][tier-1],a.prompt);
   if(tier===3||tier===4)assert.match((x[1]||x[2]).split(',')[1],/0/,a.prompt);
   if(tier===5){const ds=(x[1]||x[2]).replace(',','');assert.ok(new Set(ds).size<ds.length,'tier 5 zonder herhaald cijfer: '+a.prompt);}
   const r=generate({skillId:'rk.g.038',tier,variant:'afronden',seed:s});n++;
   const dg=r.data.shown.split(',')[1].length;assert.ok(dg>r.data.precision,r.prompt);
   if(tier===1){const c=Number(r.data.shown.split(',')[1][r.data.precision]);assert.notEqual(c,5,r.prompt);}
   if(r.features.coverageKey==='carry'){const y=O.afronden(O.lees(r.data.shown),r.data.precision),tr=O.F(O.lees(r.data.shown)[0]*10n**BigInt(r.data.precision)/O.lees(r.data.shown)[1],10n**BigInt(r.data.precision));assert.ok(O.cmp(y,tr)>0&&String(tr[0]).endsWith('9'),r.prompt);}
   if(r.features.coverageKey==='chain-trap')assert.ok(!O.is(O.stapjes(O.lees(r.data.shown),r.data.precision),O.afronden(O.lees(r.data.shown),r.data.precision)),r.prompt);
   const o=generate({skillId:'rk.g.039',tier,variant:'optellen',seed:s}),[p1,p2]=O.getallen(o.prompt);n++;
   const lengths=[p1,p2].map(z=>(z.split(',')[1]||'').length);
   if(tier===1)assert.equal(o.features.difficulty.arithmetic.regroupings,0,o.prompt);
   if(tier===2)assert.ok(o.features.difficulty.arithmetic.regroupings>=1,o.prompt);
   if(tier===4)assert.ok(o.features.difficulty.arithmetic.regroupings>=2,o.prompt);
   if(tier<=2)assert.equal(lengths[0],lengths[1],o.prompt);
   const m=generate({skillId:'rk.g.039',tier,variant:'aftrekken',seed:s});n++;
   assert.ok(O.cmp(O.lees(O.getallen(m.prompt)[0]),O.lees(O.getallen(m.prompt)[1]))>0,m.prompt);
   if(tier===1)assert.equal(m.features.difficulty.arithmetic.regroupings,0);if(tier>=4)assert.ok(m.features.difficulty.arithmetic.regroupings>=2,m.prompt);
   const l=generate({skillId:'rk.g.037',tier,variant:'aflezen',seed:s});n++;
   const stap=O.orakel(generate({skillId:'rk.g.037',tier,variant:'stap',seed:s}));
   const sd=stap.includes('.')?stap.split('.')[1].length:0;assert.ok(sd>=[1,1,2,2,3][tier-1],stap);
   const p=generate({skillId:'rk.g.042',tier,variant:'maal',seed:s});n++;
   if(tier===1)assert.match(p.prompt,/× 10 =/);
  }
 }
 t.diagnostic(`structuurcontroles: ${n}`);
});

test('Gesloten dekking: alle voorgestelde structuren bereikbaar vanaf tier 3, en spreiding tussen seeds',t=>{
 for(const id of decimalIds){
  for(let tier=3;tier<=5;tier++){const seen=new Set();for(let s=0;s<600;s++)seen.add(generate({skillId:id,tier,seed:s}).features.coverageKey);
   assert.deepEqual([...seen].sort(),[...decimalCoverage[id]].sort(),`${id} tier ${tier}`);}
  for(let tier=1;tier<=5;tier++){
   const c=new Set();for(let s=0;s<100;s++)c.add(generate({skillId:id,tier,seed:s}).features.contentKey);assert.ok(c.size>=30,`${id} ${tier}: ${c.size}`);
   for(const v of skills[id].variants){const cv=new Set();for(let s=0;s<40;s++)cv.add(generate({skillId:id,tier,variant:v,seed:s}).features.contentKey);// Plaatsverschuiving heeft op tier 1 maar 4 inhoudelijk verschillende gevallen (2 plaatsen × maal/delen).
    assert.ok(cv.size>=(id==='rk.g.042'&&v==='plaatswaarde'&&tier<=2?4:8),`${id} ${tier} ${v}: ${cv.size}`);}
  }
 }
});

test('Context is geen nieuw bewijs: zelfde getallen en handeling geven dezelfde contentKey',t=>{
 let n=0;const kaart=new Map();
 const sleutel=(q)=>{const xs=O.getallen(q.prompt).map(x=>x.replace(SP,''));return q.skillId+'|'+(q.data.operation||q.data.precision||'')+'|'+xs.join(';');};
 for(const [id,vs] of [['rk.g.039',['optellen','aftrekken','context']],['rk.g.038',['afronden']],['rk.g.036',['cijferwaarde']]])
  for(let tier=1;tier<=5;tier++)for(const v of vs)for(let s=0;s<4000;s++){
   const q=generate({skillId:id,tier,variant:v,seed:s}),k=sleutel(q);
   if(kaart.has(k)){if(kaart.get(k).ctx!==q.features.contextComplexity){assert.equal(kaart.get(k).key,q.features.contentKey,k);n++;}}else kaart.set(k,{key:q.features.contentKey,ctx:q.features.contextComplexity});
  }
 assert.ok(n>20,'te weinig paren kaal/context: '+n);t.diagnostic(`kaal-contextparen met gelijke sleutel: ${n}`);
});

test('Getallenlijn: data volgen het 1b-contract, zonder begin, stap of antwoord',()=>{
 for(let tier=1;tier<=5;tier++)for(const v of ['aflezen','stap','plaatsen'])for(let s=0;s<300;s++){
  const q=generate({skillId:'rk.g.037',tier,variant:v,seed:s}),d=publicQuestion(q).data;
  assert.equal(q.presentation,'decimal-numberline');assert.ok(Number.isInteger(d.intervals)&&d.intervals>=4);
  assert.ok(Object.keys(d.labels).length>=2);for(const [i,l] of Object.entries(d.labels)){assert.ok(Number(i)>=0&&Number(i)<=d.intervals);assert.match(String(l),/^\d+(,\d{1,3})?$/);}
  assert.ok(d.marker===null||Number.isInteger(d.marker));assert.equal(typeof d.description,'string');
  for(const l of Object.values(d.labels))assert.ok(d.description.includes(l));
  assert.deepEqual(Object.keys(d).sort(),[...(v==='plaatsen'?['letters','options']:[]),'description','intervals','labels','marker','task'].sort());
  // De bestaande telhulp-formatter van 1b laat deze labels ongemoeid (≤ 3 decimalen, geheel deel < 1000).
  for(const l of Object.values(d.labels))assert.equal(String(l).replace(/\B(?=(\d{3})+(?!\d))/g,' '),l);
 }
});

test('Ongeldige invoer en isolatie: geen activatie in de app; bestaande vaardigheden ongewijzigd',()=>{
 assert.throws(()=>generate({skillId:'rk.g.040',tier:1,seed:1}));
 assert.throws(()=>generate({skillId:'rk.g.036',tier:6,seed:1}));
 assert.throws(()=>generate({skillId:'rk.g.036',tier:1,seed:1.5}));
 assert.throws(()=>generate({skillId:'rk.g.036',tier:1,seed:1,variant:'bestaat-niet'}));
 assert.equal(proposedGeneratorVersion,'2.3.0');assert.equal(actieveVersie,'2.2.0');
 assert.equal(Object.keys(productie).length,28);for(const id of decimalIds)assert.equal(id in productie,false);
 for(const r of decimalRows){assert.equal(r.tiers.length,5);assert.ok(r.variants.length>=2);assert.equal(r.module,'G');assert.deepEqual(r.prerequisites,[]);}
 for(const id of decimalIds)assert.equal(decimalPolicies[id].minStructures,decimalCoverage[id].length);
 const dir=new URL('../../../../site/wiskunde/rekenlab/',import.meta.url);
 const alle=d=>readdirSync(d,{withFileTypes:true}).flatMap(e=>e.isDirectory()?alle(new URL(e.name+'/',d)):[new URL(e.name,d)]);
 for(const f of alle(dir))if(/\.(mjs|js|html)$/.test(f.pathname))assert.equal(readFileSync(f,'utf8').includes('bouwronde2a'),false,f.pathname);
 // Bestaande 28 vaardigheden genereren en controleren nog steeds.
 for(const id of Object.keys(productie))for(let tier=1;tier<=5;tier++){const q=productieGenerate({skillId:id,tier,seed:7});assert.equal(q.skillId,id);}
 // makeDecimalQuestion heeft dezelfde vorm als makeReadingQuestion (1b).
 const raw=makeDecimalQuestion('rk.g.039',3,'optellen',random(12345));
 assert.deepEqual(Object.keys(raw).sort(),['answer','data','features','hint','instruction','patterns','presentation','prompt'].sort());
 assert.ok(Array.isArray(raw.answer.hints)&&typeof raw.answer.explanation==='string');
});
