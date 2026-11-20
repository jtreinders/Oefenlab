// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
export const meta={
 id:'rk.g.024',label:'Het geheel kiezen en de breuk bepalen',variants:['aflezen','redeneren'],
 tiers:['Genoemde grens en andere grens vergelijken','Grens uit een werkplaatsafspraak afleiden','Gelijke en ongelijke stukken beoordelen','Een andere eenheid toepassen en breuken vergelijken','Een geschikte indeling kiezen en een bewering toetsen']
};

export function make(tier,variant,random){
 const reason=variant==='redeneren';
 const short=random(3,5),long=short+random(1,3),marked=random(1,short-1);
 const shortCode=random(1,2),longCode=3-shortCode;
 const marks=Array.from({length:long},(_,i)=>i>=short-marked&&i<short);
 const widths=Array(long).fill(2);
 const unequal=tier>=3&&!(tier===4&&reason)&&random(0,1)===1;
 if(unequal){
  const i=(tier===3||tier===5)&&reason?random(short,long-1):random(0,short-1);
  widths[i]=random(3,4);
 }
 const wholes=[{code:shortCode,end:short},{code:longCode,end:long}].sort((a,b)=>a.code-b.code);
 const equal=code=>new Set(widths.slice(0,wholes[code-1].end)).size===1;
 const chosen=tier===5&&reason&&equal(shortCode)!==equal(longCode)?shortCode:random(1,2);
 const chosenIsShort=chosen===shortCode;
 const name=chosenIsShort?'het korte kader':'het lange kader';
 const task=[
  reason?'Kies het kader met de meeste stukken.':`Gebruik het kader met de ${chosen===1?'doorgetrokken':'gestreepte'} lijn.`,
  reason?`De werkstrook stopt bij de eerste eindlijn ${chosenIsShort?'van links':'van rechts'}. Gebruik die werkstrook als geheel.`:`Alleen ${name} is in gebruik. Welk geheel hoort daarbij?`,
  reason?`Beoordeel de strook tot de ${chosenIsShort?'binnenste':'buitenste'} eindlijn.`:`Beoordeel alleen de stukken binnen het kader met de ${chosen===1?'doorgetrokken':'gestreepte'} lijn.`,
  reason?`Je begon met Geheel ${3-chosen}. Gebruik nu het andere geheel.`:`Een rol telt van het begin tot de ${chosenIsShort?'eerste':'laatste'} eindlijn. Gebruik die rol als geheel.`,
  reason&&equal(shortCode)!==equal(longCode)?'Kies het enige geheel waarin alle stukken even groot zijn.':`Gebruik het kader dat ${chosenIsShort?'het eerst':'het laatst'} eindigt als je van links kijkt.`
 ][tier-1];
 const code=tier===1&&reason?longCode:chosen,even=equal(code),end=wholes[code-1].end;
 const fields=[
  {label:'Nummer van het gekozen geheel',value:code,feedback:'Volg de gevraagde grens vanaf het begin van de strook.'},
  {label:'Alle stukken in dat geheel even groot? 1 = ja, 2 = nee',value:even?1:2,feedback:'Vergelijk de breedte van de stukken binnen het gekozen kader.'}
 ];
 fields.push(
  {label:'Teller',value:even?marked:null,showWhen:'1',feedback:'Tel alleen de stukken met een × in het gekozen geheel.'},
  {label:'Noemer',value:even?end:null,showWhen:'1',feedback:'Tel alle stukken binnen de eindlijn van het gekozen geheel.'},
  {label:'Waarom? 1 = de stukken verschillen in breedte, 2 = er zijn te weinig gekleurde stukken',value:even?null:1,showWhen:'2',feedback:'Een telling werkt alleen als elk stuk evenveel van het geheel voorstelt.'}
 );
 let more='Bij gelijke stukken geef je teller en noemer. Vereenvoudig de breuk niet. Bij ongelijke stukken kies je waarom tellen niet werkt.';
 if(tier===4&&reason){
  fields.push({label:'Wordt de breuk kleiner (1) of groter (2) bij de wissel?',value:code===longCode?1:2,feedback:'Het aantal gemarkeerde stukken blijft gelijk. Vergelijk de twee gehelen.'});
  more+=' Vergelijk ook met het oude geheel.';
 }
 if(tier===5&&reason){
  fields.push({label:'Aantal gemarkeerde stukken binnen het andere kader',value:marked,feedback:'Kijk welke gemarkeerde stukken binnen de andere eindlijn vallen.'});
  more+=' Tel ook de gemarkeerde stukken binnen het andere kader.';
 }
 return {
  prompt:`${task} Beide kaders beginnen links bij dezelfde lijn. De stukken met een × zijn gekleurd. Kies het geheel en beoordeel de stukken. ${more}`.trim(),
  instruction:'Vul in elk vak het gevraagde hele getal in.',
  visual:{kind:'reference-wholes',widths,marks,wholes},
  fields,content:[widths,marks,code,wholes],unequal:!even,
  hints:['Zoek in de vraag bij welke eindlijn het geheel stopt.','Vergelijk de breedtes binnen die eindlijn. Bekijk welke stukken een × hebben.',even?'Tel de ×-stukken voor de teller en alle even grote stukken voor de noemer.':'Ongelijke breedtes betekenen dat een klein stuk en een breed stuk niet als hetzelfde breukdeel tellen.'],
  explanation:even?`Geheel ${code} heeft ${end} even grote stukken. Daarvan hebben ${marked} stukken een ×. Dat geeft ${marked}/${end}.`:`In Geheel ${code} hebben de stukken verschillende breedtes. Alleen het aantal stukken tellen geeft daarom geen geldige teller en noemer.`
 };
}
