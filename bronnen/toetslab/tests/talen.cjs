/* Snelle inhoud-/nakijkcontrole van de 120 vaste taalvragen (zonder de later toegevoegde bij-vragen). Geen npm. */
'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const src=path.resolve(__dirname,'../src'),reference=require('./talen-antwoorden.cjs');
function context(engine){const c=vm.createContext({window:{addEventListener(){}},document:{querySelector(){return {}}},localStorage:{getItem(){return null}},console});
 vm.runInContext(engine||fs.readFileSync(src+'/engine.js','utf8'),c);
 for(const f of fs.readdirSync(src+'/modellen').sort())vm.runInContext(fs.readFileSync(src+'/modellen/'+f,'utf8'),c);
 for(const f of fs.readdirSync(src+'/banken').filter(f=>f.endsWith('.js')))vm.runInContext(fs.readFileSync(src+'/banken/'+f,'utf8'),c);return c;}
const c=context(),run=s=>vm.runInContext(s,c),score=run('score'),banks=c.window.TOETSLAB.banken,types=new Set();let cases=0,questions=0,filters=0;
const copy=x=>JSON.parse(JSON.stringify(x));
function check(q,v,expected,label){cases++;const snapshot=JSON.stringify([q,v]);assert.equal(score(q,v).pt,expected,q.id+' '+label);assert.equal(JSON.stringify([q,v]),snapshot,'nakijken muteert '+q.id);}
function full(q,ref){if(q.type==='mc'){assert(q.opts.includes(ref),q.id+' referentietekst ontbreekt');assert.equal(q.opts[q.a],ref,q.id+' antwoordmodel');return q.opts.indexOf(ref);}
 if(q.type==='koppel'){assert.deepEqual(Object.fromEntries(copy(q.paren)),ref,q.id+' koppels');return Object.fromEntries(q.paren.map(([left],i)=>[i,ref[left]]));}
 if(q.type==='volgorde'){assert.deepEqual(copy(q.items),ref,q.id+' volgorde');return ref.map((_,i)=>i);}
 assert.equal(q.exact,'taal');assert(q.a.includes(ref),q.id+' referentie');return ref;}
for(const [id,refs] of Object.entries(reference)){const b=banks.find(b=>b.id===id),vast=b.vragen.filter(q=>!q.id.startsWith('bij'));assert(b&&b.jaarKeuze&&!b.generatief);assert.equal(vast.length,40);assert.equal(refs.length,40);
 assert.equal(new Set(b.vragen.map(q=>q.id)).size,b.vragen.length);assert.equal(b.niveaus[0],'vmbo-gt');assert.equal(vast.filter(q=>q.jaren[0]===1).length,20);assert.equal(vast.filter(q=>q.jaren[0]===2).length,20);
 // Later toegevoegde vragen (bij1, bij2, ...) hebben geen vaste referentie, wel een leerjaar en een tip.
 for(const q of b.vragen)assert(q.jaren.length===1&&b.foutsoorten[q.ftag]?.tip,q.id);
 for(const [i,q] of vast.entries()){questions++;types.add(q.type);assert.equal(q.p,q.type==='koppel'?q.paren.length:1);assert(b.leerdoelen.some(l=>l.id===q.ld));assert(b.foutsoorten[q.ftag]?.tip);assert(q.uitleg.length>15);assert(['R','T1','T2','I'].includes(q.rtti));assert.equal(q.vaard,'kennen');const v=full(q,refs[i]);
  check(q,v,q.p,'referentie');check(q,null,0,'leeg');
  if(q.type==='woord'){
   for(const a of q.a){check(q,a,q.p,'expliciet alternatief');check(q,'  '+a+'  ',q.p,'randspaties');check(q,a.normalize('NFD'),q.p,'Unicode');}
   for(const bad of ['','onjuist','<script>','Infinity',refs[i]+'x'])check(q,bad,0,'fout/ongeldig');
   if(q.hoofdletters)check(q,refs[i].toLowerCase(),0,'hoofdletter verplicht');else check(q,refs[i].toUpperCase(),q.p,'hoofdlettervrij');
  }else if(q.type==='mc'){for(let a=0;a<q.opts.length;a++)check(q,a,a===v?q.p:0,'alle keuzes');check(q,-1,0,'ongeldig');}
  else if(q.type==='koppel'){const partial={...v,0:'fout'};check(q,partial,q.p-1,'deelpunten');check(q,{},0,'leeg object');check(q,Object.fromEntries(q.paren.map((_,i)=>[i,'fout'])),0,'alles fout');}
  else{const partial=v.slice();[partial[0],partial[1]]=[partial[1],partial[0]];check(q,partial,.5,'deelvolgorde');check(q,[],0,'leeg');check(q,[0],0,'onvolledig');check(q,v.map(()=>0),0,'duplicaat');}
 }
 for(const jaar of [0,1,2])for(const soort of ['alle','open','gesloten'])for(const n of [10,15,25,9999])for(const ld of [null,...b.leerdoelen.map(l=>l.id)]){
  const st={niv:'vmbo-gt',jaar,soort,n,lds:ld?[ld]:b.leerdoelen.map(l=>l.id)},pool=b.vragen.filter(q=>(!jaar||q.jaren.includes(jaar))&&st.lds.includes(q.ld)&&(soort==='alle'||(soort==='open'?q.type==='woord':q.type!=='woord'))),actual=run('pickQuestions')(b,st);
  assert.equal(actual.length,Math.min(n,pool.length));assert.equal(new Set(actual.map(q=>q.id)).size,actual.length);assert(actual.every(q=>pool.includes(q)));filters++;
 }
}
assert.deepEqual([...types].sort(),['koppel','mc','volgorde','woord']);
const find=id=>banks.flatMap(b=>b.vragen).find(q=>q.id===id);
for(const [id,bad] of [['fr18','ecole'],['fr19','frere'],['fr08','à'],['de17','Fruhstuck'],['de17','Frühstuck'],['de22','fahrst'],['de25','mussen'],['nl34','gebeurdt'],['nl26','vind']])check(find(id),bad,0,'spellinggrens');
check(find('fr30'),'n’aime',1,'typografische apostrof');check(find('fr16'),'deslivres',0,'woordgrens');check(find('fr39'),'temps    libre',1,'meerdere spaties');
check(find('nl15'),'Morgen begint de les',0,'punt verplicht');check(find('de17'),'FrühStück',0,'hoofdletter middenin');
// Volledige oude-bank/scorercontracten vergelijken met de main-motor vóór deze uitbreiding.
const oldEngine=process.env.TOETSLAB_TALEN_BASIS_ENGINE&&fs.readFileSync(process.env.TOETSLAB_TALEN_BASIS_ENGINE,'utf8');let legacy=0;
if(oldEngine){const old=context(oldEngine),oldScore=vm.runInContext('score',old);
 for(const b of banks.filter(b=>!b.generatief&&!reference[b.id]))for(const q of b.vragen){let v;
 switch(q.type){case 'mc':v=q.a;break;case 'mm':v=q.a.slice();break;case 'jo':v=Object.fromEntries(q.rij.map((r,i)=>[i,r[1]?'juist':'onjuist']));break;case 'getal':v=String(q.a);break;case 'woord':v=q.a[0];break;case 'koppel':v=Object.fromEntries(q.paren.map((p,i)=>[i,p[1]]));break;case 'volgorde':v=q.items.map((_,i)=>i);break;case 'bereken':v={f:q.formule[0],in:Object.fromEntries(Object.entries(q.vars).map(([k,x])=>[k,String(x)])),a:String(q.a),e:q.eenheid};break;case 'open':continue;default:throw Error(q.type);}
 for(const answer of [v,null])assert.deepEqual(copy(score(q,answer)),copy(oldScore(q,answer)),b.id+'/'+q.id);legacy++;
 }
}
console.log(`PASS ${questions} redactionele referenties, ${cases} beoordelingsgevallen, ${filters} filters; ${legacy} oude scorecontracten.`);
module.exports={context,full,reference};
