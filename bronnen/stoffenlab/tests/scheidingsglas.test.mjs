import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { test } from 'node:test';
import assert from 'node:assert/strict';

const bron = naam => readFileSync(new URL('../src/'+naam,import.meta.url),'utf8');
const esc = s => String(s).replaceAll('"','&quot;');
const { APP } = runInNewContext(`${bron('viz.js')}\n${bron('scheidingsglas.js')}\n({APP})`,{esc,nl:Math.round,window:{}});

test('Filtreren onderscheidt beginmengsel, filtraat en echt residu',()=>{
  const leeg = APP.filtreren({t:0,labels:true});
  assert.match(leeg,/data-proefbeeld="filtreren"/);
  assert.match(leeg,/>filterpapier<\/text>/);
  assert.doesNotMatch(leeg,/data-fase=/);
  const zand = APP.filtreren({t:1,res:'#c9a15a'});
  assert.match(zand,/data-fase="residu"/);
  assert.match(zand,/data-fase="filtraat"/);
  const zout = APP.filtreren({t:1,labels:true,res:'rgba(0,0,0,0)'});
  assert.doesNotMatch(zout,/data-fase="residu"|>residu<\/text>/);
  assert.match(zout,/data-fase="filtraat"/);
});

test('Bij destilleren verschijnen condensatie en opvang pas na de start',()=>{
  const koud = APP.destilleren({t:0,labels:true});
  assert.match(koud,/>koelwater<\/text>/);
  assert.doesNotMatch(koud,/data-fase=|°C/);
  const warm = APP.destilleren({t:.65,labels:true,temp:82,liq:'#db826e'});
  assert.match(warm,/data-fase="damp-condensatie"/);
  assert.match(warm,/data-fase="destillaat"/);
  assert.match(warm,/82 °C/);
  assert.match(warm,/#db826e/);
});

test('Genummerde oefeningen houden hun ankers en tonen geen oplossingslabels',()=>{
  for (const [model,n] of [['filtreren',4],['destilleren',5]]) {
    const svg=APP[model]({t:.5,nums:Array.from({length:n},(_,i)=>i+1)});
    assert.match(svg,new RegExp(`data-ruimte-model="${model}"`));
    assert.equal([...svg.matchAll(/class="ntag"/g)].length,n);
    assert.doesNotMatch(svg,/>filterpapier<|>residu<|>filtraat<|>koelwater<|>destillaat<|>thermometer</);
  }
});

test('Bezinken en centrifugeren tonen bij een oplossing geen verzonnen bezinksel',()=>{
  assert.match(APP.bezinken({t:1,soort:'vast'}),/data-fase="bezinksel"/);
  assert.doesNotMatch(APP.bezinken({t:1,soort:'geen'}),/data-fase="bezinksel"/);
  assert.match(APP.centrifugeren({t:1,soort:'vast'}),/data-fase="radiaal-residu"/);
  assert.doesNotMatch(APP.centrifugeren({t:1,soort:'geen'}),/data-fase="radiaal-residu"/);
});
test('Indampen zonder niet-vluchtige stof laat geen verzonnen kristallen achter',()=>{
  assert.match(APP.indampen({t:1,soort:'opgelost'}),/data-fase="indampresidu"/);
  assert.doesNotMatch(APP.indampen({t:1,soort:'geen'}),/data-fase="indampresidu"/);
});
test('Bij destilleren begint damptransport vóór het vloeistofniveau stijgt',()=>{
  const svg=APP.destilleren({t:.12});
  assert.match(svg,/data-fase="damp-condensatie"/);
  assert.doesNotMatch(svg,/data-fase="destillaat"/);
  assert.match(APP.destilleren({t:.55}),/data-fase="destillaat"/);
});
test('De tuit zit gecentreerd net in de open hals van de opvangkolf',()=>{
  for(const [m,cx] of [['filtreren',147],['destilleren',279]]){
    const svg=APP[m]({t:.6});
    const gevonden=svg.match(/data-erlenmeyer="[^"]+" data-hartlijn="(\d+)" data-mond="(\d+)" data-tuituiteinde="(\d+)"/);
    assert.ok(gevonden,m);
    const [,lijn,mond,tip]=gevonden.map(Number);
    assert.equal(lijn,cx);
    assert.ok(tip>mond&&tip-mond<22);
    assert.match(svg,new RegExp(`M${cx} [0-9.]+q`));
  }
});

function oefenProef(){
  const nodes=new Map();
  const node=()=>({dataset:{},setAttribute(k,v){this[k]=v;}});
  const document={querySelector:id=>{
    if(!nodes.has(id))nodes.set(id,node());
    return nodes.get(id);
  }};
  const soorten=['filtreren','bezinken','centrifugeren','extraheren','adsorberen','indampen','destilleren'];
  const knoppen=soorten.map(k=>({...node(),dataset:{k}}));
  let view, beeld;
  const matchMedia=()=>({matches:true});
  const context={window:{matchMedia,OefenlabAnimatie:{now:()=>0}},matchMedia,testDocument:document,showView:v=>{
    view=v;
    if(v.after){
      beeld={wa:{parentElement:{dataset:{}}},wb:{}};
      v.after({querySelector:k=>beeld[k.slice(1)]});
    }
  }};
  const init=runInNewContext(`
    const lerp=(a,b,t)=>a+(b-a)*t, easeIO=t=>t;
    ${bron('viz.js')}
    ${bron('scheidingsglas.js')}
    globalThis.document=testDocument;
    ${bron('zoom.js')}
    ${bron('verken.js')}
    const METH=Object.fromEntries(${JSON.stringify(soorten)}.map(x=>[x,{op:'stofeigenschap'}]));
    const LABFN={scheid:[labScheid]};
    let buildWalks;
    const cap=(a,b)=>a+' '+b, cap1=s=>s, vPair=(a,b,cap)=>({a,b,cap});
    const fbSet=(el,klasse,tekst)=>Object.assign(el,{klasse,tekst});
    ${bron('scheidingsproef.js')}
    LABFN.scheid[0]
  `,context);
  init({querySelectorAll:()=>knoppen});
  return {
    mengsel:value=>nodes.get('#smix').onchange({target:{value}}),
    doel:value=>{const el=nodes.get('#zoutdoel');el.value=value;el.onchange();},
    methode:k=>knoppen.find(b=>b.dataset.k===k).onclick(),
    status:()=>nodes.get('#ketenstatus').textContent,
    terug:()=>nodes.get('#sfb'),
    beeld:()=>beeld,
    bijschrift:()=>view.cap,
    reset:()=>nodes.get('#keten-opnieuw').onclick(),
  };
}

test('Bij hetzelfde zoute water bepaalt het gewenste product de methode',()=>{
  const p=oefenProef();
  p.mengsel('zout water');
  p.methode('indampen');
  assert.equal(p.terug().klasse,'good');
  p.methode('destilleren');
  assert.equal(p.terug().klasse,'bad');
  p.doel('water');
  p.methode('indampen');
  assert.equal(p.terug().klasse,'bad');
  p.methode('destilleren');
  assert.equal(p.terug().klasse,'good');
});

test('Zand blijft in het filter, het zoute filtraat voedt de tweede stap',()=>{
  const p=oefenProef();
  p.mengsel('zand + zout + water');
  p.methode('indampen');
  assert.match(p.status(),/Stap 1 van 2/);
  assert.equal(p.terug().klasse,'bad');
  p.methode('filtreren');
  assert.match(p.status(),/Stap 2 van 2/);
  assert.match(p.terug().tekst,/filtraat.*opgelost zout/);
  assert.match(p.beeld().wa.innerHTML,/data-fase="residu"/);
  assert.match(p.beeld().wa.innerHTML,/data-fase="filtraat"/);
  assert.match(p.beeld().wb.innerHTML,/#3f9a4c/); // opgeloste natriumionen
  assert.match(p.beeld().wb.innerHTML,/#c9a15a/); // achtergebleven zand
  p.methode('indampen');
  assert.match(p.bijschrift(),/filtraat van stap 1/);
  assert.match(p.beeld().wa.innerHTML,/data-fase="indampresidu"/);
  assert.doesNotMatch(p.beeld().wb.innerHTML,/#c9a15a/); // geen zand meer
  assert.match(p.status(),/Klaar/);
  p.reset();
  assert.match(p.status(),/Stap 1 van 2/);
});

test('Uitleg van de keten toont eerst filtreren, dan indampen, met voorspellen en benoemde producten',()=>{
  const statusNode={};
  const document={querySelector:id=>id==='[data-scheidings-stap]'?statusNode:null};
  const frames=[];
  const matchMedia=()=>({matches:false});
  const context={window:{matchMedia,OefenlabAnimatie:{now:()=>0,frame:f=>frames.push(f)}},matchMedia,testDocument:document};
  const walks=runInNewContext(`
    const lerp=(a,b,t)=>a+(b-a)*t, easeIO=t=>t;
    ${bron('viz.js')}
    ${bron('scheidingsglas.js')}
    globalThis.document=testDocument;
    ${bron('zoom.js')}
    ${bron('verken.js')}
    const LABFN={scheid:[labScheid]};
    let buildWalks=()=>({
      sf:[{h:'Filtreren'},{h:'Filtreren werkt niet bij een oplossing'},{h:'Bezinken en afschenken'},{h:'Centrifugeren'}],
      se:[{h:'Extraheren'},{h:'Adsorberen'}],
      sk:[{h:'Indampen'},{h:'Destilleren'}],
      sch:[{h:'Hoe kies je?'},{h:'Niet opgelost'},{h:'Opgelost'},{h:'Twee stappen'}]
    });
    const cap=(a,b)=>a+' '+b;
    ${bron('scheidingsproef.js')}
    buildWalks()
  `,context);
  assert.match(walks.sf[1].p,/Helder is niet hetzelfde als zuiver/);
  assert.equal(walks.sch.length,5);
  assert.match(walks.sch[3].p,/Voorspel.*filter.*opvangkolf/);
  assert.match(walks.sch[4].p,/helder filtraat.*Voorspel/);
  const run=stap=>{
    const v=stap.v(), nodes={wa:{parentElement:{dataset:{}},isConnected:true},wb:{}};
    v.after({querySelector:k=>nodes[k.slice(1)]});
    assert.match(v.cap,/role="status"/);
    const start=statusNode.textContent;
    frames.shift()(2200);
    const midden=statusNode.textContent;
    frames.shift()(4400);
    return {start,midden,eind:statusNode.textContent,...nodes};
  };
  const zout=run(walks.sf[1]);
  assert.match(zout.eind,/helder.*opgelost zout/);
  assert.doesNotMatch(zout.wa.innerHTML,/data-fase="residu"/);
  assert.match(zout.wa.innerHTML,/data-fase="filtraat"/);
  const filter=run(walks.sch[3]);
  assert.match(filter.start,/Mengsel: zand/);
  assert.match(filter.midden,/opgelost zout gaan door/);
  assert.match(filter.eind,/Filter.*zand.*Opvangkolf.*zout water/);
  assert.match(filter.wa.innerHTML,/data-fase="residu"/);
  assert.match(filter.wa.innerHTML,/data-fase="filtraat"/);
  assert.match(filter.wb.innerHTML,/#3f9a4c/);
  assert.match(filter.wb.innerHTML,/#c9a15a/);
  const damp=run(walks.sch[4]);
  assert.match(damp.midden,/Water verdampt/);
  assert.match(damp.eind,/zoutkristallen/);
  assert.match(damp.wa.innerHTML,/data-fase="indampresidu"/);
  assert.doesNotMatch(damp.wb.innerHTML,/#c9a15a/);
});
