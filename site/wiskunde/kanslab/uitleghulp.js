/* Hulpteksten bij Uitleg van Kans (gedeeld/uitleghulp.js, regels: LABSTIJL.md §7a), met zes animaties (../uitlegbeeld.js).
   Stap-ID's: lessons in app.js. De voorbeelden komen niet in vragen.js voor (som 3, 3 personen, 3 rijen, 5 letters).
   Getest in bronnen/tests/uitleghulp-wiskunde.test.mjs */
(function () {
  const { maak, zet, T, L, V, R, C, pijl, lijnpad, loop, mens, pk, rij, nl, klem, BRUIN, VAK, INKT } = globalThis.WisBeeld;
  const anim = n => `<div data-uh-anim="${n}"></div>`, lerp = (a, b, u) => a + (b - a) * u;
  const BEELD = 'het beeld laat dit zien';

  /* Eén lepel siroop in een glas van 10 lepels en in een emmer van 1000 lepels. */
  zet('ka-siroop', maak({ naam: 'Een lepel siroop gaat in een glas en in een emmer; alleen het glas verkleurt duidelijk', hoog: 214, scenes: [
    ['Een glas met 10 lepels water en een emmer met 1000 lepels water.', { v: 0, k: 0 }],
    ['Doe in allebei één lepel siroop.', { v: 1 }],
    ['Het glas verkleurt duidelijk. In de emmer zie je er bijna niets van. Zo telt ook één worp in een grote proef nauwelijks mee.', { k: 1 }]],
  teken: (s, i) => { const vat = (x, b, h, sterk) => { const y = 178, w = [[x - b / 2, y - h], [x + b / 2, y - h], [x + b * .4, y], [x - b * .4, y]]; return V(w, { k: '#e4f1fb', r: false }) + V(w, { k: '#d6336c', r: false, o: sterk * s.k + .001 }) + lijnpad([[x - b / 2 - 3, y - h - 14], [x - b * .4, y], [x + b * .4, y], [x + b / 2 + 3, y - h - 14]], { d: 3 }); };
    const druppel = (x, y) => i === 1 ? C(x, lerp(30, y, s.v), 8, { k: '#d6336c' }) : ''; return vat(85, 44, 48, .75) + vat(245, 160, 118, .03) + druppel(85, 134) + druppel(245, 70) + T(85, 204, i ? '1 op 10' : '10 lepels', { m: 15 }) + T(245, 204, i ? '1 op 1000' : '1000 lepels', { m: 15 }); } }));

  /* Som 3 met een blauwe en een oranje dobbelsteen: (1, 2) en (2, 1). */
  const OGEN = { 1: [[0, 0]], 2: [[-1, -1], [1, 1]] };
  const steen = (x, y, n, k) => R(x - 30, y - 30, 60, 60, { k }) + OGEN[n].map(([a, b]) => C(x + a * 14, y + b * 14, 5, { k: INKT })).join('');
  zet('ka-stenen', maak({ naam: 'Een blauwe en een oranje dobbelsteen geven op twee manieren samen drie ogen', hoog: 200, scenes: [
    ['Je wilt samen 3 ogen. Neem een blauwe en een oranje dobbelsteen.', {}],
    ['Eerste manier: blauw 1 en oranje 2.', {}],
    ['Tweede manier: blauw 2 en oranje 1. Dat is een ándere worp. Som 3 kan dus op 2 manieren.', {}]],
  teken: (_, i, u) => i === 0 ? steen(140, 90, 1, 1) + T(180, 97, '+', { m: 24 }) + steen(220, 90, 2, 2) + T(180, 160, 'samen 3') : [[1, 2], [2, 1]].slice(0, i).map(([a, b], j) => { const x = j === i - 1 ? u : 1; return `<g opacity="${klem(x).toFixed(2)}">${steen(90, 52 + j * 80, a, 1)}${T(140, 59 + j * 80, '+', { m: 24 })}${steen(190, 52 + j * 80, b, 2)}${T(276, 59 + j * 80, `${a} + ${b} = 3`, { m: 18 })}</g>`; }).join('') }));

  /* Bakje met vijf letters: terugleggen geeft 5 × 5, houden geeft 5 × 4. */
  zet('ka-bakje', maak({ naam: 'Uit een bakje met vijf letters pak je er één; je legt hem terug of je houdt hem', hoog: 214, scenes: [
    ['Een bakje met 5 letters. Voor de eerste plek kun je uit 5 letters kiezen.', { v: 0 }],
    ['Je pakt de C en legt hem terug. Voor de tweede plek heb je weer 5 keuzes: 5 × 5 = 25.', { v: 0 }],
    ['Houd je de C, dan blijven er 4 over. Voor de tweede plek heb je 4 keuzes: 5 × 4 = 20.', { v: 1 }]],
  teken: (s, i, u) => { const weg = i === 1 ? Math.sin(Math.PI * u) : s.v; return V([[90, 96], [270, 96], [286, 180], [74, 180]], { k: 'licht', d: 3 }) + rij(5, j => { const c = j === 2, x = 112 + j * 34, y = c ? lerp(140, 44, weg) : 140; return R(x - 14, y - 16, 28, 32, { k: c ? 2 : 1 }) + T(x, y + 6, 'ABCDE'[j], { m: 18 }); }) + T(180, 206, ['5 keuzes', '5 × 5 = 25', '5 × 4 = 20'][i], { k: BRUIN, m: 18 }); } }));

  /* Drie mensen geven elkaar een hand: 3 × 2 = 6 keer geteld, maar 3 handdrukken. */
  const DP = [[180, 62], [80, 176], [280, 176]], PAAR = [[0, 1], [1, 2], [2, 0]];
  zet('ka-handen', maak({ naam: 'Drie mensen geven elkaar een hand; zes getelde handen zijn drie handdrukken', hoog: 226, scenes: [
    ['Drie mensen geven elkaar allemaal één keer een hand.', { o: 0, v: 0 }],
    ['Ieder telt zijn eigen handen: 2, 2 en 2. Samen 3 × 2 = 6.', { o: 1 }],
    ['Maar elke handdruk is door twee mensen geteld. Er zijn er dus 6 : 2 = 3. Bij wedstrijden gaat dat net zo.', { v: 1 }]],
  teken: (s, i) => { const P = DP.map(([x, y]) => [x, y - 18]), n = PAAR.map(([a, b]) => { const p = P[a], q = P[b], l = Math.hypot(q[0] - p[0], q[1] - p[1]), e = [(q[0] - p[0]) / l, (q[1] - p[1]) / l], d = 7 * (1 - s.v), s1 = z => [p[0] + e[0] * 26 - e[1] * z, p[1] + e[1] * 26 + e[0] * z], s2 = z => [q[0] - e[0] * 26 - e[1] * z, q[1] - e[1] * 26 + e[0] * z]; return s.o ? `<g opacity="${s.o.toFixed(2)}">${s.v > .97 ? L(...s1(0), ...s2(0), { k: BRUIN, d: 6 }) : pijl(...s1(d), ...s2(d), { k: VAK }) + pijl(...s2(-d), ...s1(-d), { k: '#c2410c' })}</g>` : ''; }).join(''); return n + DP.map(([x, y], j) => mens(x, y, j + 1)).join('') + T(180, 216, i === 0 ? '' : i === 1 ? '6 keer geteld' : '3 handdrukken', { m: 18 }); } }));

  /* Galtonbord met 3 rijen: naar vak 0 gaat één route, naar vak 1 gaan er drie. */
  const GA = { rijen: 3, vak1: ['RLL', 'LRL', 'LLR'] }; globalThis.KA_ROUTES = GA;
  GA.pad = r => { let k = 0; return [[180, 26], ...[...r].map((c, i) => { k += c === 'R'; return [180 + (2 * k - i - 1) * 34, 26 + (i + 1) * 44]; })]; };
  /* 12 enveloppen, 3 met een prijs: wat gunstig is, hangt af van de vraag. */
  zet('ka-enveloppen', maak({ naam: 'Twaalf enveloppen; eerst kleuren de drie met een prijs, daarna de negen zonder prijs', hoog: 206, scenes: [
    ['Twaalf enveloppen. In drie ervan zit een prijs: de ster.', { p: 0, g: 0 }],
    ['Vraag: hoe groot is de kans op een prijs? Dan zijn deze 3 gunstig: 3 van de 12.', { p: 1 }],
    ['Vraag: hoe groot is de kans op géén prijs? Dan zijn juist de andere 9 gunstig: 9 van de 12.', { p: 0, g: 1 }]],
  teken: s => rij(12, i => { const x = 34 + (i % 4) * 76, y = 14 + Math.floor(i / 4) * 52, prijs = [1, 6, 11].includes(i), o = prijs ? s.p : s.g; return R(x, y, 62, 40, { k: '#fff' }) + (o > 0 ? R(x, y, 62, 40, { k: 2, o }) : '') + lijnpad([[x, y], [x + 31, y + 22], [x + 62, y]], { d: 1.5 }) + (prijs ? T(x + 31, y + 36, '★', { m: 20, k: VAK }) : ''); }) + T(180, 194, s.p > .5 ? '3 van de 12' : s.g > .5 ? '9 van de 12' : '', { m: 20, k: BRUIN }) }));

  zet('ka-routes', maak({ naam: 'Een bord met drie rijen: één route naar het buitenste vak en drie routes naar het vak ernaast', hoog: 214, scenes: [
    ['Een klein bord met 3 rijen. Bij elke pin gaat het balletje links (L) of rechts (R).', {}],
    ['Naar vak 0 is er maar één route: L, L, L.', {}],
    ['Naar vak 1 zijn er drie: R L L, L R L en L L R. De R mag op elke rij vallen. Daarom komt daar meer terecht.', {}]],
  teken: (_, i, u) => { const lijn = (r, k, d, v) => { const p = GA.pad(r).map(([x, y]) => [x + d, y]), q = loop(p, v); return v > 0 ? lijnpad(q, { k, d: 4.5 }) + C(...q.at(-1), 7, { k: 2 }) : ''; }; return rij(3, a => rij(a + 1, b => C(180 + (2 * b - a) * 34, 26 + a * 44 + 10, 5, { k: INKT }))) + rij(5, j => L(44 + j * 68, 150, 44 + j * 68, 184, { d: 3 })) + L(44, 184, 316, 184, { d: 3 }) + rij(4, j => T(78 + j * 68, 206, j, { m: 18 })) + (i === 1 ? lijn('LLL', '#c2410c', 0, u) : i === 2 ? GA.vak1.map((r, j) => lijn(r, [VAK, '#c2410c', BRUIN][j], (j - 1) * 7, klem(u * 3 - j))).join('') : ''); } }));

  globalThis.HULP_KANS = {
    'toeval': { geen: 'legt één woord uit, met een voorbeeld' }, 'uitkomst': { geen: BEELD },
    'theoretisch': { voorkennis: [{ naar: '../../rekenen/breuken.html', tekst: 'Breuken', waarom: 'Een kans schrijf je vaak als breuk. Daar oefen je vereenvoudigen.' }],
      snap: `<p>Het woord <b>gunstig</b> is verwarrend. Het betekent niet dat je het leuk vindt. Het betekent: de uitkomsten die je <b>zoekt</b>.</p>
<p class="uh-som">12 enveloppen, in 3 zit een prijs. Vraag je naar een prijs, dan zijn er 3 gunstig: 3/12 = 25%. Vraag je naar géén prijs, dan zijn er 9 gunstig: 9/12 = 75%.</p>${anim('ka-enveloppen')}`
    },
    'experimenteel': { geen: BEELD }, 'relatief': { geen: 'de som staat voorgedaan bij het beeld' },
    'herhalingen': {
      snap: `<p>Waarom schommelt een grote proef minder? Denk aan <b>siroop</b>. Eén lepel in een glas proef je goed. Diezelfde lepel in een emmer merk je amper.</p>${anim('ka-siroop')}`
    },
    'zeven': {
      snap: `<p>Waarom tellen 1 + 2 en 2 + 1 allebei mee? Met twee gelijke dobbelstenen zie je het verschil niet. Geef ze in gedachten een <b>kleur</b>, dan wel.</p>${anim('ka-stenen')}`
    },
    'boom': { geen: 'het voorbeeld schrijft alle zes menu’s uit' },
    'herhaling': {
      snap: `<p>Twijfel je tussen <b>met</b> en <b>zonder</b> herhaling? Denk aan een bakje met letters. Leg je een letter <b>terug</b>, dan mag hij nog een keer. <b>Houd</b> je hem, dan is er voor de volgende plek één keuze minder.</p>${anim('ka-bakje')}`
    },
    'tellen': { geen: 'de som staat voorgedaan; het beeld is het rooster waarin je telt' },
    'verwacht': {
      snap: `<p>Waarom deel je bij een halve competitie door <b>2</b>? Denk aan handen schudden. Jij telt de hand die je geeft. De ander telt diezelfde hand ook.</p>${anim('ka-handen')}`
    },
    'graaf': { geen: 'het voorbeeld doet het vergelijken van twee routes voor' },
    'binomiaal': {
      snap: `<p>Waarom komen er meer balletjes in het midden? Niet omdat het bord ze daarheen duwt. Er zijn gewoon meer <b>routes</b> naartoe.</p>
<p>Naar het buitenste vak moet het balletje elke keer dezelfde kant op. Voor een vak in het midden mag de volgorde wisselen.</p>${anim('ka-routes')}`
    },
    vervolg: [
      { naar: '../statistieklab.html', tekst: 'Statistiek', waarom: 'Daar verwerk je de uitkomsten van een proef in tabellen en diagrammen.' },
      { naar: '../tellen-en-kansregels.html', tekst: 'Tellen en kansregels', waarom: 'Voor havo en vwo: daar tel je handig hoeveel mogelijkheden er zijn.' }
    ]
  };
})();
