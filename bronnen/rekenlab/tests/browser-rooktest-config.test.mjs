import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {Script} from 'node:vm';
import {round4xIds} from '../../../site/wiskunde/rekenlab/opgaven4x/runtime.mjs';

const read=name=>readFileSync(new URL(name,import.meta.url),'utf8');

test('906: lichte browserroute en volledige handmatige regressie blijven beschikbaar',()=>{
 assert.equal(round4xIds.length,15);
 const suites=[
  ['browser.cjs','bediening'],
  ['browser-mobile.cjs','mobiel'],
  ['browser-language.cjs','antwoordvormen']
 ];
 for(const [name,mode] of suites){
  const source=read(name);
  assert.doesNotThrow(()=>new Script(source,{filename:name}));
  assert.match(source,/REKENLAB_BROWSER_VOLLEDIG/);
  assert.ok(source.includes("runSuite('"+mode+"')"),name);
  assert.match(source,/else\s*\{/);
 }
 const smoke=read('browser-rooktest.cjs');
 assert.doesNotThrow(()=>new Script(smoke,{filename:'browser-rooktest.cjs'}));
 assert.match(smoke,/round4xIds/);
 assert.match(smoke,/for\(const width of \[390,1280\]\)/);
 assert.match(smoke,/await answer\(pg,q/);
 assert.match(smoke,/webkit\.launch/);
 assert.match(smoke,/\.waitFor\(/);
 assert.doesNotMatch(smoke,/waitForTimeout\s*\(/);
 assert.match(smoke,/REKENLAB_ROOKTEST_SEED/);
});

test('906: acht seconden rond 4V is een maximale elementwachttijd, geen vaste pauze',()=>{
 const source=read('../integratie4v/browser.cjs');
 assert.match(source,/setDefaultTimeout\(8000\)/);
 assert.match(source,/\.round4v'\)\.waitFor\(/);
 assert.doesNotMatch(source,/waitForTimeout\(8000\)|setTimeout\([^,]*,\s*8000\)/);
});
