// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
// Nederlandse getalnamen volgens de Taalunie-regels:
// - aaneen tot en met 'duizend' (tweehonderdvijftigduizend);
// - na 'duizend' een spatie (twaalfduizend zes);
// - 'miljoen' en 'miljard' los (drie miljoen veertigduizend);
// - trema bij -eeën/-ieën (tweeëntwintig, drieëntwintig).
// Losse 'een' krijgt accenten (één) om verwarring met het lidwoord te voorkomen.
// Generatoren vermijden getallen boven 1000 die op precies 'één' eindigen (2001).
const units=['nul','een','twee','drie','vier','vijf','zes','zeven','acht','negen'];
const teens=['tien','elf','twaalf','dertien','veertien','vijftien','zestien','zeventien','achttien','negentien'];
const tens=['','tien','twintig','dertig','veertig','vijftig','zestig','zeventig','tachtig','negentig'];

function below100(n){
 if(n<10)return units[n];
 if(n<20)return teens[n-10];
 const t=Math.floor(n/10),u=n%10;
 if(!u)return tens[t];
 const unit=units[u];
 return unit+(unit.endsWith('e')?'ën':'en')+tens[t];
}
function below1000(n){
 const h=Math.floor(n/100),rest=n%100;
 return (h===0?'':h===1?'honderd':units[h]+'honderd')+(rest?below100(rest):'');
}
export function getalnaam(n){
 if(!Number.isSafeInteger(n)||n<0||n>=1e12)throw Error('Getal buiten bereik voor getalnamen');
 if(n===0)return 'nul';
 if(n===1)return 'één';
 const mld=Math.floor(n/1e9),mln=Math.floor(n/1e6)%1000,dzd=Math.floor(n/1000)%1000,rest=n%1000,parts=[];
 if(mld)parts.push((mld===1?'één':below1000(mld))+' miljard');
 if(mln)parts.push((mln===1?'één':below1000(mln))+' miljoen');
 if(dzd)parts.push(dzd===1?'duizend':below1000(dzd)+'duizend');
 if(rest)parts.push(n>=1000&&rest===1?'één':below1000(rest));
 return parts.join(' ');
}
// Getallen boven 1000 die op precies 1 eindigen, worden niet gegenereerd.
export const veiligeNaam=n=>!(n>1000&&n%1000===1);
