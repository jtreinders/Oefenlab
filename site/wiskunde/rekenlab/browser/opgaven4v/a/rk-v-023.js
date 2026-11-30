// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import { kandidaat, getal, keuze } from '../../opgaven4s/a/opgave.js';
import { table } from '../../gegevens4q/gegevens.js';
import { R, div, mul, show } from '../../meten4e/gemeenschappelijk.js';
import { compare, text } from '../../rational.js';

const euro = cent => (cent / 100).toFixed(2).replace('.', ',');

export const eenheidsprijzen = kandidaat('rk.v.023',['eenheidsprijs','voorwaardelijk-aanbod'],(tier,variant,trek)=>{
  const voorwaarde=variant==='voorwaardelijk-aanbod';
  const kgA=[250,250,350,450,750][tier-1];
  const kgB=[500,750,400,650,900][tier-1];
  const centA=trek(12,22)*(tier+1)*5;
  const centB=trek(15,26)*(tier+1)*5;
  const grens= tier < 4 ? 2 : 3;
  const aantal=voorwaarde?trek(1,grens+1):1;
  const korting=voorwaarde?(tier<=2?50:75):0;
  const actief=voorwaarde&&aantal>=grens;
  const bedragA=actief?centA-korting:centA;
  const a=div(mul(R(bedragA,100),R(1000)),R(kgA));
  const b=div(mul(R(centB,100),R(1000)),R(kgB));
  const winkel=compare(a,b)<0?'A':compare(a,b)>0?'B':'Even duur';
  return {
    prompt:`Je vergelijkt twee zakken havermout. Welke aanbieding kost per kilogram het minst?${voorwaarde?` Je koopt ${aantal} ${aantal===1?'zak':'zakken'} bij één winkel.`:''} Geef de prijzen per kilogram exact. Je mag een breuk gebruiken.`,
    visual:{soort:'tabellen',tafels:[table('Winkels',['Winkel','Inhoud (g)','Prijs per zak (euro)','Voorwaarde'],[
      ['A',kgA,euro(centA),voorwaarde?`Vanaf ${grens} zakken ${korting} cent korting per zak`:'Geen'],
      ['B',kgB,euro(centB),'Geen'],
    ])]},
    velden:[
      ...(voorwaarde?[keuze('korting','Geldt de korting in winkel A?','Vergelijk het aantal zakken met het vereiste minimum.',['Ja','Nee'])]:[]),
      getal('a','Winkel A in euro per kg','Gebruik de prijs van één zak na eventuele korting. Reken de grammen om naar kilogram.'),
      getal('b','Winkel B in euro per kg','Deel de prijs door de inhoud van de zak in kilogram.'),
      keuze('winkel','Laagste eenheidsprijs','Vergelijk prijzen voor dezelfde hoeveelheid.',['A','B','Even duur']),
    ],
    oplossingen:{...(voorwaarde?{korting:actief?'Ja':'Nee'}:{}),a:text(a),b:text(b),winkel},
    signalen:[variant],
    hints:[
      'Vergelijk per kilogram. De zakken hebben een verschillende inhoud.',
      voorwaarde?'Controleer eerst of je genoeg zakken koopt voor korting.':'Zet beide hoeveelheden om van gram naar kilogram.',
      `Gebruik ${show(R(bedragA,100))} euro voor ${kgA} g en ${show(R(centB,100))} euro voor ${kgB} g.`,
    ],
    uitleg:`Winkel A kost ${show(a)} euro/kg. Winkel B kost ${show(b)} euro/kg.`,
  };
});
