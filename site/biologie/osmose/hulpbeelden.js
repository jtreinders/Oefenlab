/* Animaties onder de hulpknoppen van Osmose. Bouwstenen: ../hulpbeeld.js. Getest in bronnen/tests/uitleghulp-ronde-13.test.mjs. */
(function () {
  const { INKT, VAK, ZACHT, ORANJE, WATER, GRIJS, klem, glad, meng, tekst, vak, bol, lijn, pijl, mens, maak } = window.HulpBeeld;
  const PAARS = '#8e6bbf', BLAUW = '#2f7fa8', nl = v => String(v).replace('-', '−').replace('.', ',');
  const druppel = (x, y, r = 6, v = 1) => lijn(`M${x} ${y - r * 1.8}Q${x + r * 1.4} ${y} ${x} ${y + r}Q${x - r * 1.4} ${y} ${x} ${y - r * 1.8}Z`, INKT, 1.3, { vul: WATER, v });

  /* De winkel: mensen lopen in en uit. Netto is het verschil. */
  function winkel(naam, erin, eruit, teksten) {
    maak(naam, { naam: `Een winkel met een open deur. Er gaan ${erin} mensen naar binnen en ${eruit} naar buiten`, h: 210, model: { erin, eruit }, teksten,
      teken: p => {
        const k = i => glad(klem(p * 1.4 - i * .08)); let s = vak(196, 30, 156, 146, '#f3f6fa') + lijn('M196 62V172', '#f3f6fa', 7) + tekst(274, 22, 'winkel');
        for (let i = 0; i < erin; i++) s += mens(meng(16 + i * 30, 214 + i * 29, k(i)), 108, .5, ZACHT);
        for (let i = 0; i < eruit; i++) s += mens(meng(214 + i * 29, 16 + i * 30, k(i)), 170, .5, ORANJE);
        return s + (p > 1.3 ? tekst(180, 202, `${erin} − ${eruit} = ${erin - eruit}`, { px: 20 }) : tekst(100, 202, 'buiten') + tekst(274, 202, 'binnen'));
      } });
  }
  winkel('osmose-winkel', 5, 3, ['Een winkel met een open deur.', 'In één minuut gaan er 5 mensen naar binnen en 3 naar buiten.', 'Er komen er 2 bij: 5 − 3 = 2. Dat verschil heet netto.']);
  winkel('osmose-evenveel', 4, 4, ['Dezelfde winkel, op een ander moment.', 'Er gaan 4 mensen naar binnen en 4 naar buiten.', 'Netto verandert er niets: 4 − 4 = 0. Toch staat niemand stil.']);

  /* Doorsnede van een fietsband. */
  maak('osmose-fietsband', { naam: 'Een binnenband wordt opgepompt en drukt tegen de buitenband', h: 210, model: { buiten: 72, binnen: r => meng(36, 64, r) },
    teksten: ['Je kijkt in een doorgesneden fietsband. De binnenband is nog slap.', 'Je pompt. De binnenband wordt groter, tot hij tegen de buitenband drukt.', 'De buitenband rekt bijna niet mee. Hij duwt terug en de band wordt hard.'],
    teken: p => {
      const r = meng(36, 64, klem(p)), d = klem(p - 1); let s = bol(110, 105, 72, '#fff', { dik: 13, rand: '#5b6675' }) + bol(110, 105 + (64 - r), r, '#bfe3f2', { dik: 4, rand: VAK });
      if (d > .1) for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, u = Math.cos(a), w = Math.sin(a); s += pijl(110 + 26 * u, 105 + 26 * w, 110 + meng(30, 56, d) * u, 105 + meng(30, 56, d) * w, BLAUW, 3.5); }
      const kop = (y, a, b, k) => tekst(204, y, a, { anker: 'start', kleur: k }) + tekst(204, y + 21, b, { anker: 'start' });
      return s + kop(58, 'buitenband', '= celwand', '#5b6675') + kop(124, 'binnenband', '= celinhoud', VAK);
    } });

  /* Bloedcellen in gewoon water en in water met zout. */
  maak('osmose-infuus', { naam: 'Rode bloedcellen in gewoon water zwellen en barsten. In water met 9 gram zout per liter blijven ze heel', h: 210,
    teksten: ['Twee keer drie rode bloedcellen.', 'Links komt er gewoon water bij. Het water gaat de cellen in: ze zwellen op.', 'Links barsten de cellen. Rechts zit er 9 gram zout in een liter water. Daar blijven ze heel.'],
    teken: p => {
      const g = klem(p), b = klem((p - 1.3) * 2); let s = vak(8, 34, 164, 146, '#e4f2f9', { r: 12 }) + vak(188, 34, 164, 146, '#e4f2f9', { r: 12 }) + tekst(90, 24, 'gewoon water') + tekst(270, 24, 'water met zout');
      [[52, 78], [124, 88], [84, 142]].forEach(([x, y], i) => {
        const r = meng(17, 27, g); s += bol(x, y, r, b > .5 ? '#f6d5d3' : '#d8504a', { stippel: b > .5 }) + bol(x + 180, y, 17, '#d8504a');
        if (g > .1 && b < .1) s += pijl(x - r - 16, y, x - r - 2, y, BLAUW, 3);
        if (b > .5) for (let j = 0; j < 6; j++) s += bol(x + (r + 7 * b) * Math.cos(j + i), y + (r + 7 * b) * Math.sin(j + i), 3, '#d8504a', { dik: 0 });
      });
      return s + (b > .5 ? tekst(90, 202, 'gebarsten') + tekst(270, 202, 'heel') : '');
    } });

  /* Pasta afgieten: water gaat door de gaatjes, pasta niet. */
  maak('osmose-vergiet', { naam: 'Water loopt door de gaatjes van een vergiet, de pasta blijft liggen', h: 205,
    teksten: ['Je giet pasta met water in een vergiet.', 'Het water gaat door de gaatjes. De pasta is te groot.', 'Het vergiet laat het ene door en houdt het andere tegen. Het celmembraan doet dat ook.'],
    teken: p => {
      const w = 1 - klem((p - .2) / .8), hoogte = 62 * w; let s = w > .02 ? lijn(`M${180 - 82 - 20 * w} ${130 - hoogte}H${180 + 82 + 20 * w}Q262 130 226 134H134Q98 130 ${180 - 82 - 20 * w} ${130 - hoogte}Z`, WATER, 1, { vul: WATER }) : '';
      for (let i = 0; i < 7; i++) s += lijn(`M${112 + i * 16} ${112 - (i % 3) * 13 * w}q12 -14 22 0t22 0`, '#e0a33a', 6);
      s += lijn('M72 60Q84 136 134 138H226Q276 136 288 60', '#5b6675', 6) + lijn('M50 60H86M274 60H310', '#5b6675', 8);
      for (let i = 0; i < 6; i++) s += bol(130 + i * 20, 138, 3.4, '#fff', { dik: 1 });
      if (p > .15 && p < 1.4) for (let i = 0; i < 6; i++) s += druppel(130 + i * 20, 152 + ((p * 90 + i * 17) % 40), 6);
      return s + tekst(180, 32, 'pasta blijft liggen', { v: klem(p) }) + tekst(300, 180, 'water', { v: klem(p) });
    } });

  /* Een plantje tilt een stoeptegel op. */
  maak('osmose-tegel', { naam: 'Een plantje groeit onder een stoeptegel en duwt hem omhoog', h: 205,
    teksten: ['Onder een stoeptegel groeit een plantje.', 'Elke cel neemt water op en drukt tegen zijn wand.', 'Al die cellen samen duwen de tegel een stukje omhoog.'],
    teken: p => {
      const d = klem(p - 1), op = 24 * d, tel = klem(p); let s = vak(0, 128, 360, 77, '#c9a27a', { dik: 0, r: 0 });
      s += lijn(`M180 176V${128 - op}`, VAK, 13) + lijn(`M180 176q-26 6 -40 20M180 176q26 6 40 20`, '#8a5a34', 4);
      if (d > .3) s += lijn(`M184 ${146 - op}Q206 ${128 - op} 238 ${140 - op}Q210 ${156 - op} 184 ${146 - op}Z`, INKT, 1.8, { vul: '#8cc79b', v: d });
      s += `<g transform="translate(180 ${(128 - op).toFixed(1)}) rotate(${(-5 * d).toFixed(1)})">${vak(-70, -22, 140, 22, '#aab4bf')}</g>` + vak(-10, 106, 116, 22, '#aab4bf') + vak(254, 106, 120, 22, '#aab4bf');
      s += bol(62, 52, 40, '#fff', { dik: 2 }); for (let i = 0; i < 4; i++) { const x = 45 + (i % 2) * 34, y = 36 + (i >> 1) * 32; s += vak(x - 15, y - 14, 30, 28, '#fff', { dik: 3, rand: VAK }) + vak(x - meng(8, 13, tel), y - meng(7, 12, tel), 2 * meng(8, 13, tel), 2 * meng(7, 12, tel), WATER, { dik: 0, r: 5 }); }
      return s + lijn('M100 64L172 136', INKT, 1.6, { stippel: true }) + tekst(112, 30, 'cellen vullen zich met water', { anker: 'start', px: 16 });
    } });

  /* Tellen: suiker blijft heel, keukenzout valt in twee delen uiteen. */
  const ZOUT = [[[214, 72], [262, 88]], [[324, 76], [322, 126]], [[218, 142], [274, 144]]];
  maak('osmose-deeltjes', { naam: 'Drie suikerdeeltjes blijven drie deeltjes. Drie keer keukenzout wordt zes deeltjes', h: 205, model: { suiker: 3, zout: 3 },
    teksten: ['Links gaat 3 keer suiker in het water, rechts 3 keer keukenzout.', 'Suiker lost op en blijft heel. Keukenzout valt uiteen in Na⁺ en Cl⁻.', 'Tel de deeltjes: links 3, rechts 6. Rechts zijn het er twee keer zo veel.'],
    teken: p => {
      const k = klem(p); let s = vak(12, 44, 156, 124, '#e4f2f9', { r: 12 }) + vak(192, 44, 156, 124, '#e4f2f9', { r: 12 }) + tekst(90, 32, 'suiker') + tekst(270, 32, 'keukenzout');
      [[50, 84], [118, 104], [72, 142]].forEach(([x, y], i) => {
        const Y = meng(66 + i * 2, y, k), X = meng(48 + i * 42, x, k); s += vak(X - 13, Y - 11, 26, 22, PAARS);
        const [na, cl] = ZOUT[i], q = (van, naar) => [meng(van, naar[0], k), meng(68, naar[1], k)], [a, b] = q(205 + i * 51, na), [c, d] = q(232 + i * 51, cl);
        s += bol(a, b, 15, ORANJE) + tekst(a, b + 5, 'Na⁺', { px: 14 }) + bol(c, d, 15, '#9ad08f') + tekst(c, d + 5, 'Cl⁻', { px: 14 });
      });
      return s + (p > 1.4 ? tekst(90, 194, '3 deeltjes') + tekst(270, 194, '6 deeltjes') : '');
    } });

  /* Limonade die indampt: evenveel suiker, minder water. */
  const LIMO = { scheppen: 4, liters: [2, 1] };
  maak('osmose-limonade', { naam: 'In een kan zitten 4 scheppen suiker in 2 liter water. Er verdampt 1 liter', h: 210, model: LIMO,
    teksten: ['In deze kan zit 2 liter water met 4 scheppen suiker. Dat is 2 scheppen per liter.', 'Er verdampt 1 liter water. De suiker blijft achter.', 'Nu zitten er 4 scheppen in 1 liter. Reken na: 2 × 2 = 4 en 4 × 1 = 4.'],
    teken: p => {
      const k = klem(p), top = meng(50, 114, k); let s = vak(42, top, 126, 178 - top, '#f7dfe9', { dik: 0, r: 0 }) + lijn('M42 34V178H168V34', '#5b6675', 6) + lijn('M42 114H62M42 50H62', INKT, 2) + tekst(20, 120, '1 L', { px: 15 }) + tekst(20, 56, '2 L', { px: 15 });
      [[78, 76], [132, 92], [84, 144], [134, 152]].forEach(([x, y]) => { s += vak(x - 11, meng(y, 114 + (y - 50) / 2, k) - 11, 22, 22, PAARS); });
      if (k > .1 && k < .95) s += [70, 105, 140].map(x => pijl(x, top - 6, x, top - 32, BLAUW, 3)).join('');
      return s + (k > .05 && k < .95 ? tekst(268, 96, 'water verdampt') : tekst(268, 80, k < .5 ? '4 scheppen in 2 L' : '4 scheppen in 1 L') + tekst(268, 112, k < .5 ? '= 2 per liter' : '= 4 per liter', { px: 20 }));
    } });

  /* Een ladder van 0 naar beneden voor de waterpotentiaal. */
  const y = v => 34 + -v * 150, schaal = () => { let s = lijn('M70 34V184', INKT, 3); for (const v of [0, -.2, -.4, -.6, -.8, -1]) s += lijn(`M62 ${y(v)}H78`, INKT, 2) + tekst(54, y(v) + 5, nl(v), { anker: 'end', px: 15 }); return s; };
  const PSI = { hoog: -.3, laag: -.8, stof: -.9, druk: .6 };
  maak('osmose-ladder', { naam: 'Een schaal met 0 bovenaan. Water gaat van −0,3 naar beneden naar −0,8', h: 200, model: PSI,
    teksten: ['Boven aan de ladder staat 0. Dat is zuiver water.', '−0,3 staat hoger op de ladder dan −0,8. Bij een thermometer is dat ook zo.', 'Water gaat van hoog naar laag: van −0,3 naar −0,8.'],
    teken: p => { const a = klem(p), d = klem(p - 1), trede = (x, v, k) => lijn(`M${x} ${y(v)}H${x + 100}`, k, 7, { v: a }) + tekst(x + 50, y(v) - 12, nl(v), { v: a, px: 19 });
      return schaal() + trede(104, PSI.hoog, VAK) + trede(240, PSI.laag, ORANJE) + (d > .02 ? druppel(meng(190, 330, d), y(meng(PSI.hoog, PSI.laag, d * d)) - 12, 9) : '') + (d > .9 ? pijl(214, y(-.36), 262, y(-.66), BLAUW, 4) : ''); } });
  maak('osmose-ladder-druk', { naam: 'Druk tilt de waterpotentiaal binnen op van −0,9 naar −0,3, even hoog als buiten', h: 200, model: PSI,
    teksten: ['Buiten is ψ −0,3. Binnen geeft de opgeloste stof ψs = −0,9: veel lager.', 'De celwand duwt terug: ψp = +0,6. Dat tilt ψ binnen omhoog.', '−0,9 + 0,6 = −0,3. Binnen en buiten staan even hoog. Netto stroomt er niets meer.'],
    teken: p => { const v = PSI.stof + PSI.druk * klem(p);
      return schaal() + lijn(`M250 ${y(PSI.hoog)}H340`, ORANJE, 7) + tekst(295, y(PSI.hoog) - 12, 'buiten') + lijn(`M112 ${y(PSI.stof)}H202`, GRIJS, 7, { stippel: true }) + lijn(`M112 ${y(v)}H202`, VAK, 7) + tekst(157, y(v) - 12, 'binnen') + (p > .12 ? pijl(216, y(PSI.stof), 216, y(v) + 4, BLAUW, 4) + tekst(224, y(-.62), 'ψp = +0,6', { anker: 'start', px: 16 }) : ''); } });
})();
