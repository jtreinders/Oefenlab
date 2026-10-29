import {WERELDDATA as DATA} from './beeld/werelddata.mjs';
let raster;
export function klimaatBij([lon,lat]) {
 if(!raster){raster=new Uint8Array(720*360);let i=0;for(let n=0;n<DATA.koppenRLE.length;n+=2){raster.fill(DATA.koppenRLE[n+1],i,i+DATA.koppenRLE[n]);i+=DATA.koppenRLE[n];}}
 const x=Math.max(0,Math.min(719,Math.floor((lon+180)*2))),y=Math.max(0,Math.min(359,Math.floor((90-lat)*2)));
 return DATA.typen[raster[y*720+x]]||null;
}
export function neerslagBij([lon,lat]) {
 const x=Math.max(0,Math.min(143,Math.floor((lon+180)/2.5))),y=Math.max(0,Math.min(71,Math.floor((90-lat)/2.5)));
 return DATA.regen[y][x];
}
export const REGENKLEUREN=DATA.regenKleuren;
