// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import { kandidaat, getal } from '../../opgaven4s/a/opgave.js';

export const wortels = kandidaat('rk.g.048',['hoofdwortel','tussen-kwadraten'],(tier,variant,trek,herzien)=>{
 if(herzien&&tier>=4){
  const decimalen=tier-3;
  const schaal=10**decimalen;
  const onder=trek(2*schaal+1, 8*schaal-1);
  const boven=onder+1;
  const exact=variant==='hoofdwortel';
  const kwadraat=onder*onder+(exact?0:trek(1,2*onder));
  const toon=(n,plaatsen)=>(n/10**plaatsen).toLocaleString('nl-NL',{useGrouping:false,maximumFractionDigits:plaatsen});
  const radicand=toon(kwadraat,2*decimalen);
  const stapnaam=tier===4?'tienden':'honderdsten';
  const hint=exact?'Zoek het kommagetal waarvan het kwadraat precies onder het wortelteken staat.':
   `Zoek twee opeenvolgende ${stapnaam} waarvan het ene kwadraat net onder en het andere net boven het gegeven getal ligt.`;
  return {
   prompt:exact?`Bereken √${radicand}. Geef de exacte hoofdwortel.`:
    `Tussen welke twee opeenvolgende ${stapnaam} ligt √${radicand}?`,
   velden:exact?[getal('wortel','Hoofdwortel',hint)]:[
    getal('onder','Kleinste getal',hint),getal('boven','Grootste getal',hint),
   ],
   oplossingen:exact?{wortel:toon(onder,decimalen)}:{onder:toon(onder,decimalen),boven:toon(boven,decimalen)},
   signalen:[variant],hints:[hint,'Vergelijk kwadraten door getallen met zichzelf te vermenigvuldigen.'],
   uitleg:exact?`${toon(onder,decimalen)}² = ${radicand}.`:
    `${toon(onder*onder,2*decimalen)} < ${radicand} < ${toon(boven*boven,2*decimalen)}, dus ${toon(onder,decimalen)} < √${radicand} < ${toon(boven,decimalen)}.`,
  };
 }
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
