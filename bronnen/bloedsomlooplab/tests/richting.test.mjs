import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const dir = new URL('../../../site/biologie/bloedsomloop/',import.meta.url);
const src = file => readFileSync(new URL(file,dir),'utf8');
const sandbox = {window:{}};
runInNewContext(src('bloedsomloop-uitleg.js'),sandbox);
runInNewContext(src('bloedsomloop-plaat.js'),sandbox);
const U=sandbox.window.UITLEG, P=sandbox.window.PLAAT;
const stap=U.find(o=>o.id==='omloop').stappen[0];

test('de beslisregel gebruikt de echte stroomrichting en zuurstofstand',()=>{
  assert.equal(P.D.longslagader.van,'rechterkamer');
  assert.equal(P.D.longslagader.naar,'longen');
  assert.equal(P.D.longslagader.o2,'arm');
  assert.equal(P.D.longader.van,'longen');
  assert.equal(P.D.longader.naar,'linkerboezem');
  assert.equal(P.D.longader.o2,'rijk');
  assert.deepEqual(Array.from(stap.opt.hl),Array.from(P.KLEIN));
  const [a,b]=stap.tekst.match(/<svg[\s\S]*?<\/svg>/g);
  assert.match(a,/pijl A van rechterkamer naar longen; pijl B van longen naar linkerboezem/);
  assert.ok(!a.includes('#2464ab')&&!a.includes('#ac2438'));
  assert.ok(b.includes('#2464ab')&&b.includes('#ac2438'));
  const geometrie=s=>[...s.matchAll(/<path d="([^"]+)"/g)].map(m=>m[1]);
  assert.deepEqual(geometrie(a),geometrie(b));
  assert.match(stap.tekst,/<details class="kader"><summary>Bekijk het antwoord en de zuurstoftoestand<\/summary>/);
  assert.ok(stap.tekst.indexOf(a)<stap.tekst.indexOf('<details'));
  assert.ok(stap.tekst.indexOf(b)>stap.tekst.indexOf('<details'));
  assert.match(stap.tekst,/A is de longslagader/);
  assert.match(stap.tekst,/B is de longader/);
});

test('werkelijke tekenStap toont de neutrale proef en in details de kleurlaag op alle niveaus',()=>{
  const js=src('bloedsomloop-app.js');
  const begin=js.indexOf('function tekenStap() {'),end=js.indexOf("\n$('#u-vorige')",begin);
  assert.ok(begin>=0&&end>begin);
  const el=new Map(), get=s=>el.get(s)??(el.set(s,{}),el.get(s));
  for (const niv of ['bb','k','tl','vwo']){
    const scope={tekenHulp(){},U,uOnd:U.findIndex(o=>o.id==='omloop'),uStap:0,niv,ondZichtbaar:()=>true,stappenVan:o=>o.stappen,nrVan:o=>o.nr,esc:String,$:s=>s==='#tr-lijst'?null:get(s),$$:()=>[],volgendOnd:()=>1,stopFig:()=>{},toonFig:()=>null,uStop:null};
    const run=new Function(...Object.keys(scope),js.slice(begin,end)+'\ntekenStap();');
    run(...Object.values(scope));
    assert.equal(get('#u-titel').textContent,'De kleine bloedsomloop');
    assert.match(get('#u-tekst').innerHTML,/Volg de pijl, niet de kleur/);
    assert.match(get('#u-stapnr').textContent,/Stap 1 van/);
  }
});
