/** Gedeelde proeflogica voor meubilering per stijl, zonder koppeling met gebruikerssaldo. */
const kinds=new Set(['window','decor','outdoor-border','floor-finish','wall-finish']);
export function newFinishShop(items,balance){
 if(!Number.isSafeInteger(balance)||balance<0)throw new RangeError('Ongeldig proefsaldo');
 const offers=new Map();
 for(const x of items){
  if(typeof x.id!=='string'||!x.id||offers.has(x.id)||!kinds.has(x.kind)||
     !Number.isSafeInteger(x.price)||x.price<1||x.rotatable!==false||
     (x.kind!=='decor'&&(typeof x.slot!=='string'||!x.slot)))throw new TypeError('Ongeldig stijlartikel');
  offers.set(x.id,Object.freeze({...x}));
 }
 return {balance,offers,owned:new Set(),fixedSlots:new Map()};
}
export const ownsFinish=(s,id)=>s.owned.has(id);
export function buyFinish(s,id){
 const item=s.offers.get(id);
 if(!item)return {ok:false,reason:'Dit artikel hoort niet bij deze stijl.'};
 if(s.owned.has(id))return {ok:false,reason:'Dit artikel is al gekocht.'};
 if(item.slot!==null&&item.slot!==undefined&&s.fixedSlots.has(item.slot))return {ok:false,reason:'Deze vaste plek is al in gebruik.'};
 if(s.balance<item.price)return {ok:false,reason:'Je hebt te weinig proefmunten.'};
 s.balance-=item.price;s.owned.add(id);
 if(item.slot!==null&&item.slot!==undefined)s.fixedSlots.set(item.slot,id);
 return {ok:true,item};
}
