#!/usr/bin/env node
import { spawnSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { convert } from './koppel.mjs';
import { assertProduction } from '../../../site/nederlands/grammaticalab/bank-runtime.mjs';
const data = spawnSync('python3', [new URL('./selecteer.py', import.meta.url).pathname], {encoding:'utf8', maxBuffer:30_000_000});
if(data.status !== 0) throw Error(data.stderr);
const sentences = JSON.parse(data.stdout).map(convert).filter(s=>s.admission.safety.rulesPassed);
assertProduction({schemaVersion:1, policy:'quality-safety-v1', sentences});
const out = new URL('../../../site/nederlands/grammaticalab/corpus-production.mjs', import.meta.url);
const text = '// Gegenereerd met bronnen/grammaticalab/corpus/exporteer.mjs. Zinnenlijst: CC BY-SA 4.0.\nexport default ' + JSON.stringify(sentences) + ';\n';
if(process.argv.includes('--check')) {
  if(readFileSync(out,'utf8') !== text) throw Error('Corpus-export is verouderd');
} else writeFileSync(out,text);
console.log(`${sentences.length} toegelaten corpuszinnen; ` + Buffer.byteLength(text) + ' bytes.');
