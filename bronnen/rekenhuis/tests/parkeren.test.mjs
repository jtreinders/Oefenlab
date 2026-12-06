import {test} from 'node:test';
import {renderEstate} from '../../../site/wiskunde/rekenhuis/estate-renderer.mjs';
import assert from 'node:assert/strict';
import {newGame,exportGame,importGame,validateGame,KEY} from '../../../site/wiskunde/rekenhuis/storage.mjs';
import {buy} from '../../../site/wiskunde/rekenhuis/shop.mjs';
import {reward} from '../../../site/wiskunde/rekenhuis/rewards.mjs';
import {simulate} from '../../../site/wiskunde/rekenhuis/results.mjs';
import {fitsOutdoor,placeOutdoor,storeOutdoor} from '../../../site/wiskunde/rekenhuis/estate.mjs';
import {driveway,exitCar,parkCar,parkingCar,stageCar,validateParking} from '../../../site/wiskunde/rekenhuis/parkeren.mjs';
import {mergeRewardHistory,updateGame} from '../../../site/wiskunde/rekenhuis/transactions.mjs';
import {product} from '../../../site/wiskunde/rekenhuis/config.mjs';
const types=['blue','mini','golf','porsche','f40'].map(id=>'estate-car-'+id);
const expectSame=(before,s)=>assert.equal(JSON.stringify(s),before);
const failure=(s,fn,re)=>{const a=JSON.stringify(s);assert.throws(fn,re);expectSame(a,s);};
const item=(s,id)=>s.inventory.find(i=>i.id===id);
const value=s=>[s.coins,s.earnedCoins,s.spentCoins,JSON.stringify(s.boosters),JSON.stringify(s.receipts),s.inventory.map(i=>i.id).join(',')];
function fixture(rotation=0){
 const s=newGame();
 const purchases=[['estate-garage','g'],['estate-garage','g2'],...types.map((id,i)=>[id,'c'+i]),['garden-bench','block']];
 const total=purchases.reduce((v,[p])=>v+product(p).price,0);
 while(s.coins<total)reward(s,simulate({relation:'above',correct:10}));
 for(const [p,id] of purchases)buy(s,p,id);
 placeOutdoor(s,'g',12,6,rotation);
 placeOutdoor(s,'g2',7,13,0);
 return s;
}
test('parkeren: vijf eigen auto’s passen in vier oriëntaties en kosten niets',()=>{
 for(let r=0;r<4;r++){
  const s=fixture(r),balance=value(s);
  for(let i=0;i<types.length;i++){
   const car='c'+i;
   stageCar(s,'g',car);
   assert.deepEqual(item(s,car).placement,driveway(s,'g'));
   // Motorbezetting kent de garage, en accepteert deze fysieke overlap niet.
   assert.equal(fitsOutdoor(s,item(s,car),13,7,r),false);
   parkCar(s,'g',car);
   assert.equal(item(s,car).placement,null);assert.equal(parkingCar(s,'g'),car);
   validateGame(s);assert.deepEqual(value(s),balance);
   exitCar(s,'g');
   assert.deepEqual(item(s,car).placement,driveway(s,'g'));
   assert.equal(parkingCar(s,'g'),null);
   storeOutdoor(s,car);assert.deepEqual(value(s),balance);
  }
 }
});
test('parkeren: geen onbezet bezit, tweede plaatsing of beweging van een bezette garage',()=>{
 const s=fixture(),balance=value(s);
 failure(s,()=>stageCar(s,'g','vreemd'),/van jou/);
 failure(s,()=>stageCar(s,'g','block'),/van jou/);
 failure(s,()=>stageCar(s,'vreemde-garage','c0'),/eigen garage/);
 failure(s,()=>parkCar(s,'g','c0'),/recht op de oprit/);
 stageCar(s,'g','c0');parkCar(s,'g','c0');
 failure(s,()=>parkCar(s,'g','c1'),/garage is bezet/);
 failure(s,()=>stageCar(s,'g2','c0'),/al in een garage/);
 failure(s,()=>placeOutdoor(s,'g',12,6,1),/Rijd eerst uit/);
 failure(s,()=>storeOutdoor(s,'g'),/Rijd eerst uit/);
 failure(s,()=>placeOutdoor(s,'c0',15,15,0),/Rijd eerst uit/);
 failure(s,()=>storeOutdoor(s,'c0'),/Rijd eerst uit/);
 assert.deepEqual(value(s),balance);validateGame(s);
});
test('parkeren: route blijft vrij verklaard door de bestaande botsingscontrole en kavelgrenzen',()=>{
 const s=fixture();
 stageCar(s,'g','c0');parkCar(s,'g','c0');
 const e=driveway(s,'g');placeOutdoor(s,'block',e.x,e.y,0);
 failure(s,()=>exitCar(s,'g'),/uitrit is geblokkeerd/);
 storeOutdoor(s,'block');exitCar(s,'g');
 assert.deepEqual(item(s,'c0').placement,e);
 storeOutdoor(s,'c0');placeOutdoor(s,'g',16,6,1);
 failure(s,()=>stageCar(s,'g','c0'),/buiten je landgoed/);
});
test('parkeren: bestaande saves zonder veld blijven leesbaar, herstel geeft geen dubbele auto of munten',()=>{
 const s=fixture();
 stageCar(s,'g','c0');
 const old=importGame(exportGame(s));assert.equal(Object.hasOwn(old.estate,'parking'),false);
 parkCar(s,'g','c0');
 const backed=importGame(exportGame(s));
 assert.equal(parkingCar(backed,'g'),'c0');
 const restoreOld=mergeRewardHistory(old,backed);
 assert.deepEqual(value(restoreOld),value(backed));
 assert.equal(parkingCar(restoreOld,'g'),null);
 assert.deepEqual(item(restoreOld,'c0').placement,driveway(restoreOld,'g'));
 const restoreParked=mergeRewardHistory(backed,old);
 assert.equal(parkingCar(restoreParked,'g'),'c0'); assert.equal(item(restoreParked,'c0').placement,null);
 const beforeBuy=newGame();beforeBuy.profile.id=s.profile.id;
 // Import vertraagt geen huidige eigendommen: nieuwe aankopen blijven opgeborgen,
 // maar een parkeerverband uit een latere indeling wordt niet naar de oude gekopieerd.
 const restoredBeginning=mergeRewardHistory(beforeBuy,s);
 assert.equal(restoredBeginning.inventory.length,s.inventory.length);
 assert.ok(restoredBeginning.inventory.every(i=>i.placement===null));
 assert.equal(parkingCar(restoredBeginning,'g'),null);
 for(const make of [
  n=>{n.estate.parking=null;},n=>{n.estate.parking.push(n.estate.parking[0]);},
  n=>{n.estate.parking[0].garageId='onbekend';},n=>{n.estate.parking[0].carId='block';},
  n=>{n.estate.parking[0].foo=true;},n=>{item(n,'g').placement=null;},
  n=>{item(n,'c0').placement=driveway(n,'g');}
 ]){
  const n=structuredClone(backed);make(n);assert.throws(()=>importGame(JSON.stringify(n)));
 }
});
test('parkeren: twee tabbladen krijgen geen dubbele mutatie en de laatste transactiestand blijft intact',async()=>{
 const s=fixture();stageCar(s,'g','c0');
 let raw=exportGame(s),start=raw,writes=0,tail=Promise.resolve();
 const storage={getItem:k=>{assert.equal(k,KEY);return raw;},setItem:(k,v)=>{assert.equal(k,KEY);raw=v;writes++;}};
 const locks={request:(key,option,handler)=>{const turn=tail.then(handler);tail=turn.catch(()=>{});return turn;}};
 const fn=()=>updateGame(storage,next=>{parkCar(next,'g','c0');return {result:true};},{locks,expected:start});
 const [first,second]=await Promise.allSettled([fn(),fn()]);
 assert.equal(first.status,'fulfilled');assert.equal(second.status,'rejected');assert.match(second.reason.message,/ander tabblad/);
 assert.equal(writes,1);
 const parked=importGame(raw);assert.equal(parkingCar(parked,'g'),'c0');assert.deepEqual(value(parked),value(s));
 const next=await updateGame(storage,state=>{exitCar(state,'g');return {result:true};},{locks,expected:raw});
 assert.equal(next.result,true);assert.equal(writes,2);
 assert.equal(parkingCar(next.state,'g'),null);
 assert.deepEqual(item(next.state,'c0').placement,driveway(next.state,'g'));
 assert.deepEqual(value(next.state),value(s));
});
test('parkeren: bouwen over een bezette uitrit wordt niet opgeslagen',async()=>{
 const s=fixture();
 placeOutdoor(s,'g',0,11,2);stageCar(s,'g','c0');parkCar(s,'g','c0');
 while(s.coins<800)reward(s,simulate({relation:'above',correct:10}));
 const start=exportGame(s);let raw=start,writes=0;
 const storage={getItem:()=>raw,setItem:(key,v)=>{raw=v;writes++;}};
 const locks={request:(key,option,handler)=>handler()};
 await assert.rejects(updateGame(storage,next=>({
  result:buy(next,'small','kamer-bij-uitrit',{anchorId:'room-1',direction:'south',connection:'door'})
 }),{locks,expected:raw}),/uitrit van een bezette garage/);
 assert.equal(raw,start);assert.equal(writes,0);
 assert.equal(parkingCar(importGame(raw),'g'),'c0');
});
test('parkeren: landgoed toont de bezette garage zonder een dubbel buitenbeeld van de auto',()=>{
 const s=fixture(),attrs=new Map();
 const svg={innerHTML:'',setAttribute:(k,v)=>attrs.set(k,v)};
 const old=globalThis.document;globalThis.document={activeElement:null,hidden:false};
 const draw=()=>renderEstate(svg,s,{camera:{x:0,y:0,zoom:1},selected:'g'});
 try{
  stageCar(s,'g','c0');draw();
  assert.ok(attrs.has('viewBox'));
  assert.match(svg.innerHTML,/data-instance="c0"/);
  assert.match(svg.innerHTML,/data-instance="g" data-catalog="estate-garage"/);
  parkCar(s,'g','c0');draw();
  assert.match(svg.innerHTML,/data-garage-bezet="true" data-instance="g"/);
  assert.match(svg.innerHTML,/Kies voor parkeerbediening/);
  assert.doesNotMatch(svg.innerHTML,/data-instance="c0"/);
  assert.doesNotMatch(svg.innerHTML,/class="tile grid-visible/);
 }finally{if(old===undefined)delete globalThis.document;else globalThis.document=old;}
});
