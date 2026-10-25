import {writeFileSync} from 'node:fs';
import {generate,skills,coverageKeys,publicQuestion,explain} from './index.mjs';
const difference={
 'rk.v.005':'Classificeren en verklaren van een relatie; geen ontbrekend tabelvak zoals rk.v.003, geen eenheidswaarde als einddoel zoals rk.v.004.',
 'rk.v.007':'Het deel is gegeven en het oorspronkelijke geheel onbekend. Bij b.quantity is juist het geheel gegeven.',
 'rk.v.008':'De verandering van begin naar eind staat centraal. Factor terugvinden, grootte vergelijken, optelfouten beoordelen en eind/verandering onderscheiden; geen uitsluitend breukdeel zoals b.quantity. Rekenkundige overlap met rk.v.003 blijft aanwezig.'
};
let doc='# Reproduceerbare docentvoorbeelden — bouwronde 4B\n\nAlle 100 combinaties van vaardigheid, tier, variant en structuur. Antwoorden en hints zijn uitsluitend voor de docent. Tiers zijn voorlopig, geen PO-/vmbo-norm. Genereer opnieuw met `node bronnen/rekenlab/bouwronde4b/voorbeelden.mjs`.\n';
let count=0;
for(const [skillId,m] of Object.entries(skills))for(let tier=1;tier<=5;tier++)for(const variant of m.variants)for(const structure of m.structures){
 const seed=187+count++,q=generate({skillId,tier,variant,structure,seed}),p=publicQuestion(q);
 const correct=q.answer.kind==='choice'?q.data.options.find(o=>o.value===q.answer.value).label:q.answer.values?.join('; ')??q.answer.value;
 doc+=`\n## ${skillId} — tier ${tier}, ${variant}, ${structure}\n\nReproductie: \`generate(${JSON.stringify({skillId,tier,variant,structure,seed})})\`.\n\nLeerdoel: ${m.label}. Tier: ${m.tiers[tier-1]}.\n\n### Leerlingopgave\n\n${p.prompt.split('\n').map(s=>'> '+s).join('\n>\n')}\n\n${p.data.options?p.data.options.map(o=>`- ${o.value}: ${o.label}`).join('\n')+'\n\n':''}${p.answerInstruction}\n\n### Docentinformatie\n\nAntwoord: **${correct}**.\n\n${q.hints.map((h,i)=>`${i+1}. ${h}`).join('\n')}\n\nUitleg: ${explain(q).trim()}\n\nMogelijke misconcepties: ${Object.entries(q.feedbackPatterns).map(([code,feedback])=>`${code}: ${feedback}`).join(' ')}\n\nAfbakening: ${difference[skillId]}\n`;
}
writeFileSync(new URL('./voorbeelden.md',import.meta.url),doc);
let matrix='# Dekkingsmatrix bouwronde 4B\n\nVijf vaardigheidsspecifieke tiers; contextwissels tellen niet als nieuwe inhoud. De gesloten dekkingssleutels combineren handeling en structuur, zonder tier of verhaal.\n\n| Vaardigheid | Tier | Descriptor | Varianten | Structuren |\n| --- | --- | --- | --- | --- |\n';
for(const [id,m] of Object.entries(skills))m.tiers.forEach((t,i)=>{matrix+=`| ${id} | ${i+1} | ${t} | ${m.variants.join(', ')} | ${m.structures.join(', ')} |\n`;});
matrix+='\nVoor .007 zijn aantallen bij tiers 4–5 alleen expliciet opvraagbare gehele ankers; automatische selectie gebruikt daar geld en maten. Geld blijft in exacte centen uitdrukbaar. Bij maten zijn rationale uitkomsten toegestaan. Iedere variant/structuurcombinatie wordt op alle tiers getest.\n\n`contentKey` bevat handeling en taakrelevante waarden; contextnaam en keuzevolgorde ontbreken. Bij .005 hoort het onderscheid tussen tariefregels bij de inhoud. Bij .007 onderscheidt de sleutel aantallen/geld/maten, omdat hun toelaatbare eenheden verschillen. Bij .008 telt de fysieke eenheid niet als nieuwe transformatie.\n\nVoor latere G2-beoordeling zijn vooral de onafhankelijke denkhandelingen belangrijk: beoordeel/verklaar; geheel/aanvullen; eind/factor/vergelijk/fout. Een tier of alleen andere context is geen extra structuur. G2-beleid wordt in deze ronde niet geregistreerd.\n';
matrix+='\nGesloten sleutels uit de gezamenlijke interface:\n\n```json\n'+JSON.stringify(coverageKeys,null,2)+'\n```\n';
writeFileSync(new URL('./dekkingsmatrix.md',import.meta.url),matrix);
