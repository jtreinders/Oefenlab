// Alleen tekst als invoer. Geen imports uit generator, annotaties, antwoorden of runtimelexicon.
// Gesloten schoolgrammaticale parser, geen blinde tweede beoordelaar.
import {irregular,regular} from '../../tests/lexical-reference.mjs';
const lex=new Map();
for(const [lemma,forms]of Object.entries(irregular)){
 const [present,past,plural,part]=forms,stem=present.endsWith('t')?present.slice(0,-1):present;
 for(const word of [stem,present,past,plural,lemma,part])lex.set(word,lemma);
}
for(const [lemma,stem,end,prefix]of regular){
 for(const word of [lemma,stem,stem+'t',stem+end+'e',stem+end+'en',(prefix==='-'?'':prefix)+stem+(stem.endsWith(end)?'':end)])lex.set(word,lemma);
}
for(const [lemma,forms]of Object.entries({knippen:'knipt geknipt',bakken:'bakt gebakken',verven:'verft geverfd',bewerken:'bewerkt',bespreken:'bespreekt besproken',vertalen:'vertaalt vertaald',reinigen:'reinigt gereinigd',pruttelen:'pruttelt',draaien:'draait',zoemen:'zoemt',schijnen:'schijnt',branden:'brandt',drogen:'droogt',luisteren:'luistert',wachten:'wacht',rekenen:'rekent',haperen:'hapert',naderen:'nadert',dichtgroeien:'dichtgroeit',afbladderen:'afbladdert',voeden:'voeden',beoordelen:'beoordelen',beschrijven:'beschrijven',verbreden:'verbreden',bedienen:'bedienen',beschermen:'beschermen',verbeteren:'verbeteren',verklaren:'verklaren',vermaken:'vermaken',verduidelijken:'verduidelijken',inrichten:'inrichten',onderzoeken:'onderzoeken'}))for(const word of forms.split(' '))lex.set(word,lemma);
const auxiliary=new Set('heb hebt heeft hebben had hadden ben bent is zijn was waren wil wilt willen'.split(' '));
const intransitive=new Set('lachen slapen werken zingen dansen spelen praten rennen wandelen groeien pruttelen draaien zoemen schijnen branden drogen luisteren wachten haperen naderen dichtgroeien afbladderen'.split(' '));
const ditransitive=new Set('geven tonen sturen lenen schenken brengen'.split(' '));
const pronouns=new Set('ik jij hij zij wij jullie mij jou hem haar ons hen hun die dat'.split(' '));
const possessive=new Set('mijn jouw zijn haar ons onze hun'.split(' '));
const adjectives=new Set('nieuwe nieuw dikke dik stevige stevig jonge jong bloeiende vers verse spannende kort korte helder heldere tevreden'.split(' '));
const adverbs=new Set('vandaag gisteren morgen straks vanmiddag vanochtend vanavond eergisteren overmorgen binnenkort vaak soms regelmatig dagelijks meestal daarna'.split(' '));
// Handmatig samengesteld uit de nieuw geschreven situaties; onbekend is een fout, nooit standaard ZN.
const nouns=new Set(`gerecht dichter arts artikel verkoper dozen kunstenaar buurvrouw schilderij buurman boek park zanger school instrument tekening postbode pakket schrijver vriend brief bos muzikant struik wielrenner broodje winkel paraplu bakker vader koffer hond tuin danser munten kat documenten hardloper kok salade onderzoeker sleutel moeder dochter handleiding vriendin zwemmer timmerman tafel spelers plant planten tuinman monteur monteurs auto speler trainer kind boterham maaltijd werktuig leerling docent student opa cadeau chauffeur bus keeper kast roos verhaal tekst tas jas potloden plantje tulp gereedschap maaltijd verhaal kaart koffer oma portret plattegrond gast wiel actrice verpleegkundige pan soep fiets rem verslag printer deadline recept opdracht resultaten veiligheid gasten heg zon doorgang tuinier plan brood oven klant bakkerij klanten keuken garage bibliotheek lak deur hout ontwerp schilder radio woning foto computer fotograaf hulp`.split(/\s+/));
export function reference(text){
 const tokens=[...text.matchAll(/[\p{L}]+|[.,?]/gu)].map((m,index)=>({index,text:m[0],lower:m[0].toLowerCase(),start:m.index,end:m.index+m[0].length,pos:null}));
 const clauses=[];const all=tokens.filter(t=>!/[.,?]/.test(t.lower)).map(t=>t.index);
 const roleSet=()=>({subject:[],pv:[],wg:[],lv:[],mv:[],nwg:[],vv:[],bwb:[],bvb:[]});
 const mark=(ids,pos)=>ids.forEach(i=>{if(tokens[i].pos&&tokens[i].pos!==pos)throw Error('Woordsoortconflict '+tokens[i].text);tokens[i].pos=pos;});
 const np=(ids,at)=>{
  const out=[],first=tokens[ids[at]]?.lower;
  if(!first)throw Error('Naamwoordgroep ontbreekt');
  if(pronouns.has(first)&&!possessive.has(first)){out.push(ids[at]);mark(out,'vn');return out;}
  if(['de','het','een'].includes(first)||possessive.has(first)){
   out.push(ids[at]);mark([ids[at]],possessive.has(first)?'vn':'lw');at++;
   while(adjectives.has(tokens[ids[at]]?.lower)){out.push(ids[at]);mark([ids[at]],'bn');at++;}
   const head=tokens[ids[at]]?.lower;if(!nouns.has(head))throw Error('Onbekend zelfstandig naamwoord '+head+' in '+text);
   out.push(ids[at]);mark([ids[at]],'zn');return out;
  }
  if(nouns.has(first)){mark([ids[at]],'zn');return [ids[at]];}
  throw Error('Onbekende naamwoordgroep '+first+' in '+text);
 };
 const parse=(id,type,ids)=>{
  const roles=roleSet(),c={id,type,boundary:ids,roles};clauses.push(c);
  let a=0;
  const consume=(role,pos)=>{const chosen=np(ids,a);roles[role].push(...chosen);a+=chosen.length;};
  const word=()=>tokens[ids[a]]?.lower;
  if(['nadat','terwijl','omdat','om'].includes(word())){mark([ids[a]],'vw');a++;}
  if(type==='beknopte bijzin'){
   consume('lv');if(word()!=='te')throw Error('Te ontbreekt');mark([ids[a++]],'infinitiefmarkeerder');
   if(!lex.has(word()))throw Error('Onbekende infinitief');roles.wg.push(ids[a]);mark([ids[a++]],'ww');
  }else{
   while(adverbs.has(word())){roles.bwb.push(ids[a]);mark([ids[a++]],'bw');}
   const firstFinite=auxiliary.has(word())||lex.has(word());
   if(!firstFinite)consume('subject');
   // In een bijzin volgen voorwerpen vóór het gezegde; de laatste één/twee werkwoorden vinden we op tekstvorm.
   if(type==='bijzin'||type==='betrekkelijke bijzin'){
    const startVerbs=ids.findIndex((i,j)=>j>=a&&(auxiliary.has(tokens[i].lower)||lex.has(tokens[i].lower)));
    if(startVerbs<0)throw Error('Bijzin zonder werkwoord');
    const verbIds=ids.slice(startVerbs),lemma=lex.get(tokens[verbIds.at(-1)].lower);
    if(ditransitive.has(lemma))consume('mv');
    if(a<startVerbs&&!adverbs.has(word()))consume('lv');
    while(a<startVerbs){if(!adverbs.has(word()))throw Error('Onbekende bepaling');roles.bwb.push(ids[a]);mark([ids[a++]],'bw');}
    roles.pv.push(ids[a]);roles.wg.push(...ids.slice(a));mark(ids.slice(a),'ww');a=ids.length;
   }else{
    const finite=ids[a++];if(!auxiliary.has(tokens[finite]?.lower)&&!lex.has(tokens[finite]?.lower))throw Error('Hoofdzin-PV ontbreekt');
    roles.pv.push(finite);mark([finite],'ww');
    if(firstFinite)consume('subject');
    const tail=ids.at(-1),tailVerb=a<ids.length&&lex.has(tokens[tail].lower)?tail:null;
    const nominal=['is','was'].includes(tokens[finite].lower)&&word()==='tevreden';
    const lemma=lex.get(tokens[tailVerb??finite].lower);
    if(nominal){roles.nwg.push(finite,ids[a]);mark([ids[a++]],'bn');}
    else roles.wg.push(finite,...(tailVerb?[tailVerb]:[]));
    if(tailVerb)mark([tailVerb],'ww');
    while(a<ids.length&&ids[a]!==tailVerb){
     if(adverbs.has(word())){roles.bwb.push(ids[a]);mark([ids[a++]],'bw');continue;}
     if(['in','door','op'].includes(word())){
      const prep=ids[a++],name=tokens[prep].lower,group=np(ids,a);a+=group.length;mark([prep],'vz');
      const role=name==='op'&&tokens[finite].lower==='rekent'?'vv':'bwb';roles[role].push(prep,...group);continue;
     }
     const role=ditransitive.has(lemma)&&!roles.mv.length?'mv':'lv';
     if(intransitive.has(lemma))throw Error('Onverwacht voorwerp bij '+lemma);
     consume(role);
    }
    if(tailVerb)a++;
   }
  }
  if(a!==ids.length)throw Error('Onverwerkte tokens '+id);
  return c;
 };
 const commas=tokens.filter(t=>t.lower===',').map(t=>t.index);
 if(commas.length===2&&tokens[commas[0]+1]?.lower==='die'){
  const start=commas[0],end=commas[1],rel=parse('relative','betrekkelijke bijzin',all.filter(i=>i>start&&i<end));
  const main=parse('main','hoofdzin',all.filter(i=>i<start||i>end));main.roles.subject.splice(2,0,...rel.boundary);main.roles.bvb.push(...rel.boundary);
 }else{
  const link=all.find(i=>['nadat','terwijl','omdat','en','om'].includes(tokens[i].lower));
  if(link===undefined)parse('single','hoofdzin',all);
  else if(link===0){const comma=commas[0];const sub=parse('sub','bijzin',all.filter(i=>i<comma));const main=parse('main','hoofdzin',all.filter(i=>i>comma));main.roles.bwb.push(...sub.boundary);}
  else{const main=parse('main','hoofdzin',all.filter(i=>i<link));const coord=tokens[link].lower==='en',reduced=tokens[link].lower==='om';
   if(coord)mark([link],'vw');
   const sub=parse(coord?'second':reduced?'reduced':'sub',coord?'hoofdzin':reduced?'beknopte bijzin':'bijzin',all.filter(i=>i>link||i===link&&!coord));
   if(!coord)main.roles.bwb.push(...sub.boundary);
  }
 }
 for(const t of tokens){if(/[.,?]/.test(t.lower))t.pos='punct';if(!t.pos)throw Error('Woordsoort ontbreekt: '+t.text);}
 for(const c of clauses)for(const ids of Object.values(c.roles))ids.sort((a,b)=>a-b);
 const main=clauses.find(c=>['main','single'].includes(c.id));
 const answers=Object.fromEntries(['pv','wg','og','lv','mv','zn','lw','bn','vn','nwg','vv','bwb','bvb','hoofdzin','bijzin'].map(topic=>[topic,
 topic==='og'?{onderwerp:main.roles.subject,gezegde:main.roles.nwg.length?main.roles.nwg:main.roles.wg}:
 {woorden:['zn','lw','bn','vn'].includes(topic)?tokens.filter(t=>t.pos===topic).map(t=>t.index):topic==='hoofdzin'?clauses.filter(c=>c.type==='hoofdzin').flatMap(c=>c.boundary):topic==='bijzin'?clauses.filter(c=>c.type!=='hoofdzin').flatMap(c=>c.boundary):main.roles[topic]}]));
 return {tokens,clauses,answers};
}
