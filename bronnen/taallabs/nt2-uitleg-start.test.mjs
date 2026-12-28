import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import * as taal from '../../site/nederlands/taallabs/taal.js';
import {lessen} from '../../site/nederlands/taallabs/nt2/lessen.js';
import {uitlegStart,steunwoorden} from '../../site/nederlands/taallabs/nt2/uitleg-start.js';
import * as koppelen from '../../site/nederlands/taallabs/nt2/vakwoorden-koppelen.js';
import arabisch from '../../site/nederlands/taallabs/nt2/arabisch.js';
import syrisch from '../../site/nederlands/taallabs/nt2/syrisch.js';
import oekraiens from '../../site/nederlands/taallabs/nt2/oekraiens.js';
import russisch from '../../site/nederlands/taallabs/nt2/russisch.js';
import engels from '../../site/nederlands/taallabs/nt2/engels.js';
import spaans from '../../site/nederlands/taallabs/nt2/spaans.js';

test('iedere route gebruikt de eigen bestaande eerste kaart, maximaal drie echte steunwoorden en een bestaande opname',()=>{
  assert.equal(lessen.length,Object.keys(steunwoorden).length);
  for(const les of lessen){
    const kaart=les.kaarten[0], woorden=steunwoorden[les.id];
    assert.ok(woorden.length>0&&woorden.length<=3,les.id);
    for(const w of woorden)assert.ok(kaart.voorbeeld.toLowerCase().includes(w.toLowerCase()),les.id+': '+w);
    if(les.soort==='bouw') assert.deepEqual(woorden.join(' '),kaart.voorbeeld.replace(/[.!?]$/,''));
    assert.ok(existsSync(new URL('../../site/nederlands/taallabs/nt2/audio/'+kaart.id+'.mp3',import.meta.url)));
    const tekst=uitlegStart(les,kaart,taal.esc,taal.audioPlus);
    assert.ok(tekst.includes(taal.esc(kaart.voorbeeld)));
    assert.ok(tekst.indexOf('1. Luister')<tekst.indexOf('2. Kijk')&&tekst.indexOf('2. Kijk')<tekst.indexOf('3. Doe zelf'));
    assert.match(tekst,/Nederlandse computerstem/);
    assert.match(tekst,/Je hoeft niets op te nemen/);
  }
});

test('werkelijke NT2-app toont bij elke eerste uitleg de audio vóór de rest; de oude routes blijven bestaan',()=>{
  const source=readFileSync(new URL('../../site/nederlands/taallabs/nt2/app.js',import.meta.url),'utf8').replace(/^import .*;\n/gm,'');
  let config;
  const scope={...taal,...koppelen,lessen,uitlegStart,arabisch,syrisch,oekraiens,russisch,engels,spaans,lab:v=>{config=v;},HULP:{},localStorage:{getItem:()=>'',setItem(){}}};
  new Function(...Object.keys(scope),source)(...Object.values(scope));
  for(const les of lessen){
    config.kies('niveau',les.niveau);config.kies('les',les.id);config.kies('steun','ar');
    const ctx={tab:'uitleg',teken(){},stopAudio(){}};
    const eerste=config.teken(ctx), id=les.kaarten[0].id;
    assert.equal(eerste.stappen.index,0);
    assert.ok(eerste.werkblad.includes('data-actie="audio:'+id+':1"'),les.id);
    assert.ok(!eerste.beeld.includes('data-actie="audio:'),les.id);
    assert.match(eerste.werkblad,/1\. Luister/);
    assert.match(eerste.beeld,/lang="ar" dir="rtl"/);
    for(let i=1;i<=2;i++){
      config.actie('uitleg-stap:'+i,ctx);
      const volg=config.teken(ctx);
      assert.equal(volg.stappen.index,i);
      assert.ok(!volg.werkblad.includes('1. Luister'));
      assert.match(volg.beeld,/data-actie="audio:/);
    }
    config.actie('uitleg-stap:0',ctx);
    const vrij=config.teken({tab:'vrij'}), oefen=config.teken({tab:'oefen'});
    assert.ok(!vrij.werkblad.includes('1. Luister')&&!oefen.werkblad.includes('1. Luister'));
    assert.match(vrij.beeld,/data-actie="audio:/);
    assert.match(oefen.werkblad,/Leerpad/);
  }
});
