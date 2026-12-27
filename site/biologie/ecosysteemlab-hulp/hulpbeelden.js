/* Animaties onder de hulpknoppen van Ecosystemen. Bouwstenen: ../hulpbeeld.js. Getest in bronnen/tests/uitleghulp-ronde-6.test.mjs. */
(function () {
  const { INKT, VAK, ZACHT, ORANJE, ROZE, GRIJS, klem, meng, tekst, vak, bol, lijn, pijl, maak } = window.HulpBeeld;

  /* Van 100 blokjes energie gaan er steeds 10 van de 100 door. */
  const TREDEN = [100, 10, 1], NAMEN = ['planten', 'planteneter', 'roofdier'];
  maak('eco-tien', { naam: 'Van honderd blokjes energie in de planten komen er tien in de planteneter en één in het roofdier', h: 205, model: TREDEN,
    teksten: ['In de planten zitten 100 blokjes energie.', 'Een planteneter eet ze op. Daarvan komen 10 blokjes in zijn lijf. De andere 90 niet.', 'Een roofdier eet de planteneter. Daarvan komt 1 blokje in zijn lijf.'],
    teken: p => {
      let s = ''; const X = [18, 164, 286];
      for (let i = 0; i < 100; i++) { const x = X[0] + (i % 10) * 11, y = 36 + Math.floor(i / 10) * 11, door = i % 10 === 9, g = door ? klem(p) : 0; s += vak(x, y, 10, 10, p > .5 && !door ? '#fff' : ZACHT, { r: 1, dik: .9 });
        if (g > .02) { const j = Math.floor(i / 10); s += vak(meng(x, X[1] + (j % 5) * 11, g), meng(y, 80 + Math.floor(j / 5) * 11, g), 10, 10, ORANJE, { r: 1, dik: .9 }); } }
      if (p > 1.02) s += vak(meng(X[1] + 44, X[2] + 14, p - 1), meng(91, 86, p - 1), 10, 10, ROZE, { r: 1, dik: .9 });
      NAMEN.forEach((n, i) => { const x = [73, 191, 305][i]; s += tekst(x, 176, n); if (p > i - .5) s += tekst(x, 198, TREDEN[i], { px: 19 }); });
      return s + pijl(134, 92, 156, 92) + pijl(230, 92, 282, 92);
    } });

  /* Dezelfde acht legosteentjes: huis, auto, los, huis. */
  const VORMEN = [
    [[130, 130], [160, 130], [190, 130], [130, 112], [190, 112], [130, 94], [160, 94], [190, 94]],
    [[100, 120], [130, 120], [160, 120], [190, 120], [220, 120], [130, 102], [160, 102], [190, 102]],
    [[40, 134], [84, 134], [128, 134], [172, 134], [216, 134], [260, 134], [304, 134], [150, 108]]];
  VORMEN.push(VORMEN[0]);
  maak('eco-lego', { naam: 'Acht dezelfde steentjes vormen eerst een huis, dan een auto, liggen los en worden weer een huis', h: 200, model: VORMEN,
    teksten: ['Een huisje van 8 steentjes. Dat is de plant.', 'Haal het uit elkaar en bouw een auto. Dat is het dier dat de plant eet. Er zijn nog steeds 8 steentjes.', 'De auto gaat stuk. De steentjes liggen los. Dat doen de bacteriën en schimmels.', 'Van dezelfde 8 steentjes bouw je weer een huisje: een nieuwe plant.'],
    teken: p => {
      const i = Math.min(2, Math.floor(p)), g = klem(p - i), n = Math.round(p); let s = lijn('M10 150H350', GRIJS, 4);
      if (n === 1) s += bol(125, 146, 9, '#7b8798') + bol(225, 146, 9, '#7b8798');
      for (let j = 0; j < 8; j++) { const a = VORMEN[i][j], b = VORMEN[i + 1][j], x = meng(a[0], b[0], g), y = meng(a[1], b[1], g) - 26 * Math.sin(Math.PI * g) * (j % 2 ? 1 : .5) - (n === 1 ? 4 : 0); s += vak(x + 6, y - 4, 6, 5, j % 2 ? ORANJE : ZACHT, { r: 1 }) + vak(x + 18, y - 4, 6, 5, j % 2 ? ORANJE : ZACHT, { r: 1 }) + vak(x, y, 30, 18, j % 2 ? ORANJE : ZACHT, { r: 2 }); }
      return s + tekst(180, 30, ['plant', 'dier', 'losse deeltjes', 'nieuwe plant'][n], { px: 20 }) + tekst(180, 184, '8 steentjes');
    } });
})();
