import {catalog,product} from '../../../site/wiskunde/rekenhuis/config.mjs';
for(const [id,basis,name] of [['gaming-bed','bed','Gamingbed'],['gaming-rug','rug','Gamingkleed']]){
 if(!product(id)){const m=product(basis);catalog.push(Object.freeze({...m,id,name,style:'hardcore-gaming',price:0}));}
}
export const gameProefCatalogus=true;
