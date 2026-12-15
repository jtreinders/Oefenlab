// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import { kandidaat, getal } from '../../opgaven4s/a/opgave.js';

const grenzen = [[2,5],[2,8],[3,12],[2,9],[2,10]];
const macht = (basis, exponent) => exponent >= 0
 ? String(basis ** exponent) : `1/${basis ** -exponent}`;

export const machten = kandidaat('rk.g.047',['waarde','ontbrekende-exponent'],(tier,variant,trek,herzien)=>{
 const [laag,hoog] = grenzen[tier-1];
 const grootte = trek(laag,hoog);
 const zoekWaarde = variant === 'waarde';
 // Houd bij het zoeken van een exponent het grondtal positief.
 const basis = herzien && zoekWaarde && tier === 4 && trek(0,1) ? -grootte : grootte;
 const grondtal = basis < 0 ? `(${basis})` : String(basis);
 const exponent = tier === 1 ? 2 : tier === 2 ? trek(2,3) : tier === 3 ? trek(0,4)
  : tier === 4 ? trek(2,5) : trek(-4,-1);
 const negatief = exponent < 0;
 const waarde = macht(basis,exponent);
 const antwoord = zoekWaarde ? waarde : exponent;
 const hint = negatief ? 'Een negatieve exponent geeft het omgekeerde van de positieve macht.'
  : exponent === 0 ? 'Een macht met exponent nul en grondtal groter dan nul is 1.'
  : basis < 0 ? 'Een negatief grondtal staat tussen haakjes. Een even aantal negatieve factoren geeft een positieve uitkomst.'
  : 'De exponent telt hoeveel keer het grondtal als factor voorkomt.';
 const prompt = zoekWaarde ? `Bereken ${grondtal}^(${exponent}). Geef een exact antwoord. Een breuk mag.`
  : `Welke hele exponent hoort bij ${basis}^? = ${waarde}?`;
 const feedback = zoekWaarde ? hint
  : 'Kijk eerst of de waarde kleiner dan, gelijk aan of groter dan 1 is.';
 return {
  prompt, velden:[getal('antwoord',zoekWaarde?'Waarde':'Exponent',feedback)],
  oplossingen:{antwoord}, signalen:[variant],
  hints:[hint,negatief?`Bereken eerst ${basis}^${-exponent}.`:`Het grondtal is ${basis}.`,
   negatief?'Neem daarna 1 gedeeld door die macht.':'Controleer of je factoren vermenigvuldigt.'],
  uitleg:`${grondtal}^(${exponent}) = ${waarde}.`,
 };
});
