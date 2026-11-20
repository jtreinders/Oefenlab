// Vastleggen/verifiëren vanuit ongewijzigde main, nooit uit de kandidaat.
import {execFileSync} from 'node:child_process';
import {mkdtempSync,readFileSync,writeFileSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import assert from 'node:assert/strict';
const baseline='d0fe5eaeeeb9134c6a49647afbe6854e3c4b0243',dir=mkdtempSync(join(tmpdir(),'registry2110-'));
try{
 execFileSync('git',['archive','--output='+join(dir,'base.tar'),baseline,'site/wiskunde/rekenlab']);execFileSync('tar',['-xf',join(dir,'base.tar'),'-C',dir]);
 const {skills,coveragePolicies}=await import(pathToFileURL(join(dir,'site/wiskunde/rekenlab/skills.mjs')));
 const fixture={baseline,version:'2.11.0',skills,coveragePolicies},bytes=JSON.stringify(fixture,null,2)+'\n',dest=new URL('./registry-2110.json',import.meta.url);
 if(process.argv.includes('--capture'))writeFileSync(dest,bytes,{flag:'wx'});else assert.equal(readFileSync(dest,'utf8'),bytes);
 console.log('74 historische definities en policies uit ongewijzigde main vastgelegd/gecontroleerd.');
}finally{rmSync(dir,{recursive:true,force:true});}
