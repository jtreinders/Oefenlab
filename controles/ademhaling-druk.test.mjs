import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {runInNewContext} from 'node:vm';
const dir=new URL('../site/biologie/ademhaling/',import.meta.url);
const uitleg=await readFile(new URL('ademhaling-uitleg.js',dir),'utf8');
const env={window:{}};runInNewContext(uitleg,env);
test('Borst- en buikademhaling leggen luchtdruk uit en klokmodel onderscheidt beweging van stilstand',()=>{
  const stappen=env.window.UITLEG.find(x=>x.id==='ademhalen').stappen;
  for(const naam of ['Borstademhaling','Buikademhaling']){
    const s=stappen.find(x=>x.titel===naam);
    assert.equal(s.fig,'plaat');
    assert.match(s.tekst,/luchtdruk in de longen wordt even lager dan buiten/);
    assert.match(s.tekst,/luchtdruk in de longen wordt even hoger dan buiten/);
  }
  const buik=stappen.find(x=>x.titel==='Buikademhaling').tekst;
  const keten=buik.match(/<ol class="ademketen">([\s\S]*?)<\/ol>/)[1];
  assert.equal((keten.match(/<li>/g)||[]).length,4);
  assert.match(keten,/omlaag[\s\S]*groter[\s\S]*lager dan buiten[\s\S]*naar binnen/);
  const klok=stappen.find(x=>x.titel==='Het klokmodel');
  assert.equal(klok.fig,'klok');
  assert.match(klok.tekst,/luchtstroom|lucht meer stroomt/);
  assert.match(klok.tekst,/weer gelijk aan de buitenlucht/);
  assert.match(klok.tekst,/geen borstademhaling met bewegende ribben/);
});
test('klokmodel geeft richtingfeedback bij iedere schuifbeweging, ook halverwege',async()=>{
  const app=await readFile(new URL('ademhaling-app.js',dir),'utf8');
  const code=app.match(/lab\.klok = \(function \(\) \{[\s\S]*?\n\}\)\(\);/)[0];
  const el=()=>({value:'0',innerHTML:'',attrs:{},on:{},addEventListener(k,f){this.on[k]=f;},setAttribute(k,v){this.attrs[k]=v;}});
  const nodes=Object.fromEntries(['#k-fig','#k-vlies','#k-vergelijk','#k-tekst','#k-vliesw'].map(k=>[k,el()]));
  const sl=nodes['#k-vlies'], uitvoer=nodes['#k-tekst'], standen=[];
  const lab={};
  runInNewContext(code,{lab,$:k=>nodes[k],F:{klok:()=>({svg:'<svg/>',start:d=>{d._klok=v=>standen.push(v);}})},TK:{uniek:s=>s},fb:(soort,kop,t)=>kop+' '+t});
  lab.klok.start();
  assert.match(uitvoer.innerHTML,/Vlies op deze stand/);
  for(const [v,richting,druk,woord] of [[25,'naar binnen','lager','omhoog'],[50,'naar binnen','lager','half'],[100,'naar binnen','lager','omlaag'],[75,'naar buiten','hoger','omlaag'],[50,'naar buiten','hoger','half'],[0,'naar buiten','hoger','omhoog']]){
    sl.value=String(v);sl.on.input();
    assert.match(uitvoer.innerHTML,new RegExp('lucht stroomt '+richting));
    assert.match(uitvoer.innerHTML,new RegExp('even '+druk+' dan buiten'));
    assert.match(uitvoer.innerHTML,/weer gelijk aan buiten/);
    assert.equal(sl.attrs['aria-valuetext'],'vlies '+woord);
    assert.equal(standen.at(-1),v/100);
  }
  sl.on.input();assert.match(uitvoer.innerHTML,/Vlies op deze stand/);
  lab.klok.start();assert.match(uitvoer.innerHTML,/Vlies op deze stand/);
});
