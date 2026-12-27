/* Animaties onder de hulpknoppen van Bevolking. Bouwstenen: ../../biologie/hulpbeeld.js. Getest in bronnen/tests/uitleghulp-ronde-13.test.mjs. */
const { INKT, ORANJE, GRIJS, klem, glad, meng, tekst, vak, bol, lijn, mens, maak } = window.HulpBeeld;
const MAN = '#39768c', VROUW = '#c98fa9', AARDE = '#7a5a12', pct = v => `${Math.round(v)}%`;

/* Honderd inwoners: de leeftijdsgroep is 3 mannen en 4 vrouwen. */
const DORP = { totaal: 100, mannen: 3, vrouwen: 4 };
maak('bevolking-honderd', { naam: 'Honderd bolletjes zijn honderd inwoners. Drie mannen en vier vrouwen krijgen een kleur', h: 225, model: DORP,
  teksten: ['Een dorp met 100 mensen. Elk bolletje is één inwoner.', '3 van de 100 zijn mannen van 40–44 jaar. Dat is 3%.', '4 van de 100 zijn vrouwen van 40–44 jaar. De hele groep is 3 + 4 = 7% van het dorp.'],
  teken: p => {
    const m = Math.round(klem(p) * DORP.mannen), v = Math.round(klem(p - 1) * DORP.vrouwen); let s = '';
    for (let i = 0; i < 100; i++) s += bol(24 + (i % 10) * 20, 24 + Math.floor(i / 10) * 20, 8, i < m ? MAN : i >= DORP.mannen && i < DORP.mannen + v ? VROUW : '#fff', { dik: 1.4 });
    return s + (m ? tekst(236, 40, `mannen ${m}%`, { anker: 'start', kleur: MAN }) : '') + (v ? tekst(236, 68, `vrouwen ${v}%`, { anker: 'start', kleur: '#94476d' }) : '') + (p > 1.95 ? lijn('M236 82H344', INKT, 2) + tekst(236, 106, 'samen 7%', { anker: 'start', px: 20 }) : '');
  } });

/* Twee dorpen: hetzelfde kindertal, maar niet hetzelfde aantal geboorten. */
const TWEE = { inwoners: 12, jong: [6, 2], kindertal: 2, babys: [3, 1] };
maak('bevolking-dorpen', { naam: 'Twee dorpen met evenveel inwoners. In dorp A wonen meer jonge vrouwen en worden meer baby’s geboren', h: 215, model: TWEE,
  teksten: ['Twee dorpen met evenveel inwoners. De oranje poppetjes zijn jonge vrouwen.', 'Een vrouw krijgt in beide dorpen gemiddeld 2 kinderen in haar hele leven. Het kindertal is gelijk.', 'In dorp A wonen meer jonge vrouwen. Daar worden dit jaar dus meer baby’s geboren.'],
  teken: p => {
    let s = ''; [6, 186].forEach((x0, d) => {
      s += vak(x0, 30, 168, 122, '#f3f6fa', { r: 10 }) + tekst(x0 + 84, 22, `dorp ${'AB'[d]}`);
      for (let i = 0; i < TWEE.inwoners; i++) s += mens(x0 + 20 + (i % 6) * 26, 86 + Math.floor(i / 6) * 56, .5, i % 6 < TWEE.jong[d] / 2 ? ORANJE : GRIJS);
      if (p > .4 && p < 1.5) s += tekst(x0 + 84, 176, 'kindertal 2'); const b = Math.round(klem(p - 1) * TWEE.babys[d]); if (p >= 1.5) s += tekst(x0 + 84, 208, `${TWEE.babys[d]} ${TWEE.babys[d] > 1 ? 'geboorten' : 'geboorte'}`);
      if (p >= 1.5) for (let i = 0; i < b; i++) s += bol(x0 + 52 + i * 32, 172, 11, '#f3d3b8') + lijn(`M${x0 + 47 + i * 32} 175q5 5 10 0`, INKT, 1.6);
    }); return s;
  } });

/* Een klas: het aantal stijgt, het aandeel daalt. */
const KLAS = { totaal: [20, 30], bril: [5, 6] };
maak('bevolking-klas', { naam: 'Een klas groeit van 20 naar 30 leerlingen. Er komt één leerling met een bril bij', h: 215, model: KLAS,
  teksten: ['Een klas van 20 leerlingen. 5 dragen een bril: 5 van de 20 is 25%.', 'Er komen 10 leerlingen bij. Eén van hen draagt een bril.', 'Nu dragen 6 van de 30 een bril: 20%. Het aantal steeg, het aandeel daalde.'],
  teken: p => {
    const n = Math.round(meng(...KLAS.totaal, klem(p))), bril = n >= 30 ? 6 : 5; let s = '', b = 0;
    for (let i = 0; i < n; i++) { const met = i < 20 ? i % 4 === 0 : i === 29, x = 24 + (i % 10) * 34.5, y = 34 + Math.floor(i / 10) * 40; b += met; s += bol(x, y, 14, met ? ORANJE : '#f3f6fa') + (met ? bol(x - 5, y - 1, 4.4, '#fff') + bol(x + 5, y - 1, 4.4, '#fff') : ''); }
    return s + tekst(100, 166, `aantal: ${b}`, { px: 20 }) + (p < .1 ? tekst(262, 166, 'aandeel: 25%', { px: 20 }) : p > 1.4 ? tekst(262, 166, `aandeel: ${pct(bril / n * 100)}`, { px: 20 }) : '') + tekst(180, 200, `met bril, van de ${n} leerlingen`, { px: 16 });
  } });

/* Eén groep volgen: ouder worden, vertrekken, en een nieuweling die niet meetelt. */
const VOLG = { begin: 8, later: 7 };
maak('bevolking-klasfoto', { naam: 'Een groep van acht leerlingen wordt een jaar ouder. Eén verhuist. Een nieuwe leerling telt niet mee in de groep', h: 205, model: VOLG,
  teksten: ['Een klasfoto uit 2025: acht leerlingen van 12 jaar. Deze groep volg je.', 'Een jaar later zijn ze allemaal 13. Eén is verhuisd. De groep telt er nog zeven.', 'Er komt een nieuwe leerling in de klas. Die hoort niet bij de groep van 2025.'],
  teken: p => {
    const k = klem(p), g = glad(k), L = .72 + .12 * g; let s = '';
    for (let i = 0; i < 8; i++) { const weg = i === 7; s += weg ? (k < .98 ? mens(meng(28 + i * 40, 420, g), 128, L, ORANJE) : '') : mens(28 + i * 40, 128, L, ORANJE); }
    if (p > 1.02) s += mens(meng(400, 308, klem((p - 1) * 1.4)), 128, L, '#7d93b8') + tekst(308, 44, 'nieuw', { px: 16, v: klem((p - 1) * 1.4) });
    s += lijn(`M12 138H${k > .6 ? 284 : 324}`, ORANJE, 5);
    return s + tekst(150, 170, k > .5 ? 'groep van 2025: 7 leerlingen' : 'groep van 2025: 8 leerlingen') + tekst(150, 194, k > .5 ? '2026 · 13 jaar' : '2025 · 12 jaar', { px: 16 });
  } });

/* Sparen: twee aannames, twee uitkomsten. */
const SPAAR = { begin: 50, weken: 10, per: [5, 8] };
maak('bevolking-sparen', { naam: 'Een grafiek met twee lijnen: 5 euro of 8 euro sparen per week', h: 215, duur: 11000, model: SPAAR,
  teksten: ['Je hebt nu 50 euro. Hoeveel heb je over 10 weken?', 'Stel: je spaart elke week 5 euro. Dan heb je er 100.', 'Stel: je spaart elke week 8 euro. Dan heb je er 130.', 'Allebei goed gerekend. Welke uitkomt, hangt af van wat jij gaat doen. Dat weet je nu nog niet.'],
  teken: p => {
    const X = w => 54 + w * 20, Y = e => 180 - (e - 40) * 1.5; let s = lijn(`M54 24V180H266`, INKT, 2.5) + tekst(160, 204, 'weken', { px: 16 }) + [50, 100].map(e => lijn(`M50 ${Y(e)}H58`, INKT, 2) + tekst(44, Y(e) + 5, e, { anker: 'end', px: 15 })).join('') + tekst(20, 18, 'euro', { px: 15 });
    SPAAR.per.forEach((q, i) => { const w = SPAAR.weken * klem(p - i); if (w > .01) s += lijn(`M${X(0)} ${Y(50)}L${X(w).toFixed(1)} ${Y(50 + q * w).toFixed(1)}`, i ? MAN : AARDE, 5, { stippel: !!i }); if (w > 9.99) s += tekst(272, Y(50 + q * 10) + 6, `${50 + q * 10} euro`, { anker: 'start', px: 18 }); });
    return s + bol(X(0), Y(50), 6, ORANJE) + (p > 2.5 ? tekst(304, Y(115) + 6, '?', { px: 26 }) : '');
  } });
