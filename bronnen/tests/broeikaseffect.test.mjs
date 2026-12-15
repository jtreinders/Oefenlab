// Tests voor de kern van het lab Broeikaseffect. Draai: node --test bronnen/tests/broeikaseffect.test.mjs
import test from 'node:test';import assert from 'node:assert/strict';
const K=await import('../../site/scheikunde/broeikaseffect/kern.js');
test('elke gegenereerde vraag is geldig (alle onderdelen, 400 keer)',()=>{
  for(const L of K.LEVELS)for(let i=0;i<400;i++){const q=K.maakVraag(L.id);
    assert.ok(q.ask&&q.big&&q.stappen.length);assert.ok(q.stappen.some(s=>s.kern),`${q.tag}: geen kernstap`);
    for(const s of q.stappen){assert.ok(s.opties.length>=2,q.tag);assert.equal(new Set(s.opties).size,s.opties.length,`${q.tag}: dubbel`);assert.ok(s.goed>=0&&s.goed<s.opties.length);}}
});
test('rekenen met massaverhouding (Binas, 1 decimaal)',()=>{
  const b=K.BRANDSTOFREKEN.find(x=>x.id==='octaan');assert.deepEqual(K.verhouding(b),{links:228,rechts:704});assert.equal(K.co2Van(b,28),86.5);
  const m=K.BRANDSTOFREKEN.find(x=>x.id==='methaan');assert.equal(K.co2Van(m,10),27.5);
  for(const x of K.BRANDSTOFREKEN)assert.equal(x.mb,[...x.f.matchAll(/([A-Z])([₀-₉]*)/g)].reduce((a,[,e,n])=>a+K.MASSA[e]*(n?+n.replace(/[₀-₉]/g,c=>'₀₁₂₃₄₅₆₇₈₉'.indexOf(c)):1),0),x.id);
});
test('het model wordt warmer met meer broeikasgassen',()=>{
  assert.ok(K.vasthouden({co2:2})>K.vasthouden({co2:1}));assert.ok(K.vasthouden({co2:1})>K.vasthouden({co2:0}));
  assert.ok(K.vasthouden({co2:1,ch4:false,n2o:false})<K.vasthouden({co2:1}));
});
test('alle reacties in het lab kloppen en kunnen als deeltjes worden afgespeeld',async()=>{
  const A=await import('../../site/gedeeld/reactie-animatie.js');
  for(const r of K.REACTIES){assert.ok(A.klopt(r.vgl),r.id);A.maakScene(r.vgl);}
  for(const b of K.BRANDSTOFREKEN)assert.ok(K.reactie('brand-'+b.id),b.id);
  for(const L of K.LEVELS)for(let i=0;i<200;i++){const q=K.maakVraag(L.id);if(q.reactie)assert.ok(K.reactie(q.reactie),q.reactie);}
});

/* ---------- straling.js: zonlicht, infrarood en moleculen ---------- */
const S=await import('../../site/scheikunde/broeikaseffect/straling.js');
const vast=seed=>{let s=seed;return ()=>((s=(s*16807)%2147483647)/2147483647);};
function gemiddeld(inst,seed=7){const M=S.maakModel({rng:vast(seed)});M.zet(inst);M.loop(150);let e=0;for(let i=0;i<300;i++){M.loop(1);e+=M.E;}return {E:e/300,M};}
test('stikstof en zuurstof zijn geen broeikasgas; de vier broeikasgassen wel',()=>{
  for(const m of ['n2','o2'])assert.equal(S.MOLECULEN[m].broeikas,false);
  for(const m of ['co2','h2o','ch4','n2o'])assert.equal(S.MOLECULEN[m].broeikas,true);
  for(const [id,m] of Object.entries(S.MOLECULEN)){assert.equal(m.atomen.length,m.trilling.length,id);for(const [a,b] of m.bindingen)assert.ok(m.atomen[a]&&m.atomen[b],id);}
});
test('zonder broeikasgassen gaat alle warmte de ruimte in',()=>{
  const {M}=gemiddeld({stap:2,co2:0,ch4:false,n2o:false});assert.equal(M.omhoog+M.omlaag,0);
  assert.ok(!M.mols.some(m=>S.MOLECULEN[m.soort].broeikas));assert.ok(M.mols.some(m=>m.soort==='n2'));
});
test('meer broeikasgassen: de aarde houdt meer energie vast (gemiddeld over drie startwaarden)',()=>{
  const E=inst=>[3,11,29].reduce((a,s)=>a+gemiddeld(inst,s).E,0)/3;
  const r=[E({stap:2,co2:0,ch4:false,n2o:false}),E({stap:5,co2:-1,ch4:false,n2o:false}),E({stap:5,co2:0}),E({stap:5,co2:1}),E({stap:5,co2:2})];
  for(let i=1;i<r.length;i++)assert.ok(r[i]>r[i-1],`niet oplopend: ${r.map(x=>x.toFixed(1))}`);
  assert.ok(S.GRENS.laag<r[0]&&S.GRENS.hoog>r.at(-1),`thermometergrenzen passen niet: ${r.map(x=>x.toFixed(1))}`);
});
test('uitzenden gebeurt in een willekeurige richting: ongeveer de helft terug naar de aarde',()=>{
  const {M}=gemiddeld({stap:5,co2:2});const n=M.omhoog+M.omlaag,f=M.omlaag/n;assert.ok(n>1000);assert.ok(f>.4&&f<.6,`fractie omlaag ${f}`);
});
test('energiebalans: in evenwicht is erin ongeveer gelijk aan eruit',()=>{
  const M=S.maakModel({rng:vast(5)});M.zet({stap:5,co2:1});M.loop(150);const e=M.erin,u=M.eruit;M.loop(400);
  const r=(M.eruit-u)/(M.erin-e);assert.ok(r>.9&&r<1.1,`eruit/erin ${r}`);
});
test('moleculen en straling: wat neemt wat op',()=>{
  const r=S.reactie;
  for(const m of S.MOL_VOLGORDE)assert.equal(r('zichtbaar',m),'door',m);
  for(const m of ['n2','o2'])for(const st of Object.keys(S.STRALING))assert.equal(r(st,m),'door',`${m} ${st}`);
  for(const m of ['co2','h2o','ch4','n2o','o3'])assert.equal(r('ir',m),'trilt',m);
  assert.equal(r('microgolf','h2o'),'draait');assert.equal(r('microgolf','co2'),'door');
  assert.equal(r('uv','o3'),'breekt');assert.equal(r('uv','co2'),'door');
  const e=Object.values(S.STRALING).map(x=>x.energie);assert.deepEqual(e,[...e].sort((a,b)=>a-b),'straling op volgorde van energie');
});
test('niveau 6 vraagt naar straling en moleculen; niveau 7 mengt alles',()=>{
  const tags=new Set();for(let i=0;i<300;i++)tags.add(K.maakVraag(6).tag);
  for(const t of ['infrarood','zonlicht','uitzenden','uv en ozon','geen broeikasgas','microgolven'])assert.ok(tags.has(t),t);
  const lv=new Set();for(let i=0;i<300;i++)lv.add(K.maakVraag(7).level);assert.deepEqual([...lv].sort(),[1,2,3,4,5,6]);
  for(let i=0;i<200;i++){const q=K.maakVraag(6);if(q.beeld.modus==='mol'){assert.ok(S.STRALING[q.beeld.straling]);assert.ok(S.MOLECULEN[q.beeld.mol]);}}
});

/* #1581: bij Met hulp staat de hint meteen in beeld. Hij mag het antwoord niet verklappen. */
test('geen hint verklapt het goede antwoord',()=>{
  const woorden=t=>new Set(t.toLowerCase().replace(/[^a-zà-ÿ₀-₉0-9 ]/g,' ').split(/\s+/).filter(w=>w.length>3));
  for(const L of K.LEVELS)for(let i=0;i<400;i++){const q=K.maakVraag(L.id);
    for(const s of q.stappen){if(!s.hint)continue;const g=s.opties[s.goed],h=s.hint.toLowerCase();
      assert.ok(!h.includes(g.toLowerCase().replace(/\.$/,'')),`hint bevat het antwoord: ${q.tag} · ${g}`);
      const W=woorden(g),H=woorden(s.hint),samen=[...W].filter(w=>H.has(w)).length;
      assert.ok(W.size<2||samen/W.size<.6,`hint lijkt te veel op het antwoord: ${q.tag} · ${g} · ${s.hint}`);}}
});

/* #1581: buigen en strekken; streepjes op de thermometer passen bij het model */
test('elk molecuul kan buigen en strekken; N₂ en O₂ trillen niet',()=>{
  for(const [id,m] of Object.entries(S.MOLECULEN)){assert.equal(m.strek.length,m.atomen.length,id);
    const svg=S.molSVG(id,1,{trilling:1,vorm:'strek'});assert.ok(svg.includes('<circle'),id);}
  for(const m of ['n2','o2'])assert.ok(S.MOLECULEN[m].strek.flat().every(v=>v===0),m);
  /* CO₂ strekt asymmetrisch: de ene binding wordt korter, de andere langer */
  const c=S.MOLECULEN.co2,x=i=>c.atomen[i][1]+c.strek[i][0];assert.ok(Math.abs((x(1)-x(0))-(x(2)-x(1)))>1);
});
test('thermometerstreepjes liggen bij de uitkomst van het model, van laag naar hoog',()=>{
  const ijk=S.ijkThermometer(),w=[ijk.geen,ijk.ijstijd,ijk.jaar1750,ijk.nu,ijk.meer];
  S.THERMO_STREEP.forEach(([t,E],i)=>{assert.ok(Math.abs(E-w[i])<.6,`${t}: ${E} tegen ${w[i]}`);if(i)assert.ok(S.kwikHoogte(E)-S.kwikHoogte(S.THERMO_STREEP[i-1][1])>9,t);});
});

/* #1682: temperatuurschaal in °C (schatting, geen voorspelling) */
test('ijkpunten van de temperatuurschaal: −18, ≈ 8, ≈ 14 en ≈ 15 °C',()=>{
  const T=inst=>K.temperatuurBij(inst);
  assert.equal(T({stap:2,co2:0,ch4:false,n2o:false}),-18,'geen broeikasgassen');
  const ijs=T({co2:-1,ch4:false,n2o:false}),pre=T({co2:0}),nu=T({co2:1});
  assert.equal(pre,14,'rond 1750');
  assert.ok(nu-pre>=1&&nu-pre<=1.5,`nu − 1750 = ${nu-pre}`);assert.equal(K.rondGraden(nu),15,'nu');
  assert.ok(pre-ijs>=4&&pre-ijs<=7,`1750 − ijstijd = ${pre-ijs}`);
  assert.equal(K.temperatuurTekst({stap:2}),'≈ −18 °C');assert.equal(K.temperatuurTekst({co2:0}),'≈ 14 °C');assert.equal(K.temperatuurTekst({co2:1}),'≈ 15 °C');
  /* elk ijkpunt hoort bij een streepje op de thermometer */
  const streep=S.THERMO_STREEP.map(([t])=>t);for(const p of K.IJKPUNTEN)assert.ok(streep.includes(p.streep),p.streep);
});
test('temperatuurschaal is monotoon, afgerond op 0,5 °C en geeft boven nu geen getal',()=>{
  let vorig=-Infinity;for(let v=0;v<=1.7001;v+=0.01){const t=K.temperatuur(v);assert.ok(t!==null&&t>=vorig-1e-9,`v=${v}`);vorig=t;}
  assert.equal(K.temperatuur(2.15),null);assert.equal(K.temperatuurBij({co2:2}),null);assert.match(K.temperatuurTekst({co2:2}),/warmer dan nu/);
  for(const co2 of [-1,0,1])for(const ch4 of [true,false])for(const n2o of [true,false]){const t=K.temperatuurTekst({co2,ch4,n2o});assert.match(t,/^≈ −?\d+(,5)? °C$/,t);}
  assert.equal(K.temperatuurTekst({stap:1}),'');
  /* meer broeikasgassen: nooit kouder */
  const c=x=>K.temperatuurBij(x);assert.ok(c({co2:0,ch4:false,n2o:false})<c({co2:0}));assert.ok(c({co2:-1})<c({co2:0})&&c({co2:0})<c({co2:1}));
});
test('vragen bij de temperatuurschaal komen voor en gebruiken het dampkringbeeld',()=>{
  const gezien=new Set();for(let i=0;i<600;i++){const q=K.maakVraag(2);if(q.tag==='temperatuur'){gezien.add(q.stappen[0].opties[q.stappen[0].goed]);assert.equal(q.beeld.modus,'model');}}
  assert.deepEqual([...gezien].sort(),['ongeveer 33 °C','ruim 1 °C']);
});
