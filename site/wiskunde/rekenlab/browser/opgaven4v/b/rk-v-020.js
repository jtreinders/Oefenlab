// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import { kandidaat, getal, keuze } from '../../opgaven4s/a/opgave.js';
import { shuffle } from '../../gegevens4q/gegevens.js';

const punten=[[0,0],[4,0],[0,3]];
const namen=['AB','BC','CA'];
const lengtes=[4,5,3];
const nl=x=>String(x).replace('.',',');

export const gelijkvormigheid=kandidaat('rk.v.020',['overeenkomstige-zijde','factor-bepalen'],(tier,variant,trek)=>{
  const maat=trek(1,tier+1);
  const vergroot=[2,3,1.5,0.5,2.5][tier-1];
  const draai=tier===1?0:trek(1,3);
  const spiegel=tier>=3&&trek(0,1)===1;
  const omgekeerd=variant==='factor-bepalen'&&tier===5&&trek(0,1)===1;
  const links= punten.map(([x,y])=>[x*maat,y*maat]);
  const rechts=punten.map(([x,y])=>{
    const a=x*maat*vergroot*(spiegel?-1:1),b=y*maat*vergroot;
    return [[a,b],[-b,a],[-a,-b],[b,-a]][draai];
  });
  const letters= ['D','E','F'];
  const rechtsNamen=letters.map((_,i)=>letters[i]+letters[(i+1)%3]);
  const gevraagd=trek(0,2);
  const referentie=(gevraagd+1)%3;
  const gekoppeld=variant==='overeenkomstige-zijde';
  const stap=omgekeerd?1/vergroot:vergroot;
  const linksMaat=lengtes[gevraagd]*maat;
  const rechtsMaat=linksMaat*vergroot;
  const referentieLinks=lengtes[referentie]*maat;
  const referentieRechts=referentieLinks*vergroot;
  return {
    prompt:gekoppeld?`De driehoeken zijn gelijkvormig. Welke zijde in DEF hoort bij ${namen[gevraagd]} in ABC? Hoe lang is die zijde?`
      :`De driehoeken zijn gelijkvormig. Bepaal de schaalfactor van ${omgekeerd?'DEF naar ABC':'ABC naar DEF'}. Bereken daarmee ${omgekeerd?namen[gevraagd]:rechtsNamen[gevraagd]}.`,
    visual:{soort:'vergelijk-driehoek',links,rechts,letters:['A','B','C'],rechtsLetters:letters,maat,
      lijnLinks:[[namen[referentie],referentieLinks],...(omgekeerd?[]:[[namen[gevraagd],linksMaat]])],
      lijnRechts:[[rechtsNamen[referentie],referentieRechts],...(omgekeerd?[[rechtsNamen[gevraagd],rechtsMaat]]:[])]},
    velden:[
      ...(gekoppeld?[keuze('zijde','Overeenkomstige zijde','Vergelijk de zijden die bij dezelfde hoeken aansluiten.',shuffle(rechtsNamen,trek))]
        :[getal('factor','Schaalfactor','Deel de lengte in de doelfiguur door die in de uitgangsfiguur.')]),
      getal('lengte','Lengte in cm','Vermenigvuldig een overeenkomstige zijde met de juiste factor.'),
    ],
    oplossingen:{...(gekoppeld?{zijde:rechtsNamen[gevraagd]}:{factor:omgekeerd?'2/5':stap}),
      lengte:omgekeerd?linksMaat:rechtsMaat},
    signalen:[variant],
    hints:[
      'Zoek eerst de gelijke hoeken.',
      'Gebruik de twee bekende zijden die bij elkaar horen.',
      `De lengtes ${nl(referentieLinks)} en ${nl(referentieRechts)} horen bij elkaar.`,
    ],
    uitleg:`Overeenkomstige lengtes veranderen steeds met dezelfde factor. De gezochte lengte is ${nl(omgekeerd?linksMaat:rechtsMaat)} cm.`,
  };
});
