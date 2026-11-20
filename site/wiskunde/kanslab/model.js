'use strict';

const Kansmodel = (() => {
  const som = values => values.reduce((total, value) => total + value, 0);
  const frequentie = (aantal, totaal) => totaal ? aantal / totaal : 0;

  function combinaties(n, k) {
    let result = 1;
    for (let j = 1; j <= k; j++) result = result * (n - j + 1) / j;
    return result;
  }

  function ogenverdeling(k) {
    let counts = [1];
    for (let die = 0; die < k; die++) {
      const next = Array(counts.length + 5).fill(0);
      counts.forEach((count, index) => {
        for (let eye = 0; eye < 6; eye++) next[index + eye] += count;
      });
      counts = next;
    }
    return counts;
  }

  function theorie(exp, s) {
    if (exp === 'dice') return ogenverdeling(s.k).map(count => count / 6 ** s.k);
    const p = s.p / 100;
    if (exp === 'coin') return [1 - p, p];
    return Array.from({length: s.rows + 1}, (_, k) =>
      combinaties(s.rows, k) * p ** k * (1 - p) ** (s.rows - k));
  }

  function labels(exp, s) {
    if (exp === 'coin') return ['Munt', 'Kop'];
    if (exp === 'dice') return ogenverdeling(s.k).map((_, i) => i + s.k);
    return Array.from({length: s.rows + 1}, (_, i) => i);
  }

  function trek(exp, s, random) {
    if (exp === 'coin') return {index: Number(random() < s.p / 100)};
    if (exp === 'dice') {
      const ogen = Array.from({length: s.k}, () => 1 + Math.floor(random() * 6));
      return {ogen, index: som(ogen) - s.k};
    }
    const rechts = Array.from({length: s.rows}, () => Number(random() < s.p / 100));
    return {rechts, index: som(rechts)};
  }

  // Eén knooppunt per keuze plus het opvangvak. Een rij met r keuzes heeft r+1 posities.
  function route(rechts) {
    let vak = 0;
    return [{rij: 0, vak}, ...rechts.map((stap, i) => ({rij: i + 1, vak: vak += stap}))];
  }

  function maakProef(exp, settings, random = Math.random) {
    const expected = theorie(exp, settings);
    return {
      exp, settings: {...settings}, random, expected, counts: expected.map(() => 0),
      trace: [], gedaan: 0, laatste: null, onderweg: null, verstreken: 0, status: 'loopt'
    };
  }

  function boek(proef, uitkomst) {
    proef.counts[uitkomst.index]++;
    proef.gedaan++;
    proef.laatste = uitkomst;
    if (proef.exp === 'coin') proef.trace.push(frequentie(proef.counts[1], proef.gedaan));
    if (proef.gedaan === proef.settings.n) proef.status = 'klaar';
  }

  const animatielimiet = 10;
  function duur(proef) {
    return proef.exp === 'galton' ? 240 + proef.settings.rows * 110 : 440;
  }

  function statusKnop(proef, actie) {
    if (actie === 'pauze' && proef.status === 'loopt') proef.status = 'pauze';
    if (actie === 'verder' && proef.status === 'pauze') proef.status = 'loopt';
  }

  function stap(proef, ms, {snelheid = 1, direct = false} = {}) {
    if (proef.status !== 'loopt') return;
    const {exp, settings, random} = proef;
    if (direct || proef.gedaan >= animatielimiet) {
      // Rond ook een eventueel onderweg zijnde uitkomst af vóór nieuwe trekkingen.
      const batch = Math.min(250, settings.n - proef.gedaan);
      for (let i = 0; i < batch; i++) {
        boek(proef, proef.onderweg || trek(exp, settings, random));
        proef.onderweg = null;
      }
      proef.verstreken = 0;
      return;
    }
    proef.onderweg ??= trek(exp, settings, random);
    proef.verstreken += ms * snelheid;
    if (proef.verstreken >= duur(proef)) {
      boek(proef, proef.onderweg);
      proef.onderweg = null;
      proef.verstreken = 0;
    }
  }

  function simulate(exp, settings, random = Math.random) {
    const proef = maakProef(exp, settings, random);
    while (proef.status === 'loopt') stap(proef, 0, {direct: true});
    return proef;
  }

  function toevalMetZaad(zaad) {
    let toestand = zaad >>> 0;
    return () => {
      toestand = (Math.imul(1664525, toestand) + 1013904223) >>> 0;
      return toestand / 2 ** 32;
    };
  }

  return {som, frequentie, combinaties, ogenverdeling, theorie, labels, trek, route,
    maakProef, boek, duur, animatielimiet, stap, statusKnop, simulate, toevalMetZaad};
})();

if (typeof module !== 'undefined') module.exports = Kansmodel;
