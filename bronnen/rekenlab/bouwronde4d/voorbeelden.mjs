import {writeFileSync} from 'node:fs';
import {generate,skills,publicQuestion,explain} from './index.mjs';
import {oracle} from './tests/orakel.mjs';
let doc='# Reproduceerbare docentvoorbeelden — 4D\n\nAntwoorden uit het onafhankelijke tekstorakel. Seeds en parameters staan bij elke opgave. Beoordelen vraagt diagnose van een gegeven foutredenering; rekenen vraagt twee exacte waarden.\n';
let matrix='# Dekkingsmatrix — 4D\n\nElke rij is op iedere tier en in beide varianten bereikbaar. Contextwissels geven geen extra inhoudsdekking. Tiers zijn voorlopige moeilijkheid, geen leerjaarnorm.\n\n| Vaardigheid | Tier | Denkhandeling | Structuren | Varianten |\n| --- | --- | --- | --- | --- |\n';
for(const [skillId,m] of Object.entries(skills))for(let tier=1;tier<=5;tier++){
 matrix+=`| ${skillId} | ${tier} | ${m.tiers[tier-1]} | ${m.structures.join(', ')} | rekenen; beoordelen |\n`;
 for(const variant of m.variants)for(const structure of m.structures){
  const params={skillId,tier,variant,structure,seed:17,context:0},q=generate(params),p=publicQuestion(q);
  doc+=`\n## ${skillId} · tier ${tier} · ${variant} · ${structure}\n\nParameters: \`${JSON.stringify(params)}\`\n\n${p.prompt}\n\n${p.answerInstruction}\n`;
  for(const o of p.data.options??[])doc+=`\n- ${o.value}: ${o.label}`;
  doc+=`\n\n**Antwoord:** ${oracle(p)}\n\n${explain(q)}\n\nHints:\n\n${q.hints.map((h,i)=>`${i+1}. ${h}`).join('\n')}\n`;
 }
}
matrix+='\n## Essentiële bewijsstructuren\n\n- .014: veranderdeel tegenover eindwaarde; stijging, daling, resterend percentage, prijs zonder losse kosten.\n- .015: getekend verschil; oude 100%-basis; relatieve verandering; afleidende nieuwe/andere basis.\n- .016: eindbedrag gegeven; factor van oud naar nieuw; inverse deling; terugvermenigvuldigen als controle.\n- .017: nieuwe basis per stap; factorproduct; twee kortingen; herhaalde groei; groei-daling; drie stappen; gecombineerde verandering.\n- .018: verschil in procentpunten; relatief verschil met startpercentage als noemer; richting; vergelijking van B naar A.\n\nAlleen het eigen primaire ID levert kandidaatbewijs. De twee gevraagde waarden vormen samen één antwoord. Bij latere integratie moeten zowel rekenen als beoordelen en alle relevante structuren in G2 worden vereist; hulp en verbeteringen leveren geen zelfstandig eerste-antwoordbewijs.\n';
writeFileSync(new URL('./voorbeelden.md',import.meta.url),doc);writeFileSync(new URL('./dekkingsmatrix.md',import.meta.url),matrix);
