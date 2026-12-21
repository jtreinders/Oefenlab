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
  // onafhankelijk: alles in SI-eenheden, los van de rekeneenheden van de opgave
  const x={};
  q.data.forEach(d=>{if(d.g)x[d.g]=K.naarSI(d.w,d.e);});
  K.binasWaarden(q).forEach(b=>{x[b.voor]=K.naarSI(b.w,b.e);});
  let u;
  q.keten.forEach(st=>{const xx={...x};for(const [d,b] of Object.entries(q.invul||{}))if(xx[d]==null&&x[b]!=null)xx[d]=x[b];u=K.FORMULES[st.f].los[st.onb](xx);x[st.onb]=u;});
  return u;
}

test('alle opgaven op alle niveaus: antwoord klopt, gegevens passen, niets ontbreekt',()=>{
  for(const nv of NV)for(const f of [...K.FAMILIES.map(x=>x.id),'mix'])for(let i=0;i<150;i++){
    if(!K.beschikbaar(f,nv))continue;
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
  for(let i=0;i<200;i++){K.zetToeval(Math.random);q=K.maakVraag('snelheid','kb',{onb:'v'});if(q.omreken.length&&q.data.some(d=>d.e==='min')&&q.gevraagd.e==='m/s'&&!K.dichtbij(q.antwoord,1))break;} // bij v = 1 m/s is t/s toevallig goed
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
      if(!q.data.some(d=>K.nl(d.w)===ant)&&!K.binasWaarden(q).some(b=>K.nl(b.w)===ant))
        assert.ok(!blad.includes(`= ${ant} ${q.gevraagd.e}`),`verklapt bij stap ${tot}: ${blad}`);
    }
    assert.equal(K.rekenblad(q,5).at(-1).regels.length,1);
  }
});

test('vrij proberen: zelf ingevulde gegevens, gevraagd en formules nakijken',()=>{
  for(const nv of NV)for(let i=0;i<200;i++){
    const q=K.maakVraag('mix',nv);
    const goed=q.data.filter(d=>d.g).map(d=>({g:d.g,w:d.stil?'0':K.nl(d.w),e:d.e}));
    assert.ok(K.kijkGegevensNa(q,goed).goed,K.vraagTekst(q));
    // ook goed in een andere (omgerekende) eenheid
    const om=goed.map(r=>{const d=q.data.find(x=>x.g===r.g);if(!d||d.stil)return r;const si=K.SI[K.EENHEDEN[d.e].dim];return {g:r.g,w:String(K.naarSI(d.w,d.e)),e:si};});
    assert.ok(K.kijkGegevensNa(q,om).goed,'omgerekend: '+K.vraagTekst(q));
    // met g erbij mag ook
    if(q.constanten.includes('g'))assert.ok(K.kijkGegevensNa(q,[...goed,{g:'g',w:K.nl(K.constante('g',nv).w),e:'m/s²'}]).goed);
    // een overbodig gegeven erbij is niet goed
    const los=q.data.find(d=>d.los&&d.e&&K.EENHEDEN[d.e]);
    if(los){const r=K.kijkGegevensNa(q,[...goed,{g:({M:'m',Temp:'T',T:'t',V:'v',L:'s'})[K.EENHEDEN[los.e].dim]||'s',w:K.nl(los.w),e:los.e}]);
      assert.equal(r.goed,false);assert.equal(r.rijen.at(-1).soort,'niet-nodig',K.vraagTekst(q));}
    // één gegeven vergeten
    assert.equal(K.kijkGegevensNa(q,goed.slice(1)).mist.length,1);
    assert.ok(K.kijkGevraagdZelfNa(q,q.gevraagd.g,q.gevraagd.e).goed);
    assert.ok(K.kijkFormulesNa(q,q.keten.map(s=>({...s}))).goed);
    {const d=K.rekenDelen(q).at(-1);assert.ok(K.dichtbij(K.naarSI(d.goed,d.eh),q.antwoordSI,1e-9));}
  }
  // fouten
  let q;for(let i=0;i<300;i++){q=K.maakVraag('snelheid','gt',{onb:'v'});if(!q.data.some(d=>d.los))break;}
  const s=q.data.find(d=>d.g==='s'),t=q.data.find(d=>d.g==='t');
  let r=K.kijkGegevensNa(q,[{g:'t',w:K.nl(s.w),e:s.e},{g:'t',w:K.nl(t.w),e:t.e}]);
  assert.equal(r.rijen[0].soort,'eenheid-past-niet');
  r=K.kijkGegevensNa(q,[{g:'s',w:'999,9',e:s.e},{g:'t',w:K.nl(t.w),e:t.e}]);
  assert.equal(r.rijen[0].soort,'verkeerd-getal');
  assert.equal(K.kijkGevraagdZelfNa(q,'s','m').soort,'verkeerde-grootheid');
  assert.equal(K.kijkGevraagdZelfNa(q,'v','N').soort,'eenheid-past-niet');
  assert.equal(K.kijkFormulesNa(q,[{f:'snelheid',onb:'s'}]).res[0],'verkeerde-vorm');
  assert.equal(K.kijkFormulesNa(q,[{f:'arbeid',onb:'W'}]).res[0],'andere-formule');
});

test('formules: symbolen herkennen, kleuren en invullen',()=>{
  const t=K.tokens('a = (v<sub>e</sub> − v<sub>b</sub>) / t').filter(x=>x.t==='sym').map(x=>x.key);
  assert.deepEqual(t,['a','ve','vb','t']);
  assert.deepEqual(K.tokens('a = Δv / Δt').filter(x=>x.t==='sym').map(x=>x.key),['a','dv','t']);
  assert.deepEqual(K.tokens('F<sub>z</sub> = m · g').filter(x=>x.t==='sym').map(x=>x.key),['Fz','m','g']);
  for(const nv of NV)for(let i=0;i<200;i++){
    const q=K.maakVraag('mix',nv),st=K.invulStappen(q);
    assert.equal(st.length,q.keten.length);
    assert.ok(K.dichtbij(K.naarSI(st.at(-1).uit,st.at(-1).eh),q.antwoordSI,1e-9),K.vraagTekst(q));
    st.forEach(s=>s.delen.filter(d=>d.t==='sym').forEach(d=>assert.ok(Number.isFinite(d.w),`${d.key} zonder waarde: ${K.vraagTekst(q)}`)));
    // het gevraagde staat vooraan in de laatste formule en is gekleurd als gevraagd
    const f=K.kleurFormule(K.vorm(q.keten.at(-1).f,q.keten.at(-1).onb,nv),K.rollen(q,q.keten.length-1),q.keten.at(-1).f);
    assert.ok(f.startsWith('<span class="sym gevr"'),f);
    assert.ok(f.includes('class="sym geg"')||f.includes('class="sym tus"'),f);
  }
});

test('plan: werken vanuit het gevraagde',()=>{
  for(const nv of NV)for(let i=0;i<200;i++){
    const q=K.maakVraag('mix',nv),T=K.planTaken(q);
    assert.equal(T[0].soort,'formule');
    assert.equal(T[0].onb,q.keten.at(-1).onb);
    // de juiste invulling is goed
    for(const t of T){
      const inv=t.soort==='formule'?{f:t.f,onb:t.onb}:t.soort==='onbekend'?{gekozen:t.onbekend}:t.soort==='bron'?{bron:t.juist}:{tabel:t.tabellen[0],w:K.nl(t.w),e:t.e};
      assert.ok(K.kijkTaakNa(t,inv,nv).goed,JSON.stringify(t));
    }
    // elke formule uit de keten komt in het plan
    q.keten.forEach(st=>assert.ok(T.some(t=>t.soort==='formule'&&t.f===st.f&&t.onb===st.onb),K.vraagTekst(q)));
    // havo/vwo vraagt altijd naar onbekenden
    if(nv==='havo'||nv==='vwo')assert.ok(T.some(t=>t.soort==='onbekend'));
  }
  // tillen: F uit formule, g uit Binas met het tabelnummer van het niveau
  let q;for(let i=0;i<300;i++){q=K.maakVraag('arbeid','havo',{keten:true});if(q.keten.length>1)break;}
  const T=K.planTaken(q);
  assert.deepEqual(T.map(t=>t.soort),['formule','onbekend','bron','formule','onbekend','bron','binas']);
  const b=T.at(-1);
  assert.equal(K.kijkTaakNa(b,{tabel:'7',w:'9,81',e:'m/s²'},'havo').goed,true);
  assert.equal(K.kijkTaakNa(b,{tabel:'1',w:'9,81',e:'m/s²'},'havo').tabelGoed,false);
  assert.equal(K.kijkTaakNa(T[1],{gekozen:['F','s']},'havo').teVeel[0],'s');
  // wie g zelf al bij de gegevens zette, hoeft hem niet meer op te zoeken
  assert.ok(!K.planTaken(q,['g']).some(t=>t.soort==='binas'));
  // geluid: v uit Binas
  let g;for(let i=0;i<300;i++){g=K.maakVraag('snelheid','kb');if(g.constanten.includes('vgeluid'))break;}
  assert.ok(K.planTaken(g).some(t=>t.soort==='binas'&&t.sym==='v'&&t.tabellen.includes('27')));
  assert.ok(K.dichtbij(K.invulStappen(g)[0].delen.find(d=>d.key==='v').w,343));
});

test('nieuwe onderwerpen: alleen in de Binas waar ze in staan, met de constanten van dat niveau',()=>{
  // warmte en E_k/E_z staan niet in de basis-Binas
  assert.equal(K.beschikbaar('warmte','bb'),false);
  assert.equal(K.beschikbaar('bewegingsenergie','bb'),false);
  assert.equal(K.beschikbaar('rendement','bb'),true);
  assert.equal(K.beschikbaar('trilling','bb'),true);
  for(let i=0;i<200;i++)assert.ok(!['warmte','bewegingsenergie'].includes(K.maakVraag('mix','bb').familie));
  // soortelijke warmte: vmbo J/(g·K) uit tabel 16, havo/vwo J/(kg·K) uit tabel 11
  assert.equal(K.soortelijkeWarmte('water','gt').e,'J/(g·K)');
  assert.equal(K.soortelijkeWarmte('water','gt').tabel,'tabel 16');
  assert.equal(K.soortelijkeWarmte('water','havo').w,4180);
  assert.equal(K.soortelijkeWarmte('water','havo').tabel,'tabel 11');
  assert.equal(K.soortelijkeWarmte('koper','kb').tabel,'tabel 15');
  assert.equal(K.FORMULES.kinetisch.binas.kgt,'tabel 7, nr. 13');
  assert.equal(K.FORMULES.warmte.binas.b7,'tabel 35C4');
  assert.equal(K.FORMULES.frequentie.binas.b7,'tabel 35B1');
  // elke Binas zijn eigen symbolen voor rendement
  assert.ok(K.vorm('rendement','eta','bb').includes('E<sub>totaal</sub>'));
  assert.ok(K.vorm('rendement','eta','kb').includes('E<sub>op</sub>'));
  assert.ok(K.vorm('rendement','eta','vwo').includes('E<sub>in</sub>'));
  // kgt rekent warmte met massa in gram: kg moet worden omgerekend
  let q;for(let i=0;i<300;i++){q=K.maakVraag('warmte','gt',{onb:'Q'});if(q.data.some(d=>d.g==='m'&&d.e==='kg'))break;}
  assert.ok(q.omreken.some(o=>o.naar==='g'),K.vraagTekst(q));
  // de symbolen in de formules worden herkend
  assert.deepEqual(K.tokens('Q = m · c · (T<sub>e</sub> − T<sub>b</sub>)').filter(t=>t.t==='sym').map(t=>t.key),['Q','m','c','Te','Tb']);
  assert.deepEqual(K.tokens('v = √(2 · E<sub>k</sub> / m)').filter(t=>t.t==='sym').map(t=>t.key),['v','Ek','m']);
  assert.deepEqual(K.tokens('f = 1 / T').filter(t=>t.t==='sym').map(t=>t.key),['f','Tt']);
});

test('nieuwe foutsoorten: wortel, procent, half en begintemperatuur',()=>{
  let q;for(let i=0;i<300;i++){q=K.maakVraag('bewegingsenergie','havo',{onb:'v'});if(q.keten.length===1)break;}
  assert.equal(K.kijkAntwoordNa(q,String(q.antwoord**2),'m/s').soort,'wortel');
  q=K.maakVraag('bewegingsenergie','gt',{onb:'Ek'});
  assert.equal(K.kijkAntwoordNa(q,String(q.antwoord*2),q.gevraagd.e).soort,'half');
  q=K.maakVraag('rendement','kb',{onb:'eta'});
  assert.equal(K.kijkAntwoordNa(q,String(q.antwoord/100),'%').soort,'procent');
  q=K.maakVraag('warmte','gt',{onb:'Te'});
  const Tb=q.data.find(d=>d.g==='Tb').w;
  assert.equal(K.kijkAntwoordNa(q,String(q.antwoord-Tb),'°C').soort,'begintemperatuur');
  // val: zwaarte-energie wordt bewegingsenergie (E_k = E_z)
  for(let i=0;i<300;i++){q=K.maakVraag('bewegingsenergie','vwo');if(q.keten.length===2)break;}
  assert.equal(q.keten.length,2);
  const m=q.data.find(d=>d.g==='m').w,h=q.data.find(d=>d.g==='h').w;
  assert.ok(K.dichtbij(q.antwoord,Math.sqrt(2*9.81*h)),K.vraagTekst(q));
  assert.equal(K.kijkAntwoordNa(q,String(m*9.81*h),'J').soort,'verkeerde-eenheid');
  const taken=K.planTaken(q);
  assert.ok(taken.some(t=>t.soort==='bron'&&t.sym==='Ek'&&t.juist==='formule'),JSON.stringify(taken.map(t=>t.soort+':'+(t.sym||t.f))));
});

test('eigen mix: alleen vragen uit de gekozen onderwerpen',()=>{
  for(let i=0;i<200;i++){const q=K.maakVraag(['warmte','trilling'],'gt');assert.ok(['warmte','trilling'].includes(q.familie));}
  // niet beschikbaar op dit niveau valt weg; blijft er niets over, dan alles door elkaar
  for(let i=0;i<100;i++)assert.equal(K.maakVraag(['warmte','rendement'],'bb').familie,'rendement');
  for(let i=0;i<50;i++)assert.ok(K.beschikbaar(K.maakVraag(['warmte'],'bb').familie,'bb'));
  // examenfilter: druk valt weg bij havo
  for(let i=0;i<100;i++)assert.equal(K.maakVraag(['druk','snelheid'],'havo',{examen:true}).familie,'snelheid');
});

test('derde reeks: kracht, moment, lading, transformator, golven en lenzen',()=>{
  // beschikbaarheid per Binas
  assert.equal(K.beschikbaar('transformator','bb'),false);
  assert.equal(K.beschikbaar('lens','bb'),false);
  assert.equal(K.beschikbaar('golf','gt'),false);
  assert.equal(K.beschikbaar('golf','havo'),true);
  assert.equal(K.beschikbaar('moment','vwo'),true);
  // examenkolom havo/vwo
  assert.equal(K.isExamen('lens','havo'),false);
  assert.equal(K.isExamen('transformator','vwo'),false);
  assert.equal(K.isExamen('moment','havo'),true);
  assert.equal(K.isExamen('golf','havo'),true);
  // symbolen die per formule iets anders betekenen
  assert.deepEqual(K.tokens('b = 1 / (1/f − 1/v)','lens').filter(t=>t.t==='sym').map(t=>t.key),['bb','fb','vv']);
  assert.deepEqual(K.tokens('f = v / λ','golf').filter(t=>t.t==='sym').map(t=>t.key),['f','v','lam']);
  assert.deepEqual(K.tokens('I = Q / t','lading').filter(t=>t.t==='sym').map(t=>t.key),['I','Ql','t']);
  assert.deepEqual(K.tokens('F<sub>2</sub> = F<sub>1</sub> · r<sub>1</sub> / r<sub>2</sub>').filter(t=>t.t==='sym').map(t=>t.key),['F2','F1','r1','r2']);
  assert.deepEqual(K.tokens('U<sub>s</sub> = U<sub>p</sub> · n<sub>s</sub> / n<sub>p</sub>').filter(t=>t.t==='sym').map(t=>t.key),['Us','Up','ns','np']);
  // havo/vwo gebruikt r en N
  for(let i=0;i<50;i++){const q=K.maakVraag('moment','vwo');assert.ok(q.data.every(d=>!['l1','l2'].includes(d.g)));}
  for(let i=0;i<50;i++){const q=K.maakVraag('transformator','havo');assert.ok(q.data.every(d=>!['np','ns'].includes(d.g)));}
  // radio: lichtsnelheid uit tabel 7A
  let q;for(let i=0;i<300;i++){q=K.maakVraag('golf','havo');if(q.constanten.includes('clicht'))break;}
  assert.equal(K.binasWaarden(q)[0].tabel,'tabel 7A');
  // foutsoorten
  q=K.maakVraag('lens','gt',{onb:'bb'});
  assert.equal(K.kijkAntwoordNa(q,String(1/q.antwoord),q.gevraagd.e).soort,'omgekeerd');
  for(let i=0;i<100;i++){q=K.maakVraag('moment','kb',{onb:'F2'});if(q.keten[0].f==='hefboom')break;}
  const x={};q.data.forEach(d=>{if(d.g)x[d.g]=d.w;});
  assert.equal(K.kijkAntwoordNa(q,String(x.F1*x.l2/x.l1),'N').soort,'verhouding');
  q=K.maakVraag('transformator','gt',{onb:'Us'});
  const y={};q.data.forEach(d=>{if(d.g)y[d.g]=d.w;});
  assert.equal(K.kijkAntwoordNa(q,String(y.Up*y.np/y.ns),'V').soort,'verhouding');
});

test('vierde reeks: schakelingen, draadweerstand, vloeistofdruk, P = F · v en vergroting',()=>{
  assert.equal(K.beschikbaar('schakeling','bb'),true);
  assert.equal(K.beschikbaar('draad','bb'),false);
  assert.equal(K.beschikbaar('vloeistofdruk','bb'),false);
  assert.equal(K.isExamen('vloeistofdruk','havo'),false);
  assert.equal(K.isExamen('draad','havo'),true);
  // basis: alleen serie
  for(let i=0;i<100;i++)assert.equal(K.maakVraag('schakeling','bb').keten[0].f,'serie');
  // havo/vwo schrijft R_tot, vmbo R_v
  for(let i=0;i<50;i++){const q=K.maakVraag('schakeling','vwo');assert.ok(!q.data.some(d=>d.g==='Rv')&&q.keten[0].onb!=='Rv');}
  // ρ in de draadformule is de soortelijke weerstand, in vloeistofdruk de dichtheid
  assert.deepEqual(K.tokens('R = ρ · l / A','draad').filter(t=>t.t==='sym').map(t=>t.key),['R','rhoR','l','A']);
  assert.deepEqual(K.tokens('p = ρ · g · h','vloeistofdruk').filter(t=>t.t==='sym').map(t=>t.key),['p','rho','g','h']);
  // soortelijke weerstand en dichtheid uit de eigen Binas
  assert.equal(K.soortelijkeWeerstand('koper','gt').tabel,'tabel 15');
  assert.equal(K.soortelijkeWeerstand('koper','havo').tabel,'tabel 8');
  assert.ok(K.dichtbij(K.naarSI(K.soortelijkeWeerstand('koper','havo').w,'Ω·m'),K.naarSI(0.017,'Ω·mm²/m'),1e-9));
  assert.equal(K.vloeistofDichtheid('water','kb').e,'g/cm³');
  // vloeistofdruk bij kgt: ρ uit Binas in g/cm³, rekenen in kg/m³
  const q=K.maakVraag('vloeistofdruk','gt',{onb:'p'});
  assert.equal(K.rekenE(q,'rho'),'kg/m³');
  // havo/vwo: P = F · v komt voor bij vermogen
  let gevonden=false;for(let i=0;i<200&&!gevonden;i++)gevonden=K.maakVraag('vermogen','havo').keten[0].f==='vermogenFv';
  assert.ok(gevonden);
  for(let i=0;i<200;i++)assert.notEqual(K.maakVraag('vermogen','gt').keten[0].f,'vermogenFv');
  // vergroting
  const v=K.maakVraag('lens','gt',{onb:'N'});
  assert.equal(v.keten.at(-1).f,'vergroting');
});

test('vijfde reeks: chemische energie, veer, gravitatie (havo/vwo) en Boyle (kgt)',()=>{
  for(const f of ['chemisch','veer','gravitatie']){assert.equal(K.beschikbaar(f,'gt'),false);assert.equal(K.beschikbaar(f,'havo'),true);assert.equal(K.isExamen(f,'vwo'),true);}
  assert.equal(K.beschikbaar('boyle','gt'),true);
  assert.equal(K.beschikbaar('boyle','havo'),false);
  assert.equal(K.beschikbaar('boyle','bb'),false);
  // C in de veerformule is de veerconstante, M in de gravitatieformule de massa van de planeet
  assert.deepEqual(K.tokens('C = F / u','veer').filter(t=>t.t==='sym').map(t=>t.key),['Cv','F','u']);
  assert.deepEqual(K.tokens('F<sub>g</sub> = G · m · M / r²','gravitatie').filter(t=>t.t==='sym').map(t=>t.key),['Fg','G','m','Mp','r']);
  // stookwaarde en massa van de aarde uit Binas
  assert.equal(K.stookwaarde('benzine').tabel,'tabel 28B');
  assert.equal(K.stookwaarde('benzine').w,33e9);
  let q;for(let i=0;i<200;i++){q=K.maakVraag('gravitatie','vwo');if(q.stoffen[0].naam==='massa van de aarde')break;}
  const bw=K.binasWaarden(q);
  assert.ok(bw.some(b=>b.tabel==='tabel 31')&&bw.some(b=>b.tabel==='tabel 7A'));
  // benzine in L: eerst omrekenen naar m³
  for(let i=0;i<300;i++){q=K.maakVraag('chemisch','havo');if(q.data.some(d=>d.e==='L'&&d.g==='V'))break;}
  assert.ok(q.omreken.some(o=>o.naar==='m³'),K.vraagTekst(q));
});

test('zesde reeks: eenparig versnelde beweging en omtreksnelheid',()=>{
  assert.equal(K.beschikbaar('eenparig','bb'),false);
  for(const nv of ['kb','gt','havo','vwo'])assert.equal(K.beschikbaar('eenparig',nv),true);
  assert.equal(K.FORMULES.eenparig.binas.kgt,'tabel 7, nr. 4');
  assert.equal(K.FORMULES.eenparig.binas.b7,'tabel 35A1');
  assert.ok(!K.KAART_EXTRA.some(f=>f.naam==='eenparig versnelde beweging'));
  // omtreksnelheid staat alleen in de kgt-Binas
  assert.equal(K.beschikbaar('omtrek','kb'),true);
  assert.equal(K.beschikbaar('omtrek','havo'),false);
  assert.equal(K.FORMULES.omtrek.binas.kgt,'tabel 7, nr. 6');
  assert.deepEqual(K.tokens('v = π · d · n / 60','omtrek').filter(t=>t.t==='sym').map(t=>t.key),['v','d','n']);
  // kader rekent alleen de afstand uit, vanuit stilstand
  for(let i=0;i<100;i++){const q=K.maakVraag('eenparig','kb');assert.equal(q.gevraagd.g,'s');}
  // een slijpschijf in mm: eerst omrekenen naar m
  let q;for(let i=0;i<300;i++){q=K.maakVraag('omtrek','gt',{onb:'v'});if(q.data.some(d=>d.e==='mm'))break;}
  assert.ok(q.omreken.some(o=>o.naar==='m'),K.vraagTekst(q));
});

test('arbeid onder een hoek: havo/vwo, examenformule alleen voor vwo',()=>{
  assert.equal(K.beschikbaar('arbeidHoek','gt'),false);
  assert.equal(K.beschikbaar('arbeidHoek','havo'),true);
  assert.equal(K.isExamen('arbeidHoek','havo'),false);
  assert.equal(K.isExamen('arbeidHoek','vwo'),true);
  assert.equal(K.FORMULES.arbeidHoek.binas.b7,'tabel 35A4');
  assert.ok(!K.KAART_EXTRA.some(f=>f.naam==='arbeid onder een hoek'));
  assert.deepEqual(K.tokens('W = F · s · cos α','arbeidHoek').filter(t=>t.t==='sym').map(t=>t.key),['W','F','s','alfa']);
  // 100 N over 10 m onder 60°: 500 J
  assert.ok(K.dichtbij(K.FORMULES.arbeidHoek.los.W({F:100,s:10,alfa:60}),500,1e-9));
  const q=K.maakVraag('arbeidHoek','vwo');
  assert.match(K.vraagTekst(q),/\d°/);
});

test('zevende reeks: havo/vwo-mechanica (cirkel, veerenergie, massa-veer, impuls) en hefboom alleen havo',()=>{
  for(const f of ['cirkel','veerenergie','massaveer','impuls']){assert.equal(K.beschikbaar(f,'gt'),false);assert.equal(K.beschikbaar(f,'havo'),true);}
  // kolommen uit Binas 7 tabel 35
  assert.equal(K.isExamen('cirkel','havo'),true);
  assert.equal(K.isExamen('massaveer','havo'),true);
  assert.equal(K.isExamen('veerenergie','havo'),false);
  assert.equal(K.isExamen('veerenergie','vwo'),true);
  assert.equal(K.isExamen('impuls','vwo'),false);
  // hefboomwet heeft een ► in Binas: wel havo, niet vwo
  assert.equal(K.isExamen('moment','havo'),true);
  assert.equal(K.isExamen('moment','vwo'),false);
  assert.equal(K.isExamen('moment','gt'),true);
  assert.match(K.examenTekst(K.FORMULES.hefboom,'vwo'),/►/);
  // symbolen: r is de straal, T de omlooptijd, C de veerconstante, p de impuls
  assert.deepEqual(K.tokens('v = 2π · r / T','baan').filter(t=>t.t==='sym').map(t=>t.key),['v','rc','To']);
  assert.deepEqual(K.tokens('F<sub>mpz</sub> = m · v² / r','mpz').filter(t=>t.t==='sym').map(t=>t.key),['Fmpz','m','v','rc']);
  assert.deepEqual(K.tokens('E<sub>v</sub> = ½ · C · u²','veerEnergie').filter(t=>t.t==='sym').map(t=>t.key),['Ev','Cv','u']);
  assert.deepEqual(K.tokens('T = 2π · √(m / C)','massaVeer').filter(t=>t.t==='sym').map(t=>t.key),['Tt','m','Cv']);
  assert.deepEqual(K.tokens('p = m · v','impuls').filter(t=>t.t==='sym').map(t=>t.key),['pi','m','v']);
  // narekenen met bekende waarden
  assert.ok(K.dichtbij(K.FORMULES.baan.los.v({rc:2,To:Math.PI}),4,1e-9));
  assert.ok(K.dichtbij(K.FORMULES.mpz.los.Fmpz({m:2,v:3,rc:1.5}),12,1e-9));
  assert.ok(K.dichtbij(K.FORMULES.veerEnergie.los.Ev({Cv:200,u:0.1}),1,1e-9));
  assert.ok(K.dichtbij(K.FORMULES.massaVeer.los.Tt({m:1,Cv:4*Math.PI**2}),1,1e-9));
  // ketens: eerst v uit de omlooptijd, eerst T uit de frequentie, veerenergie wordt bewegingsenergie
  const ketens=new Set();
  for(let i=0;i<400;i++)for(const f of ['cirkel','massaveer','veerenergie'])ketens.add(K.maakVraag(f,'vwo').keten.map(s=>s.f).join('>'));
  for(const k of ['baan>mpz','frequentie>massaVeer','veerEnergie>kinetisch'])assert.ok(ketens.has(k),k);
  // het ISS: straal in km en tijd in min eerst omrekenen
  let q;for(let i=0;i<300;i++){q=K.maakVraag('cirkel','havo',{onb:'v'});if(q.data.some(d=>d.e==='km'))break;}
  assert.ok(q.omreken.some(o=>o.naar==='m')&&q.omreken.some(o=>o.naar==='s'),K.vraagTekst(q));
  assert.ok(K.eenheidKeuze(K.maakVraag('impuls','vwo',{onb:'pi'})).includes('kg·m/s'));
});

test('tandwieloverbrenging: alleen kgt, tanden en diameters, soms daarna de fietssnelheid',()=>{
  for(const [nv,ja] of [['bb',false],['kb',true],['gt',true],['havo',false],['vwo',false]])assert.equal(K.beschikbaar('tandwiel',nv),ja,nv);
  assert.equal(K.FORMULES.tandwielZ.binas.kgt,'tabel 7, nr. 7');
  assert.equal(K.FORMULES.tandwielD.binas.kgt,'tabel 7, nr. 7');
  assert.deepEqual(K.tokens('n<sub>2</sub> = n<sub>1</sub> · z<sub>1</sub> / z<sub>2</sub>','tandwielZ').filter(t=>t.t==='sym').map(t=>t.key),['n2','n1','z1','z2']);
  assert.deepEqual(K.tokens('d<sub>2</sub> = n<sub>1</sub> · d<sub>1</sub> / n<sub>2</sub>','tandwielD').filter(t=>t.t==='sym').map(t=>t.key),['d2','n1','d1','n2']);
  // 44 tanden voor, 22 achter: het achterwiel draait twee keer zo snel
  assert.ok(K.dichtbij(K.FORMULES.tandwielZ.los.n2({n1:80,z1:44,z2:22}),160,1e-9));
  const soorten=new Set();let fiets=null;
  for(let i=0;i<500;i++){const q=K.maakVraag('tandwiel','gt');soorten.add(q.keten.map(s=>s.f).join('>'));if(q.keten.length>1)fiets=q;
    // het aantal tanden is altijd een heel getal en de diameters hoeven niet naar m
    if(q.gevraagd.g==='z2')assert.ok(Math.abs(q.antwoord-Math.round(q.antwoord))<1e-6,K.vraagTekst(q));
    if(q.keten.length===1)assert.equal(q.omreken.length,0,K.vraagTekst(q));}
  for(const k of ['tandwielZ','tandwielD','tandwielZ>omtrek'])assert.ok(soorten.has(k),k);
  assert.equal(fiets.gevraagd.e,'km/h');
  // kader: geen kettingopgave
  for(let i=0;i<200;i++)assert.equal(K.maakVraag('tandwiel','kb').keten.length,1);
});

test('mechanica deel 2: wrijving, luchtweerstand, W_tot = ΔE_k en windvermogen',()=>{
  for(const f of ['wrijving','luchtweerstand','arbeidEk','wind']){assert.equal(K.beschikbaar(f,'gt'),false);assert.equal(K.beschikbaar(f,'havo'),true);}
  // kolommen uit Binas 7 tabel 35A3 en A4
  assert.equal(K.isExamen('wrijving','havo'),false);assert.equal(K.isExamen('wrijving','vwo'),true);
  assert.equal(K.isExamen('luchtweerstand','havo'),false);assert.equal(K.isExamen('luchtweerstand','vwo'),true);
  assert.equal(K.isExamen('arbeidEk','havo'),true);
  assert.equal(K.isExamen('wind','vwo'),false);
  assert.deepEqual(K.tokens('F<sub>w,s,max</sub> = f · F<sub>n</sub>','wrijving').filter(t=>t.t==='sym').map(t=>t.key),['Fw','fw','Fn']);
  assert.deepEqual(K.tokens('F<sub>w,l</sub> = ½ · ρ · C<sub>w</sub> · A · v²','luchtweerstand').filter(t=>t.t==='sym').map(t=>t.key),['Fl','rho','Cw','A','v']);
  assert.deepEqual(K.tokens('W<sub>tot</sub> = ΔE<sub>k</sub>','arbeidEk').filter(t=>t.t==='sym').map(t=>t.key),['Wtot','dEk']);
  assert.ok(K.dichtbij(K.FORMULES.luchtweerstand.los.Fl({rho:1.2,Cw:0.5,A:2,v:10}),60,1e-9));
  assert.ok(K.dichtbij(K.FORMULES.wind.los.v({P:0.5*1.2*10*8**3,rho:1.2,A:10}),8,1e-9));
  // ketens: eerst F_z, daarna P = F · v; remmen en optrekken in drie stappen
  const ketens=new Set();
  for(let i=0;i<400;i++)for(const f of ['wrijving','luchtweerstand','arbeidEk'])ketens.add(K.maakVraag(f,'vwo').keten.map(s=>s.f).join('>'));
  for(const k of ['zwaartekracht>wrijving','luchtweerstand>vermogenFv','kinetisch>arbeidEk>arbeid','arbeid>arbeidEk>kinetisch'])assert.ok(ketens.has(k),k);
  // een getal zonder eenheid staat zonder eenheid in de tekst en mag in Vrij proberen als 'geen eenheid'
  const q=K.maakVraag('luchtweerstand','vwo',{onb:'Fl'});
  assert.ok(!/geen eenheid/.test(K.vraagTekst(q)));
  const goed=q.data.filter(d=>d.g).map(d=>({g:d.g,w:K.nl(d.w),e:d.e}));
  assert.ok(K.kijkGegevensNa(q,goed).goed);
});

test('warmte uitwisselen: Q_op = Q_af in drie stappen, eindtemperatuur alleen vwo',()=>{
  for(const [nv,ja] of [['bb',false],['kb',true],['gt',true],['havo',true],['vwo',true]])assert.equal(K.beschikbaar('mengen',nv),ja,nv);
  assert.equal(K.isExamen('mengen','havo'),true);
  assert.deepEqual(K.tokens('Q<sub>af</sub> = m<sub>1</sub> · c<sub>1</sub> · (T<sub>1</sub> − T<sub>e</sub>)','warmteAf').filter(t=>t.t==='sym').map(t=>t.key),['Qaf','m1','c1','T1','Te']);
  assert.deepEqual(K.tokens('m<sub>2</sub> = Q<sub>op</sub> / (c<sub>2</sub> · (T<sub>e</sub> − T<sub>2</sub>))','warmteOp').filter(t=>t.t==='sym').map(t=>t.key),['m2','Qop','c2','Te','T2']);
  // 1 kg water van 80 °C en 1 kg water van 20 °C: 50 °C
  assert.ok(K.dichtbij(K.FORMULES.mengTe.los.Te({c1:4180,m1:1,T1:80,c2:4180,m2:1,T2:20}),50,1e-9));
  const soorten=new Set();
  for(const nv of ['kb','gt','havo','vwo'])for(let i=0;i<300;i++){const q=K.maakVraag('mengen',nv);
    assert.match(K.vraagTekst(q),/geen warmte verloren/);
    if(q.gevraagd.g==='Te')assert.equal(nv,'vwo');
    soorten.add(nv+':'+q.keten.map(s=>s.f).join('>'));}
  for(const k of ['kb:warmteOp>balans>warmteAf','kb:warmteAf>balans>warmteOp','havo:warmteOp>balans>warmteAf','vwo:mengTe'])assert.ok(soorten.has(k),k);
  // een vraag naar c van het metaal geeft ongeveer de Binas-waarde (koper 0,387, aluminium 0,88, ijzer 0,46 J/(g·K))
  for(let i=0;i<50;i++){const q=K.maakVraag('mengen','gt',{onb:'c1'});assert.ok([0.387,0.88,0.46].some(w=>K.dichtbij(q.antwoord,w,0.06)),K.vraagTekst(q));}
  // de afgeleide formules staan niet als losse regel op de formulekaart
  for(const f of ['warmteAf','warmteOp','mengTe'])assert.equal(K.FORMULES[f].afgeleid,true);
});

test('straling en kernfysica: halveringstijd, dosis, foton, Wien en E = m · c²',()=>{
  for(const f of ['halvering','dosis','foton','wien','massaEnergie']){assert.equal(K.beschikbaar(f,'gt'),false);assert.equal(K.beschikbaar(f,'havo'),true);}
  // kolommen uit Binas 7 tabel 35E1–E3
  for(const f of ['halvering','dosis','foton','wien'])assert.equal(K.isExamen(f,'havo'),true,f);
  assert.equal(K.isExamen('massaEnergie','havo'),false);assert.equal(K.isExamen('massaEnergie','vwo'),true);
  // constanten uit tabel 7A
  assert.equal(K.constante('planck','havo').w,6.62607015e-34);
  assert.equal(K.constante('wien','vwo').w,2.897771955e-3);
  assert.deepEqual(K.tokens('N = N<sub>0</sub> · (½)<sup>n</sup>','halvering').filter(t=>t.t==='sym').map(t=>t.key),['Nk','N0','nh']);
  assert.deepEqual(K.tokens('n = t / t<sub>½</sub>','halveringen').filter(t=>t.t==='sym').map(t=>t.key),['nh','t','th']);
  assert.deepEqual(K.tokens('H = w<sub>R</sub> · D','dosisEq').filter(t=>t.t==='sym').map(t=>t.key),['Hd','wR','Dd']);
  assert.deepEqual(K.tokens('E<sub>f</sub> = h · f','foton').filter(t=>t.t==='sym').map(t=>t.key),['Ef','hP','f']);
  assert.deepEqual(K.tokens('T = k<sub>W</sub> / λ<sub>max</sub>','wienwet').filter(t=>t.t==='sym').map(t=>t.key),['T','kW','lmax']);
  assert.deepEqual(K.tokens('E = m · c²','massaEnergie').filter(t=>t.t==='sym').map(t=>t.key),['E','m','cl']);
  // drie halveringstijden: een achtste over
  assert.ok(K.dichtbij(K.FORMULES.halvering.los.Nk({N0:8e12,nh:3}),1e12,1e-9));
  // ketens
  const ketens=new Set();
  for(let i=0;i<300;i++)for(const f of ['halvering','dosis','foton'])ketens.add(K.maakVraag(f,'vwo').keten.map(s=>s.f).join('>'));
  for(const k of ['halveringen>halvering','halveringen>activiteitHalf','dosis>dosisEq','golf>foton','foton>golf'])assert.ok(ketens.has(k),k);
  // grote getallen als macht van tien in de tekst
  assert.equal(K.nl(2.4e15),'2,4 · 10¹⁵');
  assert.equal(K.leesGetal('2,4 · 10¹⁵'),2.4e15);
  // Wien rekent in kelvin, niet in graden Celsius
  for(let i=0;i<30;i++){const q=K.maakVraag('wien','havo',{onb:'lmax'});assert.ok(!q.omreken.some(o=>o.naar==='°C'),K.vraagTekst(q));}
});

test('vwo-formules voor velden, straling en golven',()=>{
  const fams=['lorentz','coulomb','versnellen','stefan','kwadraat','tralie','staand'];
  for(const f of fams){assert.equal(K.beschikbaar(f,'gt'),false,f);assert.equal(K.isExamen(f,'vwo'),true,f);assert.equal(K.isExamen(f,'havo'),false,f);}
  // constanten uit tabel 7A en 7B
  assert.equal(K.constante('coulomb','vwo').w,8.987551792e9);
  assert.equal(K.constante('elading','vwo').w,1.602176634e-19);
  assert.equal(K.constante('melektron','vwo').w,9.1093837015e-31);
  assert.equal(K.constante('stefan','vwo').w,5.670374419e-8);
  const sym=(v,f)=>K.tokens(v,f).filter(t=>t.t==='sym').map(t=>t.key);
  assert.deepEqual(sym('F<sub>L</sub> = B · q · v','lorentzQ'),['FL','Bm','qd','v']);
  assert.deepEqual(sym('F<sub>el</sub> = f · q · Q / r²','coulombwet'),['Fel','fC','qd','Ql','r']);
  assert.deepEqual(sym('P<sub>bron</sub> = σ · A · T⁴','stefanwet'),['Pb','sigma','A','T']);
  assert.deepEqual(sym('λ = d · sin α<sub>n</sub> / n','tralie'),['lam','dt','an','no']);
  assert.deepEqual(sym('λ = 4 · l / (2 · n − 1)','staandHalf'),['lam','l','no']);
  // zon: ongeveer 1,4 kW/m² bij de aarde
  assert.ok(K.dichtbij(K.FORMULES.kwadratenwet.los.Iw({Pb:K.FORMULES.stefanwet.los.Pb({sigma:5.670374419e-8,A:6.09e18,T:5800}),ra:1.496e11}),1390,0.02));
  // 100 V versnelt een elektron tot ongeveer 5,9 · 10⁶ m/s
  assert.ok(K.dichtbij(Math.sqrt(2*K.FORMULES.elEnergie.los.dEel({qd:1.602176634e-19,U:100})/9.1093837015e-31),5.93e6,0.01));
  const ketens=new Set();
  for(let i=0;i<300;i++)for(const f of ['versnellen','stefan','staand','foton'])ketens.add(K.maakVraag(f,'vwo').keten.map(s=>s.f).join('>'));
  for(const k of ['elEnergie>kinetisch','stefanwet>kwadratenwet','staand>golf','staandHalf>golf','fotonLam'])assert.ok(ketens.has(k),k);
  // het tralie geeft altijd een bestaand maximum
  for(let i=0;i<300;i++){const q=K.maakVraag('tralie','vwo');assert.ok(Number.isFinite(q.antwoord),K.vraagTekst(q));}
});

test('rest havo/vwo: flux, doppler, spanning, debiet en warmtestroom (► havo), slinger en Archimedes',()=>{
  for(const f of ['flux','doppler','spanning'])assert.deepEqual([K.isExamen(f,'havo'),K.isExamen(f,'vwo')],[false,true],f);
  // ► in Binas: debiet en warmtestroom alleen havo
  for(const f of ['debiet','warmtestroom'])assert.deepEqual([K.isExamen(f,'havo'),K.isExamen(f,'vwo')],[true,false],f);
  for(const f of ['slinger','archimedes'])assert.deepEqual([K.isExamen(f,'havo'),K.isExamen(f,'vwo')],[false,false],f);
  for(const f of ['flux','doppler','spanning','debiet','warmtestroom','slinger','archimedes'])assert.equal(K.beschikbaar(f,'gt'),false,f);
  const sym=(v,f)=>K.tokens(v,f).filter(t=>t.t==='sym').map(t=>t.key);
  assert.deepEqual(sym('Φ = B · A','flux'),['Phi','Bm','A']);
  assert.deepEqual(sym('v = Δλ / λ · c','doppler'),['v','dlam','lam','cl']);
  assert.deepEqual(sym('U = ΔE / Q','spanningDef'),['U','dE','Ql']);
  assert.deepEqual(sym('Q = ΔV / Δt','debietV'),['Qd','V','t']);
  assert.deepEqual(sym('P = λ · A · ΔT / d','warmtestroom'),['P','lw','A','dT','dk']);
  // de bestaande ΔE-tokens blijven werken
  assert.deepEqual(sym('W<sub>tot</sub> = ΔE<sub>k</sub>','arbeidEk'),['Wtot','dEk']);
  // klok met een slinger van 0,994 m: T = 2,00 s
  assert.ok(K.dichtbij(K.FORMULES.slinger.los.Tt({l:0.994,g:9.81}),2.0,0.005));
  // Archimedes gebruikt de dichtheid uit Binas tabel 11
  for(let i=0;i<20;i++){const q=K.maakVraag('archimedes','havo');assert.ok(K.binasWaarden(q).some(b=>b.voor==='rho'&&b.tabel==='tabel 11'));}
  // debiet: L/min goed omgerekend
  assert.ok(K.dichtbij(K.naarSI(6,'L/min'),1e-4,1e-9));
});

test('impulsbehoud, gaswet, condensator en smeltwarmte (kolom overige)',()=>{
  for(const f of ['impulsbehoud','gaswet','condensator','smelten']){assert.equal(K.beschikbaar(f,'gt'),false,f);assert.equal(K.isExamen(f,'vwo'),false,f);}
  assert.equal(K.constante('gas','havo').w,8.31446261815324);
  const sym=(v,f)=>K.tokens(v,f).filter(t=>t.t==='sym').map(t=>t.key);
  assert.deepEqual(sym('v<sub>2</sub> = m<sub>1</sub> · v<sub>1</sub> / m<sub>2</sub>','behoudUit'),['v2','ma','v1','mb']);
  assert.deepEqual(sym('p = n · R · T / V','gaswet'),['p','nmol','Rg','T','V']);
  assert.deepEqual(sym('E = ½ · C · U²','condEnergie'),['Ec','Cc','U']);
  assert.deepEqual(sym('Q<sub>s</sub> = r<sub>s</sub> · m','smelten'),['Qs','rs','m']);
  // de warmte-opgaven gebruiken m₁ en m₂ nog steeds voor hun eigen grootheden
  assert.deepEqual(sym('Q<sub>af</sub> = m<sub>1</sub> · c<sub>1</sub> · (T<sub>1</sub> − T<sub>e</sub>)','warmteAf'),['Qaf','m1','c1','T1','Te']);
  // 1 mol bij 273,15 K en 1,01325 · 10⁵ Pa: ongeveer 22,4 L
  assert.ok(K.dichtbij(K.FORMULES.gaswet.los.V({nmol:1,Rg:8.31446261815324,T:273.15,p:1.01325e5}),0.02241,0.001));
  // impulsbehoud: alleen positieve snelheden, samen verder is langzamer
  for(let i=0;i<100;i++){const q=K.maakVraag('impulsbehoud','vwo',{onb:'v'});assert.ok(q.antwoord>0);const v1=q.data.find(d=>d.g==='v1');assert.ok(q.antwoord<v1.w,K.vraagTekst(q));}
  // smeltwarmte van ijs uit tabel 11
  const q=K.maakVraag('smelten','havo');assert.ok(K.binasWaarden(q).some(b=>b.voor==='rs'&&b.w===334e3&&b.tabel==='tabel 11'));
  // gaswet: een fietsband heeft een paar bar, een ballon iets meer dan 1 bar
  for(let i=0;i<50;i++){const q=K.maakVraag('gaswet','vwo',{onb:'p'});const pa=K.naarSI(q.antwoord,q.gevraagd.e);assert.ok(pa>0.9e5&&pa<2.2e7,K.vraagTekst(q));}
});

test('thema’s groeperen iedere bestaande formulefamilie precies één keer',()=>{
  const ids=K.ONDERWERPBLOKKEN.flatMap(b=>b.ids);
  assert.equal(new Set(ids).size,ids.length);
  assert.deepEqual([...ids].sort(),K.FAMILIES.map(f=>f.id).sort());
});
test('snelheidsopgaven gebruiken per persoon een geloofwaardige duur en blijven omrekenvragen aanbieden',()=>{
  const gevallen=[
    [/fietser|sem/i,360,1800],[/wandelaar|lotte/i,240,2700],[/trein|intercity/i,720,1440],
    [/auto/i,240,2700],[/hardloper|daan/i,300,1200],[/scooter|mila/i,360,1680],[/schaatser/i,24,30]
  ];
  let seed=180562;
  const gezien=new Set(),eenheden=new Set();
  K.zetToeval(()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2**32;});
  try {
    for(const nv of NV) for(const onb of ['s','t','v']) for(let i=0;i<130;i++){
      const q=K.maakVraag('snelheid',nv,{onb});
      const index=gevallen.findIndex(([p])=>p.test(q.zin[0]));
      assert.ok(index>=0,q.zin[0]);gezien.add(index);
      const [,min,max]=gevallen[index],t=q.data.find(d=>d.g==='t');
      const sec=t?K.naarSI(t.w,t.e):q.antwoordSI;
      if(t)eenheden.add(t.e);
      // Bij onbekende t is het antwoord opnieuw bepaald uit afgeronde opgavegetallen.
      assert.ok(sec>=min*.98&&sec<=max*1.02,q.zin[0]+' '+sec);
      if(index===6){
        const s=q.data.find(d=>d.g==='s');
        assert.ok((s?K.naarSI(s.w,s.e):q.antwoordSI)<=400);
      }
    }
  } finally {K.zetToeval();}
  assert.equal(gezien.size,7);
  assert.deepEqual([...eenheden].sort(),['h','min','s']);
});

