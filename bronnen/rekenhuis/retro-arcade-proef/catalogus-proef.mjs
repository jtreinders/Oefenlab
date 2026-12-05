import {catalog,product} from '../../../site/wiskunde/rekenhuis/config.mjs';

// Alleen dit afgeschermde document registreert proef-ID's. Geen productie-economie of saves.
export const proefCatalogus={
 arcade:{id:'retro-proef-arcade',name:'Arcadekast',width:1,depth:1,height:93,layer:'furniture',basis:'gaming-pc'},
 kruk:{id:'retro-proef-kruk',name:'Arcadekruk',width:1,depth:1,height:38,layer:'furniture',basis:'chair'},
 stelling:{id:'retro-proef-stelling',name:'Open stellingkast',width:1,depth:1,height:104,layer:'furniture',basis:'cabinet'},
 plank:{id:'retro-proef-plank',name:'Dubbele wandplank',width:2,depth:1,height:110,layer:'wall',basis:'wall-art'},
 voetstuk:{id:'retro-proef-voetstuk',name:'Tulpenvoet met plant',width:1,depth:1,height:52,layer:'furniture',basis:'plant'}
};
for(const spec of Object.values(proefCatalogus)) if(!product(spec.id)){
 const base=product(spec.basis);
 catalog.push(Object.freeze({...base,...spec,style:'retro',price:0,locations:['indoor'],
  rotations:spec.layer==='wall'?[0,3]:[0,1,2,3],visual:{...base.visual,animation:null}
 }));
}
