import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import * as T from '../../site/nederlands/taallabs/taal.js';
import {voorbeelden} from '../../site/nederlands/taallabs/uitspraak/voorbeelden.js';
const root = new URL('../../site/nederlands/taallabs/uitspraak/',import.meta.url);
const script=readFileSync(new URL('app.js',root),'utf8').replace(/^import .*;$/gm,'');
function app(){
  let cfg, micStarts=0;
  const recorder=()=>({toestand:{fase:'gereed',bericht:''},stop(){},start(){micStarts++}});
  const scope={...T,voorbeelden,mond(){},analyseer(){},tekenSignaal(){},recorder,startTaal:()=> 'nl',HULP:{},lab:c=>cfg=c};
  new Function(...Object.keys(scope),script)(...Object.values(scope));
  const ctx={tab:'uitleg',stopAudio(){},teken(){},meld(){},zetTab(t){this.tab=t}};
  return {cfg,ctx,micStarts:()=>micStarts};
}
test('alle 12 klankparen gebruiken dezelfde luister-kijk-nazegroute, bestaande clips en mondmodel',()=>{
  const {cfg,ctx,micStarts}=app();
  for(const [taal,rij] of Object.entries(voorbeelden)){
    cfg.kies('taal',taal);
    cfg.kies('soort','Klanken en minimale paren');
    for(const v of rij.filter(v=>v.kanten[0].stand)){
      cfg.kies('voorbeeld',v.id);
      for(let i=0;i<3;i++){
        const w=cfg.teken(ctx);
        assert.equal(w.stappen.index,i);
        assert.equal(w.stappen.aantal,3);
        assert.match(w.werkblad,new RegExp(['Luister naar A en B','Kijk naar één verschil','Zeg na en luister opnieuw'][i]));
        for(const k of [0,1]){
          const id=taal+'-'+v.id+'-'+k;
          assert.ok(w.werkblad.includes('data-actie="audio:'+id+':1"'));
          assert.ok(existsSync(new URL('audio/'+id+'.mp3',root)));
        }
        assert.match(w.beeld,/id="mond"/);
        assert.match(w.beeld,/<details><summary>Klankteken \(IPA\) · verdieping<\/summary>/);
        assert.doesNotMatch(w.werkblad,/undefined/);
        cfg.actie('volgende',ctx);
      }
      assert.equal(cfg.teken(ctx).stappen.index,0);
      assert.equal(micStarts(),0);
    }
    cfg.kies('soort','Klemtoon');
    const w=cfg.teken(ctx);
    assert.doesNotMatch(w.werkblad,/Kijk naar één verschil|Luister A:/);
    assert.match(w.beeld,/taal-ritme/);
  }
});
test('bestaande vrije stand en oefenroute blijven intact',()=>{
  const {cfg,ctx}=app();
  ctx.tab='vrij';
  const w=cfg.teken(ctx);
  assert.match(w.werkblad,/data-actie="kant:0"/);
  assert.match(w.beeld,/<small>\/ɑ\/<\/small>/);
  ctx.tab='oefen'; cfg.actie('start',ctx);
  const q=cfg.teken(ctx);
  assert.match(q.werkblad,/Voorbeeld 1 van 6/);
  assert.match(q.werkblad,/Welk woord hoor je/);
  assert.doesNotMatch(q.werkblad,/Luister A:/);
  assert.doesNotMatch(q.beeld,/id="mond"/);
});
