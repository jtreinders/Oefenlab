// Tekent de verkeersborden (bijlage 1 van het RVV 1990) op een vlak van 256 bij 256.
// Een code kan een aanvulling hebben: 'A150' is A1 met 50, 'C4L' wijst naar links, 'H1Diemen' is het kombord van Diemen.
const ROOD = '#c1121c', BLAUW = '#0a4a9c', GRIJS = '#8d9296', ZWART = '#111', WIT = '#fff';

/* ---------- hulpjes ---------- */
const vlak = (g, kl, ...p) => { g.beginPath(); p.forEach(q => g.lineTo(...q)); g.closePath(); g.fillStyle = kl; g.fill(); };
const schijf = (g, kl, r, x = 128, y = 128) => { g.beginPath(); g.arc(x, y, r, 0, 7); g.fillStyle = kl; g.fill(); };
const lijn = (g, kl, dik, ...p) => { g.beginPath(); p.forEach(q => g.lineTo(...q)); g.strokeStyle = kl; g.lineWidth = dik; g.lineCap = g.lineJoin = 'round'; g.stroke(); };
const ring = (g, kl, dik, x, y, r) => { g.beginPath(); g.arc(x, y, r, 0, 7); g.strokeStyle = kl; g.lineWidth = dik; g.stroke(); };
const tekst = (g, t, x, y, maat, kl = ZWART, breed) => { g.fillStyle = kl; g.font = `800 ${maat}px Overpass,Arial`; g.textAlign = 'center'; g.fillText(t, x, y, breed); };
const pijl = (g, kl, dik, kop, ...p) => { // lijn met een punt aan het eind
  const [x, y] = p.at(-1), [u, v] = p.at(-2), h = Math.atan2(y - v, x - u), c = Math.cos(h), s = Math.sin(h);
  g.lineCap = 'butt'; g.beginPath(); p.slice(0, -1).concat([[x - c * kop * .8, y - s * kop * .8]]).forEach(q => g.lineTo(...q)); g.strokeStyle = kl; g.lineWidth = dik; g.lineJoin = 'round'; g.stroke();
  vlak(g, kl, [x, y], [x - c * kop - s * kop * .72, y - s * kop + c * kop * .72], [x - c * kop + s * kop * .72, y - s * kop - c * kop * .72]); };
const plaat = (g, x = 10, y = 10, w = 236, h = 236, kl = BLAUW) => { g.beginPath(); g.roundRect(x, y, w, h, 16); g.fillStyle = kl; g.fill(); g.beginPath(); g.roundRect(x + 5, y + 5, w - 10, h - 10, 12); g.strokeStyle = WIT; g.lineWidth = 4; g.stroke(); };
const verbod = g => { schijf(g, ROOD, 122); schijf(g, WIT, 94); };
const gebod = g => { schijf(g, WIT, 124); schijf(g, BLAUW, 118); };
const driehoek = g => { vlak(g, ROOD, [128, 16], [250, 230], [6, 230]); g.strokeStyle = ROOD; g.lineWidth = 10; g.lineJoin = 'round'; g.stroke(); vlak(g, WIT, [128, 66], [207, 204], [49, 204]); };
const einde = (g, x0 = 44, y0 = 212, x1 = 212, y1 = 44) => lijn(g, ROOD, 20, [x0, y0], [x1, y1]);
const eindeGrijs = g => { for (const d of [-22, 0, 22]) lijn(g, ZWART, 9, [58 + d, 186 + d], [186 + d, 58 + d]); };
const op = (g, x, y, s, f) => { g.save(); g.translate(x, y); g.scale(s, s); f(); g.restore(); };

/* ---------- pictogrammen, getekend rond 0,0 en ongeveer 100 breed ---------- */
const fiets = (g, kl) => { for (const x of [-38, 38]) ring(g, kl, 7, x, 14, 25); lijn(g, kl, 7, [-38, 14], [-18, -26], [22, -26], [-2, 14], [-38, 14]); lijn(g, kl, 7, [38, 14], [20, -38], [34, -42]); lijn(g, kl, 7, [-2, 14], [-22, -38], [-32, -38]); };
const brommer = (g, kl) => { for (const x of [-36, 36]) ring(g, kl, 8, x, 16, 18); vlak(g, kl, [-50, -12], [-8, -14], [2, 4], [18, 4], [24, -30], [32, -30], [30, 16], [-14, 18], [-30, -2]); lijn(g, kl, 6, [24, -34], [40, -38]); };
const auto = (g, kl, ruit) => { g.fillStyle = kl; g.beginPath(); g.roundRect(-46, -8, 92, 34, 9); g.fill(); vlak(g, kl, [-36, -4], [-24, -34], [24, -34], [36, -4]); vlak(g, ruit, [-26, -8], [-18, -27], [18, -27], [26, -8]); g.fillStyle = kl; g.fillRect(-42, 22, 18, 16); g.fillRect(24, 22, 18, 16); schijf(g, ruit, 6, -31, 9); schijf(g, ruit, 6, 31, 9); };
const vracht = (g, kl, ruit) => { g.fillStyle = kl; g.fillRect(-52, -30, 66, 44); vlak(g, kl, [18, -18], [38, -18], [52, 0], [52, 18], [-52, 18], [-52, 12], [18, 12]); vlak(g, ruit, [26, -12], [36, -12], [44, 0], [26, 0]); for (const x of [-34, 34]) { schijf(g, ruit, 14, x, 20); schijf(g, kl, 10, x, 20); } };
const mens = (g, kl) => { schijf(g, kl, 10, 2, -46); lijn(g, kl, 13, [1, -28], [0, 6]); lijn(g, kl, 9, [0, 6], [14, 28], [18, 50]); lijn(g, kl, 9, [0, 6], [-10, 28], [-22, 50]); lijn(g, kl, 7, [2, -28], [20, -10], [28, 0]); lijn(g, kl, 7, [0, -28], [-16, -10], [-18, 4]); };
const wagen = (g, kl, ruit) => { vlak(g, kl, [-54, 14], [-54, -2], [-34, -8], [-20, -26], [16, -26], [32, -8], [54, -2], [54, 14]); vlak(g, ruit, [-26, -8], [-16, -20], [12, -20], [22, -8]); for (const x of [-30, 30]) { schijf(g, ruit, 13, x, 14); schijf(g, kl, 9, x, 14); } };
const poot = (g, kl) => { lijn(g, kl, 12, [128, 206], [128, 92]); };

/* ---------- de borden ---------- */
const spiegel = (g, f) => { g.save(); g.translate(256, 0); g.scale(-1, 1); f(); g.restore(); }; // rotondepijlen draaien tegen de klok in
const T = {
  A1: (g, x) => { verbod(g); tekst(g, x || '30', 128, 172, 118, ZWART, 150); },
  A2: (g, x) => { schijf(g, GRIJS, 122); schijf(g, WIT, 118); tekst(g, x || '30', 128, 172, 118, '#b6babd', 150); eindeGrijs(g); },
  A4: (g, x) => { plaat(g); tekst(g, x || '50', 128, 136, 104, WIT); tekst(g, 'km/h', 128, 204, 62, WIT); },
  B1: g => { vlak(g, WIT, [128, 8], [248, 128], [128, 248], [8, 128]); vlak(g, '#f3b500', [128, 44], [212, 128], [128, 212], [44, 128]); },
  B2: g => { T.B1(g); for (const d of [-18, 0, 18]) lijn(g, ZWART, 8, [78 + d, 178 + d], [178 + d, 78 + d]); },
  B6: g => { vlak(g, ROOD, [14, 34], [242, 34], [128, 232]); g.strokeStyle = ROOD; g.lineWidth = 16; g.lineJoin = 'round'; g.stroke(); vlak(g, WIT, [54, 58], [202, 58], [128, 186]); },
  B7: g => { vlak(g, ROOD, [78, 8], [178, 8], [248, 78], [248, 178], [178, 248], [78, 248], [8, 178], [8, 78]); tekst(g, 'STOP', 128, 160, 88, WIT); },
  C1: g => { schijf(g, ROOD, 122); schijf(g, WIT, 88); },
  C2: g => { schijf(g, ROOD, 122); g.fillStyle = WIT; g.fillRect(34, 104, 188, 48); },
  C3: g => { plaat(g); pijl(g, WIT, 40, 84, [128, 214], [128, 36]); },
  C4: (g, x) => { plaat(g, 4, 58, 248, 140); const l = x === 'L'; pijl(g, WIT, 30, 62, l ? [228, 128] : [28, 128], l ? [28, 128] : [228, 128]); },
  C6: g => { verbod(g); op(g, 128, 126, 1.25, () => auto(g, ZWART, WIT)); },
  C7: g => { verbod(g); op(g, 128, 128, 1.25, () => vracht(g, ZWART, WIT)); },
  C12: g => { verbod(g); op(g, 128, 96, .9, () => auto(g, ZWART, WIT)); op(g, 128, 172, .85, () => brommer(g, ZWART)); },
  C13: g => { verbod(g); op(g, 128, 128, 1.35, () => brommer(g, ZWART)); },
  C14: g => { verbod(g); op(g, 128, 134, 1.2, () => fiets(g, ZWART)); },
  C15: g => { verbod(g); op(g, 128, 90, .85, () => brommer(g, ZWART)); op(g, 128, 164, .85, () => fiets(g, ZWART)); },
  C16: g => { verbod(g); op(g, 126, 128, 1.3, () => mens(g, ZWART)); },
  C19: (g, x) => { verbod(g); tekst(g, komma(x) + 'm', 128, 152, 72, ZWART, 160); vlak(g, ZWART, [128, 84], [108, 50], [148, 50]); vlak(g, ZWART, [128, 172], [108, 206], [148, 206]); },
  C20: (g, x) => { verbod(g); tekst(g, komma(x) + 't', 128, 124, 72, ZWART, 150); lijn(g, ZWART, 10, [82, 172], [174, 172]); g.fillStyle = ZWART; for (const q of [66, 172]) g.fillRect(q, 150, 18, 44); },
  C21: (g, x) => { verbod(g); tekst(g, komma(x) + 't', 128, 158, 84, ZWART, 160); },
  D1: g => { gebod(g); spiegel(g, () => { for (let i = 0; i < 3; i++) { const a = i * 2.094 - .4, b = a + 1.15; g.beginPath(); g.arc(128, 128, 66, a, b); g.strokeStyle = WIT; g.lineWidth = 22; g.lineCap = 'butt'; g.stroke(); const p = (h, r) => [128 + Math.cos(h) * r, 128 + Math.sin(h) * r]; vlak(g, WIT, p(b - .02, 38), p(b - .02, 94), p(b + .62, 66)); } }); },
  D2: (g, x) => { gebod(g); const l = x === 'LO'; pijl(g, WIT, 34, 74, l ? [186, 70] : [70, 70], l ? [66, 190] : [190, 190]); },
  D3: g => { gebod(g); pijl(g, WIT, 24, 50, [112, 62], [58, 184]); pijl(g, WIT, 24, 50, [144, 62], [198, 184]); },
  D4: g => { gebod(g); pijl(g, WIT, 32, 70, [128, 216], [128, 42]); },
  D5: (g, x) => { gebod(g); const s = x === 'L' ? -1 : 1, X = q => 128 + s * q; pijl(g, WIT, 28, 60, [X(-38), 200], [X(-38), 124], [X(-24), 100], [X(76), 100]); },
  D6: (g, x) => { gebod(g); const s = x === 'L' ? -1 : 1, X = q => 128 + s * q; pijl(g, WIT, 24, 50, [X(-22), 206], [X(-22), 44]); pijl(g, WIT, 24, 50, [X(-22), 136], [X(84), 136]); },
  D7: g => { gebod(g); lijn(g, WIT, 26, [128, 206], [128, 130]); pijl(g, WIT, 24, 50, [128, 132], [100, 100], [46, 84]); pijl(g, WIT, 24, 50, [128, 132], [156, 100], [210, 84]); },
  E1: g => { schijf(g, ROOD, 122); schijf(g, BLAUW, 94); lijn(g, ROOD, 26, [62, 62], [194, 194]); },
  E2: g => { T.E1(g); lijn(g, ROOD, 26, [194, 62], [62, 194]); },
  E3: g => { schijf(g, ROOD, 122); schijf(g, BLAUW, 94); op(g, 160, 92, .62, () => brommer(g, WIT)); op(g, 98, 166, .62, () => fiets(g, WIT)); lijn(g, ROOD, 22, [62, 62], [194, 194]); },
  E4: g => { plaat(g); tekst(g, 'P', 128, 200, 196, WIT); },
  E6: g => { smal(g); ring(g, WIT, 9, 128, 206, 22); schijf(g, WIT, 7, 118, 152); lijn(g, WIT, 9, [120, 166], [124, 190], [146, 190], [156, 216]); },
  E7: g => { smal(g); op(g, 126, 192, .8, () => vracht(g, WIT, BLAUW)); },
  E8: g => { smal(g); op(g, 128, 194, .9, () => wagen(g, WIT, BLAUW)); },
  E9: g => { smal(g); tekst(g, 'vergunning-', 128, 182, 25, WIT, 118); tekst(g, 'houders', 128, 212, 25, WIT, 118); },
  F5: g => { verbod(g); pijl(g, ZWART, 18, 42, [94, 70], [94, 188]); pijl(g, ROOD, 18, 42, [160, 188], [160, 70]); },
  F6: g => { plaat(g); pijl(g, ROOD, 26, 60, [84, 40], [84, 216]); pijl(g, WIT, 26, 60, [172, 216], [172, 40]); },
  F7: g => { verbod(g); g.beginPath(); g.arc(128, 104, 34, Math.PI, 0); g.strokeStyle = ZWART; g.lineWidth = 18; g.lineCap = 'butt'; g.stroke(); lijn(g, ZWART, 18, [162, 104], [162, 184]); pijl(g, ZWART, 18, 48, [94, 100], [94, 182]); },
  F8: g => { schijf(g, GRIJS, 122); schijf(g, WIT, 118); eindeGrijs(g); },
  G1: g => { plaat(g, 40, 4, 176, 248); vlak(g, WIT, [108, 120], [122, 120], [116, 232], [68, 232]); vlak(g, WIT, [134, 120], [148, 120], [188, 232], [140, 232]); vlak(g, WIT, [112, 78], [122, 78], [122, 30], [116, 30]); vlak(g, WIT, [134, 78], [144, 78], [140, 30], [134, 30]); g.fillStyle = WIT; g.fillRect(58, 84, 140, 16); g.fillRect(74, 84, 9, 34); g.fillRect(173, 84, 9, 34); },
  G2: g => { T.G1(g); einde(g, 62, 224, 194, 34); },
  G3: g => { plaat(g); op(g, 128, 130, 1.7, () => auto(g, WIT, BLAUW)); },
  G4: g => { T.G3(g); einde(g, 34, 222, 222, 34); },
  G5: g => { plaat(g, 2, 48, 252, 160); op(g, 58, 132, .95, () => mens(g, WIT)); op(g, 104, 158, .55, () => mens(g, WIT)); schijf(g, WIT, 7, 134, 176); op(g, 140, 84, .52, () => auto(g, WIT, BLAUW)); vlak(g, WIT, [158, 122], [198, 84], [240, 122]); g.fillStyle = WIT; g.fillRect(168, 120, 62, 68); g.fillStyle = BLAUW; g.fillRect(178, 146, 18, 42); g.fillRect(206, 134, 16, 18); },
  G6: g => { T.G5(g); einde(g, 20, 194, 236, 62); },
  G7: g => { gebod(g); op(g, 102, 122, 1.25, () => mens(g, WIT)); op(g, 170, 148, .78, () => mens(g, WIT)); },
  G8: g => { T.G7(g); einde(g); },
  G11: g => { gebod(g); op(g, 128, 134, 1.35, () => fiets(g, WIT)); },
  G12: g => { T.G11(g); einde(g); },
  G12a: g => { gebod(g); op(g, 128, 82, .95, () => brommer(g, WIT)); op(g, 128, 168, .98, () => fiets(g, WIT)); },
  G12b: g => { T.G12a(g); einde(g); },
  G13: g => { plaat(g, 2, 62, 252, 130); tekst(g, 'fietspad', 128, 146, 60, WIT, 226); },
  G14: g => { T.G13(g); einde(g, 16, 178, 240, 76); },
  H1: (g, x) => { plaat(g, 2, 62, 252, 130); tekst(g, x || 'Bebouwde kom', 128, 144, 52, WIT, 222); },
  H2: (g, x) => { T.H1(g, x); einde(g, 16, 178, 240, 76); },
  J1: g => { driehoek(g); g.fillStyle = ZWART; g.fillRect(74, 184, 108, 12); for (const x of [104, 152]) { g.beginPath(); g.arc(x, 186, 19, Math.PI, 0); g.fill(); } },
  J2: g => { driehoek(g); pijl(g, ZWART, 15, 34, [112, 196], [112, 156], [124, 134], [158, 122]); },
  J3: g => { driehoek(g); pijl(g, ZWART, 15, 34, [144, 196], [144, 156], [132, 134], [98, 122]); },
  J8: g => { driehoek(g); lijn(g, ZWART, 20, [100, 130], [156, 190]); lijn(g, ZWART, 20, [156, 130], [100, 190]); },
  J9: g => { driehoek(g); spiegel(g, () => { for (let i = 0; i < 3; i++) { const a = i * 2.094 - .4, b = a + 1.1; g.beginPath(); g.arc(128, 160, 28, a, b); g.strokeStyle = ZWART; g.lineWidth = 11; g.lineCap = 'butt'; g.stroke(); const p = (h, r) => [128 + Math.cos(h) * r, 160 + Math.sin(h) * r]; vlak(g, ZWART, p(b, 14), p(b, 42), p(b + .7, 28)); } }); },
  J10: g => { driehoek(g); for (const x of [84, 106, 128, 150, 172]) lijn(g, ZWART, 10, [x, 146], [x, 192]); for (const y of [156, 180]) lijn(g, ZWART, 8, [76, y], [180, y]); },
  J14: g => { driehoek(g); g.fillStyle = ZWART; g.beginPath(); g.roundRect(80, 150, 96, 34, 6); g.fill(); g.fillStyle = WIT; for (const x of [88, 106, 124, 142, 160]) g.fillRect(x, 156, 11, 12); lijn(g, ZWART, 4, [116, 148], [128, 132], [140, 148]); lijn(g, ZWART, 5, [72, 194], [184, 194]); },
  J15: g => { driehoek(g); vlak(g, ZWART, [70, 178], [96, 178], [96, 196], [66, 196]); vlak(g, ZWART, [160, 178], [186, 178], [190, 196], [160, 196]); lijn(g, ZWART, 11, [94, 172], [128, 118]); lijn(g, ZWART, 11, [162, 172], [146, 144]); lijn(g, ZWART, 5, [104, 194], [152, 194]); },
  J16: g => { driehoek(g); schijf(g, ZWART, 9, 120, 120); lijn(g, ZWART, 14, [120, 138], [108, 164]); lijn(g, ZWART, 9, [108, 164], [122, 194]); lijn(g, ZWART, 9, [108, 164], [90, 194]); lijn(g, ZWART, 7, [122, 138], [152, 172]); vlak(g, ZWART, [144, 196], [168, 164], [194, 196]); },
  J17: g => { driehoek(g); lijn(g, ZWART, 11, [96, 194], [96, 170], [114, 146], [114, 120]); lijn(g, ZWART, 11, [160, 194], [160, 170], [142, 146], [142, 120]); },
  J20: g => { driehoek(g); op(g, 132, 136, .62, () => auto(g, ZWART, WIT)); lijn(g, ZWART, 7, [106, 164], [118, 176], [96, 194]); lijn(g, ZWART, 7, [150, 164], [162, 176], [140, 194]); },
  J21: g => { driehoek(g); op(g, 108, 154, .78, () => mens(g, ZWART)); op(g, 148, 162, .64, () => mens(g, ZWART)); },
  J22: g => { driehoek(g); op(g, 128, 142, .78, () => mens(g, ZWART)); for (const x of [72, 96, 120, 144, 168]) { g.fillStyle = ZWART; g.fillRect(x, 188, 13, 12); } },
  J23: g => { driehoek(g); op(g, 126, 150, .92, () => mens(g, ZWART)); },
  J24: g => { driehoek(g); op(g, 128, 164, .78, () => fiets(g, ZWART)); },
  J27: g => { driehoek(g); vlak(g, ZWART, [84, 172], [112, 152], [140, 142], [150, 124], [168, 130], [158, 142], [152, 162], [128, 172], [108, 176]); lijn(g, ZWART, 6, [148, 160], [174, 170]); lijn(g, ZWART, 6, [104, 170], [82, 194]); lijn(g, ZWART, 5, [152, 126], [142, 106]); lijn(g, ZWART, 5, [148, 118], [134, 116]); },
  J32: g => { driehoek(g); g.fillStyle = ZWART; g.beginPath(); g.roundRect(108, 104, 40, 94, 12); g.fill(); schijf(g, '#e02418', 11, 128, 122); schijf(g, '#ffb020', 11, 128, 151); schijf(g, '#28b14c', 11, 128, 180); },
  J37: g => { driehoek(g); vlak(g, ZWART, [116, 100], [140, 100], [134, 166], [122, 166]); schijf(g, ZWART, 11, 128, 186); },
  J38: g => { driehoek(g); vlak(g, ZWART, [70, 192], [98, 188], [112, 168], [144, 168], [158, 188], [186, 192]); },
  L2: g => { plaat(g); vlak(g, WIT, [128, 34], [226, 216], [30, 216]); op(g, 128, 140, .92, () => mens(g, ZWART)); for (const x of [64, 92, 120, 148, 176]) { g.fillStyle = ZWART; g.fillRect(x, 194, 15, 12); } },
  L8: g => { plaat(g, 30, 4, 196, 248); g.fillStyle = WIT; g.fillRect(116, 92, 24, 134); g.fillRect(70, 34, 116, 60); g.fillStyle = ROOD; g.fillRect(78, 42, 100, 44); },
  L9: g => { plaat(g, 30, 4, 196, 248); pijl(g, WIT, 22, 48, [100, 228], [100, 36]); g.fillStyle = WIT; g.fillRect(100, 126, 56, 22); g.fillRect(150, 100, 48, 74); g.fillStyle = ROOD; g.fillRect(156, 106, 36, 62); },
};
for (const [s, l, r] of [['B3', 80, 176], ['B4', 80, 128], ['B5', 128, 176]]) T[s] = g => { driehoek(g); lijn(g, ZWART, 9, [l, 162], [r, 162]); pijl(g, ZWART, 17, 30, [128, 196], [128, 88]); };
function smal(g) { plaat(g, 48, 4, 160, 248); tekst(g, 'P', 128, 146, 158, WIT); }
function komma(x) { return String(x || '').replace('.', ','); }

const CODE = /^([A-L]\d{1,2}[ab]?)(.*)$/, SNEL = /^(A[124])(.*)$/, REEKS = Object.keys(T).sort((a, b) => b.length - a.length);
export function splits(s) { const m = SNEL.exec(s); if (m) return [m[1], m[2]]; const k = REEKS.find(k => s.startsWith(k)); return k ? [k, s.slice(k.length)] : [CODE.exec(s)?.[1] || s, '']; }
// Zoneborden: ZB = begin van de zone, ZE = einde (grijs met strepen).
export function tekenBord(g, s) {
  if (/^Z[BE]/.test(s)) { const uit = s[1] === 'E', [k, x] = splits(s.slice(2)); if (!T[k]) return false; plaat(g, 28, 4, 200, 248, WIT); g.beginPath(); g.roundRect(33, 9, 190, 238, 12); g.strokeStyle = ZWART; g.lineWidth = 5; g.stroke(); tekst(g, 'ZONE', 128, 62, 48, uit ? '#b6babd' : ZWART); op(g, 40, 70, .69, () => { if (uit) { schijf(g, GRIJS, 122); schijf(g, WIT, 112); if (k === 'A1') tekst(g, x || '30', 128, 172, 118, '#b6babd', 150); else { g.globalAlpha = .4; schijf(g, GRIJS, 94); g.globalAlpha = 1; } } else T[k](g, x); }); if (uit) for (const d of [-18, 0, 18]) lijn(g, ZWART, 7, [66 + d, 206 + d * .6], [190 + d, 50 + d * .6]); return true; }
  const [k, x] = splits(s); if (!T[k]) return false; g.lineJoin = 'round'; T[k](g, x); return true; }
export const kent = s => !!T[splits(s.replace(/^Z[BE]/, ''))[0]], breed = s => /^(G13|G14|H1|H2)/.test(s), ALLE = Object.keys(T);
// Volgorde aan een paal: voorrang en snelheid bovenaan, parkeren onderaan.
const RANG = 'BZACDFGHJLE', rang = s => RANG.indexOf(s[0]);
// Borden aan dezelfde paal en in dezelfde richting onder elkaar; dubbele vallen weg. Geeft [bord, verdieping].
export function stapel(borden) {
  const R = new Map(), uit = [];
  for (const b of [...borden].sort((a, c) => rang(a[0]) - rang(c[0]))) {
    if (!kent(b[0])) continue; const i = Math.round(b[1]), j = Math.round(b[2]); let l = null;
    for (let u = -1; u <= 1 && !l; u++) for (let v = -1; v <= 1 && !l; v++) l = (R.get((i + u) + ',' + (j + v)) || []).find(p => Math.hypot(p.b[1] - b[1], p.b[2] - b[2]) < .8 && Math.cos((p.b[3] - b[3]) * Math.PI / 180) > .5);
    if (l) { if (l.k.includes(b[0]) || l.k.length > 2) continue; uit.push([[b[0], l.b[1], l.b[2], l.b[3], l.b[4]], l.k.length]); l.k.push(b[0]); }
    else { const p = { b, k: [b[0]] }, k = i + ',' + j; if (!R.has(k)) R.set(k, []); R.get(k).push(p); uit.push([b, 0]); } }
  return uit; }
