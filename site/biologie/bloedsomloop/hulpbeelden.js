/* Animaties onder de hulpknoppen van Hart en bloedsomloop. Bouwstenen: ../hulpbeeld.js. Getest in bronnen/tests/uitleghulp-ronde-6.test.mjs. */
(function () {
  const { INKT, VAK, ZACHT, ORANJE, GRIJS, klem, meng, tekst, vak, bol, lijn, pijl, mens, maak } = window.HulpBeeld;
  const RIJK = '#ac2438', ARM = '#2464ab';

  /* Een spoorbaan in de vorm van een 8 met het hart in het midden. s loopt van 0 tot 4: kleine lus 0–2, grote lus 2–4. */
  const CX = 225;
  const baan = s => { s = ((s % 4) + 4) % 4; const boven = s < 2, a = (boven ? s : s - 2) * Math.PI, r = boven ? 38 : 46, cy = boven ? 112 - r : 112 + r; return boven ? [CX - 1.7 * r * Math.sin(a), cy + r * Math.cos(a)] : [CX + 1.7 * r * Math.sin(a), cy - r * Math.cos(a)]; };
  const rijk = s => { s = ((s % 4) + 4) % 4; return s > 1 && s < 3; };
  maak('bloed-acht', { naam: 'Een treintje rijdt over een baan in de vorm van een 8. In het midden ligt het station: het hart', h: 244, duur: 13000, model: { baan, rijk, CX },
    teksten: ['Het treintje vertrekt van het station: het hart. Het heeft weinig zuurstof bij zich.', 'Bovenaan, bij de longen, laadt het zuurstof in.', 'Het komt terug bij het hart. Dat is de kleine lus.', 'Onderaan, bij de organen, laadt het de zuurstof uit.', 'Het is weer bij het hart. Eén rondje is dus twee lussen, en twee keer langs het station.'],
    teken: p => {
      const stuk = (a, b, k) => { let d = ''; for (let i = 0; i <= 20; i++) { const [x, y] = baan(meng(a, b, i / 20) + (i === 20 ? -1e-6 : 0)); d += `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`; } return lijn(d, k, 5); };
      let s = stuk(0, 1, ARM) + stuk(1, 2, RIJK) + stuk(2, 3, RIJK) + stuk(3, 4, ARM);
      s += tekst(CX, 20, 'longen') + tekst(CX, 236, 'organen') + lijn(`M${CX} 112H300`, INKT, 2, { stippel: true }) + bol(CX, 112, 15, ORANJE) + vak(300, 99, 52, 26, ORANJE) + tekst(326, 118, 'hart');
      for (let i = 0; i < 3; i++) { const q = p - i * .09, [x, y] = baan(Math.max(0, q)); if (q >= 0 || i === 0) s += bol(x, y, i ? 7 : 9, rijk(q) ? RIJK : ARM, { rand: '#fff', dik: 2 }); }
      return s + bol(28, 88, 7, RIJK) + tekst(42, 94, 'zuurstofrijk', { px: 14, anker: 'start' }) + bol(28, 136, 7, ARM) + tekst(42, 142, 'zuurstofarm', { px: 14, anker: 'start' });
    } });

  /* Eén beek splitst in tien smalle beekjes die samen twee keer zo breed zijn: het water stroomt half zo snel. */
  const BEEK = { aantal: 10, deel: 1 / 5 }; BEEK.breedte = BEEK.aantal * BEEK.deel; BEEK.snelheid = 1 / BEEK.breedte;
  maak('bloed-beek', { naam: 'Blaadjes drijven door één brede beek en daarna langzamer door tien smalle beekjes', h: 205, duur: 11000, model: BEEK,
    teksten: ['Eén beek van 10 meter breed. De blaadjes drijven snel.', 'De beek splitst in tien beekjes van elk 2 meter. Samen zijn ze 20 meter breed.', 'Hetzelfde water heeft nu twee keer zo veel ruimte. De blaadjes drijven half zo snel.'],
    teken: (p, t) => {
      let s = vak(0, 70, 130, 60, '#a9d3e8', { dik: 0, r: 0 }); for (let i = 0; i < 10; i++) s += lijn(`M126 ${73 + i * 6}L160 ${27 + i * 16.2}H360`, '#a9d3e8', 12);
      s += lijn('M0 68H128M0 132H128', '#6b7a4a', 3);
      /* de weg: 130 breed snel stuk met snelheid 1, daarna 230 met snelheid 1/2; blaadjes met vaste tussentijd */
      const tijd = t * 1500, per = 130 + 230 / BEEK.snelheid; for (let i = 0; i < 26; i++) { const q = (tijd + i * per / 26) % per, rij = (i * 7) % 10, x = q < 130 ? q : 130 + (q - 130) * BEEK.snelheid, y0 = 73 + rij * 6, y1 = 27 + rij * 16.2, y = x < 126 ? y0 : x < 160 ? meng(y0, y1, (x - 126) / 34) : y1; s += `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="6" ry="3.5" fill="${ORANJE}" stroke="${INKT}" stroke-width="1.2"/>`; }
      return s + tekst(60, 56, 'snel') + (p > .5 ? tekst(76, 170, '10 × 2 m = 20 m', { px: 16 }) : tekst(60, 156, '10 m', { px: 16 })) + (p > 1.5 ? tekst(76, 192, 'half zo snel', { px: 16 }) : '');
    } });

  /* De spierpomp in de kuit: een ader met twee kleppen naast een spier. */
  maak('bloed-kuit', { naam: 'Een kuitspier knijpt een ader dicht. Het bloed kan alleen omhoog, want de onderste klep sluit', h: 215,
    teksten: ['Een ader in je kuit, met twee kleppen. Ernaast ligt een spier.', 'Je zet een stap: de spier wordt dik en knijpt de ader plat. De onderste klep gaat dicht. Het bloed kan alleen omhoog.', 'De spier ontspant. De bovenste klep gaat dicht. Van onderen komt nieuw bloed.'],
    teken: p => {
      const k = p <= 1 ? klem(p) : 1 - klem(p - 1), vol = p <= 1 ? 1 - klem(p) : klem(p - 1), d = 20 * k;
      const klep = (y, open) => lijn(`M140 ${y}L${meng(172, 146, open)} ${meng(y - 4, y - 28, open)}M200 ${y}L${meng(168, 194, open)} ${meng(y - 4, y - 28, open)}`, INKT, 5);
      let s = `<ellipse cx="${242 - d * .8}" cy="108" rx="${28 + d * .9}" ry="${62 - d * .5}" fill="#d98a7e" stroke="#7c2430" stroke-width="2.5"/>`;
      s += lijn(`M140 8V206H200V165Q${200 - 2 * d} 108 200 52V8`, '#7c2430', 4, { vul: '#cfe0f5' });
      for (let i = 0; i < 6; i++) { const y0 = 92 + Math.floor(i / 2) * 22, x0 = 158 + (i % 2) * 22; s += p <= 1 ? bol(meng(x0, 160 + (i % 2) * 20, k), meng(y0, y0 - 74, k), 7, ARM) : bol(x0, meng(y0 + 78, y0, vol), 7, ARM); }
      const boven = p <= 1 ? klem(p * 3) : 1 - klem((p - 1) * 3), onder = klem((p - 1) * 3);
      s += klep(66, boven) + klep(166, onder);
      return s + tekst(262, 196, 'spier', { px: 17 }) + tekst(70, 112, 'ader') + (k > .5 && p <= 1 ? pijl(100, 80, 100, 30, VAK, 5) : '') + tekst(70, 60, boven > .5 ? 'open' : 'dicht', { px: 15 }) + tekst(70, 164, onder > .5 ? 'open' : 'dicht', { px: 15 });
    } });

  /* Iemand draait zich om: links en rechts wisselen van kant voor wie kijkt. */
  maak('bloed-omdraaien', { naam: 'Iemand met een hand omhoog draait zich om. De hand komt aan de andere kant van het beeld', h: 205,
    teksten: ['Je ziet iemand op de rug. Zijn linkerhand gaat omhoog. Die zie je links.', 'Hij draait zich om.', 'Hij kijkt je nu aan. Het is nog steeds zijn linkerhand, maar jij ziet hem rechts.'],
    teken: p => {
      const c = Math.cos(klem(p / 2) * Math.PI), voor = c < 0, x = 180 - 52 * c;
      let s = `<ellipse cx="180" cy="176" rx="64" ry="9" fill="${GRIJS}"/>` + lijn(`M172 172V128M188 172V128`, INKT, 9) + lijn(`M${(180 - 20 * c).toFixed(1)} 90L${x.toFixed(1)} 44`, INKT, 9) + bol(x, 40, 10, ORANJE) + lijn(`M${(180 + 20 * c).toFixed(1)} 90L${(180 + 34 * c).toFixed(1)} 124`, INKT, 9)
        + lijn('M158 130V92Q158 78 180 78T202 92V130Z', INKT, 2.5, { vul: ZACHT }) + bol(180, 58, 19, voor ? '#f3d3b8' : '#7a5230', { dik: 2.5 });
      if (voor && c < -.4) s += bol(173, 56, 2.5, INKT) + bol(187, 56, 2.5, INKT) + lijn('M173 66Q180 71 187 66', INKT, 2);
      return s + tekst(x + (c > 0 ? -34 : 34), 26, 'L', { px: 22 }) + tekst(56, 200, 'links in beeld', { px: 15 }) + tekst(304, 200, 'rechts in beeld', { px: 15 });
    } });

  /* Een tankwagen vol benzine rijdt niet op zijn eigen lading. */
  maak('bloed-tankwagen', { naam: 'Een volle tankwagen staat stil met een lege motortank, en rijdt pas als die gevuld is', h: 190,
    teksten: ['Een tankwagen is vol benzine. Maar zijn eigen motortank is leeg: hij staat stil.', 'Er gaat een slangetje naar de motortank. De motor krijgt nu zelf benzine.', 'Nu rijdt hij. Zo krijgt ook de hartspier zijn eigen bloed, door de kransslagaders.'],
    teken: p => {
      const x = 26 + 60 * klem(p - 1), v = klem(p); let s = lijn('M0 162H360', INKT, 3);
      s += vak(x, 60, 170, 66, ORANJE, { r: 30 }) + tekst(x + 85, 99, 'benzine') + lijn(`M${x + 178} 134V78H${x + 214}L${x + 232} 104V134Z`, INKT, 2.5, { vul: ZACHT }) + vak(x, 128, 232, 10, '#7b8798');
      s += vak(x + 186, 106, 36, 24, '#fff') + vak(x + 187, 107 + 22 * (1 - v), 34, 22 * v, ORANJE, { dik: 0 });
      s += v > .03 ? lijn(`M${x + 150} 62Q${x + 172} 30 ${x + 190} ${60}T${x + 204} 106`, '#7c2430', 5) : '';
      for (const w of [36, 76, 206]) s += bol(x + w, 146, 14, '#fff', { dik: 5 }) + lijn(`M${x + w} 146l${(9 * Math.cos(p > 1 ? p * 9 : 0)).toFixed(1)} ${(9 * Math.sin(p > 1 ? p * 9 : 0)).toFixed(1)}`, INKT, 3);
      return s + tekst(180, 26, p > 1.5 ? 'rijdt' : 'staat stil');
    } });

  /* Eén leerling, drie plekken, drie namen. */
  const PLEKKEN = [['school', 'leerling'], ['winkel', 'klant'], ['bus', 'reiziger']];
  maak('bloed-namen', { naam: 'Dezelfde persoon loopt van school naar een winkel en naar de bus en heet overal anders', h: 200, model: PLEKKEN,
    teksten: ['Op school heet je leerling.', 'In de winkel heet je klant.', 'In de bus heet je reiziger. Je bent steeds dezelfde persoon.'],
    teken: p => PLEKKEN.map(([a], i) => vak(8 + i * 118, 40, 108, 120, '#f3f6fa') + tekst(62 + i * 118, 184, a)).join('') + mens(62 + p * 118, 154, 1.15) + tekst(62 + p * 118, 28, PLEKKEN[Math.round(p)][1], { px: 19 }) });
})();
