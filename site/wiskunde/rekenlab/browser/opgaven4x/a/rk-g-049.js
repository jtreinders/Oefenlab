// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import { kandidaat, getal } from '../../opgaven4s/a/opgave.js';

export const groteEnKleineGetallen = kandidaat('rk.g.049',['miljoen-en-miljard','macht-van-tien'],(tier,variant,trek)=>{
 const schaalwoord = variant === 'miljoen-en-miljard';
 const exponent = schaalwoord ? (tier < 3 ? 6 : trek(0,1)?6:9)
  : tier <= 2 ? trek(2,5) : tier === 3 ? trek(6,9) : trek(-8,-2);
 const decimalen = tier === 1 ? 0 : tier < 4 ? 1 : 2;
 const noemer = 10 ** decimalen;
 const cijfers = trek(noemer,10*noemer-1);
 const coefficient = (cijfers/noemer).toFixed(decimalen).replace('.',',');
 const naam = exponent === 6 ? 'miljoen' : 'miljard';
 const waarde = exponent >= decimalen ? String(cijfers*10**(exponent-decimalen))
  : `0.${String(cijfers).padStart(decimalen-exponent,'0')}`;
 const verschuiving = exponent < 0 ? 'naar links' : 'naar rechts';
 const hint = schaalwoord ? `Een ${naam} is een 1 met ${exponent} nullen.`
  : `De exponent vertelt hoeveel plaatsen je de komma ${verschuiving} schuift.`;
 return {
  prompt:`Schrijf ${coefficient} ${schaalwoord?naam:`× 10^(${exponent})`} als een gewoon getal.`,
  velden:[getal('waarde','Gewone notatie',hint,{notation:exponent < 0 ? 'decimal' : 'integer'})],
  oplossingen:{waarde}, signalen:[variant],
  hints:[hint,`Begin met ${coefficient}.`,`Schuif de komma ${Math.abs(exponent)} plaatsen ${verschuiving}. Vul zo nodig aan met nullen.`],
  uitleg:`In gewone notatie is dit ${waarde.replace('.',',')}.`,
 };
});
