/* Geen npm-afhankelijkheden. Run vanaf elke map: node .../vlakke-figuren.cjs.
   Het externe orakel leest de gegevens uit de leerlingvraag, niet uit q.a. */
'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict'),cp=require('node:child_process');
const root=path.resolve(__dirname,'../../..'),src=path.join(root,'bronnen/toetslab/src');
function context(engine){
  const warnings=[];const c=vm.createContext({window:{addEventListener(){}},document:{querySelector(){return {}}},localStorage:{getItem(){return null}},console:{warn(...x){warnings.push(x)},error(...x){throw Error(x.join(' '))}}});
  vm.runInContext(engine||fs.readFileSync(path.join(src,'engine.js'),'utf8'),c);
  if(!engine)for(const f of fs.readdirSync(path.join(src,'modellen')).sort())vm.runInContext(fs.readFileSync(path.join(src,'modellen',f),'utf8'),c);
  const oudeBanken=['_beelden.js','stoffen-en-deeltjes.vragen.js','stoffen-en-mengsels.vragen.js','voeding-en-vertering.vragen.js'];
  for(const f of fs.readdirSync(path.join(src,'banken')).filter(f=>f.endsWith('.js')&&(!engine||oudeBanken.includes(f))))vm.runInContext(fs.readFileSync(path.join(src,'banken',f),'utf8'),c);
  return {c,warnings};
}
const {c,warnings}=context(),run=s=>vm.runInContext(s,c),bank=run('TOETSLAB.banken.find(b=>b.id==="vlakke-figuren")');
const json=x=>JSON.parse(JSON.stringify(x)),near=(a,b)=>assert(Math.abs(a-b)<1e-7,`${a} ≠ ${b}`);
const number=s=>Number(s.replace(',','.'));
function oracle(q){
  const v=(q.q.match(/\d+(?:[.,]\d+)?/g)||[]).map(number);
  const [a,b,c,d]=v;
  switch(q.id.slice(3)){
    case 'h01':return 180-a-b;
    case 'h02':return (180-a)/2;
    case 'h03':return 360-a-b-c;
    case 'h04':case 'h05':return 180-a;
    case 'o01':return 2*(a+b);
    case 'o02':return a+b+c;
    case 'o03':case 'o05':return a*b;
    case 'o04':case 'o07':return a*b/2;
    case 'o06':return (a+b)*c/2;
    case 'o08':{ // Straal in halve cm; reken afronden in gehele kwart-centen.
      const radius2=Math.round(a*2),kwartCent=314*radius2**2;
      return Math.floor((kwartCent+2)/4)/100;
    }
    case 's01':return a*b-c*d;
    case 's02':return 2*(a+b);
    case 's03':return a*b+a*c/2;
    case 's04':return a*b-c*d;
    case 'm01':return a/2-b;
    case 'm02':case 'm05':return a/b;
    case 'm03':return a*2/b;
    case 'm04':return a-c;
    case 'k01':return c*b/100;
    case 'k02':return b/a;
    case 'k04':return Math.sqrt(a);
    default:return null;
  }
}
// Metadata en zelfstandige generatie voor elk aangeboden jaar/niveau.
// Losse vragen (bij1, bij2, ...) hebben geen generator en vallen buiten het orakel.
const families=bank.vragen.filter(q=>q.genereer);
assert.equal(families.length,36);
assert.deepEqual(json(families.reduce((s,q)=>(s[q.rtti]=(s[q.rtti]||0)+1,s),{})),{R:8,T1:16,T2:8,I:4});
let generated=0,oracles=0,mutations=0;
for(const t of families){
  assert.equal(t.niv[0],'vmbo-gt');assert([1,2,3].includes(t.moeilijkheid));assert(t.p>0&&t.vaard&&t.ftag);
  const variants=new Set();
  for(const jaar of t.jaren)for(const niv of t.niv)for(let i=0;i<1000;i++){
    const seed=Math.imul(i,2654435761)>>>0;
    const q=c.window.TOETSLAB.genereer(t,seed);generated++;
    assert.equal(q.generatiePogingen,1,`${q.id}/${seed}: terugval verbergt een fout`);assert.equal(q.reserve,false);
    assert(t.valideer(q),`${q.id}/${seed}: validator`);
    assert(run('forKeuze')(q,{jaar,niv,moeilijkheid:t.moeilijkheid}));
    assert.equal(q.generatorVersie,1);assert.equal(q.seed,seed);
    const want=oracle(q);
    if(want!=null){near(q.a,want);oracles++;}
    variants.add(JSON.stringify([q.q,q.geometrie]));
    if(i<20&&jaar===t.jaren[0]){
      const copy=json(q);
      if(['getal','bereken'].includes(q.type))copy.a+=1;
      else if(q.type==='mc')copy.a=(copy.a+1)%copy.opts.length;
      else if(q.type==='mm')copy.a=[4];
      else if(q.type==='jo')copy.rij[0][1]=!copy.rij[0][1];
      else copy.model='Geen geldig antwoordmodel.';
      assert.equal(t.valideer(copy),false,`${q.id}: fout modelantwoord wordt geaccepteerd`);mutations++;
      assert.equal(JSON.stringify(c.window.TOETSLAB.genereer(t,seed)),JSON.stringify(q),'zelfde seed, andere opgave');
    }
  }
  if(['getal','bereken'].includes(t.type))assert(variants.size>=20,`${t.id}: slechts ${variants.size} varianten`);
}
assert.equal(warnings.length,0);
// Alle minimum/maximum-keuzes per opeenvolgende toevalsaanroep (64 patronen).
const rng=c.window.ToetslabMeetkunde.toeval;
for(let mask=0;mask<64;mask++){
  c.window.ToetslabMeetkunde.toeval=()=>{let at=0;const r={int(a,b){return (mask>>((at++)%6))&1?b:a},kies(a){return a[this.int(0,a.length-1)]}};return r;};
  for(const t of families){const q=c.window.TOETSLAB.genereer(t,0);assert.equal(q.generatiePogingen,1,t.id);const expected=oracle(q);if(expected!=null)near(q.a,expected);}
}
c.window.ToetslabMeetkunde.toeval=rng;
for(const t of families.filter(t=>t.type==='bereken')){
  const q=c.window.TOETSLAB.genereer(t,1),bad=json(q);bad.formule[0]=[q.doel,'=','0'];assert.equal(t.valideer(bad),false);
  const badVars=json(q),k=Object.keys(badVars.vars)[0];badVars.vars[k]+=1;assert.equal(t.valideer(badVars),false);
}
// Onafhankelijke objecten: een poging mag nooit een andere poging veranderen.
const t=bank.vragen.find(t=>t.id==='vf-o03'),a=c.window.TOETSLAB.genereer(t,42),b=c.window.TOETSLAB.genereer(t,42);
a.geometrie.punten[0][0]=999;a.vars.l=999;assert.notEqual(b.geometrie.punten[0][0],999);assert.notEqual(b.vars.l,999);
const score=run('score'),good=q=>q.type==='getal'?String(q.a):{f:q.formule[0],in:Object.fromEntries(Object.entries(q.vars).map(([k,v])=>[k,String(v)])),a:String(q.a),e:q.eenheid};
for(const t of families){
  const q=c.window.TOETSLAB.genereer(t,12345);
  if(!['getal','bereken'].includes(q.type))continue;
  const v=good(q);assert.equal(score(q,v).pt,q.p,`${q.id}: eigen antwoord`);
  if(q.type==='getal'){
    assert.equal(score(q,String(q.a).replace('.',',')).pt,q.p);
    assert.equal(score(q,`${q.a*2}/2`).pt,q.p,`${q.id}: equivalente breuk`);
    for(const [u,f] of Object.entries(q.eenheidConversies||{})){
      const converted=String(q.a/f).replace('.',',')+' '+u;
      assert.equal(score(q,converted).pt,q.p,`${q.id}: ${converted}`);
    }
    for(const s of ['', 'abc','1/0','Infinity','NaN','--2','2 cm³','<script>','1'.repeat(121)])assert.equal(score(q,s).pt,0,`${q.id}: ${s}`);
    for(const sign of [-1,1]){
      assert.equal(score(q,String(q.a+sign*q.tol*.99)).pt,q.p,`${q.id}: binnen marge`);
      assert.equal(score(q,String(q.a+sign*q.tol*1.01)).pt,0,`${q.id}: buiten marge`);
    }
  }else{
    const v=good(q),F=q.formule[0],at=F.indexOf('=');
    assert.equal(score(q,{...v,f:[...F.slice(at+1),'=',...F.slice(0,at)]}).pt,q.p);
    for(const [u,f] of Object.entries(q.eenheidConversies))assert.equal(score(q,{...v,a:String(q.a/f),e:u}).pt,q.p);
    assert.equal(score(q,{...v,e:'kg'}).pt,2);
    const k=Object.keys(v.in)[0];assert.equal(score(q,{...v,in:{...v.in,[k]:String(Number(v.in[k])+.01)}}).pt,2);
    assert.equal(score(q,{...v,f:['O','=','0']}).pt,2);
  }
}
const M=c.window.ToetslabMeetkunde,formulaQ=c.window.TOETSLAB.genereer(bank.vragen.find(t=>t.id==='vf-o01'),1);
assert(M.formuleGoed(formulaQ,['O','=','b','×','2','+','l','×','2']));
assert(!M.formuleGoed(formulaQ,['O','=','l','×','b']));
assert(!M.formuleGoed(formulaQ,['O','=','2',':','0']));
const half={a:.5,tol:1e-9,p:1,type:'getal',eenheid:'m',maatinvoer:true,eenheidConversies:{m:1,cm:.01}};
for(const s of ['1/2','2/4','0,5','0.5','+0,5','50 cm','0,5 m'])assert.equal(score(half,s).pt,1,s);
assert.equal(score({...half,a:.0025,eenheid:'m²',eenheidConversies:{'m²':1,'cm²':.0001}},'25 cm^2').pt,1);
// Binaire afronding: binnen/op/buiten een exact voorstelbare tolerantie.
const boundary={...half,a:2,tol:.125};for(const s of ['1.875','2.125'])assert.equal(score(boundary,s).pt,1);assert.equal(score(boundary,'2.125001').pt,0);
// Alle selectiecombinaties inclusief lege pools en de berekenreserve.
c.bank=bank;run(`for(const jaar of [0,2,3,4])for(const moeilijkheid of [0,1,2,3])for(const soort of ['alle','open','gesloten'])for(const n of [10,15,25,9999])for(const ld of [null,...bank.leerdoelen.map(l=>l.id)]){
 const st={niv:'vmbo-gt',jaar,moeilijkheid,soort,n,lds:ld?[ld]:bank.leerdoelen.map(l=>l.id)};
 const qs=pickQuestions(bank,st),pool=bank.vragen.filter(q=>forKeuze(q,st)&&forSoort(q,soort)&&st.lds.includes(q.ld));
 if(qs.length!==Math.min(n,pool.length)||new Set(qs.map(q=>q.id)).size!==qs.length||qs.some(q=>!pool.includes(q)))throw Error('selectiefout');
 const min=Math.min(pool.filter(q=>q.type==='bereken').length,Math.max(2,Math.round(qs.length*.2)));
 if(qs.filter(q=>q.type==='bereken').length<min)throw Error('berekenreserve');
}`);
// Regresseer de oude scorefuncties tegen de ongewijzigde motor op de fasebasis.
const basis=process.env.TOETSLAB_BASIS_ENGINE?fs.readFileSync(process.env.TOETSLAB_BASIS_ENGINE,'utf8'):cp.execFileSync('git',['show','b4b9ed6dbc46f68e154ccaa0bf7fb9a503c3048e:bronnen/toetslab/src/engine.js'],{cwd:root,encoding:'utf8'});
const old=context(basis).c,oldScore=vm.runInContext('score',old);
let regressions=0;
for(const B of run('TOETSLAB.banken.filter(b=>!b.generatief)'))for(const q of B.vragen){
  let v;switch(q.type){case 'mc':v=q.a;break;case 'mm':v=q.a.slice();break;case 'jo':v=Object.fromEntries(q.rij.map((r,i)=>[i,r[1]?'juist':'onjuist']));break;case 'getal':v=String(q.a);break;case 'woord':v=q.a[0];break;case 'koppel':v=Object.fromEntries(q.paren.map((p,i)=>[i,p[1]]));break;case 'volgorde':v=q.items.map((_,i)=>i);break;case 'bereken':v=good(q);break;case 'open':continue;}
  for(const answer of [v,null])assert.deepEqual(json(score(q,answer)),json(oldScore(q,answer)),`${B.id}/${q.id}`);
  assert.equal(score(q,v).pt,q.p||1,`${B.id}/${q.id}: maximale score`);regressions++;
}
console.log(`PASS ${generated} instanties voor alle aangeboden jaren/niveaus; ${oracles} tekstorakels; ${mutations} foutmodellen afgewezen.`);
console.log(`PASS 1.344 filtercombinaties; antwoordmarges, eenheden, formules, determinisme en ${regressions} oude automatisch nagekeken vragen.`);
module.exports={context,oracle,root};
