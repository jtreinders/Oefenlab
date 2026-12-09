const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const dir=path.join(__dirname,'../../site/natuurkunde/krachten');
const M=require(path.join(dir,'krachten-optellen.js'));
const html=fs.readFileSync(path.join(dir,'krachten-tekenen.html'),'utf8');
test('alle varianten houden beide deelkrachtrollen en geven geen resultante cadeau',()=>{
  let foundZero=false;
  for(const mode of ['lijn','schuin','mix'])for(let i=0;i<120;i++){
    const t=M.make(i,mode,()=>((i*637%997)+.5)/998);
    const out=M.drawing(t);
    assert.equal((out.match(/data-krachtrol="f1"/g)||[]).length,1);
    assert.equal((out.match(/data-krachtrol="f2"/g)||[]).length,1);
    assert.match(out,/F₁ =/);assert.match(out,/F₂ =/);
    assert.doesNotMatch(out,/data-krachtrol="resultante"/);
    if(t.som.result.zero)foundZero=true;
  }
  assert.ok(foundZero);
});
test('resultante heeft één kleur bij tekenen én nakijken en geen pijl bij nul',()=>{
  assert.match(html,/\[data-krachtrol="resultante"\]\{color:var\(--resultante\);--kracht:var\(--resultante\)\}/);
  assert.match(html,/if\(!t\.som\.result\.zero\)\$\('oplossing'\)\.innerHTML='<g data-krachtrol="resultante">/);
  assert.match(html,/somNul\(\)\|\|oplossingSom/);
  assert.match(html,/Fᵣₑₛ · resultante/);
});
