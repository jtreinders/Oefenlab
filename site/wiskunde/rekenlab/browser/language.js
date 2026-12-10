// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Alleen leerlingpresentatie. Generatorinhoud, identiteit en bewijs blijven gelijk.
export function grammar(text){
 const nouns={kinderen:'kind',doosjes:'doosje',potloden:'potlood',dienbladen:'dienblad',broodjes:'broodje',rijen:'rij',stoelen:'stoel',zakjes:'zakje',knikkers:'knikker',bakjes:'bakje',fiches:'fiche',stickers:'sticker',dozen:'doos',boeken:'boek',kaartjes:'kaartje',kaarten:'kaart',mensen:'persoon',voertuigen:'voertuig',pakjes:'pakje',leerlingen:'leerling',appels:'appel',dagen:'dag',enveloppen:'envelop'};
 let s=String(text);
 for(const [plural,singular] of Object.entries(nouns))s=s.replace(new RegExp(`(^|[^\\d.,/])\\b1 ${plural}\\b`,'g'),(_,prefix)=>`${prefix}1 ${singular}`);
 return s.replace(/\b1 lege enveloppen/g,'1 lege envelop')
  .replace(/liggen ook 1 lege envelop/g,'ligt ook 1 lege envelop')
  .replace(/\b1 kind krijgen elk /g,'1 kind krijgt ')
  .replace(/\b1 kind krijgen /g,'1 kind krijgt ')
  .replace(/Er liggen 1 (doosje|envelop)\b/g,'Er ligt 1 $1')
  .replace(/Er zijn 1 (zakje|doos)\b/g,'Er is 1 $1')
  .replace(/Er worden 1 boek uitgedeeld/g,'Er wordt 1 boek uitgedeeld')
  .replace(/op elk van 1 dienblad/g,'op 1 dienblad')
  .replace(/Er gaan 1 persoon mee/g,'Er gaat 1 persoon mee')
  .replace(/passen 1 persoon/g,'past 1 persoon')
  .replace(/Er waren 1 kaart\b/g,'Er was 1 kaart')
  .replace(/zijn er 1\b/g,'is er 1')
  .replace(/blijven er 1 over/g,'blijft er 1 over')
  .replace(/worden er 1 verstuurd/g,'wordt er 1 verstuurd');
}

export function learnerText(q){
 let prompt=grammar(q.prompt),instruction='',form='whole';
 const a=q.answer,d=q.data||{};
 if(a.kind==='remainder'){
  prompt=`${d.n} : ${a.divisor} = ? Hoeveel volle groepjes van ${a.divisor} kun je maken? Hoeveel blijft er over?`;
  form='remainder';instruction='Vul beide vakken in met hele getallen. Blijft er niets over? Vul bij rest 0 in.';
 }else if(a.kind==='fraction'){
  form='fraction';instruction=a.denominator?`Schrijf een breuk met noemer ${a.denominator}. De noemer is het getal onder de breukstreep.`:a.simplified?'Schrijf een breuk als teller/noemer, bijvoorbeeld 3/4. De teller staat boven de breukstreep; de noemer eronder.':'Schrijf een breuk, bijvoorbeeld 3/4. Een heel getal mag ook als dat de uitkomst is.';
 }else if(a.kind==='composite'){
  form='composite';instruction=q.instruction||'Vul elk gelabeld veld in volgens de gevraagde notatie.';
 }else if(a.kind==='sequence'){
  form='sequence';instruction='Zet een puntkomma tussen de antwoorden, bijvoorbeeld 2;3;4.';
 }else if(a.kind==='choice'){
  form='choice';instruction=q.skillId==='rk.g.002'?'Kies één getalnaam.':d.options?'Kies één antwoord.':q.skillId==='c.interpret'?'Schrijf stijgt of daalt.':'Typ één teken: <, = of >.';
 }else if(a.kind==='coordinates'){
  form='coordinates';instruction='Plaats de gevraagde punten. Bij (x; y) ga je eerst horizontaal naar x en dan verticaal naar y.';
 }else if(a.kind==='table'||a.kind==='graph'||q.skillId.startsWith('c.')){
  form=a.kind==='graph'?'graph':a.kind==='table'?'table':'number';
  instruction='Vul getallen in. Gebruik een komma voor decimalen, bijvoorbeeld 0,5. Een exacte breuk zoals 1/2 mag ook.';
 }else instruction='Schrijf een heel getal.';
 prompt=prompt.replace(' (exact delen)','').replace(/ Typ zonder punt of spatie\./g,'').replace(/^Ontbind (\d+)\./,'Splits $1 in de waarden van de cijfers.').replace('Schrijf als teller/noemer.','');
 if(q.skillId==='a.divide')instruction='Schrijf een heel getal. Bij deze opgave blijft niets over.';
 if(q.skillId==='b.equivalent'&&a.kind==='number')instruction='Vul het ontbrekende hele getal in. De teller staat boven de breukstreep; de noemer eronder.';
 if(q.skillId==='b.quantity')instruction='Schrijf het aantal als een heel getal.';
 if(q.skillId==='rk.g.005'){prompt=prompt.replace('één stap tussen twee streepjes','de stap tussen twee streepjes');instruction+=' De ruimte tussen twee streepjes noemen we een interval.';}
 if(q.skillId==='c.fill')prompt=prompt.replace('Het verband is lineair: bij elke stap komt er evenveel bij of af.','Bij een gelijke stap in x verandert y steeds evenveel.').replace('Het verband is lineair: bij een gelijke stap in x verandert y steeds evenveel.','Bij een gelijke stap in x verandert y steeds evenveel.');
 if(q.skillId==='c.read')prompt=prompt.replace('Schrijf het verschil met teken.','Bereken de nieuwe y min de vorige y. Gebruik een minteken als y kleiner wordt.');
 if(q.skillId==='c.interpret')prompt=prompt.replace('Schrijf het verschil met teken.','Bereken de nieuwe y min de vorige y. Gebruik een minteken als y kleiner wordt.');
 if(/^rk[.]g[.]0(3[6-9]|4[0-3])$/.test(q.skillId)){
  if(a.kind==='number'){form='number';instruction='Schrijf een getal. Gebruik een komma voor decimalen. Een gelijkwaardige exacte breuk mag ook.';}
  if(d.options){form='choice';instruction='Kies één antwoord.';}
  if(q.instruction)instruction=q.instruction;
  if(d.task==='place'){form='line-position';}
 }
 if(q.skillId.startsWith('rk.v.')){
  form=a.kind;
  instruction=q.data.options?'Kies één antwoord.':q.skillId==='rk.v.004'?'Vul beide vakken in: eerst per eenheid, daarna de gevraagde waarde. Gebruik exacte getallen, komma’s of breuken zoals 1/2.':'Vul elk leeg vak in. Een exact kommagetal of een breuk zoals 1/2 mag ook.';
 }
 if(q.skillId==='rk.v.007')instruction=q.variant==='aanvullen'?'Vul beide vakken in: eerst het geheel, daarna wat nog nodig is. Een exact kommagetal of een breuk mag.':'Vul het oorspronkelijke geheel in. Een exact kommagetal of een breuk mag.';
 if(['rk.v.010','rk.v.011','rk.v.012','rk.v.013'].includes(q.skillId)&&!d.options){
  instruction='Vul alle gelabelde vakken in. Gebruik exacte getallen, komma’s of breuken zoals 1/2.';
  if(['rk.v.010','rk.v.012'].includes(q.skillId))instruction+=' Vul een procentgetal zonder % in.';
 }
 if(d.percentChangeTerms&&!d.options){
  instruction='Vul beide gelabelde vakken in. Gebruik exacte getallen, komma’s of breuken. Schrijf geen eenheid in de vakken.';
  if(['rk.v.015','rk.v.017','rk.v.018'].includes(q.skillId))instruction+=' Een afname krijgt een minteken. Procentgetallen vul je zonder %-teken in.';
 }
 if(q.instruction&&(a.notation==='decimal'||a.parts?.some(part=>part.notation==='decimal')))instruction=q.instruction;
 if(d.measurement4e){form=a.kind==='number'?'number':a.kind;instruction=q.instruction;}
 // Alleen getoonde getallen: de interne puntnotatie blijft exact en ongewijzigd.
 if(d.arithmetic4j||d.foundation4m||d.fraction4n||d.fraction4o||a.kind==='fields'||a.kind==='round4s-fields'){form=a.kind;instruction=q.instruction;}
 prompt=prompt.replace(/(\d)\.(\d)/g,'$1,$2').replace(/ +/g,' ').trim();
 return {prompt,answerForm:form,answerInstruction:instruction};
}

export function questionHint(q, index = 0){
 const hints=q.answer.hints;
 if(!hints?.length)return q.hint;
 const step=Number.isInteger(index)?Math.max(0,Math.min(hints.length-1,index)):0;
 return hints[step];
}

export function learnerHint(q,fallback=q.hint){
 const d=q.data||{};
 if(q.answer.kind==='remainder')return `Maak zoveel mogelijk volle groepjes van ${q.answer.divisor}. Haal die van ${d.n} af. Wat overblijft is de rest: een heel getal, kleiner dan ${q.answer.divisor}. De rest kan ook 0 zijn.`;
 if(q.skillId==='a.missing')return 'Welk getal hoort bij het vraagteken? Deel de uitkomst van de keersom door het getal dat er al staat.';
 if(q.skillId==='a.divide')return 'Zoek welke keersom bij deze deelsom hoort. Splits het te verdelen aantal zo nodig in twee handige stukken.';
 if(q.skillId==='b.simplify'&&q.answer.kind!=='fields')return 'De teller staat boven de breukstreep; de noemer eronder. Kun je beide door hetzelfde hele getal groter dan 1 delen? Herhaal dat tot het niet meer kan.';
 return grammar(fallback);
}
