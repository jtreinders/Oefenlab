// Tests voor de kern van het Stereolab. Draai: node --test bronnen/tests/stereo.test.mjs
import test from 'node:test';import assert from 'node:assert/strict';
const K=await import('../../site/hoger-onderwijs/stereolab/kern.js');

// Uitvoer van bronnen/stereolab/controleer-rdkit.py (RDKit 2026.09, nieuwe CIP-labeler).
// [atoomnummer in de SMILES, R/S]
const VERWACHT={"bcfm":[[1,"R"]],"butaan-2-ol":[[2,"R"]],"2-chloorbutaan":[[2,"R"]],"3-methylhexaan":[[3,"S"]],"2-methylbutaan-1-ol":[[2,"S"]],"3-methylpent-1-een":[[2,"S"]],"ethanol-1-d":[[1,"S"]],"melkzuur":[[1,"S"]],"glyceraldehyde":[[1,"R"]],"alanine":[[1,"S"]],"serine":[[1,"S"]],"cysteine":[[1,"R"]],"threonine":[[1,"R"],[2,"S"]],"allo-threonine":[[1,"S"],[2,"S"]],"dibroombutaan-rr":[[1,"R"],[2,"R"]],"dibroombutaan-meso":[[1,"S"],[2,"R"]],"wijnsteenzuur":[[0,"R"],[1,"R"]],"wijnsteenzuur-meso":[[0,"R"],[1,"S"]],"efedrine":[[1,"S"],[2,"R"]],"pseudo-efedrine":[[1,"S"],[2,"S"]],"1-fenylethanol":[[1,"R"]],"ibuprofen":[[10,"S"]],"propaan-2-ol":[],"pentaan-3-ol":[],"glycine":[],"2-methylpropaan-1-ol":[],"butaan-1-ol":[]};

test('elk molecuul in de databank is gecontroleerd met RDKit',()=>{
  assert.deepEqual(K.MOLECULEN.map(m=>m.id).sort(),Object.keys(VERWACHT).sort());
  assert.equal(new Set(K.MOLECULEN.map(m=>m.id)).size,K.MOLECULEN.length,'dubbele id');
});

test('stereocentra en R/S komen overeen met RDKit',()=>{
  for(const d of K.MOLECULEN){const m=K.molecuul(d.id);
    assert.deepEqual(K.beschrijving(m).map(x=>[x.atoom,x.rs]),VERWACHT[d.id],d.id);}
});

test('vast ankerpunt: met de hand geplaatst (R)-CHBrClF',()=>{
  // H wijst van de kijker (+z) af; Br (90°) → Cl (330°) → F (210°) gaat met de klok mee: R
  const m=K.leesSmiles('C(Br)(Cl)(F)');const r=(g)=>[Math.cos(g*Math.PI/180),Math.sin(g*Math.PI/180),0.33];
  m.pos=[[0,0,0],r(90),r(330),r(210),[0,0,-1]];
  assert.equal(K.rs(m,0),'R');
  assert.equal(K.rs(K.spiegel(m),0),'S');
});

test('bekende uitspraken uit de leerstof',()=>{
  const rs=id=>K.beschrijving(K.molecuul(id)).map(x=>x.rs).join('');
  assert.equal(rs('alanine'),'S','L-alanine is S');
  assert.equal(rs('cysteine'),'R','L-cysteïne is de uitzondering: R');
  assert.equal(rs('glyceraldehyde'),'R','D-glyceraldehyde is R');
  assert.equal(rs('ibuprofen'),'S');
});

test('prioriteiten: volgorde en bij welke bol het verschil valt',()=>{
  const naam=(m,i)=>m.atomen[i].e;
  let m=K.molecuul('alanine');let p=K.prioriteiten(m,1);
  assert.deepEqual(p.map(i=>naam(m,i)),['N','C','C','H']);
  assert.equal(naam(m,m.atomen[p[1]].buren.find(y=>naam(m,y)==='O')),'O','COOH gaat voor CH₃');
  m=K.molecuul('3-methylhexaan');p=K.prioriteiten(m,3);
  assert.equal(K.beslisBol(m,3,p[0],p[1]),3,'propyl tegen ethyl: pas in bol 3');
  m=K.molecuul('2-methylbutaan-1-ol');p=K.prioriteiten(m,2);
  assert.equal(K.beslisBol(m,2,p[0],p[1]),2,'CH₂OH tegen ethyl: bol 2');
  m=K.molecuul('ethanol-1-d');p=K.prioriteiten(m,1);
  assert.equal(K.beslisBol(m,1,p[2],p[3]),'massa','D tegen H: massagetal');
  m=K.molecuul('3-methylpent-1-een');p=K.prioriteiten(m,2);
  assert.ok(m.bindingen.some(b=>b.o===2&&(b.a===p[0]||b.b===p[0])),'vinyl (dubbele binding telt dubbel) gaat voor ethyl');
  assert.equal(K.beslisBol(m,2,p[0],p[1]),2);
});

test('geometrie: bindingslengtes en hoeken zijn redelijk, geen botsende atomen',()=>{
  for(const d of K.MOLECULEN){const m=K.molecuul(d.id);
    for(const b of m.bindingen){const l=K.afstand(m.pos[b.a],m.pos[b.b]);assert.ok(l>.85&&l<2.1,`${d.id}: binding ${l.toFixed(2)}`);}
    m.atomen.forEach((a,c)=>{if(a.buren.length<2)return;const sp2=m.bindingen.some(b=>b.o===2&&(b.a===c||b.b===c));
      for(let i=0;i<a.buren.length;i++)for(let j=i+1;j<a.buren.length;j++){
        const u=a.buren[i],w=a.buren[j],d1=K.afstand(m.pos[u],m.pos[c]),d2=K.afstand(m.pos[w],m.pos[c]),d3=K.afstand(m.pos[u],m.pos[w]);
        const hoek=Math.acos((d1*d1+d2*d2-d3*d3)/(2*d1*d2))*180/Math.PI;
        assert.ok(Math.abs(hoek-(sp2?120:109.47))<1,`${d.id}: hoek ${hoek.toFixed(1)}° bij atoom ${c}`);}});
    const gebonden=new Set(m.bindingen.flatMap(b=>[b.a+'-'+b.b,b.b+'-'+b.a]));
    for(let i=0;i<m.atomen.length;i++)for(let j=i+1;j<m.atomen.length;j++){
      if(gebonden.has(i+'-'+j))continue;
      const l=K.afstand(m.pos[i],m.pos[j]),zwaar=m.atomen[i].e!=='H'&&m.atomen[j].e!=='H';
      assert.ok(l>(zwaar?2.2:1.5),`${d.id}: atomen ${i} en ${j} te dicht bij elkaar (${l.toFixed(2)})`);}
  }
});

test('valentie: elk atoom heeft het juiste aantal bindingen',()=>{
  const V={C:4,N:3,O:2,S:2,H:1,F:1,Cl:1,Br:1};
  for(const d of K.MOLECULEN){const m=K.molecuul(d.id);
    m.atomen.forEach((a,i)=>assert.equal(m.bindingen.filter(b=>b.a===i||b.b===i).reduce((t,b)=>t+b.o,0),V[a.e],`${d.id} atoom ${i}`));}
  assert.equal(K.formule(K.molecuul('alanine')),'C₃H₇NO₂');
  assert.equal(K.formule(K.molecuul('ibuprofen')),'C₁₃H₁₈O₂');
  assert.equal(K.formule(K.molecuul('wijnsteenzuur')),'C₄H₆O₆');
  assert.equal(K.formule(K.molecuul('ethanol-1-d')),'C₂H₅DO');
});

test('spiegelen draait elk stereocentrum om; wisselen van twee groepen ook',()=>{
  for(const d of K.MOLECULEN){const m=K.molecuul(d.id),s=K.spiegel(m);
    for(const {atoom,rs} of K.beschrijving(m)){
      assert.notEqual(K.rs(s,atoom),rs,`${d.id}: spiegel`);
      const p=K.prioriteiten(m,atoom);
      // wissel de twee groepen die niet in een ring zitten (altijd mogelijk bij deze moleculen)
      let w=null;for(let i=0;i<4&&!w;i++)for(let j=i+1;j<4&&!w;j++){try{w=K.wissel(m,atoom,p[i],p[j]);}catch{}}
      assert.ok(w,`${d.id}: kan niet wisselen`);
      assert.notEqual(K.rs(w,atoom),rs,`${d.id}: wissel`);
      for(let i=0;i<m.pos.length;i++)assert.ok(Math.abs(K.afstand(w.pos[i],w.pos[atoom])-K.afstand(m.pos[i],m.pos[atoom]))<1e-9,'wisselen verandert geen afstanden tot het centrum');
    }}
});

test('meso en chiraal',()=>{
  const M=id=>K.molecuul(id);
  assert.ok(K.isMeso(M('wijnsteenzuur-meso')));assert.ok(K.isMeso(M('dibroombutaan-meso')));
  assert.ok(!K.isChiraal(M('wijnsteenzuur-meso')));
  assert.ok(K.isChiraal(M('wijnsteenzuur')));assert.ok(K.isChiraal(M('threonine')));
  for(const id of ['propaan-2-ol','pentaan-3-ol','glycine','2-methylpropaan-1-ol','butaan-1-ol'])assert.equal(K.stereocentra(M(id)).length,0,id);
});

test('verband tussen twee moleculen',()=>{
  const M=id=>K.molecuul(id),v=(a,b)=>K.verband(a,b);
  assert.equal(v(M('alanine'),M('alanine')),'identiek');
  assert.equal(v(M('alanine'),K.spiegel(M('alanine'))),'enantiomeren');
  assert.equal(v(M('threonine'),M('allo-threonine')),'diastereomeren');
  assert.equal(v(M('threonine'),K.spiegel(M('allo-threonine'))),'diastereomeren');
  assert.equal(v(M('threonine'),K.spiegel(M('threonine'))),'enantiomeren');
  assert.equal(v(M('wijnsteenzuur'),M('wijnsteenzuur-meso')),'diastereomeren');
  assert.equal(v(M('wijnsteenzuur-meso'),K.spiegel(M('wijnsteenzuur-meso'))),'identiek','meso: spiegelbeeld is dezelfde stof');
  assert.equal(v(M('dibroombutaan-rr'),K.spiegel(M('dibroombutaan-rr'))),'enantiomeren');
  assert.equal(v(M('efedrine'),M('pseudo-efedrine')),'diastereomeren');
  assert.equal(v(M('butaan-2-ol'),M('butaan-1-ol')),'constitutie');
  assert.equal(v(M('2-methylpropaan-1-ol'),M('butaan-2-ol')),'constitutie');
  assert.equal(v(M('alanine'),M('serine')),'anders');
  // een gedraaid molecuul is nog steeds hetzelfde
  const a=M('alanine'),g=K.kopie(a);g.pos=g.pos.map(([x,y,z])=>[y,-x,z]);
  assert.equal(K.beschrijving(g).map(x=>x.rs).join(''),'S');
});

test('SMILES-lezer: fouten worden gemeld',()=>{
  assert.throws(()=>K.leesSmiles('C1CC'));assert.throws(()=>K.leesSmiles('C[Xx]'));assert.throws(()=>K.leesSmiles('c1ccccc1'));
});

test('wig-streeptekening: R/S uit de tekening = R/S uit 3D (ook gespiegeld)',()=>{
  for(const d of K.MOLECULEN)for(const m of [K.molecuul(d.id),K.spiegel(K.molecuul(d.id))]){
    const t=K.wigStreep(m);
    for(const {atoom,rs} of K.beschrijving(m)){
      const bij=t.bindingen.filter(b=>b.a===atoom||b.b===atoom);
      assert.equal(bij.length,4,`${d.id}: alle vier bindingen van het stereocentrum getekend`);
      assert.ok(bij.some(b=>b.soort!=='lijn'),`${d.id}: stereocentrum zonder wig of streep`);
      // bouw een plat model: lijn z=0, wig +1, streep −1; bepaal R/S
      const p=K.prioriteiten(m,atoom),c=t.atomen[atoom];
      const v=p.map(i=>{const b=bij.find(x=>x.b===i||x.a===i),a=t.atomen[i],teken=b.a===atoom?1:-1;return [a.x-c.x,a.y-c.y,teken*(b.soort==='wig'?1:b.soort==='streep'?-1:0)];});
      const [a,b,e,f]=v,mn=(x,y)=>x.map((q,k)=>q-y[k]),kr=(x,y)=>[x[1]*y[2]-x[2]*y[1],x[2]*y[0]-x[0]*y[2],x[0]*y[1]-x[1]*y[0]];
      const tp=kr(mn(a,e),mn(b,e)).reduce((s,q,k)=>s+q*f[k],0);
      assert.equal(tp>0?'R':'S',rs,`${d.id}${m.gespiegeld?' (spiegel)':''}: tekening geeft andere R/S`);
    }
    // labels: heteroatomen met H's
  }
  const t=K.wigStreep(K.molecuul('alanine'));
  assert.ok(t.atomen.some(a=>a.label==='NH₂'));assert.ok(t.atomen.some(a=>a.label==='OH'));
});

test('groepsnamen aan het stereocentrum',()=>{
  const n=id=>{const m=K.molecuul(id),c=K.stereocentra(m)[0];return K.prioriteiten(m,c).map(i=>K.groepNaam(m,c,i)).join(' > ');};
  assert.equal(n('alanine'),'NH₂ > COOH > CH₃ > H');
  assert.equal(n('cysteine'),'NH₂ > CH₂SH > COOH > H');
  assert.equal(n('glyceraldehyde'),'OH > CHO > CH₂OH > H');
  assert.equal(n('ibuprofen'),'COOH > C₆H₄CH₂CH(CH₃)₂ > CH₃ > H');
  assert.equal(n('3-methylpent-1-een'),'CH=CH₂ > CH₂CH₃ > CH₃ > H');
});

test('Fischerprojectie: R/S uit de projectie = R/S uit 3D; D/L klopt met de naam',()=>{
  const F=K.FISCHER_MODEL;
  for(const d of K.MOLECULEN.filter(x=>x.fischer))for(const m of [K.molecuul(d.id),K.spiegel(K.molecuul(d.id))]){
    const f=K.fischer(m);assert.ok(f,`${d.id}: geen Fischerprojectie`);
    assert.equal(f.rijen.length,K.stereocentra(m).length);
    for(const r of f.rijen){
      const plek={[r.boven]:F.boven,[r.onder]:F.onder,[r.links]:F.links,[r.rechts]:F.rechts};
      const [a,b,c,e]=K.prioriteiten(m,r.centrum).map(i=>plek[i]);
      const mn=(x,y)=>x.map((q,k)=>q-y[k]),kr=(x,y)=>[x[1]*y[2]-x[2]*y[1],x[2]*y[0]-x[0]*y[2],x[0]*y[1]-x[1]*y[0]];
      const tp=kr(mn(a,c),mn(b,c)).reduce((s,q,k)=>s+q*e[k],0);
      assert.equal(tp>0?'R':'S',K.rs(m,r.centrum),`${d.id}${m.gespiegeld?' (spiegel)':''}`);
    }
  }
  const dl=id=>K.dl(K.molecuul(id));
  assert.equal(dl('glyceraldehyde'),'D');
  for(const id of ['alanine','serine','cysteine','threonine','allo-threonine','melkzuur'])assert.equal(dl(id),'L',id);
  assert.equal(K.dl(K.spiegel(K.molecuul('alanine'))),'D');
  const f=K.fischer(K.molecuul('glyceraldehyde'));
  assert.equal(f.bovenNaam,'CHO');assert.equal(f.onderNaam,'CH₂OH');
  const t=K.fischer(K.molecuul('threonine'));
  assert.equal(t.bovenNaam,'COOH');assert.equal(t.onderNaam,'CH₃');
  assert.equal(K.fischer(K.molecuul('ibuprofen')),null,'geen keten: geen Fischer');
});

test('wig-streep aflezen zoals een student: draairichting in 2D + plek van groep 4',()=>{
  let lijn=0;
  for(const d of K.MOLECULEN)for(const m of [K.molecuul(d.id),K.spiegel(K.molecuul(d.id))])for(const c of K.stereocentra(m)){
    const w=K.leesWig(m,c);
    if(w.soort4==='lijn'){assert.equal(w.rs,null,`${d.id}: groep 4 in het vlak mag geen antwoord geven`);lijn++;}
    else assert.equal(w.rs,K.rs(m,c),`${d.id}${m.gespiegeld?' (spiegel)':''}: aflezen geeft andere R/S`);
  }
  assert.ok(lijn>0,'er zijn gevallen met groep 4 in het vlak (tweede stereocentrum)');
  // kunstmatig: zet groep 4 van alanine in het vlak
  const m=K.molecuul('alanine'),c=1,p=K.prioriteiten(m,c),T=K.wigStreep(m);
  T.bindingen.find(b=>b.a===c&&b.b===p[3]).soort='lijn';
  assert.equal(K.leesWig(m,c,T).rs,null);
});

// Fischerprojecties uit de literatuur (COOH of CHO boven), onafhankelijk van de code ingevoerd.
// Per stereocentrum van boven naar onder: aan welke kant staat het heteroatoom (N of O)?
const FISCHER_LIT={
  'alanine':{boven:'COOH',onder:'CH₃',rijen:[['N','links']]},
  'serine':{boven:'COOH',onder:'CH₂OH',rijen:[['N','links']]},
  'cysteine':{boven:'COOH',onder:'CH₂SH',rijen:[['N','links']]},
  'melkzuur':{boven:'COOH',onder:'CH₃',rijen:[['O','links']]},
  'glyceraldehyde':{boven:'CHO',onder:'CH₂OH',rijen:[['O','rechts']]},
  'threonine':{boven:'COOH',onder:'CH₃',rijen:[['N','links'],['O','rechts']]},
  'allo-threonine':{boven:'COOH',onder:'CH₃',rijen:[['N','links'],['O','links']]},
  'wijnsteenzuur':{boven:'COOH',onder:'COOH',rijen:[['O','rechts'],['O','links']]},
};
test('Fischerprojectie komt overeen met de literatuur',()=>{
  for(const [id,ref] of Object.entries(FISCHER_LIT)){
    const m=K.molecuul(id),f=K.fischer(m);
    assert.equal(f.bovenNaam,ref.boven,id);assert.equal(f.onderNaam,ref.onder,id);
    f.rijen.forEach((r,k)=>{const [el,kant]=ref.rijen[k];assert.equal(m.atomen[r[kant]].e,el,`${id} rij ${k+1}: ${el} hoort ${kant}`);
      assert.equal(m.atomen[r[kant==='links'?'rechts':'links']].e,'H',`${id} rij ${k+1}: H aan de andere kant`);});
  }
  // meso: beide OH aan dezelfde kant
  const m=K.molecuul('wijnsteenzuur-meso'),f=K.fischer(m);
  const kant=r=>m.atomen[r.links].e==='O'?'links':'rechts';
  assert.equal(kant(f.rijen[0]),kant(f.rijen[1]));
});

test('D/L alleen waar de afspraak gangbaar is',()=>{
  const i=id=>K.dlInfo(K.molecuul(id));
  assert.deepEqual([i('alanine').dl,i('alanine').klasse],['L','aminozuur']);
  assert.deepEqual([i('glyceraldehyde').dl,i('glyceraldehyde').klasse],['D','suiker']);
  assert.deepEqual([i('melkzuur').dl,i('melkzuur').klasse],['L','hydroxyzuur']);
  assert.equal(i('threonine').dl,'L','threonine: het α-C-atoom telt');
  for(const id of ['dibroombutaan-rr','dibroombutaan-meso','wijnsteenzuur','wijnsteenzuur-meso','butaan-2-ol','ibuprofen','efedrine'])assert.equal(i(id),null,id);
});

test('Fischerprojectie aflezen zoals een student = R/S uit 3D',()=>{
  let h=0,v=0;
  for(const d of K.MOLECULEN.filter(x=>x.fischer))for(const m of [K.molecuul(d.id),K.spiegel(K.molecuul(d.id))])for(const c of K.stereocentra(m)){
    const l=K.leesFischer(m,c);assert.equal(l.rs,K.rs(m,c),`${d.id}${m.gespiegeld?' (spiegel)':''}`);l.soort4==='horizontaal'?h++:v++;}
  assert.ok(h>0,'er zijn gevallen met H horizontaal');
});
