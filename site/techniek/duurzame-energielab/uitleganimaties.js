/* Animaties bij de hulpknoppen van Duurzame energie (issue #2276, ronde 16). Geen DOM.
   Getest in bronnen/tests/uitleghulp-techniek-voertuigen-energie.test.mjs. */
import { INKT, VAK, ZACHT, TWEE, DONKER, WATER, klem, f1, komma, tekst, lijn, vlak, rond, pijl, popje, maak, registreer } from '../mechanismenlab/animatiebasis.js';
import { op, schijn, pad, draai, zet, plek, stroom, water, golf, zon, lamp, grafiek, assen, HEET, KOUD, GOED, FOUT, HOUT } from '../mechanismenlab/animatiedelen.js';

export const cel = maak({
  duur: 18000, hoogte: 214, naam: 'Licht valt op een zonnecel. Elektronen springen los, komen boven terecht en lopen via een lamp terug.',
  teksten: ['Een zonnecel heeft twee lagen. In de cel zitten elektronen vast op hun plek.', 'Licht valt op de cel en slaat elektronen los.', 'De grens tussen de lagen werkt als een klapdeurtje. De losse elektronen kunnen alleen naar boven.', 'Terug kunnen ze niet door de deur. Ze lopen om, door de draad en de lamp. Dat is stroom.'],
  teken(p, k) {
    const l = k(1), n = k(2), r = k(3); let s = zon(44, 34, 16) + vlak(60, 92, 170, 34, '#bfd9ee', 0) + vlak(60, 126, 170, 44, '#5b86b5', 0) + lijn(60, 126, 230, 126, TWEE, 4, ' stroke-dasharray="10 6"');
    s += pad([[230, 100], [306, 100], [306, 162], [230, 162]], INKT, 3) + lamp(306, 128, r);
    if (l > .1) for (let i = 0; i < 4; i++) { const u = (p * 2 + i / 4) % 1; s += pijl(70 + i * 38 + 10 * u, 34 + 20 * u, 12, 34, TWEE, 4); }
    for (let i = 0; i < 6; i++) { const x = 76 + i * 25, y = 148 - 8 * l * Math.abs(Math.sin(p * 12 + i)) - 38 * n; if (r < .5 || i % 2) s += rond(x, y, 6, '#fff', INKT, 2) + tekst(x, y + 4.5, '−', { b: 1, s: 14 }); }
    if (r > .05) s += schijn(r, stroom([[230, 100], [306, 100], [306, 162], [230, 162]], 6, p * .7, '#fff', 6).replace(/stroke="#fff"/g, `stroke="${INKT}"`));
    return s + tekst(145, 194, n > .5 ? 'terug door de grens kan niet' : 'zonnecel', { b: 1 });
  }
});

export const emmer = maak({
  duur: 18000, hoogte: 214, naam: 'Een kraan loopt gelijkmatig in een emmer. De kraan is het vermogen, het water in de emmer is de energie.',
  teksten: ['Een kraan geeft 3 liter per minuut. Dat getal zegt hoe snel het water stroomt.', 'Na 1 minuut zit er 3 liter in de emmer.', 'Na 4 minuten zit er 12 liter in. De kraan stroomt nog precies even snel.', 'kW is de kraan: hoe snel het gaat. kWh is de emmer: hoeveel je in totaal hebt.'],
  teken(p, k) {
    const t = op([0, 1, 4, 4], k), n = k(3), h = 88 * t / 4.4; let s = pad([[40, 30], [126, 30], [126, 48]], INKT, 12) + (p > .4 && n < .5 || p < 2.6 ? lijn(126, 56, 126, 184 - h, WATER, 7) : '') + vlak(80, 186 - h, 100, h, WATER, 0, WATER, 0) + pad([[74, 92], [80, 188], [180, 188], [186, 92]], INKT, 5);
    s += tekst(140, 24, n > .5 ? 'kW' : '3 liter per minuut', { a: 'start', b: 1, k: DONKER, s: n > .5 ? 20 : 15 }) + (t > .2 ? tekst(130, 176, n > .5 ? 'kWh' : `${komma(3 * t, 0)} liter`, { b: 1, s: n > .5 ? 20 : 15 }) : '');
    s += rond(280, 118, 36, '#fff') + draai(t * 90, 280, 118, lijn(280, 118, 280, 90, INKT, 4)) + rond(280, 118, 3, INKT) + tekst(280, 176, `${Math.round(t)} min`, { b: 1 });
    return s;
  }
});

/** Lichtvlek van een bundel met breedte 1 onder een hoek (graden) met het vlak. */
export const vlek = hoek => 1 / Math.sin(hoek * Math.PI / 180);
export const zaklamp = maak({
  duur: 16000, hoogte: 206, naam: 'Een zaklamp schijnt eerst recht en dan schuin op een vel papier. Schuin wordt de lichtvlek groter en zwakker.',
  teksten: ['Schijn met een zaklamp recht op een vel papier. Je ziet een kleine, felle vlek.', 'Kantel het papier. Hetzelfde licht wordt uitgesmeerd over een groter stuk.', 'Elk stukje papier krijgt nu minder licht. De vlek is zwakker.', 'Een dak dat naar de zon wijst, is het rechte papier. Het krijgt per vierkante meter het meeste licht.'],
  teken(p, k) {
    const a = 58 * (k(1) - k(3)), cx = 236, cy = 104, ha = a * Math.PI / 180, B = 22; let s = '';
    const d = k(3), op1 = 1 - .55 * klem(a / 58), xb = B * Math.tan(ha), y1 = cy - B, y2 = cy + B;
    s += `<path d="M96 ${y1}H${f1(cx + xb)}L${f1(cx - xb)} ${y2}H96Z" fill="${TWEE}" opacity=".45"/>` + schijn(1 - d, vlak(26, 88, 48, 32, VAK, 5) + `<path d="M74 88L96 78V130L74 120Z" fill="${ZACHT}" stroke="${INKT}" stroke-width="2"/>`) + schijn(d, zon(50, 104, 20));
    const L = B / Math.cos(ha); s += draai(a, cx, cy, vlak(cx, cy - 74, 9, 148, d > .5 ? '#5b86b5' : '#fff', 1)) + draai(a, cx, cy, `<rect x="${cx - 5}" y="${f1(cy - L)}" width="7" height="${f1(2 * L)}" fill="${TWEE}" opacity="${op1.toFixed(2)}"/>`);
    return s + tekst(60, 164, d > .5 ? 'zon' : 'zaklamp', { b: 1 }) + tekst(312, 30, d > .5 ? 'dak' : 'papier', { b: 1 }) + tekst(180, 196, a > 30 ? 'grote, zwakke vlek' : 'kleine, felle vlek', { b: 1, k: DONKER });
  }
});

export const watertrap = maak({
  duur: 18000, hoogte: 214, naam: 'Twee pompjes boven elkaar brengen water twee keer zo hoog. Twee pompjes naast elkaar brengen twee keer zo veel water.',
  teksten: ['Eén pompje tilt water 1 meter omhoog. De hoogte is de spanning, het water is de stroom.', 'Zet ze boven elkaar: serie. Het water komt 2 meter hoog, maar het blijft één straal.', 'Zet ze naast elkaar: parallel. Het water komt 1 meter hoog, maar er zijn twee stralen.', 'Beide keren doen de twee pompjes samen evenveel. Panelen werken net zo.'],
  teken(p, k) {
    const a = k(1), b = k(2), c = k(3); const pomp = (x, y, u = 1) => schijn(u, vlak(x - 7, y - 70, 14, 70, '#fff', 0, INKT, 2.5) + Array.from({ length: 4 }, (_, i) => rond(x, y - 6 - 62 * ((p * 1.6 + i / 4) % 1), 4.5, KOUD, '#fff', 1)).join('') + rond(x, y - 2, 13, TWEE) + tekst(x, y + 3, 'P', { b: 1 }));
    let s = water(16, 186, 328, 20);
    s += schijn(1 - a, pomp(180, 180) + vlak(160, 102, 60, 8, VAK) + tekst(262, 146, '1 meter', { b: 1 }));
    const X = 90, Y = 270; s += schijn(a, pomp(X, 180) + vlak(X - 26, 100, 52, 9, WATER) + pomp(X, 100, a) + vlak(X - 26, 20, 52, 9, WATER) + pijl(X + 42, 180, 0, -150, DONKER, 3) + tekst(X + 50, 60, '2 meter', { a: 'start', b: 1, k: DONKER }) + tekst(X + 50, 82, '1 straal', { a: 'start', b: 1 }));
    s += schijn(b, pomp(Y - 22, 180) + pomp(Y + 22, 180) + vlak(Y - 46, 100, 92, 9, WATER) + tekst(Y + 6, 62, '1 meter', { b: 1, k: DONKER }) + tekst(Y + 6, 84, '2 stralen', { b: 1 }));
    return s + schijn(a, tekst(X, 201, 'serie', { b: 1 })) + schijn(b, tekst(Y, 201, 'parallel', { b: 1 }));
  }
});

export const omleiding = maak({
  duur: 18000, hoogte: 200, naam: 'Auto’s rijden over een weg. Een stuk is opgebroken en ze staan stil, tot er een omleiding opengaat.',
  teksten: ['Auto’s rijden achter elkaar over één weg. Zo loopt de stroom door de cellen in serie.', 'Eén stuk is opgebroken: de cel in de schaduw. Nu staat de hele rij stil.', 'Er gaat een omleiding open om dat stuk heen. Dat is de bypassdiode.', 'De rij rijdt weer. Het opgebroken stuk doet niet mee, maar de rest wel.'],
  teken(p, k) {
    const dicht = k(1), om = k(2), rij = p <= .6 ? p * .5 : p < 2 ? .3 : .3 + (p - 2) * .5; const recht = [[-10, 128], [370, 128]], bocht = [[-10, 128], [120, 128], [146, 66], [214, 66], [240, 128], [370, 128]];
    let s = lijn(-10, 128, 370, 128, ZACHT, 34) + schijn(om, pad([[120, 128], [146, 66], [214, 66], [240, 128]], ZACHT, 30) + pad([[120, 128], [146, 66], [214, 66], [240, 128]], '#fff', 2)) + lijn(0, 128, 360, 128, '#fff', 2, ' stroke-dasharray="10 10"');
    s += schijn(dicht, vlak(150, 108, 60, 40, '#5a5a66', 4) + tekst(180, 133, 'dicht', { b: 1, k: '#fff' }));
    const kar = (x, y) => zet(x, y, vlak(-15, -8, 30, 16, TWEE, 5) + vlak(1, -6, 7, 12, '#fff', 2, INKT, 1));
    if (om > .5) for (let i = 0; i < 7; i++) { const [x, y] = plek(bocht, (i / 7 + rij) % 1); s += kar(x, y); }
    else if (dicht > .3) for (let i = 0; i < 4; i++) s += kar(130 - i * 38, 128);
    else for (let i = 0; i < 7; i++) { const [x, y] = plek(recht, (i / 7 + rij) % 1); s += kar(x, y); }
    return s + tekst(180, 178, dicht > .5 ? 'cel in de schaduw' : 'cellen in serie', { b: 1 }) + schijn(om, tekst(180, 40, 'bypassdiode', { b: 1, k: DONKER }));
  }
});

/** Eenvoudige kromme van een zonnepaneel, alles van 0 tot 1. */
export const kromme = v => 1 - v ** 9;
export const TOP = (() => { let b = 0; for (let v = 0; v <= 1; v += .001) if (v * kromme(v) > b * kromme(b)) b = v; return b; })();
export const rechthoek = maak({
  duur: 18000, hoogte: 222, naam: 'Onder een spanning-stroomlijn staat een rechthoek. De omvormer schuift de hoek langs de lijn tot de rechthoek het grootst is.',
  teksten: ['Vermogen is spanning × stroom. Dat is de oppervlakte van de rechthoek onder de lijn.', 'Bij lage spanning is de rechthoek hoog maar smal. Er past weinig in.', 'Bij te hoge spanning is hij breed maar laag. Ook dat levert weinig op.', 'MPPT schuift heen en weer tot de rechthoek het grootst is. Daar haal je het meeste vermogen eruit.'],
  teken(p, k) {
    const v = op([.55, .28, .965, TOP], k), x = 56, y = 178, b = 230, h = 128, i = kromme(v); let s = vlak(x, y - i * h, v * b, i * h, k(3) > .9 ? '#cfe8d6' : '#fde7bd', 0, k(3) > .9 ? GOED : TWEE, 3) + assen(x, y, b + 34, h + 20) + grafiek(x, y, b, h, kromme, 1, VAK) + rond(x + v * b, y - i * h, 6, HEET);
    return s + tekst(x + b, y + 22, 'spanning', { b: 1 }) + tekst(x + 8, 22, 'stroom', { a: 'start', b: 1 }) + tekst(330, 60, `${Math.round(v * i * 100 / (TOP * kromme(TOP)))}%`, { b: 1, s: 20, k: DONKER }) + tekst(56, 214, k(3) > .9 ? 'grootste rechthoek' : 'oppervlakte = vermogen', { a: 'start', b: 1 });
  }
});

export const pizza = maak({
  duur: 16000, hoogte: 216, naam: 'Een kleine pizza en een pizza met de dubbele diameter. Op de grote passen vier kleine pizza’s aan oppervlakte.',
  teksten: ['Een kleine pizza is 20 cm breed. Een grote is 40 cm breed, dus twee keer zo breed.', 'De grote is ook twee keer zo hoog. Hij groeit in twee richtingen tegelijk.', 'Daarom eet je er vier keer zo veel van. Een vierkant van 2 bij 2 heeft ook 4 hokjes.', 'De cirkel van de wieken werkt net zo. Twee keer zo breed vangt vier keer zo veel wind.'],
  teken(p, k) {
    const w = k(3), sch = (x, y, r) => rond(x, y, r, '#e6b26a', INKT, 3) + rond(x, y, r * .84, '#f3c94f', '#d08a2e', 1.5) + [[0, -.5], [.45, .1], [-.42, .15], [.1, .5], [-.2, -.15]].map(([a, b]) => rond(x + a * r, y + b * r, r * .13, HEET, HEET, 0)).join('');
    const rot = (x, y, r) => rond(x, y, r, '#e8f1f8', KOUD, 2.5) + [0, 120, 240].map(a => draai(a + p * 260, x, y, `<path d="M${x} ${y}L${f1(x - r * .07)} ${f1(y - r * .5)}L${x} ${f1(y - r)}L${f1(x + r * .07)} ${f1(y - r * .5)}Z" fill="${VAK}"/>`)).join('') + rond(x, y, 4, INKT);
    const a = [66, 146, 42], b = [232, 104, 84]; let s = schijn(1 - w, sch(...a) + sch(...b)) + schijn(w, rot(...a) + rot(...b));
    s += tekst(66, 208, w > .5 ? 'breedte 1' : '20 cm', { b: 1 }) + tekst(232, 208, w > .5 ? 'breedte 2' : '40 cm', { b: 1 });
    if (k(1) > .02 && w < .5) s += schijn(k(1), pijl(154, 104, 152, 0, INKT, 4) + pijl(232, 184, 0, -156, INKT, 4));
    s += schijn(k(2), vlak(148, 20, 168, 168, 'none', 0, DONKER, 2.5) + lijn(232, 20, 232, 188, DONKER, 2.5) + lijn(148, 104, 316, 104, DONKER, 2.5) + vlak(24, 104, 84, 84, 'none', 0, DONKER, 2.5));
    return s;
  }
});

export const rij = maak({
  duur: 18000, hoogte: 200, naam: 'Mensen lopen door een draaideur. Blijven ze achter de deur staan, dan kan er niemand meer door.',
  teksten: ['Mensen lopen door een draaideur en duwen hem rond. Zo duwt lucht de wieken rond.', 'Stel dat iedereen al zijn vaart afgeeft en vlak achter de deur stil blijft staan.', 'Dan staat het daar vol. Er kan niemand meer door en de deur stopt.', 'Lucht moet dus door blijven stromen en vaart overhouden. Een molen kan nooit alles uit de wind halen.'],
  teken(p, k) {
    const vol = k(1) * (1 - k(3)), stil = k(2) * (1 - k(3)); let s = lijn(8, 160, 352, 160, INKT, 4); const draaih = p < 1.6 ? p * 200 : p < 2.5 ? 320 : 320 + (p - 2.5) * 200;
    s += [0, 45, 90, 135].map(a => { const c = Math.cos((a + draaih) * Math.PI / 180); return lijn(180 + 34 * c, 64, 180 + 34 * c, 158, VAK, 4); }).join('') + vlak(140, 52, 80, 12, INKT, 3);
    const v = p < 1.5 ? p * 60 : 90 + Math.max(0, p - 2.5) * 60;
    for (let i = 0; i < 4; i++) s += popje(stil > .5 ? 122 - i * 32 : 20 + ((i * 36 + v) % 118), 158, .62);
    if (vol > .3) for (let i = 0; i < 5; i++) s += schijn(vol, popje(236 + i * 24, 158, .62));
    else for (let i = 0; i < 3; i++) s += popje(226 + ((i * 44 + v * .7) % 124), 158, .62);
    return s + tekst(180, 34, stil > .5 ? 'deur staat stil' : 'deur draait', { b: 1, k: stil > .5 ? FOUT : GOED }) + tekst(66, 188, 'vóór', { b: 1 }) + tekst(290, 188, vol > .5 ? 'vol' : 'loopt door', { b: 1 });
  }
});

export const karton = maak({
  duur: 16000, hoogte: 200, naam: 'Een stuk karton in de wind. Dwars op de wind vangt het veel, met de rand naar de wind bijna niets.',
  teksten: ['Je houdt op het strand een plaat karton dwars in de wind. De wind duwt hard.', 'Draai je de plaat wat, dan glijdt er meer wind langs en duwt hij minder.', 'Met de rand naar de wind voel je bijna niets, hoe hard het ook waait.', 'De bladen van een molen draaien ook zo uit de wind. Zo blijft de kracht binnen de grens.'],
  teken(p, k) {
    const a = op([0, 45, 86, 60], k), d = Math.cos(a * Math.PI / 180); let s = '';
    for (let i = 0; i < 5; i++) { const y = 36 + i * 32, u = (p * 2 + i * .23) % 1, raak = Math.abs(y - 100) < 62 * d; s += golf(14, raak ? 158 : 160, y, 3, 48, -p * 20, KOUD, 3) + (raak ? '' : golf(160, 330, y, 3, 48, -p * 20, KOUD, 3)); }
    s += draai(a, 180, 100, vlak(174, 38, 12, 124, k(3) > .5 ? VAK : HOUT, 3)) + rond(180, 100, 6, INKT);
    return s + pijl(200, 100, 12 + 100 * d, 0, HEET, 3 + 5 * d) + tekst(268, 184, d > .8 ? 'duwt hard' : d > .3 ? 'duwt minder' : 'bijna niets', { b: 1, k: HEET }) + tekst(60, 184, 'wind', { b: 1, k: VAK });
  }
});

export const wegen = maak({
  duur: 20000, hoogte: 224, naam: 'Een watermolecuul splitst. De waterstofionen gaan door het membraan, de elektronen gaan om via de draad.',
  teksten: ['Aan de pluskant ligt water: één zuurstofatoom met twee waterstofatomen.', 'De anode trekt elektronen los. Het zuurstof blijft achter en vormt met een tweede O belletjes O₂.', 'De waterstofionen (H⁺) kunnen door het membraan. Elektronen kunnen daar niet door.', 'De elektronen moeten om, via de draad en de voeding. Aan de overkant ontmoeten ze elkaar weer.'],
  teken(p, k) {
    const a = k(1), b = k(2), c = k(3); let s = vlak(24, 66, 312, 142, '#e7f3fa', 4) + vlak(166, 66, 28, 142, '#f6e7c8', 0) + vlak(60, 84, 14, 110, VAK) + vlak(286, 84, 14, 110, VAK) + pad([[67, 84], [67, 26], [293, 26], [293, 84]], INKT, 3) + vlak(150, 12, 60, 28, '#fff', 4) + tekst(180, 32, '+    −', { b: 1 });
    s += tekst(180, 58, 'membraan', { s: 14, b: 1 }) + tekst(42, 86, '+', { b: 1, s: 20 }) + tekst(318, 86, '−', { b: 1, s: 20 });
    const oy = 136 - 40 * b; s += rond(112, oy, 17, HEET) + tekst(112, oy + 6, 'O', { b: 1, k: '#fff' }) + schijn(b, rond(136, oy + 6, 17, HEET) + tekst(136, oy + 12, 'O', { b: 1, k: '#fff' }));
    [[-1, 152], [1, 164]].forEach(([q, y], i) => { const x = 112 + q * 17 * (1 - b) + a * q * 8 * (1 - b) + b * (i ? 142 : 116), Y = y + 14 * b * i + 6 * a; s += rond(x, Y, 12, '#fff') + tekst(x, Y + 5, a > .5 ? 'H⁺' : 'H', { b: 1, s: 14 }); });
    const weg = [[86, 150], [67, 140], [67, 26], [293, 26], [293, 150]]; [0, .06].forEach((d, i) => { const u = .16 * a + (.84 - (i ? .06 : 0)) * c - (i ? 0 : 0), [x, y] = plek(weg, klem(u - (i ? 0 : .05 * a))); if (a > .1) s += rond(x, y, 7, TWEE) + tekst(x, y + 5, '−', { b: 1 }); });
    return s;
  }
});

export const molentjes = maak({
  duur: 16000, hoogte: 206, naam: 'Eén waterstraal stroomt langs vier watermolentjes onder elkaar. Alle vier draaien op hetzelfde water.',
  teksten: ['Eén straal water draait één molentje. Het water zelf raakt niet op.', 'Onder het eerste molentje hangt een tweede. Dezelfde straal draait ook dat rond.', 'Met vier molentjes doet hetzelfde water vier keer werk. Je hebt wel een hogere waterval nodig.', 'Bij cellen in serie gaat dezelfde stroom door elke cel. Elke cel maakt gas. De spanning is de hoogte.'],
  teken(p, k) {
    const n = 1 + k(1) + 2 * k(2); let s = pad([[20, 24], [92, 24], [92, 34]], INKT, 10);
    s += lijn(104, 34, 104, 34 + n * 38, WATER, 9) + stroom([[104, 34], [104, 34 + n * 38]], Math.round(3 * n), p * 2.2, KOUD, 4.5);
    for (let i = 0; i < 4; i++) s += schijn(klem(n - i), draai(p * 300, 128, 52 + i * 38, [0, 60, 120].map(a => draai(a, 128, 52 + i * 38, lijn(109, 52 + i * 38, 147, 52 + i * 38, VAK, 6))).join('')) + rond(128, 52 + i * 38, 5, INKT) + (k(3) > .3 ? schijn(k(3), [0, 1, 2].map(j => rond(184 + j * 18, 52 + i * 38 - 3 * Math.sin(p * 9 + j + i), 6, '#fff', KOUD, 2)).join('') + tekst(240, 57 + i * 38, `cel ${i + 1}: gas`, { a: 'start', b: 1 })) : ''));
    s += schijn(k(2) * (1 - k(3)), pijl(200, 184, 0, -146, DONKER, 3) + tekst(212, 116, 'hogere waterval', { a: 'start', b: 1, k: DONKER }));
    return s;
  }
});

export const tafel = maak({
  duur: 18000, hoogte: 210, naam: 'Een bal wordt op een tafel gelegd en een bal wordt te hoog gegooid. Beide liggen daarna even hoog.',
  teksten: ['Je wilt een bal op een tafel krijgen. Til je hem precies zo hoog, dan kost dat het minst.', 'Gooi je hem veel hoger, dan kost dat meer energie.', 'Hij valt terug op de tafel en stuitert uit. Het extra stuk is weg als warmte.', 'Extra celspanning is te hoog gooien. Je krijgt evenveel gas, maar de cel wordt warmer.'],
  teken(p, k) {
    const a = klem(p * 1.4), g = klem((p - .4) / .6), v = klem((p - 1.1) / .6), y1 = 180 - 72 * a; let y2 = p < 1.1 ? 180 - 142 * (1 - (1 - g) ** 2) : 38 + 70 * v * v; if (p >= 1.7) { const q = klem((p - 1.7) * 3.3); y2 = 108 - 16 * Math.sin(q * Math.PI); }
    let s = lijn(8, 192, 352, 192, INKT, 4); [[92, y1, 'precies'], [262, y2, 'te hoog']].forEach(([x, y, t], i) => { s += vlak(x - 52, 118, 104, 10, HOUT) + lijn(x - 42, 128, x - 42, 190, HOUT, 7) + lijn(x + 42, 128, x + 42, 190, HOUT, 7) + rond(x, y, 11, i ? HEET : TWEE) + tekst(x, 160, t, { b: 1 }); });
    s += pijl(160, 192, 0, -76, GOED, 4) + (p > .9 ? pijl(332, 192, 0, -76, GOED, 4) + lijn(332, 114, 332, 38, HEET, 6) + tekst(318, 30, 'extra', { b: 1, k: HEET }) : '');
    if (k(2) > .3) s += schijn(k(2), [0, 1, 2].map(i => `<path d="M${222 + i * 14} 104q-6 -7 0 -14t0 -14" fill="none" stroke="${HEET}" stroke-width="3" stroke-linecap="round"/>`).join('') + tekst(206, 66, 'warmte', { b: 1, k: HEET }));
    return s;
  }
});

/** Warmte die overblijft na n etmalen, met 90% per etmaal (eigen voorbeeld; het lab rekent met 97%). */
export const over = n => 100 * .9 ** n;
export const etmalen = maak({
  duur: 18000, hoogte: 206, naam: 'Vijf balken met de warmte in een vat. Elke dag gaat er tien procent af van wat er nog is.',
  teksten: ['Neem een slecht geïsoleerd vat. Elke dag raakt het 10% kwijt. We beginnen met 100.', 'Na één dag is er 10 weg. Er is 90 over.', 'De tweede dag gaat er 10% van 90 af. Dat is 9, dus er is 81 over.', 'Elke dag gaat er iets minder af. Het vat koelt eerst snel en later langzamer af.'],
  teken(p, k) {
    let s = lijn(14, 170, 346, 170, INKT, 3); [1, k(1), k(2), k(3), k(3)].forEach((u, i) => { const x = 46 + i * 66, h = over(i) * 1.25; s += schijn(u, vlak(x - 22, 170 - h, 44, h, HEET, 0) + (i ? vlak(x - 22, 170 - over(i - 1) * 1.25, 44, (over(i - 1) - over(i)) * 1.25, 'none', 0, VAK, 1.5) : '') + tekst(x, 170 - h + 22, komma(over(i), 0), { b: 1, k: '#fff' }) + tekst(x, 192, i ? `dag ${i}` : 'begin', { b: 1 })); });
    return s;
  }
});

export const seizoen = maak({
  duur: 20000, hoogte: 214, naam: 'Een jaar met veel zon in de zomer en weinig in de winter. Eén huisbatterij is veel te klein om dat gat te vullen.',
  teksten: ['Zonnepanelen leveren in de zomer veel en in de winter weinig. De stippellijn is wat het huis nodig heeft.', 'In de zomer hou je over. In de winter kom je tekort.', 'Een thuisbatterij van 10 kWh is genoeg voor ongeveer één dag. Van dag naar nacht lukt dus goed.', 'Voor een tekort van 1000 kWh heb je er 100 nodig. Van zomer naar winter bewaren vraagt iets anders, zoals waterstof.'],
  teken(p, k) {
    const z = u => .1 + .8 * Math.sin(Math.PI * u) ** 2, x = 30, y = 150, b = 300, h = 120, c = k(1), n = k(3); let s = '';
    const f = 1 - k(2) * .75; for (let i = 0; i < 12; i++) { const v = z((i + .5) / 12), kl = c > .4 ? (v > .46 ? '#f8d48c' : '#f1b7a4') : '#f8d48c'; s += schijn(f, vlak(x + i * 25 + 2, y - v * h, 21, v * h, kl, 0, INKT, 1.2) + (c > .4 && v < .44 ? vlak(x + i * 25 + 2, y - .46 * h, 21, (.46 - v) * h, 'none', 0, FOUT, 2) : '')); }
    s += lijn(x, y, x + b, y, INKT, 3) + lijn(x, y - .46 * h, x + b, y - .46 * h, INKT, 2.5, ' stroke-dasharray="7 5"') + tekst(44, 170, 'jan', { b: 1 }) + tekst(180, 170, 'juli', { b: 1 }) + tekst(316, 170, 'dec', { b: 1 }) + schijn(c * f, tekst(180, 26, 'over', { b: 1, k: DONKER }) + tekst(48, 82, 'tekort', { b: 1, k: FOUT }) + tekst(314, 82, 'tekort', { b: 1, k: FOUT }));
    if (k(2) > .05) s += schijn(k(2), n > .5 ? Array.from({ length: 100 }, (_, i) => vlak(82 + (i % 20) * 10, 60 + Math.floor(i / 20) * 16, 7, 12, GOED, 1, INKT, .8)).join('') : vlak(166, 66, 28, 44, GOED, 4) + vlak(174, 60, 12, 6, INKT, 1)) + tekst(180, 202, n > .5 ? '100 batterijen' : 'thuisbatterij: 10 kWh', { b: 1, k: GOED });
    return s;
  }
});

registreer({ 'duur-cel': cel, 'duur-emmer': emmer, 'duur-zaklamp': zaklamp, 'duur-watertrap': watertrap, 'duur-omleiding': omleiding, 'duur-rechthoek': rechthoek, 'duur-pizza': pizza, 'duur-draaideur': rij, 'duur-karton': karton, 'duur-wegen': wegen, 'duur-molentjes': molentjes, 'duur-tafel': tafel, 'duur-etmalen': etmalen, 'duur-seizoen': seizoen });
