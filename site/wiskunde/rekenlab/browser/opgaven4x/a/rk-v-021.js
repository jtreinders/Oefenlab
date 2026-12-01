// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import { kandidaat, getal } from '../../opgaven4s/a/opgave.js';

export const schaal = kandidaat('rk.v.021',['oppervlakte','inhoud'],(tier,variant,trek)=>{
 const naam = variant;
 const dimensie = naam === 'oppervlakte' ? 2 : 3;
 const factor = trek(2,[4,5,7,9,10][tier-1]);
 const omgekeerd = tier >= 4 && trek(0,1) === 1;
 const factorTekst = omgekeerd ? `1/${factor}` : String(factor);
 const maatFactor = omgekeerd ? `1/${factor ** dimensie}` : String(factor ** dimensie);
 const oorspronkelijkeMaat = trek(2,8)*factor**(omgekeerd?dimensie:1);
 const maat = omgekeerd ? oorspronkelijkeMaat/factor**dimensie : oorspronkelijkeMaat*factor**dimensie;
 const eenheid = dimensie === 2 ? 'cm²' : 'cm³';
 const uitlegFactor = `Gebruik de lengtefactor ${dimensie} keer als factor in een product.`;
 return {
  prompt:`Een ${naam==='oppervlakte'?'rechthoek':'balk'} krijgt een gelijkvormige kopie. Alle lengtes worden vermenigvuldigd met ${factorTekst}. De oorspronkelijke ${naam} is ${oorspronkelijkeMaat} ${eenheid}. Geef exacte antwoorden; een breuk mag.`,
  velden:[
   getal('factor',`Factor voor de ${naam}`,uitlegFactor,{fouten:{
    [factorTekst]:'Dit is de lengtefactor. De maat verandert in meerdere richtingen.',
   }}),
   getal('maat',`Nieuwe ${naam} (${eenheid})`,`Vermenigvuldig de oorspronkelijke ${naam} met de juiste factor.`),
  ],
  oplossingen:{factor:maatFactor,maat}, signalen:[variant],
  hints:['Elke richting verandert met dezelfde lengtefactor.',uitlegFactor,
   `Vermenigvuldig de maat ${oorspronkelijkeMaat} met de factor die je vindt.`],
  uitleg:`De factor voor de ${naam} is ${maatFactor}. De nieuwe maat is ${maat} ${eenheid}.`,
 };
});
