// Modeltests voor Topografie: nakijken, herhaling, docentlink en volledigheid van de kaartgegevens.
// Draaien:  node --test bronnen/topografie/tests/model.test.mjs
import {test} from 'node:test';
import assert from 'node:assert/strict';
import * as M from '../../../site/aardrijkskunde/topografie/model.js';
import * as NL from '../../../site/aardrijkskunde/topografie/data-nederland.js';
import * as CA from '../../../site/aardrijkskunde/topografie/data-caribisch.js';
import * as EU from '../../../site/aardrijkskunde/topografie/data-europa.js';
import * as WO from '../../../site/aardrijkskunde/topografie/data-wereld.js';
import {projectie} from '../../../site/aardrijkskunde/topografie/kaart.js';

const vind = (data, naam) => data.items.find(i => i.naam === naam);
const project = data => projectie(900,600,data.gebied.bereik,12);

// ---------- nakijken ----------
test('namen: hoofdletters, accenten, spaties en streepjes tellen niet mee', () => {
  const praag = vind(EU,'Praag');
  assert.ok(M.kijkNaamNa('praag',praag));
  assert.ok(M.kijkNaamNa('  PRAAG ',praag));
  assert.ok(!M.kijkNaamNa('Parijs',praag));
  assert.ok(!M.kijkNaamNa('',praag));
  assert.ok(M.kijkNaamNa('pyreneeen',vind(EU,'Pyreneeën')));
  assert.ok(M.kijkNaamNa('Egeische zee',vind(EU,'Egeïsche Zee')));
  assert.ok(M.kijkNaamNa('s hertogenbosch',vind(NL,"'s-Hertogenbosch")));
  assert.ok(M.kijkNaamNa('Den Bosch',vind(NL,"'s-Hertogenbosch")));
  assert.ok(M.kijkNaamNa('Friesland',vind(NL,'Fryslân')));
  assert.ok(M.kijkNaamNa('wisla',vind(EU,'Wisła')));
  assert.ok(M.kijkNaamNa('Grote Oceaan',vind(WO,'Stille Oceaan')));
});

test('aanwijzen: punt goed binnen de straal, fout bij een andere stad', () => {
  const p = project(NL);
  const steden = NL.items.filter(i => i.vorm === 'punt');
  const zwolle = vind(NL,'Zwolle');
  assert.equal(M.kijkAanwijzenNa(zwolle,zwolle.anker,steden,p,26).goed,true);
  // een paar beeldpunten ernaast telt nog
  const [x,y] = p(zwolle.anker);
  assert.equal(M.kijkAanwijzenNa(zwolle,p.invert([x+8,y-6]),steden,p,26).goed,true);
  const apeldoorn = vind(NL,'Apeldoorn');
  const uit = M.kijkAanwijzenNa(zwolle,apeldoorn.anker,steden,p,26);
  assert.equal(uit.goed,false);
  assert.equal(uit.gekozen,apeldoorn);
  // ver weg in zee: fout en niets aangewezen
  const zee = M.kijkAanwijzenNa(zwolle,[3.4,53.4],steden,p,26);
  assert.equal(zee.goed,false);
  assert.equal(zee.gekozen,null);
});

test('aanwijzen: vlak goed als je erin klikt, klein land ook vlak bij het midden', () => {
  const p = project(EU);
  const landen = EU.items.filter(i => i.laag === 'landen');
  const frankrijk = vind(EU,'Frankrijk');
  assert.ok(M.kijkAanwijzenNa(frankrijk,frankrijk.anker,landen,p).goed);
  assert.ok(!M.kijkAanwijzenNa(frankrijk,vind(EU,'Spanje').anker,landen,p).goed);
  assert.equal(M.kijkAanwijzenNa(frankrijk,vind(EU,'Spanje').anker,landen,p).gekozen.naam,'Spanje');
  const malta = vind(EU,'Malta');
  const [x,y] = p(malta.anker);
  assert.ok(M.kijkAanwijzenNa(malta,p.invert([x+10,y+8]),landen,p,26).goed);
});

test('aanwijzen: rivier goed vlak bij de lijn', () => {
  const p = project(NL);
  const ijssel = vind(NL,'IJssel');
  const rivieren = NL.items.filter(i => i.vorm === 'lijn');
  assert.ok(M.kijkAanwijzenNa(ijssel,ijssel.anker,rivieren,p).goed);
  assert.ok(!M.kijkAanwijzenNa(ijssel,vind(NL,'Maas').anker,rivieren,p).goed);
});

test('windrichting in een kader van 3 × 3', () => {
  const k = [0,0,9,9];
  assert.equal(M.richting([1,8],k),'noordwesten');
  assert.equal(M.richting([4.5,4.5],k),'midden');
  assert.equal(M.richting([8,1],k),'zuidoosten');
  assert.equal(M.richting([9,9],k),'noordoosten');
  const kader = M.kaderVan(NL.lijsten.find(l => l.id === 'hoofdsteden').items.map(id => NL.items.find(i => i.id === id)));
  assert.equal(M.richting(vind(NL,'Groningen').anker,kader),'noordoosten');
  assert.equal(M.richting(vind(NL,'Middelburg').anker,kader),'zuidwesten');
});

test('keuzes: doel zit erin, vier verschillende namen, liefst een andere ligging', () => {
  const ids = NL.lijsten.find(l => l.id === 'hoofdsteden').items;
  const pool = ids.map(id => NL.items.find(i => i.id === id));
  const kader = M.kaderVan(pool);
  for (let n = 0; n < 50; n++) {
    const doel = pool[n % pool.length];
    const k = M.keuzes(doel,pool,M.rng(n),4,kader);
    assert.equal(k.length,4);
    assert.ok(k.includes(doel));
    assert.equal(new Set(k.map(i => i.naam)).size,4);
    const ligging = k.map(i => M.richting(i.anker,kader));
    assert.equal(ligging.filter(r => r === M.richting(doel.anker,kader)).length,1,`dubbele ligging bij ${doel.naam}`);
  }
});

// ---------- herhaling ----------
test('herhaling: goed gaat een bak omhoog, fout terug naar 0', () => {
  let s = {};
  s = M.verwerk(s,'a',true);
  assert.equal(s.a.b,1);
  s = M.verwerk(s,'a',true);
  s = M.verwerk(s,'a',true);
  s = M.verwerk(s,'a',true);
  assert.equal(s.a.b,3);
  s = M.verwerk(s,'a',false);
  assert.deepEqual(s.a,{b:0,g:4,f:1});
  assert.equal(M.gekend(M.verwerk(M.verwerk({},'x',true),'x',true),['x','y']),1);
});

test('herhaling: wat fout ging komt vaker in een ronde', () => {
  const ids = Array.from({length:12},(_,i) => `p${i}`);
  let stand = {};
  for (const id of ids) stand = M.verwerk(M.verwerk(M.verwerk(stand,id,true),id,true),id,true);
  stand = M.verwerk(stand,'p3',false);
  let fout = 0, goed = 0;
  for (let n = 0; n < 400; n++) {
    const r = M.maakRonde(ids,stand,10,M.rng(n));
    assert.equal(r.length,10);
    assert.equal(new Set(r).size,10,'geen dubbele in een ronde als de lijst lang genoeg is');
    if (r.slice(0,3).includes('p3')) fout++;
    if (r.slice(0,3).includes('p5')) goed++;
  }
  assert.ok(fout > goed*2,`p3 vooraan ${fout}× tegen p5 ${goed}×`);
});

test('herhaling: korte lijst vult de ronde zonder twee keer op rij', () => {
  const r = M.maakRonde(['a','b','c'],{},10,M.rng(7));
  assert.equal(r.length,10);
  for (let i = 1; i < r.length; i++) assert.notEqual(r[i],r[i-1]);
});

test('herhaling: na een fout komt de plek drie vragen later terug, hoogstens 4 extra', () => {
  let rij = ['a','b','c','d','e','f'];
  rij = M.naFout(rij,0,'a',6);
  assert.deepEqual(rij,['a','b','c','a','d','e','f']);
  assert.deepEqual(M.naFout(rij,1,'a',6),rij,'niet nog eens als hij al terugkomt');
  let lang = ['a','b','c','d','e','f'];
  for (let i = 0; i < 10; i++) lang = M.naFout(lang,i,`x${i}`,6);
  assert.equal(lang.length,10);
});

test('toets: vaste set, zelfde lijst geeft dezelfde vragen', () => {
  const ids = EU.lijsten.find(l => l.id === 'eu').items;
  const a = M.maakToets('europa/eu',ids,['aanwijzen','benoemen']);
  const b = M.maakToets('europa/eu',ids,['aanwijzen','benoemen']);
  assert.deepEqual(a,b);
  assert.equal(a.length,12);
  assert.equal(new Set(a.map(v => v.id)).size,12);
  assert.deepEqual([...new Set(a.map(v => v.vorm))].sort(),['aanwijzen','benoemen']);
});

test('opslag: werkt ook als localStorage geblokkeerd is', () => {
  const kapot = {getItem() { throw new Error('geblokkeerd'); }, setItem() { throw new Error('geblokkeerd'); }};
  assert.deepEqual(M.leesOpslag(kapot,'topografie_x',{a:1}),{a:1});
  assert.equal(M.bewaarOpslag(kapot,'topografie_x',{}),false);
  assert.deepEqual(M.leesOpslag(null,'topografie_x',null),null);
  const mem = new Map();
  const goed = {getItem: k => mem.get(k) ?? null, setItem: (k,v) => mem.set(k,v)};
  assert.ok(M.bewaarOpslag(goed,'topografie_x',{b:2}));
  assert.deepEqual(M.leesOpslag(goed,'topografie_x',{}),{b:2});
});

// ---------- docentlink ----------
test('docentlink: heen en terug, onbekende en dubbele plekken vallen weg', () => {
  const link = M.docentLink('https://jtreinders.nl/aardrijkskunde/topografie/index.html?tab=oefen#x','europa',['ld-fra','hs-parijs']);
  assert.equal(link,'https://jtreinders.nl/aardrijkskunde/topografie/index.html?gebied=europa&items=ld-fra,hs-parijs');
  const ids = {europa:EU.items.map(i => i.id), nederland:NL.items.map(i => i.id)};
  const terug = M.leesDocentLink(new URL(link).search,ids);
  assert.deepEqual(terug,{gebied:'europa', items:['ld-fra','hs-parijs']});
  assert.deepEqual(M.leesDocentLink('?gebied=europa&items=ld-fra,onzin,ld-fra,%3Cscript%3E',ids),{gebied:'europa', items:['ld-fra']});
  assert.equal(M.leesDocentLink('?gebied=mars&items=ld-fra',ids),null);
  assert.equal(M.leesDocentLink('',ids),null);
});

test('docentlink: alle ids zijn veilig in een link (geen komma, spatie of vreemd teken)', () => {
  for (const data of [NL,EU,WO]) {
    const ids = data.items.map(i => i.id);
    assert.equal(new Set(ids).size,ids.length,`dubbele id in ${data.gebied.id}`);
    for (const id of ids) assert.match(id,/^[a-z]{2}-[a-z0-9-]+$/);
  }
});

// ---------- zelf kiezen welke plekken meedoen ----------
test('keuze: uitgevinkte plekken doen niet mee, onbekende ids maken niet uit', () => {
  const lijst = {id:'x', naam:'X', items:['a','b','c','d']};
  const alles = M.metKeuze(lijst);
  assert.deepEqual(alles.items,['a','b','c','d']);
  assert.equal(alles.gefilterd,false);
  const k = M.metKeuze(lijst,['b','onzin']);
  assert.deepEqual(k.items,['a','c','d']);
  assert.deepEqual(k.alle,['a','b','c','d']);
  assert.equal(k.gefilterd,true);
  assert.ok(M.genoeg(k));
  assert.ok(!M.genoeg(M.metKeuze(lijst,['a','b'])),'twee plekken is te weinig');
  assert.ok(!M.genoeg(M.metKeuze(lijst,lijst.items)));
  assert.ok(M.genoeg(M.metKeuze({items:['a','b']})),'een korte docentlijst mag');
  for (let n = 0; n < 50; n++) assert.ok(!M.maakRonde(k.items,{},10,M.rng(n)).includes('b'));
  assert.ok(!M.maakToets('x',k.items,['benoemen']).some(v => v.id === 'b'));
});

test('per provincie: 10 tot 13 plaatsen, elk in de eigen provincie en binnen de uitsnede', () => {
  const prov = NL.lijsten.filter(l => l.provincie);
  assert.equal(prov.length,12);
  const gezien = new Set();
  for (const l of prov) {
    assert.ok(l.items.length >= 10 && l.items.length <= 13,`${l.naam}: ${l.items.length}`);
    const vlak = NL.items.find(i => i.id === l.provincie);
    for (const id of l.items) {
      const i = NL.items.find(x => x.id === id);
      assert.ok(!gezien.has(id),`${id} staat dubbel`);
      gezien.add(id);
      assert.equal(i.prov,l.provincie);
      assert.ok(M.afstand(vlak,i.anker,projectie(900,600,l.bereik,12)) < 6,`${i.naam} ligt niet in ${l.naam}`);
      assert.ok(i.anker[0] > l.bereik[0] && i.anker[0] < l.bereik[2] && i.anker[1] > l.bereik[1] && i.anker[1] < l.bereik[3]);
    }
    for (const id of l.basis) assert.ok(l.items.includes(id));
  }
  assert.equal(gezien.size,144);
});

test('per provincie: elke plaats is op de ingezoomde kaart apart aan te wijzen', () => {
  for (const l of NL.lijsten.filter(x => x.provincie)) {
    const p = projectie(780,520,l.bereik,12), punten = l.items.map(id => NL.items.find(i => i.id === id));
    for (const i of punten) assert.equal(M.aangewezen(i.anker,punten,p,26),i);
  }
});

test('basislijst: 60 plaatsen, 12 provincies, eilanden, gebieden en wateren', () => {
  const b = NL.lijsten.find(l => l.id === 'basis').items.map(id => NL.items.find(i => i.id === id));
  assert.equal(b.length,100);
  assert.equal(b.filter(i => i.id.startsWith('st-')).length,60);
  for (const n of ['Randstad','Rijnmond','Schiphol','Twente','Veluwe','De Biesbosch','Zeeuws-Vlaanderen','Haarlemmermeer','Afsluitdijk',
    'Vaalserberg','Amsterdam-Rijnkanaal','Noordzeekanaal','Nieuwe Waterweg','IJsselmeer','Texel']) assert.ok(b.some(i => i.naam === n),n);
});

test('Caribisch deel: zes eilanden, elk met een hoofdplaats, en elke plek is apart aan te wijzen', () => {
  const eilanden = CA.items.filter(i => i.laag === 'provincies');
  assert.deepEqual(eilanden.map(i => i.naam).sort((a,b) => a.localeCompare(b,'nl')),['Aruba','Bonaire','Curaçao','Saba','Sint Eustatius','Sint Maarten']);
  assert.equal(CA.koppels[0].paren.length,6);
  assert.equal(new Set(CA.items.map(i => i.id)).size,CA.items.length);
  for (const l of CA.lijsten.filter(x => x.provincie)) {
    assert.ok(l.items.length >= 4,l.naam);
    const p = projectie(780,520,l.bereik,12), punten = l.items.map(id => CA.items.find(i => i.id === id));
    for (const i of punten) {
      assert.equal(i.prov,l.provincie);
      assert.ok(i.feit,i.naam);
      assert.equal(M.aangewezen(i.anker,punten,p,26),i);
    }
  }
  for (const l of CA.lijsten) for (const id of l.items) assert.ok(CA.items.some(i => i.id === id),id);
});

// ---------- volledigheid ----------
const PROVINCIES = {
  Groningen:'Groningen', 'Fryslân':'Leeuwarden', Drenthe:'Assen', Overijssel:'Zwolle', Flevoland:'Lelystad',
  Gelderland:'Arnhem', Utrecht:'Utrecht', 'Noord-Holland':'Haarlem', 'Zuid-Holland':'Den Haag',
  Zeeland:'Middelburg', 'Noord-Brabant':"'s-Hertogenbosch", Limburg:'Maastricht'
};

test('volledig: 12 provincies met de juiste hoofdstad, en die ligt in de eigen provincie', () => {
  const lijst = NL.lijsten.find(l => l.id === 'provincies').items.map(id => NL.items.find(i => i.id === id));
  assert.deepEqual(lijst.map(i => i.naam).sort(),Object.keys(PROVINCIES).sort());
  const paren = NL.koppels.find(k => k.id === 'provincie-hoofdstad').paren;
  assert.equal(paren.length,12);
  for (const [p,h] of paren) {
    const prov = NL.items.find(i => i.id === p), stad = NL.items.find(i => i.id === h);
    assert.equal(stad.naam,PROVINCIES[prov.naam],prov.naam);
    assert.ok(M.puntInVlak(stad.anker,prov.geo),`${stad.naam} ligt niet in ${prov.naam}`);
  }
});

const EU27 = ['België','Bulgarije','Cyprus','Denemarken','Duitsland','Estland','Finland','Frankrijk','Griekenland','Hongarije',
  'Ierland','Italië','Kroatië','Letland','Litouwen','Luxemburg','Malta','Nederland','Oostenrijk','Polen','Portugal',
  'Roemenië','Slovenië','Slowakije','Spanje','Tsjechië','Zweden'];
const EU_HOOFDSTAD = {België:'Brussel', Bulgarije:'Sofia', Cyprus:'Nicosia', Denemarken:'Kopenhagen', Duitsland:'Berlijn',
  Estland:'Tallinn', Finland:'Helsinki', Frankrijk:'Parijs', Griekenland:'Athene', Hongarije:'Boedapest', Ierland:'Dublin',
  Italië:'Rome', Kroatië:'Zagreb', Letland:'Riga', Litouwen:'Vilnius', Luxemburg:'Luxemburg', Malta:'Valletta',
  Nederland:'Amsterdam', Oostenrijk:'Wenen', Polen:'Warschau', Portugal:'Lissabon', Roemenië:'Boekarest',
  Slovenië:'Ljubljana', Slowakije:'Bratislava', Spanje:'Madrid', Tsjechië:'Praag', Zweden:'Stockholm'};

test('volledig: alle 27 EU-landen met hun hoofdstad', () => {
  const eu = EU.lijsten.find(l => l.id === 'eu').items.map(id => EU.items.find(i => i.id === id));
  assert.deepEqual(eu.map(i => i.naam).sort((a,b) => a.localeCompare(b,'nl')),EU27);
  const paren = EU.koppels[0].paren;
  for (const land of eu) {
    const paar = paren.find(([a]) => a === land.id);
    assert.ok(paar,`geen hoofdstad bij ${land.naam}`);
    const stad = EU.items.find(i => i.id === paar[1]);
    assert.ok(M.kijkNaamNa(EU_HOOFDSTAD[land.naam],stad) || stad.naam === EU_HOOFDSTAD[land.naam],`${land.naam}: ${stad.naam}`);
  }
});

test('volledig: ankerpunten liggen in hun eigen gebied', () => {
  for (const data of [NL,EU,WO]) {
    for (const i of data.items) {
      if (i.vorm === 'vlak') assert.ok(M.puntInVlak(i.anker,i.geo),`${data.gebied.id}: anker van ${i.naam} ligt buiten het vlak`);
      if (i.vorm === 'lijn') assert.ok(Math.min(...i.geo.map(l => M.afstandTotLijn(i.anker,l))) < .05,`${i.naam}: anker niet op de rivier`);
    }
    for (const k of data.koppels) for (const [a,b] of k.paren) {
      const land = data.items.find(i => i.id === a), stad = data.items.find(i => i.id === b);
      const p = project(data);
      // de hoofdstad ligt in het land (of hoogstens een paar beeldpunten buiten de vereenvoudigde kust)
      assert.ok(M.afstand(land,stad.anker,p) < 4,`${data.gebied.id}: ${stad.naam} ligt niet in ${land.naam}`);
    }
  }
});

test('volledig: Nederlandse exoniemen en bewust weggelaten hoofdsteden', () => {
  for (const naam of ['Donau','Middellandse Zee','Oostzee','Het Kanaal','Pyreneeën','Karpaten','Wenen','Praag','Warschau','Lissabon','Kopenhagen','Moskou'])
    assert.ok(vind(EU,naam),`${naam} ontbreekt in Europa`);
  for (const naam of ['Atlantische Oceaan','Stille Oceaan','Indische Oceaan','Peking','Astana'])
    assert.ok(vind(WO,naam),`${naam} ontbreekt in de wereld`);
  assert.ok(!vind(WO,'Jakarta'),'Jakarta is bewust weggelaten');
  assert.ok(!vind(WO,'Nur-Sultan'));
  assert.ok(WO.weggelaten['Indonesië']);
});

test('volledig: elke lijst heeft minstens 5 plekken en alleen bestaande ids', () => {
  for (const data of [NL,EU,WO]) {
    const ids = new Set(data.items.map(i => i.id));
    for (const l of data.lijsten) {
      assert.ok(l.items.length >= 5,`${data.gebied.id}/${l.id} is te kort`);
      for (const id of l.items) assert.ok(ids.has(id),`${data.gebied.id}/${l.id}: ${id} bestaat niet`);
    }
  }
});
