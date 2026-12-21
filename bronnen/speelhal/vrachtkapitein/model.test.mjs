import test from 'node:test';
import assert from 'node:assert/strict';
import {newGame,view,act,PLANETS,GOODS} from '../../../site/speelhal/vrachtkapitein/model.js';
const fresh=()=>newGame({seed:321,goal:100000});
const go=(s,t,opts={})=>assert.equal(act(s,{type:t,...opts}).ok,true,t);
test('7 independent markets and exactly six AI firms',()=>{
 const s=fresh(),v=view(s);
 assert.equal(PLANETS.length,7);assert.equal(v.ranking.length,7);
 assert.equal(v.market.length,GOODS.length);assert.equal(v.supply.length,7);
 assert.equal(v.routes.length,6);
 assert.ok(new Set(v.supply.map(q=>q.prices.map(g=>g.price).join(','))).size>5);
});
test('trade debits cash, validates bounds and can undo once',()=>{
 const s=fresh(),v=view(s),{id,price,available}=v.market[0];
 go(s,'buy',{id,qty:3});assert.equal(view(s).player.cash,3250-3*price);
 assert.equal(view(s).market[0].available,available-3);
 assert.equal(act(s,{type:'buy',id,qty:999}).ok,false);
 assert.equal(view(s).canUndo,true);
 go(s,'undo');assert.equal(view(s).player.cash,3250);assert.equal(view(s).canUndo,false);
 go(s,'buy',{id,qty:3});go(s,'sell',{id,qty:2});assert.equal(view(s).market[0].owned,1);
 go(s,'undo');assert.equal(view(s).market[0].owned,3);
});
test('weekly travel charges fuel, wages, loans, pays tickets and resets coverage',()=>{
 const s=fresh(),v=view(s),r=v.routes[0];go(s,'deposit',{amount:200});go(s,'privateBorrow',{amount:800});
 go(s,'insurance');go(s,'adsPassengers',{amount:24});
 const r2=view(s).routes[0];assert.ok(r2.passengers>=r.passengers);
 go(s,'travel',{id:r.id});const final=view(s);
 assert.equal(final.week,2);assert.equal(final.player.fuel,v.player.fuel-r.fuel);
 assert.equal(final.player.savings,202);assert.equal(final.player.debt,1242);assert.equal(final.player.privateDebt,854);
 assert.equal(final.player.insurance,false);assert.equal(final.player.adsPassengers,0);
 assert.equal(final.player.planet,r.id);assert.equal(final.history.length,1);
});
test('share purchase capacity, commission, local stock and once per week',()=>{
 const s=fresh();go(s,'buyShares',{amount:3});assert.equal(view(s).stock.shares,3);
 assert.equal(view(s).player.cash,3113);assert.equal(act(s,{type:'buyShares',amount:3}).ok,false);
 go(s,'sellShares',{amount:1});assert.equal(view(s).stock.shares,2);
});
test('facilities and inventory offers are actionable',()=>{
 const s=fresh();
 s.auction={type:'facility',name:'Hal',planet:'porto',fee:84,minimum:1400};
 go(s,'bid',{amount:2200});assert.equal(view(s).facilities.porto.owner,'Kapitein 1');
 s.facilities.porto.revenue=600;go(s,'collect');assert.equal(view(s).player.cash,1650);
 s.warehouseOffer={capacity:31,price:200};go(s,'buyWarehouse');
 go(s,'buy',{id:GOODS[0].id,qty:3});go(s,'store',{id:GOODS[0].id,qty:2});
 assert.equal(view(s).player.warehouseUsed,2);go(s,'retrieve',{id:GOODS[0].id,qty:1});
 assert.equal(view(s).market[0].stored,1);assert.equal(view(s).market[0].owned,2);
});
test('hot seat advances a week only after both captains travel and saves deterministically',()=>{
 const s=newGame({seed:33,players:['Noor','Ari'],goal:100000});
 go(s,'travel',{id:'alba'});assert.equal(view(s).week,1);assert.equal(view(s).player.name,'Ari');
 const saved=JSON.parse(JSON.stringify(s));
 go(s,'travel',{id:'neri'});go(saved,'travel',{id:'neri'});
 assert.deepEqual(view(s),view(saved));assert.equal(view(s).week,2);assert.equal(view(s).player.name,'Noor');
});
test('credit limit can end a run after compounding',()=>{
 const s=fresh();go(s,'borrow',{amount:6000});go(s,'travel',{id:'alba'});
 assert.equal(view(s).player.done,true);assert.equal(view(s).ended,true);
 assert.equal(act(s,{type:'undo'}).ok,false);
});
