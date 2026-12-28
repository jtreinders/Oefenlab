/* Animaties onder de hulpknoppen van Stoffen (LABSTIJL.md §7a: roepen de woorden een beeld op, teken dat beeld dan).
   De teksten staan in bronnen/stoffenlab/src/uitleghulp.js; daar staat ook welke animatie bij welke stap hoort.
   Tekenmotor: uitlegbeeld.js. Volume bepalen (ev-…) staat ook in Meten en eenheden, dus dat lab laadt dit bestand ook.
   Getest met: node --test bronnen/tests/uitleghulp-stoffen.test.mjs */
(function () {
  if (!globalThis.UitlegBeeld) return;
  const { maak, zet, INKT, KLEUR } = globalThis.UitlegBeeld;
  const WATER = '#cfe6f7', WATERLIJN = '#4a86b8', OLIE = '#f6cf5a', HUID = '#f2c9a5', HOUT = '#d9a566', METAAL = '#c3cad6', BRUIN = '#8a5a00', KOPER = '#d08a55';
  const f = x => (+x).toFixed(1), rij = (n, g) => Object.fromEntries(Array.from({ length: n }, (_, i) => g(i)));
  const lijnen = `stroke="${INKT}" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" vector-effect="non-scaling-stroke"`;
  /* Korte schrijfwijzen voor de dingen in een scène. */
  const T = (x, y, t, o) => ['tekst', x, y, { t, ...o }], B = (x, y, r, k, o) => ['bol', x, y, { r, k, ...o }];
  const R = (x, y, b, h, k, o) => ['blok', x, y, { b, h, k, ...o }], L = (x, y, dx, dy, o) => ['lijn', x, y, { dx, dy, ...o }], P = (x, y, dx, dy, o) => ['pijl', x, y, { dx, dy, ...o }];
  const V = (x, y, svg, o) => ['vorm', x, y, { svg, rot: 0, zx: 1, zy: 1, ...o }];      // losse tekening, te draaien (rot) en te rekken (zx, zy)
  const G = (x, y, o) => ['glas', x, y, { b: 80, h: 100, v: 60, k: WATER, d: 1, ...o }]; // glas; (x, y) is het midden van de bodem, v de hoogte van de vloeistof
  const vlak = (d, k, o = '') => `<path d="${d}" fill="${k}" ${lijnen} ${o}/>`, tafel = (y, x = 20, b = 320) => L(x, y, b, 0, { d: 3 });
  const soorten = {
    vorm: r => `<g transform="rotate(${f(r.rot)}) scale(${r.zx.toFixed(3)} ${r.zy.toFixed(3)})">${r.svg}</g>`,
    glas: r => `<rect x="${f(-r.b / 2)}" y="${f(-r.v)}" width="${f(r.b)}" height="${f(Math.max(0, r.v))}" fill="${r.k}" fill-opacity="${r.d.toFixed(2)}"/>${r.v > 1 ? `<path d="M${f(-r.b / 2)} ${f(-r.v)}h${f(r.b)}" stroke="${WATERLIJN}" stroke-width="1.5"/>` : ''}<path d="M${f(-r.b / 2)} ${f(-r.h)}V-5q0 5 5 5H${f(r.b / 2 - 5)}q5 0 5 -5V${f(-r.h)}" fill="none" ${lijnen}/>`,
    pop: r => `<g transform="rotate(${f(r.rot || 0)}) scale(${r.z.toFixed(3)})"><circle cy="-24" r="7" fill="${HUID}" ${lijnen}/><path d="M-8 0v-9q0 -7 8 -7t8 7v9z" fill="${KLEUR[r.k] || r.k}" ${lijnen}/></g>`,
    vlam: (r, n) => `<g transform="scale(${r.m.toFixed(3)} ${(r.m * (1 + .07 * Math.sin(n * 70))).toFixed(3)})"><path d="M0 0C-20 -8 -18 -32 0 -56C18 -32 20 -8 0 0Z" fill="${r.k}" fill-opacity="${r.d ?? 1}" stroke="${r.rand}" stroke-width="2"/></g>`,
    /* n bolletjes die blijven lopen over (dx, dy); aan het eind vervagen ze. */
    stroom: (r, n) => Array.from({ length: r.n }, (_, i) => { const u = (i / r.n + n * (r.v || 4)) % 1, x = r.dx * u + Math.sin(i * 2.4) * r.b * (r.uit ? u : 1); return `<circle cx="${f(x)}" cy="${f(r.dy * u)}" r="${f(r.r)}" fill="${KLEUR[r.k] || r.k}" stroke="${INKT}" stroke-width="1" opacity="${Math.min(1, (1 - u) * 3, u * 8).toFixed(2)}"/>`; }).join(''),
    meter: r => `<rect x="-7" y="-112" width="14" height="116" rx="7" fill="#fff" ${lijnen}/><circle r="13" cy="8" fill="${KLEUR[2]}" ${lijnen}/><rect x="-3.5" y="${f(-r.v * 100)}" width="7" height="${f(r.v * 100 + 4)}" fill="${KLEUR[2]}"/>`,
    gezicht: r => `<circle r="28" fill="${HUID}" ${lijnen}/><circle r="28" fill="#b9c79a" fill-opacity="${(r.ziek * .8).toFixed(2)}"/>${r.ziek > .7 ? `<path d="M-15 -7l8 8m0 -8l-8 8M7 -7l8 8m0 -8l-8 8" fill="none" ${lijnen}/>` : `<circle cx="-10" cy="-5" r="3" fill="${INKT}"/><circle cx="10" cy="-5" r="3" fill="${INKT}"/>`}<path d="M-11 12q11 ${f(r.mond * 11)} 22 0" fill="none" ${lijnen}/>`
  };
  const A = {};
  const an = (naam, wat, hoog, scenes, extra = {}) => { A[naam] = zet(naam, maak({ naam: wat, hoog, soorten, scenes: scenes.map(([tekst, items]) => ({ tekst, items })), ...extra })); };
  const geel = (x, y, m, o) => ['vlam', x, y, { m, k: '#f7b733', rand: '#c2410c', ...o }], blauw = (x, y, m, d = .35) => ['vlam', x, y, { m, k: '#9cc4f0', rand: '#7aa3d8', d }];
  const DRUPPEL = `<path d="M0 -10C5 -3 7 1 7 4A7 7 0 0 1 -7 4C-7 1 -5 -3 0 -10Z" fill="#8fc1e8" ${lijnen}/>`;
  const druppel = (x, y, z = 1, o) => V(x, y, DRUPPEL, { zx: z, zy: z, ...o }), pop = (x, y, k = 1, z = 1, o) => ['pop', x, y, { k, z, ...o }];
  const brander = (x, y) => V(x, y, vlak('M-9 0H9V62H-9Z', METAAL) + vlak('M-30 62H30V72H-30Z', METAAL));
  /* Vaste, onregelmatige plekken voor deeltjes in een rechthoek. */
  const strooi = (n, x, y, b, h) => Array.from({ length: n }, (_, i) => [x + ((i * .7549 + .13) % 1) * b, y + ((i * .5698 + .2) % 1) * h]);
  const weegschaal = (x, y, t, b = 130) => ({ plaat: R(x, y, b, 9, METAAL), voet: R(x, y + 26, b - 14, 42, 'grijs'), venster: R(x, y + 26, 84, 28, 'wit', { t, m: 17 }) });

  /* ---------- Veilig werken ---------- */
  const gez = (x, mond, ziek, o) => ['gezicht', x, 118, { mond, ziek, ...o }], gift = { h1: T(95, 24, 'schadelijk'), h2: T(265, 24, 'giftig'), n: T(180, 60, 'een beetje') }, hap = (n, x, k, op) => ({ ['d' + n]: B(x, op ? 126 : 60, 8, k, { o: op ? 0 : 1 }) });
  an('st-giftig', 'Twee gezichten krijgen even weinig van een stof. Het ene krijgt hoofdpijn, het andere wordt heel ziek.', 196, [
    ['Twee mensen krijgen evenveel van een stof binnen: een klein beetje.', { ...gift, a: gez(95, 1, 0), b: gez(265, 1, 0), ...hap(1, 95, 1), ...hap(2, 265, 2) }],
    ['Schadelijk: je kunt er last van krijgen, zoals hoofdpijn.', { ...gift, a: gez(95, -.6, .15), b: gez(265, 1, 0), ...hap(1, 95, 1, 1), ...hap(2, 265, 2), pijn: V(95, 82, '<path d="M-22 -4l-8 -9M0 -10v-11M22 -4l8 -9" fill="none" stroke="#8a5a00" stroke-width="3" stroke-linecap="round"/>'), t1: T(95, 176, 'last') }],
    ['Giftig: hetzelfde kleine beetje kan je al heel ziek maken of doden.', { ...gift, a: gez(95, -.6, .15), b: gez(265, -1, 1), ...hap(2, 265, 2, 1), t1: T(95, 176, 'last'), t2: T(265, 176, 'levensgevaar') }]
  ]);
  const schaal = V(180, 170, vlak('M-90 -14Q-84 12 -60 12H60Q84 12 90 -14Z', '#eef1f6')), mg = R(180, 152, 74, 10, METAAL), wit = m => ['vlam', 180, 150, { m, k: '#fffbe0', rand: '#e0a400' }];
  an('st-magnesiumbrand', 'Magnesium brandt in een schaaltje. Met water wordt het vuur groter, met zand gaat het uit.', 196, [
    ['Magnesium brandt met een felle, witte vlam. Het is heel heet.', { schaal, mg, v: wit(1.1) }],
    ['Je giet er water op. Het hete magnesium reageert met het water.', { schaal, mg, v: wit(1.1), w: ['stroom', 262, 20, { n: 7, dx: -66, dy: 116, b: 5, r: 6, k: 4 }], t: T(300, 30, 'water') }],
    ['Er ontstaat waterstof. Dat gas brandt ook: het vuur wordt juist groter.', { schaal, mg, v: wit(2.35), g1: B(128, 70, 14, 'wit', { t: 'H₂', m: 14, tril: 4 }), g2: B(236, 84, 14, 'wit', { t: 'H₂', m: 14, tril: 4 }), g3: B(238, 40, 14, 'wit', { t: 'H₂', m: 14, tril: 4 }) }],
    ['Zand dekt het af. Er kan geen zuurstof meer bij. Het vuur gaat uit.', { mg, zand: V(180, 160, vlak('M-80 0Q-40 -46 0 -48T80 0Z', '#e8cf97')), schaal, o1: B(100, 60, 14, 4, { t: 'O₂', m: 14, tril: 3 }), o2: B(180, 44, 14, 4, { t: 'O₂', m: 14, tril: 3 }), o3: B(262, 62, 14, 4, { t: 'O₂', m: 14, tril: 3 }) }]
  ]);
  /* Fles rechtop getekend; bij rot -115 ligt de linkerkant (x < 0) onder. */
  const FLES = `${vlak('M-11 -58H11V-36Q26 -30 26 -14V52Q26 58 20 58H-20Q-26 58 -26 52V-14Q-26 -30 -11 -36Z', '#e3d3bd')}<path d="M-24 6H24V51Q24 56 19 56H-19Q-24 56 -24 51Z" fill="#c4b5fd" opacity=".55"/>`;
  const etiket = (kant, vies) => `<g transform="translate(${kant * 13} 14)"><rect x="-12" y="-26" width="24" height="54" fill="#fff" ${lijnen}/>${vies ? '<path d="M-8 -20q6 12 0 20t3 22M4 -22q-6 14 2 22t-3 22" fill="none" stroke="#7d6bb0" stroke-width="7" opacity=".75"/>' : '<path d="M-7 -18H7M-7 -8H7M-7 2H7M-7 12H4" stroke="#16233b" stroke-width="2.5"/>'}</g>`;
  const HAND = vlak('M150 -44H60Q36 -44 30 -26L22 -6Q20 4 28 4T40 -6L46 2Q50 8 57 2L60 -6Q66 6 74 0L78 -8Q88 2 94 -8L104 -14H150Z', HUID);
  const flesplek = (x, y) => { const h = -115 * Math.PI / 180; return [196 + x * Math.cos(h) - y * Math.sin(h), 92 + x * Math.sin(h) + y * Math.cos(h)]; };
  const schenk = kant => ({ straal: L(...flesplek(-6, -62), -1, 62, { k: '#a78bfa', d: 6 }), bak: G(112, 188, { b: 70, h: 46, v: 24, k: '#c4b5fd' }), fles: V(196, 92, FLES + etiket(kant), { rot: -115 }), hand: V(150, 72, HAND) });
  const LIP = B(...flesplek(-13, -56), 5, '#a78bfa'), staand = kant => ({ fles: V(196, 104, FLES + etiket(kant), { rot: 0 }) }), RAND = B(182, 50, 5, '#a78bfa'), beneden = { spoor: L(181, 50, -11, 86, { k: '#a78bfa', d: 4 }), dr: B(169, 140, 5, '#a78bfa') };
  an('st-etiket', 'Een fles waaruit geschonken wordt. Daarna loopt er een druppel langs de fles, over het etiket of juist aan de andere kant.', 200, [
    ['Je schenkt. Hier zit het etiket aan de onderkant.', { ...schenk(-1), dr: LIP }],
    ['Je zet de fles recht. Aan de rand hangt nog een druppel.', { ...staand(-1), dr: RAND }],
    ['De druppel loopt naar beneden, precies over het etiket. Het is onleesbaar. Wat zit erin?', { ...staand(-1), vies: V(196, 104, etiket(-1, 1)), ...beneden, q: T(262, 116, '?', { m: 44 }) }],
    ['Nu houd je het etiket naar je handpalm. Het zit boven.', { ...schenk(1), dr: LIP }],
    ['De druppel loopt weer aan dezelfde kant, maar daar zit geen etiket. Het blijft schoon en leesbaar.', { ...staand(1), ...beneden, ok: T(262, 116, '✓', { m: 40 }) }]
  ], { duur: 28000 });
  const bord = (x, y, soort) => V(x, y, { deur: `<rect x="-22" y="-22" width="44" height="44" fill="#17803d" ${lijnen}/><path d="M-13 0H10M2 -9L12 0L2 9" fill="none" stroke="#fff" stroke-width="5"/>`, brand: `<rect x="-22" y="-22" width="44" height="44" fill="#c8281e" ${lijnen}/><path d="M-10 -8h12v22h-12zM-7 -8v-6h9l8 7M10 14C4 8 9 4 12 -2C18 5 18 10 10 14Z" fill="#fff"/>`, nee: '<circle r="21" fill="#fff" stroke="#c8281e" stroke-width="6"/><path d="M0 12C-9 8 -8 -3 0 -13C8 -3 9 8 0 12Z" fill="#16233b"/><path d="M-15 -15L15 15" stroke="#c8281e" stroke-width="6"/>' }[soort]);
  const DEUR = V(44, 158, `<rect x="-20" y="-78" width="40" height="78" fill="#fff" ${lijnen}/><circle cx="12" cy="-38" r="3" fill="${INKT}"/>`), blusser = (x, y) => V(x, y, `<rect x="-9" y="-36" width="18" height="36" rx="6" fill="#c8281e" ${lijnen}/><path d="M0 -36v-7h-12M0 -43l10 -4" fill="none" ${lijnen}/>`), brandje = m => geel(292, 156, m);
  an('st-borden', 'Een lokaal met een brandje. Het groene bord wijst een mens de weg, het rode vierkante bord wijst naar de blusser.', 196, [
    ['Er is brand in het lokaal. Twee dingen zijn nu belangrijk: de mensen en het vuur.', { vloer: tafel(158), DEUR, m: pop(170, 156, 1, 1.5), v: brandje(1) }],
    ['Groen gaat over mensen: waar kun je heen, waar vind je hulp?', { vloer: tafel(158), DEUR, g: bord(44, 48, 'deur'), m: pop(76, 156, 1, 1.5), v: brandje(1), t: T(44, 184, 'mensen') }],
    ['Rood en vierkant gaat over vuur: waar hangt iets om te blussen?', { vloer: tafel(158), DEUR, g: bord(44, 48, 'deur'), m: pop(76, 156, 1, 1.5), r: bord(222, 48, 'brand'), b: blusser(222, 156), n: ['stroom', 212, 114, { n: 9, dx: 70, dy: 26, b: 8, r: 5, k: 'wit' }], v: brandje(.55), t: T(44, 184, 'mensen'), t2: T(250, 184, 'vuur') }],
    ['Rood en rond is weer iets anders: dat verbiedt iets. Hier: geen vuur maken.', { x: V(180, 92, bord(0, 0, 'nee')[3].svg, { zx: 2.4, zy: 2.4 }), t: T(180, 180, 'dit mag niet') }]
  ]);
  const MOUW = vlak('M0 -13H92V13H0Z', KLEUR[1]) + vlak('M0 -9H-16Q-28 -9 -30 -2Q-28 8 -16 9H0Z', HUID);
  an('st-pauzevlam', 'Een brander met een bijna onzichtbare blauwe vlam en daarna met een gele vlam.', 200, [
    ['Een blauwe vlam. Zie je hem? Bijna niet.', { b: brander(140, 124), v: blauw(140, 122, 1.25, .16) }],
    ['Je pakt iets en ziet de vlam niet. Je mouw komt er zo in.', { b: brander(140, 124), v: blauw(140, 122, 1.25, .16), m: V(176, 78, MOUW), w: T(212, 44, '! gevaar', { k: BRUIN, m: 18 }) }],
    ['Luchttoevoer dicht: een gele vlam. Die valt meteen op. Dat is de pauzevlam.', { b: brander(140, 124), v: geel(140, 122, 1.4), m: V(262, 78, MOUW) }],
    ['Verwarm er niet mee: van een gele vlam wordt je glas zwart van het roet.', { b: brander(140, 124), v: geel(140, 122, 1), g: G(140, 60, { b: 74, h: 52, v: 30 }), r: V(140, 62, '<path d="M-36 0Q-20 -14 0 -9T36 0Q18 7 0 6T-36 0Z" fill="#2b2b2b"/>'), t: T(236, 62, 'roet') }]
  ]);
  const kegel = ['vorm', 150, 178, { rot: 0, zx: 1, zy: 1, svg: '<path d="M-44 0C-52 -70 -24 -120 0 -166C24 -120 52 -70 44 0Z" fill="#e6effa" stroke="#9cc4f0" stroke-width="2"/><path d="M-26 0C-26 -34 -10 -58 0 -76C10 -58 26 -34 26 0Z" fill="#7fb0ea" stroke="#3f74b5" stroke-width="2"/>' }];
  const pijp = R(150, 190, 60, 22, METAAL), gas = n => rij(n, i => ['g' + i, B(150 + [-10, 10, 0, -6, 7][i], 168 - i * 15, 6, 1, { tril: 2 })]), zuur = d => rij(6, i => ['o' + i, B(150 + (i % 2 ? 1 : -1) * (d + (i >> 1) * -6), 128 - (i >> 1) * 22, 6, 4, { tril: 3 })]);
  an('st-ruisend', 'Een ruisende vlam van dichtbij: onverbrand gas in de blauwe kern en verbranding net daarboven.', 204, [
    ['Dit is de blauwe kern. Hier zit gas dat nog niet verbrand is.', { kegel, pijp, ...gas(5), p: P(262, 146, -74, 4), t: T(268, 151, 'gas', { a: 'start' }) }],
    ['Van buiten komt zuurstof uit de lucht erbij. Het gas stroomt omhoog en mengt zich ermee.', { kegel, pijp, ...gas(5), ...zuur(56), t: T(232, 116, 'zuurstof', { a: 'start' }) }],
    ['Net boven de kern verbrandt het gas. Daar komt de meeste warmte vrij.', { kegel, heet: V(150, 84, '<ellipse rx="25" ry="17" fill="#f4b03c" stroke="#8a5a00" stroke-width="2"/>'), pijp, ...gas(4), p: P(262, 84, -78, 0), t: T(268, 89, 'heetst', { a: 'start' }) }],
    ['Houd je glas dus net boven de kern, en niet erin.', { kegel, heet: V(150, 84, '<ellipse rx="25" ry="17" fill="#f4b03c" stroke="#8a5a00" stroke-width="2"/>'), pijp, ...gas(4), glas: G(150, 66, { b: 84, h: 54, v: 30 }), t: T(268, 50, 'hier ✓', { a: 'start' }) }]
  ]);

  /* ---------- Stofeigenschappen ---------- */
  const munt = (k, t) => `<circle r="25" fill="${k}" ${lijnen}/><circle r="20" fill="none" stroke="${INKT}" stroke-width="1"/><text y="6" font-size="18" font-weight="700" text-anchor="middle" fill="${INKT}">${t}</text>`;
  const MAGNEET = `<path d="M-30 30V-4A30 30 0 0 1 30 -4V30H12V-4A12 12 0 0 0 -12 -4V30Z" fill="${KLEUR[3]}" ${lijnen}/><path d="M-30 18H-12V30H-30ZM12 18H30V30H12Z" fill="#fff" ${lijnen}/>`;
  an('st-munten', 'Een magneet boven een munt van 5 cent en een munt van 50 cent. Daarna is de munt van 5 cent doorgesneden.', 200, [
    ['Twee munten uit je portemonnee. Houd er een magneet bij.', { v: tafel(168), a: V(100, 142, munt(KOPER, '5')), b: V(260, 142, munt('#e8c84f', '50')), m1: V(100, 36, MAGNEET), m2: V(260, 36, MAGNEET) }],
    ['De munt van 5 cent springt naar de magneet. De munt van 50 cent blijft liggen.', { v: tafel(168), a: V(100, 92, munt(KOPER, '5')), b: V(260, 142, munt('#e8c84f', '50')), m1: V(100, 36, MAGNEET), m2: V(260, 36, MAGNEET) }],
    ['Snijd de munt van 5 cent door. Binnenin zit staal, met ijzer erin. Buitenop zit een heel dun laagje koper (dikker getekend).', { s: R(150, 94, 220, 54, KOPER), s2: R(150, 94, 206, 40, METAAL, { t: 'staal', m: 18 }), p: P(300, 150, -42, -30), t: T(300, 170, 'koper') }]
  ]);
  const suikerglas = v => G(150, 122, { b: 86, h: 96, v }), KLONT = strooi(12, 120, 74, 60, 40);
  const suiker = (los, x = 0) => rij(12, i => ['s' + i, R(los ? KLONT[i][0] : x + (i % 4) * 9 - 13, los ? KLONT[i][1] : (los === 0 ? 113 : 60) - Math.floor(i / 4) * 9, los ? 5 : 9, los ? 5 : 9, 'wit', { rond: 1 })]);
  an('st-suikerweging', 'Suiker gaat in een glas water op een weegschaal. De weegschaal gaat van 100 gram naar 105 gram en blijft daar.', 196, [
    ['Op de weegschaal staat 100 g water. Het gewicht van het glas tellen we niet mee. Ernaast ligt 5 g suiker.', { ...weegschaal(150, 128, '100 g'), g: suikerglas(56), ...suiker(null, 292), t: T(292, 84, '5 g') }],
    ['De suiker gaat in het water. Samen: 100 + 5 = 105 g.', { ...weegschaal(150, 128, '105 g'), g: suikerglas(59), ...suiker(0, 150) }],
    ['Je roert. De suiker valt uit elkaar in stukjes die te klein zijn om te zien (hier groter getekend).', { ...weegschaal(150, 128, '105 g'), g: suikerglas(59), ...suiker(1) }],
    ['Je ziet niets meer, maar de weegschaal wijst nog steeds 105 g aan. De suiker is er dus nog.', { ...weegschaal(150, 128, '105 g'), g: suikerglas(59), p: P(282, 154, -54, 0) }]
  ]);
  const krijt = (x, y, b, o) => R(x, y, b, 24, 'wit', { rond: 6, ...o });
  an('st-krijtje', 'Een krijtje breekt in twee helften. De helften zijn kleiner en lichter, maar nog steeds wit.', 190, [
    ['Een krijtje van 10 cm en 12 g.', { a: krijt(132, 80, 96), b: krijt(228, 80, 96), t: T(180, 130, '10 cm · 12 g') }],
    ['Breek het doormidden. Elke helft is kleiner en lichter. Grootte en gewicht horen dus bij het voorwerp.', { a: krijt(92, 80, 96), b: krijt(268, 80, 96), t1: T(92, 130, '5 cm · 6 g'), t2: T(268, 130, '5 cm · 6 g') }],
    ['Beide helften zijn nog steeds wit en lossen niet op in water. Dat hoort bij de stof.', { ga: G(92, 160, { b: 118, h: 96, v: 74 }), gb: G(268, 160, { b: 118, h: 96, v: 74 }), a: krijt(92, 145, 96), b: krijt(268, 145, 96), t1: T(92, 36, 'nog wit'), t2: T(268, 36, 'nog wit') }]
  ]);
  const STOF6 = ['krijt', 'zout', 'zand', 'suiker', 'ijzer', 'kopersulfaat'], KL6 = ['#fff', '#fff', '#e8cf97', '#fff', METAAL, '#6fa8e0'];
  const kaarten = weg => rij(6, i => { const x = 66 + (i % 3) * 114, y = 82 + Math.floor(i / 3) * 74, om = weg.includes(i); return ['k' + i, V(x, om ? y + 26 : y, `<rect x="-52" y="-31" width="104" height="62" rx="8" fill="#fff" ${lijnen}/><path d="M-20 0Q0 -30 20 0Z" fill="${KL6[i]}" ${lijnen}/><text y="21" font-size="15" font-weight="700" text-anchor="middle" fill="${INKT}">${STOF6[i]}</text>`, { zy: om ? .12 : 1, o: om ? .5 : 1 })]; });
  an('st-wie-is-het', 'Zes kaartjes met stoffen. Bij elke vraag klappen er kaartjes om, tot er één over is.', 200, [
    ['Je hebt een onbekende stof. Zes stoffen zijn nog mogelijk.', { ...kaarten([]), t: T(180, 28, 'Welke stof is het?') }],
    ['Lost het op? Ja. Krijt, zand en ijzer vallen af.', { ...kaarten([0, 2, 4]), t: T(180, 28, 'lost op: ja') }],
    ['Welke kleur heeft het? Wit. Kopersulfaat is blauw en valt af.', { ...kaarten([0, 2, 4, 5]), t: T(180, 28, 'kleur: wit') }],
    ['Brandt het? Nee. Suiker brandt en valt af. Er is één stof over.', { ...kaarten([0, 2, 4, 5, 3]), t: T(180, 28, 'brandt: nee') }]
  ]);

  /* ---------- Dichtheid ---------- */
  const zes = (los, t) => rij(6, i => ['k' + i, R(180 + (i % 3 - 1) * (los ? 76 : 48), 76 + (i > 2) * (los ? 62 : 48), 46, 46, 1, { t, m: 16 })]);
  an('st-kubusjes', 'Een blok van 24 gram wordt verdeeld in zes kubusjes van 4 gram.', 196, [
    ['Een blok van 6 cm³. Alles samen weegt 24 g.', { ...zes(0, ''), t: T(180, 176, '24 g', { m: 20 }) }],
    ['Haal het uit elkaar. Je hebt 6 kubusjes van 1 cm³.', { ...zes(1, ''), t: T(180, 190, '24 g in 6 stukken', { m: 17 }) }],
    ['Verdeel de 24 g eerlijk: 24 : 6 = 4 g per kubusje. De dichtheid is 4 g/cm³.', { ...zes(1, '4 g'), t: T(180, 190, '24 : 6 = 4', { m: 20 }) }]
  ]);
  const KUIP = V(180, 176, `<path d="M-120 -96V-20Q-120 0 -100 0H100Q120 0 120 -20V-96" fill="none" stroke="${INKT}" stroke-width="5" stroke-linecap="round"/>`), badwater = h => R(180, 173 - h / 2, 234, h, WATER, { rond: 10 }), peil = (h, t) => ({ lijn: L(66, 173 - h, 228, 0, { streep: 1, k: BRUIN }), pt: T(326, 178 - h, t, { k: BRUIN }) });
  const BADER = `<circle cy="-98" r="17" fill="${HUID}" ${lijnen}/><circle cx="-6" cy="-100" r="2" fill="${INKT}"/><circle cx="6" cy="-100" r="2" fill="${INKT}"/><path d="M-6 -92q6 5 12 0" fill="none" ${lijnen}/><path d="M-22 0V-62Q-22 -80 0 -80T22 -62V0Z" fill="${KLEUR[2]}" ${lijnen}/>`;
  const badscenes = [
    ['Een bad met water. Let op de streep: zo hoog staat het water nu.', { mens: V(180, 80, BADER, { zx: .62, zy: .62 }), w: badwater(56), KUIP, ...peil(56, 'vóór') }],
    ['Je stapt erin. Jij neemt plaats in, dus het water moet opzij. Het kan alleen omhoog.', { w: badwater(74), mens: V(180, 171, BADER), KUIP, ...peil(56, 'vóór'), p1: P(120, 122, 0, -26), p2: P(240, 122, 0, -26) }]
  ];
  const cil = (x, ml, t) => ({ ['c' + x]: G(x, 176, { b: 56, h: 150, v: ml * 1.6 }), ...rij(4, i => ['m' + x + i, L(x - 28, 176 - (i + 1) * 32, 14, 0)]), ['t' + x]: T(x, 16, t) }), STEEN = vlak('M-17 6Q-20 -10 -6 -13T17 -4Q20 10 6 13T-17 6Z', '#b0a79c');
  an('st-bad-steen', 'Iemand stapt in een bad en het water stijgt. Daarna gaat een steen in een maatcilinder en stijgt het water ook.', 196, [...badscenes,
    ['Bij de steen gaat het net zo. Vóór: 50 mL. Na: 65 mL. De steen neemt dus 15 mL plaats in.', { ...cil(100, 50, 'vóór'), ...cil(260, 65, 'na'), s: V(260, 160, STEEN), a: T(166, 88, '50 mL'), b: T(326, 77, '65 mL'), st: L(128, 96, 104, 0, { streep: 1, k: BRUIN }) }]
  ], { duur: 21000 });
  an('st-bad-verschil', 'Iemand stapt in een bad en het water stijgt. Daarna gaat het water van de eindstand af en blijft het voorwerp over.', 196, [...badscenes,
    ['De eindstand is water en voorwerp samen.', { e: R(100, 62, 150, 44, 'wit', { t: 'eindstand', m: 17 }), is: T(196, 68, '=', { m: 24 }), w: R(180 - 60, 134, 160, 44, WATER, { t: 'water', m: 17 }), v: R(250, 134, 96, 44, 2, { t: 'voorwerp', m: 17 }) }],
    ['Trek het water eraf. Dan houd je het voorwerp over.', { e: R(100, 62, 150, 44, 'wit', { t: 'eindstand', m: 17 }), is: T(196, 68, '−', { m: 24 }), w: R(270, 62, 126, 44, WATER, { t: 'water', m: 17 }), is2: T(120, 140, '=', { m: 24 }), v: R(200, 134, 116, 44, 2, { t: 'voorwerp', m: 17 }) }]
  ]);
  an('st-eenheid', 'De eenheid gram per kubieke centimeter wordt een deelsom.', 176, [
    ['Kijk naar de eenheid van dichtheid.', { g: T(120, 78, 'g', { m: 42 }), s: T(180, 78, '/', { m: 42 }), c: T(246, 78, 'cm³', { m: 42 }) }],
    ['De streep betekent: gedeeld door. Dus gram gedeeld door cm³.', { g: T(70, 60, 'g', { m: 42 }), s: T(180, 56, 'gedeeld door', { m: 18, k: BRUIN }), c: T(292, 60, 'cm³', { m: 42 }) }],
    ['Zet elk getal onder zijn eigen eenheid. Voorbeeld: 35 g en 7 cm³.', { g: T(70, 60, 'g', { m: 42 }), s: T(180, 56, 'gedeeld door', { m: 18, k: BRUIN }), c: T(292, 60, 'cm³', { m: 42 }), a: R(70, 104, 86, 40, 2, { t: '35 g', m: 18 }), d: T(180, 112, ':', { m: 28 }), b: R(292, 104, 86, 40, 4, { t: '7 cm³', m: 18 }), u: T(180, 162, '35 : 7 = 5 g/cm³', { m: 18 }) }]
  ]);
  const Xr = v => 40 + (v - 4) * 190, schaallijn = { l: L(30, 116, 300, 0, { d: 3 }), a: L(Xr(4.1), 104, 0, 24, { d: 4 }), b: L(Xr(5.3), 104, 0, 24, { d: 4 }), ta: T(Xr(4.1), 150, '4,1'), tb: T(Xr(5.3), 150, '5,3'), na: T(Xr(4.1), 172, 'stof A'), nb: T(Xr(5.3), 172, 'stof B') };
  an('st-dichtstbij', 'Een getallenlijn met twee stoffen uit de tabel. Jouw meting ligt er vlak naast.', 186, [
    ['In de tabel staan twee stoffen: stof A met 4,1 en stof B met 5,3.', schaallijn],
    ['Jij vindt 4,2. Dat staat niet in de tabel. Je meting zit er een klein beetje naast.', { ...schaallijn, j: P(Xr(4.2), 56, 0, 44), t: T(Xr(4.2), 44, 'jij: 4,2', { k: BRUIN }) }],
    ['Naar 4,1 is maar een klein stukje. Naar 5,3 is ver. Je kiest dus stof A.', { ...schaallijn, j: P(Xr(4.2), 56, 0, 44), t: T(Xr(4.2), 44, 'jij: 4,2', { k: BRUIN }), ver: L(Xr(4.2), 90, Xr(5.3) - Xr(4.2), 0, { streep: 1, k: BRUIN }), tv: T(200, 80, 'ver weg'), ring: R(Xr(4.1), 158, 58, 46, 'none', { rond: 10, streep: 1 }) }]
  ]);
  const STAM = `<rect x="-70" y="-20" width="140" height="40" rx="14" fill="${HOUT}" ${lijnen}/><ellipse cx="60" rx="11" ry="19" fill="#f0d3a4" ${lijnen}/><path d="M-50 -6H20M-40 7H34" stroke="${BRUIN}" stroke-width="2"/>`, MUNT = `<ellipse rx="13" ry="6" fill="${METAAL}" ${lijnen}/>`, meer = h => R(180, 190 - h / 2, 330, h, WATER, { rond: 0 });
  const kub = (x, y, k, t) => R(x, y, 46, 46, k, { t, m: 14 });
  an('st-boomstam', 'Een zware boomstam drijft en een licht muntje zinkt. Daarna worden drie even grote kubusjes vergeleken.', 196, [
    ['Een boomstam is zwaar. Een muntje is licht. Wat drijft?', { w: meer(100), s: V(110, 40, STAM), m: V(280, 40, MUNT), t1: T(110, 80, '100 kg'), t2: T(280, 72, '4 g') }],
    ['De zware stam drijft. Het lichte muntje zinkt. Het gaat dus niet om het hele ding.', { w: meer(100), s: V(110, 92, STAM), m: V(280, 182, MUNT) }],
    ['Neem van elke stof één even groot kubusje van 1 cm³. Hout is lichter dan water. Metaal is zwaarder.', { a: kub(74, 90, HOUT, '0,6 g'), b: kub(180, 90, WATER, '1,0 g'), c: kub(286, 90, METAAL, '8 g'), t1: T(74, 140, 'hout'), t2: T(180, 140, 'water'), t3: T(286, 140, 'metaal') }],
    ['Lichter dan het kubusje water: het komt boven. Zwaarder: het zakt.', { w: meer(100), a: kub(74, 86, HOUT, '0,6 g'), c: kub(286, 165, METAAL, '8 g'), p1: P(130, 126, 0, -32), p2: P(230, 116, 0, 32) }]
  ]);

  /* ---------- Fasen ---------- */
  const H2O = '<circle cx="-9" cy="8" r="6" fill="#fff" stroke="#16233b" stroke-width="1.3"/><circle cx="9" cy="8" r="6" fill="#fff" stroke="#16233b" stroke-width="1.3"/><circle r="11" fill="#ef6a6a" stroke="#16233b" stroke-width="1.5"/>', N2 = '<circle cx="-7" r="10" fill="#7aa3d8" stroke="#16233b" stroke-width="1.5"/><circle cx="7" r="10" fill="#7aa3d8" stroke="#16233b" stroke-width="1.5"/>';
  const wmol = (dx = 0, tril = 2) => rij(12, i => ['w' + i, V(dx + 82 + (i % 4) * 42 + (Math.floor(i / 4) % 2) * 16, 62 + Math.floor(i / 4) * 44, H2O, { tril, rot: i * 47 % 90 - 45 })]), loep = V(152, 106, `<circle r="98" fill="#fff" stroke="${INKT}" stroke-width="4"/>`);
  an('st-tussenruimte', 'Watermoleculen van dichtbij. Een luchtmolecuul is ongeveer even groot. Tussen de moleculen zit niets.', 212, [
    ['Je zoomt in op water. Je ziet losse moleculen met ruimte ertussen.', { loep, ...wmol(0) }],
    ['Is die ruimte lucht? Lucht bestaat zelf ook uit moleculen. Die zijn ongeveer even groot.', { loep, ...wmol(0), n1: V(296, 80, N2, { tril: 3 }), n2: V(312, 128, N2, { tril: 3, rot: 40 }), t: T(300, 176, 'lucht') }],
    ['Tussen de moleculen zit dus geen lucht. Daar is echt niets: een lege ruimte.', { loep, ...wmol(0), p: P(276, 85, -92, 0), t: T(308, 91, 'niets', { m: 18, k: BRUIN }) }]
  ]);
  const klas = (plek, tril) => rij(12, i => { const [x, y] = plek(i); return ['l' + i, pop(x, y, i % 3 + 1, .95, { tril, ritme: 'k' + (i * 5 % 12) })]; }), stoelen = rij(12, i => ['s' + i, R(110 + (i % 4) * 46, 66 + Math.floor(i / 4) * 50, 26, 8, 'grijs')]);
  const PLEIN = [[42, 60], [128, 58], [230, 60], [318, 60], [74, 110], [176, 104], [286, 116], [42, 164], [122, 170], [204, 160], [318, 172], [256, 178]];
  an('st-klas', 'Twaalf leerlingen zitten eerst op hun stoel, lopen dan door het lokaal en rennen daarna over een plein.', 206, [
    ['Vast: iedereen zit op zijn eigen stoel en wiebelt een beetje.', { r: R(180, 102, 216, 184, 'none'), ...stoelen, ...klas(i => [110 + (i % 4) * 46, 62 + Math.floor(i / 4) * 50], 1.2), t: T(36, 108, 'vast') }],
    ['Vloeibaar: iedereen loopt dicht langs elkaar door het lokaal.', { r: R(180, 102, 216, 184, 'none'), ...klas(i => [98 + ((i * 7) % 12 % 4) * 50 + (i % 2) * 12, 74 + Math.floor((i * 7) % 12 / 4) * 46], 9), t: T(36, 108, 'vloeibaar', { m: 14 }) }],
    ['Gas: iedereen rent los over een groot plein. Het zijn nog steeds dezelfde twaalf leerlingen.', { ...klas(i => PLEIN[i], 24) }]
  ]);
  const MAG = k => `<rect x="-26" y="-14" width="26" height="28" fill="${KLEUR[3]}" ${lijnen}/><rect y="-14" width="26" height="28" fill="#fff" ${lijnen}/>`, tros = (los, tril) => rij(7, i => { const h = i * Math.PI / 3; return ['m' + i, B(180 + (i ? Math.cos(h) * (los ? 118 : 29) : 0), (los ? 88 : 104) + (i ? Math.sin(h) * (los ? 64 : 29) : 0), 13, 1, { tril, snel: 1.4 })]; });
  an('st-magneetjes', 'Twee magneetjes die aan elkaar plakken. Zacht schudden: ze blijven samen. Hard schudden: ze schieten los.', 200, [
    ['Twee magneetjes plakken aan elkaar. Je schudt zacht. Ze blijven bij elkaar.', { a: V(154, 100, MAG(), { tril: 3, ritme: 'z', snel: 1.4 }), b: V(206, 100, MAG(), { tril: 3, ritme: 'z', snel: 1.4 }), t: T(180, 170, 'zacht schudden') }],
    ['Je schudt hard. De magneetjes schieten los.', { a: V(76, 80, MAG(), { tril: 13, ritme: 'z', snel: 1.4, rot: -35 }), b: V(286, 116, MAG(), { tril: 13, ritme: 'q', snel: 1.4, rot: 40 }), t: T(180, 184, 'hard schudden') }],
    ['Moleculen met een lage temperatuur bewegen weinig. De aantrekking houdt ze bij elkaar.', { ...tros(0, 1.5), t: T(180, 184, 'lage temperatuur') }],
    ['Bij een hoge temperatuur bewegen ze veel sneller. De aantrekking wint het niet meer: ze laten los.', { ...tros(1, 12), t: T(180, 184, 'hoge temperatuur') }]
  ]);
  const ion = (x, y, i, tril) => B(x, y, i % 2 ? 11 : 8, i % 2 ? 2 : 4, { tril, t: i % 2 ? '−' : '+' }), rooster = (x, y) => rij(9, i => ['a' + i, ion(x + (i % 3 - 1) * 21, y + (Math.floor(i / 3) - 1) * 21, i, .8)]), LOS = strooi(9, 50, 74, 84, 48), LOS2 = strooi(9, 234, 66, 80, 80);
  const kroes = G(92, 134, { b: 112, h: 82, v: 70, k: '#fde7b8' });
  an('st-zout-l-aq', 'Zout is eerst een vaste korrel. Links smelt het in een heel hete kroes, rechts lost het op in een glas water.', 212, [
    ['Een korrel keukenzout op tafel. Dit is zout (s): vast.', { ...rooster(180, 90), t: T(180, 160, 'zout (s)', { m: 18 }) }],
    ['Zout (l) is gesmolten zout. Er is geen water bij. Dat lukt pas boven 800 °C.', { kroes, ...rij(9, i => ['a' + i, ion(...LOS[i], i, 4)]), v1: geel(70, 180, .7), v2: geel(114, 180, .7), h: T(92, 34, 'boven 800 °C'), t: T(92, 204, 'zout (l)', { m: 18 }) }],
    ['Zout (aq) is opgelost in water. Dat kan in een glas op tafel. Nu zijn het twee stoffen samen.', { kroes, ...rij(9, i => ['a' + i, ion(...LOS[i], i, 4)]), v1: geel(70, 180, .7), v2: geel(114, 180, .7), h: T(92, 34, 'boven 800 °C'), t: T(92, 204, 'zout (l)', { m: 18 }), g: G(274, 170, { b: 112, h: 122, v: 112 }), ...rij(9, i => ['w' + i, V(236 + (i * 5 % 9 % 3) * 38, 78 + Math.floor((i * 5 % 9) / 3) * 34, H2O, { zx: .7, zy: .7, tril: 3 })]), ...rij(6, i => ['b' + i, ion(LOS2[i][0], LOS2[i][1], i, 4)]), h2: T(274, 34, 'op tafel: 20 °C'), t2: T(274, 204, 'zout (aq)', { m: 18 }) }]
  ]);
  const deur = V(180, 158, `<path d="M-32 0V-104H32V0" fill="#fff" stroke="${INKT}" stroke-width="6"/>`), ijsblok = (x, o = 1) => V(x, 138, `<rect x="-20" y="-20" width="40" height="40" rx="5" fill="#e3f1fb" ${lijnen}/><path d="M-11 -9l9 -5M-10 4l16 -11" stroke="${WATERLIJN}" stroke-width="2"/>`, { o }), plasje = (x, o = 1, z = 1) => V(x, 156, `<path d="M-34 0Q-32 -12 -10 -11T18 -9T34 0Z" fill="#8fc1e8" ${lijnen}/>`, { o, zx: z, zy: z });
  const kamers = { k: tafel(158), deur, d: T(180, 40, '0 °C', { m: 20 }), t1: T(66, 186, 'vast'), t2: T(294, 186, 'vloeibaar') };
  an('st-deur', 'Een deur met 0 graden erboven. Een ijsblokje gaat erdoor en wordt water. Daarna gaat het water door dezelfde deur terug.', 196, [
    ['Zie het smeltpunt als een deur. Links is het ijs vast. Rechts is het water vloeibaar.', { ...kamers, i: ijsblok(66), p: plasje(180, 0) }],
    ['Er gaat warmte bij. Het ijs gaat door de deur: het smelt bij 0 °C.', { ...kamers, i: ijsblok(180, 0), p: plasje(294), a: P(140, 70, 80, 0), w: T(290, 76, '+ warmte', { k: BRUIN }) }],
    ['Er gaat warmte af. Het water gaat door dezelfde deur terug: het stolt bij 0 °C.', { ...kamers, i: ijsblok(66), p: plasje(180, 0), a: P(220, 70, -80, 0), w2: T(68, 76, '− warmte', { k: BRUIN }) }]
  ]);
  const zon = V(306, 40, `<circle r="20" fill="${OLIE}" ${lijnen}/><path d="M0 -27v-8M0 27v8M-27 0h-8M27 0h8M19 19l6 6M-19 19l-6 6M-19 -19l-6 -6M19 -19l6 -6" ${lijnen}/>`), straat = { s: tafel(164, 10, 340) }, plas = z => V(160, 163, `<path d="M-110 0Q-100 -20 -50 -17T40 -18T110 0Z" fill="#8fc1e8" ${lijnen}/>`, { zx: z, zy: z });
  an('st-plas', 'Een plas op straat. Er ontsnappen steeds een paar moleculen, tot de plas weg is.', 196, [
    ['Een plas op straat. Het water is 15 °C. Het kookt dus niet.', { ...straat, p: plas(1), t: T(160, 186, '15 °C') }],
    ['Toch ontsnappen er aan het oppervlak steeds een paar snelle moleculen.', { ...straat, p: plas(1), g: ['stroom', 160, 146, { n: 5, dx: 30, dy: -120, b: 80, r: 5, k: 4, v: 2 }], t: T(160, 186, '15 °C') }],
    ['De zon schijnt. Het water wordt warmer. Er ontsnappen er meer. De plas krimpt.', { ...straat, zon, p: plas(.6), g: ['stroom', 160, 152, { n: 13, dx: 30, dy: -126, b: 56, r: 5, k: 4, v: 4 }], t: T(160, 186, '25 °C') }],
    ['Na een paar uur is de plas weg. Het water is nooit 100 °C geweest.', { ...straat, zon, d: T(160, 186, 'droog') }]
  ]);
  const co2 = n => ['stroom', 262, 134, { n, dx: 0, dy: -100, b: 40, r: 5, k: 1, v: 2.4, uit: 1 }], droog = z => V(262, 158, `<rect x="-22" y="-44" width="44" height="44" rx="4" fill="#f4f6fa" ${lijnen}/>`, { zx: z, zy: z }), gewoon = (z, o = 1) => V(98, 158, `<rect x="-22" y="-44" width="44" height="44" rx="5" fill="#cfe6f7" ${lijnen}/>`, { zx: z, zy: z, o }), tweeijs = { v: tafel(159), t1: T(98, 186, 'gewoon ijs'), t2: T(262, 186, 'droogijs') };
  an('st-droogijs', 'Een gewoon ijsblokje en een blokje droogijs op tafel. Het ijs laat een plasje achter, het droogijs niets.', 196, [
    ['Twee blokjes op tafel: gewoon ijs en droogijs.', { ...tweeijs, a: gewoon(1), b: droog(1) }],
    ['Het gewone ijs smelt: er komt vloeibaar water. Het droogijs wordt meteen gas.', { ...tweeijs, p: plasje(98, 1, 1.3), a: gewoon(.6), b: droog(.6), g: co2(9) }],
    ['Bij het gewone ijs ligt een plasje. Bij het droogijs is de tafel droog. Er is nooit vloeistof geweest.', { ...tweeijs, p: plasje(98, 1, 1.7), d: T(262, 140, 'droog', { m: 17 }) }]
  ]);
  const ketel = V(96, 160, `<path d="M-52 0Q-58 -56 -20 -66H20Q58 -56 52 0Z" fill="${METAAL}" ${lijnen}/><path d="M44 -34L88 -62L94 -50L52 -14Z" fill="${METAAL}" ${lijnen}/><path d="M-26 -66Q0 -112 26 -66" fill="none" stroke="${INKT}" stroke-width="7"/>`), WOLK = o => V(290, 84, '<path d="M-36 20Q-58 14 -46 -4Q-48 -26 -22 -24Q-6 -42 14 -28Q40 -32 40 -8Q56 8 36 20Z" fill="#eef1f6" stroke="#9aa6b8" stroke-width="2"/>', { o }), fornuis = { v1: geel(74, 194, .55), v2: geel(118, 194, .55), k: ketel };
  an('st-fluitketel', 'Een kokende fluitketel. Vlak bij de tuit is niets te zien, een stukje verder begint een wit wolkje.', 204, [
    ['Het water in de fluitketel kookt. Er komt een wit wolkje uit. Kijk goed waar het begint.', { ...fornuis, w: WOLK(1) }],
    ['Vlak bij de tuit zie je niets. Daar zit de waterdamp. Die is een gas en onzichtbaar.', { ...fornuis, w: WOLK(1), p: P(214, 172, 2, -58), t: T(222, 194, 'waterdamp: onzichtbaar', { k: BRUIN }) }],
    ['Verder weg koelt de damp af. Er ontstaan kleine druppeltjes. Die zie je wel, als een wit wolkje.', { ...fornuis, w: WOLK(1), ...rij(9, i => ['d' + i, druppel(258 + (i % 5) * 16, 74 + (i % 3) * 13, .42, { tril: 2 })]), t: T(262, 142, 'druppeltjes: zichtbaar', { k: BRUIN }) }]
  ]);

  /* ---------- Zuivere stof of mengsel ---------- */
  const knik = Array.from({ length: 27 }, (_, i) => [92 + (i % 9) * 22, 152 - Math.floor(i / 9) * 22]), bak = V(180, 166, `<path d="M-108 -86V0H108V-86" fill="none" stroke="${INKT}" stroke-width="4"/>`), wits = Object.fromEntries(knik.map((p, i) => ['k' + i, B(...p, 10, 'wit')]).filter((_, i) => i !== 13));
  an('st-knikkers', 'Een bak met witte knikkers. Er komt één rode knikker bij.', 200, [
    ['Een bak vol witte knikkers. Het zijn er veel, maar het is één soort. Dit is zuiver.', { bak, ...wits, k13: B(...knik[13], 10, 'wit'), t: T(180, 44, 'soorten: 1', { m: 20 }) }],
    ['Er gaat één rode knikker bij.', { bak, ...wits, k13: B(...knik[13], 10, 'wit'), r: B(180, 78, 10, '#ef6a6a'), p: P(214, 54, 0, 30) }],
    ['Nu zijn er twee soorten. Het is een mengsel, ook al is er maar één rode.', { bak, ...wits, r: B(...knik[13], 10, '#ef6a6a'), t: T(180, 44, 'soorten: 2', { m: 20 }) }]
  ]);
  const slok = (x, y) => V(x, y, `<circle r="25" fill="${WATER}" ${lijnen}/>`), gelijk = rij(12, i => ['a' + i, B(54 + (i % 3) * 26, 82 + Math.floor(i / 3) * 27, 4.5, 2)]), onder = rij(12, i => ['b' + i, B(228 + (i % 4) * 17, 166 - Math.floor(i / 4) * 13, 4.5, 2)]);
  const drie = (p, x, y) => rij(3, i => [p + i, B(x + [-9, 9, 0][i], y + [-5, -5, 9][i], 4.5, 2)]);
  const g2 = { ga: G(80, 176, { b: 92, h: 128, v: 108 }), gb: G(254, 176, { b: 92, h: 128, v: 108 }) };
  an('st-slokjes', 'Uit twee glazen komt een slokje van boven en een slokje van onderen. In het ene glas zijn ze gelijk, in het andere niet.', 208, [
    ['Twee mengsels. Links is de stof overal verdeeld. Rechts is hij naar de bodem gezakt.', { ...g2, ...gelijk, ...onder }],
    ['Links: het slokje van boven en van onderen zijn precies gelijk. Dit is homogeen.', { ...g2, ...gelijk, ...onder, s1: slok(158, 74), s2: slok(158, 150), ...drie('p', 158, 74), ...drie('q', 158, 150), t: T(80, 200, 'homogeen') }],
    ['Rechts smaakt het slokje van boven anders dan dat van onderen. Dit is heterogeen.', { ...g2, ...gelijk, ...onder, s1: slok(158, 74), s2: slok(158, 150), ...drie('p', 158, 74), ...drie('q', 158, 150), s3: slok(332, 74), s4: slok(332, 150), ...rij(6, i => ['z' + i, B(320 + (i % 3) * 12, 144 + Math.floor(i / 3) * 12, 4.5, 2)]), t: T(80, 200, 'homogeen'), t2: T(254, 200, 'heterogeen') }]
  ]);
  const KP = strooi(18, 122, 80, 116, 70), koker = v => ({ w: R(180, 166 - v / 2, 140, v, WATER, { rond: 0 }), koker: V(180, 168, `<path d="M-94 -124L-72 -128L-70 0H70L72 -128M-94 -124L-71 -96M72 -112Q112 -112 108 -64T72 -22" fill="none" stroke="${INKT}" stroke-width="5" stroke-linejoin="round"/>`) }), kalk = laag => rij(18, i => ['c' + i, B(...(laag ? [116 + i * 7.5, 162] : KP[i]), 4, '#e9e3d4', { tril: laag ? 0 : 2 })]);
  an('st-waterkoker', 'Een waterkoker met helder water. Het water verdampt en de kalk blijft op de bodem achter.', 196, [
    ['Kraanwater in een waterkoker. Het is helder. Je ziet niets bijzonders.', { ...koker(104) }],
    ['Toch zit er kalk in. Die is opgelost. Hier is de kalk getekend.', { ...koker(104), ...kalk(0), t: T(320, 120, 'kalk') }],
    ['Je kookt vaak water. Het water verdampt, maar de kalk kan niet mee.', { ...koker(40), ...rij(18, i => ['c' + i, B(KP[i][0], 134 + (i % 5) * 6, 4, '#e9e3d4', { tril: 1 })]), g: ['stroom', 180, 122, { n: 9, dx: 0, dy: -108, b: 50, r: 5, k: 4 }] }],
    ['Op de bodem blijft een witte laag achter. De kalk zat dus al die tijd in het water.', { ...koker(0), ...kalk(1), p: P(250, 188, -34, -16), t: T(258, 192, 'kalk', { a: 'start' }) }]
  ]);

  /* ---------- Kookpunt en kooktraject ---------- */
  const WL = strooi(12, 66, 58, 122, 68), WR = strooi(12, 152, 56, 40, 78);
  const ijsmol = (los, tril) => rij(12, i => { const l = i % 4 >= 4 - los; return ['w' + i, B(l ? (los < 4 ? WR : WL)[i][0] : 78 + (i % 4) * 32, l ? (los < 4 ? WR : WL)[i][1] : 62 + Math.floor(i / 4) * 32, 11, 4, { tril: l ? tril : 1.2 })]; }), warmpan = { g: G(126, 148, { b: 170, h: 124, v: 0 }), v1: geel(96, 194, .65), v2: geel(156, 194, .65) }, meter = (v, t) => ({ th: ['meter', 270, 150, { v }], tt: T(318, 156 - v * 100, t, { m: 17 }) });
  an('st-warmte-los', 'IJs wordt verwarmd. De moleculen laten hun vaste plek los, terwijl de thermometer op 0 graden blijft staan.', 206, [
    ['IJs van 0 °C. De moleculen zitten op een vaste plek. De brander geeft warmte.', { ...warmpan, ...ijsmol(0, 1), ...meter(.25, '0 °C') }],
    ['De warmte maakt de moleculen los van hun plek. De temperatuur blijft 0 °C.', { ...warmpan, ...ijsmol(2, 5), ...meter(.25, '0 °C') }],
    ['Het laatste stukje ijs is weg. Alles is los. Het is nog steeds 0 °C.', { ...warmpan, ...ijsmol(4, 5), ...meter(.25, '0 °C') }],
    ['Pas nu gaan de moleculen sneller bewegen. De temperatuur stijgt weer.', { ...warmpan, ...ijsmol(4, 12), ...meter(.6, '20 °C') }]
  ]);
  const pan = (x, v, m, n) => ({ ['p' + x]: G(x, 130, { b: 104, h: 76, v }), ...rij(3, i => ['a' + x + i, V(x - 30 + i * 30, 119, `<ellipse rx="13" ry="9" fill="#ecd48c" ${lijnen}/>`, { tril: 1 })]), ['v' + x]: geel(x, 178, m), ['r' + x]: R(x, 181, 44, 6, METAAL), ...(n ? { ['s' + x]: ['stroom', x, 130 - v, { n, dx: 0, dy: v - 94, b: 32, r: 4, k: 4 }] } : {}) }), gr = { t1: T(90, 200, 'lage vlam'), t2: T(270, 200, 'hoge vlam') };
  an('st-aardappels', 'Twee pannen met kokend water, één op een lage en één op een hoge vlam. Allebei blijven ze 100 graden.', 210, [
    ['Twee pannen met aardappels. In allebei kookt het water.', { ...pan(90, 60, .5, 4), ...pan(270, 60, .5, 4), ...gr, t2: T(270, 200, 'lage vlam') }],
    ['Rechts zet je de vlam hoger. Het water wordt niet heter: allebei 100 °C.', { ...pan(90, 60, .5, 4), ...pan(270, 54, .8, 13), ...gr, a: T(90, 26, '100 °C', { m: 18 }), b: T(270, 26, '100 °C', { m: 18 }) }],
    ['Rechts verdampt het water alleen sneller. De aardappels zijn in beide pannen even snel gaar.', { ...pan(90, 56, .5, 4), ...pan(270, 34, .8, 13), ...gr, a: T(90, 26, '100 °C', { m: 18 }), b: T(270, 26, '100 °C', { m: 18 }) }]
  ]);
  const zoutpan = (v, tm, w) => ({ g: G(130, 150, { b: 170, h: 124, v }), ...rij(10, i => ['z' + i, R(62 + i * 15, 150 - v * (.22 + (i * 3 % 10) * .066), 8, 8, 'wit', { rond: 1, tril: 1.5 })]), v1: geel(100, 196, .65), v2: geel(160, 196, .65), s: ['stroom', 130, 150 - v, { n: 9, dx: 0, dy: -40 - (110 - v) * .3, b: 56, r: 5, k: 4 }], ...meter(w, tm) });
  an('st-zouter', 'Zout water kookt in. De hoeveelheid zout blijft gelijk, het water wordt minder en de temperatuur stijgt.', 206, [
    ['Zout water kookt. Tel de blokjes zout: het zijn er 10.', zoutpan(100, '101 °C', .5)],
    ['De helft van het water is verdampt. Er is nog evenveel zout. Het water is nu zouter en kookt bij een hogere temperatuur.', zoutpan(50, '102 °C', .58)],
    ['Er is nog minder water. Het is nog zouter. De temperatuur stijgt dus steeds door.', zoutpan(25, '105 °C', .8)]
  ]);

  /* ---------- Soorten mengsels ---------- */
  const KRANT = `<rect x="-100" y="-78" width="200" height="156" fill="#fbf9f3" ${lijnen}/><text y="-44" font-size="24" font-weight="700" text-anchor="middle" fill="${INKT}">HET NIEUWS</text><path d="M-88 -32H88" stroke="${INKT}" stroke-width="2"/>${['Het regent morgen in', 'het hele land. Neem', 'een paraplu mee als', 'je naar school gaat.'].map((r, i) => `<text y="${-8 + i * 23}" font-size="17" text-anchor="middle" fill="${INKT}">${r}</text>`).join('')}`;
  const krant = V(180, 100, KRANT), ervoor = (x, k, d) => G(x, 190, { b: 222, h: 172, v: 152, k, d });
  an('st-krant', 'Een krant met daarvoor eerst een glas helder blauw mondwater en daarna een glas troebele vloeistof.', 204, [
    ['Een krant. De letters kun je goed lezen.', { krant }],
    ['Zet er een glas blauw mondwater voor. Het heeft een kleur, maar je leest de letters nog. Dit is helder.', { krant, a: ervoor(180, '#4d9be6', .38) }],
    ['Zet er een glas water met melk voor. Je ziet alleen een waas. Dit is troebel.', { krant, b: ervoor(180, '#eef0f2', .95) }]
  ]);
  const FL = `<path d="M-22 -124H22V-98Q48 -92 48 -70V46Q48 54 40 54H-40Q-48 54 -48 46V-70Q-48 -92 -22 -98Z" fill="none" stroke="${INKT}" stroke-width="3"/><rect x="-26" y="-138" width="52" height="16" rx="3" fill="${KLEUR[1]}" ${lijnen}/>`;
  const vocht = (x, o) => V(x, 144, `<path d="M-46 -66H46V46Q46 52 40 52H-40Q-46 52 -46 46Z" fill="${WATER}"/>`, o), dop = (x, o) => V(x, 144, FL, o), LEPEL = `<path d="M22 0H84" stroke="${INKT}" stroke-width="5" stroke-linecap="round"/><path d="M-24 -4H24Q20 16 0 16T-24 -4Z" fill="${WATER}" ${lijnen}/>`, VER = strooi(20, 72, 88, 76, 96);
  const korrels = (soort, o = {}) => rij(20, i => ['k' + i, B(...(soort === 'vast' ? [72 + (i % 10) * 8.5, 190 - Math.floor(i / 10) * 8] : VER[i]), 4, 2, o)]), SCHUD = { tril: 9, snel: 5, ritme: 'fles' };
  an('st-schudden', 'Een flesje medicijn met korreltjes op de bodem. Zonder schudden zit er eerst niets op de lepel en later te veel.', 206, [
    ['Een flesje medicijn. Het medicijn is niet opgelost. De korreltjes liggen op de bodem.', { w: vocht(110), ...korrels('vast'), f: dop(110) }],
    ['Je schudt niet. Op je lepel zit bijna alleen water. Je krijgt bijna geen medicijn binnen.', { w: vocht(110), ...korrels('vast'), f: dop(110), l: V(232, 90, LEPEL), t: T(256, 130, 'bijna niets') }],
    ['De laatste lepels komen van de bodem. Daar zit veel te veel medicijn in.', { rest: R(110, 188, 90, 18, WATER, { rond: 5 }), ...korrels('vast'), f: dop(110), l: V(232, 90, LEPEL), ...rij(12, i => ['m' + i, B(218 + (i % 5) * 7, 90 + Math.floor(i / 5) * 5, 4, 2)]), t: T(256, 130, 'veel te veel') }],
    ['Schud je het flesje eerst, dan zijn de korreltjes verdeeld. Nu is elke lepel gelijk.', { w: vocht(110, SCHUD), ...korrels('los', SCHUD), f: dop(110, SCHUD), l: V(232, 90, LEPEL), ...rij(4, i => ['m' + i, B(220 + i * 8, 92 + (i % 2) * 5, 4, 2)]), t: T(256, 130, 'precies goed') }],
    ['Bij een oplossing is het medicijn al overal gelijk verdeeld. Het zakt niet. Schudden hoeft dan niet.', { w: V(110, 144, vocht(0)[3].svg.replace(WATER, '#f9dda6')), f: dop(110), l: V(232, 90, LEPEL.replace(WATER, '#f9dda6')), t: T(256, 130, 'altijd goed') }]
  ], { duur: 32000 });
  /* Emulgator: een figuurtje met links een waterhand en rechts een oliehand. */
  const VAST = `<path d="M-8 -6L-34 -12M8 -6L34 -12" stroke="${HUID}" stroke-width="7" stroke-linecap="round"/><circle cy="-24" r="11" fill="${HUID}" ${lijnen}/><circle cx="-4" cy="-26" r="1.6" fill="${INKT}"/><circle cx="4" cy="-26" r="1.6" fill="${INKT}"/><path d="M-4 -20q4 4 8 0" fill="none" stroke="${INKT}" stroke-width="1.6"/><path d="M-12 22V-2Q-12 -12 0 -12T12 -2V22Z" fill="${KLEUR[1]}" ${lijnen}/>`;
  const oliebol = (x, y, r, t) => B(x, y, r, OLIE, { t, m: 17 }), krans = (p, x, y, r) => rij(8, i => { const h = i * Math.PI / 4; return [p + i, V(x + Math.cos(h) * r, y + Math.sin(h) * r, `<path d="M-15 0H15" stroke="${HUID}" stroke-width="5" stroke-linecap="round"/><circle r="9" fill="${KLEUR[1]}" ${lijnen}/><circle cx="3" cy="-3" r="1.5" fill="${INKT}"/><circle cx="3" cy="3" r="1.5" fill="${INKT}"/><circle cx="16" r="3.5" fill="${WATERLIJN}"/><circle cx="-16" r="3.5" fill="${BRUIN}"/>`, { rot: i * 45, zx: .95, zy: .95 })]; });
  const bad2 = R(180, 104, 348, 196, WATER, { rond: 10 });
  an('st-twee-handen', 'Een figuurtje houdt met de ene hand water vast en met de andere hand olie. Veel figuurtjes rond een druppel olie houden de druppels uit elkaar.', 208, [
    ['Water en olie mengen niet. Ze gaan elk een eigen kant op.', { w: druppel(80, 92, 3.4), o: oliebol(280, 92, 30, 'olie'), t: T(80, 150, 'water') }],
    ['Zie een emulgator als iemand met twee handen. De ene hand houdt water vast, de andere hand olie.', { w: druppel(96, 84, 3.4), o: oliebol(262, 84, 30, 'olie'), e: V(180, 110, VAST, { zx: 1.7, zy: 1.7 }), t: T(96, 144, 'water'), t2: T(180, 178, 'emulgator') }],
    ['Rond elk druppeltje olie staan er heel veel. Eén hand houdt de olie vast, de andere het water eromheen.', { bad: bad2, o: oliebol(180, 104, 32, 'olie'), ...krans('a', 180, 104, 46), t: T(56, 32, 'water') }],
    ['Komen twee druppeltjes bij elkaar, dan zitten die deeltjes ertussen. De druppeltjes vloeien niet samen.', { bad: bad2, o: oliebol(112, 104, 32, 'olie'), ...krans('a', 112, 104, 46), o2: oliebol(248, 104, 32, 'olie'), ...krans('b', 248, 104, 46), t: T(56, 32, 'water') }]
  ]);
  const raam = (x, y = 100) => V(x, y, `<rect x="-60" y="-66" width="120" height="132" fill="#eef6fc" stroke="${INKT}" stroke-width="5"/>`), NAT = strooi(14, 42, 50, 96, 96), DR = strooi(14, 222, 50, 96, 96), raamt = { r1: raam(90), r2: raam(270), h1: T(90, 22, 'nevel'), h2: T(270, 22, 'rook') };
  an('st-raam', 'Nevel en rook komen tegen een koud raam. Nevel laat natte druppels achter, rook een droog zwart laagje.', 206, [
    ['Links zweven natte druppeltjes. Rechts zweven droge, zwarte korreltjes. Allebei in de lucht.', { h1: raamt.h1, h2: raamt.h2, ...rij(14, i => ['n' + i, druppel(...NAT[i], .6, { tril: 4 })]), ...rij(14, i => ['d' + i, B(...DR[i], 3.5, '#333', { tril: 4 })]) }],
    ['Ze komen tegen een koud raam.', { ...raamt, ...rij(14, i => ['n' + i, druppel(...NAT[i], .6)]), ...rij(14, i => ['d' + i, B(...DR[i], 3.5, '#333')]) }],
    ['Links lopen er natte druppels naar beneden: nevel. Rechts zit een droog, zwart laagje: rook.', { ...raamt, ...rij(14, i => ['n' + i, druppel(NAT[i][0], Math.min(152, NAT[i][1] + (i % 3) * 22), .8)]), z: V(270, 100, '<rect x="-56" y="-62" width="112" height="124" fill="#333" opacity=".5"/>'), ...rij(14, i => ['d' + i, B(...DR[i], 3.5, '#333')]), t1: T(90, 192, 'nat'), t2: T(270, 192, 'droog en zwart') }]
  ]);
  const RIJEN = ['vaste stof', 'vloeistof', 'gas'], NAMEN = [['suspensie', 'rook'], ['emulsie', 'nevel'], ['schuim', '']], rooster2 = (r, k) => ({ kop: T(54, 26, 'wat?'), k0: T(170, 26, 'in vloeistof'), k1: T(290, 26, 'in gas'), ...rij(3, i => ['r' + i, R(54, 66 + i * 50, 96, 42, r === i ? 2 : 'wit', { t: RIJEN[i] })]), ...rij(6, i => { const y = i >> 1, x = i % 2, raak = r === y && k === x, half = (r === y && k == null) || (r === y && k !== x) || k === x; return ['c' + i, R(170 + x * 120, 66 + y * 50, 112, 42, raak ? 1 : half ? '#fdf1d8' : 'wit', { t: raak ? NAMEN[y][x] : '' })]; }) });
  an('st-twee-vragen', 'Een schema met rijen en kolommen. Eerst kies je de rij, dan de kolom. Waar ze elkaar kruisen staat de naam.', 196, [
    ['Voorbeeld: roetkorreltjes in de lucht. Hoe heet dat mengsel?', rooster2()],
    ['Vraag 1: wat is er verdeeld? Roet is een vaste stof. Je kiest de bovenste rij.', rooster2(0)],
    ['Vraag 2: waarin zit het? Lucht is een gas. Je kiest de rechter kolom. Daar kruisen ze: rook.', rooster2(0, 1)]
  ]);

  /* ---------- Chemische reacties ---------- */
  /* Tien blokjes: plek in het huisje en plek in de auto. */
  const HUIS = [[126, 160], [162, 160], [234, 160], [126, 124], [234, 124], [198, 124], [198, 160], [162, 124], [162, 88], [198, 88]], AUTO = [[108, 124], [144, 124], [180, 124], [216, 124], [252, 124], [144, 88], [180, 88], [216, 88], [126, 162], [234, 162]], HOOP = [[60, 160], [100, 150], [140, 162], [178, 146], [218, 160], [258, 150], [300, 162], [80, 112], [180, 104], [276, 110]];
  const blokjes = (p, rond) => rij(10, i => ['b' + i, R(...p[i], 34, 34, i < 6 ? 1 : i < 8 ? 3 : 2, { rond: rond && i > 7 ? 17 : 4 })]);
  an('st-bouwblokjes', 'Een huisje van tien blokjes gaat uit elkaar. Van dezelfde tien blokjes komt een auto.', 200, [
    ['Een huisje van 10 blokjes. Dit is de beginstof.', { v: tafel(181), ...blokjes(HUIS), t: T(310, 40, '10 blokjes', { a: 'middle' }) }],
    ['Je haalt het uit elkaar. Het huisje is weg, maar alle blokjes zijn er nog.', { v: tafel(181), ...blokjes(HOOP), t: T(310, 40, '10 blokjes') }],
    ['Je maakt er een auto van. Dat is een nieuwe stof, van dezelfde 10 blokjes.', { v: tafel(181), ...blokjes(AUTO), t: T(310, 40, '10 blokjes') }]
  ]);
  const ZAK = `<path d="M-20 -26H20L24 28H-24Z" fill="#fff" ${lijnen}/><path d="M-20 -26L-14 -34H14L20 -26" fill="#fff" ${lijnen}/><path d="M-10 0H10" stroke="${INKT}" stroke-width="3"/>`, EI = `<ellipse rx="17" ry="22" fill="#f6dcc0" ${lijnen}/>`, PAK = `<path d="M-17 -18L0 -34L17 -18V28H-17Z" fill="${WATER}" ${lijnen}/><path d="M-17 -18H17" ${lijnen}/>`, KOEK = `<ellipse rx="44" ry="17" fill="#e9b35e" ${lijnen}/><path d="M-22 -4q8 -6 16 0M4 5q9 -6 18 0" stroke="${BRUIN}" stroke-width="3" fill="none"/>`;
  const recept = { a: V(46, 80, ZAK), p1: T(84, 88, '+', { m: 24 }), b: V(118, 80, EI), p2: T(150, 88, '+', { m: 24 }), c: V(184, 80, PAK), t1: T(46, 136, 'bloem'), t2: T(118, 136, 'ei'), t3: T(184, 136, 'melk') };
  an('st-recept', 'Bloem, ei en melk staan links van een pijl. Rechts verschijnt een pannenkoek.', 184, [
    ['Een recept begint met wat je erin stopt: bloem, een ei en melk. Dat staat links.', recept],
    ['Je mengt en bakt. Er gebeurt iets. Dat zegt de pijl.', { ...recept, p: P(214, 80, 50, 0), t: T(238, 58, 'bakken', { k: BRUIN }) }],
    ['Rechts staat wat je krijgt: een pannenkoek. Dat is iets anders dan bloem, ei en melk. Daarom staat er geen =-teken.', { ...recept, p: P(214, 80, 50, 0), k: V(314, 80, KOEK, { zx: .95, zy: .95 }), t4: T(306, 136, 'pannenkoek') }]
  ]);
  const VEL = `<path d="M-46 -60H30L46 -44V60H-46Z" fill="#fff" ${lijnen}/><path d="M-32 -34H30M-32 -16H32M-32 2H32M-32 20H26" stroke="#9aa6b8" stroke-width="3"/>`, o2 = d => rij(6, i => ['o' + i, B(180 + (i % 2 ? 1 : -1) * d, 62 + (i >> 1) * 42, 13, 4, { t: 'O₂', m: 14, tril: 3 })]);
  an('st-papier', 'Een vel papier brandt. Er komt zuurstof bij, er gaan gassen de lucht in en er blijft een beetje as over.', 208, [
    ['Een vel papier. Eromheen zit lucht. Daar zit zuurstof in, maar die zie je niet.', { v: tafel(182), p: V(180, 120, VEL) }],
    ['Bij het verbranden doet die zuurstof mee. Schrijf hem dus altijd links.', { v: tafel(182), p: V(180, 120, VEL), f: geel(180, 182, 1.7), ...o2(100), t: T(74, 202, 'zuurstof erbij') }],
    ['Er ontstaan gassen. Die gaan de lucht in. Ook die zie je bijna niet.', { v: tafel(182), p: V(180, 164, VEL, { zx: .5, zy: .28 }), f: geel(180, 182, 1.3), g: ['stroom', 180, 122, { n: 12, dx: 0, dy: -110, b: 90, r: 7, k: 1, uit: 1 }], t: T(286, 40, 'gassen') }],
    ['Er blijft maar een beetje as over. De rest van het papier is als gas weg.', { v: tafel(182), as: V(180, 181, '<path d="M-34 0Q-20 -14 0 -13T34 0Z" fill="#8d8d8d" stroke="#16233b" stroke-width="1.6"/>'), t: T(180, 154, 'as'), t2: T(180, 40, 'de rest: gas in de lucht') }]
  ]);
  const DEEG = strooi(9, 128, 100, 104, 40), brood = (z, k) => V(180, 160, `<path d="M-74 0Q-86 -44 -46 -58Q0 -78 46 -58Q86 -44 74 0Z" fill="${k}" ${lijnen}/>`, { zy: z }), OVEN = V(180, 104, `<rect x="-140" y="-90" width="280" height="172" rx="10" fill="#fdebd0" stroke="${INKT}" stroke-width="5"/>`);
  const gat = (r, o) => rij(9, i => ['g' + i, B(DEEG[i][0], DEEG[i][1] + 4, r, 'wit', { ...o })]);
  an('st-brood', 'Brooddeeg met belletjes koolstofdioxide en druppeltjes alcohol. In de oven verdampt de alcohol. De gaatjes blijven.', 206, [
    ['Gist maakt in het deeg twee stoffen: belletjes koolstofdioxide (wit) en een beetje alcohol (oranje).', { b: brood(.85, '#f3e2bf'), ...gat(6), ...rij(5, i => ['a' + i, B(134 + i * 23, 148 - (i % 2) * 14, 5, 2)]) }],
    ['In de hete oven verdampt bijna alle alcohol. Die gaat het brood uit.', { OVEN, b: brood(1, '#e2ae62'), ...gat(8), a: ['stroom', 180, 98, { n: 9, dx: 0, dy: -72, b: 60, r: 5, k: 2 }], t: T(180, 180, 'oven: heet') }],
    ['De alcohol is weg. De belletjes zie je nog terug: de gaatjes in je boterham.', { b: brood(1, '#f7ead0'), ...gat(9), t: T(180, 186, 'boterham') }]
  ]);
  const staaf = (x, k, h, t) => ({ ['s' + x]: R(x, 176 - h / 2, 140, h, k, { rond: 0 }), ['n' + x]: T(x, 200, t) }), O = (p, y, x0, o) => rij(4, i => [p + i, B(x0 + i * 36, Array.isArray(y) ? y[i] : y, 12, 4, { t: 'O₂', m: 14, tril: 2, ...o })]);
  const ROEST = strooi(16, 208, 0, 124, 1), rl = (n, top) => rij(n, i => ['r' + i, V(ROEST[i][0], 108 + ROEST[i][1] * (top - 108), '<path d="M-10 4L-6 -6L5 -8L11 2L3 8Z" fill="#c0672f" stroke="#16233b" stroke-width="1.2"/>', { rot: i * 50 })]);
  an('st-laagje', 'Aluminium krijgt een dicht, hard laagje dat zuurstof tegenhoudt. Roest op ijzer is brokkelig en laat zuurstof door.', 212, [
    ['Twee metalen in de lucht. Bij allebei komt er zuurstof tegenaan.', { ...staaf(90, METAAL, 66, 'aluminium'), ...staaf(270, '#a9b1bf', 66, 'ijzer'), ...O('a', 60, 36), ...O('b', 60, 216) }],
    ['Op aluminium ontstaat een heel dun, hard laagje (dikker getekend). Op ijzer ontstaat brokkelige roest.', { ...staaf(90, METAAL, 66, 'aluminium'), l: R(90, 107, 140, 9, 1, { rond: 0 }), ...staaf(270, '#a9b1bf', 58, 'ijzer'), ...rl(8, 116), ...O('a', 40, 36), ...O('b', 40, 216) }],
    ['Het laagje op aluminium is dicht. De zuurstof komt er niet doorheen. Door de roest komt hij wel.', { ...staaf(90, METAAL, 66, 'aluminium'), l: R(90, 107, 140, 9, 1, { rond: 0 }), ...staaf(270, '#a9b1bf', 44, 'ijzer'), ...rl(12, 128), ...O('a', 86, 36), ...O('b', [122, 118, 122, 118], 216) }],
    ['Het aluminium blijft heel. Het ijzer roest steeds verder door.', { ...staaf(90, METAAL, 66, 'aluminium'), l: R(90, 107, 140, 9, 1, { rond: 0 }), ...staaf(270, '#a9b1bf', 18, 'ijzer'), ...rl(16, 152) }]
  ]);
  const goot = dof => { const k = dof ? '#a3a8ae' : '#dfe7f2'; return V(180, 64, `<path d="M96 14H116V50H96Z" fill="${k}" ${lijnen}/><path d="M-138 -20H138V-12H134V2Q134 16 120 16H-120Q-134 16 -134 2V-12H-138Z" fill="${k}" ${lijnen}/>${dof ? '' : '<path d="M-106 -8L-94 8M-96 -8L-84 8M30 -8L42 8" stroke="#fff" stroke-width="5" stroke-linecap="round"/>'}`); };
  an('st-dakgoot', 'Een glimmende zinken dakgoot wordt dof. Uit de beginstoffen en de nieuwe stof komt een reactieschema.', 190, [
    ['Wat had je eerst? Een glimmende dakgoot van zink, met zuurstof uit de lucht eromheen.', { g: goot(0), ...rij(5, i => ['o' + i, B(76 + i * 52, 22, 12, 4, { t: 'O₂', m: 14, tril: 3 })]), z: R(60, 140, 88, 38, 1, { t: 'zink' }), p: T(122, 146, '+', { m: 22 }), y: R(188, 140, 96, 38, 4, { t: 'zuurstof' }) }],
    ['Het zink reageert met de zuurstof. De goot wordt dof.', { g: goot(1), ...rij(5, i => ['o' + i, B(76 + i * 52, 44, 12, 4, { t: 'O₂', m: 14, o: 0 })]), z: R(60, 140, 88, 38, 1, { t: 'zink' }), p: T(122, 146, '+', { m: 22 }), y: R(188, 140, 96, 38, 4, { t: 'zuurstof' }) }],
    ['Wat is er nieuw? Zinkoxide: het doffe laagje. Dat komt rechts van de pijl.', { g: goot(1), z: R(48, 140, 78, 38, 1, { t: 'zink' }), p: T(98, 146, '+', { m: 22 }), y: R(156, 140, 90, 38, 4, { t: 'zuurstof' }), a: P(208, 140, 32, 0), n: R(300, 140, 98, 38, 2, { t: 'zinkoxide' }) }]
  ]);

  /* ---------- Onderbouw: oplossen en filteren, massa meten ---------- */
  const TRECHTER = V(150, 60, `<path d="M-62 -40L-10 34H10L62 -40Z" fill="#f3e7d2" ${lijnen}/>`), DIK = strooi(16, 122, 34, 56, 26), kan = v => G(150, 192, { b: 96, h: 74, v, k: '#a8713a', d: .85 }), dik = y => rij(16, i => ['k' + i, B(150 + (DIK[i][0] - 150) * .8, DIK[i][1] + y, 4.5, '#5b3a1e')]);
  an('st-koffie', 'Water loopt door een koffiefilter. De koffiedik blijft in het filter, de koffie komt in de kan.', 204, [
    ['Koffiezetten: water en gemalen koffie zitten samen in het filter.', { TRECHTER, w: V(150, 60, '<path d="M-52 -28L-9 32H9L52 -28Z" fill="#c99a63" opacity=".75"/>'), ...dik(0), kan: kan(0) }],
    ['Het vocht gaat door het filter. De korrels zijn te groot en blijven hangen.', { TRECHTER, w: V(150, 92, '<path d="M-28 -28L-9 0H9L28 -28Z" fill="#c99a63" opacity=".75"/>'), ...dik(8), s: ['stroom', 150, 98, { n: 5, dx: 0, dy: 62, b: 0, r: 4, k: '#a8713a', v: 5 }], kan: kan(28) }],
    ['Residu is de rest: de koffiedik in het filter. Filtraat ging door het filter: de koffie in de kan.', { TRECHTER, ...dik(14), kan: kan(54), p1: P(232, 52, -40, 6), t1: T(238, 50, 'residu', { a: 'start', m: 17 }), t1b: T(238, 70, '= rest', { a: 'start' }), p2: P(232, 162, -26, 0), t2: T(238, 160, 'filtraat', { a: 'start', m: 17 }), t2b: T(238, 180, '= door filter', { a: 'start' }) }]
  ]);
  const DOEK = k => `<rect x="-30" y="-22" width="60" height="44" rx="10" fill="${k}" ${lijnen}/><path d="M-18 -10q9 6 18 0t18 0M-18 6q9 6 18 0t18 0" fill="none" stroke="${INKT}" stroke-width="1.2"/>`, whiteb = V(180, 94, `<rect x="-150" y="-70" width="300" height="140" rx="6" fill="#fff" stroke="#9aa6b8" stroke-width="8"/>`), KRAS = o => V(170, 92, `<path d="M-90 20C-80 -40 -56 -40 -52 8S-22 44 -8 -10S30 -40 34 10S62 40 92 -22" fill="none" stroke="#3730a3" stroke-width="8" stroke-linecap="round"/>`, { o });
  an('st-whiteboard', 'Een streep van een watervaste stift op een whiteboard. Een doek met water helpt niet, een doek met alcohol wel.', 206, [
    ['Oeps: met een watervaste stift op het whiteboard geschreven.', { whiteb, k: KRAS(1) }],
    ['Je veegt met water. De inkt lost niet op in water. De streep blijft staan.', { whiteb, k: KRAS(1), d: V(292, 94, DOEK(WATER)), t: T(180, 194, 'doek met water') }],
    ['Je veegt met alcohol. De inkt lost op in de alcohol.', { whiteb, k: KRAS(.35), a: V(150, 94, DOEK(OLIE)), t: T(180, 194, 'doek met alcohol') }],
    ['De inkt gaat mee in de doek. Het bord is schoon.', { whiteb, a: V(292, 94, `${DOEK(OLIE)}<path d="M-14 8q10 -14 26 -4" fill="none" stroke="#3730a3" stroke-width="7" stroke-linecap="round"/>`), t: T(180, 194, 'doek met alcohol') }]
  ]);
  const KAT = `<path d="M22 -4Q42 -8 36 -30" fill="none" stroke="${INKT}" stroke-width="8" stroke-linecap="round"/><path d="M22 -4Q42 -8 36 -30" fill="none" stroke="#e8a04c" stroke-width="5" stroke-linecap="round"/><ellipse rx="24" ry="14" fill="#e8a04c" ${lijnen}/><path d="M-34 -30L-30 -22H-20L-16 -30L-13 -14Q-13 -3 -25 -3T-37 -14Z" fill="#e8a04c" ${lijnen}/><circle cx="-29" cy="-14" r="1.8" fill="${INKT}"/><circle cx="-21" cy="-14" r="1.8" fill="${INKT}"/>`;
  an('st-kat', 'Iemand staat op een weegschaal met een kat en daarna zonder kat.', 204, [
    ['Je gaat op de weegschaal staan met de kat op je arm: 58 kg.', { ...weegschaal(130, 142, '58 kg'), m: pop(130, 136, 1, 3), k: V(162, 120, KAT) }],
    ['Je zet de kat op de grond. Zonder kat: 54 kg.', { ...weegschaal(130, 142, '54 kg'), m: pop(130, 136, 1, 3), k: V(284, 176, KAT) }],
    ['Het verschil is de kat: 58 − 54 = 4 kg.', { a: R(62, 60, 92, 42, 'wit', { t: '58 kg', m: 18 }), s: T(130, 68, '−', { m: 24 }), b: R(196, 60, 92, 42, 'wit', { t: '54 kg', m: 18 }), is: T(262, 68, '=', { m: 24 }), c: R(314, 60, 74, 42, 2, { t: '4 kg', m: 18 }), k: V(180, 160, KAT, { zx: 1.3, zy: 1.3 }) }]
  ]);

  /* ---------- Volume bepalen ---------- */
  const raster = (n, z) => `<rect width="${n * z}" height="${n * z}" fill="${WATER}" ${lijnen}/><path d="${Array.from({ length: n - 1 }, (_, i) => `M${(i + 1) * z} 0V${n * z}M0 ${(i + 1) * z}H${n * z}`).join('')}" stroke="${INKT}" stroke-width=".6"/>`, FRIS = `<path d="M-11 -92H11V-70Q34 -56 34 -34V70Q34 78 26 78H-26Q-34 78 -34 70V-34Q-34 -56 -11 -70Z" fill="${WATER}" ${lijnen}/><rect x="-13" y="-104" width="26" height="13" rx="3" fill="${KLEUR[1]}" ${lijnen}/><rect x="-34" y="-20" width="68" height="44" fill="#fff" ${lijnen}/><text y="8" font-size="17" font-weight="700" text-anchor="middle" fill="${INKT}">1,5 L</text>`;
  an('st-milliliter', 'Twintig druppels vullen een blokje van 1 milliliter. In een liter passen duizend van die blokjes.', 206, [
    ['Dit zijn ongeveer 20 druppels water.', { ...rij(20, i => ['d' + i, druppel(84 + (i % 10) * 21, 62 + Math.floor(i / 10) * 32, .8)]) }],
    ['Samen vullen ze één blokje van 1 mL. Dat is dus heel klein.', { ...rij(20, i => ['d' + i, druppel(170 + (i % 5) * 5, 94 + Math.floor(i / 5) * 5, .3, { o: 0 })]), b: R(180, 100, 44, 44, WATER), t: T(180, 152, '1 mL', { m: 18 }) }],
    ['Voor een liter heb je veel blokjes nodig: hier 100 aan de voorkant, en 10 van die lagen achter elkaar. Samen 1000.', { ...rij(10, i => ['l' + i, V(110 + (9 - i) * 5, 14 + i * 4, raster(10, 13))]), t2: T(180, 202, '1 L = 1000 mL', { m: 18 }) }],
    ['Een fles van 1,5 L is dus 1,5 × 1000 = 1500 mL. Een klein blokje, dus een groot getal.', { f: V(110, 112, FRIS), is: T(182, 114, '=', { m: 26 }), t3: T(272, 114, '1500 mL', { m: 24 }) }]
  ]);
  const buis = z => V(110, 0, `<path d="M-60 200V70Q-58 104 0 104T60 70V200Z" fill="${WATER}"/><path d="M-60 70Q-58 104 0 104T60 70" fill="none" stroke="${WATERLIJN}" stroke-width="3"/><path d="M-60 8V200M60 8V200" stroke="${INKT}" stroke-width="4"/>${[[40, '39'], [104, '38'], [168, '37']].map(([y, t]) => `<path d="M-60 ${y}h26" stroke="${INKT}" stroke-width="3"/><text x="-70" y="${y + 6}" font-size="17" font-weight="700" text-anchor="end" fill="${INKT}">${t}</text>`).join('')}`);
  const OOG = `<path d="M-26 0Q0 -24 26 0Q0 24 -26 0Z" fill="#fff" ${lijnen}/><circle cx="-7" r="9" fill="${KLEUR[1]}" ${lijnen}/><circle cx="-8" r="4" fill="${INKT}"/>`;
  an('st-holle-lijn', 'De holle lijn van water in een maatcilinder van dichtbij. Je leest onderaan af.', 208, [
    ['Een stukje maatcilinder, van heel dichtbij. Het water kruipt langs het glas een beetje omhoog.', { b: buis(), p1: P(64, 124, 0, -30), p2: P(156, 124, 0, -30) }],
    ['Dat randje is heel dun. Bijna al het water staat lager, in het midden.', { b: buis(), a: P(230, 60, -56, 20), t: T(236, 58, 'dun randje', { a: 'start', k: BRUIN }), t2: T(110, 150, 'water', { m: 17 }) }],
    ['Lees dus onderaan de holle lijn af, met je oog op dezelfde hoogte. Hier: 38 mL.', { b: buis(), l: L(52, 104, 218, 0, { streep: 1, k: BRUIN, d: 3 }), o: V(304, 104, OOG), t: T(276, 156, '38 mL', { m: 20 }) }]
  ]);
  const E = 24, iso = (a, b, c) => `${f(a * E + b * E * .5)},${f(-c * E - b * E * .38)}`, zij = (p, k) => `<polygon points="${p.join(' ')}" fill="${k}" ${lijnen}/>`, dun = (a, b) => `<polyline points="${a} ${b}" fill="none" stroke="${INKT}" stroke-width="1"/>`;
  const blok3 = (x, y) => zij([iso(0, 0, 0), iso(x, 0, 0), iso(x, 0, 1), iso(0, 0, 1)], '#c4b5fd') + zij([iso(x, 0, 0), iso(x, y, 0), iso(x, y, 1), iso(x, 0, 1)], '#a78bfa') + zij([iso(0, 0, 1), iso(x, 0, 1), iso(x, y, 1), iso(0, y, 1)], '#ede9fe') + Array.from({ length: x - 1 }, (_, i) => dun(iso(i + 1, 0, 0), iso(i + 1, 0, 1)) + dun(iso(i + 1, 0, 1), iso(i + 1, y, 1))).join('') + Array.from({ length: y - 1 }, (_, i) => dun(iso(x, i + 1, 0), iso(x, i + 1, 1)) + dun(iso(0, i + 1, 1), iso(x, i + 1, 1))).join('');
  const lagen = n => rij(4, i => ['l' + i, V(60, 176 - i * E - (i < n ? 0 : 34), blok3(6, 3), { o: i < n ? 1 : 0 })]), telt = (n, t) => ({ n: T(304, 96, n, { m: 30, k: '#6d28d9' }), u: T(304, 120, t) });
  an('st-lagen', 'Een blok wordt gevuld met kubusjes: eerst één rij, dan een laag, dan vier lagen.', 200, [
    ['Eén rij van 6 kubusjes van 1 cm³. Het blok is dus 6 cm lang.', { r: V(60, 176, blok3(6, 1)), ...telt('6', 'kubusjes') }],
    ['Het blok is 3 cm breed. De onderste laag heeft 3 rijen: 6 × 3 = 18 kubusjes.', { ...lagen(1), ...telt('18', 'kubusjes') }],
    ['Het blok is 4 cm hoog. Er passen 4 lagen op elkaar: 18 × 4 = 72 kubusjes. Dat is 72 cm³.', { ...lagen(4), ...telt('72', 'kubusjes') }]
  ]);

  /* ---------- Onderbouw: eerlijk vergelijken en uitzetten ---------- */
  const BROOD = `<ellipse rx="24" ry="16" fill="#e2ae62" ${lijnen}/><path d="M-12 -5q12 7 24 0" fill="none" stroke="${BRUIN}" stroke-width="2.5"/>`, twaalf = t => rij(12, i => ['k' + i, R(82 + (i % 6) * 39, 72 + Math.floor(i / 6) * 39, 37, 37, 1, { t, m: 14 })]);
  const broodjes = (t, d) => ({ ...rij(6, i => ['b' + i, V(d ? 62 + (i % 3) * 118 : 130 + (i % 3) * 50, 44 + Math.floor(i / 3) * (d ? 70 : 34), BROOD)]), ...(d ? rij(6, i => ['e' + i, T(62 + (i % 3) * 118, 80 + Math.floor(i / 3) * 70, '€ 2')]) : {}), t: T(180, 184, t, { m: 19 }) });
  an('st-per-stuk', 'Zes broodjes van samen 12 euro, verdeeld in 2 euro per stuk. Daarna 60 gram verdeeld over 12 kubusjes.', 200, [
    ['Zes broodjes kosten samen 12 euro.', broodjes('6 broodjes: € 12')],
    ['Verdeel de 12 euro over de broodjes: 12 : 6 = 2 euro per stuk.', broodjes('12 : 6 = 2', 1)],
    ['Nu een stof: 12 kubusjes van 1 cm³ wegen samen 60 g.', { ...twaalf(''), t: T(180, 170, '12 cm³: 60 g', { m: 19 }) }],
    ['Verdeel de 60 g over de kubusjes: 60 : 12 = 5 g per cm³.', { ...twaalf('5 g'), t: T(180, 170, '60 : 12 = 5', { m: 19 }) }]
  ]);
  const DANS = (z, tril) => rij(12, i => ['d' + i, pop(180 + (i % 4 - 1.5) * z, 108 + (Math.floor(i / 4) - 1) * z * .82, i % 3 + 1, .95, { tril, snel: 1.4 })]), deel = (z, tril) => rij(12, i => ['m' + i, B(180 + (i % 4 - 1.5) * z, 98 + (Math.floor(i / 4) - 1) * z * .9, 12, 1, { tril, snel: 1.4 })]);
  an('st-dansvloer', 'Mensen op een dansvloer staan eerst stil en dicht bij elkaar. Als ze dansen, nemen ze meer ruimte in.', 200, [
    ['Mensen op een dansvloer. Ze staan stil en passen dicht op elkaar.', { r: R(180, 94, 140, 104, 'none', { streep: 1 }), ...DANS(32, 0) }],
    ['Ze gaan wild dansen. Nu heeft iedereen meer ruimte nodig. De mensen zelf worden niet groter.', { r: R(180, 98, 264, 184, 'none', { streep: 1 }), ...DANS(56, 9) }],
    ['Zo is het ook met de deeltjes in een koude stof: weinig beweging, dicht bij elkaar.', { r: R(180, 92, 130, 104, 'none', { streep: 1 }), ...deel(29, 1), t: T(180, 188, 'koud') }],
    ['Verwarm je de stof, dan bewegen de deeltjes meer. Er komt ruimte tussen, maar elk deeltje blijft even groot.', { r: R(180, 92, 168, 132, 'none', { streep: 1 }), ...deel(38, 4), t: T(180, 188, 'warm (overdreven getekend)') }]
  ]);
  const lokaal = (z, b, h) => ({ r: R(180, 96, b, h, 'none'), ...rij(12, i => ['l' + i, pop(180 + (i % 4 - 1.5) * z, 108 + (Math.floor(i / 4) - 1) * z, i % 3 + 1, .95)]) }), stof = (z, zy, b, h) => ({ v: R(180, 88, 56, 74, '#fbe3b6', { streep: 1, rond: 0 }), r: R(180, 88, b, h, 'none'), ...rij(12, i => ['m' + i, B(180 + (i % 4 - 1.5) * z, 88 + (Math.floor(i / 4) - 1) * zy, 9, 1, { tril: .6 })]) });
  an('st-groter-lokaal', 'Twaalf leerlingen gaan van een klein lokaal naar een groter lokaal. Daarna twaalf deeltjes in een koude en een warme stof, met een vakje van 1 kubieke centimeter.', 200, [
    ['Je klas: 12 leerlingen in een klein lokaal. Het is vol.', { ...lokaal(38, 176, 136), t: T(180, 192, '12 leerlingen') }],
    ['Jullie verhuizen naar een groter lokaal. Er zijn nog steeds 12 leerlingen, maar het is minder vol.', { ...lokaal(58, 262, 184), t: T(332, 100, '12', { m: 20 }) }],
    ['Een koude stof met 12 deeltjes. In één cm³ (het vakje) zitten er 6.', { ...stof(26, 26, 116, 90), t: T(180, 178, 'koud: 6 in het vakje') }],
    ['Dezelfde stof is nu warm. Er zijn nog steeds 12 deeltjes, dus de massa blijft gelijk. In het vakje zitten er minder. (Overdreven getekend.)', { ...stof(37, 49, 152, 136), t: T(180, 178, 'warm: 2 in het vakje') }]
  ]);
  const POT = `<path d="M-40 -52V-40Q-52 -34 -52 -20V56Q-52 64 -44 64H44Q52 64 52 56V-20Q52 -34 40 -40V-52Z" fill="#f7e9ee" ${lijnen}/><path d="M-49 -10H49V54Q49 61 43 61H-43Q-49 61 -49 54Z" fill="#b3416b"/>`, pot = V(180, 134, POT), deksel = (y, zx, rot = 0) => V(180, y, `<rect x="-44" y="-12" width="88" height="24" rx="4" fill="${METAAL}" ${lijnen}/><path d="M-30 -11V11M-15 -11V11M0 -11V11M15 -11V11M30 -11V11" stroke="${INKT}" stroke-width="1"/>`, { zx, rot }), KRAAN = V(96, 34, `<path d="M-90 -14H40Q62 -14 62 12H40Q40 6 34 6H-90Z" fill="${METAAL}" ${lijnen}/>`);
  an('st-jampot', 'Een jampot met een metalen deksel onder de warme kraan. Het deksel zet uit en gaat los.', 206, [
    ['Een pot jam. Het metalen deksel zit te vast.', { pot, d: deksel(84, 1) }],
    ['Houd het deksel onder de warme kraan. Metaal zet meer uit dan glas.', { KRAAN, pot, d: deksel(84, 1.12), s: ['stroom', 148, 48, { n: 7, dx: 0, dy: 30, b: 4, r: 5, k: 4, v: 6 }], p1: P(126, 100, -34, 0), p2: P(234, 100, 34, 0) }],
    ['Het deksel is een heel klein beetje ruimer. Nu krijg je het los. (Het verschil is veel groter getekend.)', { pot, d: deksel(38, 1.12, -14) }]
  ]);
  globalThis.STOFFEN_HULPBEELDEN = A;
})();
