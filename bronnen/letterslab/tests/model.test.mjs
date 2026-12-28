// Modeltests voor Rekenen met letters (bronnen/wiskundelab/labs/letterslab/lab.js).
// Draai: node --test bronnen/letterslab/tests/model.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {fileURLToPath} from 'node:url';

const pad=fileURLToPath(new URL('../../wiskundelab/labs/letterslab/lab.js',import.meta.url));
const ctx={window:{},Math,Map,Set,Object,Number,String,Array,JSON};vm.createContext(ctx);
// Dezelfde hulpfuncties als motor.js, zonder DOM.
vm.runInContext(`const esc=t=>String(t);const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));const kies=a=>a[rnd(0,a.length-1)];
const hussel=a=>a.slice().sort(()=>Math.random()-.5);
const nl=n=>{const r=Math.round(n*1000)/1000;return (Object.is(r,-0)?'0':String(r)).replace('.',',').replace('-','−');};
const ggd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b){[a,b]=[b,a%b];}return a;};
const lees=(k,f)=>f;const bewaar=()=>{};const $=()=>null;const toon=()=>{};const caption=()=>{};const schuif=()=>'';const vrijKop=()=>'';const HULP={};
`+fs.readFileSync(pad,'utf8'),ctx);
const L=ctx.window.Letterslab;
const herleid=s=>{const v=L.leesVT(s);return v?L.toonVT(v):null;};
const nakijk=(inv,goed,opts)=>L.formuleVeld('=',L.leesVT(goed),opts).check(inv);

test('herleiden met meerdere letters',()=>{
  const gevallen=[['3a + 5a − 2a','6a'],['4a+3b-a+2b','3a + 5b'],['3a·4b','12ab'],['2a·5a','10a²'],['-3x*4xy','−12x²y'],
    ['(2a)^3','8a³'],['(a³)²','a⁶'],['a^3*a^4','a⁷'],['3(a+2)-2(a-1)','a + 8'],['(a+b)(a-b)','a² − b²'],
    ['a/2+a/3','5a/6'],['2a/3*6/a','4'],['3/a+2/a','5/a'],['a/3:2','a/6'],['2,5a + 1,5a','4a']];
  for(const [inv,uit] of gevallen)assert.equal(herleid(inv),uit,inv);
});

test('onleesbare invoer geeft null',()=>{
  for(const inv of ['a2','3a+','(a+1','a/(a+1)','€5'])assert.equal(L.leesVT(inv),null,inv);
});

test('alleen een helemaal herleid antwoord is goed',()=>{
  assert.ok(nakijk('5a','2a+3a'));assert.ok(nakijk('a²','a*a'));assert.ok(nakijk('12ba','3a*4b'));assert.ok(nakijk('-2x+8','-2(x-4)'));
  assert.ok(nakijk('5a/6','a/2+a/3',{breuk:true}));
  for(const [inv,goed,o] of [['2a+3a','5a'],['a*a','a^2'],['3·4ab','12ab'],['-2(x-4)','-2x+8'],['10/12a','5a/6',{breuk:true}],['a/2+a/3','5a/6',{breuk:true}],['5a/6','5a/6']])
    assert.equal(nakijk(inv,goed,o),false,inv);
});

test('gerichte feedback bij bekende fouten',()=>{
  const g=L.leesVT('a^2');assert.match(L.formuleDiag(['a*a'],g),/a²/);
  assert.match(L.formuleDiag(['a12'],L.leesVT('a^12')),/\^/);
  assert.match(L.formuleDiag(['2x-8'],L.leesVT('-2x+8')),/tekens/);
});

test('wetenschappelijke notatie lezen',()=>{
  assert.deepEqual({...L.leesWet('4,5·10⁶')},{m:4.5,e:6});
  assert.deepEqual({...L.leesWet('3,2 x 10^-4')},{m:3.2,e:-4});
  assert.equal(L.leesWet('20·10^7').m,20);
  assert.equal(L.leesWet('hallo'),null);
});

test('elke gegenereerde opgave is met het eigen antwoord op te lossen',()=>{
  for(const lv of L.LEVELS)for(let i=0;i<300;i++){
    const q=lv.maak();
    assert.ok(!/undefined|NaN/.test(q.big+q.res),`${lv.title}: ${q.big}`);
    for(const s of q.steps){
      if(s.type==='keuze'){assert.equal(s.opts.filter(o=>o.ok).length,1,`${lv.title}: ${q.big}`);continue;}
      for(const v of s.velden){
        if(!v.check){assert.ok(Number.isFinite(v.a),`${lv.title}: ${q.big}`);continue;}
        const antw=v.toon==='(alle termen)'?q.steps.at(-1).velden[0].toon:v.toon;
        assert.ok(v.check(antw),`${lv.title}: ${q.big} → ${antw}`);
      }
    }
  }
});

test('de getoonde uitkomst is gelijk aan de opgave (behalve wetenschappelijke notatie)',()=>{
  const asc=t=>t.replace(/−/g,'-').replace(/·/g,'*').replace(/:/g,'/');
  for(const lv of L.LEVELS.slice(0,5))for(let i=0;i<200;i++){
    const q=lv.maak(),[links,rechts]=q.res.split(' = ');
    const a=L.leesVT(asc(links)),b=L.leesVT(asc(rechts));
    assert.ok(a&&b&&L.gelijkVT(a,b),`${lv.title}: ${q.res}`);
  }
});
