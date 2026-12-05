import test from 'node:test';
import assert from 'node:assert/strict';
import {reeksModel,maakSamenvatting} from '../../site/rekenen/rekenreeks.js';
import {newGame,exportGame,importGame,KEY} from '../../site/wiskunde/rekenhuis/storage.mjs';
import {validateResult} from '../../site/wiskunde/rekenhuis/results.mjs';
import {receiveResult} from '../../site/wiskunde/rekenhuis/transactions.mjs';
const store=()=>{
 const map=new Map([[KEY,exportGame(newGame())]]);
 return {getItem:k=>map.get(k)??null,setItem:(k,v)=>map.set(k,v)};
};
const locks=()=>{
 const queues=new Map();
 return {request(key,options,call){
  assert.equal(options.mode,'exclusive');
  const next=(queues.get(key)??Promise.resolve()).then(call);queues.set(key,next.catch(()=>{}));return next;
 }};
};
const skill={delen:'rk.g.014',meten:'rk.m.001',grafieken:'rk.b.005',tafels:'rk.g.012','optellen-aftrekken':'rk.g.008'};
function setup(){
 const storage=store(), lock=locks();let i=0;
 const opt={storage,locks:lock,maakId:()=>`test-rekenreeks-${++i}`,verzend:async s=>(await receiveResult(storage,s,{locks:lock})).result};
 return {storage,opt,game:()=>importGame(storage.getItem(KEY))};
}

test('vijf routes gebruiken het echte Rekenhuis-contract: negen niet, tien wel, geen beheersing',async()=>{
 for(const route of Object.keys(skill)){
  const {opt,game}=setup(),m=reeksModel(route,opt);
  for(let i=0;i<9;i++)await m.voegToe(skill[route],true,'vraag-'+i);
  assert.equal(m.lees().actief.antwoorden.length,9,route);
  await m.lever();assert.equal(game().earnedCoins,0,route);
  const reopened=reeksModel(route,opt);
  assert.equal((await reopened.voegToe(skill[route],true,'vraag-0')).geteld,false);
  await reopened.voegToe(skill[route],true,'vraag-9');await reopened.lever();
  const g=game();assert.equal(g.earnedCoins,30);assert.equal(g.receipts.length,1);
  assert.equal(g.mastered.length,0);assert.equal(g.progression.entries[0].evidence.length,0);
  assert.equal(reopened.lees().laatste,30);
 }
});
test('opslag, time-out na toekenning, herladen en opnieuw indienen blijven eenmalig',async()=>{
 const {opt,game}=setup(), orig=opt.verzend, sent=[];
 const eerste=reeksModel('delen',{...opt,verzend:async r=>{sent.push(r);await orig(r);throw Error('Bevestiging weg');}});
 for(let i=0;i<10;i++)await eerste.voegToe(skill.delen,i!==2);
 const id=eerste.lees().wachtend[0].id;
 await assert.rejects(eerste.lever(),/Bevestiging weg/);
 assert.equal(game().earnedCoins,23);assert.equal(eerste.lees().wachtend[0].id,id);
 const anderTab=reeksModel('delen',{...opt,verzend:async r=>{sent.push(r);const p=await orig(r);assert.equal(p.alreadyProcessed,true);return p;}});
 await anderTab.lever();assert.equal(game().receipts.length,1);assert.equal(game().earnedCoins,23);
 assert.equal(anderTab.lees().wachtend.length,0);
 assert.deepEqual(sent[0],sent[1]);await anderTab.lever();assert.equal(sent.length,2);
});
test('twee tabbladen tellen hetzelfde kaart-ID maar één keer en bewaren geen onvolledige beloning',async()=>{
 const {opt,game}=setup(),a=reeksModel('meten',opt),b=reeksModel('meten',opt);
 const out=await Promise.all([a.voegToe(skill.meten,true,'m1'),b.voegToe(skill.meten,true,'m1')]);
 assert.deepEqual(out.map(r=>r.geteld),[true,false]);
 await assert.rejects(a.voegToe(skill.tafels,true,'x'),/Ongeldige/);
 await a.lever();assert.equal(a.lees().actief.antwoorden.length,1);assert.equal(game().earnedCoins,0);
});
test('onbetrouwbare opslag mag geen rekenhuisuitbetaling starten',async()=>{
 const {opt,game}=setup();
 const broken=reeksModel('delen',{...opt,storage:{getItem:()=>null,setItem(){throw Error('opslag dicht');}}});
 await assert.rejects(broken.voegToe(skill.delen,true),/opslag dicht/);await broken.lever();assert.equal(game().earnedCoins,0);
 const unlocked=reeksModel('delen',{...opt,locks:null});
 await assert.rejects(unlocked.voegToe(skill.delen,true),/Opslagbeveiliging/);assert.equal(game().earnedCoins,0);
});
test('samenvatting onderscheidt fout antwoord van goede correctie en claimt geen beheersing',()=>{
 const antwoorden=Array.from({length:10},(_,i)=>({skillId:skill.delen,correct:i!==2}));
 const s=validateResult(maakSamenvatting('test-contract',antwoorden));
 assert.equal(s.results[2].correct,false);assert.equal(s.allTenCorrect,false);assert.equal(s.firstMasteredSkills.length,0);
 assert.throws(()=>maakSamenvatting('test-contract',antwoorden.slice(0,9)),/tien/);
});
