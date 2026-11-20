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
  assert.deepEqual(p(64),[6,null,'f']);assert.deepEqual(p(71),[6,3,'d']);assert.deepEqual(p(86),[6,18,'p']);
  // geen twee elementen op dezelfde plek
  const s=new Set();for(let Z=1;Z<=86;Z++){const q=K.plaats(Z);const k=q.rij+','+q.kol;assert.ok(!s.has(k),k);s.add(k);}
  // periode = hoogste n (neutraal, behalve Pd)
  for(let Z=1;Z<=86;Z++)if(Z!==46)assert.equal(K.periode(Z),K.buitensteSchil(K.configuratie(Z)).n,'Z='+Z);
});
