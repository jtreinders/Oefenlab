// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import {kandidaat,getal,keuze} from '../../opgaven4s/a/opgave.js';
import {shuffle,table} from '../../gegevens4q/gegevens.js';

const dagen=['maandag','dinsdag','woensdag','donderdag','vrijdag'];

export const tabelVergelijken = kandidaat('rk.b.002',['verschil','minimum','maximum'],(tier,variant,trek)=>{
 const n=tier<3?4:5;
 const waarden=shuffle(Array.from({length:n},(_,i)=>10*i+trek(1,9)),trek);
 const namen=dagen.slice(0,n);
 const rijen=namen.map((dag,i)=>[dag,waarden[i]]);
 const eerste=trek(0,n-2),tweede=trek(eerste+1,n-1);
 const verschil=variant==='verschil';
 const klein=variant==='minimum';
 const aantal=verschil?Math.abs(waarden[eerste]-waarden[tweede])
  : klein?Math.min(...waarden):Math.max(...waarden);
 const dag=namen[waarden.indexOf(aantal)];
 const vraag=verschil?`Hoe groot is het verschil tussen ${namen[eerste]} en ${namen[tweede]}?`
  : `Op welke dag staat het ${klein?'kleinste':'grootste'} aantal? Geef ook het aantal.`;
 return {
  prompt:`Lees de metingen van bezoekers per dag. ${vraag}`,
  visual:{soort:'tabellen',tafels:[table('Getelde bezoekers',['Dag','Aantal bezoekers'],rijen)]},
  velden:[
   ...(verschil?[]:[keuze('dag','Dag',`Zoek de rij met het ${klein?'kleinste':'grootste'} aantal.`,namen)]),
   getal('aantal',verschil?'Verschil in bezoekers':'Aantal bezoekers',verschil?'Trek het kleinste van de twee aantallen af van het grootste.':'Lees het aantal af op dezelfde rij als de dag.'),
  ],
  oplossingen:verschil?{aantal}:{dag,aantal},signalen:[variant],
  hints:['Gebruik de kolom met de aantallen bezoekers.',verschil?'Zoek eerst de beide genoemde dagen.':'Vergelijk alle zichtbare rijen.'],
  uitleg:verschil?`Het verschil is ${aantal} bezoekers.`:`Op ${dag} zijn ${aantal} bezoekers geteld.`,
 };
});
