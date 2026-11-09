// Gesloten, handmatig geannoteerde referentieset. Geen imports uit generator,
// antwoorden, lexicon, regels of inventaris. Geen algemene Nederlandse parser.
import {readFileSync} from 'node:fs';
const words=s=>s.toLowerCase().match(/[\p{L}]+|[.,?]/gu)||[];
const set=s=>new Set(s.split(' '));
const nouns=set('bus foto werktuig uitnodiging pannenkoek monteur chauffeur jas verkoper vader gerecht plant leerling schrift tas tuinman timmerman kind oma moeder cadeau jongen leraar student fotograaf standbeeld docent kaarten boek ouder brief artikel boterham monteurs tafel boom speler trainer leerlingen meisje auto opa sleutel spelers rugzak');
const adjectives=set('schone vriendelijke zwarte verse geduldige sterke witte behulpzame kleine grote bruine kleurrijke oude dikke eenvoudige korte gezonde rode heldere mooie ingewikkelde interessante paarse grijze vuile beschadigde roze bijzondere');
const pronouns=set('ik jij jou mij hij zij');
const adverbs=set('soms eergisteren dagelijks vanmiddag straks gisteren vandaag overmorgen morgen regelmatig');
const infinitives=set('tonen volgen zien eten herlezen verzorgen praten sturen geven bekijken werken rennen wandelen spelen dragen dansen slapen');
export function reference(text,row) {
  const matches=[...text.matchAll(/[\p{L}]+|[.,?]/gu)];
  const tokens=matches.map((m,index)=>({index,text:m[0],start:m.index,end:m.index+m[0].length,pos:null,subtype:null,verbForm:'not-applicable',clause:null}));
  const lower=tokens.map(t=>t.text.toLowerCase());
  const connector=lower.findIndex(w=>['nadat','terwijl','en'].includes(w));
  const comma=lower.indexOf(',');
  const ranges=connector<0?[[0,tokens.length-1,'hoofdzin']]:connector===0?
    [[0,comma,'bijzin'],[comma+1,tokens.length-1,'hoofdzin']]:
    [[0,connector,'hoofdzin'],[connector+(lower[connector]==='en'?1:0),tokens.length-1,lower[connector]==='en'?'tweede-hoofdzin':'bijzin']];
  const specs=row.split(' / ');
  if(specs.length!==ranges.length)throw Error('Deelzinnen ontbreken: '+text);
  const clauses=ranges.map(([start,end,id],ci)=>{
    const fields=specs[ci].split('|');if(fields.length!==5)throw Error('Vijf velden vereist');
    const role={subject:[],pv:[],wg:[],lv:[],mv:[],bwb:[]};
    const assigned=new Set();
    const find=phrase=>{
      const ws=words(phrase);if(!ws.length)return [];
      const hits=[];for(let i=start;i+ws.length<=end;i++)if(ws.every((w,j)=>lower[i+j]===w&&!assigned.has(i+j)))hits.push(i);
      if(hits.length!==1)throw Error('Niet unieke frase '+phrase+' in '+text);
      const ids=ws.map((_,j)=>hits[0]+j);ids.forEach(i=>assigned.add(i));return ids;
    };
    // Volledige groepen, ook alle lidwoorden en kenmerken, expliciet gekozen.
    role.subject=find(fields[0]);role.pv=find(fields[1]);
    const tail=find(fields[2]);role.wg=[...role.pv,...tail].sort((a,b)=>a-b);
    role.lv=find(fields[3]);role.mv=find(fields[4]);
    for(const i of role.pv)Object.assign(tokens[i],{pos:'ww',subtype:'persoonsvorm',verbForm:'persoonsvorm'});
    for(const i of tail){const form=infinitives.has(lower[i])?'infinitief':'voltooid deelwoord';Object.assign(tokens[i],{pos:'ww',subtype:form,verbForm:form});}
    for(let i=start;i<end;i++){
      tokens[i].clause=id;
      if(adverbs.has(lower[i])){role.bwb.push(i);assigned.add(i);}
      if(!assigned.has(i)&&!['nadat','terwijl'].includes(lower[i]))throw Error('Ongeannoteerd zinsdeel '+lower[i]+' in '+text);
    }
    return {id,type:id==='bijzin'?'bijzin':'hoofdzin',boundary:Array.from({length:end-start},(_,i)=>start+i),roles:role};
  });
  for(const t of tokens){const w=t.text.toLowerCase();if(t.pos)continue;
    if(nouns.has(w))t.pos='zn';else if(adjectives.has(w))t.pos='bn';else if(pronouns.has(w)){t.pos='vn';t.subtype='persoonlijk';}
    else if(['de','het'].includes(w))t.pos='lw';else if(adverbs.has(w))t.pos='bw';
    else if(['nadat','terwijl','en'].includes(w)){t.pos='vw';t.subtype=w==='en'?'nevenschikkend':'onderschikkend';}
    else if(/[.,?]/.test(w))t.pos='punct';else throw Error('Onbekende woordsoort '+w);
  }
  const main=clauses.find(c=>c.id==='hoofdzin');
  const topics=Object.fromEntries(['pv','wg','og','lv','mv','zn','lw','bn','vn'].map(topic=>[topic,
    topic==='og'?{onderwerp:main.roles.subject,gezegde:main.roles.wg}:
    {woorden:['zn','lw','bn','vn'].includes(topic)?tokens.filter(t=>t.pos===topic).map(t=>t.index):main.roles[topic]}]));
  return {text,tokens,clauses,topics,subordinateAdverbial:clauses.find(c=>c.type==='bijzin')?.boundary||[],
    conventions:{clauseBoundary:'lokale deelzin inclusief onderschikkend voegwoord, zonder interpunctie',
      topicScope:'zinsdelen: hoofdzin; woordsoorten: hele zin',
      subordinateFunction:'nadat/terwijl-bijzin is bijwoordelijke bepaling van tijd bij de hoofdzin'}};
}
export const rows=()=>readFileSync(new URL('roles.txt',import.meta.url),'utf8').trimEnd().split('\n');
