// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import {kandidaat,getal,keuze} from '../../opgaven4s/a/opgave.js';
import {shuffle,table} from '../../gegevens4q/gegevens.js';

const dagen=['maandag','dinsdag','woensdag','donderdag','vrijdag'];

export const tabelVergelijken = kandidaat('rk.b.002',['verschil','minimum','maximum'],(tier,variant,trek,herzien)=>{
 const n=tier<3?4:5;
 const waarden=shuffle(Array.from({length:n},(_,i)=>10*i+trek(1,9)),trek);
 const namen=dagen.slice(0,n);
 const rijen=namen.map((dag,i)=>[dag,waarden[i]]);
 if(herzien&&tier>=4){
  const veranderingen=waarden.slice(1).map((aantal,i)=>aantal-waarden[i]);
  const verschil=variant==='verschil';
  const klein=variant==='minimum';
  const omvang=veranderingen.map(v=>tier===4?Math.abs(v):v);
  const gezocht=verschil?null:klein?Math.min(...omvang):Math.max(...omvang);
  const gedeeld=!verschil&&omvang.indexOf(gezocht)!==omvang.lastIndexOf(gezocht);
  const i=verschil||gedeeld?trek(0,n-2):omvang.indexOf(gezocht);
  const interval=namen[i]+' naar '+namen[i+1];
  const meetwijze=tier===4?'Vul de grootte van de verandering in. Die is altijd nul of positief.':'Trek het aantal van de eerste dag af van dat van de tweede dag. Gebruik een minteken bij een daling.';
  const hint='Vergelijk telkens twee opeenvolgende dagen. '+meetwijze;
  const alleenAantal=verschil||gedeeld;
  const vraag=alleenAantal?`Wat is de verandering van ${interval}?`:
   `Tussen welke opeenvolgende dagen is ${tier===4?'de grootte van de verandering':'de verandering met teken'} het ${klein?'kleinst':'grootst'}? Geef ook het getal.`;
  return {
   prompt:`Lees de metingen van bezoekers per dag. ${vraag} ${meetwijze}`,
   visual:{soort:'tabellen',tafels:[table('Getelde bezoekers',['Dag','Aantal bezoekers'],rijen)]},
   velden:[
    ...(alleenAantal?[]:[keuze('interval','Van dag naar dag',hint,namen.slice(1).map((dag,j)=>namen[j]+' naar '+dag))]),
    getal('aantal','Verandering in bezoekers',hint),
   ],
   oplossingen:{...(alleenAantal?{}:{interval}),aantal:omvang[i]},signalen:[variant],
   hints:[hint,'Lees in elke vergeleken rij de kolom met het aantal bezoekers.'],
   uitleg:`Van ${interval} verandert het aantal van ${waarden[i]} naar ${waarden[i+1]}. Het gevraagde getal is ${omvang[i]}.`,
  };
 }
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
