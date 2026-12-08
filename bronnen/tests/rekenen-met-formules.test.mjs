// Tests voor de rekenkern van Rekenen met formules. Draai: node --test bronnen/tests/rekenen-met-formules.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
const K=await import('../../site/natuurkunde/rekenen-met-formules/kern.js');

const NV=['bb','kb','gt','havo','vwo'];

test('getallen lezen: komma, punt, spaties en machten van tien',()=>{
  assert.equal(K.leesGetal('3,6'),3.6);
  assert.equal(K.leesGetal('3.6'),3.6);
  assert.equal(K.leesGetal('3 600'),3600);
  assert.equal(K.leesGetal('1,2e3'),1200);
  assert.equal(K.leesGetal('1,2·10^3'),1200);
  assert.equal(K.leesGetal('1,2 x 10^-2'),0.012);
  assert.equal(K.leesGetal('1,2×10³'),1200);
  assert.ok(Number.isNaN(K.leesGetal('')));
  assert.ok(Number.isNaN(K.leesGetal('abc')));
  assert.equal(K.nl(3.6),'3,6');
  assert.equal(K.nl(3600),'3 600');
});

test('elk niveau gebruikt de constanten en tabellen van zijn eigen Binas',()=>{
  assert.equal(K.constante('g','bb').w,10);
  assert.equal(K.constante('g','kb').w,10);
  assert.equal(K.constante('g','gt').w,10);
  assert.equal(K.constante('g','havo').w,9.81);
  assert.equal(K.constante('g','vwo').w,9.81);
  assert.equal(K.constante('g','gt').tabel,'tabel 1');
  assert.equal(K.constante('g','vwo').tabel,'tabel 7A');
  assert.equal(K.binasVan('bb').grootheden,'tabel 6');
  assert.equal(K.binasVan('gt').grootheden,'tabel 6');
  assert.equal(K.binasVan('havo').grootheden,'tabel 4');
  // basis schrijft × en :, kgt en havo/vwo · en /
  assert.equal(K.vorm('snelheid','v','bb'),'v = s : t');
  assert.equal(K.vorm('snelheid','v','gt'),'v = s / t');
  assert.equal(K.FORMULES.arbeid.binas.kgt,'tabel 7, nr. 11');
  assert.equal(K.FORMULES.snelheid.binas.b7,'tabel 35A1');
});

// Reken het antwoord onafhankelijk na uit de tekst van de opgave.
function narekenen(q){
  const x={};
  q.data.forEach(d=>{if(d.g)x[d.g]=K.naarSI(d.w,d.e);});
  const g=K.constante('g',q.nv).w;
  if(q.familie==='snelheid')return {s:x.v*x.t,v:x.s/x.t,t:x.s/x.v}[q.gevraagd.g];
  if(q.familie==='versnelling')return {a:(x.ve-x.vb)/x.t,t:(x.ve-x.vb)/x.a,ve:x.vb+x.a*x.t}[q.gevraagd.g];
  if(q.keten.length>1)return x.m*g*x.s;
  return {W:x.F*x.s,F:x.W/x.s,s:x.W/x.F}[q.gevraagd.g];
}

test('alle opgaven op alle niveaus: antwoord klopt, gegevens passen, niets ontbreekt',()=>{
  for(const nv of NV)for(const f of ['snelheid','versnelling','arbeid','mix'])for(let i=0;i<150;i++){
    const q=K.maakVraag(f,nv);
    const tekst=K.vraagTekst(q);
    assert.ok(!/\{\d+\}|undefined|NaN|\?\?/.test(tekst),`rare tekst: ${tekst}`);
    assert.ok(!/(kg|°C|m|s) \1\b/.test(tekst),`dubbele eenheid: ${tekst}`);
    assert.ok(Number.isFinite(q.antwoord)&&q.antwoord>0,`antwoord ${q.antwoord}: ${tekst}`);
    assert.ok(K.dichtbij(narekenen(q),q.antwoordSI,1e-9),`narekenen: ${tekst}`);
    // de juiste waarde met de gevraagde eenheid wordt goed gerekend, afgerond op 3 cijfers ook
    assert.equal(K.kijkAntwoordNa(q,String(q.antwoord),q.gevraagd.e).goed,true,tekst);
    assert.equal(K.kijkAntwoordNa(q,Number(q.antwoord.toPrecision(3)).toString().replace('.',','),q.gevraagd.e).goed,true,tekst);
    // gegevens: de goede keuzes zijn goed
    const keuzes=q.data.map(d=>d.g||'nee');
    assert.ok(K.kijkGegevenNa(q,keuzes).every(r=>r.goed),tekst);
    assert.ok(K.kijkGevraagdNa(q,q.gevraagd.g));
    // de keuzelijst bevat alles wat nodig is
    const lijst=K.groothedenKeuze(q);
    q.data.forEach(d=>{if(d.g)assert.ok(lijst.includes(d.g),`${d.g} ontbreekt in de keuzelijst`);});
    q.keten.forEach((_,st)=>{const fk=K.formuleKeuzes(q,st);assert.ok(fk.lijst.includes(fk.goed));assert.ok(fk.lijst.length>=3);});
    assert.ok(K.eenheidKeuze(q).includes(q.gevraagd.e));
  }
});

test('basis krijgt geen km/h-omrekening en geen kettingopgave',()=>{
  for(let i=0;i<300;i++){
    const q=K.maakVraag('mix','bb');
    assert.equal(q.keten.length,1);
    assert.ok(!(q.gevraagd.e==='km/h'&&q.data.some(d=>d.e==='m/s')));
    assert.ok(!(q.gevraagd.e==='m/s'&&q.data.some(d=>d.e==='km/h')));
  }
});

test('foutsoorten worden herkend',()=>{
  K.zetToeval(()=>0.01);
  // eerste beweger + set: m, s, m/s; onbekende v
  let q;
  for(let i=0;i<200;i++){K.zetToeval(Math.random);q=K.maakVraag('snelheid','kb',{onb:'v'});if(q.omreken.length&&q.data.some(d=>d.e==='min')&&q.gevraagd.e==='m/s')break;}
  const s=q.data.find(d=>d.g==='s'),t=q.data.find(d=>d.g==='t');
  assert.equal(K.kijkAntwoordNa(q,String(s.w/t.w),'m/s').soort,'niet-omgerekend');
  assert.equal(K.kijkAntwoordNa(q,'5','').soort,'geen-eenheid');
  assert.equal(K.kijkAntwoordNa(q,'5','N').soort,'verkeerde-eenheid');
  assert.equal(K.kijkAntwoordNa(q,String(q.antwoord*3.6),'km/h').soort,'andere-eenheid');
  const si={};q.data.forEach(d=>{if(d.g)si[d.g]=K.naarSI(d.w,d.e);});
  assert.equal(K.kijkAntwoordNa(q,String(si.t/si.s),'m/s').soort,'verkeerde-formule');
  // verkeerde g: havo met 10 rekenen
  let h;for(let i=0;i<500;i++){h=K.maakVraag('arbeid','havo');if(h.keten.length>1)break;}
  const m=h.data.find(d=>d.g==='m').w,hh=h.data.find(d=>d.g==='s').w;
  assert.equal(K.kijkAntwoordNa(h,String(K.vanSI(m*10*hh,h.gevraagd.e)),h.gevraagd.e).soort,'verkeerde-g');
  assert.equal(K.kijkAntwoordNa(h,String(K.vanSI(m*9.81,h.gevraagd.e)),h.gevraagd.e).soort,'tussenuitkomst');
});

test('gegevens: niet-nodig en verkeerde grootheid worden apart gemeld',()=>{
  let q;for(let i=0;i<300;i++){q=K.maakVraag('snelheid','gt');if(q.data.some(d=>d.los))break;}
  const keuzes=q.data.map(d=>d.g||'nee');
  const los=q.data.findIndex(d=>d.los);
  const k1=[...keuzes];k1[los]='m';
  assert.equal(K.kijkGegevenNa(q,k1)[los].soort,'niet-nodig');
  const k2=[...keuzes];k2[0]='nee';
  assert.equal(K.kijkGegevenNa(q,k2)[0].soort,'wel-nodig');
  const k3=[...keuzes];k3[0]=q.data[0].g==='s'?'v':'s';
  assert.equal(K.kijkGegevenNa(q,k3)[0].soort,'verkeerde-grootheid');
});

test('het rekenblad verklapt het antwoord niet voordat de leerling het geeft',()=>{
  for(const nv of NV)for(let i=0;i<60;i++){
    const q=K.maakVraag('mix',nv);
    const ant=K.nl(q.antwoord);
    for(let tot=0;tot<=3;tot++){
      const blad=K.rekenblad(q,tot).map(r=>r.regels.join(' ')).join(' ');
      // het antwoord mag alleen voorkomen als het toevallig ook een gegeven is
      if(!q.data.some(d=>K.nl(d.w)===ant)&&!(q.constanten||[]).some(c=>K.nl(K.constante(c,nv).w)===ant))
        assert.ok(!blad.includes(`= ${ant} ${q.gevraagd.e}`),`verklapt bij stap ${tot}: ${blad}`);
    }
    assert.equal(K.rekenblad(q,5).at(-1).regels.length,1);
  }
});
