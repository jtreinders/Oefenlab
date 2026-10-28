import {writeFileSync} from 'node:fs';
import {generate,publicQuestion,feedback,skills,coverageKeys} from './index.mjs';
import {solve,answerFromPublic} from './tests/orakel.mjs';
const lines=['# Reproduceerbare docentvoorbeelden 4E','','Alle 360 vaardigheid/tier/variant/inhoudscellen. Seeds liggen vast. Antwoorden onafhankelijk uit zichtbare tekst gecontroleerd. Dit is materiaal voor docentreview, geen uitgevoerde docent- of leerlingproef.',''];
let n=0;
for(const [skillId,m] of Object.entries(skills))for(let tier=1;tier<=5;tier++)for(const variant of m.variants)for(const structure of m.structures){
 const seed=10000+n*37,q=generate({skillId,tier,variant,structure,seed}),p={...publicQuestion(q),skillId},expected=answerFromPublic(p,solve(p));
 if(!feedback(q,expected).correct)throw Error('Onjuist voorbeeld');
 const answer=q.answer.kind==='choice'?p.data.options.find(o=>o.value===expected).label:`${expected} ${q.unit}`;
 const wrong=q.answer.kind==='choice'?p.data.options.find(o=>o.value!==expected).value:q.patterns[0].value;
 lines.push(`## ${++n}. ${skillId} — ${m.label}`,``,`Tier ${tier}; variant ${variant}; inhoud ${structure}; seed ${seed}.`,``,`Leerdoel: ${m.label}.`,``,`**Leerlingopgave:** ${p.prompt}`,``,p.answerInstruction,``);
 if(p.data.options)lines.push(...p.data.options.map(o=>`- ${o.value}: ${o.label}`),'');
 lines.push(`**Correct antwoord:** ${answer}.`,``,`**Oplossingsstrategie:** ${q.answer.explanation}`,``,...q.hints.map((h,i)=>`${i+1}. ${h}`),``,`**Typische fout:** ${q.answer.kind==='choice'?p.data.options.find(o=>o.value===wrong).label:wrong}. ${feedback(q,wrong).feedback}`,``,`**Waarom dit doel:** ${m.label} is de primaire handeling. ${q.features.exactness==='estimate-in-stated-model'?'De referentie is bij benadering; dit is geen exacte fysieke meting.':q.features.exactness==='measurement-interpretation'?'Het antwoord beoordeelt meetinformatie; het bewijst geen instrumentbediening.':'De gevraagde eenheid en bewerking bepalen het doel; onderliggende rekenstappen krijgen geen extra credit.'}`,``);
}
writeFileSync(new URL('./voorbeelden.md',import.meta.url),lines.join('\n'));
const matrix=['# Dekkingsmatrix 4E','','Let op: de API noemt inhoudsdimensies `structures`. Lengte/massa/inhoud en materiaalnamen zijn inhoudsspreiding, geen drie nieuwe denkhandelingen. De bewijsinterpretatie hieronder is leidend. Context, tier en keuzeletter vormen nooit nieuw bewijs.','', '| ID | Varianten/handelingen | Inhoudsdimensies | Cellen over 5 tiers |','|---|---|---|---|'];
for(const [id,m] of Object.entries(skills))matrix.push(`| ${id} | ${m.variants.join(', ')} | ${m.structures.join(', ')} | ${coverageKeys[id].length*5} |`);
matrix.push('','Totaal 360 cellen. De volledige massatest gebruikt 625 seeds per cel: 225.000 gecontroleerde opgaven. Automatische bereikbaarheid wordt los getest met 2.048 seeds per vaardigheid/tier. Zie testresultaten.txt voor werkelijke dekking en unieke zichtbare opgaven.','',
'## Inhoudelijke bewijsgrenzen','',
'- .001: twee handelingen (grootheid en eenheid kiezen), drie grootheiddomeinen. Een derde kunstmatige handeling is bewust niet toegevoegd. Geen omrekenbewijs.',
'- .002: schatting met referentie en expliciete bandbreedte. Drie domeinen leveren spreiding, geen extra structuur. Geen exact meetbewijs of zelfstandige procentcredit.',
'- .003–007: omzetten, twee maten samenvoegen en verschil na gelijknamig maken; daarnaast zelf invullen versus een foutantwoord verbeteren via keuze. Die keuze is herkenning, geen geschreven uitleg.',
'- .010: afrondinterval en instrumentkeuze op bereik/resolutie. Twee echte handelingen; grootheden zijn inhoudsspreiding. Geen fysieke meetvaardigheid.',
'- .021: eenheden in beide richtingen, duur en eindtijd bepalen; uurgrens en middernacht zijn relevante tijdstructuren. Voor eenheden zijn de varianten twee richtingen, geen verschillende klokvragen.',
'- .024: afstand, tijd en snelheid bepalen; km/min, m/min en m/s zijn echt verschillende noodzakelijke eenheidsroutes.',
'- .025: kosten, hoeveelheid en tarief; kg/g, l/ml en m/cm zijn inhoudsspreiding met verschillende conversiefactoren, geen drie algemene evenredigheidsconstructen.','',
'## Advies voor G2 na integratie','',
'Eis spreiding van primaire handelingen en conversierichtingen. Eis bij .006/.007 dimensionele factoren en de literbrug, bij .021 beide klokgrenzen en de inverse eenheidsrichting, bij .024 alle drie onbekenden met gemengde eenheden. Bij .025 moet omzetting noodzakelijk blijven: zonder omzetting is dit al .004. Ontwerp geen minStructures op basis van alleen het aantal exports. MinContents en aantallen eerste antwoorden pas na kalibratie bepalen.');
writeFileSync(new URL('./dekkingsmatrix.md',import.meta.url),matrix.join('\n')+'\n');
console.log(`${n} voorbeelden onafhankelijk gecontroleerd en geschreven.`);
