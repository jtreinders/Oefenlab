import {readFileSync, writeFileSync} from 'node:fs';
import {generate, generatorVersion} from '../../../site/wiskunde/rekenlab/generators.mjs';
import {skills} from '../../../site/wiskunde/rekenlab/skills.mjs';
import {questionHint} from '../../../site/wiskunde/rekenlab/language.mjs';

const read = file => JSON.parse(readFileSync(new URL(file, import.meta.url), 'utf8'));
const {rows} = read('dekking.json');
const {profiles} = read('../../../overdracht/rekenlab-vaardighedenbank-ontwerp/plaatsingsprofielen.json');
const versions = ['2.30.0', generatorVersion];
const seeds = Array.from({length:32}, (_, seed) => seed);
const tiers = [1, 2, 3, 4, 5];
const goalsBySkill = new Map(Object.keys(skills).map(id => [id, []]));
for (const row of rows) for (const id of row.activeRuntimeIds) goalsBySkill.get(id).push(row.id);

function inspect(skillId, variant, tier, version) {
 const questions = seeds.map(seed => generate({skillId, variant, tier, seed, generatorVersion:version}));
 const family = questions[0].generatorId;
 if (questions.some(q => q.generatorId !== family || !q.features.contentKey || !questionHint(q)))
  throw Error(`Oefencontract ontbreekt bij ${skillId} ${variant} stap ${tier}`);
 return {
  family,
  visible: new Set(questions.map(q => JSON.stringify([q.prompt, q.instruction, q.data]))).size,
  contents: new Set(questions.map(q => q.features.contentKey)).size,
  structures: new Set(questions.map(q => q.features.coverageKey)).size,
 };
}

const skillsTable = [
 ['Vaardigheid', 'Variant', 'Runtimefamilie', 'Ontwerp-ID’s', ...tiers.map(tier => `Stap ${tier}`)],
];
for (const [id, {variants}] of Object.entries(skills)) for (const variant of variants) {
 const results = tiers.map(tier => versions.map(version => inspect(id, variant, tier, version)));
 const cell = ({visible, contents, structures}) => `${visible}/${contents}/${structures}`;
 skillsTable.push([id, variant, results[0].at(-1).family, goalsBySkill.get(id).join(', '),
  ...results.map(([before, after]) => cell(before) === cell(after) ? cell(after) : `${cell(before)} → ${cell(after)}`)]);
}

const grades = ['po5', 'po6', 'po7', 'po8', 'vo1', 'vo2', 'vo3', 'vo4'];
const yearsTable = [['Leerjaar', 'Introductie', 'Verstevigen', 'Opnieuw oefenen', 'Ontbrekende routes (ID’s)']];
for (const grade of grades) {
 const inGrade = phase => rows.filter(row => profiles[row.schoolPlacement.profile][phase].includes(grade));
 const phases = ['introduce', 'consolidate', 'revisit'].map(inGrade);
 const missing = new Set(phases.flat().filter(row => !row.fullGoalCovered).map(row => row.id));
 yearsTable.push([grade, ...phases.map(group => group.length), [...missing].join(', ') || 'Geen binnen de catalogus']);
}

const check = process.argv.includes('--check');
for (const [name, table] of [['generatorfamilies.tsv', skillsTable], ['leerjaren.tsv', yearsTable]]) {
 const file = new URL(name, import.meta.url);
 const content = table.map(row => row.join('\t')).join('\n') + '\n';
 if (check) {
  if (readFileSync(file, 'utf8') !== content) throw Error(`${name} is verouderd`);
 } else {
  writeFileSync(file, content);
 }
}
console.log(`${rows.length} ontwerpdoelen, ${goalsBySkill.size} vaardigheden, ${skillsTable.length - 1} varianten, ${tiers.length} tiers, ${seeds.length} seeds per cel en generatorversie.`);
