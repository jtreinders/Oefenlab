// Gegenereerd door bronnen/rekenhuis/bouw-browser.py; wijzig de .mjs-bron.
import {product,rules} from './config.js';
import {building} from './config.js';
import {build} from './house.js';
export function buy(state,id,instanceId=crypto.randomUUID(),options={}) {
 if(Object.hasOwn(building,id))return build(state,id,{...options,projectId:instanceId});
 const item=product(id),booster=rules.boosters[id],price=item?.price??booster?.price;
 if(item?.kind==='project')throw Error('Kies dit bouwproject via het landgoedpaneel.');
 if(item?.finish&&state.inventory.some(i=>i.catalogId===id))throw Error('Deze afwerking is al van jou.');
 if(price===undefined)throw Error('Onbekend product.');
 if(state.coins<price)throw Error('Je hebt nog niet genoeg munten.');
 if(item && state.inventory.some(i=>i.id===instanceId))throw Error('Dit voorwerp bestaat al.');
 if(item && state.inventory.length>=1000)throw Error('De proefinventaris is vol.');
 state.coins-=price;state.spentCoins+=price;
 if(item)state.inventory.push({id:instanceId,catalogId:id,placement:null});
 else state.boosters.stock[id]=(state.boosters.stock[id]||0)+1;
 return instanceId;
}
