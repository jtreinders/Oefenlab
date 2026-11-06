import fs from 'node:fs';import {probe} from './tests/antipatronen.mjs';import {generate as old,publicQuestion as oldPublic} from '../bouwronde4g/index.mjs';import {generate,publicQuestion} from './index.mjs';
const regression=[];
// Exact dezelfde 1000 seeds × drie grootheden als de vier .010-aanvallen #292.
// Controleer het structurele herstel: geen aangeboden interval of conclusie-opties.
for(const [before,tier,after]of [['mogelijk',3,'toetswaarde'],['combineren',4,'combineren'],['verschil',5,'verschil'],['instrument',5,'foutbudget']]){let removed=0;for(const structure of ['lengte','massa','inhoud'])for(let seed=0;seed<1000;seed++){const a=oldPublic(old({skillId:'rk.m.010',tier,variant:before,seed,structure}));const b=publicQuestion(generate({tier,variant:after,seed,structure}));if(!a.data.options||b.data.options||!b.fields.some(f=>f.kind==='number'))throw Error('Antwoordlekregressie');removed++;}regression.push({before,after,trials:3000,leakingOptionSetRemoved:removed});}
const result={regression,blindStrategies:probe(300)};fs.writeFileSync(new URL('antipatronen.json',import.meta.url),JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify(result,null,2));
