/* Technisch tekenen – teksten en animaties bij de hulpknoppen in Uitleg (LABSTIJL.md §7a). */
import {INKT, KLEUR, tekst, lijn, vlak, model, platBeeld, tussen, plaatTekening, arceer} from './beeld.js';
import {stapel, aanzicht} from './kern.js';
import {maak, schijn} from '../onderbouw/teken.js';
const H = [[2, 1, 1], [3, 1, 0]];

export const ANIMATIES = {
  'tt-lamp': maak('Een lamp schijnt op een bouwsel. De schaduw op de muur heeft dezelfde omtrek als het aanzicht.', 9000, ['Zet het bouwsel voor een muur.', 'Schijn er recht van voren op met een lamp.', 'De schaduw is plat. Je ziet niet meer wat voor of achter stond.', 'De rand van de schaduw is de rand van het aanzicht.'], k => {
    const a = aanzicht(stapel(H), 'voor'), z = 32; let s = vlak(214, 16, 130, 160, '#f3f6fb', 2) + tekst(279, 198, 'muur');
    s += model(stapel(H), {az: 62, el: 14, cx: 142, cy: 112, z: 27, plat: true});
    s += schijn(k(1), `<path d="M30 96L112 48V170L30 122Z" fill="#f4b03c" fill-opacity=".35"/>`) + vlak(8, 94, 26, 30, '#94a3b8') + tekst(24, 146, 'lamp', {s: 14});
    s += schijn(k(2), platBeeld(a, 231, 60, z, '#64748b', {leeg: false})) + schijn(k(3), tekst(279, 44, 'vooraanzicht', {b: 1, s: 14}));
    return s; }),
  'tt-doos': maak('Een doos klapt open. De wanden met de aanzichten komen plat op het blad te liggen.', 10000, ['Stel je voor: het voorwerp staat in een doos.', 'Op elke wand staat wat je vanaf de andere kant ziet.', 'Klap de zijwand open: het linkerzijaanzicht ligt rechts.', 'Klap de bodem naar beneden: het bovenaanzicht ligt onder.'], k => {
    const z = 21, m = stapel(H), x = 90, y = 14, b = m.nx * z + 16, h = m.nz * z + 16, d = m.ny * z + 16, u = k(2), v = k(3), sch = 24;
    let s = vlak(x, y, b, h, '#fff') + schijn(k(1), platBeeld(aanzicht(m, 'voor'), x + 8, y + 8, z, KLEUR.voor));
    const bx = d * u + sch * (1 - u), by = sch * (1 - u) * .8;
    s += `<path d="M${x + b} ${y}L${x + b + bx} ${y + by}V${y + by + h}L${x + b} ${y + h}Z" fill="#fff" stroke="${INKT}" stroke-width="2"/>`;
    const cy = d * v + sch * .8 * (1 - v), cx = sch * (1 - v);
    s += `<path d="M${x} ${y + h}L${x + cx} ${y + h + cy}H${x + b + cx}L${x + b} ${y + h}Z" fill="#fff" stroke="${INKT}" stroke-width="2"/>`;
    s += schijn(u > .97 ? 1 : 0, platBeeld(aanzicht(m, 'links'), x + b + 8, y + 8, z, KLEUR.links)) + schijn(v > .97 ? 1 : 0, platBeeld(aanzicht(m, 'boven'), x + 8, y + h + 8, z, KLEUR.boven));
    return s + tekst(x - 10, y + h / 2, 'voor', {a: 'end', b: 1, s: 14}) + schijn(u, tekst(x + b + d + 8, y + h / 2, 'links', {a: 'start', b: 1, s: 14})) + schijn(v, tekst(x - 10, y + h + d / 2, 'boven', {a: 'end', b: 1, s: 14})); }),
  'tt-flats': maak('Een rij flats van voren. Een lage flat achter een hoge flat zie je niet.', 9000, ['Je staat voor drie flats.', 'Achter de middelste flat staat nog een flat. Die is lager.', 'Van voren zie je hem niet. Hij verstopt zich.', 'Is de achterste flat hoger, dan steekt hij erboven uit.'], k => {
    const flat = (x, h, kl, o = 1) => `<g opacity="${o}">${vlak(x, 176 - h, 58, h, kl)}${Array.from({length: Math.floor(h / 30)}, (_, i) => vlak(x + 10, 184 - h + i * 30, 14, 14, '#fff', 1.5) + vlak(x + 34, 184 - h + i * 30, 14, 14, '#fff', 1.5)).join('')}</g>`;
    const op = k(1) - k(2), h2 = 60 + 90 * k(3); let s = lijn(20, 176, 340, 176, INKT, 3);
    s += flat(151 + 34 * op, h2, KLEUR.links) + flat(70, 60, KLEUR.voor) + flat(151, 120, KLEUR.voor) + flat(232, 90, KLEUR.voor);
    return s + tekst(180, 200, k(3) > .5 ? 'de hoogste telt' : 'van voren', {b: 1}); }),
  'tt-toren': maak('Per plek kijk je naar de kolom en de rij. De kleinste van die twee is de hoogte die er hoogstens mag staan.', 11000, ['Boven de kolommen staat hoe hoog ze van voren zijn.', 'Naast de rijen staat hoe hoog ze van links zijn.', 'Neem één plek: kolom 3 hoog, rij 2 hoog.', 'Hoger dan 2 kan niet, want dan zou je hem van links zien uitsteken.'], k => {
    const X = 130, Y = 58, z = 44, kol = [3, 1, 1], rij = [2, 3]; let s = '';
    for (let r = 0; r < 2; r++) for (let c = 0; c < 3; c++) s += vlak(X + c * z, Y + r * z, z, z, r === 0 && c === 0 ? (k(2) > .5 ? KLEUR.boven : '#fff') : '#fff');
    kol.forEach((v, c) => { s += tekst(X + c * z + 22, Y - 12, v, {b: 1, s: 20, k: c === 0 && k(2) > .5 ? '#8a5a00' : INKT}); }); s += tekst(X - 16, Y - 14, 'kolom', {a: 'end'});
    s += schijn(k(1), rij.map((v, r) => tekst(X + 3 * z + 18, Y + r * z + 29, v, {b: 1, s: 20, k: r === 0 && k(2) > .5 ? '#8a5a00' : INKT})).join('') + tekst(X + 3 * z + 36, Y + 28, 'rij', {a: 'start'}));
    s += schijn(k(3), tekst(X + 22, Y + 30, '2', {b: 1, s: 24}));
    return s + tekst(X + 66, Y + 2 * z + 24, 'bovenaanzicht, voorkant onder', {s: 14}); }),
  'tt-zeshoek': maak('Een blokje op stippenpapier: eerst de voorste rand, dan de onderranden, dan de bovenkant.', 10000, ['Begin met de rand die het dichtst bij je is. Die gaat recht omhoog.', 'Teken de twee onderranden. Eentje schuin naar links, eentje schuin naar rechts.', 'Zet de twee buitenste randen recht omhoog.', 'Maak de bovenkant af. Het lijkt op een ruit.'], k => {
    const z = 62, P = (i, j) => [180 + (i - j) * z * .866, 186 - (i + j) * z / 2], st = []; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) if (Math.abs(i - j) < 3 && i + j < 6) st.push(P(i, j));
    const L = (a, b, u) => u > 0 ? lijn(...P(...a), P(...a)[0] + (P(...b)[0] - P(...a)[0]) * u, P(...a)[1] + (P(...b)[1] - P(...a)[1]) * u, INKT, 5) : '';
    return st.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.5" fill="#94a3b8"/>`).join('') + L([0, 0], [1, 1], .15 + .85 * k(0)) + L([0, 0], [1, 0], k(1)) + L([0, 0], [0, 1], k(1)) + L([1, 0], [2, 1], k(2)) + L([0, 1], [1, 2], k(2)) + L([1, 1], [2, 1], k(3)) + L([1, 1], [1, 2], k(3)) + L([2, 1], [2, 2], k(3)) + L([1, 2], [2, 2], k(3)); }),
  'tt-duim': maak('Een meetlat ligt onder een plank. De hulplijnen lopen van de randen van de plank naar de maatlijn.', 9000, ['Deze plaat is 60 mm breed.', 'Trek vanaf elke rand een dunne hulplijn.', 'Zet daartussen de maatlijn met twee pijltjes.', 'Schrijf het getal erboven: 60.'], k => {
    let s = vlak(90, 24, 180, 70, '#dbe3ec', 3); s += schijn(k(1), lijn(90, 98, 90, 98 + 54 * k(1), INKT, 1.6) + lijn(270, 98, 270, 98 + 54 * k(1), INKT, 1.6));
    s += schijn(k(2), lijn(90, 146, 270, 146, INKT, 2) + `<path d="M90 146l13 -5v10zM270 146l-13 -5v10z" fill="${INKT}"/>`) + schijn(k(3), tekst(180, 138, '60', {b: 1, s: 20})); return s + tekst(180, 64, 'plaat'); }),
  'tt-kaart': maak('Een echte kast krimpt tot hij op het papier past. Tien stukken in het echt worden één stuk op papier.', 9000, ['De kast is in het echt 100 cm breed.', 'Verdeel hem in stukken van 10 cm.', 'Maak elk stuk van 10 cm op papier 1 cm.', 'De tekening is 10 cm breed. Alle verhoudingen kloppen nog.'], k => {
    const b = 300 - 200 * k(2), h = b * .5, x = 180 - b / 2, y = 24 + (150 - h) / 2; let s = vlak(x, y, b, h, k(2) > .5 ? '#fff3d6' : '#dbe3ec', 3) + lijn(180, y, 180, y + h);
    if (k(1) > .05) for (let i = 1; i < 10; i++) s += lijn(x + i * b / 10, y + h - 10, x + i * b / 10, y + h, '#8a5a00', 2);
    return s + tekst(180, 200, k(2) > .5 ? 'op papier: 10 cm' : 'in het echt: 100 cm', {b: 1}); }),
  'tt-taart': maak('Je snijdt een taart door. Op het snijvlak zie je de lagen en de vulling.', 9000, ['Van buiten zie je niet wat er in de taart zit.', 'Zet het mes in het midden.', 'Haal de voorste helft weg.', 'Nu zie je het snijvlak: cake arceer je, de holte blijft wit.'], k => {
    const x = 110, y = 70, s1 = `<path d="M${x} ${y}V150A70 22 0 0 0 250 150V${y}" fill="${KLEUR.boven}" stroke="${INKT}" stroke-width="3"/><ellipse cx="180" cy="${y}" rx="70" ry="22" fill="#f7d9ea" stroke="${INKT}" stroke-width="3"/>`;
    const u = k(2), mes = k(1) * (1 - u), vlakje = vlak(x, y, 140, 86, '#fff', 0) + arceer(x, y, 140, 86, 9) + vlak(150, 98, 60, 32, '#fff', 3) + vlak(x, y, 140, 86, 'none', 3);
    return (u > .02 ? `<path d="M${x} ${y}A70 22 0 0 1 250 ${y}" fill="#f7d9ea" stroke="${INKT}" stroke-width="3"/>` + vlakje : '') + (u < .98 ? `<g transform="translate(0 ${(u * 60).toFixed(1)})" opacity="${(1 - u).toFixed(2)}">${s1}</g>` : '') + schijn(mes, `<path d="M96 ${20 + 34 * k(1)}H262L250 ${32 + 34 * k(1)}H96Z" fill="#c9d3e0" stroke="${INKT}" stroke-width="2"/><rect x="60" y="${19 + 34 * k(1)}" width="38" height="12" rx="4" fill="#64748b" stroke="${INKT}" stroke-width="2"/>`) + schijn(k(3), tekst(180, 118, 'hol', {s: 14, b: 1}) + tekst(180, 184, 'snijvlak', {b: 1})); })
};
if (typeof window !== 'undefined' && window.UitlegHulp) Object.assign(window.UitlegHulp.animaties, ANIMATIES);
const A = n => `<div data-uh-anim="${n}"></div>`;

export const HULP = {
  aanzicht: {snap: `<p>Denk aan een <b>schaduw</b>. Schijn met een lamp recht op een bouwsel. Op de muur zie je een platte vorm.</p>${A('tt-lamp')}<p>Een aanzicht is ook plat. Je tekent er alleen de randen in die je van die kant ziet.</p>`},
  drie: {snap: `<p>Je ziet per kolom alleen de <b>hoogste</b> stapel. Een lage stapel erachter verstopt zich, net als een lage flat achter een hoge flat. Draai het model een kwartslag en kijk welke stapels nu achter elkaar staan.</p>${A('tt-flats')}`},
  plek: {snap: `<p>Het voelt raar dat <b>links</b> aan de rechterkant staat. Denk aan een doos die je openklapt.</p>${A('tt-doos')}<p>Wat je van links ziet, komt op de wand aan de overkant. Dat is de rechterwand.</p>`,
    meer: '<p>In Amerika staat het linkerzijaanzicht juist links en het bovenaanzicht boven. Dat heet de Amerikaanse methode. Op een tekening staat daarom vaak een klein teken met een kegel. Daaraan zie je welke methode is gebruikt.</p>'},
  terug: {snap: `<p>Zoek per plek <b>twee getallen</b>: hoe hoog is de kolom van voren, en hoe hoog is de rij van links? De kleinste van die twee is de hoogste stapel die daar kan staan.</p>${A('tt-toren')}`,
    voorkennis: [{stap: 'plek', tekst: 'Elk aanzicht heeft een vaste plek', waarom: 'Daar zie je waar de voorkant zit in elk aanzicht.'}]},
  iso: {snap: `<p>Begin klein: teken één blokje in vier beurten.</p>${A('tt-zeshoek')}<p>Voor een groter model plak je er steeds een blokje aan. Lijnen tussen twee vlakken die gelijk liggen, laat je weg.</p>`,
    meer: '<p>Bij isometrisch tekenen blijven evenwijdige lijnen evenwijdig. Dingen achteraan zijn even groot als dingen vooraan. Je mag dus gewoon meten langs de drie richtingen. Op een foto kan dat niet: daar is wat ver weg is kleiner.</p>'},
  maten: { voorkennis: [{ naar: '../../rekenen/maten-omrekenen.html', tekst: 'Maten omrekenen', waarom: 'Daar oefen je het omrekenen van lengtematen.' }],snap: `<p>Zet een maat in drie stappen neer: hulplijnen, maatlijn, getal. Trek vanaf beide uiteinden een dunne hulplijn en zet de maatlijn met pijlen ertussen. Schrijf de echte lengte erbij.</p>${A('tt-duim')}`},
  schaal: { voorkennis: [{ naar: '../../rekenen/verhoudingen.html', tekst: 'Verhoudingen', waarom: 'Daar oefen je met de verhoudingstabel.' }],snap: `<p>Schaal werkt als <b>krimpen</b>. Alles wordt even veel keer kleiner. Op schaal 1 op 5 wordt een lengte van 20 centimeter op papier dus 4 centimeter.</p>${A('tt-kaart')}<p>Het eerste getal is altijd de tekening, het tweede is het echte voorwerp.</p>`},
  doorsnede: {snap: `<p>Denk aan een <b>taart</b>. Pas als je hem doorsnijdt, zie je wat erin zit. Teken alleen arcering waar je mes door materiaal gaat. Laat een holte wit.</p>${A('tt-taart')}`,
    meer: '<p>Architecten gebruiken ook doorsneden. Een <b>plattegrond</b> is een huis dat ongeveer een meter boven de vloer is doorgezaagd. De muren zijn doorgezaagd en dus gearceerd of zwart. De kamers zijn leeg.</p>'},
  vervolg: [{naar: '../papieren-brug/index.html', tekst: 'Ontwerp een papieren brug', waarom: 'Daar gebruik je een doorsnede om een sterk profiel te kiezen.'}, {naar: '../../wiskunde/ruimtelab.html', tekst: 'Ruimtefiguren', waarom: 'Daar oefen je uitslagen en aanzichten bij wiskunde.'}, {naar: '../gereedschap/index.html', tekst: 'Gereedschap en machines', waarom: 'Daar meet je af en maak je wat je hebt getekend.'}]
};
