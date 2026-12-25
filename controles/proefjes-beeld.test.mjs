import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { runInNewContext } from 'node:vm';
const bron=await readFile(new URL('../site/proefjes/proefjes.js',import.meta.url),'utf8');
const env={window:{}};runInNewContext(bron,env);
const P=env.window.PROEFJES;
const vier={
  'omkerende-tekening':'lichtstralen kruisen',
  hevel:'hoogteverschil',
  'drijvende-paperclip':'kuiltje uitvergroot',
  slingerdemper:'minder uitslag'
};
test('ieder proefje heeft een voorspelling en verschillende voor- en natekeningen',()=>{
  for(const p of P){
    assert.equal(p.voorspel.opties.filter(o=>o.goed).length,1,p.id);
    assert.ok(p.tek.voor.startsWith('<svg')&&p.tek.na.startsWith('<svg'),p.id);
    assert.notEqual(p.tek.voor,p.tek.na,p.id);
    assert.ok(p.alt.voor.trim()&&p.alt.na.trim(),p.id);
  }
});
test('vier vernieuwde proefbeelden: geen uitkomst in de voortekening en geen dubbele SVG-ID’s',()=>{
  const svgIds=new Set();
  for(const [id,resultaat] of Object.entries(vier)){
    const p=P.find(p=>p.id===id);
    assert.ok(p,id);
    assert.ok(p.tek.na.includes(resultaat),id);
    assert.ok(!p.tek.voor.includes(resultaat),id);
    for(const fase of ['voor','na']){
      assert.match(p.tek[fase],/data-proefjesbeeld=/);
      for(const [,svgId] of p.tek[fase].matchAll(/\bid="([^"]+)"/g)){
        assert.ok(!svgIds.has(svgId),svgId);
        svgIds.add(svgId);
      }
    }
  }
});

const beeldBron=await readFile(new URL('../site/proefjes/proefbeelden.js',import.meta.url),'utf8');
runInNewContext(beeldBron,env);
const B=env.window.PROEFBEELDEN;
test('elk proefje is beoordeeld en alle rasterbeelden bestaan lokaal met alt-tekst',async()=>{
  assert.deepEqual(Object.keys(B).sort(),Array.from(P,x=>x.id).sort());
  const paden=new Set();
  for(const p of P){
    const r=B[p.id];assert.equal(typeof r.schema,'boolean',p.id);
    for(const fase of ['voor','na']){
      const b=r[fase];if(!b)continue;
      assert.equal(b.file,`beeld/${p.id}-${fase}.webp`);assert.ok(!paden.has(b.file));paden.add(b.file);
      assert.ok(b.alt.trim(),p.id);assert.ok(['foto','illustratie'].includes(b.type));
      const bytes=await readFile(new URL('../site/proefjes/'+b.file,import.meta.url));
      assert.equal(bytes.toString('ascii',0,4),'RIFF');assert.equal(bytes.toString('ascii',8,12),'WEBP');
      if(b.type==='foto'){
        assert.ok(b.credit.trim());assert.match(b.source,/^https:\/\/commons\.wikimedia\.org\//);assert.match(b.licenseUrl,/^https:\/\/creativecommons\.org\//);assert.ok(b.license.trim());
        assert.match(b.note,/WebP/);
      }
    }
  }
  assert.ok(paden.size>0);
});
test('zeepbel vóór bevat niet de uitkomst van het droge of natte rietje',()=>{
  const p=P.find(x=>x.id==='zeepbel-rietje');
  assert.doesNotMatch(p.tek.voor,/knal|blijft heel/);assert.doesNotMatch(p.kort,/knapt|blijft heel/);assert.doesNotMatch(B[p.id].voor.alt,/knapt|blijft heel/);
});
test('schema’s tonen waar nodig de open verbinding en juiste polen',()=>{
  const p=P.find(x=>x.id==='pingpongbal-zinkt');assert.match(p.tek.na,/V179M176 179V135/);
  const q=P.find(x=>x.id==='citroenbatterij');assert.match(q.tek.na,/Koper \(\+\) · zink \(−\)/);assert.match(q.tek.na,/M103 123Q160 90 218 123/);
});

test('peper en zeep: pas na de voorspelling verschijnen voor/na samen met waarnemingsmarkeringen',async()=>{
  const html=await readFile(new URL('../site/proefjes/index.html',import.meta.url),'utf8');
  const app=html.match(/<script>\s*(\(function\(\)[\s\S]*?\}\)\(\);)\s*<\/script>/)[1];
  const p=P.find(p=>p.id==='peper-zeep');
  assert.doesNotMatch(p.kort,/schiet|rand|vlucht/);
  const el=()=>({innerHTML:'',dataset:{},disabled:false,classList:{add(){},remove(){},toggle(){}},setAttribute(){}});
  const nodes=new Map();
  const get=id=>{if(!nodes.has(id))nodes.set(id,el());return nodes.get(id);};
  const choices=p.voorspel.opties.map((_,i)=>({...el(),dataset:{i:String(i)}}));
  const buttons=['voor','na'].map(t=>({...el(),dataset:{t}}));
  const data=new Map();
  const context={window:{PROEFJES:P,PROEF_LABELS:env.window.PROEF_LABELS,PROEFBEELDEN:B,addEventListener(){},scrollTo(){}},
    document:{body:el(),querySelector:get,querySelectorAll:s=>s==='.choice'?choices:s==='.vseg button'?buttons:[],addEventListener(){}},
    localStorage:{getItem:k=>data.get(k)||null,setItem:(k,v)=>data.set(k,v)},location:{hash:'#peper-zeep'}};
  runInNewContext(app,context);
  const stage=()=>get('#stage').innerHTML;
  assert.match(stage(),/peper-zeep-voor\.webp/);
  assert.doesNotMatch(stage(),/peper-zeep-na\.webp|peper-markering|peper-vergelijk/);
  assert.equal(buttons[1].disabled,true);
  buttons[1].onclick();assert.doesNotMatch(stage(),/peper-zeep-na\.webp/);
  // Ook een onjuiste voorspelling onthult het resultaat zonder de scorelogica te wijzigen.
  choices[0].onclick();
  assert.match(stage(),/peper-vergelijk/);
  assert.match(stage(),/peper-zeep-voor\.webp/);
  assert.match(stage(),/peper-zeep-na\.webp/);
  assert.equal((stage().match(/class="peper-markering"/g)||[]).length,1);
  assert.equal((stage().match(/geen foto van een uitgevoerde proef/g)||[]).length,2);
  assert.match(get('#caption').innerHTML,/Oppervlaktespanning kun je niet rechtstreeks zien/);
  buttons[0].onclick();
  assert.doesNotMatch(stage(),/peper-zeep-na\.webp|peper-markering/);
  buttons[1].onclick();assert.match(stage(),/peper-vergelijk/);
  get('#opnieuw').onclick();
  assert.doesNotMatch(stage(),/peper-zeep-na\.webp|peper-markering/);
  assert.equal(buttons[1].disabled,true);
});

test('paperclip: neutrale voorspelling, echte bronfoto voor zeep, en correcte krachtverklaring na onthulling',async()=>{
  const html=await readFile(new URL('../site/proefjes/index.html',import.meta.url),'utf8');
  const app=html.match(/<script>\s*(\(function\(\)[\s\S]*?\}\)\(\);)\s*<\/script>/)[1];
  const p=P.find(p=>p.id==='drijvende-paperclip');
  assert.doesNotMatch(p.titel+' '+p.kort,/drijft|blijft liggen/);
  assert.match(p.dieper,/ook de druk van het verplaatste water/);
  assert.match(p.waarom,/geen echt vlies/);
  const el=()=>({innerHTML:'',dataset:{},disabled:false,classList:{add(){},remove(){},toggle(){}},setAttribute(){}});
  const nodes=new Map();
  const get=id=>{if(!nodes.has(id))nodes.set(id,el());return nodes.get(id);};
  const choices=p.voorspel.opties.map((_,i)=>({...el(),dataset:{i:String(i)}}));
  const buttons=['voor','na'].map(t=>({...el(),dataset:{t}}));
  const data=new Map();
  const context={window:{PROEFJES:P,PROEF_LABELS:env.window.PROEF_LABELS,PROEFBEELDEN:B,addEventListener(){},scrollTo(){}},
    document:{body:el(),querySelector:get,querySelectorAll:s=>s==='.choice'?choices:s==='.vseg button'?buttons:[],addEventListener(){}},
    localStorage:{getItem:k=>data.get(k)||null,setItem:(k,v)=>data.set(k,v)},location:{hash:'#drijvende-paperclip'}};
  runInNewContext(app,context);
  const stage=()=>get('#stage').innerHTML;
  assert.match(stage(),/drijvende-paperclip-voor\.webp/);
  assert.doesNotMatch(stage(),/drijvende-paperclip-na\.webp|Armin Kübelbeck/);
  assert.equal(buttons[1].disabled,true);
  choices[0].onclick();
  assert.match(stage(),/drijvende-paperclip-na\.webp/);
  assert.match(stage(),/Na voorzichtig neerleggen, vóór de zeep/);
  assert.match(stage(),/Armin Kübelbeck/);
  assert.match(stage(),/CC BY-SA 3\.0/);
  assert.match(stage(),/De kracht is niet rechtstreeks zichtbaar/);
  assert.match(get('#caption').innerHTML,/voordat je zeep toevoegt/);
  assert.match(stage(),/Bekijk het verklarende schema/);
  get('#opnieuw').onclick();
  assert.doesNotMatch(stage(),/drijvende-paperclip-na\.webp/);
  assert.equal(buttons[1].disabled,true);
});
