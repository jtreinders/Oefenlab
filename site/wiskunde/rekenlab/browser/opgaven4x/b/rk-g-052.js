// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import { kandidaat, getal, keuze } from '../../opgaven4s/a/opgave.js';

export const rekenmachine = kandidaat('rk.g.052',['invoer-kiezen','uitkomst-controleren'],(tier,variant,trek)=>{
 const b = trek(2,7+tier), c = trek(2,4+tier), q = trek(tier+4,8+tier*5);
 const tellerEerst = tier <= 2 || trek(0,1)===1;
 const a = tellerEerst?c*q-b:(b+c)*q;
 const invoer = tellerEerst?`(${a} + ${b}) ÷ ${c}`:`${a} ÷ (${b} + ${c})`;
 const opties = [
  invoer,`${a} + ${b} ÷ ${c}`,`${a} ÷ ${b} + ${c}`,
  tellerEerst?`${a} ÷ (${b} + ${c})`:`(${a} + ${b}) ÷ ${c}`,
 ];
 // Wissel de plek van het goede antwoord zonder de vraagvorm te veranderen.
 const begin = trek(0,opties.length-1);
 const keuzes = [...opties.slice(begin),...opties.slice(0,begin)];
 const teller=tellerEerst?a+b:a, noemer=tellerEerst?c:b+c;
 const getoond = q+(trek(0,1)?0:trek(1,tier+1));
 const klopt = getoond*noemer===teller;
 const juisteInvoer = variant==='invoer-kiezen';
 const uitleg = tellerEerst?'Zet alles boven de breukstreep samen tussen haakjes.'
  :'Zet alles onder de breukstreep samen tussen haakjes.';
 return {
  prompt:juisteInvoer
   ? `Boven de breukstreep staat ${tellerEerst?`${a} + ${b}`:a}. Onder de streep staat ${tellerEerst?c:`${b} + ${c}`}. Welke invoer geeft dezelfde berekening?`
   : `De rekenmachine meldt dat ${invoer} = ${getoond}. Klopt dat? Geef de werkelijke uitkomst.`,
  velden:juisteInvoer?[keuze('invoer','Invoer op de rekenmachine',uitleg,keuzes)]:[
   keuze('klopt','Klopt de uitkomst?','Vermenigvuldig de getoonde uitkomst met de hele deler.',['Ja','Nee']),
   getal('waarde','Juiste uitkomst','Reken eerst uit wat tussen de haakjes staat. Deel daarna.'),
  ],
  oplossingen:juisteInvoer?{invoer}:{klopt:klopt?'Ja':'Nee',waarde:q},
  signalen:[variant], hints:['Let op wat samen boven of onder de streep staat.',
   juisteInvoer?uitleg:'Controleer een deling met de omgekeerde vermenigvuldiging.'],
  uitleg:juisteInvoer?uitleg:`${q} × ${noemer} = ${teller}. De uitkomst is ${q}.`,
 };
});
