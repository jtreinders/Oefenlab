import test from 'node:test';
import assert from 'node:assert/strict';
import { osmoseStap, osmoseToestand, toniciteit, zwelgrens } from '../../site/biologie/osmose/model.mjs';
import { belletjes, fotosynthese, lichtOpAfstand } from '../../site/biologie/fotosynthese/model.mjs';
import { temperatuurStap, warmtebalans, isolatieFactor } from '../../site/biologie/ademhaling/temperatuur-model.mjs';
import { diffusie, ventilatie, verzadiging, zuurstofinhoud } from '../../site/biologie/ademhaling/vwo-model.mjs';

const bijna = (a,b,tolerantie = 0.001) => assert.ok(Math.abs(a-b) < tolerantie, `${a} ≈ ${b}`);
const osmoseNa = (plant,bad,volume = 1) => {
  for (let i=0; i<500; i++) volume = osmoseStap(plant,volume,bad);
  return volume;
};

test('toniciteit, dynamisch evenwicht en behoud van interne osmolen', () => {
  assert.deepEqual([toniciteit(100),toniciteit(300),toniciteit(600)], ['Hypotoon','Isotoon','Hypertoon']);
  assert.ok(osmoseStap(false,1,100) > 1);
  assert.equal(osmoseStap(false,1,300),1);
  assert.ok(osmoseStap(false,1,600) < 1);
  const klein = osmoseNa(false,600);
  bijna(klein,0.5);
  bijna(osmoseToestand(false,klein,600).binnen * klein,300);
});

test('hypertoon en herstel van plantencel, turgor in hypotoon bad, lysis alleen bij dier', () => {
  const plasmolyse = osmoseNa(true,600);
  bijna(plasmolyse,0.5);
  assert.equal(osmoseToestand(true,plasmolyse,600).druk,0);
  const hersteld = osmoseNa(true,100,plasmolyse);
  assert.ok(hersteld > 1 && hersteld < zwelgrens);
  const toestand = osmoseToestand(true,hersteld,100);
  assert.ok(toestand.binnen > 100 && toestand.druk > 0);
  bijna(toestand.verschil,0,0.1);
  assert.equal(osmoseNa(false,0),zwelgrens);
  assert.equal(osmoseStap(false,zwelgrens,600),zwelgrens);
});

const foto = (licht,co2,temperatuur) => fotosynthese({licht,co2,temperatuur});
test('bruto, ademhaling en netto in licht, donker en bij het compensatiepunt', () => {
  const donker = foto(0,420,20);
  assert.equal(donker.bruto,0);
  assert.equal(donker.netto,-donker.ademhaling);
  const licht = 240 * donker.ademhaling / (28-donker.ademhaling);
  bijna(foto(licht,420,20).netto,0);
  bijna(foto(600,420,30).ademhaling,2*donker.ademhaling);
});

test('beperkende factor kan wisselen; CO₂-plateau en temperatuuroptimum', () => {
  assert.deepEqual(foto(20,800,27).beperkend,['Licht']);
  assert.deepEqual(foto(1600,300,27).beperkend,['CO₂']);
  assert.deepEqual(foto(1600,1000,48).beperkend,['Temperatuur']);
  assert.equal(foto(1000,300,27).bruto,foto(1600,300,27).bruto);
  assert.ok(foto(1600,900,27).bruto > foto(1600,300,27).bruto);
  assert.ok(foto(1600,1500,27).bruto > foto(1600,1500,45).bruto);
});

const bel = (afstand, extra = {}) => belletjes({ afstand, bicarbonaat:'veel', water:20, lamp:'aan', ...extra }).perMinuut;
test('belletjesproef: lamp dichterbij, meer CO₂, lamp uit en te warm water', () => {
  bijna(lichtOpAfstand(20), 400);
  assert.equal(lichtOpAfstand(5), 1600);
  assert.ok(bel(15) > bel(30) && bel(30) > bel(40) && bel(40) > 0);
  assert.equal(bel(15, { lamp:'uit' }), 0);
  assert.ok(bel(10, { bicarbonaat:'veel' }) > bel(10, { bicarbonaat:'weinig' }));
  assert.ok(bel(10, { bicarbonaat:'weinig' }) > bel(10, { bicarbonaat:'geen' }));
  assert.ok(bel(15, { water:40 }) < bel(15, { water:20 }));
  assert.ok(Number.isInteger(bel(23)));
  // Belletjes volgen netto, niet bruto: bij heel weinig licht geen belletjes, wel bruto > 0.
  const zwak = belletjes({ afstand:1000, bicarbonaat:'veel', water:20, lamp:'aan' });
  assert.ok(zwak.bruto > 0 && zwak.perMinuut === 0);
});

const warmte = (omgeving,inspanning,vocht) => ({omgeving,inspanning,vocht});
test('warmteboekhouding en negatieve terugkoppeling bij kou en warmte', () => {
  const omgeving = warmte(5,0,50);
  const neutraal = warmtebalans(37,omgeving);
  const koud = warmtebalans(36.7,omgeving);
  assert.ok(neutraal.opslag < 0 && koud.opslag > neutraal.opslag);
  assert.ok(koud.huid < neutraal.huid && koud.rillen > 0);
  const droog = warmte(32,300,30);
  const warm = warmtebalans(37.4,droog);
  assert.ok(warm.huid > neutraal.huid && warm.zweet > 0);
  assert.ok(warm.opslag < warmtebalans(37,droog).opslag);
  bijna(warm.opslag,warm.productie - warm.droog - warm.verdamping);
  bijna((temperatuurStap(37.4,droog) - 37.4)*245000/60,warm.opslag);
});

test('vet en kleding isoleren; gemiddeld vet met zomerkleding verandert niets', () => {
  assert.equal(isolatieFactor(), 1);
  const kou = { omgeving:5, inspanning:0, vocht:50 };
  assert.equal(warmtebalans(37,kou).droog, warmtebalans(37,{...kou,vet:'gemiddeld',kleding:'zomer'}).droog);
  assert.ok(warmtebalans(37,{...kou,kleding:'winter'}).droog < warmtebalans(37,kou).droog);
  assert.ok(warmtebalans(37,{...kou,vet:'dik'}).droog < warmtebalans(37,{...kou,vet:'dun'}).droog);
  assert.ok(warmtebalans(37,{...kou,kleding:'geen'}).opslag < warmtebalans(37,{...kou,kleding:'winter'}).opslag);
});

test('vocht remt verdamping en lucht boven kerntemperatuur levert droge warmte', () => {
  assert.ok(warmtebalans(38,warmte(40,200,30)).verdamping > warmtebalans(38,warmte(40,200,90)).verdamping);
  assert.ok(warmtebalans(38,warmte(45,0,50)).droog < 0);
});

const vent = (teug,frequentie,luchtdruk = 101) => ventilatie({ teug,frequentie,luchtdruk });
test('ventilatie: gelijke minuutventilatie, verschillende alveolaire volumes en drukken', () => {
  const snel = vent(0.5,18);
  const diep = vent(0.9,10);
  assert.equal(snel.minuut,diep.minuut);
  bijna(snel.alveolair,6.3);
  bijna(diep.alveolair,7.5);
  assert.ok(diep.aCO2 < snel.aCO2 && diep.aO2 > snel.aO2);
  assert.ok(vent(0.5,18,75).aO2 < snel.aO2);
  assert.ok(vent(0.45,10,75).aO2 > 0);
});

test('diffusie nadert evenwicht met toetredend O₂, uittredend CO₂ of omgekeerde gradiënt', () => {
  const normaal = vent(0.5,14);
  assert.deepEqual(diffusie(0,normaal,1),{po2:5.3,pco2:6.1});
  const dun = diffusie(0.35,normaal,1);
  const dik = diffusie(0.35,normaal,5);
  assert.ok(5.3 < dik.po2 && dik.po2 < dun.po2 && dun.po2 < normaal.aO2);
  assert.ok(6.1 > dik.pco2 && dik.pco2 > dun.pco2 && dun.pco2 > normaal.aCO2);
  const omgekeerd = diffusie(0.4,vent(0.45,10,75),1);
  assert.ok(omgekeerd.po2 < 5.3 && omgekeerd.pco2 > 6.1);
});

test('Hb: P50, Bohr-effect en onderscheid tussen verzadiging en inhoud', () => {
  assert.equal(verzadiging(3.5),50);
  assert.equal(verzadiging(4.3,4.3),50);
  assert.equal(verzadiging(0),0);
  assert.ok(verzadiging(13) > verzadiging(5.3));
  assert.ok(verzadiging(5.3,4.3) < verzadiging(5.3));
  assert.ok(zuurstofinhoud(13,3.5,8) < zuurstofinhoud(13,3.5,15));
});

test('netto CO₂-uitwisseling keert ook bij licht om rond het compensatiepunt', () => {
  const onder = foto(10, 420, 20);
  const boven = foto(40, 420, 20);
  assert.ok(onder.bruto > 0 && onder.netto < 0);
  assert.ok(boven.netto > 0);
  bijna(boven.ademhaling, onder.ademhaling);
});
