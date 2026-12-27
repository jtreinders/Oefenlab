/* Animaties onder de hulpknoppen van Fotosynthese. Bouwstenen: ../hulpbeeld.js. Getest in bronnen/tests/uitleghulp-ronde-6.test.mjs. */
(function () {
  const { INKT, VAK, ZACHT, ORANJE, ROZE, GRIJS, WATER, klem, meng, tekst, vak, bol, lijn, pijl, maak } = window.HulpBeeld;

  /* De boom op de weegschaal: twee balken. De boom wordt zwaarder, de aarde bijna niet lichter (proef van Van Helmont). */
  const BOOM = { boom: [2, 76], aarde: [90, 89.9] };
  maak('foto-boom', { naam: 'Een boom groeit in een pot en wordt zwaarder. De aarde in de pot weegt bijna evenveel als eerst', h: 220, model: BOOM,
    teksten: ['Een klein boompje staat in een grote pot met aarde.', 'Na vijf jaar is de boom ruim 70 kilo zwaarder. De aarde weegt nog bijna evenveel.', 'De boom is dus niet van aarde gemaakt, maar vooral van koolstofdioxide en water.'],
    teken: p => {
      const g = klem(p), top = meng(118, 52, g), r = meng(12, 40, g), balk = (x, v, k, naam) => vak(x, 170 - v * 1.3, 44, v * 1.3, k) + tekst(x + 22, 192, naam, { px: 16 }) + tekst(x + 22, 162 - v * 1.3, `${Math.round(v)} kg`, { px: 16 });
      return lijn(`M105 150V${top}`, '#8a5a34', meng(4, 13, g)) + bol(105, top, r, '#8cc79b') + vak(60, 140, 90, 50, '#c9a27a') + tekst(105, 171, 'aarde')
        + balk(210, meng(...BOOM.boom, g), ZACHT, 'boom') + balk(284, meng(...BOOM.aarde, g), '#c9a27a', 'aarde')
        + (p > 1 ? pijl(8, 40, meng(8, 62, p - 1), meng(40, 50, p - 1), '#294a8d') + tekst(26, 26, 'CO₂', { v: p - 1 }) + pijl(6, 186, meng(6, 56, p - 1), 180, '#294a8d') + tekst(29, 170, 'water', { v: p - 1, px: 15 }) : '');
    } });

  /* Twee sluitcellen als lange ballonnen met een dikke binnenwand. */
  maak('foto-sluitcel', { naam: 'Twee sluitcellen vullen zich met water, worden krom en maken zo een opening', h: 210,
    teksten: ['Twee sluitcellen met weinig water. Ze liggen tegen elkaar: dicht.', 'Er stroomt water in. De cellen zwellen op. De dikke binnenkant rekt niet mee.', 'De cellen worden krom. Tussen de cellen ontstaat een opening.', 'Stroomt het water er weer uit, dan gaat de opening dicht.'],
    teken: p => {
      const vol = p < 3 ? klem(p / 2) : 0, w = p <= 2 ? klem(p / 2) : 1 - klem(p - 2), k = 34 * w, b = 26 + 10 * w;
      const cel = s => { const i = x => 180 + s * x; return lijn(`M${i(0)} 30Q${i(2 * k)} 100 ${i(0)} 170Q${i(b)} 178 ${i(b + 6)} 160Q${i(2 * k + b + 8)} 100 ${i(b + 6)} 40Q${i(b)} 22 ${i(0)} 30Z`, INKT, 2, { vul: w > .5 ? '#8fd0a5' : ZACHT }) + lijn(`M${i(0)} 30Q${i(2 * k)} 100 ${i(0)} 170`, '#0f5a2b', 7); };
      const naar = p > .1 && p < 1.9, uit = p > 2.1 && p < 2.95;
      return cel(-1) + cel(1) + (naar ? pijl(30, 100, 78, 100, '#2f7fa8', 5) + pijl(330, 100, 282, 100, '#2f7fa8', 5) : '') + (uit ? pijl(78, 100, 30, 100, '#2f7fa8', 5) + pijl(282, 100, 330, 100, '#2f7fa8', 5) : '')
        + (naar || uit ? tekst(38, 78, 'water') + tekst(322, 78, 'water') : '') + tekst(180, 200, w > .15 ? 'open' : 'dicht');
    } });

  /* Fietsen bouwen: elke fiets heeft één frame en twee wielen nodig. */
  const FIETS = { frames: 3, wielen: [2, 4, 6, 10] };
  const fietsen = w => Math.min(FIETS.frames, Math.floor(w / 2));
  maak('foto-fietsen', { naam: 'Er komen steeds meer wielen, maar er zijn maar drie frames', h: 210, model: { ...FIETS, fietsen },
    teksten: FIETS.wielen.map(w => { const f = fietsen(w), over = w - 2 * f; return `3 frames en ${w} wielen: je bouwt ${f} ${f === 1 ? 'fiets' : 'fietsen'}.${over ? ` Er liggen ${over} wielen over.` : ''}`; }),
    teken: p => {
      const i = Math.round(p), w = FIETS.wielen[i], f = fietsen(w); let s = '';
      for (let j = 0; j < 3; j++) { const x = 66 + j * 114, af = j < f; if (af) s += bol(x - 26, 96, 19, '#fff', { dik: 4 }) + bol(x + 26, 96, 19, '#fff', { dik: 4 }); s += lijn(`M${x - 26} 96L${x - 10} 64H${x + 18}L${x} 96ZM${x - 10} 64L${x} 96M${x + 26} 96L${x + 16} 54H${x + 25}M${x - 16} 56H${x - 6}`, af ? VAK : '#7b8798', 4.5); }
      for (let j = 0; j < w - 2 * f; j++) s += bol(70 + j * 44, 168, 15, '#fff', { dik: 4, rand: '#7b8798' });
      return s + tekst(180, 28, `${w} wielen → ${f} ${f === 1 ? 'fiets' : 'fietsen'}`, { px: 20 }) + (w > 2 * f ? tekst(292, 174, 'over') : '');
    } });

  /* Munten erin en eruit: netto is wat overblijft. */
  function munten(naam, erin, eruit, teksten) {
    const plek = i => [34 + (i % 8) * 41, 78];
    maak(naam, { naam: 'Munten komen erbij en gaan eraf. Wat overblijft is netto', h: 190, model: { erin, eruit }, teksten,
      teken: p => {
        const bij = klem(p), af = klem(p - 1); let s = tekst(180, 28, `erin: ${p > .5 ? erin : 0} · eruit: ${p > 1.5 ? eruit : 0}`, { px: 19 }) + vak(8, 52, 344, 52, '#f3f6fa', { r: 12 });
        const n = Math.max(erin, eruit);
        for (let i = 0; i < n; i++) { const [x, y] = plek(i), weg = i < eruit, d = weg ? af : 0;
          if (i < erin) { const X = meng(-24, x, bij * 1.6 - (erin - i) * .07); s += bol(X, y + 74 * d, 17, weg && d > .5 ? '#fff' : ORANJE, { stippel: weg && d > .5 }) + tekst(X, y + 74 * d + 6, '1'); }
          else if (d > .02) s += bol(x, y + 74 * d, 17, '#fff', { stippel: true, v: d }) + tekst(x, y + 74 * d + 6, '1', { v: d }); }
        return s + (p > 1.6 ? tekst(290, 160, `${erin} − ${eruit} = ${String(erin - eruit).replace('-', '−')}`, { px: 20, v: klem((p - 1.6) * 3) }) : '');
      } });
  }
  munten('foto-munten', 8, 5, ['Je spaarpot is leeg.', 'Je krijgt 8 euro.', 'Je geeft 5 euro uit. Je houdt 3 euro over: dat is netto.']);
  munten('foto-schuld', 0, 2, ['Je verdient deze week niets.', 'Er komt dus 0 euro binnen.', 'Je telefoon kost toch 2 euro. Netto sta je 2 euro in de min.']);

  /* Snoep uit een zak: wat je niet neemt, blijft zichtbaar. */
  const KL = ['#3d74c9', '#d8504a', '#4caf50'], NAAM = ['blauw', 'rood', 'groen'], LET = ['B', 'R', 'G'];
  maak('foto-kleuren', { naam: 'Blauw, rood en groen licht vallen op een blad. Vooral het groene licht komt terug naar je oog', h: 215, model: { vast: 'BR', terug: 'G' },
    teksten: ['Zonlicht is een mengsel van kleuren. Hier zie je er drie.', 'Het licht valt op het blad. Bladgroen houdt vooral blauw en rood vast.', 'Van het groene licht komt een deel terug. Dat zie jij.'],
    teken: p => {
      let s = lijn('M60 170Q180 120 300 170Q180 214 60 170Z', INKT, 2.5, { vul: '#8cc79b' }) + lijn('M70 170H290', '#0f5a2b', 2.5);
      for (let i = 0; i < 9; i++) { const k = i % 3, x0 = 24 + i * 15, x1 = 100 + i * 20, d = klem(p), e = klem(p - 1);
        let x = meng(x0, x1, d), y = meng(30, 158, d), v = 1; if (k === 2) { x = meng(x, 306 + (i - 5) * 6, e); y = meng(y, 62 + (i % 2) * 18, e); }
        s += bol(x, y, 10, KL[k], { v }) + tekst(x, y + 5, LET[k], { px: 14, kleur: '#fff' }); }
      s += lijn('M318 40Q336 22 354 40Q336 58 318 40Z', INKT, 2.5, { vul: '#fff' }) + bol(336, 40, 7, INKT);
      return s + tekst(180, 206, 'blad') + (p < .4 ? NAAM.map((n, i) => tekst(226, 28 + i * 22, `${LET[i]} = ${n}`, { px: 16, anker: 'start' })).slice(0, 3).join('') : '');
    } });
})();
