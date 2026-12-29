/* Animaties bij de hulpknoppen van Gelijkrichten, PWM en omvormers (issue #2276, ronde 20), naast uitleganimaties.js: converters, frequentieregelaar,
   ster-driehoekaanloop en gatelading. Alleen het rekenen en tekenen. Getest in bronnen/tests/uitleghulp-techniek-ronde-20.test.mjs. */
import { INKT, VAK, ZACHT, TWEE, DONKER, WATER, klem, f1, komma, tekst, lijn, vlak, rond, pijl, maat, popje, maak, thermometer, registreer } from '../mechanismenlab/animatiebasis.js';
import { HEET, KOUD, GOED, FOUT, HOUT, op, schijn, draai, pad, plek, stroom, golf, water, tandwiel, wiel, vat, strooi } from '../mechanismenlab/animatiedelen.js';

export const draaimolen = maak({
  duur: 16000, hoogte: 200, naam: 'Een draaimolen met een kind erop. Tijdens het duwen gaat hij sneller draaien. Daarna draait hij door op die vaart.',
  teksten: ['Een draaimolen draait langzaam. Er zit iemand op.', 'Je duwt. De molen neemt je mee en gaat ook steeds sneller draaien.', 'Je hebt dus twee dingen gedaan: iemand rondgedraaid en vaart opgeslagen.', 'Laat los. De molen draait nog door op de opgeslagen vaart. Zo werkt de spoel in de buck.'],
  teken(p, k) {
    const v = op([.25, .6, 1, .7], k), a = p * 300 + 90 * Math.max(0, p - 1), duw = p > .5 && p < 2.5; let s = `<ellipse cx="150" cy="118" rx="112" ry="38" fill="${ZACHT}" stroke="${INKT}" stroke-width="4"/>` + [0, 60, 120, 180, 240, 300].map(q => { const r = (q + a) * Math.PI / 180; return lijn(150, 118, 150 + 106 * Math.cos(r), 118 + 34 * Math.sin(r), VAK, 2.5); }).join('') + lijn(150, 118, 150, 70, INKT, 6);
    const r = (a + 30) * Math.PI / 180; s += popje(150 + 80 * Math.cos(r), 118 + 20 * Math.sin(r), .55);
    if (duw) s += pijl(20, 154, 52, 20, HEET, 7) + tekst(20, 144, 'duw', { b: 1, k: HEET });
    s += vlak(300, 40, 28, 100, '#fff', 0, VAK, 1.5) + vlak(300, 40 + 100 * (1 - v), 28, 100 * v, KOUD, 0) + tekst(314, 160, 'vaart', { b: 1 });
    return s + tekst(190, 188, duw ? 'duwen: vaart opslaan' : p > 2.5 ? 'los: vaart afgeven' : 'draait langzaam', { b: 1, k: DONKER });
  }
});

export const verspringer = maak({
  duur: 16000, hoogte: 200, naam: 'Een verspringer neemt eerst een aanloop. Daarna komt hij veel verder dan vanuit stilstand.',
  teksten: ['Vanuit stilstand springt iemand niet ver.', 'Neem eerst een aanloop. Je komt nog niet over de sloot, je verzamelt alleen vaart.', 'Pas bij de afzet gebruik je de vaart. Nu kom je wel over de sloot.', 'Bij een boost is de schakelaar eerst dicht: de spoel neemt een aanloop. De uitgang moet even wachten.'],
  teken(p, k) {
    const f = Math.round(p); let s = lijn(6, 150, 210, 150, INKT, 5) + lijn(290, 150, 354, 150, INKT, 5) + vlak(210, 152, 80, 26, WATER, 0, WATER, 0) + lijn(210, 150, 210, 178, INKT, 5) + lijn(290, 150, 290, 178, INKT, 5);
    let x, y = 148; if (p < .5) { x = 196; s += `<path d="M200 146Q222 112 242 156" fill="none" stroke="${FOUT}" stroke-width="3" stroke-dasharray="6 5"/>`; } else if (p < 1.5) { const u = klem((p - .5)); x = 26 + 150 * u; } else if (p < 2.5) { const u = klem((p - 1.5) * 1.6); x = 196 + 126 * u; y = 148 - 150 * u * (1 - u); s += `<path d="M196 146Q259 72 322 146" fill="none" stroke="${GOED}" stroke-width="3" stroke-dasharray="6 5"/>`; } else x = 176;
    s += popje(x, y, .72) + (f === 1 || f === 3 ? pijl(40, 60, 110, 0, HEET, 6) + tekst(94, 46, 'aanloop: vaart opslaan', { b: 1, k: HEET }) : '');
    return s + tekst(250, 196, 'sloot', { b: 1 }) + (f === 3 ? tekst(290, 34, 'uitgang wacht', { b: 1 }) : f === 2 ? tekst(290, 34, 'eroverheen!', { b: 1, k: GOED }) : f === 0 ? tekst(270, 90, 'te kort', { b: 1, k: FOUT }) : '');
  }
});

export const waterram = maak({
  duur: 16000, hoogte: 214, naam: 'Water uit een lage bak krijgt vaart in een buis. Als de klep dichtslaat, komt een deel hoger uit dan de bak.',
  teksten: ['Water stroomt uit een bak door een lange buis en loopt weg. Het krijgt vaart.', 'De klep slaat dicht. Het water wil door en kan alleen nog omhoog.', 'Een deel komt in een vat dat hoger staat dan de bak waar het vandaan kwam.', 'De boost doet dit met stroom. Zo wordt de spanning hoger dan die van de bron.'],
  teken(p, k) {
    const f = Math.round(p), dicht = f > 0, vol = op([.15, .3, .7, .7], k), loop = [[60, 104], [60, 172], [200, 186], [286, 186]], om = [[60, 104], [60, 172], [196, 186], [240, 186], [240, 44], [266, 44]];
    let s = vat(18, 112, 84, 44, .85) + pad(loop, INKT, 22) + pad([[240, 186], [240, 40], [268, 40]], INKT, 20) + pad(loop, WATER, 15) + pad([[240, 186], [240, 40], [270, 40]], dicht ? WATER : '#fff', 13) + vat(262, 92, 76, 44, vol);
    s += dicht ? stroom(om, 14, p * 1.5, '#fff', 4) : stroom([...loop, [292, 210]], 12, p * 1.6, '#fff', 4); s += lijn(284, dicht ? 176 : 160, 284, dicht ? 196 : 172, FOUT, 8) + (dicht ? '' : lijn(292, 188, 292, 210, WATER, 9));
    s += lijn(18, 75, 350, 75, VAK, 1.5, ' stroke-dasharray="6 6"') + tekst(60, 60, f === 3 ? 'bron' : 'bak', { b: 1 }) + tekst(320, 40, f === 3 ? 'uitgang' : 'hoger vat', { b: 1, k: DONKER });
    return s + tekst(304, 150, dicht ? 'klep dicht' : 'klep open', { a: 'middle', s: 14, b: 1, k: dicht ? FOUT : INKT });
  }
});

export const wegpompen = maak({
  duur: 16000, hoogte: 210, naam: 'Een zwaar wiel wordt op gang gebracht. Daarna schept het water uit een bak, zodat het peil onder de nullijn zakt.',
  teksten: ['Een zwaar wiel staat stil. Rechts staat het water precies op de nullijn.', 'Eerst brengt de bron het wiel op gang. Aan het water verandert nog niets.', 'Koppel de bron los en zet het wiel aan de pomp. Die haalt water uit de bak.', 'Het peil staat nu onder nul. Zo krijgt de uitgang een negatieve spanning.'],
  teken(p, k) {
    const f = Math.round(p), z = op([0, 0, 24, 46], k), a = f === 0 ? 0 : (p - .5) * 420; let s = wiel(120, 92, 50, a, ZACHT, 3) + tekst(120, 164, 'zwaar wiel (spoel)', { b: 1 });
    s += (f === 1 ? pijl(16, 62, 52, 0, HEET, 8) + tekst(38, 44, 'bron', { b: 1, k: HEET }) : tekst(38, 44, 'bron los', { b: 1 }));
    s += water(226, 88 + z, 100, 90 - z) + pad([[226, 56], [226, 178], [326, 178], [326, 56]], INKT, 5) + lijn(212, 88, 350, 88, FOUT, 2.5, ' stroke-dasharray="7 5"') + tekst(350, 80, '0', { b: 1, k: FOUT });
    if (f >= 2) s += lijn(170, 92, 196, 92, INKT, 6) + pad([[252, 160], [252, 30], [200, 30], [200, 190]], INKT, 14) + pad([[252, 160], [252, 30], [200, 30], [200, 190]], WATER, 8) + stroom([[252, 160], [252, 30], [200, 30], [200, 204]], 10, p * 1.5, '#fff', 3) + rond(200, 92, 12, TWEE);
    return s + tekst(286, 200, f === 3 ? 'onder nul' : f === 2 ? 'peil zakt' : 'peil op nul', { b: 1, k: f > 1 ? VAK : INKT });
  }
});

export const sluis = maak({
  duur: 16000, hoogte: 200, naam: 'Een schip in een sluis. Eerst is de ene deur open, daarna de andere. Nooit allebei.',
  teksten: ['Een schip wil door de sluis. De linkerdeur gaat open.', 'Het schip vaart de kolk in, van links naar rechts.', 'De linkerdeur gaat dicht. Pas daarna gaat de rechterdeur open.', 'Het schip vaart verder, nog steeds naar rechts. Zo geeft de spoel energie door van bron naar uitgang.'],
  teken(p, k) {
    const x = op([60, 180, 180, 300], k), L = p < 1.55, R = p > 1.75, f = Math.round(p); let s = water(4, 96, 352, 60) + vlak(4, 156, 352, 14, HOUT, 0) + lijn(116, 60, 116, 156, VAK, 4) + lijn(244, 60, 244, 156, VAK, 4);
    s += lijn(116, L ? 50 : 74, 116, L ? 70 : 156, L ? GOED : FOUT, 10) + lijn(244, R ? 50 : 74, 244, R ? 70 : 156, R ? GOED : FOUT, 10);
    s += pad([[x - 40, 88], [x + 44, 88], [x + 30, 114], [x - 32, 114]], INKT, 3, FOUT, true) + vlak(x - 28, 70, 26, 18, '#fff', 2);
    return s + tekst(56, 190, f === 3 ? 'bron' : 'links', { b: 1 }) + tekst(180, 190, f === 3 ? 'spoel' : 'kolk', { b: 1 }) + tekst(304, 190, f === 3 ? 'uitgang' : 'rechts', { b: 1 }) + tekst(116, 40, L ? 'open' : 'dicht', { b: 1, k: L ? GOED : FOUT }) + tekst(244, 40, R ? 'open' : 'dicht', { b: 1, k: R ? GOED : FOUT });
  }
});

/** Sinus-PWM: is de sinus op moment t (0 tot 1) hoger dan de driehoek, dan is de bovenste schakelaar aan. */
export const DRAAG = 9, driehoek = t => 1 - 4 * Math.abs(((t * DRAAG + .25) % 1) - .5), sinus = t => .8 * Math.sin(2 * Math.PI * t), aan = t => sinus(t) > driehoek(t);
export const vergelijken = maak({
  duur: 18000, hoogte: 214, naam: 'Een sinus en een snelle driehoekgolf. Waar de sinus hoger is, komt een puls. Bij de top van de sinus zijn de pulsen breed.',
  teksten: ['De regelaar wil een sinus maken. Maar een schakelaar kan alleen aan of uit.', 'Daarom legt hij er een snelle driehoekgolf overheen.', 'Is de sinus hoger, dan gaat de schakelaar aan. Is hij lager, dan gaat hij uit.', 'Bij de top zijn de pulsen breed, bij het dal smal. Gemiddeld volgt dat de sinus.'],
  teken(p, k) {
    const X = t => 24 + 312 * t, Y = v => 66 - 44 * v, N = 540, u = k(2) >= .98 ? 1 : k(2); const sp = [], dp = [], q = []; for (let i = 0; i <= N; i++) { const t = i / N; sp.push([X(t), Y(sinus(t))]); dp.push([X(t), Y(driehoek(t))]); if (t <= u) { const v = aan(t) ? 148 : 188; if (q.length && q.at(-1)[1] !== v) q.push([X(t), q.at(-1)[1]]); q.push([X(t), v]); } }
    let s = lijn(24, 66, 336, 66, VAK, 1.2) + schijn(k(1), pad(dp, HEET, 2)) + pad(sp, KOUD, 4.5);
    if (u > .02) s += `<path d="M${X(0)} 188L${q.map(([x, y]) => f1(x) + ' ' + f1(y)).join('L')}L${f1(q.at(-1)[0])} 188Z" fill="${TWEE}" opacity=".55"/>` + pad(q, INKT, 2.5) + tekst(14, 140, 'aan', { a: 'start', s: 14, b: 1 });
    if (p > 2.6) s += tekst(102, 206, 'breed', { b: 1, k: DONKER }) + tekst(258, 206, 'smal', { b: 1, k: DONKER });
    return s;
  }
});

export const liften = maak({
  duur: 16000, hoogte: 206, naam: 'Drie liften U, V en W. Staan ze op dezelfde verdieping, dan is er geen hoogteverschil, ook niet als ze alle drie boven zijn.',
  teksten: ['Drie liften zijn de fasen U, V en W. Boven is plus, beneden is min.', 'U staat boven, V en W beneden. Tussen U en V is er verschil, dus spanning.', 'Alle drie beneden. Er is geen verschil, dus de lijnspanning is nul.', 'Alle drie boven geeft ook geen verschil. Het gaat om het verschil, niet om de hoogte.'],
  teken(p, k) {
    const h = [op([.5, 1, 0, 1], k), op([.5, 0, 0, 1], k), op([.5, 0, 0, 1], k)], Y = u => 132 - 88 * u; let s = lijn(20, 164, 300, 164, KOUD, 4) + lijn(20, 38, 300, 38, HEET, 4) + tekst(306, 43, 'plus', { a: 'start', b: 1, k: HEET }) + tekst(306, 169, 'min', { a: 'start', b: 1, k: VAK });
    ['U', 'V', 'W'].forEach((n, i) => { const x = 60 + i * 100; s += lijn(x - 22, 38, x - 22, 164, VAK, 2) + lijn(x + 22, 38, x + 22, 164, VAK, 2) + vlak(x - 19, Y(h[i]) - 2, 38, 32, TWEE, 3) + tekst(x, Y(h[i]) + 20, n, { b: 1, s: 18 }); });
    if (h[0] - h[1] > .3) s += pijl(110, Y(h[1]) + 14, 0, Y(h[0]) - Y(h[1]), FOUT, 5); const f = Math.round(p);
    return s + (f ? tekst(160, 194, f === 1 ? 'U − V: wel spanning' : 'U − V: 0 V', { b: 1, k: f === 1 ? FOUT : GOED }) : '');
  }
});

/** Slip als deel van het veldtoerental. */
export const slip = (veld, rotor) => (veld - rotor) / veld;
export const achterna = maak({
  duur: 18000, hoogte: 210, naam: 'Twee lopers op een ronde baan. Het veld loopt voorop, de rotor blijft steeds iets verder achter.',
  teksten: ['Twee lopers starten samen op een ronde baan: het veld en de rotor.', 'Het veld is sneller. De rotor raakt een stukje achter.', 'Na 10 rondes van het veld heeft de rotor er 9 gelopen. De slip is dan 10%.', 'Dat achterblijven is nodig. Liepen ze gelijk, dan voelde de rotor geen veranderend veld en geen kracht.'],
  teken(p, k) {
    const f = Math.round(p), rv = op([0, 1, 10, 10], k), rr = rv * .9, L = (r, R) => { const a = r * 2 * Math.PI - Math.PI / 2; return [112 + R * Math.cos(a), 100 + R * Math.sin(a)]; }, [vx, vy] = L(rv, 74), [rx, ry] = L(rr, 52);
    let s = rond(112, 100, 88, ZACHT, INKT, 3) + rond(112, 100, 63, ZACHT, '#fff', 2) + rond(112, 100, 40, '#fff', INKT, 3) + lijn(112, 14, 112, 60, INKT, 3) + rond(vx, vy, 11, HEET) + rond(rx, ry, 11, KOUD) + tekst(112, 106, 'baan', { b: 1 });
    s += rond(226, 50, 9, HEET) + tekst(242, 55, `veld: ${komma(Math.round(rv * 10) / 10)}`, { a: 'start', b: 1 }) + rond(226, 86, 9, KOUD) + tekst(242, 91, `rotor: ${komma(Math.round(rr * 10) / 10)}`, { a: 'start', b: 1 });
    return s + (f >= 2 ? tekst(280, 140, `slip ${Math.round(slip(10, 9) * 100)}%`, { b: 1, s: 20, k: DONKER }) : '') + (f === 3 ? tekst(280, 172, 'slip geeft kracht', { b: 1, k: GOED }) : '');
  }
});

/** Hoogte van de weg: een lange heuvel met korte hobbels. */
export const heuvel = x => 20 * Math.sin(2 * Math.PI * x / 300), hobbel = x => 5 * Math.sin(2 * Math.PI * x / 17);
export const vering = maak({
  duur: 16000, hoogte: 200, naam: 'Een auto met goede vering rijdt over een heuvel met hobbels. De wielen volgen elke hobbel, de carrosserie volgt alleen de heuvel.',
  teksten: ['Een weg gaat langzaam op en neer. Er zitten ook kleine hobbels in.', 'De wielen volgen elke hobbel.', 'De vering vangt de snelle hobbels op. De auto zelf volgt alleen de heuvel.', 'Het filter doet dat ook. De snelle pulsen verdwijnen, de langzame golf blijft over.'],
  teken(p, k) {
    const W = x => 126 - heuvel(x) - hobbel(x), G = x => 126 - heuvel(x), x = op([60, 130, 220, 300], k), pts = [], gl = []; for (let i = 0; i <= 350; i += 1.5) { pts.push([i + 5, W(i + 5)]); if (i + 5 <= x) gl.push([i + 5, G(i + 5) - 44]); }
    let s = pad([[5, 186], ...pts, [355, 186]], INKT, 3, HOUT, true) + schijn(k(2), gl.length > 1 ? pad(gl, GOED, 4) : ''); const h = -Math.atan2(heuvel(x + 20) - heuvel(x - 20), 40) * 180 / Math.PI, yb = G(x) - 30;
    for (const d of [-20, 20]) s += lijn(x + d, yb, x + d, W(x + d) - 10, INKT, 3) + rond(x + d, W(x + d) - 10, 9, '#fff', INKT, 4);
    s += draai(h, x, yb, `<path d="M${f1(x - 34)} ${f1(yb + 4)}V${f1(yb - 10)}L${f1(x - 16)} ${f1(yb - 26)}H${f1(x + 10)}L${f1(x + 22)} ${f1(yb - 12)}L${f1(x + 34)} ${f1(yb - 8)}V${f1(yb + 4)}Z" fill="${VAK}" stroke="${INKT}" stroke-width="2.5"/>`);
    return s + schijn(k(3), tekst(130, 26, 'gladde lijn = gefilterd', { b: 1, k: GOED })) + (p < 2.5 ? tekst(180, 180, 'hobbels = snelle pulsen', { b: 1 }) : tekst(180, 180, 'heuvel = langzame golf', { b: 1 }));
  }
});

export const STERSPANNING = 400 / Math.sqrt(3);
export const midden = maak({
  duur: 16000, hoogte: 214, naam: 'Een driehoek met lijnen L1, L2 en L3 op de hoeken. Van hoek naar hoek is 400 volt, van hoek naar het midden 231 volt.',
  teksten: ['Zet de drie lijnen op de hoeken van een driehoek. De afstand is de spanning.', 'Van hoek naar hoek staat 400 V. In driehoek krijgt elke wikkeling die hele spanning.', 'Van een hoek naar het midden is korter: 231 V. Dat krijgt een wikkeling in ster.', 'De korte weg is √3 keer zo klein. 400 gedeeld door 1,73 is 231.'],
  teken(p, k) {
    const P = [[130, 30], [48, 172], [212, 172]], M = [130, 172 - 142 / 3], f = Math.round(p); let s = pad(P, VAK, 1.5, 'none', true);
    s += schijn(op([0, 1, .25, .25], k), pad(P, HEET, 8, 'none', true)) + schijn(k(2), P.map(q => lijn(q[0], q[1], M[0], M[1], KOUD, 8)).join('') + rond(M[0], M[1], 7, INKT));
    P.forEach((q, i) => { s += rond(q[0], q[1], 16, '#fff', INKT, 3) + tekst(q[0], q[1] + 5, 'L' + (i + 1), { s: 14, b: 1 }); });
    return s + schijn(k(1), tekst(290, 60, 'driehoek', { b: 1, k: HEET }) + tekst(290, 82, '400 V', { b: 1, s: 19 })) + schijn(k(2), tekst(290, 122, 'ster', { b: 1, k: VAK }) + tekst(290, 144, `${Math.round(STERSPANNING)} V`, { b: 1, s: 19 })) + (f === 3 ? tekst(290, 184, '400 : √3 ≈ 231', { b: 1, k: DONKER }) : '');
  }
});

export const schakelen = maak({
  duur: 16000, hoogte: 200, naam: 'Een fietser start in een zware of een lichte versnelling. Schakelen als je al rijdt, kost veel minder moeite.',
  teksten: ['Je staat stil in de zwaarste versnelling. Wegrijden kost heel veel kracht.', 'Begin in een lichte versnelling. Je komt rustig op gang.', 'Je rijdt al. Schakel nu pas naar de zware versnelling.', 'De kracht blijft redelijk. Zo is de stroom bij omschakelen meestal lager dan bij direct starten.'],
  teken(p, k) {
    const f = Math.round(p), kr = op([1, .33, .33, .5], k), v = op([0, .4, .7, 1], k), a = p * 500 * v; let s = lijn(6, 156, 246, 156, VAK, 4) + Array.from({ length: 5 }, (_, i) => { const q = ((i * 52 - p * 260 * v) % 260 + 260) % 260; return q < 232 ? lijn(q, 166, q + 16, 166, VAK, 3) : ''; }).join('');
    const licht = f === 1; s += wiel(66, 122, 32, a, '#fff', 4) + tandwiel(66, 122, licht ? 17 : 10, licht ? 14 : 9, a, TWEE) + tandwiel(176, 122, 22, 18, a * (licht ? .77 : .45), TWEE) + lijn(66, 122 - (licht ? 19 : 12), 176, 98, INKT, 3) + lijn(66, 122 + (licht ? 19 : 12), 176, 146, INKT, 3) + draai(a * (licht ? .77 : .45), 176, 122, lijn(176, 122, 176, 84, INKT, 6) + rond(176, 82, 6, FOUT));
    s += vlak(280, 34, 30, 110, '#fff', 0, VAK, 1.5) + vlak(280, 34 + 110 * (1 - kr), 30, 110 * kr, kr > .8 ? FOUT : HEET, 0) + tekst(295, 166, 'kracht', { b: 1 }) + tekst(295, 184, '(stroom)', { s: 14 });
    return s + tekst(122, 40, ['stilstand + zwaar', 'licht starten', 'nu schakelen', 'zwaar, maar al op gang'][f], { b: 1, k: f ? INKT : FOUT }) + tekst(122, 62, ['driehoek direct', 'ster', 'omschakelen', 'driehoek'][f], { k: DONKER, b: 1 });
  }
});

export const tegels = maak({
  duur: 16000, hoogte: 210, naam: 'Twee vierkanten. De zijde van het grote is 1,73 keer zo lang, de oppervlakte is drie keer zo groot.',
  teksten: ['Dit vierkant hoort bij ster. De zijde is de spanning.', 'In driehoek is de spanning √3 keer zo groot. De zijde wordt 1,73 keer zo lang.', 'De oppervlakte is zijde maal zijde: 1,73 × 1,73 = 3. Er passen drie kleine vierkanten in.', 'De oppervlakte is het koppel. In driehoek is het dus drie keer zo groot als in ster.'],
  teken(p, k) {
    const a = 70, b = a * op([1, Math.sqrt(3), Math.sqrt(3), Math.sqrt(3)], k), y = 162, f = Math.round(p); let s = vlak(44, y - a, a, a, KOUD, 0, INKT, 3) + tekst(79, y + 20, 'ster', { b: 1 });
    s += schijn(k(1), vlak(180, y - b, b, b, TWEE, 0, INKT, 3) + tekst(180 + b / 2, y + 20, 'driehoek', { b: 1 })) + tekst(79, y - a - 8, '1', { b: 1 }) + schijn(k(1), tekst(180 + b / 2, y - b - 8, '1,73', { b: 1 }));
    if (k(2) > .05) s += [1, 2].map(i => lijn(180, y - b * i / 3, 180 + b * k(2), y - b * i / 3, INKT, 2.5)).join('') + [0, 1, 2].map(i => schijn(k(2), tekst(180 + b / 2, y - b * (i + .5) / 3 + 5, f === 3 ? 'koppel 1' : 'opp. 1', { b: 1 }))).join('') + schijn(k(2), tekst(79, y - a / 2 + 5, f === 3 ? 'koppel 1' : 'opp. 1', { b: 1, s: 14 }));
    return s + tekst(180, 204, f === 3 ? '1 tegen 3' : f === 2 ? 'even grote stukken: 1 tegen 3' : 'zijde = spanning', { b: 1, k: DONKER });
  }
});

export const laden = maak({
  duur: 16000, hoogte: 206, naam: 'Op de gate komt steeds meer plus. Onder de isolatie verzamelen zich elektronen, tot er een doorgaand kanaal is.',
  teksten: ['De gate is nog leeg. Tussen source en drain zit geen verbinding.', 'De stuurschakeling brengt plus naar de gate. Onder de isolatie komen de eerste elektronen.', 'Meer plus trekt meer elektronen aan. Het kanaal loopt nu helemaal door.', 'De stroom loopt van drain naar source. Door de isolatie zelf gaat niets.'],
  teken(p, k) {
    const n = Math.round(op([0, 5, 14, 14], k)), f = Math.round(p); let s = vlak(40, 110, 280, 64, '#e2f1f9', 0) + vlak(40, 110, 64, 36, KOUD, 0) + vlak(256, 110, 64, 36, KOUD, 0) + vlak(100, 96, 160, 13, '#f6e3a1', 0) + vlak(100, 62, 160, 34, VAK, 2) + lijn(180, 62, 180, 24, INKT, 4);
    s += Array.from({ length: n }, (_, i) => { const j = (i * 5) % 14; return tekst(112 + j * 10.4, 85, '+', { b: 1, k: '#fff', s: 18 }) + rond(112 + j * 10.4, 117, 5, KOUD, INKT, 1.2); }).join('');
    if (f === 1 || (p > 1.5 && p < 1.95)) s += pijl(196, 22, 0, 32, TWEE, 6); s += tekst(170, 26, 'gate', { a: 'end', b: 1 }) + tekst(72, 133, 'source', { s: 14, b: 1 }) + tekst(288, 133, 'drain', { s: 14, b: 1 }) + tekst(268, 104, 'isolatie', { a: 'start', s: 14, b: 1, k: DONKER });
    return s + (f === 3 ? pijl(240, 154, -120, 0, HEET, 6) : '') + tekst(180, 196, f === 0 ? 'geen kanaal' : f === 1 ? 'kanaal begint' : f === 2 ? 'kanaal klaar' : 'stroom loopt', { b: 1, k: f === 0 ? FOUT : f > 1 ? GOED : INKT });
  }
});

/** Geleidingsverlies in watt bij stroom I en weerstand R. */
export const verlies = (I, R) => I * I * R;
export const blokjes = maak({
  duur: 16000, hoogte: 206, naam: 'Bij twee keer zo veel stroom is er vier keer zo veel warmte. Dat zie je aan een vierkant van blokjes.',
  teksten: ['Er loopt 1 A door een weerstand van 0,1 Ω. Dat geeft één blokje warmte: 0,1 W.', 'Verdubbel de stroom. Het vierkant wordt twee blokjes breed.', 'De spanning over de weerstand verdubbelt ook. Het vierkant wordt ook twee blokjes hoog.', 'Samen vier blokjes: 0,4 W. Twee keer de stroom is dus vier keer de warmte.'],
  teken(p, k) {
    const f = Math.round(p), a = 58; let s = ''; const B = (i, j, u) => schijn(u, vlak(96 + i * a, 150 - (j + 1) * a, a - 4, a - 4, HEET, 3)); s += B(0, 0, 1) + B(1, 0, k(1)) + B(0, 1, k(2)) + B(1, 1, k(2));
    s += lijn(88, 154, 240, 154, INKT, 3) + lijn(88, 28, 88, 154, INKT, 3) + tekst(150, 178, `stroom: ${f ? 2 : 1} A`, { b: 1 }) + draai(-90, 74, 92, tekst(74, 92, 'spanning', { b: 1 }));
    return s + (f === 0 ? tekst(290, 90, `${komma(verlies(1, .1))} W`, { b: 1, s: 22 }) : f === 3 ? tekst(290, 90, `${komma(verlies(2, .1))} W`, { b: 1, s: 22, k: FOUT }) + tekst(290, 114, '4 × zo veel', { b: 1 }) : '');
  }
});

export const estafette = maak({
  duur: 16000, hoogte: 200, naam: 'Twee lopers geven het stokje door. De stroom gaat zo van de MOSFET over naar de diode, terwijl de som gelijk blijft.',
  teksten: ['Een loper draagt het stokje. Dat is de spoelstroom, die nu door de MOSFET gaat.', 'De tweede loper rent al mee. Het stokje gaat van hand naar hand.', 'De diode neemt het over. De MOSFET krijgt steeds minder stroom.', 'Het stokje is nooit gevallen. De spoelstroom liep de hele tijd door.'],
  teken(p, k) {
    const u = op([0, .3, .75, 1], k), x = op([70, 150, 176, 160], k), y = op([128, 186, 222, 296], k); let s = lijn(6, 118, 354, 118, VAK, 4) + popje(x, 117, .8) + popje(y, 117, .8), sx = x + 16 + (y - 16 - x - 16) * u; s += lijn(x + 6, 74, x + 20, 70, VAK, 5) + lijn(y - 6, 74, y - 18, 70, VAK, 5) + lijn(sx - 12, 68, sx + 12, 68, TWEE, 8);
    s += tekst(x, 24, 'MOSFET', { b: 1, a: x > 140 && y - x < 80 ? 'end' : 'middle' }) + tekst(y, 24, 'diode', { b: 1, a: y - x < 80 ? 'start' : 'middle' });
    s += vlak(40, 142, 280 * (1 - u), 24, KOUD, 0) + vlak(40 + 280 * (1 - u), 142, 280 * u, 24, HEET, 0);
    return s + tekst(40, 188, 'blauw: door MOSFET', { a: 'start', s: 14, b: 1 }) + tekst(320, 188, 'oranje: door diode', { a: 'end', s: 14, b: 1 });
  }
});

/** Eindtemperatuur: omgeving plus vermogen maal thermische weerstand. */
export const eindtemp = (P, Rth, Tomg = 25) => Tomg + P * Rth;
export const ribben = maak({
  duur: 16000, hoogte: 206, naam: 'Twee gelijke warme blokjes, één kaal en één met ribben. Met ribben blijft het blokje koeler.',
  teksten: ['Twee gelijke onderdelen maken allebei 1 W warmte.', 'Links raakt alleen het kleine blokje de lucht. Rechts zitten er ribben op.', 'De ribben raken veel meer lucht. Daar kan de warmte makkelijker weg.', 'Evenveel warmte, maar een lagere temperatuur: 34 °C in plaats van 73 °C.'],
  teken(p, k) {
    const r = k(1), w = k(2), t = k(3); let s = ''; const blok = (x, kl) => vlak(x - 26, 118, 52, 30, kl, 3) + tekst(x, 138, '1 W', { b: 1, k: '#fff' });
    s += schijn(r, vlak(222, 104, 96, 14, '#aab4c0', 0) + Array.from({ length: 7 }, (_, i) => vlak(222 + i * 14.6, 56, 8, 48, '#aab4c0', 0)).join('')) + blok(90, t > .5 ? FOUT : HEET) + blok(270, t > .5 ? '#9a5a3e' : HEET) + lijn(20, 150, 340, 150, INKT, 4);
    s += schijn(w, [74, 106].map(x => golf(x - 10, x + 10, 104, 3, 14, p * 6, HEET, 3)).join('') + Array.from({ length: 6 }, (_, i) => pijl(234 + i * 14.6, 50, 0, -(16 + 4 * Math.sin(p * 6 + i)), HEET, 3)).join(''));
    s += tekst(90, 172, 'zonder ribben', { b: 1 }) + tekst(270, 172, 'met ribben', { b: 1 });
    return s + schijn(t, tekst(90, 196, `${eindtemp(1, 48)} °C`, { b: 1, s: 19, k: FOUT }) + tekst(270, 196, `${eindtemp(1, 9)} °C`, { b: 1, s: 19, k: GOED }));
  }
});

registreer({
  've-draaimolen': draaimolen, 've-verspringer': verspringer, 've-waterram': waterram, 've-wegpompen': wegpompen, 've-sluis': sluis, 've-vergelijken': vergelijken,
  've-liften': liften, 've-achterna': achterna, 've-vering': vering, 've-midden': midden, 've-schakelen': schakelen, 've-tegels': tegels, 've-laden': laden, 've-blokjes': blokjes,
  've-estafette': estafette, 've-ribben': ribben
});
