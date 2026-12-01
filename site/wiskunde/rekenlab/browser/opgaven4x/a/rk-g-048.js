// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import { kandidaat, getal } from '../../opgaven4s/a/opgave.js';

export const wortels = kandidaat('rk.g.048',['hoofdwortel','tussen-kwadraten'],(tier,variant,trek)=>{
 const onder = trek(tier === 1 ? 1 : tier*2,[6,10,16,24,40][tier-1]);
 const boven = onder+1;
 const exact = variant === 'hoofdwortel';
 const getalOnderDeWortel = onder*onder + (exact?0:trek(1,2*onder));
 const hint = exact ? 'Zoek het niet-negatieve getal waarvan het kwadraat onder het wortelteken staat.'
  : 'Zoek het grootste kwadraat onder het getal en het kleinste kwadraat erboven.';
 return {
  prompt:exact ? `Bereken √${getalOnderDeWortel}. Geef de hoofdwortel.`
   : `Tussen welke twee opeenvolgende gehele getallen ligt √${getalOnderDeWortel}?`,
  velden:exact ? [getal('wortel','Hoofdwortel',hint,{fouten:{
   [String(-onder)]:'De hoofdwortel is niet negatief. Geef de positieve oplossing.',
  }})] : [
   getal('onder','Kleinste getal','Het kwadraat van de ondergrens moet kleiner zijn.'),
   getal('boven','Grootste getal','Het kwadraat van de bovengrens moet groter zijn.'),
  ],
  oplossingen:exact?{wortel:onder}:{onder,boven},
  signalen:[variant],
  hints:[hint,'Vergelijk kwadraten door een getal met zichzelf te vermenigvuldigen.',
   exact?`Probeer ${onder-1}, ${onder} of ${onder+1}.`:`Kijk naar kwadraten rond ${getalOnderDeWortel}.`],
  uitleg:exact?`${onder} × ${onder} = ${getalOnderDeWortel}.`
   :`${onder}² < ${getalOnderDeWortel} < ${boven}², dus ${onder} < √${getalOnderDeWortel} < ${boven}.`,
 };
});
