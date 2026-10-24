import {writeFileSync} from 'node:fs';
import {generate,skills,coverageKeys} from './index.mjs';
let examples='# Docentsteekproef bouwronde 4A\n\n40 opgaven: alle vaardigheid/tier/variantcombinaties, seed 17. Niet voor leerlingpresentatie.\n';
let matrix='# Didactische dekkingsmatrix\n\nTiers zijn voorlopig en vaardigheidsspecifiek, geen leerjaar- of referentieniveau. Elke rij heeft twee varianten.\n\n| Vaardigheid | Tier | Structuur | Varianten |\n| --- | --- | --- | --- |\n';
for(const [skillId,s] of Object.entries(skills))for(let tier=1;tier<=5;tier++){
 matrix+=`| ${skillId} | ${tier} | ${s.tiers[tier-1]} | ${s.variants.join(', ')} |\n`;
 for(const variant of s.variants){const q=generate({skillId,tier,variant,seed:17});
 examples+=`\n## ${skillId} — tier ${tier} — ${variant}\n\n${q.prompt.replaceAll('\n','\n\n')}\n\n${q.data.options?.map(o=>`${o.value}: ${o.label}`).join(' · ')||''}\n\nInvoer: ${q.instruction}\n\nAntwoord: ${q.answer.value||q.answer.values.join(';')}\n\n${q.hints.map((h,i)=>`${i+1}. ${h}`).join('\n')}\n\nUitleg: ${q.answer.explanation}\n\nDekking: \`${q.features.coverageKey}\`. Inhoud: \`${q.features.contentKey}\`.\n`;
 }
}
matrix+='\nDeel-deel en deel-geheel meten betekenis en referentie; geen berekening van een breukdeel van een hoeveelheid. Gelijkwaardigheid meet vergelijking van relaties. Tabellen meten schalen; eenheidswaarde vraagt expliciet twee waarden. Contextwissels leveren geen nieuwe inhoud of extra dekkingsstructuur.\n\nGesloten sleutels:\n\n```json\n'+JSON.stringify(coverageKeys,null,2)+'\n```\n';
writeFileSync(new URL('voorbeelden.md',import.meta.url),examples);writeFileSync(new URL('dekkingsmatrix.md',import.meta.url),matrix);
