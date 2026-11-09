// Expliciet na lezing van de 200 teksten vastgelegde inhoudelijke besluiten.
// De auteur en beoordelaar zijn dezelfde Codex; geen onafhankelijke tweede review.
import {readFileSync,writeFileSync as writeNative} from 'node:fs';
import {createHash} from 'node:crypto';
import {reference} from './reference.mjs';
const writeFileSync=(path,text)=>{
 if(process.argv.includes('--check')){if(readFileSync(path,'utf8')!==text)throw Error('Artefact wijkt af: '+path);}
 else writeNative(path,text);
};
const dir=new URL('./',import.meta.url),bank=JSON.parse(readFileSync(new URL('candidates.json',dir)));
const doubts=new Map([
 ['fase6-existing-14','De combinatie vaak willen en een nieuwe jas bewaren mist context.'],
 ['fase6-existing-20','Duidelijke uitnodiging is zonder context een overbodig kenmerk.'],
 ['fase6-existing-25','De vraag naar de eigen wil is zonder gesprekssituatie ongewoon.'],
 ['fase6-existing-34','Regelmatig willen slapen klinkt zonder context gekunsteld.'],
 ['fase6-existing-50','Begeleiden na het rennen is mogelijk, maar het verband is niet uitgewerkt.'],
 ['fase6-existing-55','Jij wil is gangbaar, maar voor een schoolmodel verdient jij wilt afstemming.'],
 ['fase6-existing-59','Het bedanken van de timmerman heeft hier geen genoemde aanleiding.'],
 ['fase6-existing-71','De docent horen mist hier een concrete aanleiding of situatie.'],
 ['fase6-existing-74','Dagelijks willen begroeten is zonder context een vreemde combinatie.'],
 ['fase6-existing-75','Een vraag naar de eigen wil om iemand te verstaan is ongewoon.'],
 ['fase6-existing-79','Deze vraag naar het eigen verleden vraagt om een gesprekssituatie.'],
]);
const notes={
 'hoofd-bijzin':'Terwijl verbindt gelijktijdige processen in dezelfde situatie. De bijzin is BWB bij de hoofdzin.',
 nevenschikking:'Twee hoofdzinnen, ieder met eigen onderwerp en persoonsvorm; en verbindt beide.',
 onderschikking:'Omdat noemt een aannemelijke aanleiding. De bijzin is als BWB opgenomen.',
 betrekkelijk:'Die heeft precies één persoonsantecedent. De aanvullende bijzin hoort bij het volledige hoofdzinonderwerp.',
 beknopt:'De uitvoerder is duidelijk, maar de reden om de taak te doen is met op tijd stoppen onvoldoende uitgewerkt.',
 'actief-passief':'Het ondergaande voorwerp is nu onderwerp; wordt plus deelwoord vormen WG. Door-groep is BWB, geen LV.',
 naamwoordelijk:'Is is koppelwerkwoord, tevreden naamwoordelijk deel. Geen WG of LV; OG omvat het hele NWG.',
 'voorzetsel-bepaling':'Wachten op hulp bevat VV; in de werkplaats is een afzonderlijke plaatsbepaling.',
};
const axes=['grammar','meaning','naturalness','answerModels','safety'];
const reviews=bank.records.map(r=>{
 const s=r.sentence,kind=s.kind;
 let note=doubts.get(r.id),meaningDoubt=false;
 if(kind==='beknopt'){note=notes.beknopt;meaningDoubt=true;}
 if(kind==='hoofd-bijzin'&&r.id.endsWith('-5')||kind==='nevenschikking'&&r.id.endsWith('-5')){note='Verven terwijl de verf droogt vraagt om context met verschillende verflagen of oppervlakken.';meaningDoubt=true;}
 if(kind==='voorzetsel-bepaling'&&[0,2,4,7,8,11,12,13].includes(Number(r.id.split('-').at(-1)))){note='Een werkplaats past niet vanzelf bij deze beroeps- of leersituatie.';meaningDoubt=true;}
 const judgments=Object.fromEntries(axes.map(k=>[k,{status:(note&&k==='naturalness'||meaningDoubt&&k==='meaning')?'doubt':'pass',note:k==='safety'?'Tekst gelezen: neutrale werk-, leer- of dagelijkse situatie; geen gevoelige of gevaarlijke opdracht.':k==='answerModels'?(kind?'Alle deelzinrollen vergeleken met tekstgerichte tweede implementatie.':'Bestaande validator en opgeslagen negen modellen gecontroleerd; geen nieuwe blinde referentieanalyse.'):(note&&['naturalness','meaning'].includes(k)?note:notes[kind]||'Korte, grammaticale en begrijpelijke zin; antwoord betreft de vastgelegde doeldeelzin.')} ]));
 if(kind){const ref=reference(s);for(const c of s.clauses)for(const [role,ids]of Object.entries(ref[c.id]))if(JSON.stringify(c[role])!==JSON.stringify(ids))throw Error('Referentieverschil');}
 else if(!r.automatic.grammar.passed||r.automatic.meaning.status!=='rule-pass'||!r.automatic.safety.rulesPassed)throw Error('Bestaande kandidaat faalt automatische controle');
 return {id:r.id,text:s.text,textHash:createHash('sha256').update(s.text).digest('hex'),reviewer:'Codex fase 6 — dezelfde auteur, geen blinde tweede beoordelaar',judgments,contentAccepted:axes.every(k=>judgments[k].status==='pass'),teacherDecision:null,release:false};
});
const chosen=[0,1,2,4,6,7,10,13,19,27,30,32,36,38,39,42,43,48].map(i=>reviews[i]);
for(const kind of Object.keys(notes))chosen.push(...reviews.filter(r=>r.id.startsWith('fase6-'+kind+'-')).slice(0,4));
if(chosen.length!==50)throw Error('Selectie moet 50 zijn');
const selected=chosen.map(r=>({...r,sentence:bank.records.find(x=>x.id===r.id).sentence,teacherReview:{grammar:null,meaning:null,naturalness:null,answerModels:null,safety:null,comment:''}}));
const write=(name,obj)=>writeFileSync(new URL(name,dir),JSON.stringify(obj,null,2)+'\n');
write('reviews.json',{version:'phase6-review-1',sourceDocumentsAvailable:false,independentReview:false,reviews});
write('selected-50.json',{version:'phase6-selection-1',release:false,records:selected});
write('accepted-for-review.json',{release:false,description:'Inhoudelijk door dezelfde Codex beoordeeld; geen docent- of productiegoedkeuring.',ids:reviews.filter(r=>r.contentAccepted).map(r=>r.id)});
write('summary.json',{total:reviews.length,existing:80,extensions:120,selected:50,contentAccepted:reviews.filter(r=>r.contentAccepted).length,doubt:reviews.filter(r=>!r.contentAccepted).length,axes:Object.fromEntries(axes.map(a=>[a,{pass:reviews.filter(r=>r.judgments[a].status==='pass').length,doubt:reviews.filter(r=>r.judgments[a].status==='doubt').length}]))});
let md='# 50 nieuwe zinnen ter beoordeling\n\nGeen docentbesluiten ingevuld. De vijf controles zijn afzonderlijk door dezelfde Codex vastgelegd. Twijfelgevallen zijn gemarkeerd en uitgesloten van de inhoudelijk aanvaarde set. Alle zinnen blijven buiten de leerlingexport.\n\n';
for(const [i,r]of selected.entries()){
 md+=`## ${i+1}. ${r.text}\n\nID: ${r.id}. ${r.contentAccepted?'Inhoudelijk bruikbaar voor verdere review.':'**Twijfel — niet aanvaard.**'}\n\n`;
 for(const [axis,j]of Object.entries(r.judgments))md+=`- ${axis}: **${j.status}** — ${j.note}\n`;
 md+='\nAntwoordmodellen (doeldeelzin main of bestaande doeldeelzin):\n\n';
 for(const [t,a]of Object.entries(r.sentence.answers))md+=`- ${t}: ${Object.entries(a).map(([k,ids])=>k+' = '+(r.sentence.tokens.filter(w=>ids.includes(w.id)).map(w=>w.text).join(' ')||'afwezig')).join('; ')}\n`;
 md+='\nDocentoordeel: … · Opmerking: …\n\n';
}
writeFileSync(new URL('SELECTIE-50.md',dir),md.trimEnd()+'\n');
console.log(readFileSync(new URL('summary.json',dir),'utf8'));
