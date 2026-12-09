// Tests voor de kern van het lab Metalen. Draai: node --test bronnen/tests/metalen.test.mjs
import test from 'node:test';import assert from 'node:assert/strict';
const K=await import('../../site/scheikunde/metalen/kern.js');
test('elke gegenereerde vraag is geldig (alle onderdelen, 400 keer)',()=>{
  for(const L of K.LEVELS)for(let i=0;i<400;i++){const q=K.maakVraag(L.id);
    assert.ok(q.ask&&q.big&&q.stappen.length,`L${L.id} leeg`);assert.ok(q.stappen.some(s=>s.kern),`L${L.id} ${q.tag}: geen kernstap`);
    for(const s of q.stappen){assert.ok(s.opties.length>=2,`${q.tag}: te weinig opties`);assert.equal(new Set(s.opties).size,s.opties.length,`${q.tag}: dubbel`);
      assert.ok(s.goed>=0&&s.goed<s.opties.length,`${q.tag}: goed buiten bereik`);
      // bij een vergelijking is alleen het goede antwoord kloppend
      if(s.opties.every(o=>o.includes(' → ')))s.opties.forEach((o,k)=>{const losO=/(^|\+ )(\d+ )?O(\(| |$)/.test(o);/* losse O-atomen i.p.v. O₂ zijn fout, ook als het telt */
        assert.equal(K.klopt(o)&&!losO,k===s.goed,`${q.tag}: ${o}`);});}
    if(q.beeld.metaal)K.metaal(q.beeld.metaal);}
});
test('oxidatievergelijkingen en procesvergelijkingen kloppen',()=>{
  for(const m of K.METALEN.filter(x=>x.oxide))assert.ok(K.klopt(K.oxidatieVgl(m)),m.id);
  assert.equal(K.oxidatieVgl(K.metaal('fe')),'4 Fe + 3 O₂ → 2 Fe₂O₃');assert.equal(K.oxidatieVgl(K.metaal('zn')),'2 Zn + O₂ → 2 ZnO');
  for(const v of Object.values(K.VGL))assert.ok(K.klopt(v),v);
});
test('indeling, karaat en legeringen',()=>{
  assert.deepEqual(K.METALEN.filter(m=>m.soort==='edel').map(m=>m.naam).sort(),['goud','platina','zilver']);
  assert.equal(K.karaatNaarProcent(14),58.3);assert.equal(K.karaatNaarProcent(18),75);assert.equal(K.procentNaarKaraat(50),12);
  for(const L of K.LEGERINGEN)assert.equal(L.delen.reduce((a,[,p])=>a+p,0),100,L.id);
});
test('corrosiemodel: edel niet, zeer onedel heftig in water, beschermd niet',()=>{
  assert.equal(K.aantasting('au','zee').mate,0);assert.ok(K.aantasting('na','water').heftig);
  assert.equal(K.aantasting('fe','zee','verf').mate,0);assert.ok(K.aantasting('fe','zee').mate>K.aantasting('fe','droog').mate);
  assert.ok(K.aantasting('al','vochtig').laag);
});
test('de tekeningen hebben alle lagen die het lab gebruikt',async()=>{
  const {SVG}=await import('../../site/scheikunde/metalen/beelden.js');
  const ids=t=>new Set([...t.matchAll(/<g id="([^"]+)"/g)].map(m=>m[1]));
  const c=ids(SVG.corrosie);for(const id of ['plaatje','roest-1','roest-2','roest-3','oxidelaag','gasbellen',...K.OMGEVINGEN.map(o=>'omgeving-'+o.id),...K.BESCHERMINGEN.filter(b=>b.id!=='geen').map(b=>'laag-'+b.id)])assert.ok(c.has(id),id);
  assert.match(SVG.corrosie,/class="kleurbaar"/);
  const h=ids(SVG.hoogoven);for(const id of ['oven','vulling','heteLucht','heteZone','ruwijzer','slak','hoogovengas'])assert.ok(h.has(id),id);
  const e=ids(SVG.elektrolyse);for(const id of ['bak','smelt','aluminium','stroom','elektroden','co2'])assert.ok(e.has(id),id);
  const l=ids(SVG.legeringen);for(const L of K.LEGERINGEN)assert.ok(l.has(L.id),L.id);
  for(const t of Object.values(SVG))assert.doesNotMatch(t,/<(image|script|text|foreignObject)|linearGradient|radialGradient|<filter/);
});
test('alle reacties in het lab kloppen en kunnen als deeltjes worden afgespeeld',async()=>{
  const A=await import('../../site/gedeeld/reactie-animatie.js');
  for(const r of K.REACTIES){assert.ok(A.klopt(r.vgl),r.id);A.maakScene(r.vgl);}
  for(const L of K.LEVELS)for(let i=0;i<200;i++){const q=K.maakVraag(L.id);if(q.reactie)assert.ok(K.reactie(q.reactie),q.reactie);}
});

test('de kijkplaat verwijst naar de bestaande WebP en staat los van het stapschema', async () => {
  const {readFile}=await import('node:fs/promises');
  const app=new URL('../../site/scheikunde/metalen/',import.meta.url);
  const html=await readFile(new URL('index.html',app),'utf8');
  const detail=html.match(/<details class="hoogoven-kijkplaat"[\s\S]*?<\/details>/)?.[0];
  assert.ok(detail);
  assert.match(detail, /<summary>Bekijk de hoogoven van dichtbij<\/summary>/);
  assert.match(detail, /alt="[^"]+"/);
  assert.match(detail, /geen foto en niet op schaal/);
  const pad=detail.match(/<img src="([^"]+)"/)?.[1];
  assert.equal(pad, 'beeld/hoogoven-illustratie.webp');
  const image=await readFile(new URL(pad,app));
  assert.equal(image.toString('ascii',8,12),'WEBP');
  assert.match(html, /kijkplaat\.hidden=B\.modus!=='hoogoven'\|\|TAB==='oefen'/);
  assert.ok(html.indexOf('id="caption"')<html.indexOf('id="hoogoven-kijkplaat"'));
});
