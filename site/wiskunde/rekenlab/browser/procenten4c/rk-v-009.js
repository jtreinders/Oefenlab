// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import {meerkeuze,finish} from './gemeenschappelijk.js';
export const structures=['verzameling','inhoud'];
export const meta={id:'rk.v.009',label:'Procent als honderdste begrijpen',variants:['basis','duiden'],tiers:['heel-en-half','honderdveld-en-complement','concurrerende-bases','groepen-zonder-veld','meer-dan-een-geheel'],priorKnowledge:['geheel en deel herkennen']};
export function make(t,v,r,c,structure){
 const s=structure??structures[r(0,1)],name=s==='verzameling'?(c?'een doos fiches':'een zak knikkers'):(c?'een kan sap':'een vat water');
 const p=[50,r(1,9)*10,r(1,19)*5,r(1,7)*12.5,r(9,15)*12.5][t-1],base=[60,80,120,140,160,180][r(0,5)];
 const pt=String(p).replace('.',',');
 const baseText=`${base} ${s==='verzameling'?'stuks':'liter'}`,relation=p<100?'minder dan':p===100?'evenveel als':'meer dan';
 const complement=t===2&&v==='duiden';
 const correct=complement?`Het overige deel is ${100-p} honderdsten van hetzelfde geheel.`:v==='basis'?`100% is ${name} van ${baseText}.`:`${pt}% betekent ${pt} honderdsten van het genoemde geheel; dat is ${relation} één geheel.`;
 const wrong=v==='basis'?[{label:'100% is altijd 100 stuks of 100 liter.',code:'factor-honderd'},{label:`100% is alleen het deel van ${pt}%.`,code:'basis-verwisseld'}]:[{label:`${pt}% betekent ${pt} hele gehelen.`,code:'factor-honderd'},{label:`${pt}% verandert de grootte van de basis van 100%.`,code:'betekenis'}];
 const q=meerkeuze(r,{label:correct},wrong);
 const detail=t===2?`Een honderdveld toont 100 gelijke vakjes; ${pt} vakjes zijn gekleurd. De andere vakjes vormen het overige deel.`:t===3?`Een andere voorraad telt ${base+40}. Die voorraad is niet de referentie.`:t===4?'De voorraad heeft een rode en een blauwe groep. Beide groepen samen vormen de referentie.':t===5?'Het beschreven aandeel mag groter zijn dan de referentie.':'De hele voorraad is de referentie.';
 return finish({...q,prompt:`De referentie is ${name} van ${baseText}. ${detail} We beschrijven ${pt}% van die referentie. ${v==='basis'?'Welke hoeveelheid stelt 100% voor?':complement?'Welke betekenis van het overige deel klopt?':'Welke betekenis klopt?'} Gebruik geen berekening van de hoeveelheid van het deel.`},meta.id,t,v,s,`${base}:${pt}`,['Zoek eerst het genoemde geheel. Dat stelt 100% voor.','Eén procent is één van honderd gelijke delen van diezelfde basis.',`Vergelijk ${pt} met 100. De basis verandert niet als het aandeel groter wordt.`],`${correct} Procent betekent per honderd. De referentie blijft ${baseText}; een ander aandeel of een andere voorraad verandert die basis niet.`);
}
