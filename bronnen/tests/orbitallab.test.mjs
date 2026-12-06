// Tests voor de kern van het Orbitallab. Draai: node --test bronnen/tests/orbitallab.test.mjs
import test from 'node:test';import assert from 'node:assert/strict';
const K=await import('../../site/hoger-onderwijs/orbitallab/kern.js');
const N=(Z,opt)=>K.notatie(K.configuratie(Z),opt);

test('86 elementen met naam en symbool',()=>{
  assert.equal(K.SYMBOOL.length,86);assert.equal(K.NAAM.length,86);
  assert.equal(K.SYMBOOL[25],'Fe');assert.equal(K.NAAM[25],'ijzer');assert.equal(K.SYMBOOL[85],'Rn');assert.equal(K.NAAM[78],'goud');
});

test('elk neutraal atoom heeft Z elektronen en geen overvol subniveau',()=>{
  for(let Z=1;Z<=86;Z++){const c=K.configuratie(Z);
    assert.equal(K.aantal(c),Z,'Z='+Z);
    for(const [s,k] of c)assert.ok(k>0&&k<=K.max(s),`${Z} ${s}`);}
});

test('bekende configuraties (vergeleken met NIST-grondtoestanden)',()=>{
  const V={1:'1s¹',7:'[He] 2s² 2p³',11:'[Ne] 3s¹',17:'[Ne] 3s² 3p⁵',20:'[Ar] 4s²',21:'[Ar] 4s² 3d¹',
    24:'[Ar] 4s¹ 3d⁵',26:'[Ar] 4s² 3d⁶',29:'[Ar] 4s¹ 3d¹⁰',30:'[Ar] 4s² 3d¹⁰',35:'[Ar] 4s² 3d¹⁰ 4p⁵',
    41:'[Kr] 5s¹ 4d⁴',42:'[Kr] 5s¹ 4d⁵',44:'[Kr] 5s¹ 4d⁷',45:'[Kr] 5s¹ 4d⁸',46:'[Kr] 4d¹⁰',47:'[Kr] 5s¹ 4d¹⁰',
    50:'[Kr] 5s² 4d¹⁰ 5p²',57:'[Xe] 6s² 5d¹',58:'[Xe] 6s² 4f¹ 5d¹',63:'[Xe] 6s² 4f⁷',64:'[Xe] 6s² 4f⁷ 5d¹',
    71:'[Xe] 6s² 4f¹⁴ 5d¹',78:'[Xe] 6s¹ 4f¹⁴ 5d⁹',79:'[Xe] 6s¹ 4f¹⁴ 5d¹⁰',82:'[Xe] 6s² 4f¹⁴ 5d¹⁰ 6p²'};
  for(const [Z,t] of Object.entries(V))assert.equal(N(+Z,{kern:true}),t,'Z='+Z);
  assert.equal(N(8),'1s² 2s² 2p⁴');
});

test('ionen: eerst de hoogste n eruit',()=>{
  const I=(Z,q)=>K.notatie(K.ionConfig(Z,q),{kern:true});
  assert.equal(I(26,2),'[Ar] 3d⁶');assert.equal(I(26,3),'[Ar] 3d⁵');assert.equal(I(29,1),'[Ar] 3d¹⁰');
  assert.equal(I(29,2),'[Ar] 3d⁹');assert.equal(I(30,2),'[Ar] 3d¹⁰');assert.equal(I(25,2),'[Ar] 3d⁵');
  assert.equal(I(50,2),'[Kr] 5s² 4d¹⁰');assert.equal(I(82,2),'[Xe] 6s² 4f¹⁴ 5d¹⁰');
  assert.equal(I(8,-2),'[Ne]');assert.equal(I(11,1),'[Ne]');assert.equal(I(17,-1),'[Ar]');
  assert.equal(K.notatie(K.ionOmgekeerd(26,2),{kern:true}),'[Ar] 4s² 3d⁴');
});

test('invoer lezen is vergevingsgezind voor vorm',()=>{
  const fe=K.configuratie(26);
  for(const t of ['[Ar] 4s2 3d6','[ar]3d6 4s2','1s2 2s2 2p6 3s2 3p6 4s2 3d6','[Ar] 4s² 3d⁶','[Ar] 4s^2, 3d^6','1S2 2S2 2P6 3S2 3P6 3D6 4S2'])
    assert.ok(K.gelijk(K.lees(t).c,fe),t);
  assert.ok(K.lees('').fout);assert.ok(K.lees('[Ar] 4s 3d6').fout);assert.ok(K.lees('[Na] 3s1').fout);
  assert.ok(K.lees('[Ne] 2p6 3s1').fout,'subniveau in de kern');
});

test('diagnose noemt de echte denkfout',()=>{
  const d=(t,Z,q=0)=>K.diagnose(K.lees(t).c,q?K.ionConfig(Z,q):K.configuratie(Z),{Z,lading:q});
  assert.equal(d('[Ar] 4s2 3d6',26),null);
  assert.match(d('[Ar] 4s2 3d4',26,2),/hoogste n/);
  assert.match(d('[Ar] 4s2 3d4',24),/uitzondering/);
  assert.match(d('1s2 2s2 2d6',10),/bestaat niet/);
  assert.match(d('1s2 2s2 2p7',11),/maximaal 6/);
  assert.match(d('[Ar] 3d8',26),/vulvolgorde/);
  assert.match(d('[Ar] 4s2 3d5',26),/elektronen ingevuld/);
});

test('Hund, ongepaarde elektronen en hokjes',()=>{
  assert.deepEqual(K.hokjes('2p',4),[2,1,1]);assert.deepEqual(K.hokjes('3d',6),[2,1,1,1,1]);
  assert.equal(K.ongepaard(K.configuratie(7)),3);assert.equal(K.ongepaard(K.configuratie(26)),4);
  assert.equal(K.ongepaard(K.configuratie(24)),6);assert.equal(K.ongepaard(K.configuratie(10)),0);
  assert.equal(K.controleerHokjes('2p',[2,1,0],3).soort,'hund');
  assert.ok(K.controleerHokjes('2p',[1,1,1],3).ok);assert.equal(K.controleerHokjes('2p',[1,1,0],3).soort,'aantal');
});

test('kwantumgetallen',()=>{
  assert.deepEqual(K.kwantum('3d',0,0),{n:3,l:2,ml:-2,ms:.5});
  assert.equal(K.magSet(2,2,0,.5)!==null,true);assert.equal(K.magSet(3,1,-2,.5)!==null,true);
  assert.equal(K.magSet(4,3,-3,-.5),null);
});

test('periodiek systeem: plaats, groep, periode, blok',()=>{
  const p=Z=>[K.periode(Z),K.groep(Z),K.blok(Z)];
  assert.deepEqual(p(1),[1,1,'s']);assert.deepEqual(p(2),[1,18,'s']);assert.deepEqual(p(13),[3,13,'p']);
  assert.deepEqual(p(26),[4,8,'d']);assert.deepEqual(p(53),[5,17,'p']);assert.deepEqual(p(56),[6,2,'s']);
  assert.deepEqual(p(64),[6,null,'f']);assert.deepEqual(p(57),[6,3,'d']);assert.deepEqual(p(71),[6,null,'f']);assert.deepEqual(p(72),[6,4,'d']);assert.deepEqual(p(86),[6,18,'p']);
  // geen twee elementen op dezelfde plek
  const s=new Set();for(let Z=1;Z<=86;Z++){const q=K.plaats(Z);const k=q.rij+','+q.kol;assert.ok(!s.has(k),k);s.add(k);}
  // periode = hoogste n (neutraal, behalve Pd)
  for(let Z=1;Z<=86;Z++)if(Z!==46)assert.equal(K.periode(Z),K.buitensteSchil(K.configuratie(Z)).n,'Z='+Z);
});

/* ===== Referentietests (vakinhoudelijke keuring PR #600) =====
   De tabellen hieronder zijn met de hand uitgeschreven uit de gemeten grondtoestanden
   (NIST, Ground Levels and Ionization Energies for the Neutral Atoms) en niet uit de code afgeleid. */
const O=await import('../../site/hoger-onderwijs/orbitallab/orbitaal.js');
const NIST={H:'1s1',He:'1s2',Li:'[He]2s1',Be:'[He]2s2',B:'[He]2s2 2p1',C:'[He]2s2 2p2',N:'[He]2s2 2p3',O:'[He]2s2 2p4',F:'[He]2s2 2p5',Ne:'[He]2s2 2p6',
  Na:'[Ne]3s1',Mg:'[Ne]3s2',Al:'[Ne]3s2 3p1',Si:'[Ne]3s2 3p2',P:'[Ne]3s2 3p3',S:'[Ne]3s2 3p4',Cl:'[Ne]3s2 3p5',Ar:'[Ne]3s2 3p6',
  K:'[Ar]4s1',Ca:'[Ar]4s2',Sc:'[Ar]3d1 4s2',Ti:'[Ar]3d2 4s2',V:'[Ar]3d3 4s2',Cr:'[Ar]3d5 4s1',Mn:'[Ar]3d5 4s2',Fe:'[Ar]3d6 4s2',Co:'[Ar]3d7 4s2',Ni:'[Ar]3d8 4s2',Cu:'[Ar]3d10 4s1',Zn:'[Ar]3d10 4s2',
  Ga:'[Ar]3d10 4s2 4p1',Ge:'[Ar]3d10 4s2 4p2',As:'[Ar]3d10 4s2 4p3',Se:'[Ar]3d10 4s2 4p4',Br:'[Ar]3d10 4s2 4p5',Kr:'[Ar]3d10 4s2 4p6',
  Rb:'[Kr]5s1',Sr:'[Kr]5s2',Y:'[Kr]4d1 5s2',Zr:'[Kr]4d2 5s2',Nb:'[Kr]4d4 5s1',Mo:'[Kr]4d5 5s1',Tc:'[Kr]4d5 5s2',Ru:'[Kr]4d7 5s1',Rh:'[Kr]4d8 5s1',Pd:'[Kr]4d10',Ag:'[Kr]4d10 5s1',Cd:'[Kr]4d10 5s2',
  In:'[Kr]4d10 5s2 5p1',Sn:'[Kr]4d10 5s2 5p2',Sb:'[Kr]4d10 5s2 5p3',Te:'[Kr]4d10 5s2 5p4',I:'[Kr]4d10 5s2 5p5',Xe:'[Kr]4d10 5s2 5p6',
  Cs:'[Xe]6s1',Ba:'[Xe]6s2',La:'[Xe]5d1 6s2',Ce:'[Xe]4f1 5d1 6s2',Pr:'[Xe]4f3 6s2',Nd:'[Xe]4f4 6s2',Pm:'[Xe]4f5 6s2',Sm:'[Xe]4f6 6s2',Eu:'[Xe]4f7 6s2',Gd:'[Xe]4f7 5d1 6s2',
  Tb:'[Xe]4f9 6s2',Dy:'[Xe]4f10 6s2',Ho:'[Xe]4f11 6s2',Er:'[Xe]4f12 6s2',Tm:'[Xe]4f13 6s2',Yb:'[Xe]4f14 6s2',Lu:'[Xe]4f14 5d1 6s2',
  Hf:'[Xe]4f14 5d2 6s2',Ta:'[Xe]4f14 5d3 6s2',W:'[Xe]4f14 5d4 6s2',Re:'[Xe]4f14 5d5 6s2',Os:'[Xe]4f14 5d6 6s2',Ir:'[Xe]4f14 5d7 6s2',Pt:'[Xe]4f14 5d9 6s1',Au:'[Xe]4f14 5d10 6s1',Hg:'[Xe]4f14 5d10 6s2',
  Tl:'[Xe]4f14 5d10 6s2 6p1',Pb:'[Xe]4f14 5d10 6s2 6p2',Bi:'[Xe]4f14 5d10 6s2 6p3',Po:'[Xe]4f14 5d10 6s2 6p4',At:'[Xe]4f14 5d10 6s2 6p5',Rn:'[Xe]4f14 5d10 6s2 6p6'};

test('referentie: alle 86 grondtoestanden',()=>{
  assert.equal(Object.keys(NIST).length,86);
  for(const [sym,t] of Object.entries(NIST)){const Z=K.SYMBOOL.indexOf(sym)+1;assert.ok(Z>0,sym);
    assert.ok(K.gelijk(K.configuratie(Z),K.lees(t).c),`${sym}: lab ${K.notatie(K.configuratie(Z),{kern:true})}, referentie ${t}`);}
});
test('referentie: precies 13 afwijkingen van de vulvolgorde tot en met Rn',()=>{
  const afw=Object.entries(NIST).filter(([sym,t])=>!K.gelijk(K.opbouw(K.SYMBOOL.indexOf(sym)+1),K.lees(t).c)).map(([s])=>s);
  assert.deepEqual(afw,['Cr','Cu','Nb','Mo','Ru','Rh','Pd','Ag','La','Ce','Gd','Pt','Au']);
});
// Gemeten grondtoestanden van de ionen in Oefenen (gasfase).
const IONREF={'Na,1':'[Ne]','Mg,2':'[Ne]','Al,3':'[Ne]','K,1':'[Ar]','Ca,2':'[Ar]','N,-3':'[Ne]','O,-2':'[Ne]','F,-1':'[Ne]','S,-2':'[Ar]','Cl,-1':'[Ar]',
  'Br,-1':'[Kr]','Se,-2':'[Kr]','Sc,3':'[Ar]','Ti,2':'[Ar]3d2','V,3':'[Ar]3d2','Cr,3':'[Ar]3d3','Mn,2':'[Ar]3d5','Fe,2':'[Ar]3d6','Fe,3':'[Ar]3d5',
  'Co,2':'[Ar]3d7','Ni,2':'[Ar]3d8','Cu,1':'[Ar]3d10','Cu,2':'[Ar]3d9','Zn,2':'[Ar]3d10','Ga,3':'[Ar]3d10','Ag,1':'[Kr]4d10','Cd,2':'[Kr]4d10',
  'Sn,2':'[Kr]4d10 5s2','Pb,2':'[Xe]4f14 5d10 6s2','I,-1':'[Xe]'};
test('referentie: elk ion in Oefenen klopt met de gemeten grondtoestand',()=>{
  assert.equal(K.IONEN.length,Object.keys(IONREF).length);
  for(const [Z,q] of K.IONEN){const k=K.SYMBOOL[Z-1]+','+q;assert.ok(IONREF[k],'geen referentie voor '+k);
    assert.ok(K.gelijk(K.ionConfig(Z,q),K.lees(IONREF[k]).c),`${k}: lab ${K.notatie(K.ionConfig(Z,q),{kern:true})}, referentie ${IONREF[k]}`);
    assert.ok(K.ionGecontroleerd(Z,q));}
  assert.equal(K.ionGecontroleerd(64,3),false,'andere ionen krijgen een waarschuwing');
});

test('kwantumgetallen: 2n² toestanden per schil, 2(2l+1) per subniveau',()=>{
  for(let n=1;n<=5;n++){let t=0;
    for(let l=-1;l<=n+1;l++)for(let ml=-5;ml<=5;ml++)for(const ms of [.5,-.5,1])if(K.magSet(n,l,ml,ms)===null)t++;
    assert.equal(t,2*n*n,'n='+n);}
  for(const s of ['2p','3d','4f'])assert.equal(K.max(s),2*O.REEEL[K.lVan(s)].length);
});

const opBol=n=>{const p=[];for(let j=0;j<n;j++){const z=1-2*(j+.5)/n,r=Math.sqrt(1-z*z),f=j*2.399963;p.push([r*Math.cos(f),r*Math.sin(f),z]);}return p;};
test('orbitaalvormen: aantal, orthogonaliteit en knoopvlakken',()=>{
  const P=opBol(20000);
  for(let l=0;l<=3;l++){assert.equal(O.REEEL[l].length,2*l+1);
    for(let i=0;i<=2*l;i++)for(let j=0;j<i;j++){let s=0,a=0,b=0;for(const [x,y,z] of P){const u=O.hoek(l,i,x,y,z),v=O.hoek(l,j,x,y,z);s+=u*v;a+=u*u;b+=v*v;}
      assert.ok(Math.abs(s)/Math.sqrt(a*b)<1e-3,`l=${l}: ${i} en ${j} niet orthogonaal`);}}
  const naam=(l,n)=>O.REEEL[l].findIndex(o=>o.naam===n);
  // p_x: knoopvlak x = 0, tegengesteld teken aan beide kanten
  assert.ok(Math.abs(O.hoek(1,naam(1,'x'),0,.6,.8))<1e-12);assert.ok(O.hoek(1,naam(1,'x'),1,0,0)*O.hoek(1,naam(1,'x'),-1,0,0)<0);
  // d_xy: knoopvlakken x = 0 en y = 0; d_z²: knoopkegel bij cos²θ = 1/3 (en ring rond het xy-vlak met tegengesteld teken)
  assert.ok(Math.abs(O.hoek(2,naam(2,'xy'),0,.6,.8))<1e-12&&Math.abs(O.hoek(2,naam(2,'xy'),.6,0,.8))<1e-12);
  const c=Math.sqrt(1/3),s=Math.sqrt(2/3);assert.ok(Math.abs(O.hoek(2,naam(2,'z²'),s,0,c))<1e-12);
  assert.ok(O.hoek(2,naam(2,'z²'),0,0,1)>0&&O.hoek(2,naam(2,'z²'),1,0,0)<0);
  // alleen de orbitalen langs z horen bij één mₗ = 0
  for(let l=1;l<=3;l++)assert.equal(O.REEEL[l].filter(o=>o.ml==='0').length,1);
});

test('3D-kansverdeling: radiale knopen, ⟨r⟩ en steekproef',()=>{
  for(let n=1;n<=6;n++)for(let l=0;l<n&&l<=3;l++){
    assert.equal(O.radialeKnopen(n,l),n-l-1,`${n},${l}: radiale knopen`);
    const t=O.radialeVerdeling(n,l);let m=0;for(let i=0;i<t.r.length;i++)m+=t.r[i]*t.p[i]*t.dr;
    assert.ok(Math.abs(m-(3*n*n-l*(l+1))/2)/((3*n*n-l*(l+1))/2)<.005,`${n},${l}: ⟨r⟩ = ${m}`);}
  // steekproef: gemiddelde r en ⟨cos²θ⟩ (3/5 voor p_z, 1/3 voor s)
  let sr=0,c2=0;const N=20000,pz=O.REEEL[1].findIndex(o=>o.naam==='z');
  for(let k=0;k<N;k++){const q=O.trekPunt(2,1,pz),r=Math.hypot(q.x,q.y,q.z);sr+=r;c2+=(q.z/r)**2;}
  assert.ok(Math.abs(sr/N-5)<.15,'⟨r⟩ 2p = 5 a₀');assert.ok(Math.abs(c2/N-.6)<.02,'⟨cos²θ⟩ p_z = 3/5');
  c2=0;for(let k=0;k<N;k++){const q=O.trekPunt(1,0,0);c2+=q.z**2/(q.x**2+q.y**2+q.z**2);}assert.ok(Math.abs(c2/N-1/3)<.02);
  // 2s: het teken van ψ wisselt bij de radiale knoop (r = 2 a₀)
  assert.ok(O.radiaal(2,0,1)>0&&O.radiaal(2,0,3)<0);
});

test('periodiek systeem: plaats en blok zijn consistent',()=>{
  for(let Z=1;Z<=86;Z++){const p=K.plaats(Z),b=K.blok(Z);
    const verwacht=p.rij===8?'f':p.kol<=2?'s':p.kol<=12?'d':'p';
    if(Z===2)assert.equal(b,'s','He: s-blok, geplaatst boven de edelgassen');else assert.equal(b,verwacht,'Z='+Z);
    if(p.rij!==8){assert.equal(K.groep(Z),p.kol);}else assert.equal(K.groep(Z),null);}
  // indeling van het boek (OpenStax figuur 3.29, #603): La in groep 3, Ce–Lu in de f-rij
  assert.deepEqual([58,71].map(z=>K.plaats(z).rij),[8,8]);assert.deepEqual(K.plaats(57),{rij:6,kol:3});assert.deepEqual(K.plaats(72),{rij:6,kol:4});
});

test('doorsnede: het vlak bevat de lobben, nooit een knoopvlak',()=>{
  const as=(l,n)=>O.snedeAs(l,O.REEEL[l].findIndex(o=>o.naam===n));
  assert.equal(as(1,'x'),'y');assert.equal(as(1,'y'),'x');assert.equal(as(1,'z'),'y');
  assert.equal(as(2,'xy'),'z');assert.equal(as(2,'xz'),'y');assert.equal(as(2,'yz'),'x');assert.equal(as(2,'x²−y²'),'z');assert.equal(as(2,'z²'),'y');
  assert.equal(as(0,''),'y');
});

/* Tweede, onafhankelijke bron: figuur 3.29 van OpenStax Chemistry: Atoms First 2e (buitenste configuratie, afgelezen).
   Alleen de d- en f-elementen; bij s- en p-elementen volgt de figuur de vulvolgorde. Bekende afwijking: Tc (zie onder). */
const BOEK={Sc:'4s2 3d1',Ti:'4s2 3d2',V:'4s2 3d3',Cr:'4s1 3d5',Mn:'4s2 3d5',Fe:'4s2 3d6',Co:'4s2 3d7',Ni:'4s2 3d8',Cu:'4s1 3d10',Zn:'4s2 3d10',
  Y:'5s2 4d1',Zr:'5s2 4d2',Nb:'5s1 4d4',Mo:'5s1 4d5',Tc:'5s1 4d6',Ru:'5s1 4d7',Rh:'5s1 4d8',Pd:'4d10',Ag:'5s1 4d10',Cd:'5s2 4d10',
  La:'6s2 5d1',Ce:'6s2 4f1 5d1',Pr:'6s2 4f3',Nd:'6s2 4f4',Pm:'6s2 4f5',Sm:'6s2 4f6',Eu:'6s2 4f7',Gd:'6s2 4f7 5d1',Tb:'6s2 4f9',Dy:'6s2 4f10',Ho:'6s2 4f11',Er:'6s2 4f12',Tm:'6s2 4f13',Yb:'6s2 4f14',Lu:'6s2 4f14 5d1',
  Hf:'6s2 4f14 5d2',Ta:'6s2 4f14 5d3',W:'6s2 4f14 5d4',Re:'6s2 4f14 5d5',Os:'6s2 4f14 5d6',Ir:'6s2 4f14 5d7',Pt:'6s1 4f14 5d9',Au:'6s1 4f14 5d10',Hg:'6s2 4f14 5d10'};
test('tweede bron: figuur 3.29 van het boek (behalve Tc)',()=>{
  const kernVan={4:'[Ar]',5:'[Kr]',6:'[Xe]'};
  for(const [sym,t] of Object.entries(BOEK)){const Z=K.SYMBOOL.indexOf(sym)+1,boek=K.lees(kernVan[K.periode(Z)]+' '+t.replace(/4f\d+ ?/,'')).c;
    // [Xe] bevat geen 4f; voeg de 4f uit het boek weer toe
    const f=t.match(/4f(\d+)/);if(f)boek.set('4f',+f[1]);
    if(sym==='Tc'){assert.ok(!K.gelijk(K.configuratie(Z),boek),'Tc: het boek wijkt af van NIST');continue;}
    assert.ok(K.gelijk(K.configuratie(Z),boek),`${sym}: lab ${K.notatie(K.configuratie(Z),{kern:true})}, boek ${t}`);}
});
