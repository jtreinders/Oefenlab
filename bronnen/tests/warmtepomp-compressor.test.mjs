// Doorsnede zuigercompressor. Draai: node --test bronnen/tests/warmtepomp-compressor.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {spawnSync} from 'node:child_process';
const {COMPRESSOR_FASEN,compressorState,dampDeeltjes,compressorImage}=await import('../../site/techniek/warmtepomplab/compressor.js');
const html=readFileSync(new URL('../../site/techniek/warmtepomplab/index.html',import.meta.url),'utf8');

test('vier standen, twee terugslagkleppen en restdamp',()=>{
  assert.deepEqual(COMPRESSOR_FASEN.map(f=>[f.id,f.zuig,f.pers]),[
    ['expansie',false,false],['aanzuigen',true,false],['compressie',false,false],['uitpersen',false,true]]);
  for(let i=0;i<1000;i++){
    const s=compressorState((i+.5)/1000);
    assert.ok(!(s.fase.zuig&&s.fase.pers));
    assert.equal(s.fase.id==='aanzuigen',s.fase.zuig);
    assert.equal(s.fase.id==='uitpersen',s.fase.pers);
  }
  assert.equal(compressorState(.01).aantal,4);
  assert.equal(compressorState(.999).aantal,4);
});

test('krukas en drijfstang zijn geometrisch verbonden; gas blijft in cilinder',()=>{
  for(let i=0;i<1000;i++){
    const s=compressorState((i+.5)/1000);
    assert.ok(Math.abs(Math.hypot(s.krukX-230,s.krukY-314)-44)<1e-8);
    assert.ok(Math.abs(Math.hypot(s.krukX-230,s.krukY-s.zuigerPenY)-118)<1e-8);
    const punten=dampDeeltjes(s,i/100);
    assert.equal(punten.length,s.aantal);
    for(const p of punten){
      assert.equal(p.r,3.25);
      assert.ok(p.x-p.r>=134&&p.x+p.r<=326&&p.y-p.r>=90&&p.y+p.r<=s.zuigerY);
    }
    const beeld=compressorImage(s.u,i/100);
    assert.ok(!beeld.includes('NaN'));
    assert.equal(beeld.includes('data-stroom="zuig"'),s.fase.zuig);
    assert.equal(beeld.includes('data-stroom="pers"'),s.fase.pers);
  }
});

test('compressie: volume neemt af, deeltjesaantal en grootte blijven gelijk, verhitting neemt toe',()=>{
  for(let i=.51;i<.82;i+=.01){
    const a=compressorState(i),b=compressorState(i+.005);
    assert.ok(b.zuigerY<a.zuigerY);
    assert.equal(a.aantal,b.aantal);assert.equal(a.aantal,24);
    assert.ok(b.hitte>a.hitte);
    assert.equal(a.druk,'stijgt');assert.equal(a.temperatuur,'stijgt');
  }
  assert.ok(compressorState(.45).aantal>compressorState(.21).aantal);
  assert.ok(compressorState(.94).aantal<compressorState(.85).aantal);
});

test('module en aansluitingen, stapbediening en reduce motion in werkelijk HTML-script',()=>{
  const script=html.match(/<script type="module">([\s\S]*?)<\/script>/)[1];
  const r=spawnSync(process.execPath,['--input-type=module','--check'],{input:script,encoding:'utf8'});
  assert.equal(r.status,0,r.stderr);
  assert.ok(html.includes('import {COMPRESSOR_FASEN,compressorState,compressorImage}'));
  assert.ok(html.includes('${compressorPanel()}'));
  assert.ok(html.includes("w.markeer==='compressor'?compressorPanel():''"));
  assert.ok(html.includes('syncKlepAnimatie();syncCompressorAnimatie();'));
  assert.ok(html.includes('bindKlep();bindCompressor();'));
  assert.ok(html.includes("if($('#cp-panel')){cpTijd+=dt;tekenCompressor();}"));
  const nodes=new Map();
  for(const id of ['#cp-panel','#cp-pauze','#cp-volgende','#cp-beeld','#cp-stand','#cp-tekst','#cp-druk','#cp-temp','#cp-ruimte'])
    nodes.set(id,{textContent:'',innerHTML:'',attrs:{},setAttribute(k,v){this.attrs[k]=v;}});
  const get=id=>nodes.get(id), btns=COMPRESSOR_FASEN.map(f=>({dataset:{cpFase:f.id},attrs:{},setAttribute(k,v){this.attrs[k]=v;}}));
  get('#cp-panel').querySelectorAll=()=>btns;
  const cpcode=script.slice(script.indexOf('/* ---------- Doorsnede zuigercompressor'),script.indexOf('/* ---------- Vrij proberen'));
  const make=Function('COMPRESSOR_FASEN','compressorState','compressorImage','$','A','MINDER','function zetSpelen(t){A.speelt=t;syncCompressorAnimatie();}\n'+cpcode+'\nreturn {bindCompressor};');
  const a={speelt:true};make(COMPRESSOR_FASEN,compressorState,compressorImage,get,a,false).bindCompressor();
  assert.equal(get('#cp-pauze').textContent,'Pauzeren');
  for(let i=0;i<4;i++){btns[i].onclick();assert.equal(get('#cp-stand').textContent,COMPRESSOR_FASEN[i].naam);assert.ok(!a.speelt);assert.equal(btns[i].attrs['aria-pressed'],'true');}
  get('#cp-volgende').onclick();assert.equal(get('#cp-stand').textContent,COMPRESSOR_FASEN[0].naam);
  get('#cp-pauze').onclick();assert.ok(a.speelt);
  const reduced={speelt:false};make(COMPRESSOR_FASEN,compressorState,compressorImage,get,reduced,true).bindCompressor();
  assert.equal(get('#cp-pauze').disabled,true);
  btns[2].onclick();assert.equal(get('#cp-stand').textContent,COMPRESSOR_FASEN[2].naam);
  assert.ok(!reduced.speelt);
});
