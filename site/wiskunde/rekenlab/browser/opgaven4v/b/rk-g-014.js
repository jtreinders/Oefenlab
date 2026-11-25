// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import { kandidaat, getal, keuze } from '../../opgaven4s/a/opgave.js';
import { generate as oudDeelmodel } from '../../rekenen4j/index.js';
import { shuffle, table } from '../../gegevens4q/gegevens.js';

export const exactDelen = kandidaat('rk.g.014',['splitsen','deelstap'],(tier,variant,trek)=>{
  const {data}=oudDeelmodel({skillId:'rk.g.014',tier,variant:'quotiënt',seed:trek(0,0xffffffff)});
  const {divisor:d}=data;
  const n=data.total??(data.operation==='-'?data.first-data.offset:data.first+data.offset);
  const q=n/d;
  const splitsen=variant==='splitsen';
  const label=n=>`${n} en ${q-n} groepen`;
  const hoofd=Math.max(1,Math.floor(q/2));
  const stappen=[hoofd,hoofd+1];
  const geschikt=stappen.map(k=>({indeling:label(k),a:k*d,b:(q-k)*d,quotiënt:q}));
  const fout=`${hoofd} en ${q-hoofd+1} groepen`;
  const stapGrootte=[1,5,10,10,10][tier-1];
  const eerste=Math.max(2,Math.floor((q-1)/stapGrootte)*stapGrootte);
  const deelsom=eerste*d;
  return {
    prompt:splitsen?`Verdeel ${n} in gelijke groepen van ${d}. Kies een verdeling over twee deelstappen. Hoeveel voorwerpen gaan in elke deelstap?`
      :`Deel ${n} door ${d}. Kies de eerste stap: het grootste getoonde veelvoud dat past. Werk daarna de deling af.`,
    visual:{soort:'tabellen',tafels:[table('Gehele deling',['Te verdelen','Per groep'],[[n,d]])]},
    velden:splitsen?[
      keuze('indeling','Verdeling over twee deelstappen','De aantallen groepen moeten samen precies passen.',shuffle([...geschikt.map(m=>m.indeling),fout],trek)),
      getal('a','Aantal voorwerpen in de eerste deelstap','Vermenigvuldig het eerste aantal groepen met de deler.'),
      getal('b','Aantal voorwerpen in de tweede deelstap','Vermenigvuldig het tweede aantal groepen met de deler.'),
      getal('quotiënt','Totaal aantal groepen','Tel het aantal groepen uit beide stappen op.',{notation:'integer'}),
    ]:[
      keuze('begin','Grootste passende eerste deelstap','Kies het grootste getoonde veelvoud dat niet meer is dan het deeltal.',
        shuffle([String(deelsom-d),String(deelsom),String((q+1)*d)],trek)),
      getal('over','Hoeveel blijft over na deze stap?','Trek de gekozen stap van het deeltal af.',{notation:'integer'}),
      getal('quotiënt','Totaal aantal groepen','Deel het overgebleven aantal door de deler en voeg de groepen samen.',{notation:'integer'}),
    ],
    oplossingen:splitsen?geschikt:{begin:String(deelsom),over:n-deelsom,quotiënt:q},
    signalen:[variant],
    hints:[
      'Elke volle groep bevat evenveel.',
      splitsen?'Kies een splitsing waarbij beide aantallen groepen samen het deeltal kunnen vullen.':'Vergelijk het getoonde veelvoud met het deeltal.',
      splitsen?`In totaal zijn er ${q} groepen van ${d}.`:`Neem eerst ${deelsom}. Deel wat daarna overblijft ook door ${d}.`,
    ],
    uitleg:`${n} = ${q} × ${d}. Er zijn ${q} groepen.`,
  };
});
