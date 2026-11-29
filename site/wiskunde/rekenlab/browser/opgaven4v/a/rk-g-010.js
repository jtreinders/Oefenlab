// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import { kandidaat, getal } from '../../opgaven4s/a/opgave.js';
import { generate as ordening } from '../../rekenen4m/index.js';

export const vermenigvuldiging = kandidaat('rk.g.010',['bouw-rechthoek','bouw-groepen'],(tier,variant,trek)=>{
  const schaal=[3,5,7,8,9][tier-1];
  const bron=ordening({skillId:'rk.g.010',tier,variant:'naar-ordening',random:(min,max)=>trek(min,Math.min(max,schaal))});
  const [groepen,per]=bron.expected;
  const raster=variant==='bouw-rechthoek';
  const totaal=groepen*per;
  const geheel={notation:'integer'};
  return {
    prompt:raster?bron.prompt:`Een docent legt ${groepen} zakjes klaar. In ieder zakje komen ${per} fiches. Stel de groepen samen en geef het totaal.`,
    visual:{soort:raster?'rechthoek':'groepen',maxRijen:7,maxKolommen:9},
    velden:[
      getal('groepen',raster?'Aantal rijen':'Aantal zakjes','Kijk welke factor het aantal groepen aangeeft.',geheel),
      getal('per',raster?'Aantal plaatsen per rij':'Aantal fiches per zakje','Iedere groep moet dezelfde grootte hebben.',geheel),
      getal('totaal','Totaal aantal plaatsen of fiches','Vermenigvuldig het aantal groepen met de grootte van één groep.',geheel),
      ...(raster&&tier===4?[getal('extra','Aantal toegevoegde plaatsen','Er komt in elke rij één plaats bij.',geheel)]:[]),
    ],
    oplossingen:{groepen,per,totaal,...(raster&&tier===4?{extra:groepen}:{})},
    signalen:[raster?'rechthoek-construeren':'groepjesmodel-construeren'],
    hints:raster?bron.hints:[
      'Bepaal eerst hoeveel zakjes je nodig hebt.',
      'Doe in elk zakje hetzelfde aantal fiches.',
      'Vermenigvuldig het aantal zakjes met het aantal fiches per zakje.',
    ],
    uitleg:`${groepen} gelijke groepen van ${per} geven ${totaal} in totaal.`,
  };
});
