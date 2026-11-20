// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
export const meta={
 id:'rk.g.054',label:'Eerlijk verdelen met een breuk als uitkomst',variants:['deelverhaal','breukstreep'],
 tiers:['Van eerlijk delen naar een breuk en terug','Rollen herkennen en een passend verhaal kiezen','Het beschikbare aantal bepalen en omgekeerde delingen onderscheiden','Voor en na een verandering vergelijken','Een verdeling reconstrueren en een andere eenheid gebruiken']
};

export function make(tier,variant,random){
 const story=variant==='deelverhaal';
 const pupils=random(4,9);
 let bars=random(2,pupils-1)+(tier>=4?random(0,1)*pupils:0);
 if(tier===4&&bars%pupils===pupils-1)bars--;
 const extra=random(1,3);
 const storyOptions=random(0,1);
 const situations=[`${bars} repen voor ${pupils} leerlingen`,`${pupils} repen voor ${bars} leerlingen`];
 if(storyOptions)situations.reverse();
 let prompt,extraField;
 if(story){
  prompt=[
   `Verdeel ${bars} gelijke repen eerlijk over ${pupils} leerlingen.`,
   `Er zijn ${pupils} leerlingen. Zij delen ${bars} gelijke repen eerlijk.`,
   `Er zijn ${bars+extra} gelijke repen. Leg er ${extra} apart. Verdeel de rest eerlijk over ${pupils} leerlingen.`,
   `Verdeel ${bars+1} gelijke repen eerlijk over ${pupils} leerlingen. Eén reep blijkt voor de verdeling kwijt. Gebruik de repen die overblijven.`,
   `Er zijn ${pupils} leerlingen. Na een eerlijke verdeling krijgt ieder ${bars}/${pupils} reep. Reconstrueer de oorspronkelijke verdeling.`
  ][tier-1];
 }else{
  prompt=[
   `Op het bord staat ${bars}/${pupils} reep per leerling. Die breuk komt rechtstreeks uit het eerlijk verdelen van hele repen. Lees de breukstreep als deling.`,
   `Welke situatie hoort direct bij ${bars}/${pupils} reep per leerling? 1: ${situations[0]}. 2: ${situations[1]}. Kies ook het verhaal.`,
   `Kim leest de breuk ${bars}/${pupils} als ${pupils} gedeeld door ${bars}. Lees de breukstreep in de juiste richting.`,
   `Een eerdere verdeling gaf ${bars}/${pupils} reep per leerling. Er komt één gelijke reep bij. Verdeel opnieuw over dezelfde leerlingen. Vul de nieuwe verdeling in.`,
   `Een portie is ${bars}/${pupils} reep. Dat is de uitkomst van een eerlijke verdeling. Elke reep bestaat uit twee helften. Geef ook het aantal halve repen per leerling.`
  ][tier-1];
  if(tier===2)extraField={label:'Nummer van het passende deelverhaal',value:1+storyOptions,feedback:'Kijk hoeveel repen verdeeld worden en hoeveel leerlingen iets krijgen.'};
  if(tier===4)bars++;
 }
 if(story&&tier===4)extraField={label:'Hoeveel reep per leerling vóór het verlies?',value:`${bars+1}/${pupils}`,kind:'fraction',feedback:'Gebruik hiervoor het aantal repen vóór er één kwijt was.'};
 if(!story&&tier===5)extraField={label:'Hoeveel halve repen per leerling?',value:`${2*bars}/${pupils}`,kind:'fraction',feedback:'Eén hele reep telt als twee halve repen.'};
 const swap=random(0,1);
 const role=swap?'1 = aantal leerlingen, 2 = aantal repen':'1 = aantal repen, 2 = aantal leerlingen';
 const fields=[
  {label:'Eerste getal in de deling',value:bars,feedback:'Begin met de hoeveelheid die eerlijk wordt verdeeld.'},
  {label:'Tweede getal in de deling',value:pupils,feedback:'Deel door het aantal leerlingen dat een portie krijgt.'},
  {label:`Wat stelt het deeltal voor? ${role}`,value:1+swap,feedback:'Het deeltal is de hoeveelheid die je verdeelt.'},
  {label:`Wat stelt de deler voor? ${role}`,value:2-swap,feedback:'De deler zegt over hoeveel leerlingen je verdeelt.'}
 ];
 // Een reeds gegeven portie opnieuw overschrijven levert geen bewijs op.
 if(story?tier!==5:tier===3||tier===4)fields.push({
  label:'Hoeveel reep per leerling? Schrijf als breuk.',value:`${bars}/${pupils}`,kind:'fraction',
  feedback:'De hoeveelheid per leerling is het deeltal gedeeld door de deler.'
 });
 if(extraField)fields.push(extraField);
 return {
  prompt,instruction:'Vul de deling van links naar rechts in. Schrijf hoeveelheden als teller/noemer.',
  fields,content:[bars,pupils,...(tier===3&&story?[extra]:[])],
  hints:['Bepaal wat je verdeelt en wie er iets krijgt.','Het deeltal gaat vóór het deelteken. De deler gaat erachter.','Schrijf de deling als breuk: het deeltal boven en de deler onder de breukstreep.'],
  explanation:`Je verdeelt ${bars} repen over ${pupils} leerlingen. ${bars} is het deeltal en ${pupils} is de deler. ${bars} : ${pupils} geeft ${bars}/${pupils} reep per leerling.`
 };
}
