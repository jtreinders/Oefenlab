import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import test from 'node:test';

const html=readFileSync(new URL('../../site/natuurkunde/druk.html',import.meta.url),'utf8');
const lessons=html.match(/^const lessons=\[\n[\s\S]*?\];/m)?.[0];
const lesson=html.match(/^function lesson\(\)\{.*\}$/m)?.[0];
assert.ok(lessons&&lesson,'De werkelijke uitlegcode moet aanwezig zijn');

test('Druk: alleen het juiste uitlegmoment toont het uitgewerkte schoenvoorbeeld',()=>{
  const nodes=Object.create(null); let draws=0;
  const context=vm.createContext({window:{},$:id=>nodes[id]??=( {innerHTML:'',textContent:''}),draw:()=>{draws++}});
  vm.runInContext(lessons+'\n'+lesson,context);
  for(let topic=0;topic<5;topic++)for(let step=0;step<4;step++){
    context.topic=topic;context.step=step;vm.runInContext('lesson()',context);
    assert.match(nodes.stepText.textContent,new RegExp('^'+(step+1)+'/4'));
    if(topic===3&&step===3){
      assert.match(nodes.theory.innerHTML,/Twee gelijke zoolafdrukken/);
      assert.match(nodes.theory.innerHTML,/150 \+ 150 = 300 cm²/);
      assert.match(nodes.theory.innerHTML,/600 N op beide schoenen samen/);
      assert.match(nodes.theory.innerHTML,/600 \/ 300 = 2 N\/cm² \(20\s000 Pa\)/);
      assert.match(nodes.theory.innerHTML,/Zelfcheck:.*één schoen/);
      assert.match(nodes.theory.innerHTML,/druk verdubbelt: 4 N\/cm²/);
    }else assert.doesNotMatch(nodes.theory.innerHTML,/Voorbeeld: twee schoenen/);
  }
  assert.equal(draws,20);
});
