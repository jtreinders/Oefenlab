/* Breukenbouwer — levels en rekenregels (zonder tekenen, zodat ze apart te testen zijn).
   Alle rekenwerk is exact: een blok met waarde t/n is t·N/n eenheden breed (N = eenheden per hele).
   Een groep is precies 1 als de breedtes samen N zijn. Geen kommagetallen in de berekening. */
(function () {
  'use strict';
  const ggd = (a, b) => b ? ggd(b, a % b) : a;
  const VULGAR = { '1/2': '½', '1/3': '⅓', '2/3': '⅔', '1/4': '¼', '3/4': '¾', '1/5': '⅕', '2/5': '⅖', '3/5': '⅗', '4/5': '⅘',
    '1/6': '⅙', '5/6': '⅚', '1/8': '⅛', '3/8': '⅜', '5/8': '⅝', '7/8': '⅞', '1/10': '⅒' };

  /* blokken: [teller, noemer, gewicht]. vormen: welke schrijfwijzen een blok kan krijgen
     (b = breuk, k = kommagetal, p = procent). N = eenheden per hele (het bord is 2 helen breed). */
  const LEVELS = [
    { naam: 'Halven, kwarten, achtsten', N: 8, doel: 8, tik: 0.9, vormen: ['b'],
      uitleg: 'Maak samen precies 1. Een blok van ½ is twee keer zo breed als een blok van ¼.',
      tip: 'Kijk naar de liniaal onder het bord: van 0 tot 1 is één hele.',
      blokken: [[1, 2, 3], [1, 4, 4], [3, 4, 2], [1, 8, 3], [3, 8, 2]] },
    { naam: 'Derden en zesden', N: 12, doel: 10, tik: 0.8, vormen: ['b'],
      uitleg: 'Nu komen er derden en zesden bij. Twee zesden zijn samen één derde.',
      tip: '½ + ⅓ + ⅙ = 1. Probeer het!',
      blokken: [[1, 2, 3], [1, 3, 4], [2, 3, 2], [1, 6, 4], [1, 4, 2], [3, 4, 1]] },
    { naam: 'Vereenvoudigen', N: 24, doel: 10, tik: 0.72, vormen: ['b'],
      uitleg: 'Sommige breuken zijn niet vereenvoudigd. 2/4 is even breed als ½: het is dezelfde waarde.',
      tip: 'Deel teller en noemer door hetzelfde getal. 4/8 = 2/4 = ½.',
      blokken: [[1, 2, 2], [2, 4, 2], [3, 6, 2], [4, 8, 1], [1, 3, 2], [2, 6, 2], [2, 3, 1], [4, 6, 1],
        [1, 4, 2], [2, 8, 2], [3, 4, 1], [6, 8, 1], [1, 6, 2], [1, 8, 2], [3, 8, 1]] },
    { naam: 'Breuk, komma, procent', N: 20, doel: 12, tik: 0.66, vormen: ['b', 'k', 'p'],
      uitleg: 'Breuken, kommagetallen en procenten door elkaar. 0,25 = ¼ = 25%: dat is even breed.',
      tip: 'Eén hele = 1 = 100%. Tel de procenten op tot 100.',
      blokken: [[1, 2, 3], [1, 4, 3], [3, 4, 2], [1, 5, 3], [2, 5, 2], [3, 5, 1], [1, 10, 2]] }
  ];

  function breedte(L, t, n) { return t * L.N / n; }
  function vereenvoudig(t, n) { const d = ggd(t, n); return [t / d, n / d]; }

  /* Kommagetal exact als tekst: alleen voor noemers die een eindig kommagetal geven (2, 4, 5, 8, 10, ...). */
  function komma(t, n) {
    for (let k = 0, m = 1; k <= 4; k++, m *= 10) {
      if ((t * m) % n === 0) {
        const z = (t * m) / n, heel = Math.floor(z / m), rest = z % m;
        return k === 0 ? String(heel) : heel + ',' + String(rest).padStart(k, '0');
      }
    }
    return null;
  }
  function procent(t, n) { return (t * 100) % n === 0 ? (t * 100 / n) + '%' : null; }

  /* Tekst voor schermlezer en uitleg. */
  function tekst(b) {
    if (b.vorm === 'k') return komma(b.t, b.n);
    if (b.vorm === 'p') return procent(b.t, b.n);
    return VULGAR[b.t + '/' + b.n] || (b.t + '/' + b.n);
  }

  function maak(L, item, rnd) {
    rnd = rnd || Math.random;
    const vorm = L.vormen[(rnd() * L.vormen.length) | 0];
    return { t: item[0], n: item[1], vorm, w: breedte(L, item[0], item[1]) };
  }

  /* Aaneengesloten stukken in een rij: blokken die precies tegen elkaar liggen. */
  function stukken(rij) {
    const s = rij.slice().sort((a, b) => a.x - b.x), uit = [];
    let nu = [];
    for (const b of s) {
      if (nu.length && nu[nu.length - 1].x + nu[nu.length - 1].w !== b.x) { uit.push(nu); nu = []; }
      nu.push(b);
    }
    if (nu.length) uit.push(nu);
    return uit;
  }
  /* Kortste aaneengesloten groep (geen gaten) die samen precies N eenheden = 1 hele is. */
  function zoekGroep(rij, N) {
    let best = null;
    for (const st of stukken(rij)) {
      for (let i = 0; i < st.length; i++) {
        let som = 0;
        for (let j = i; j < st.length; j++) {
          som += st[j].w;
          if (som === N) { if (!best || j - i + 1 < best.length) best = st.slice(i, j + 1); break; }
          if (som > N) break;
        }
      }
    }
    return best;
  }
  /* Welke breedtes zouden een stuk aanvullen tot precies 1 (aan de linker- of rechterkant)? */
  function nodig(rij, N) {
    const uit = new Set();
    for (const st of stukken(rij)) {
      let s = 0;
      for (let j = st.length - 1; j >= 0; j--) { s += st[j].w; if (s < N) uit.add(N - s); }
      s = 0;
      for (let j = 0; j < st.length; j++) { s += st[j].w; if (s < N) uit.add(N - s); }
    }
    return [...uit];
  }
  /* Exacte som als vereenvoudigde breuk [p, q] (alleen gehele getallen). */
  function som(blokken) {
    let p = 0, q = 1;
    for (const b of blokken) { p = p * b.n + b.t * q; q = q * b.n; const d = ggd(p, q); p /= d; q /= d; }
    return [p, q];
  }

  window.BB_DATA = { LEVELS, ggd, vereenvoudig, komma, procent, tekst, maak, breedte, stukken, zoekGroep, nodig, som, VULGAR };
})();
