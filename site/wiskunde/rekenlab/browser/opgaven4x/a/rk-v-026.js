// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import { kandidaat, getal } from '../../opgaven4s/a/opgave.js';

const toon = cent => (cent/100).toFixed(2).replace('.',',');

export const wisselkoersen = kandidaat('rk.v.026',['koersrichting','vaste-kosten'],(tier,variant,trek,herzien)=>{
 const koers = trek(2,[4,8,15,20,30][tier-1])*[50,25,10,5,4][tier-1];
 const aantalEuro = trek(2,10)*[1,2,5,10,20][tier-1];
 const kosten = trek(5,15)*[10,20,25,40,50][tier-1];
 const naarEuro = tier > 1 && trek(0,1) === 1;
 const metKosten = variant === 'vaste-kosten';
 const vreemd = naarEuro?'Britse ponden':'Amerikaanse dollars';
 const buitenlandsCent = koers*aantalEuro;
 const resultaat = naarEuro?aantalEuro*100-(metKosten?kosten:0):buitenlandsCent;
 const bedrag = naarEuro?`${toon(buitenlandsCent)} ${vreemd}`
  : `${toon(aantalEuro*100+(metKosten?kosten:0))} euro`;
 const eenheid = naarEuro?'euro':vreemd;
 const kostenZin = naarEuro?'De kosten gaan van het bedrag in euro’s af na het wisselen.'
  :'De kosten gaan van het bedrag in euro’s af voordat de rest wordt gewisseld.';
 const richting = naarEuro?'Deel het buitenlandse bedrag door het aantal per euro.'
  :'Vermenigvuldig het aantal euro’s dat je wisselt met het buitenlandse bedrag per euro.';
 const rekenstap = naarEuro
  ? `${toon(buitenlandsCent)} ÷ ${toon(koers)} = ${toon(aantalEuro * 100)} euro vóór de kosten.`
  : `Wissel ${toon(aantalEuro * 100)} euro tegen ${toon(koers)} per euro.`;
 return {
  prompt:`In deze opgave geldt: 1 euro = ${toon(koers)} ${vreemd}. Je wisselt ${bedrag}.${metKosten?` Wisselen kost ${toon(kosten)} euro. ${kostenZin}`:''} Hoeveel ${eenheid} krijg je?`,
  velden:[getal('bedrag',`Bedrag in ${eenheid}`,metKosten?kostenZin:richting)],
  oplossingen:{bedrag:toon(resultaat)}, signalen:[variant],
  hints:[herzien&&metKosten&&!naarEuro?kostenZin:richting,herzien&&metKosten&&!naarEuro?richting:metKosten?kostenZin:'Er zijn geen wisselkosten.',
   `Gebruik de gegeven koers van ${toon(koers)} ${vreemd} per euro.`],
  uitleg:(herzien&&metKosten?`${naarEuro?rekenstap:kostenZin+' '+rekenstap} `:'')+`Na het wisselen krijg je ${toon(resultaat)} ${eenheid}.`,
 };
});
