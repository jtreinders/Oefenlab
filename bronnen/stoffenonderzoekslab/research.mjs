// Onderzoeksgegevens horen bij de bestaande proefstatus; geen tweede simulatiemodel.
import {initial,materials,mixtures,measurements,objectVolume,fmt} from './engine.mjs';

export const experiments={
 properties:'Vergelijk veilige eigenschappen van onbekende monsters.',safety:'Herken een risico en kies veilig gedrag.',
 mix:'Voorspel of een stof oplost of bezinkt.',filter:'Ontdek wat door het filter gaat.',solvent:'Onderzoek oplossen en verdampen in alcohol.',
 scale:'Weeg een voorwerp of de inhoud van een glas.',cylinder:'Lees volume af met de juiste schaal.',box:'Bepaal volume met lengte, breedte en hoogte.',
 immersion:'Meet volume met verplaatst water.',units:'Reken massa en volume om.',compare:'Vergelijk materialen bij gelijk volume.',
 density:'Bepaal dichtheid uit massa en volume.',tank:'Verklaar drijven, zweven en zinken.',heat:'Onderzoek uitzetten bij verwarmen.'
};
export const prompts={properties:'Welke eigenschappen helpen je een monster te herkennen?',safety:'Welke handeling voorkomt contact met een gevaarlijke stof?',mix:'Ontstaat een oplossing of een suspensie?',filter:'Welke stoffen houdt een filter tegen?',solvent:'Wat gebeurt met alcohol en geurstof bij verdampen?',scale:'Hoe bepaal je de massa van alleen de inhoud?',cylinder:'Hoe lees je dit volume betrouwbaar af?',box:'Hoe verandert het volume als je één afmeting verandert?',immersion:'Hoe bepaal je het volume van een onregelmatig voorwerp?',units:'Hoe schrijf je dezelfde hoeveelheid in een andere eenheid?',compare:'Welk materiaal heeft bij gelijk volume de grootste massa?',density:'Blijft de dichtheid gelijk als je meer van dezelfde stof neemt?',tank:'Welke dichtheid bepaalt of het blokje drijft?',heat:'Wat verandert bij het verwarmen van aluminium?'};
export const tasks={
 guided:{label:'Begeleid onderzoeken · klas 1',mode:'density',question:'Heeft een groter blokje aluminium een andere dichtheid?',plan:'Houd aluminium als materiaal. Meet bijvoorbeeld bij 10, 20 en 40 cm³. Bewaar elke meting. Bereken telkens massa / volume. Vergelijk je antwoorden.',reason:'Gebruik drie metingen van aluminium met verschillende volumes. Leg uit wat gelijk blijft.'},
 independent:{label:'Zelfstandig onderzoeken · klas 2',mode:'compare',question:'Hoe vergelijk je de massa van twee materialen eerlijk?',plan:'Kies twee verschillende materialen. Kies zelf een volume dat voor beide gelijk is. Bewaar de vergelijking. Herhaal bij een ander gelijk volume.',reason:'Vergelijk twee materialen bij twee volumes. Benoem wat je veranderde en wat je gelijk hield.'},
 challenge:{label:'Onderzoeksuitdaging · verdieping',mode:'immersion',question:'Verandert de uitkomst als je met een andere beginstand meet?',plan:'Kies één voorwerp. Meet bij beginstanden 40, 50 en 60 mL. Noteer telkens de eindstand en bereken het verschil. Bewaar de drie metingen.',reason:'Gebruik drie beginstanden voor hetzelfde voorwerp. Verklaar waarom eindstand en verschil niet hetzelfde zijn.'}
};
export const firstHints={properties:'Vergelijk minstens twee eigenschappen. Een kleur alleen is niet genoeg.',safety:'Kies gedrag dat contact met de onbekende stof voorkomt.',mix:'Kun je door het mengsel heen kijken? Denk ook aan bezinken.',filter:'Een gewoon filter houdt korrels tegen. Denk aan de grootte van opgeloste deeltjes.',solvent:'Houd oplossen en verdampen uit elkaar. Welke stof verdampt?',scale:'De weegschaal meet massa in g. Hoort de massa van het glas ook bij de inhoud?',cylinder:'Lees op ooghoogte. Bepaal eerst hoeveel mL één klein streepje is.',box:'Gebruik alle drie afmetingen. Het antwoord is een volume.',immersion:'De eindstand is water én voorwerp samen. Welke stand moet je ervan aftrekken?',units:'Blijf bij dezelfde grootheid. Naar een kleinere eenheid wordt het getal groter.',compare:'Vergelijk dezelfde volumes. Massa alleen zegt niet welk materiaal dichter is.',density:'Massa staat in g, volume in cm³. Dichtheid is massa per cm³: deel, vermenigvuldig niet.',tank:'Vergelijk de dichtheid van het blokje met die van de vloeistof. Alleen massa is niet genoeg.',heat:'De massa blijft gelijk. Kijk wat er met het volume gebeurt.'};

export function createResearch(task=''){
 return {version:1,fields:{},rows:[],task,revision:0,notice:'',checked:false,complete:false,hints:0,phase:0};
}
const fieldIds=['predictionNote','observationNote','conclusion','explanationNote','explanationChoice','questionNote','planNote','identify','safeChoice','mixPrediction','filterPrediction','tankPrediction','solventPrediction','beginRead','endRead','endPrediction','densityMass','densityVolume','densityFormula','convertValue','from','to'];
export {fieldIds};
export function invalidate(s,label){
 const r=s.research;r.previousPrediction=r.predictionBefore||r.fields.mixPrediction||r.fields.filterPrediction||r.fields.tankPrediction||r.fields.solventPrediction||r.fields.endPrediction||r.fields.predictionNote||'';r.revision++;r.checked=false;r.complete=false;r.phase=0;r.hints=0;r.started=false;r.endSaved=false;r.predictionBefore='';
 r.notice=`Instelling aangepast: ${label}. Je eerdere notities en meetregels blijven bewaard met hun proefopzet. Voorspel en meet opnieuw voor deze instelling.${r.previousPrediction?' Eerdere voorspelling: '+r.previousPrediction:''}`;
 for(const key of ['conclusion','explanationNote','explanationChoice','identify','safeChoice','mixPrediction','filterPrediction','tankPrediction','solventPrediction','beginRead','endRead','endPrediction','densityMass','densityVolume','densityFormula'])delete r.fields[key];
 s.prediction='';
}
export function takeMeasurement(s){
 const m=measurements(s),base={mode:s.mode,revision:s.research.revision,setup:'',measured:'',values:{},calculated:null};
 switch(s.mode){
 case 'scale':if(!s.experiment)throw Error('Lees eerst de massa af.');return {...base,setup:`${s.load}${s.load==='vast voorwerp'?' · '+s.material+' · '+s.volume+' cm³':''} · tarra ${fmt(s.tare)} g`,measured:`Aflezing ${fmt(m.scale)} g · totaal ${fmt(m.total)} g · leeg glas 65 g`,values:{scale:m.scale,total:m.total,empty:65}};
 case 'cylinder':if(s.eye!==0)throw Error('Zet de kijkhoogte eerst op ooghoogte.');return {...base,setup:`Maatcilinder tot ${s.max} mL · ooghoogte`,measured:`Volume ${fmt(s.level)} mL`,values:{volume:s.level}};
 case 'box':return {...base,setup:`Balk · ingesteld: lengte ${s.l} cm, breedte ${s.b} cm, hoogte ${s.h} cm`,measured:'Geen aparte volumemeting; bereken uit de ingestelde afmetingen.',values:{l:s.l,b:s.b,h:s.h}};
 case 'immersion':if(!s.experiment||s.t<1)throw Error('Dompel het voorwerp eerst helemaal onder.');return {...base,setup:`${s.object} · maatcilinder 100 mL`,measured:`Begin ${s.begin} mL · eind ${fmt(m.end)} mL`,values:{object:s.object,begin:s.begin,end:m.end}};
 case 'compare':case 'density':if(!s.experiment)throw Error('Gebruik eerst de meetknop.');return {...base,setup:`${s.material}${s.mode==='compare'?' en '+s.compare:''} · gelijkblijvende temperatuur`,measured:`Volume ${s.volume} cm³ · massa ${s.material} ${fmt(m.mass)} g${s.mode==='compare'?' · massa '+s.compare+' '+fmt(materials[s.compare].rho*s.volume)+' g':''}`,values:{material:s.material,compare:s.compare,volume:s.volume,mass:m.mass,otherMass:s.mode==='compare'?materials[s.compare].rho*s.volume:null}};
 default:throw Error('Bij deze proef verzamel je beschrijvingen in je waarnemingen.');
 }
}
export function calculatedResult(s){const m=measurements(s);return ({scale:s.load==='vast voorwerp'?`${fmt(m.mass)} g`:`${s.liquid} g water`,cylinder:`${s.level} mL`,box:`${m.volume} cm³`,immersion:`${objectVolume(s)} cm³`,density:`${fmt(m.rho)} g/cm³`,compare:'Vergelijking gecontroleerd'})[s.mode]||'';}
export function taskReady(s){
 const r=s.research,rows=r.rows;if(!r.task)return true;
 if(r.task==='guided')return new Set(rows.filter(x=>x.mode==='density'&&x.values.material==='aluminium'&&x.calculated).map(x=>x.values.volume)).size>=3;
 if(r.task==='independent'){const groups=new Map();for(const x of rows.filter(x=>x.mode==='compare'&&x.calculated&&x.values.material!==x.values.compare)){const key=[x.values.material,x.values.compare].sort().join('|');if(!groups.has(key))groups.set(key,new Set());groups.get(key).add(x.values.volume);}return [...groups.values()].some(x=>x.size>=2);}
 if(r.task==='challenge'){const groups=new Map();for(const x of rows.filter(x=>x.mode==='immersion'&&x.calculated)){const key=x.values.object;if(!groups.has(key))groups.set(key,new Set());groups.get(key).add(x.values.begin);}return [...groups.values()].some(x=>x.size>=3);}
 return false;
}
// Alleen bekende instellingen en begrensde leerlingtekst teruglezen; v1-voortgang blijft apart intact.
export function restoreSession(value){
 if(!value||value.version!==2||!Number.isInteger(value.module)||value.module<0||value.module>4)return null;
 const src=value.state;if(!src||!experiments[src.mode])return null;
 const s=initial();s.mode=src.mode;
 for(const key of Object.keys(s)){if(key==='mode')continue;const v=src[key];if(typeof s[key]==='number'&&Number.isFinite(v))s[key]=v;else if(typeof s[key]==='boolean'&&typeof v==='boolean')s[key]=v;else if(typeof s[key]==='string'&&typeof v==='string')s[key]=v.slice(0,200);}
 if(!materials[s.material]||!materials[s.compare]||!mixtures[s.mix]||!['knikker','steen','metalen voorwerp'].includes(s.object)||!['leeg bekerglas','glas met vloeistof','vast voorwerp'].includes(s.load)||!Number.isInteger(s.sample)||s.sample<0||s.sample>8)return null;
 for(const [key,min,max] of [['volume',10,80],['begin',40,60],['l',1,8],['b',1,6],['h',1,6],['liquid',10,100],['temp',20,200],['t',0,1]])s[key]=Math.max(min,Math.min(max,s[key]));
 if(![100,200,500].includes(s.max))s.max=100;s.level=Math.max(0,Math.min(s.max,s.level));if(![-1,0,1].includes(s.eye))s.eye=0;if(![1,1.2,.78].includes(s.fluid))s.fluid=1;if(![1,4,10].includes(s.speed))s.speed=1;s.tare=s.tare===65?65:0;s.playing=false;
 s.observed=Array.isArray(src.observed)?src.observed.filter(x=>['color','odor','look','phase','sol','burn'].includes(x)):[];
 const r=createResearch(tasks[src.research?.task]?src.research.task:'');
 for(const key of fieldIds)if(typeof src.research?.fields?.[key]==='string')r.fields[key]=src.research.fields[key].slice(0,4000);
 r.revision=Number.isInteger(src.research?.revision)?Math.max(0,src.research.revision):0;
 r.rows=Array.isArray(src.research?.rows)?src.research.rows.slice(-30).filter(x=>x&&x.mode===s.mode&&typeof x.setup==='string'&&typeof x.measured==='string'&&x.values&&typeof x.values==='object'&&Object.values(x.values).every(v=>v===null||typeof v==='string'||typeof v==='number'&&Number.isFinite(v))).map(x=>({...x,setup:x.setup.slice(0,500),measured:x.measured.slice(0,1000),calculated:typeof x.calculated==='string'?x.calculated.slice(0,200):null})):[];
 for(const k of ['notice','predictionBefore','previousPrediction'])if(typeof src.research?.[k]==='string')r[k]=src.research[k].slice(0,4000);
 r.started=src.research?.started===true;r.endSaved=src.research?.endSaved===true;
 r.safetyIndex=Number.isInteger(src.research?.safetyIndex)&&src.research.safetyIndex>=0&&src.research.safetyIndex<5?src.research.safetyIndex:0;
 r.checked=src.research?.checked===true;r.complete=src.research?.complete===true;r.phase=r.complete?4:r.checked?4:0;s.research=r;
 return {module:value.module,state:s,version:2};
}

export const explanations={
 properties:['Meerdere eigenschappen samen ondersteunen de herkenning.','Alle witte stoffen zijn dezelfde stof.'],safety:['Een veilige handeling voorkomt onnodig contact met de stof.','Een onbekende stof mag je herkennen door te proeven.'],
 mix:['Een oplossing is helder; een suspensie bevat vaste deeltjes.','Een opgeloste stof is verdwenen.'],filter:['Opgeloste stoffen gaan door een gewoon filter.','Een filter verwijdert altijd opgeloste stoffen.'],solvent:['Alcohol kan verdampen; minder vluchtige geurstof blijft deels achter.','Verdampte alcohol verandert in water.'],
 scale:['Massa van inhoud is samen min leeg, of de aflezing na juiste tarra.','De massa van het glas hoort altijd bij de inhoud.'],cylinder:['Ooghoogte en de schaalverdeling bepalen de juiste aflezing.','Hoger kijken verandert het echte volume.'],box:['Volume is lengte maal breedte maal hoogte.','Volume is de som van de drie afmetingen.'],immersion:['Eindstand min beginstand is het verplaatste watervolume.','De eindstand alleen is het volume van het voorwerp.'],units:['De hoeveelheid blijft gelijk; alleen de eenheid en het getal veranderen.','Bij omrekenen verandert de hoeveelheid stof.'],compare:['Bij gelijk volume heeft het dichtere materiaal meer massa.','Het zwaarste voorwerp heeft altijd de grootste dichtheid.'],density:['Bij dezelfde stof en temperatuur blijft massa gedeeld door volume gelijk.','Dichtheid bereken je met massa maal volume.'],tank:['De dichtheid van het blokje ten opzichte van de vloeistof bepaalt het gedrag.','Alleen de massa bepaalt of iets zinkt.'],heat:['Bij gelijkblijvende massa en groter volume neemt de dichtheid af.','Verwarmen voegt massa toe aan aluminium.']
};
