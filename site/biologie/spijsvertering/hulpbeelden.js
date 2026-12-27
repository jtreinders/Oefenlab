/* Animaties onder de hulpknoppen van Spijsvertering. Bouwstenen: ../hulpbeeld.js. Getest in bronnen/tests/uitleghulp-ronde-6.test.mjs. */
(function () {
  const { INKT, VAK, ZACHT, ORANJE, ROZE, GRIJS, WATER, klem, meng, tekst, vak, bol, lijn, pijl, maak } = window.HulpBeeld;

  /* Papier scheuren (blijft papier) en verbranden (wordt as). */
  maak('eten-papier', { naam: 'Een vel papier wordt in snippers gescheurd en daarna verbrand tot as', h: 195,
    teksten: ['Een vel papier.', 'Je scheurt het in snippers. Het is nog steeds papier. Zo werkt mechanische vertering.', 'Je verbrandt het. Er is as: een andere stof. Bij chemische vertering ontstaat ook een andere stof.'],
    teken: p => {
      const g = klem(p), v = klem(p - 1); let s = '';
      for (let r = 0; r < 3; r++) for (let k = 0; k < 4; k++) { const i = r * 4 + k, x = 116 + k * 32 + (k - 1.5) * 26 * g, y = 30 + r * 38 + (r - 1) * 14 * g, draai = ((i * 37) % 50 - 25) * g, as = klem(v * 2.2 - i * .1), m = 1 - .45 * as;
        s += `<g transform="translate(${(x + 16).toFixed(1)} ${(y + 19 + 10 * as).toFixed(1)}) rotate(${draai.toFixed(1)}) scale(${m.toFixed(2)})"><rect x="-16" y="-19" width="32" height="38" fill="${as > .5 ? '#5b5f66' : '#fff'}" stroke="${INKT}" stroke-width="${g < .05 ? .4 : 1.5}"/>${as > .5 ? '' : `<path d="M-11 -8H11M-11 0H11M-11 8H11" stroke="#9aa7b4" stroke-width="2"/>`}</g>`;
        if (as > .05 && as < .95) s += lijn(`M${(x + 8).toFixed(1)} ${(y + 30).toFixed(1)}Q${(x + 2).toFixed(1)} ${(y + 12).toFixed(1)} ${(x + 16).toFixed(1)} ${(y - 6).toFixed(1)}Q${(x + 32).toFixed(1)} ${(y + 14).toFixed(1)} ${(x + 24).toFixed(1)} ${(y + 30).toFixed(1)}Z`, '#b3610a', 1.5, { vul: ORANJE, v: .9 }); }
      return s + tekst(180, 186, v > .6 ? 'as' : 'papier', { px: 19 });
    } });

  /* Eén vetdruppel wordt acht druppels met samen evenveel vet: de straal halveert, de buitenkant verdubbelt. */
  const VET = [1, 8, 64].map(n => ({ n, straal: 1 / Math.cbrt(n), buitenkant: Math.cbrt(n) }));
  maak('eten-vetdruppel', { naam: 'Een grote vetdruppel valt uiteen in acht kleinere en dan in heel veel kleine druppels', h: 215, model: VET,
    teksten: ['Eén grote vetdruppel in een pan met water. Het afwasmiddel kan alleen bij de buitenkant.', 'Het afwasmiddel maakt er 8 kleine druppels van. Het is samen evenveel vet, met 2 keer zo veel buitenkant.', 'Nog kleiner: 64 druppels, met 4 keer zo veel buitenkant. Het blijft vet, maar nu kun je er overal bij.'],
    teken: p => {
      const R = 40; let s = vak(10, 10, 340, 172, '#dff0f7', { r: 12 });
      const acht = Array.from({ length: 8 }, (_, i) => [60 + (i % 4) * 80, 55 + Math.floor(i / 4) * 82]);
      if (p < 1) { const g = klem(p); if (g < .02) s += bol(180, 96, R, '#f2d64b'); else acht.forEach(([x, y]) => { s += bol(meng(180 + (x - 180) * .17, x, g), meng(96 + (y - 96) * .5, y, g), R / 2, '#f2d64b'); }); }
      else { const g = klem(p - 1); if (g < .02) acht.forEach(([x, y]) => { s += bol(x, y, R / 2, '#f2d64b'); }); else for (let i = 0; i < 64; i++) { const gr = i >> 3, j = i & 7, [x, y] = acht[gr]; s += bol(meng(x + ((j & 3) - 1.5) * 8, 22 + ((gr & 3) * 4 + (j & 3)) * 21, g), meng(y + ((j >> 2) - .5) * 18, 33 + ((gr >> 2) * 2 + (j >> 2)) * 42, g), R / 4, '#f2d64b'); } }
      return s + tekst(180, 205, `${VET[Math.round(p)].n} ${p < .5 ? 'druppel' : 'druppels'}`, { px: 19 });
    } });

  /* Darmvlokken: een golvende rand is uitgerold veel langer dan een vlakke. */
  const RAND = { breed: 300, vlokken: 10, hoog: 45 }; RAND.lengte = RAND.breed + 2 * RAND.vlokken * RAND.hoog; RAND.keer = RAND.lengte / RAND.breed;
  maak('eten-vlokken', { naam: 'Een vlakke rand en een rand met uitsteeksels worden uitgerold en met elkaar vergeleken', h: 210, model: RAND,
    teksten: ['Boven een vlak stukje darmwand. Onder een even breed stukje met darmvlokken.', 'Rol je de onderste rand uit, dan past hij niet meer in beeld.', 'De rand met vlokken is hier 4 keer zo lang. Er kan dus 4 keer zo veel tegelijk doorheen.'],
    teken: p => {
      const g = klem(p), h = RAND.hoog * (1 - g); let s = tekst(30, 26, 'vlak', { anker: 'start' }) + lijn('M30 42H330', ORANJE, 7) + tekst(30, 82, 'met vlokken', { anker: 'start' });
      const stap = (RAND.breed + 2 * RAND.vlokken * (RAND.hoog - h)) / RAND.vlokken; let d = 'M30 146', x = 30; for (let i = 0; i < RAND.vlokken; i++) { d += `H${(x + stap / 2).toFixed(1)}V${(146 - h).toFixed(1)}H${(x + stap).toFixed(1)}V146`; x += stap; }
      s += p <= 1 ? lijn(d, VAK, 6) : [0, 1, 2, 3].map(i => lijn(`M30 ${146 - i * 12 * klem(p - 1)}H${330}`, VAK, 7, { v: i === 0 ? 1 : klem((p - 1) * 2) })).join('');
      return s + (p > .5 && p < 1.4 ? pijl(320, 172, 352, 172, INKT, 4) : '') + tekst(180, 200, p < 1.5 ? '' : '1 keer tegen 4 keer', { px: 19 });
    } });

  /* De donut: het gat loopt er dwars doorheen, maar is geen donut. */
  maak('eten-donut', { naam: 'Een donut wordt uitgerekt tot een lange buis. Een balletje gaat door het gat heen', h: 200,
    teksten: ['Een donut van opzij, doorgesneden. In het midden zit het gat.', 'Rek de donut uit: je krijgt een lange buis. Zo loopt je darm door je lichaam.', 'Een balletje rolt door het gat. Het komt nergens ín het deeg. Zo gaat onverteerd eten door jou heen.'],
    teken: p => {
      const w = meng(60, 300, p), x = 180 - w / 2; let s = vak(x, 28, w, 48, '#e2b277', { r: 22, dik: 2.5 }) + vak(x, 116, w, 48, '#e2b277', { r: 22, dik: 2.5 });
      s += tekst(180, 58, p > .4 ? 'jouw lichaam' : 'deeg', { px: 16 }) + (p < 1 ? tekst(180, 102, 'gat', { px: 16 }) : ''); if (p > 1) s += bol(meng(16, 340, p - 1), 96, 13, ORANJE);
      return s;
    } });
})();
