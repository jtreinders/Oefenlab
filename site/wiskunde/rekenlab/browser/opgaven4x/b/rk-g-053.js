// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import { kandidaat, getal } from '../../opgaven4s/a/opgave.js';

const decimaal = (heleDelen, cijfers) => (heleDelen/10**cijfers).toFixed(cijfers).replace('.',',');

export const afronden = kandidaat('rk.g.053',['geld','meetprecisie','veiligheidsgrens'],(tier,variant,trek)=>{
 const geheel = trek(3,tier*25);
 const deel = trek(1,9);
 let prompt, hint, waarde, eenheid, cijfers;
 if(variant==='geld'){
  const duizendsten = geheel*1000+trek(0,99)*10+deel;
  prompt = `Een prijsberekening geeft ${decimaal(duizendsten,3)} euro. Op de bon staan euro’s en centen. Welk bedrag staat op de bon?`;
  waarde = Math.floor((duizendsten+5)/10);
  cijfers=2; eenheid='euro';
  hint = 'Rond af op centen. Het derde cijfer na de komma bepaalt of de centen omhoog gaan.';
 }else if(variant==='meetprecisie'){
  cijfers=tier<3?1:2; eenheid='meter';
  const invoer=geheel*10**(cijfers+1)+trek(0,10**cijfers-1)*10+deel;
  prompt = `Je meet ${decimaal(invoer,cijfers+1)} meter. In het meetverslag noteer je op ${cijfers===1?'decimeters':'centimeters'} nauwkeurig. Hoeveel meter noteer je?`;
  waarde = Math.floor((invoer+5)/10);
  hint = `Rond af op ${cijfers===1?'één decimaal':'twee decimalen'} in meters. Kijk naar het eerstvolgende cijfer.`;
 }else{
  cijfers=0; eenheid='kg';
  prompt = `Op een plank mag maximaal ${geheel},${deel} kg staan. Op het bord mag alleen een heel aantal kg staan. Wat is het grootste veilige getal op het bord?`;
  waarde = geheel;
  hint = 'Kies het grootste gehele gewicht dat de echte grens niet overschrijdt.';
 }
 const antwoord = decimaal(waarde,cijfers);
 return {
  prompt, velden:[getal('waarde',`Uitkomst in ${eenheid}`,hint,{
   notation:cijfers?'decimal':'integer',
  })], oplossingen:{waarde:antwoord}, signalen:[variant],
  hints:['Kijk eerst welke nauwkeurigheid of grens de situatie vraagt.',hint],
  uitleg:`De passende uitkomst is ${antwoord} ${eenheid}.`,
 };
});
