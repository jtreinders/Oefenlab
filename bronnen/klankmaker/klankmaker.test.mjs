// Controle van de Klankmaker: maakt de klankmotor op de plek van elke klinker in het schema nog de juiste formanten?
// Draai: node --test bronnen/klankmaker/klankmaker.test.mjs (ongeveer 1 seconde).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { formanten, doelen, afstand } from './kalibreer.mjs';
import { schema, motorStand } from '../../site/nederlands/taallabs/klankmaker/stand.js';
import { standen } from '../../site/nederlands/taallabs/klankmaker/klinkers.js';

test('elke klinker in het schema heeft een geijkte stand', () => {
  for (const k of Object.keys(schema)) assert.ok(standen[k], k);
});
test('de motor maakt per klinker formanten dicht bij een Nederlandse klinker', () => {
  for (const [k, doel] of Object.entries(doelen)) {
    const [voor, hoog, rond] = schema[k];
    // De stembron bevat ruis die per start anders is. Daardoor schuift bijvoorbeeld F1 van oe tussen ongeveer 270 en 340 Hz.
    // Neem de beste van drie metingen en sta een ruime marge toe: de test bewaakt dat de klinkers niet echt verschuiven.
    const metingen = [0, 1, 2].map(() => formanten(motorStand(standen, { voor, hoog, rond, neus: false })));
    const beste = Math.min(...metingen.map(f => f.length === 2 ? afstand(f, doel) : Infinity));
    assert.ok(beste < 0.5, `${k}: ${JSON.stringify(metingen)} tegenover ${doel}`);
  }
});
test('lipproef houdt de werkelijke motortong gelijk; alleen lipopening wordt kleiner',async()=>{
  const {lipProefStand,lipProefMotor}=await import('../../site/nederlands/taallabs/klankmaker/stand.js');
  const a=lipProefStand(0),b=lipProefStand(1);
  assert.deepEqual(a,{voor:1,hoog:1,rond:0,neus:false});
  assert.deepEqual(b,{...a,rond:1});
  const ma=lipProefMotor(standen,0),mb=lipProefMotor(standen,1);
  assert.equal(ma.index,mb.index);assert.equal(ma.diameter,mb.diameter);
  assert.equal(ma.neus,mb.neus);assert.ok(mb.lip<ma.lip);
  assert.equal(ma.index,standen.i.index);assert.equal(ma.diameter,standen.i.diameter);
  // B is een gecontroleerde lipproef en hoeft niet exact de gekalibreerde uu te zijn.
  assert.equal(mb.lip,standen.y.lip);
  const f2 = m => [0,1,2].map(()=>formanten(m)).filter(x=>x.length===2).map(x=>x[1]).sort((a,b)=>a-b);
  const a2=f2(ma), b2=f2(mb);
  assert.ok(a2.length>=2&&b2.length>=2);
  assert.ok(a2[Math.floor(a2.length/2)]-b2[Math.floor(b2.length/2)]>200, 'modelgeluid verandert hoorbaar bij ronden');

});
test('echte uitlegroute vergrendelt de tong, wisselt A/B, en laat vrij proberen los',async()=>{
  const {readFileSync}=await import('node:fs');
  const T=await import('../../site/nederlands/taallabs/taal.js');
  const S=await import('../../site/nederlands/taallabs/klankmaker/stand.js');
  const code=readFileSync(new URL('../../site/nederlands/taallabs/klankmaker/app.js',import.meta.url),'utf8').replace(/^import .*;$/gm,'').replaceAll('import.meta.url','"file:///klankmaker/app.js"');
  let cfg,drawn;
  const nodes=new Map();
  const element=s=>{if(!nodes.has(s))nodes.set(s,{innerHTML:'',textContent:'',setAttribute(){}});return nodes.get(s)};
  const document={getElementById:()=>null,querySelectorAll:()=>[]};
  const scope={...T,...S,standen,$:element,startTaal:()=> 'nl',lab:c=>cfg=c,tekenMond:(el,s)=>drawn={...s},document,window:{addEventListener(){}},localStorage:{getItem:()=>null,setItem(){}},location:{search:''},setTimeout:()=>0,clearTimeout(){}};
  new Function(...Object.keys(scope),code)(...Object.values(scope));
  const ctx={tab:'uitleg',teken(){},meld(){}};
  for(let i=0;i<2;i++){cfg.actie('uitleg-stap:'+i,ctx);assert.doesNotMatch(cfg.teken(ctx).werkblad,/lipproef:/);}
  cfg.actie('uitleg-stap:2',ctx);
  const x=cfg.teken(ctx);
  assert.match(x.werkblad,/Jouw eigen stem/);assert.match(x.werkblad,/Modelgeluid/);
  assert.match(x.werkblad,/lipproef:0" aria-pressed="true"/);
  assert.doesNotMatch(x.werkblad,/id="km-(voor|hoog|rond)"/);
  cfg.naTekenen(ctx); assert.deepEqual(drawn,S.lipProefStand(0));
  cfg.actie('lipproef:1',ctx);assert.deepEqual(drawn,S.lipProefStand(1));
  assert.match(element('#lipproef-stand').textContent,/Lippen: rond/);
  cfg.actie('lipproef:0',ctx);assert.deepEqual(drawn,S.lipProefStand(0));
  cfg.actie('volgende',ctx);assert.equal(cfg.teken(ctx).stappen.index,0);
  ctx.tab='vrij';const f=cfg.teken(ctx);
  assert.match(f.werkblad,/id="km-voor"/);assert.match(f.werkblad,/id="km-hoog"/);
  assert.doesNotMatch(f.werkblad,/lipproef:/);
  ctx.tab='oefen';assert.match(cfg.teken(ctx).werkblad,/Maak de klank/);
});
