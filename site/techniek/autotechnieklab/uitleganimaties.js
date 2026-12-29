/* Animaties bij de hulpknoppen van Auto: remmen, sturen en veren (issue #2276, ronde 16). Geen DOM.
   Getest in bronnen/tests/uitleghulp-techniek-voertuigen-energie.test.mjs. */
import { INKT, VAK, ZACHT, TWEE, DONKER, klem, f1, tekst, lijn, vlak, rond, pijl, popje, mens, maak, registreer } from '../mechanismenlab/animatiebasis.js';
import { op, schijn, pad, draai, zet, wiel, veer, grafiek, assen, hand, auto, HEET, HOUT, GOED, FOUT, KOUD } from '../mechanismenlab/animatiedelen.js';

/** Auto van boven, neus naar rechts, midden op (0, 0). `rem` is het wiel dat remt (0 tot 3: links voor, rechts voor, links achter, rechts achter). */
export const bovenaf = (rem = -1, stuur = 0) => [[30, -20], [30, 20], [-30, -20], [-30, 20]].map(([x, y], i) => draai(i < 2 ? stuur : 0, x, y, vlak(x - 9, y - 4, 18, 8, i === rem ? FOUT : INKT, 2, INKT, 1))).join('') + vlak(-46, -18, 92, 36, VAK, 12) + vlak(4, -13, 16, 26, '#fff', 4, INKT, 1.5) + vlak(-34, -12, 12, 24, '#fff', 3, INKT, 1.5);

export const lijmtang = maak({
  duur: 18000, hoogte: 200, naam: 'Een lijmtang met één schroef. De beugel schuift mee, tot de plank aan twee kanten klem zit.',
  teksten: ['Een lijmtang heeft maar aan één kant een schroef. Links en rechts is er nog ruimte.', 'Je draait de schroef aan. Rechts raakt hij de plank.', 'Je draait door. De plank kan niet opzij, dus schuift de beugel zelf naar rechts.', 'Nu drukken beide kanten even hard. De zwevende remklauw doet dit met één zuiger.'],
  teken(p, k) {
    const s = 22 * k(1) + 22 * k(2), b = 22 * k(2), v = k(3); let t = vlak(168, 30, 26, 140, k(3) > .5 ? ZACHT : HOUT, 2);
    t += pad([[142 + b, 118], [118 + b, 118], [118 + b, 24], [262 + b, 24], [262 + b, 98]], VAK, 16) + vlak(138 + b, 104, 8, 28, INKT) ;
    const x = 238 - 22 * k(1); t += lijn(x + 6, 118, x + 74 + b * .2, 118, INKT, 7) + vlak(x - 4 - (k(1) > .99 ? 18 : 18 * k(1)), 104, 8, 28, INKT) + vlak(250 + b, 106, 24, 24, VAK, 4) + vlak(318 - s * .4, 100, 10, 36, INKT, 3);
    t += lijn(x - 14 * k(1), 118, x + 10, 118, INKT, 7);
    if (v > .1) t += pijl(100, 118, 42, 0, HEET, 6) + pijl(252, 152, -52, 0, HEET, 6);
    if (k(1) > .02 && k(1) < .98 || k(2) > .02 && k(2) < .98) t += pijl(300, 60, -34, 0, DONKER, 5);
    if (k(2) > .02 && k(2) < .98) t += pijl(150, 48, 40, 0, HEET, 5);
    return t + tekst(181, 190, v > .5 ? 'remschijf' : 'plank', { b: 1 }) + tekst(60, 122, v > .5 ? 'klauw' : 'beugel', { b: 1 }) + tekst(322, 92, v > .5 ? 'zuiger' : 'schroef', { b: 1 });
  }
});

export const deur = maak({
  duur: 16000, hoogte: 200, naam: 'Van boven: iemand duwt een deur dicht bij het scharnier en daarna bij de klink. Bij de klink gaat het veel lichter.',
  teksten: ['Je kijkt van boven op een deur. Links zit het scharnier.', 'Duw je vlak bij het scharnier, dan moet je hard duwen.', 'Duw je bij de klink, dan gaat het licht. Dezelfde kracht draait daar veel beter.', 'Zo werkt het ook bij de rem. Blokken ver van de as remmen sterker dan blokken dicht bij de as.'],
  teken(p, k) {
    const h = 11 * k(1) + 10 * k(2), ver = k(2), as = k(3), d = 104 + 124 * ver; let s = '';
    s += schijn(1 - as, lijn(16, 130, 46, 130, INKT, 10) + lijn(304, 130, 344, 130, INKT, 10) + draai(-h, 50, 130, vlak(50, 124, 246, 12, HOUT, 2) + rond(280, 118, 5, VAK) + (p > .4 ? pijl(d, 124 + 72 - 30 * ver, 0, -(56 - 30 * ver), HEET, 9 - 4 * ver) : '')) + rond(50, 130, 7, INKT) + tekst(52, 160, 'scharnier', { b: 1 }) + schijn(k(1), tekst(ver > .5 ? 250 : 170, 186, ver > .5 ? 'licht duwen' : 'hard duwen', { b: 1, k: DONKER })));
    s += schijn(as, rond(110, 96, 74, ZACHT) + rond(110, 96, 6, INKT) + vlak(126, 84, 22, 24, HEET, 3) + tekst(110, 190, 'dichtbij: zwak', { b: 1 }) + rond(262, 96, 74, ZACHT) + rond(262, 96, 6, INKT) + vlak(308, 84, 22, 24, HEET, 3) + tekst(262, 190, 'ver weg: sterk', { b: 1 }) + lijn(110, 96, 126, 96, INKT, 3) + lijn(262, 96, 308, 96, INKT, 3));
    return s;
  }
});

export const bezem = maak({
  duur: 18000, hoogte: 206, naam: 'Een bezem wordt schuin voor iemand uit geduwd en daarna achter iemand aan getrokken. Duwen loopt vast, trekken glijdt.',
  teksten: ['Je duwt een bezem schuin voor je uit over een ruwe vloer.', 'De borstel haakt. De vloer duwt de steel dan nog vaster omlaag. De bezem loopt vast.', 'Trek je de bezem achter je aan, dan tilt de wrijving hem juist wat op. Hij glijdt makkelijk mee.', 'De oplopende schoen is de bezem die je duwt. De trommel trekt hem vaster aan.'],
  teken(p, k) {
    const om = k(2), x = 90 + 22 * klem(p * 1.4), glij = (p > 1.5 ? (p - 1.5) * 40 : 0); let s = lijn(10, 176, 350, 176, INKT, 4);
    for (let i = 0; i < 17; i++) s += lijn(14 + i * 21, 176, 8 + i * 21, 184, VAK, 2);
    s += schijn(1 - om, popje(x, 174, .95) + lijn(x + 4, 118, x + 104, 168, HOUT, 8) + vlak(x + 96, 162, 26, 12, VAK, 2) + (k(1) > .1 ? pijl(x + 112, 112, 0, 40, HEET, 6) + tekst(x + 112, 102, 'haakt vast', { b: 1, k: HEET }) : ''));
    const y = 200 + glij; s += schijn(om, popje(y, 174, .95) + lijn(y - 4, 118, y - 104, 168, HOUT, 8) + vlak(y - 122, 162, 26, 12, VAK, 2) + pijl(y - 110, 152, 0, -34, GOED, 5) + tekst(y - 110, 106, 'glijdt', { b: 1, k: GOED }) + pijl(y + 26, 130, 40, 0, DONKER, 5));
    return s + tekst(180, 26, om > .5 ? 'trekken = aflopende schoen' : 'duwen = oplopende schoen', { b: 1 });
  }
});

/** Slip als deel van de rijsnelheid. */
export const SLIP = [0, .25, 1];
export const slip = maak({
  duur: 18000, hoogte: 214, naam: 'Drie wielen leggen allemaal 2 meter af. Een rolt vrij, een draait te langzaam, een draait helemaal niet.',
  teksten: ['Drie wielen gaan straks alle drie 2 meter vooruit. Let op de streep op het wiel.', 'Wiel A rolt vrij. Het rolt precies 2 meter af. De slip is 0%.', 'Wiel B draait wat te langzaam. Het rolt 1,5 meter af en schuift de rest. De slip is 25%.', 'Wiel C staat stil en schuift de hele 2 meter. De slip is 100%.'],
  teken(p, k) {
    let s = ''; SLIP.forEach((q, i) => {
      const y = 62 + i * 62, u = k(i + 1), x = 54 + 220 * u, r = 20; s += lijn(28, y + 2, 344, y + 2, INKT, 3);
      if (u > .02 && q) s += lijn(54, y - 1, x, y - 1, i === 2 ? FOUT : TWEE, 5, i === 1 ? ' stroke-dasharray="10 14"' : '');
      s += draai(220 * u * (1 - q) / r * 180 / Math.PI, x, y - r, rond(x, y - r, r, ZACHT, INKT, 4) + lijn(x, y - r, x, y - 2 * r + 4, HEET, 5)) + tekst(16, y - 14, 'ABC'[i], { b: 1 });
      if (u > .9) s += tekst(326, y - 14, `${q * 100}%`, { b: 1 });
    });
    return s;
  }
});

const REM = u => u < .14 ? u / .14 * .9 : .62 + .28 * Math.cos((u - .14) / .86 * 9 * Math.PI);   // piek bij beeld 1, dal bij beeld 2
export const knijpen = maak({
  duur: 20000, hoogte: 220, naam: 'Een wiel met een remblok en een drukgrafiek. De druk gaat omhoog, het wiel blokkeert bijna, de druk zakt even en gaat weer omhoog.',
  teksten: ['Je fietst over een nat bruggetje en knijpt hard. Het wiel dreigt te blokkeren.', 'Je laat de rem heel even los. Het wiel draait weer en krijgt grip.', 'Je knijpt opnieuw, laat weer los, en zo verder. Zo rem je hard zonder te glijden.', 'ABS doet dit vanzelf, bij elk wiel apart en vele keren per seconde.'],
  teken(p, k) {
    const u = klem(p / 3 * .86 + .14), d = REM(u); let s = wiel(82, 96, 52, p * 420, '#fff', 4) + vlak(150 - 10 * d, 78, 22, 36, HEET, 3) + (d > .5 ? pijl(210, 96, -34, 0, HEET, 3 + 6 * d) : '') + lijn(16, 150, 168, 150, INKT, 4);
    s += tekst(86, 176, d > .72 ? 'blokkeert bijna' : d < .5 ? 'draait vrij' : 'remt', { b: 1 });
    s += assen(226, 160, 120, 110, 'tijd', 'remdruk') + grafiek(226, 160, 116, 84, REM, u, HEET) + rond(226 + 116 * u, 160 - 84 * d, 5, HEET);
    return s;
  }
});

export const grind = maak({
  duur: 16000, hoogte: 190, naam: 'Een wiel dat stilstaat schuift door los grind. Voor het wiel ontstaat een bergje dat het wiel tegenhoudt.',
  teksten: ['Op los grind staat een wiel stil terwijl de auto nog doorschuift.', 'Het wiel schuift de steentjes voor zich uit, zoals een schop door het zand.', 'Er groeit een bergje. Dat bergje duwt terug en remt extra.', 'Een wiel met ABS blijft draaien en rolt over de steentjes heen. Daar ontstaat geen bergje.'],
  teken(p, k) {
    const rol = k(3), x = 86 + 70 * k(1) + 60 * k(2), h = 34 * k(1) * .5 + 34 * k(2) * .5; let s = '';
    const steen = (X, Y, i) => rond(X, Y, 4 + i % 3, ['#b9aa94', '#9c8f7c', '#d1c5b3'][i % 3], INKT, 1);
    for (let i = 0; i < 44; i++) { const X = 10 + i * 8; if (rol < .5 && X > 86 && X < x + 6) continue; s += steen(X, 160 + (i * 5) % 8, i); }
    for (let i = 0; i < 60; i++) s += steen(8 + i * 6, 174 + (i * 7) % 8, i);
    s += schijn(1 - rol, rond(x, 112, 46, ZACHT, INKT, 6) + lijn(x, 112, x, 70, HEET, 5) + (h > 2 ? Array.from({ length: 16 }, (_, i) => { const rij = i < 7 ? 0 : i < 12 ? 1 : i < 15 ? 2 : 3, n = [0, 7, 12, 15][rij], q = klem(h / 34 * 4 - rij); return q > .1 ? steen(x + 40 + rij * 6 + (i - n) * 11, 158 - rij * 10, i) : ''; }).join('') + (k(2) > .3 ? pijl(x + 116, 126, -48, 0, HEET, 6) : '') : ''));
    s += schijn(rol, wiel(120 + 60 * rol, 112, 46, 90 * rol, ZACHT, 2) + pijl(250, 112, 40, 0, GOED, 5));
    return s + tekst(180, 32, rol > .5 ? 'wiel draait: geen bergje' : 'wiel staat stil', { b: 1 });
  }
});

export const gieren = maak({
  duur: 18000, hoogte: 206, naam: 'Een auto van boven gezien. Hij rijdt eerst rechtdoor, draait dan op de plaats en doet daarna allebei tegelijk.',
  teksten: ['Je kijkt van boven op een auto. De neus wijst naar rechts.', 'Hij rijdt rechtdoor. De neus blijft dezelfde kant op wijzen: hij giert niet.', 'Hij draait als een bureaustoel om een rechtopstaande as. Dat heet gieren.', 'In een bocht gebeurt allebei: vooruit gaan en gieren. De giersensor meet alleen het draaien.'],
  teken(p, k) {
    const a = k(1), b = k(2), c = k(3), x = 80 + 90 * a * (1 - c) - 60 * c, hoekC = p > 2.5 ? (p - 2.5) * 2 : 0, R = 120; let s = '';
    if (c < .5) { s += lijn(20, 110, 340, 110, ZACHT, 3, ' stroke-dasharray="8 8"') + zet(x + (b > 0 ? 10 * b : 0), 110, draai(-80 * b, 0, 0, bovenaf())); if (b > .05) s += rond(x + 10 * b, 110, 5, TWEE) + `<path d="M${f1(x + 78)} 110A68 68 0 0 0 ${f1(x + 24)} 44" fill="none" stroke="${HEET}" stroke-width="5" stroke-linecap="round"/>` + pijl(x + 34, 46, -16, -3, HEET, 5); }
    else { const h = klem(hoekC) * 62; s += `<path d="M60 178A${R} ${R} 0 0 0 180 58" fill="none" stroke="${ZACHT}" stroke-width="46"/>`; const A = (90 - h * 1.1) * Math.PI / 180; s += zet(60 + R * Math.cos(A), 58 + R * Math.sin(A), draai(-h * 1.1, 0, 0, bovenaf(-1, -12))) + tekst(270, 120, 'vooruit', { b: 1 }) + tekst(270, 142, '+ gieren', { b: 1, k: HEET }); }
    return s + (c < .5 ? tekst(180, 194, b > .5 ? 'gieren: draaien om de rechtopstaande as' : a > .5 ? 'rechtdoor: niet gieren' : '', { b: 1 }) : '');
  }
});

export const kano = maak({
  duur: 18000, hoogte: 214, naam: 'Een kano van boven. Een peddel remt aan één kant in het water en de kano draait naar die kant.',
  teksten: ['Een kano glijdt vooruit over het water. Je kijkt van boven.', 'Je steekt de peddel rechts in het water en houdt hem stil. Die kant remt af.', 'De andere kant gaat door. De kano draait naar rechts, zonder dat je stuurt.', 'ESP doet hetzelfde. Het remt één wiel en laat de auto zo een beetje draaien.'],
  teken(p, k) {
    const u = k(1), d = 34 * k(2), a = k(3), x = 110 + 40 * klem(p); let s = vlak(4, 8, 352, 198, a > .5 ? '#e9edf2' : '#d8ecf7', 8, '#d8ecf7', 0);
    for (let i = 0; i < 6; i++) s += schijn(1 - a, lijn(30 + i * 56 - (p * 60) % 56, 40 + (i % 3) * 60, 52 + i * 56 - (p * 60) % 56, 40 + (i % 3) * 60, '#fff', 3));
    const boot = `<path d="M-74 0Q-40 -26 0 -26Q44 -26 78 0Q44 26 0 26Q-40 26 -74 0Z" fill="${HOUT}" stroke="${INKT}" stroke-width="3"/>` + rond(0, 0, 11, '#e0ac85') + lijn(6, -30, 6 + 4 * u, 34 + 24 * u, INKT, 4) + schijn(u, vlak(3, 46, 14, 26, HEET, 5) + pijl(4, 86, -44, 0, HEET, 5));
    s += schijn(1 - a, zet(x + 20, 96, draai(d, 0, 0, boot)));
    s += schijn(a, zet(150, 100, draai(d, 0, 0, bovenaf(3) + pijl(-26, 38, -36, 0, HEET, 5))));
    if (d > 5) s += `<path d="M262 60Q296 96 284 140" fill="none" stroke="${DONKER}" stroke-width="5" stroke-linecap="round"/>` + pijl(287, 128, -5, 18, DONKER, 5) + tekst(312, 176, 'draait', { b: 1, k: DONKER });
    return s;
  }
});

/** Verdeling van de grip: hoek 0 = alles naar remmen, 90 graden = alles naar sturen. Totaal 10. */
export const grip = h => ({ rem: 10 * Math.cos(h), stuur: 10 * Math.sin(h) });
export const portie = maak({
  duur: 18000, hoogte: 224, naam: 'Een cirkel met een pijl. De pijl is even lang, maar wijst eerst naar remmen, dan schuin en dan naar sturen.',
  teksten: ['Een band heeft één portie grip. Zie het als een pijl die niet buiten de cirkel kan. Hier gaat alles naar remmen.', 'Rem je en stuur je tegelijk, dan moet je delen. Van 10 blijft er 8 voor remmen en 6 voor sturen.', 'Gaat alles naar sturen, dan blijft er niets over om te remmen.', 'Bij ijs is de cirkel klein. ESP verdeelt de grip beter, maar maakt de cirkel niet groter.'],
  teken(p, k) {
    const h = op([0, Math.asin(.6), Math.PI / 2, Math.asin(.6)], k), R = 78 - 48 * k(3), g = grip(h), cx = 112, cy = 118, q = R / 10; let s = rond(cx, cy, 78, '#fff', ZACHT, 2) + rond(cx, cy, R, k(3) > .5 ? '#dbeefa' : '#eef2f6', INKT, 3);
    const X = cx + g.stuur * q, Y = cy + g.rem * q; if (g.rem > .4) s += lijn(cx, cy, cx, Y, HEET, 8); if (g.stuur > .4) s += lijn(cx, Y, X, Y, TWEE, 8);
    s += pijl(cx, cy, X - cx, Y - cy, INKT, 5) + rond(cx, cy, 5, INKT) + tekst(cx, 218, 'remmen ↓', { b: 1 }) + tekst(cx + 84, cy + 5, 'sturen →', { a: 'start', b: 1 });
    const m = (1 - .615 * k(3)); s += tekst(222, 34, `remmen: ${Math.round(g.rem * m)}`, { a: 'start', b: 1, k: HEET }) + tekst(222, 58, `sturen: ${Math.round(g.stuur * m)}`, { a: 'start', b: 1, k: DONKER });
    return s + (k(3) > .5 ? tekst(290, 180, 'ijs: kleine portie', { b: 1 }) : '');
  }
});

export const kast = maak({
  duur: 16000, hoogte: 200, naam: 'Iemand duwt een zware kast. Een helper komt erbij en neemt het grootste deel van het duwen over.',
  teksten: ['Je duwt alleen tegen een zware kast. Al het duwen moet van jou komen.', 'Een sterke helper komt naast je staan en duwt mee.', 'De kast heeft nog evenveel duwkracht nodig. Jij levert nu nog maar een klein deel.', 'De helper is de stuurbekrachtiging. Jij blijft de baas: hij duwt alleen als jij duwt.'],
  teken(p, k) {
    const h = k(1), d = k(2), x = 34 * klem((p - .5) / 2); let s = lijn(8, 178, 352, 178, INKT, 4) + vlak(226 + x, 58, 86, 118, HOUT, 3) + lijn(269 + x, 62, 269 + x, 172, INKT, 2);
    s += schijn(h, popje(100 + x + 10 * h, 176, 1.12) + lijn(116 + x, 104, 222 + x, 84, INKT, 9)) + popje(180 + x, 176, .88) + lijn(184 + x, 122, 222 + x, 118, INKT, 6);
    const jij = 1 - .72 * d; s += vlak(20, 20, 200, 18, '#fff', 3) + vlak(20, 20, 200 * jij, 18, TWEE, 3) + (d > .02 ? vlak(20 + 200 * jij, 20, 200 * (1 - jij), 18, VAK, 3) : '');
    return s + tekst(20, 56, 'jij', { a: 'start', b: 1, k: DONKER }) + schijn(d, tekst(220, 56, 'helper', { a: 'end', b: 1, k: VAK })) + tekst(232, 34, 'samen nodig', { a: 'start', s: 14 });
  }
});

export const torsie = maak({
  duur: 18000, hoogte: 214, naam: 'Een stuuras met een dun, buigzaam stuk ertussen. Draai je boven, dan komt de onderkant later. Dat verschil meet de sensor.',
  teksten: ['In de stuuras zit een dun stuk metaal, een soort stijve elastiek. Boven en onder staat een streepje.', 'Je draait aan het stuur. De wielen willen nog niet, dus het dunne stuk verdraait.', 'Het bovenste streepje loopt voor op het onderste. Hoe harder je draait, hoe groter het verschil.', 'De regelaar ziet het verschil en zet de hulpmotor aan. Draai je de andere kant op, dan keert het verschil om.'],
  teken(p, k) {
    const boven = op([0, 26, 34, -34], k), onder = op([0, 2, 8, -8], k), cx = 104; let s = '';
    const schijf = (y, h, kl) => `<ellipse cx="${cx}" cy="${y}" rx="56" ry="17" fill="${kl}" stroke="${INKT}" stroke-width="3"/>` + lijn(cx, y, cx + 50 * Math.sin(h * Math.PI / 180), y + 15 * Math.cos(h * Math.PI / 180), HEET, 5);
    s += vlak(cx - 10, 150, 20, 48, VAK) + schijf(142, onder, ZACHT) + [-6, 0, 6].map(d => `<path d="M${cx + d} 130Q${f1(cx + d + (boven - onder) * .7)} 96 ${cx + d} 62" fill="none" stroke="${DONKER}" stroke-width="3"/>`).join('') + schijf(50, boven, '#fff') + vlak(cx - 10, 8, 20, 26, VAK);
    s += tekst(176, 54, 'stuurwiel', { a: 'start', b: 1 }) + tekst(176, 102, 'dun stuk', { a: 'start', b: 1, k: DONKER }) + tekst(176, 148, 'wielen', { a: 'start', b: 1 });
    const v = Math.round(boven - onder); s += tekst(270, 186, `verschil: ${v === 0 ? 'geen' : v > 0 ? 'naar rechts' : 'naar links'}`, { b: 1 });
    if (k(3) > .02) s += schijn(k(3), rond(308, 100, 24, TWEE) + tekst(308, 106, 'M', { b: 1, s: 18 }) + tekst(308, 66, 'hulp', { b: 1 }));
    return s;
  }
});

const TRIL = (s, dem) => Math.exp(-dem * s) * Math.cos(s * 2 * Math.PI * 4);
export const dempen = maak({
  duur: 20000, hoogte: 232, naam: 'Twee blokken op een veer. Zonder demper blijft het blok lang op en neer gaan, met demper is het snel stil.',
  teksten: ['Twee blokken staan op een veer. Onder het rechterblok zit ook een demper.', 'Je duwt ze allebei omlaag en laat los. Links veert het blok door, op en neer.', 'Rechts gaat het blok maar een paar keer op en neer. De demper maakt het stil.', 'De veer vangt de klap op. De demper haalt daarna de beweging eruit.'],
  teken(p, k) {
    const s0 = klem((p - .5) / 2.5), t = [['zonder demper', 78, .35], ['met demper', 250, 7]]; let s = '';
    t.forEach(([naam, x, dem], i) => {
      const y = p <= .5 ? 11 * glad2(p * 2) : 11 * TRIL(s0, dem); s += lijn(x - 46, 128, x + 46, 128, INKT, 5) + veer(x - (i ? 16 : 0), 68 + y, 126, 24, 6, VAK, 3.5) + vlak(x - 38, 32 + y, 76, 36, TWEE, 4);
      if (i) s += lijn(x + 18, 68 + y, x + 18, 96 + y * .6, INKT, 5) + vlak(x + 8, 92, 20, 34, ZACHT, 3);
      s += tekst(x, 15, naam, { b: 1 }) + lijn(x - 70, 184, x + 70, 184, ZACHT, 2) + (p > .5 ? grafiek(x - 70, 184, 140, 24, u => -TRIL(u, dem), s0, HEET, 3) : '');
    });
    return s + tekst(180, 224, 'hoogte in de tijd', { b: 1 });
  }
});
function glad2(u) { return klem(u) ** 2 * (3 - 2 * klem(u)); }

export const schommel = maak({
  duur: 18000, hoogte: 214, naam: 'Een schommel krijgt steeds op het juiste moment een klein duwtje en gaat steeds hoger.',
  teksten: ['Een schommel beweegt in een vast ritme heen en weer.', 'Je geeft elke keer een klein duwtje, precies als hij van je weg begint te gaan.', 'De duwtjes tellen op. De schommel gaat steeds hoger, terwijl je niet harder duwt.', 'Golven in de weg zijn de duwtjes. Komen ze in het ritme van de veer, dan deint de auto steeds hoger.'],
  teken(p, k) {
    const A = op([10, 18, 42, 42], k), w = k(3), fase = Math.cos(p * 2 * Math.PI * 2), h = -A * fase; let s = '';
    s += schijn(1 - w, pad([[70, 176], [100, 20], [260, 20], [290, 176]], VAK, 7) + draai(h, 180, 22, lijn(180, 22, 180, 140, INKT, 3) + vlak(158, 138, 44, 8, HOUT, 3) + rond(180, 96, 11, '#e0ac85') + vlak(171, 106, 18, 32, VAK, 7)) + lijn(20, 178, 340, 178, INKT, 4) + (p > .5 && fase > .55 ? hand(180 + 116 * Math.sin(h * Math.PI / 180) - 24, 122 - 40 * (1 - Math.cos(h * Math.PI / 180)), .8) : ''));
    const golfjes = []; for (let x = 8; x <= 352; x += 6) golfjes.push([x, 160 + 9 * Math.sin((x + p * 116) / 58 * Math.PI)]);
    const y = 26 * Math.sin(p * 2 * Math.PI * 1.0); s += schijn(w, pad(golfjes, INKT, 5) + zet(180, 146 + y * .15, wiel(-28, -4, 10, p * 200, '#fff', 2) + wiel(28, -4, 10, p * 200, '#fff', 2)) + zet(180, y * .75, lijn(-28, 126, -28, 140, HEET, 4) + lijn(28, 126, 28, 140, HEET, 4) + `<path d="M-48 126V106Q-46 98 -36 98L-22 80H14L31 98L44 101Q48 103 48 126Z" transform="translate(180 0)" fill="${VAK}" stroke="${INKT}" stroke-width="2.5"/>`.replace(' transform="translate(180 0)"', '')) + pijl(300, 110, 0, -34, HEET, 5) + pijl(300, 110, 0, 34, HEET, 5));
    return s + tekst(180, 206, w > .5 ? 'golf = duwtje' : k(1) > .5 ? 'elke keer een klein duwtje' : '', { b: 1 });
  }
});

/** Hoogte en plaats van het uiteinde van een draagarm met lengte L die u hoog komt. */
export const arm = (L, u) => Math.sqrt(L * L - u * u);
export const bogen = maak({
  duur: 18000, hoogte: 224, naam: 'Een korte en een lange draagarm gaan evenveel omhoog. Het uiteinde van de korte arm gaat verder naar binnen, dus het wiel kantelt.',
  teksten: ['De onderarm is lang, de bovenarm is kort. Allebei draaien ze om een vast punt links.', 'Het wiel gaat omhoog. Elk uiteinde beweegt over een cirkel, zoals de punt van een passer.', 'De korte arm maakt een kleinere cirkel. Zijn uiteinde gaat daardoor verder naar binnen.', 'Boven gaat het wiel dus meer naar binnen dan onder. Het wiel staat schuin.'],
  teken(p, k) {
    const h = 62 * k(1), LB = 92, LO = 168, xO = 78, xB = 154, yB = 100, yO = 172, bx = xB + arm(LB, h), ox = xO + arm(LO, h); let s = vlak(20, 70, 40, 134, ZACHT, 4) + lijn(60, yB, xB, yB, VAK, 8) + lijn(60, yO, xO, yO, VAK, 8);
    const boog = (cx, cy, L, kl) => { const q = []; for (let v = 0; v <= 66; v += 6) q.push([cx + arm(L, v), cy - v]); return pad(q, kl, 2.5); };
    s += boog(xB, yB, LB, HEET) + boog(xO, yO, LO, GOED) + lijn(xB, yB, bx, yB - h, HEET, 7) + lijn(xO, yO, ox, yO - h, GOED, 7) + rond(xB, yB, 6, INKT) + rond(xO, yO, 6, INKT);
    const hoek = Math.atan2(bx - ox, 72) * 180 / Math.PI; s += zet((bx + ox) / 2 + 34, (yB + yO) / 2 - h, draai(hoek, 0, 0, vlak(-16, -58, 32, 116, INKT, 10) + vlak(-10, -52, 20, 104, VAK, 6, VAK, 0))) + lijn(bx, yB - h, bx + 18, yB - h, INKT, 5) + lijn(ox, yO - h, ox + 18, yO - h, INKT, 5);
    if (k(2) > .05) s += schijn(k(2), lijn(246, 24, 246, 214, INKT, 1.5, ' stroke-dasharray="5 5"') + pijl(246, 26, -(246 - bx) - 6, 0, HEET, 4) + tekst(134, 26, 'verder naar binnen', { b: 1, k: HEET }));
    return s + tekst(106, 128, 'kort', { b: 1, k: HEET }) + tekst(120, 196, 'lang', { b: 1, k: GOED });
  }
});

export const bocht = maak({
  duur: 18000, hoogte: 206, naam: 'Een auto van achteren gezien in een bocht naar links. De auto helt naar rechts. Het buitenste wiel staat door de ophanging toch rechtop.',
  teksten: ['Je kijkt van achteren tegen een auto. Hij rijdt rechtuit en staat recht.', 'In een bocht naar links helt de auto naar rechts, naar buiten.', 'Zat het rechterwiel vast aan de auto, dan ging het mee scheef staan. Het zou op zijn rand rijden.', 'De ophanging zet de bovenkant van dat wiel naar binnen. Het staat weer plat op de weg en houdt grip.'],
  teken(p, k) {
    const h = 9 * k(1), w = h * k(2) * (1 - k(3)); let s = lijn(10, 166, 350, 166, INKT, 4);
    const band = (x, a) => draai(a, x, 166, vlak(x - 13, 110, 26, 55, INKT, 7) + vlak(x - 7, 116, 14, 43, VAK, 4, VAK, 0));
    s += band(108, 0) + band(252, w) + draai(h, 180, 140, `<path d="M112 142V96Q114 88 124 84L142 40H218L236 84Q246 88 248 96V142Z" fill="${VAK}" stroke="${INKT}" stroke-width="3" stroke-linejoin="round"/><path d="M137 82L150 50H210L223 82Z" fill="#fff" stroke="${INKT}" stroke-width="2"/>` + vlak(118, 98, 20, 12, FOUT, 3) + vlak(222, 98, 20, 12, FOUT, 3));
    if (h > 1) s += pijl(276, 50, 50, 14, HEET, 5) + tekst(306, 40, 'helt', { b: 1, k: HEET });
    if (w > 3) s += tekst(262, 192, 'rijdt op de rand', { b: 1, k: FOUT }) ; if (k(3) > .8) s += tekst(272, 192, 'staat plat', { b: 1, k: GOED });
    return s + tekst(66, 40, h > 1 ? '← bocht' : 'rechtuit', { b: 1 });
  }
});

export const bus = maak({
  duur: 17000, hoogte: 206, naam: 'Iemand staat in een bus. De bus remt en de persoon helt naar voren. Met gebogen knieën gaat het beter.',
  teksten: ['De bus rijdt met vaste snelheid. Je staat gewoon rechtop.', 'De bus remt. Je voeten remmen mee, maar je bovenlijf gaat door. Je helt naar voren.', 'Je tenen dragen nu bijna alles en je hakken bijna niets.', 'Een auto doet hetzelfde. De voorwielen zijn de tenen, de achterwielen de hakken.'],
  teken(p, k) {
    const a = k(3), h = 17 * k(1) + 1.5 * Math.sin(p * 12) * (k(1) - k(2)), x = 180;
    let s = schijn(1 - a, vlak(40, 20, 280, 150, '#fff', 14, INKT, 3) + [58, 130, 250].map(q => vlak(q, 36, 52, 46, '#dbe9f0', 5, INKT, 1.5)).join('') + lijn(40, 160, 320, 160, INKT, 5) + rond(90, 178, 15, INKT) + rond(270, 178, 15, INKT) + draai(h, x + 7, 158, mens(x, 158)));
    if (k(1) > .1 && a < .9) s += schijn(1 - a, pijl(312, 194, -56, 0, HEET, 6) + tekst(238, 199, 'remmen', { a: 'end', b: 1, k: DONKER }));
    if (k(2) > .1 && a < .9) s += schijn(k(2) * (1 - a), pijl(x + 24, 158, 0, -50, GOED, 7) + pijl(x - 24, 158, 0, -13, GOED, 5) + tekst(x + 36, 128, 'tenen', { a: 'start', b: 1, k: GOED }) + tekst(x - 34, 150, 'hakken', { a: 'end', b: 1, k: GOED }));
    return s + schijn(a, lijn(30, 160, 330, 160, INKT, 4) + zet(180, 160, draai(4, 0, 0, auto(0, 0, 0)), 1.6) + pijl(278, 160, 0, -88, GOED, 7) + pijl(82, 160, 0, -34, GOED, 7) + tekst(278, 58, 'voor: veel', { b: 1, k: GOED }) + tekst(62, 112, 'achter: weinig', { b: 1, k: GOED }));
  }
});

export const grens = maak({
  duur: 17000, hoogte: 200, naam: 'Iemand op ijs duwt tegen een doos. Zacht duwen lukt. Bij hard duwen glijden de voeten weg.',
  teksten: ['Je staat op glad ijs en wilt een doos wegduwen.', 'Je duwt zacht. Je schoenen houden het nog net. De doos schuift.', 'Je duwt harder. Nu glijden je voeten weg. De doos krijgt geen extra duw.', 'Bij de band is het net zo. De weg geeft nooit meer kracht dan de grip toelaat.'],
  teken(p, k) {
    const d = 26 * k(1) + 8 * k(2), v = 46 * k(2), b = k(3); let s = schijn(1 - b, vlak(10, 160, 340, 26, '#cfe8f3', 0, KOUD, 2) + vlak(206 + d, 96, 66, 64, HOUT, 3) + draai(12 + 26 * k(2), 176 + d - v * .3, 90, mens(168 + d - v * .3, 158, lijn(170 + d - v * .3, 98, 204 + d - v * .1, 108, INKT, 7))));
    if (k(1) > .2 && b < .9) s += schijn(1 - b, pijl(280 + d, 128, 34, 0, GOED, 6)); if (k(2) > .3 && b < .9) s += schijn(1 - b, pijl(136, 176, -56, 0, FOUT, 6) + tekst(90, 150, 'glijdt weg', { b: 1, k: FOUT }));
    return s + schijn(b, lijn(24, 166, 336, 166, INKT, 4) + wiel(110, 116, 48, 40) + pijl(150, 176, -80, 0, GOED, 7) + tekst(110, 196, 'kracht van de weg', { b: 1, k: GOED }) + vlak(206, 60, 120, 24, '#fff', 4) + vlak(206, 60, 120, 24, HEET, 4) + lijn(326, 48, 326, 96, FOUT, 5) + tekst(266, 116, 'grip: tot hier', { b: 1, k: FOUT }));
  }
});

/** Remweg in tegels: n keer zo snel geeft n × n tegels. */
export const tegels = n => n * n;
export const remtegels = maak({
  duur: 17000, hoogte: 206, naam: 'De remweg in tegels: één tegel bij 1 keer de snelheid, vier bij 2 keer en negen bij 3 keer.',
  teksten: ['Een auto rijdt langzaam. Zijn remweg is één tegel lang.', 'Twee keer zo snel. Het remmen duurt dan twee keer zo lang, en je rijdt gemiddeld ook twee keer zo hard. Dat zijn vier tegels.', 'Drie keer zo snel. Drie keer zo lang en drie keer zo hard: negen tegels.', 'De reactieafstand groeit minder hard. Die is alleen drie keer zo lang bij drie keer zo snel.'],
  teken(p, k) {
    const rij = (y, n, u, naam) => schijn(u, tekst(16, y + 19, naam, { a: 'start', b: 1 }) + Array.from({ length: tegels(n) }, (_, i) => i / tegels(n) < u ? vlak(66 + i * 30, y, 28, 26, HEET, 3) : '').join('') + tekst(66 + tegels(n) * 30 + 8 - (n === 3 ? 30 : 0), y + (n === 3 ? 45 : 19), String(tegels(n)), { a: n === 3 ? 'middle' : 'start', b: 1, s: 17 }));
    return rij(14, 1, 1, '1 ×') + rij(56, 2, k(1), '2 ×') + rij(98, 3, k(2), '3 ×') + schijn(k(3), tekst(16, 188, 'Reactie:', { a: 'start', b: 1 }) + [0, 1, 2].map(i => vlak(84 + i * 30, 170, 28, 26, KOUD, 3)).join('') + tekst(184, 188, '3 bij 3 × zo snel', { a: 'start', b: 1 }));
  }
});

export const dozen = maak({
  duur: 16000, hoogte: 206, naam: 'Een hoge smalle doos en een lage brede doos. Er wordt even hard aan getrokken. De hoge doos kantelt.',
  teksten: ['Twee dozen zijn even zwaar. De ene is hoog en smal, de andere laag en breed. De stip is het zwaartepunt.', 'Je trekt aan allebei even hard opzij.', 'De hoge doos kantelt over zijn rand. De lage doos blijft staan.', 'Ook een auto met een hoog zwaartepunt en een smal spoor kantelt eerder.'],
  teken(p, k) {
    const h = 24 * k(2); let s = lijn(16, 168, 344, 168, INKT, 4) + draai(h, 122, 168, vlak(70, 48, 52, 120, HOUT, 3) + rond(96, 108, 6, FOUT)) + vlak(226, 112, 110, 56, HOUT, 3) + rond(281, 140, 6, FOUT);
    if (k(1) > .1) s += schijn(k(1), pijl(100 + 46 * k(2), 108, 62, 0, HEET, 6) + pijl(288, 140, 62, 0, HEET, 6));
    s += tekst(96, 192, 'hoog en smal', { b: 1 }) + tekst(281, 192, 'laag en breed', { b: 1 });
    return s + schijn(k(3), tekst(120, 28, 'kantelt', { b: 1, k: FOUT, s: 17 }) + tekst(281, 96, 'blijft staan', { b: 1, k: GOED, s: 17 }));
  }
});

registreer({ 'auto-bus': bus, 'auto-grens': grens, 'auto-tegels': remtegels, 'auto-dozen': dozen, 'auto-lijmtang': lijmtang, 'auto-deur': deur, 'auto-bezem': bezem, 'auto-slip': slip, 'auto-knijpen': knijpen, 'auto-grind': grind, 'auto-gieren': gieren, 'auto-kano': kano, 'auto-portie': portie, 'auto-kast': kast, 'auto-torsie': torsie, 'auto-dempen': dempen, 'auto-schommel': schommel, 'auto-bogen': bogen, 'auto-bocht': bocht });
