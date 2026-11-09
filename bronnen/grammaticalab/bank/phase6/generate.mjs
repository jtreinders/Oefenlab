import {writeFileSync as writeNative,readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {generate,patterns} from '../../../../site/nederlands/grammaticalab/engine.mjs';
import {extensionKinds,generateExtension} from '../../../../site/nederlands/grammaticalab/extensions.mjs';
import {validate} from '../validate.mjs';
import {semanticQuality} from '../../../../site/nederlands/grammaticalab/scenarios.mjs';
import {inspectSafety} from '../../../../site/nederlands/grammaticalab/safety.mjs';
const writeFileSync=(path,text)=>{
 if(process.argv.includes('--check')){if(readFileSync(path,'utf8')!==text)throw Error('Artefact wijkt af: '+path);}
 else writeNative(path,text);
};
const dir=new URL('./',import.meta.url),records=[];
for(let i=0;i<80;i++){
 const s=generate({seed:600000+i,patternId:patterns[i%patterns.length].id});
 records.push({id:`fase6-existing-${i}`,source:'existing',sentence:s,automatic:{grammar:validate(s),meaning:semanticQuality(s),safety:inspectSafety(s.text)}});
}
for(const kind of extensionKinds) for(let variant=0;variant<15;variant++){
 const s=generateExtension({kind,variant});records.push({id:s.id,source:'extension',sentence:s,automatic:{grammar:'validateExtension',safety:inspectSafety(s.text)}});
}
// Geen oude bank, besluiten of productie-export openen om te schrijven.
writeFileSync(new URL('candidates.json',dir),JSON.stringify({version:'phase6-1',release:'review-only',records},null,2)+'\n');
const preserved=['site/nederlands/grammaticalab/production.mjs','bronnen/grammaticalab/bank/kandidaten.json.gz'];
writeFileSync(new URL('preserved.json',dir),JSON.stringify(preserved.map(path=>({path,sha256:createHash('sha256').update(readFileSync(path)).digest('hex')})),null,2)+'\n');
console.log(records.map((r,i)=>`${i+1}\t${r.id}\t${r.sentence.text}`).join('\n'));
