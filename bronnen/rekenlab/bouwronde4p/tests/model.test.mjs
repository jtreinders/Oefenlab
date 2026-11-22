import assert from 'node:assert/strict';
import { test } from 'node:test';
import * as omtrek from '../rk-m-011.mjs';
import * as oppervlakte from '../rk-m-012.mjs';
import * as vlakkeFiguren from '../rk-m-025.mjs';
import * as lijnenHoeken from '../rk-m-026.mjs';
import { controleerAntwoord } from '../proefcontrole.mjs';
import { controleerVeelhoek, eigenschappen, hoektype, lijnrelatie, maten, orienteer } from '../geometrie.mjs';

const omloop = punten => punten.map((a, i) => [a, punten[(i + 1) % punten.length]]);
const afstand = ([ax, ay], [bx, by]) => Math.sqrt((bx - ax) ** 2 + (by - ay) ** 2);
const omlooplengte = punten => omloop(punten).map(([a, b]) => afstand(a, b)).reduce((a, b) => a + b, 0);
const hoek = ([a, o, b]) => {
  // Cosinusregel op zijlengtes, onafhankelijk van het inproduct van de maker.
  const [u, v, w] = [afstand(a, o), afstand(b, o), afstand(a, b)];
  const graden = Math.acos(Math.max(-1, Math.min(1, (u * u + v * v - w * w) / (2 * u * v)))) * 180 / Math.PI;
  return Math.abs(graden - 90) < 1e-8 ? 'recht' : graden < 90 ? 'scherp' : 'stomp';
};
const richting = ([[ax, ay], [bx, by]]) => Math.atan2(by - ay, bx - ax);
function lijnsoort(a, b) {
  const stap = Math.abs((richting(a) - richting(b)) / Math.PI);
  if (Math.abs(stap - Math.round(stap)) < 1e-8) return 'evenwijdig';
  return Math.abs(stap - Math.floor(stap) - .5) < 1e-8 ? 'loodrecht' : 'geen van beide';
}

function oppervlakteTellen(punten) {
  // Het middelpunt van ieder eenheidsvierkant ligt in of buiten een gehele orthogonale figuur.
  const xMax = Math.max(...punten.map(p => p[0]));
  const yMax = Math.max(...punten.map(p => p[1]));
  let aantal = 0;
  for (let x = .5; x < xMax; x++) {
    for (let y = .5; y < yMax; y++) {
      const rechts = omloop(punten).filter(([[ax, ay], [bx, by]]) => ax === bx && ax > x && (ay > y) !== (by > y));
      aantal += rechts.length % 2;
    }
  }
  return aantal;
}

function kenmerken(punten) {
  const rand = omloop(punten);
  const recht = punten.filter((p, i) => hoek([punten[(i + punten.length - 1) % punten.length], p, punten[(i + 1) % punten.length]]) === 'recht').length;
  const gelijk = rand.every(([a, b]) => Math.abs(afstand(a, b) - afstand(...rand[0])) < 1e-8);
  const paren = rand.length === 4 ? [0, 1].filter(i => lijnsoort(rand[i], rand[i + 2]) === 'evenwijdig').length : 0;
  const namen = rand.length === 3 ? ['driehoek'] : ['vierhoek'];
  if (rand.length === 4) {
    if (recht === 4) namen.push('rechthoek');
    if (recht === 4 && gelijk) namen.push('vierkant');
    if (gelijk) namen.push('ruit');
    if (paren === 2) namen.push('parallellogram');
    if (paren >= 1) namen.push('trapezium');
  }
  return { paren, recht, gelijk, namen };
}

const oplossingen = q => Object.fromEntries(q.fields.map(v => [v.id, v.value]));
const maat = label => Number.parseInt(label, 10);

function antwoordOmtrek(q) {
  const [a, b] = q.visual.panelen;
  const v = oplossingen(q);
  const rand = omloop(a.punten);
  const d = i => afstand(...rand[i]);
  const eenheid = a.labels.find(label => /[cm]$/.test(label))?.split(' ').at(-1);
  if (q.variant === 'zijde-uit-omtrek') {
    const omtrek = Number(q.prompt.match(/omtrek van (\d+)/)[1]);
    assert.equal(v.zijde, omtrek / 2 - maat(a.labels[0]));
  } else if (v.omtrek !== undefined) {
    assert.equal(v.omtrek, omlooplengte(a.punten));
  }
  if (v.rand) {
    assert.deepEqual(v.rand, rand.map((_, i) => String.fromCharCode(65 + i, 65 + (i + 1) % rand.length)));
    assert(!v.rand.includes(a.lijnen[0].naam));
  }
  if (q.variant === 'ontbrekende-zijde') assert.equal(v.zijde, maat(a.labels[5]) - maat(a.labels[3]));
  if (q.variant === 'samengestelde-omtrek') {
    assert.equal(v.hoogte, d(1));
    assert.equal(v.breedte, d(2));
  }
  if (q.variant === 'inkeping') assert.equal(v.opening, maat(a.labels[6]) - maat(a.labels[0]) - maat(a.labels[4]));
  if (b) {
    const verschil = omlooplengte(b.punten) - omlooplengte(a.punten);
    assert.notEqual(verschil, 0);
    assert.equal(v.verschil, Math.abs(verschil));
    assert.equal(v.grootste, verschil > 0 ? b.titel : a.titel);
  }
  if (v.eenheid) assert.equal(v.eenheid, eenheid);
  a.labels.forEach((label, i) => {
    if (label && label !== '?') assert.equal(maat(label), d(i));
  });
}

function antwoordOppervlakte(q) {
  const [panel] = q.visual.panelen;
  const { punten } = panel;
  const v = oplossingen(q);
  const breed = Math.max(...punten.map(p => p[0]));
  const hoog = Math.max(...punten.map(p => p[1]));
  const aantal = oppervlakteTellen(punten);
  if (v.oppervlakte !== undefined) assert.equal(v.oppervlakte, aantal);
  switch (q.variant) {
    case 'rijen-en-kolommen':
      assert.deepEqual(v, { lengte: breed, breedte: hoog, eenheid: 'cm' });
      break;
    case 'rand-of-vlak':
      assert.deepEqual(v, { maat: 'Oppervlakte', lint: omlooplengte(punten), eenheid: 'cm' });
      break;
    case 'breedte-terugrekenen': {
      const [m, l] = q.prompt.match(/\d+/g).map(Number);
      assert.deepEqual(v, { breedte: m / l, eenheid: 'cm' });
      assert(panel.weergave);
      break;
    }
    case 'lengte-vergroten':
    case 'breedte-verkleinen': {
      const groeit = q.variant === 'lengte-vergroten';
      const [b, h] = groeit ? [breed + 1, hoog] : [breed, hoog - 2];
      assert(b > 0 && h > 0);
      const nieuw = oppervlakteTellen([[0, 0], [b, 0], [b, h], [0, h]]);
      assert.deepEqual(v, { verschil: Math.abs(nieuw - aantal), reden: groeit ? 'Eén hele kolom erbij' : 'Hele rijen eraf', eenheid: 'cm²' });
      const veranderdeMaat = groeit ? b : h;
      assert(veranderdeMaat >= panel.verken.min && veranderdeMaat <= panel.verken.max);
      break;
    }
    case 'verdelen': {
      const x = panel.lijnen[0].punten[0][0];
      const links = hoog * x;
      assert.equal(v.links, links);
      assert.equal(v.rechts, aantal - links);
      break;
    }
    case 'aanvullen':
      assert.equal(v.weg, breed * hoog - aantal);
      break;
    case 'gelijke-oppervlakte': {
      const breedte = Number(q.prompt.match(/breedte van (\d+) cm/)[1]);
      assert.equal(v.lengte * breedte, aantal);
      const omtrek = 2 * (v.lengte + breedte);
      assert.equal(v.omtrek, ['Kleiner', 'Gelijk', 'Groter'][Math.sign(omtrek - omlooplengte(punten)) + 1]);
      break;
    }
  }
  if (v.oppervlakte !== undefined) assert.equal(v.eenheid, 'cm²');
}

function antwoordVlak(q) {
  const panels = q.visual.panelen;
  const [k] = panels.map(p => kenmerken(p.punten));
  const v = oplossingen(q);
  const is = naam => k.namen.includes(naam);
  const jaNee = waarde => waarde ? 'Ja' : 'Nee';
  const selectie = predicaat => panels.filter(p => predicaat(kenmerken(p.punten))).map(p => p.titel);
  switch (q.variant) {
    case 'hoekpunten':
      assert.deepEqual(v, { hoeken: panels[0].punten.length, naam: k.namen[0] });
      break;
    case 'driehoek-kiezen':
      assert.deepEqual(v.figuren, selectie(x => x.namen.includes('driehoek')));
      break;
    case 'rechte-hoeken':
      assert.deepEqual(v, { recht: k.recht, rechthoek: jaNee(is('rechthoek')) });
      break;
    case 'gelijke-zijden':
      assert.deepEqual(v, { 'gelijke-zijden': jaNee(k.gelijk), naam: is('vierkant') ? 'vierkant' : 'rechthoek' });
      break;
    case 'ruit-of-rechthoek':
      assert.deepEqual(v, { 'gelijke-zijden': jaNee(k.gelijk), 'rechte-hoeken': jaNee(k.recht === 4), naam: is('ruit') ? 'ruit' : 'rechthoek' });
      break;
    case 'parallelle-paren':
      assert.deepEqual(v, { paren: k.paren, namen: k.namen.filter(n => n !== 'vierhoek') });
      break;
    case 'vierkant-inclusief':
      assert.deepEqual(v.namen, k.namen);
      break;
    case 'trapezium-kiezen':
      assert.deepEqual(v.figuren, selectie(x => x.paren >= 1));
      break;
    case 'stelling-toetsen': {
      const claimRuit = q.prompt.includes('elke ruit');
      const [tegenvoorbeeld] = selectie(x => claimRuit ? x.gelijk && x.recht !== 4 : x.recht === 4 && !x.gelijk);
      assert.deepEqual(v, { figuur: tegenvoorbeeld, eigenschap: claimRuit ? 'Vier rechte hoeken' : 'Vier even lange zijden' });
      break;
    }
    case 'eigenschap-combineren':
      assert.deepEqual(v.figuren, selectie(x => x.paren === 2 && !x.recht));
      break;
  }
  for (const p of panels) assert.deepEqual(kenmerken(orienteer(p.punten, p.draai, p.spiegel)), kenmerken(p.punten));
}

function antwoordLijnen(q) {
  const panels = q.visual.panelen;
  const [p] = panels;
  const v = oplossingen(q);
  const rand = omloop(p.punten);
  const segmenten = p.lijnen?.map(l => l.punten);
  const hoeken = p.hoeken?.map(h => hoek(h.punten));
  const selecteer = predicaat => panels.filter(predicaat).map(p => p.titel);
  switch (q.variant) {
    case 'lijnpaar':
      assert.equal(v.relatie, lijnsoort(...segmenten));
      break;
    case 'hoek-benoemen':
    case 'hoek-gedraaid':
      assert.equal(v.hoek, hoeken[0]);
      if (q.variant === 'hoek-gedraaid') assert.equal(v.grootte, 'Blijft gelijk');
      break;
    case 'evenwijdig-voorbeeld':
      assert.deepEqual(v.figuren, selecteer(p => lijnsoort(...p.lijnen.map(l => l.punten)) === 'evenwijdig'));
      break;
    case 'loodrecht-kiezen':
      assert.deepEqual(v.lijn, ['CD', 'EF'].find((_, i) => lijnsoort(segmenten[0], segmenten[i + 1]) === 'loodrecht'));
      break;
    case 'hoeken-vergelijken':
    case 'hoeken-in-figuur': {
      const doel = q.prompt.includes('scherpe') ? 'scherp' : q.prompt.includes('rechte') ? 'recht' : 'stomp';
      assert.deepEqual(v.hoeken, p.hoeken.filter((_, i) => hoeken[i] === doel).map(h => h.naam));
      break;
    }
    case 'lijnparen-in-figuur':
      assert.deepEqual(v.paren, ['AB en CD', 'BC en DA', 'AB en AC']
        .filter((_, i) => lijnsoort(...[[rand[0], rand[2]], [rand[1], rand[3]], [rand[0], segmenten[0]]][i]) === 'evenwijdig'));
      break;
    case 'hoek-bij-binnenlijn':
      assert.deepEqual(v, { heel: hoeken[0], deel: hoeken[1] });
      break;
    case 'lijnvoorbeeld-toetsen':
      assert.deepEqual(v.figuren, selecteer(p => lijnsoort(...[1, 3].map(i => omloop(p.punten)[i])) !== 'evenwijdig'));
      break;
  }
  for (const panel of panels) {
    for (const boog of panel.hoeken ?? []) {
      assert.equal(hoek(orienteer(boog.punten, panel.draai, panel.spiegel)), hoek(boog.punten));
    }
    if (panel.punten.length) assert.deepEqual(kenmerken(orienteer(panel.punten, panel.draai, panel.spiegel)), kenmerken(panel.punten));
  }
}

for (const [generator, orakel] of [[omtrek, antwoordOmtrek], [oppervlakte, antwoordOppervlakte], [vlakkeFiguren, antwoordVlak], [lijnenHoeken, antwoordLijnen]]) {
  assert.equal(generator.meta.tiers.length, 5);
  for (const [index, tier] of generator.meta.tiers.entries()) {
    assert(tier.length >= 2);
    for (const { naam, bewijs } of tier) {
      test(`${generator.meta.id} T${index + 1} ${naam}`, () => {
        for (const seed of [0, 1, 42, 0xffffffff, ...Array.from({ length: 48 }, (_, i) => ((i + 1) * 2654435761) >>> 0)]) {
          const vraag = generator.generate(index + 1, naam, seed);
          assert.deepEqual(vraag, generator.generate(index + 1, naam, seed));
          assert.equal(vraag.bewijs, bewijs);
          assert.equal(new Set(vraag.hints).size, 3);
          assert.equal(vraag.hints.length, 3);
          for (const p of vraag.visual.panelen) {
            if (p.punten.length) controleerVeelhoek(p.punten);
            for (const a of p.hoeken ?? []) assert.notEqual(hoek(a.punten), undefined);
          }
          const goed = oplossingen(vraag);
          assert(controleerAntwoord(vraag, goed).goed);
          assert(!controleerAntwoord(vraag, {}).goed);
          for (const veld of vraag.fields) {
            const verkeerd = veld.kind === 'selectie' ? [...veld.value, veld.value[0]] :
              veld.kind === 'keuze' ? veld.options.find(option => option !== veld.value) : veld.value + 1;
            if (veld.options) for (const item of [].concat(veld.value)) assert(veld.options.includes(item));
            const resultaat = controleerAntwoord(vraag, { ...goed, [veld.id]: verkeerd });
            assert(!resultaat.goed);
            assert.deepEqual(resultaat.velden[veld.id], { goed: false, feedback: veld.feedback });
            assert.equal(Object.values(resultaat.velden).filter(v => !v.goed).length, 1);
          }
          orakel(vraag);
        }
      });
    }
  }
}

test('Ongeldige figuren en onbruikbare lijn- en hoekvoorbeelden', () => {
  for (const p of [[], [[0, 0], [1, 0], [2, 0]], [[0, 0], [1, 0], [1, 0]],
    [[0, 0], [2, 2], [0, 2], [2, 0]], [[0, 0], [1, 0], [2, .5]],
    [[0, 0], [4, 0], [4, 4], [2, 0], [0, 4]]]) {
    assert.throws(() => controleerVeelhoek(p), RangeError);
  }
  assert.throws(() => lijnrelatie([[0, 0], [0, 0]], [[0, 0], [1, 1]]), RangeError);
  assert.equal(lijnrelatie([[0, 0], [4, 0]], [[5, 0], [6, 0]]), 'samenvallend');
  assert.throws(() => hoektype([[1, 0], [0, 0], [-1, 0]]), RangeError);
  assert.throws(() => hoektype([[0, 0], [0, 0], [1, 1]]), RangeError);
});

test('Nabij 90° blijven scherpe, rechte en stompe hoeken verschillend na draaien en spiegelen', () => {
  const gevallen = [[[10, 0], [0, 0], [1, 99]], [[10, 0], [0, 0], [0, 99]], [[10, 0], [0, 0], [-1, 99]]];
  for (let draai = 0; draai < 6; draai++) for (const spiegel of [false, true]) {
    assert.deepEqual(gevallen.map(p => hoektype(orienteer(p, draai, spiegel))), ['scherp', 'recht', 'stomp']);
    const vierkant = orienteer([[0, 0], [5, 0], [5, 5], [0, 5]], draai, spiegel);
    assert.deepEqual(eigenschappen(vierkant).categorieen, ['vierhoek', 'rechthoek', 'vierkant', 'ruit', 'parallellogram', 'trapezium']);
    assert.equal(maten(vierkant).oppervlakte, 625);
    assert.equal(maten(vierkant).omtrek, 100);
  }
});

test('Rand tegen vlak, verkeerde eenheden en getalinvoer', () => {
  const q = oppervlakte.generate(2, 'rechthoek-berekenen', 42);
  const v = oplossingen(q);
  assert.notEqual(v.oppervlakte, omlooplengte(q.visual.panelen[0].punten));
  assert(!controleerAntwoord(q, { ...v, oppervlakte: omlooplengte(q.visual.panelen[0].punten) }).goed);
  assert(!controleerAntwoord(q, { ...v, eenheid: 'cm' }).goed);
  for (const antwoord of ['NaN', `${v.oppervlakte} cm²`, 'Infinity', '0x10', `${v.oppervlakte},0000000000000000001`, true, ['24']]) {
    assert(!controleerAntwoord(q, { ...v, oppervlakte: antwoord }).goed);
  }
  assert(controleerAntwoord(q, { ...v, oppervlakte: ` ${v.oppervlakte},0 ` }).goed);
  assert.throws(() => oppervlakte.generate(6, 'vierkanten-tellen', 0), RangeError);
  assert.throws(() => oppervlakte.generate(1, 'vreemd', 0), RangeError);
  assert.throws(() => oppervlakte.generate(1, 'vierkanten-tellen', -1), RangeError);
});
