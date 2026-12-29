/* Koershoekmeter — hulpteksten bij de uitlegstappen (uitrol #2276, regels in LABSTIJL.md §7a), met vier animaties.
   Sleutel = de vaste stap-ID uit STEPS in koershoekmeter.html; koers-kaart hoort bij de lijst Zo meet je een koershoek op een kaart.
   `geen` = waarom een stap geen knop heeft. Gewoon script: zet window.HULP_KOERSHOEKMETER. De knoppen komen uit gedeeld/uitleghulp.js,
   de tekenhulp uit wiskunde/uitlegbeeld.js, de echte koershoekmeter uit wiskunde/meetinstrumenten.js. Getest in bronnen/tests/uitleghulp-ronde-12.test.mjs */
(function () {
  const { maak, zet, T, L, V, C, boog, punt, pijl, pk, rij, klem, BRUIN, INKT } = window.WisBeeld, WisMeet = window.WisMeet;
  const ROOD = '#c2410c', D = window.KOERSHULP = {};
  /* Koersen tellen vanaf boven met de klok mee; WisBeeld telt vanaf rechts tegen de klok in. */
  const k = D.koers = h => 90 - h;

  /* Een weegschaal die al 40 g aanwijst als er niets op ligt. */
  zet('ko-weegschaal', maak({ naam: 'Een keukenweegschaal staat eerst niet op nul en daarna wel', hoog: 214, scenes: [
    ['Er ligt niets op deze weegschaal. Toch wijst hij 40 aan. Alles wat je weegt, wordt dan 40 te veel.', { w: 40, a: 0 }],
    ['Zet hem eerst op 0. Dat is de beginstand.', { w: 0 }],
    ['Leg nu de appel erop. Hij wijst 150 aan, en dat klopt.', { w: 150, a: 1 }]],
  teken: s => { const X = 180, Y = 140, h = w => 210 - 240 * w / 200; return V([[110, 196], [130, 78], [230, 78], [250, 196]], { k: 'licht' }) + L(105, 66, 255, 66, { d: 7 }) + L(180, 66, 180, 78, { d: 5 }) + C(X, Y, 46, { k: 0, d: 3 }) + rij(5, j => L(...pk(X, Y, 38, h(50 * j)), ...pk(X, Y, 45, h(50 * j)))) + L(X, Y, ...pk(X, Y, 36, h(s.w)), { k: ROOD, d: 4 }) + C(X, Y, 4, { k: ROOD, r: false }) + (s.a > .01 ? C(180, 40 - 40 * (1 - s.a), 21, { k: '#e2685a', o: s.a }) + L(180, 20 - 40 * (1 - s.a), 186, 11 - 40 * (1 - s.a), { k: '#5c8a3a', d: 4, o: s.a }) : '') + T(306, 146, `${Math.round(s.w)} g`, { m: 20, k: ROOD }); } }));

  /* De echte koershoekmeter op een hoek van 110°: benen op koers 30 en 140. Met de noordpijl op het verkeerde been lees je 250° af. */
  D.hoek = { van: 30, naar: 140 };
  zet('ko-wijzer', maak({ naam: 'De koershoekmeter ligt op een hoek, eerst met de noordpijl op het verkeerde been en dan op het goede been', hoog: 256, scenes: [
    ['Je wilt de hoek bij het rode boogje meten. De noordpijl ligt nu op het onderste been. Is dat het goede been?', { n: 140, a: 0 }],
    ['Draai de rode lijn met de klok mee naar het andere been. Hij gaat buitenom, niet over het boogje. Verkeerd been!', { a: 250 }],
    ['Zet de rode lijn terug op 0. Leg de noordpijl op het andere been.', { n: 30, a: 0 }],
    ['Nu gaat de rode lijn precies over het boogje. Dit is het goede been.', { a: 110 }]],
  teken: (s, i) => { const X = 124, Y = 128, r = 116, d = D.hoek, b = h => pk(X, Y, r, k(h)), veeg = i % 2 && s.a > 1 ? punt(X, Y, 74, k(s.n + s.a), k(s.n), { k: i === 1 ? '#c9d3e0' : 2, r: false, o: .7 }) : '';
    return veeg + L(X, Y, ...b(d.van), { d: 5 }) + L(X, Y, ...b(d.naar), { d: 5 }) + WisMeet.koershoekmeter({ x: X, y: Y, rot: s.n, a: s.a, m: .58 }) + boog(X, Y, 24, k(d.naar), k(d.van), { k: ROOD, d: 5 }) + T(300, 120, i % 2 ? `${Math.round(s.a)}°` : '0°', { m: 24, k: '#d1124e' }) + (i === 1 ? T(300, 150, '✗ buitenom', { m: 16, k: '#b3261e' }) : i === 3 ? T(300, 150, '✓ goede been', { m: 16, k: '#17703f' }) : ''); } }));

  /* Een bestemming linksboven: 50° linksom, maar de koershoek is 310°. Met de echte koershoekmeter; het vergrootglas laat de schaal zien. */
  D.links = 310;
  zet('ko-lang', maak({ naam: 'Met de koershoekmeter wordt de koershoek naar een eiland linksboven gemeten', hoog: 256, scenes: [
    ['Het eiland ligt links van het noorden. Linksom is het maar een klein stukje.', { l: 50, a: 0, z: 0 }],
    ['Toch draai je de rode lijn met de klok mee. Hij neemt de lange weg: via rechts, onder en links.', { l: 0, a: 310 }],
    ['Lees af bij de rode lijn: 310°. Zo bedoelt iedereen op zee met 310° precies dezelfde richting.', { z: 1 }]],
  teken: (s, i) => { const X = 124, Y = 128, m = .58, p = pk(X, Y, 62, k(310)), q = pk(0, 0, 148 * 1.6, k(310)), lx = 300, ly = 100;
    return `<ellipse cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" rx="19" ry="12" fill="#ead9a8" stroke="${INKT}" stroke-width="2"/>` + (s.a > 1 ? punt(X, Y, 74, k(s.a), k(0), { k: 2, r: false, o: .35 }) : '') + (s.l > 1 ? boog(X, Y, 40, k(0), k(0) + s.l, { k: BRUIN, d: 5, s: 1 }) : '') + V([[X - 8, Y + 12], [X - 8, Y - 5], [X, Y - 16], [X + 8, Y - 5], [X + 8, Y + 12]], { k: 1 }) + WisMeet.koershoekmeter({ x: X, y: Y, a: s.a, m })
      + (s.z > .02 ? `<g opacity="${s.z.toFixed(2)}"><clipPath id="ko-lens"><circle cx="${lx}" cy="${ly}" r="50"/></clipPath><circle cx="${lx}" cy="${ly}" r="50" fill="#fff"/><g clip-path="url(#ko-lens)">${WisMeet.koershoekmeter({ x: lx - q[0], y: ly - q[1], a: 310, m: 1.6 })}</g>${C(lx, ly, 50, { k: 'none', d: 4 })}</g>` : '') + (i ? T(lx, 186, `${Math.round(s.a)}°`, { m: 24, k: '#d1124e' }) : ''); } }));

  /* Een landingsbaan met de nummers 06 en 24. */
  D.baan = { koers: 60, nr: h => Math.round(h / 10) };
  zet('ko-baan', maak({ naam: 'Een vliegtuig vliegt langs een landingsbaan met de nummers 06 en 24', hoog: 236, scenes: [
    ['Op elke landingsbaan staan aan de uiteinden nummers. Hier 06 en 24.', { u: 0, t: 0 }],
    ['Dit vliegtuig vliegt koers 60°. Laat de laatste nul weg: 06.', { u: 1 }],
    ['De andere kant op is een halve slag verder: 60 + 180 = 240°. Daarom staat daar 24.', { u: 1, t: 1 }]],
  teken: (s, i) => { const X = 172, Y = 128, q = (a, b) => { const [x, y] = pk(0, 0, 1, k(60)); return [X + a * x - b * y, Y + a * y + b * x]; }, nr = (a, t, draai) => { const [x, y] = q(a, 0); return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${draai})"><text y="7" font-size="20" font-weight="700" text-anchor="middle" fill="#fff">${t}</text></g>`; }, vlieg = (a, om, kl) => { const [x, y] = q(a, -46), d = om ? 240 : 60; return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${d})"><path d="M0 -20l4 12 20 12v5l-20 -5 -1 12 7 6v3l-10 -3 -10 3v-3l7 -6 -1 -12 -20 5v-5l20 -12z" fill="${kl}" stroke="${INKT}" stroke-width="1.5"/></g>`; };
    return V([q(-138, -20), q(138, -20), q(138, 20), q(-138, 20)], { k: '#5b6472' }) + rij(5, j => L(...q(-72 + 32 * j, 0), ...q(-56 + 32 * j, 0), { k: '#fff', d: 3 })) + nr(-112, '06', 60) + nr(112, '24', 240) + (s.t < .5 ? vlieg(-110 + 130 * s.u, false, '#f4b03c') : vlieg(110 - 130 * klem(2 * s.t - 1), true, '#e39bc4')) + pijl(326, 226, 326, 178, { k: INKT, d: 2.5 }) + T(340, 188, 'N', { m: 16 }) + (i ? T(66, 34, i === 1 ? 'koers 60°' : 'koers 240°', { m: 17, k: ROOD }) : ''); } }));

  window.HULP_KOERSHOEKMETER = {
    'beginstand': { voorkennis: [{ naar: 'geodriehoek.html', tekst: 'Geodriehoek', waarom: 'Daar meet je eerst hoeken tot 180°.' }],
      snap: `<p>Waarom eerst de <b>beginstand</b>? De rode lijn moet bij 0 beginnen. Anders tel je te veel of te weinig. Bij een weegschaal is dat net zo.</p><div data-uh-anim="ko-weegschaal"></div>` },
    'midden': { geen: 'één duidelijke handeling; het beeld doet het voor' },
    'noordpijl': {
      snap: `<p>Welk <b>been</b> kies je? De rode lijn draait altijd met de klok mee, net als een wijzer. Hij moet over het boogje gaan.</p><div data-uh-anim="ko-wijzer"></div><p>Op dat been leg je de noordpijl.</p>` },
    'rode-lijn': { geen: 'het beeld laat de draai zien; de hulp over de draairichting staat bij de stap ervoor' },
    'aflezen': { geen: 'het vergrootglas laat zien waar je afleest' },
    'koers-kaart': {
      snap: `<p>Ligt je bestemming <b>links</b>? Dan wil je misschien linksom draaien. Dat mag niet: een koershoek telt altijd vanaf het noorden met de klok mee. Hij kan dus groter zijn dan 180°.</p><div data-uh-anim="ko-lang"></div>`,
      meer: `<p>Piloten gebruiken ook koersen. Een baan op Schiphol heet <b>06-24</b>. Dat zijn geen huisnummers, maar twee koersen zonder de laatste nul.</p><div data-uh-anim="ko-baan"></div><p>De nummers zijn afgerond. Ze gaan uit van het noorden dat een kompas aanwijst.</p>` },
    vervolg: [
      { naar: '../aardrijkskunde/kaarten-lezen/index.html', tekst: 'Kaarten lezen', waarom: 'Daar oefen je verder met kaarten, met schaal en hoogtelijnen.' },
      { naar: 'sinusregel-cosinusregel.html', tekst: 'Sinusregel en cosinusregel', waarom: 'Voor havo en vwo: daar bereken je afstanden met koersen.' }
    ]
  };
})();
