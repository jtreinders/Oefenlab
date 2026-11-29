// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import { kandidaat, getal, keuze } from '../../opgaven4s/a/opgave.js';
import { shuffle, table } from '../../gegevens4q/gegevens.js';

export const centrumMaten = kandidaat('rk.b.028',['mediaan','modus'],(tier,variant,trek)=>{
  const basis=trek(2,10+tier);
  const afstand=tier>=3?trek(2,5):1;
  const x=i=>basis+afstand*i;
  const mediaan=variant==='mediaan';
  const ranglijst=mediaan?Array.from({length:[5,6,7,8,10][tier-1]},(_,i)=>x(i)+(tier>=3&&i>2?1:0))
    : tier===5?[x(0),x(0),x(1),x(1),x(2),x(3)]
      : tier===4?[x(0),x(1),x(2),x(3),x(4)]
        : [x(0),x(1),x(1),x(2),x(3),...(tier===3?[x(1),x(4)]:[])].sort((a,b)=>a-b);
  const gegevens=shuffle(ranglijst,trek);
  const l=Math.floor((ranglijst.length-1)/2);
  const r=Math.floor(ranglijst.length/2);
  const modus=tier===4?'Geen modus':String(x(tier===5?0:1));
  return {
    prompt:mediaan?'Zet de getallen in gedachten van klein naar groot. Geef de middelste waarde of de twee middelste waarden. Bereken de mediaan.'
      : tier===5?'Welke twee waarden komen het vaakst voor? Vul de kleinste modus eerst in.':'Welke waarde komt het vaakst voor? Kies «Geen modus» als alle waarden één keer voorkomen.',
    visual:{soort:'tabellen',tafels:[table('Aantal boeken per leerling',['Leerling','Aantal boeken'],gegevens.map((a,i)=>[i+1,a]))]},
    velden:mediaan?[
      getal('links',l===r?'Middelste waarde':'Eerste middelste waarde','Sorteer van klein naar groot. Zoek daarna het midden.'),
      ...(l===r?[]:[getal('rechts','Tweede middelste waarde','Bij een even aantal liggen twee waarden in het midden.')]),
      getal('mediaan','Mediaan','Neem bij twee middelste waarden het gemiddelde van die twee.'),
    ]:[
      keuze('modus',tier===5?'Kleinste modus':'Modus','Tel hoe vaak elke waarde voorkomt.',[...new Set(gegevens)].sort((a,b)=>a-b).map(String).concat('Geen modus')),
      ...(tier===5?[getal('tweede','Grootste modus','Zoek de andere waarde die even vaak voorkomt.')]:[]),
    ],
    oplossingen:mediaan?{links:ranglijst[l],...(l===r?{}:{rechts:ranglijst[r]}),mediaan:(ranglijst[l]+ranglijst[r])/2}
      :{modus,...(tier===5?{tweede:x(1)}:{})},
    signalen:[variant],
    hints:[
      'Orden de gegevens. Laat herhalingen staan.',
      mediaan?'Zoek het midden. Bij een even aantal liggen er twee waarden in het midden.':'Tel hoe vaak ieder getal voorkomt.',
      mediaan?`De middelste waarden komen uit de rij ${ranglijst.join(', ')}.`:'Kijk naar de hoogste frequentie. Meer dan één waarde kan die frequentie halen.',
    ],
    uitleg:mediaan?`De mediaan is ${String((ranglijst[l]+ranglijst[r])/2).replace('.',',')}.`:tier===4?'Elk getal komt één keer voor. Er is hier geen modus.'
      : tier===5?`${x(0)} en ${x(1)} komen even vaak voor en vaker dan alle andere waarden.`:`${x(1)} komt het vaakst voor.`,
  };
});
