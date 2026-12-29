/* Hulpteksten bij Uitleg van Geodriehoek (gedeeld/uitleghulp.js, regels: LABSTIJL.md §7a), met vijf animaties (uitlegbeeld.js).
   Stap-ID's: STEPS in geodriehoek.html, plus het blok Twee getallenbogen. Getest in bronnen/tests/uitleghulp-wiskunde.test.mjs */
(function () {
  const { maak, zet, T, L, V, C, boog, lijnpad, pk, rij, BRUIN, VAK, INKT } = globalThis.WisBeeld;
  const anim = n => `<div data-uh-anim="${n}"></div>`;

  /* De hoek van een blad papier is 90°. Schuif hem op het hoekpunt en kijk of het andere been eronder verdwijnt. */
  zet('geo-papier', maak({ naam: 'De hoek van een blad papier schuift over een stompe en over een scherpe hoek', hoog: 210, scenes: [
    ['Een hoek en een blad papier. De hoek van het papier is recht: 90°.', { h: 125, dx: 95, dy: -8 }],
    ['Leg de hoek van het papier op het hoekpunt, met een rand langs een been. Het andere been steekt buiten het papier: stomp.', { dx: 0, dy: 0 }],
    ['Bij deze hoek ligt het andere been onder het papier. Hij is kleiner dan 90°: scherp.', { h: 50 }]],
  teken: s => { const X = 150, Y = 180, q = pk(X, Y, 130, s.h); return L(X, Y, X + 150, Y, { d: 4 }) + L(X, Y, ...q, { d: 4 }) + `<g opacity=".86">${V([[X + s.dx, Y + s.dy], [X + s.dx + 110, Y + s.dy], [X + s.dx + 110, Y + s.dy - 140], [X + s.dx, Y + s.dy - 140]], { k: 'licht' })}</g>` + L(X, Y, ...q, { d: 2, s: 1 }) + T(X + s.dx + 55, Y + s.dy - 116, 'papier') + boog(X, Y, 26, 0, s.h, { k: BRUIN }) + C(X, Y, 4, { k: INKT }); } }));

  /* Een been langer maken verandert de hoek niet. */
  const half = (X, Y, r) => boog(X, Y, r, 0, 180, { k: VAK }) + L(X - r, Y, X + r, Y, { k: VAK }) + rij(19, i => { const a = pk(X, Y, r, i * 10), b = pk(X, Y, r - (i % 9 ? 7 : 12), i * 10); return L(...a, ...b, { k: VAK, d: 1.5 }); });
  zet('geo-benen', maak({ naam: 'De benen van een hoek van 40 graden worden langer; de hoek blijft gelijk', hoog: 210, scenes: [
    ['De benen zijn te kort. Ze komen niet tot de getallen.', { l: 62 }],
    ['Maak beide benen langer met een liniaal. Nu kun je aflezen: 40°.', { l: 158 }],
    ['De benen zijn langer, maar ze staan niet verder open. De hoek was al 40°.', { l: 158 }]],
  teken: (s, i) => { const X = 180, Y = 180, e = pk(X, Y, s.l, 40), k = pk(X, Y, 62, 40); return half(X, Y, 118) + T(...pk(X, Y + 5, 134, 90), '90', { m: 14, k: VAK }) + (s.l > 62.5 ? L(...k, ...e, { k: BRUIN, d: 3 }) + L(X + 62, Y, X + s.l, Y, { k: BRUIN, d: 3 }) : '') + L(X, Y, ...k, { d: 4 }) + L(X, Y, X + 62, Y, { d: 4 }) + boog(X, Y, 30, 0, 40, { k: BRUIN }) + T(...pk(X, Y + 6, 48, 20), i ? '40°' : '?', { m: 16 }); } }));

  /* Dezelfde hoek van 60°, een keer vanaf rechts en een keer vanaf links geteld. */
  /* De echte geodriehoek (meetinstrumenten.js) schuift met de nul naar het hoekpunt en draait dan. */
  zet('geo-schuif', maak({ naam: 'Een geodriehoek schuift met de nul naar het hoekpunt en draait daarna tot de lange kant op een been ligt', hoog: 252, scenes: [
    ['De geodriehoek ligt ergens op het blad. De nul zit in het midden van de lange kant.', { x: 236, y: 112, d: -25 }],
    ['Eerst schuiven: leg de nul precies op het hoekpunt. Houd hem daar vast.', { x: 130, y: 196 }],
    ['Dan draaien: tot de lange kant op een been ligt.', { d: 0 }]],
  teken: s => L(130, 196, 330, 196, { d: 4 }) + L(130, 196, ...pk(130, 196, 170, 65), { d: 4 }) + globalThis.WisMeet.geodriehoek({ x: s.x, y: s.y, rot: 180 - s.d, m: .42, o: .9 }) + C(s.x, s.y, 4.5, { k: 2 }) }));

  /* Twee kleuren vullen samen de halve cirkel: 30 + 150, 60 + 120. */
  zet('geo-samen', maak({ naam: 'Een wijzer verdeelt een halve cirkel in twee stukken die samen steeds 180 graden zijn', hoog: 206, scenes: [
    ['Een halve cirkel is 180°. De wijzer staat op 60 van rechts. Van links is dat 120.', { h: 60 }],
    ['Zet de wijzer op 30. Rechts wordt het stuk kleiner, links wordt het precies zo veel groter: 150.', { h: 30 }],
    ['Op 90 zijn ze even groot. Samen blijft het altijd 180.', { h: 90 }]],
  teken: s => { const vlak = (a, b, k) => V([[180, 176], ...Array.from({ length: 31 }, (_, i) => pk(180, 176, 128, a + (b - a) * i / 30))], { k }), q = (h, t) => T(...pk(180, 182, 82, h), t, { m: 20 }); return vlak(0, s.h, 2) + vlak(s.h, 180, 1) + L(180, 176, ...pk(180, 176, 146, s.h), { d: 4 }) + q(s.h / 2, Math.round(s.h) + '°') + q((180 + s.h) / 2, 180 - Math.round(s.h) + '°'); } }));

  zet('geo-kanten', maak({ naam: 'Een hoek van 60 graden wordt vanaf rechts en vanaf links geteld op de gradenboog', hoog: 220, scenes: [
    ['Twee rijen getallen. De blauwe rij begint rechts bij 0. De bruine rij begint links bij 0.', {}],
    ['Het been ligt rechts. Daar begin je. Loop langs de blauwe rij: 0, 10, 20 … tot 60.', {}],
    ['Nu ligt het been links. Begin dáár. Loop langs de bruine rij: 0, 10, 20 … tot 60.', {}]],
  teken: (_, i, u) => { const X = 180, Y = 190, links = i === 2, h = 60 * u, van = links ? 180 : 0, tot = links ? 180 - h : h;
    const getallen = (r, op, k) => rij(7, j => { const g = j * 30, [x, y] = pk(X, Y, r, g); return T(x, y + 5, op ? 180 - g : g, { m: 14, k }); });
    return half(X, Y, 118) + (i ? L(X, Y, X + (links ? -160 : 160), Y, { d: 4 }) + L(X, Y, ...pk(X, Y, 165, links ? 120 : 60), { d: 4 }) + boog(X, Y, 118, van, tot, { k: '#c2410c', d: 7 }) + C(...pk(X, Y, 118, tot), 8, { k: 2 }) : '') + getallen(92, false, VAK) + getallen(138, true, BRUIN); } }));

  globalThis.HULP_GEODRIEHOEK = {
    'scherp-stomp': { voorkennis: [{ naar: '../rekenen/hoeken-figuren.html', tekst: 'Lijnen, hoeken en figuren', waarom: 'Daar leer je de namen van hoeken en lijnen.' }],
      snap: `<p>Je weet niet zeker of een hoek groter is dan 90°? Pak een <b>blad papier</b>. De hoek van het papier is precies 90°.</p>
<p>Leg hem op het hoekpunt. Steekt het andere been erbuiten, dan is de hoek stomp.</p>${anim('geo-papier')}`
    },
    'neerleggen': {
      snap: `<p>De nul zit <b>niet</b> op een punt van de geodriehoek. Hij zit in het midden van de lange kant.</p>
<p>Doe het in twee keer. <b>Eerst schuiven:</b> de nul op het hoekpunt. Houd hem daar vast. <b>Dan draaien:</b> tot de lange kant op een been ligt. Zie je het andere been niet onder de geodriehoek? Draai dan een halve slag.</p>${anim('geo-schuif')}`,
      meer: `<p>Is een been te kort om af te lezen? Maak het gewoon <b>langer</b>. De hoek verandert daar niet van.</p>
<p>Een hoek zegt hoe ver de benen <b>openstaan</b>. Hoe lang ze zijn, maakt niet uit.</p>${anim('geo-benen')}`
    },
    'tellen': { geen: 'het struikelpunt (welke rij?) staat bij Twee getallenbogen, op dezelfde pagina' },
    'aflezen': { geen: 'het beeld vergroot de plek; de controle met scherp of stomp staat in de stap' },
    'getallenbogen': {
      snap: `<p>Kijk niet eerst naar het antwoord, maar naar het <b>begin</b>. Zet je vinger op het been langs de lange kant. Welke rij heeft daar een 0? Die rij gebruik je.</p>${anim('geo-kanten')}`,
      meer: `<p>De twee getallen op één plek zijn <b>samen altijd 180</b>. Waar 60 staat, staat ook 120. Waar 30 staat, staat ook 150.</p>${anim('geo-samen')}
<p>Dat komt doordat een halve cirkel 180° is. Wat je van rechts telt en wat je van links telt, vult samen de hele boog.</p>`
    },
    vervolg: [
      { naar: 'koershoekmeter.html', tekst: 'Koershoekmeter', waarom: 'Daar meet je hoeken tot 360° met een rond instrument.' },
      { naar: 'vlakke-figuren/hoeken-driehoek.html#uitleg', tekst: 'Hoeken in een driehoek', waarom: 'Daar reken je een hoek uit zonder te meten.' }]
  };
})();
