import {readFileSync} from 'node:fs';
import {test} from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {titratie} from '../../site/scheikunde/verdieping/evenwichtsmodel.js';
const source=readFileSync(new URL('../../site/scheikunde/titreerlab.html',import.meta.url),'utf8');
const js=source.match(/<script>\s*([\s\S]*?)<\/script>/)[1];
const block=(a,b)=>js.slice(js.indexOf(a),js.indexOf(b));
const ctx=vm.createContext({matchMedia:()=>({matches:false}), document:{querySelector(){return this.el;},el:{innerHTML:''}}});
vm.runInContext(block('const $=','/* ============================================================\n   APPARATUUR')+block('function curveAnnotations','function drawCurve')+block('function drawCurve','/* ============================================================\n   UITLEG')+block('function drawLive','/* ---------- stap-voor-stap: zo titreer je ---------- */')+'\nlet T; let tab;',ctx);
const run=x=>vm.runInContext(x,ctx);
test('inline script parses',()=>assert.doesNotThrow(()=>new vm.Script(js)));
test('strong and weak titration at 25 °C',()=>{
  assert.equal(run('pHof({cA:0.1,cB:0.1,vA:10},10)'),7);
  assert.ok(Math.abs(titratie('strong',20,.1,20,.1)-7)<.01);
  const p=titratie('weak',20,.1,20,.1);
  assert.ok(p>8.5&&p<9);
});
test('real indicator bands with separately labeled points',()=>{
  run("T={cA:0.1,vA:10,cB:0.1,ind:'broomthymolblauw',vB:10.05,observedEnd:10.05,mode:3,log:[[0,1.48],[10.05,10.1]]};drawLive()");
  let h=ctx.document.el.innerHTML;
  assert.match(h,/6,0–7,6/);assert.match(h,/10,00 mL, pH 7,00/);assert.match(h,/10,05 mL/);
  assert.match(h,/class="eq-mark"/);assert.match(h,/class="end-mark"/);
  run("T.ind='thymolblauw';delete T.observedEnd;drawLive()");
  h=ctx.document.el.innerHTML;assert.match(h,/1,2–2,8 en 8,0–9,6/);assert.doesNotMatch(h,/class="end-mark"/);
});
test('no calculated eq marker in exercise until solved',()=>{
  run("T={cA:0.1,vA:10,cB:0.1,ind:'broomthymolblauw',vB:10.05,observedEnd:10.05,mode:2};tab='oefen';drawCurve()");
  assert.doesNotMatch(ctx.document.el.innerHTML,/class="eq-mark"/);
  assert.match(ctx.document.el.innerHTML,/class="end-mark"/);
  run("T.revealCurve=true;drawCurve()");
  assert.match(ctx.document.el.innerHTML,/class="eq-mark"/);
  run("tab='uitleg';delete T.revealCurve;delete T.observedEnd;drawCurve()");
  assert.match(ctx.document.el.innerHTML,/class="eq-mark"/);assert.doesNotMatch(ctx.document.el.innerHTML,/class="end-mark"/);
});
