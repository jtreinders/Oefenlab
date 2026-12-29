/* Hulpteksten bij Uitleg van Lenzen (gedeeld/uitleghulp.js, regels: LABSTIJL.md §7a). De stappen staan in WALK in index.html; sommige alleen
   op een hoger niveau. De stralen in de animaties volgen uit de lenzenformule (in pixels). Animaties: ../hulpbouw.js. */
import { film, beeld, rij, f, letter, INKT, VAK, BLAUW, GRIJS, GEEL, GROEN, WIT } from '../hulpbouw.js';
const T = (x, y, t, r = {}) => ['tekst', x, y, { t, ...r }], R = `stroke="${INKT}" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"`, LICHT = '#b45309', TERUG = '#195baf';
const lijn = (p, k = LICHT, streep = 0, b = 2.4) => `<path d="${p.map((q, i) => (i ? 'L' : 'M') + q.map(f).join(' ')).join('')}" fill="none" stroke="${k}" stroke-width="${b}" stroke-linejoin="round"${streep ? ' stroke-dasharray="5 5"' : ''}/>`;
const glas = (h, d) => d >= 0 ? `<path d="M0 ${-h}Q${f(d * 2)} 0 0 ${h}Q${f(-d * 2)} 0 0 ${-h}z" fill="${BLAUW}" fill-opacity=".6" ${R}/>` : `<path d="M${f(d)} ${-h}H${f(-d)}Q${f(-d * .1)} 0 ${f(-d)} ${h}H${f(d)}Q${f(d * .1)} 0 ${f(d)} ${-h}z" fill="${BLAUW}" fill-opacity=".6" ${R}/>`;
const pijltje = (x, h, k, streep) => `<path d="M${f(x)} 0V${f(-h)}m-6 ${h > 0 ? 9 : -9}l6 ${h > 0 ? -9 : 9}l6 ${h > 0 ? 9 : -9}" fill="none" stroke="${k}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"${streep ? ' stroke-dasharray="6 5"' : ''}/>`;
/** Beeldafstand in dezelfde eenheid als brand en v. Negatief = virtueel. */
export const beeldAfstand = (brand, v) => 1 / (1 / brand - 1 / v);
/* Lens in (0,0). Evenwijdige bundel; brand in px (negatief = hol), pap = plek van een vel papier, terug = 1 tekent de verlengden. */
const bundel = r => { const uit = [-36, -18, 0, 18, 36].map(y => { const e = r.pap ?? 190, y2 = y * (1 - e / r.brand); return lijn([[-r.l, y], [0, y], [e, y2]]) + (r.terug ? lijn([[0, y], [r.brand, 0]], TERUG, 1, 2) : ''); }); const m = Math.abs(36 * (1 - r.pap / r.brand)) + 2; return uit.join('') + glas(48, r.brand > 0 ? 9 * (100 / r.brand) ** .5 : -8) + (r.pap ? `<rect x="${f(r.pap)}" y="${f(-Math.max(56, m + 5))}" width="7" height="${f(2 * Math.max(56, m + 5))}" fill="#fff" ${R}/><rect x="${f(r.pap - 3)}" y="${f(-m)}" width="6" height="${f(2 * m)}" rx="3" fill="#f59e0b"/>` : ''); };
/* Voorwerp op afstand v met hoogte hv; het beeld volgt uit de lenzenformule. s1..s3 = de drie stralen, 0..1. */
const beeldje = r => { const b = beeldAfstand(r.brand, r.v), hb = -r.hv * b / r.v, F = r.brand, eind = b > 0 ? b : r.ver || 120, g = (y0, rc) => y0 + rc * eind; let uit = lijn([[-(r.links || 170), 0], [r.rechts || 170, 0]], '#8a94a6', 0, 1.4);
  const st = [[r.s1, [[-r.v, -r.hv], [0, -r.hv], [eind, g(-r.hv, r.hv / F)]]], [r.s2, [[-r.v, -r.hv], [0, 0], [eind, g(0, r.hv / r.v)]]], [r.s3, [[-r.v, -r.hv], [0, r.hv * F / (r.v - F)], [eind, r.hv * F / (r.v - F)]]]];
  st.forEach(([aan, p], i) => { if (aan > .05) { const k = [LICHT, TERUG, '#7e22ce'][i]; uit += `<g opacity="${f(aan)}">${lijn(p, k)}${b < 0 && r.terug ? lijn([p[1], [b, -hb]], k, 1, 1.8) : ''}</g>`; } });
  if (r.pf) uit += [-1, 1].map(s => `<circle cx="${f(s * Math.abs(F))}" r="4" fill="${INKT}"/>${letter(s * Math.abs(F), 20, 'F')}`).join('');
  return uit + glas(r.hoog || 56, F > 0 ? 9 : -8) + pijltje(-r.v, r.hv, '#c2410c') + (r.toon > .5 ? pijltje(b, hb, TERUG, b < 0) : ''); };
/* Lichtkegel van één punt door de lens naar een scherm op plek sch. */
const kegel = r => { const b = beeldAfstand(r.brand, r.v), by = r.hv * b / r.v, y = e => e + (by - e) * r.sch / b, a = y(-40), c = y(40), m = Math.max(3, Math.abs(a - c) / 2); return `<path d="M${-r.v} ${-r.hv}L0 -40L${f(r.sch)} ${f(a)}V${f(c)}L0 40z" fill="#fde68a" fill-opacity=".6" stroke="${LICHT}" stroke-width="1.6"/>${glas(48, 9)}<rect x="${f(r.sch)}" y="-60" width="7" height="130" fill="#fff" ${R}/><rect x="${f(r.sch - 3)}" y="${f((a + c) / 2 - m)}" width="7" height="${f(2 * m)}" rx="3" fill="#f59e0b"/>${pijltje(-r.v, r.hv, '#c2410c')}`; };
/* Oog van opzij: ooglens in (0,0), netvlies op 84. brand = waar de stralen samenkomen (px achter de lens), d = dikte, ver = 1 evenwijdig, dicht = beginpunt. bril: -1 hol, 1 bol. */
const oogbol = r => { const p = [-1, 1].map(s => { const y = 17 * s, einde = Math.min(r.brand, 84), y2 = y * (1 - einde / r.brand), voor = r.dicht ? [[-r.dicht, 0]] : [[-150, r.bril ? y * (1 - r.bril * .22) : y]], br = r.bril ? [[-62, y * (1 - r.bril * -.0) * (r.bril < 0 ? .8 : 1.15)]] : []; const na = r.brand < 84 ? [[84, y * (1 - 84 / r.brand)]] : []; return lijn([...(r.bril ? [r.dicht ? voor[0] : [-150, br[0][1]]] : voor), ...br, [0, y], [einde, y2], ...na]); }).join(''); const vlek = Math.abs(17 * (1 - 84 / r.brand)) + 2.5;
  return `<circle cx="38" r="50" fill="#fff" ${R}/><path d="M84 -20A50 50 0 0 1 84 20" fill="none" stroke="#c2410c" stroke-width="5"/>${p}${glas(22, r.d)}<rect x="80" y="${f(-vlek)}" width="7" height="${f(2 * vlek)}" rx="3" fill="#f59e0b" ${R}/>${r.bril ? `<g transform="translate(-62 0)">${glas(34, r.bril > 0 ? 7 : -6)}</g>` : ''}`; };
/* Karretje van boven; het rijdt naar rechts. */
const kar = r => `<g transform="rotate(${f(r.draai)})"><rect x="-20" y="-13" width="34" height="26" rx="4" fill="${VAK}" ${R}/>${[-1, 1].map(s => `<rect x="4" y="${s * 19 - 4}" width="18" height="8" rx="3" fill="${INKT}"/>`).join('')}<path d="M13 0H4" stroke="${INKT}" stroke-width="2"/></g>`;
const E = { soorten: { bundel, beeldje, kegel, oogbol, kar } };

film('lz-kar', 'Een karretje rijdt schuin van de stoep het zand in en draait daarbij een stukje.', 180, { zand: ['blok', 270, 90, { b: 180, h: 180, k: GEEL, rond: 0 }], t1: T(60, 168, 'stoep'), t2: T(310, 26, 'zand') },
  ['Een karretje rijdt schuin over de stoep. Beide wielen gaan even snel. Het rijdt rechtdoor.', { k: ['kar', 60, 34, { draai: 35 }] }],
  ['Eén wiel komt het eerst in het zand. Dat wiel gaat langzamer. Het andere rijdt nog gewoon door.', { k: ['kar', 158, 103, { draai: 35 }] }],
  ['Daardoor draait het karretje. Licht doet dit ook: in glas gaat het langzamer.', { k: ['kar', 212, 126, { draai: 20 }] }],
  ['Staan beide wielen in het zand, dan rijdt het weer rechtdoor, in een nieuwe richting.', { k: ['kar', 316, 154, { draai: 15 }] }], E);
film('lz-zon', 'Zonlicht valt door een vergrootglas op papier. De lichtvlek is op één afstand heel klein.', 170, {},
  ['Zonlicht valt door een vergrootglas. Het papier staat dichtbij: je ziet een grote lichte vlek.', { b: ['bundel', 110, 80, { brand: 130, l: 90, pap: 45 }] }],
  ['Schuif het papier verder weg. Op één plek is de vlek een klein, heet puntje. Dat is het brandpunt.', { b: ['bundel', 110, 80, { brand: 130, l: 90, pap: 130 }], t: T(240, 160, 'brandpunt') }],
  ['Nog verder weg wordt de vlek weer groter. De stralen zijn elkaar voorbij gegaan.', { b: ['bundel', 110, 80, { brand: 130, l: 90, pap: 205 }] }], E);
film('lz-spot', 'Evenwijdig licht waaiert uit achter een holle lens. De verlengden komen voor de lens samen.', 200, {},
  ['Er vallen vijf evenwijdige stralen op een holle lens. Het papier staat dichtbij.', { b: ['bundel', 150, 98, { brand: -90, l: 140, pap: 40 }] }],
  ['Schuif het papier weg: de vlek wordt steeds groter. Er is nergens een scherp puntje.', { b: ['bundel', 150, 98, { brand: -90, l: 140, pap: 105 }] }],
  ['Kijk nu terug, langs de blauwe strepen. Het lijkt alsof al het licht uit één punt vóór de lens komt.', { b: ['bundel', 150, 98, { brand: -90, l: 140, pap: 105, terug: 1 }], t: T(60, 190, 'brandpunt F') }], E);
const KEG = { brand: 55, v: 110, hv: 30 };
film('lz-scherm', 'Licht uit één punt valt door een lens op een scherm. Alleen op één plek wordt het weer een punt.', 180, {},
  ['Uit de punt van de pijl gaat licht alle kanten op. De lens vangt een deel. Staat het scherm te dichtbij, dan zie je een vlek.', { k: ['kegel', 135, 90, { ...KEG, sch: 60 }] }],
  ['Op deze plek komt al het licht uit die punt weer in één punt samen. Het beeld is scherp.', { k: ['kegel', 135, 90, { ...KEG, sch: 110 }], o: ['oordeel', 280, 40, { ja: 1 }] }],
  ['Staat het scherm te ver weg, dan is het licht het punt al voorbij. Weer een vlek.', { k: ['kegel', 135, 90, { ...KEG, sch: 180 }] }], E);
const DRIE = { brand: 60, v: 130, hv: 42, pf: 1 };
film('lz-drie', 'De drie bijzondere stralen worden een voor een getekend. Ze snijden elkaar in één punt.', 190, {},
  ['Begin bij de punt van de pijl. Teken een straal evenwijdig aan de as. Na de lens gaat hij door F.', { b: ['beeldje', 170, 90, { ...DRIE, s1: 1, s2: 0, s3: 0, toon: 0 }] }],
  ['Teken de tweede straal door het midden van de lens. Die gaat gewoon rechtdoor. De twee lijnen snijden elkaar.', { b: ['beeldje', 170, 90, { ...DRIE, s1: 1, s2: 1, s3: 0, toon: 0 }] }],
  ['De derde straal is een controle: door F en daarna evenwijdig. Hij gaat door hetzelfde punt.', { b: ['beeldje', 170, 90, { ...DRIE, s1: 1, s2: 1, s3: 1, toon: 0 }] }],
  ['In dat punt ligt de top van het beeld. Teken van de as tot daar een pijl.', { b: ['beeldje', 170, 90, { ...DRIE, s1: 1, s2: 1, s3: 1, toon: 1 }] }], E);
film('lz-foto', 'Een voorwerp ver voor de lens komt dichterbij. Het beeld blijft kleiner, maar groeit.', 170, {},
  ['De pijl staat heel ver weg. Zijn beeld is klein en staat op zijn kop.', { b: ['beeldje', 240, 75, { brand: 45, v: 215, hv: 46, links: 235, rechts: 115, s1: 1, s2: 1, s3: 0, toon: 1, pf: 1 }] }],
  ['Hij komt dichterbij. Het beeld groeit, maar is nog steeds kleiner dan de pijl.', { b: ['beeldje', 240, 75, { brand: 45, v: 130, hv: 46, links: 235, rechts: 115, s1: 1, s2: 1, s3: 0, toon: 1, pf: 1 }] }],
  ['Precies op 2 keer de brandpuntsafstand zijn ze even groot. Dat is de grens.', { b: ['beeldje', 240, 75, { brand: 45, v: 90, hv: 46, links: 235, rechts: 115, s1: 1, s2: 1, s3: 0, toon: 1, pf: 1 }] }], E);
film('lz-beamer', 'Een klein voorwerp schuift naar het brandpunt toe. Het beeld wordt steeds groter en ligt verder weg.', 190, {},
  ['Het voorwerp staat op 2 keer de brandpuntsafstand. Voorwerp en beeld zijn even groot.', { b: ['beeldje', 105, 40, { brand: 34, v: 68, hv: 22, links: 95, rechts: 245, hoog: 36, s1: 1, s2: 1, s3: 0, toon: 1 }] }],
  ['Schuif het voorwerp dichter naar de lens. Het beeld schuift weg en wordt groter.', { b: ['beeldje', 105, 40, { brand: 34, v: 50, hv: 22, links: 95, rechts: 245, hoog: 36, s1: 1, s2: 1, s3: 0, toon: 1 }] }],
  ['Nog iets dichterbij: een groot beeld, ver weg. Zo maakt een beamer van een klein plaatje een groot scherm.', { b: ['beeldje', 105, 40, { brand: 34, v: 40.5, hv: 22, links: 95, rechts: 245, hoog: 36, s1: 1, s2: 1, s3: 0, toon: 1 }] }], E);
const LOEP = { brand: 75, v: 42, hv: 34, links: 170, rechts: 150, ver: 118, hoog: 46 };
film('lz-loep', 'Een voorwerp dicht bij de lens. De stralen waaieren uit; je oog verlengt ze naar achteren.', 180, { oog: ['oog', 334, 110, { g: 1.1 }] },
  ['Het voorwerp staat heel dicht bij de lens. Kijk naar twee stralen uit de punt.', { b: ['beeldje', 190, 130, { ...LOEP, s1: 1, s2: 0, s3: 0, toon: 0 }] }],
  ['Achter de lens gaan ze uit elkaar. Ze snijden elkaar daar nooit. Op een scherm zie je dus niets.', { b: ['beeldje', 190, 130, { ...LOEP, s1: 1, s2: 1, s3: 0, toon: 0 }] }],
  ['Je oog weet niet dat er een lens staat. Het denkt dat licht rechtdoor ging en ziet een grote pijl achter de lens.', { b: ['beeldje', 190, 130, { ...LOEP, s1: 1, s2: 1, s3: 0, toon: 1, terug: 1 }] }], E);
const SPION = { brand: -70, v: 130, hv: 60, links: 170, rechts: 160, ver: 100, hoog: 72 };
film('lz-deurspion', 'Een groot voorwerp voor een holle lens. Je oog ziet een klein, rechtop staand beeld dicht bij de lens.', 190, { oog: ['oog', 334, 70, { g: 1.1 }] },
  ['Achter een deurspion zit een holle lens. Links staat iets groots voor de deur.', { b: ['beeldje', 170, 100, { ...SPION, s1: 0, s2: 0, s3: 0, toon: 0 }] }],
  ['De ene straal buigt van de as af, de andere gaat rechtdoor. Achter de lens gaan ze uit elkaar.', { b: ['beeldje', 170, 100, { ...SPION, s1: 1, s2: 1, s3: 0, toon: 0 }] }],
  ['Je oog verlengt ze naar achteren. Ze komen samen vlak voor de lens: een klein beeld, rechtop.', { b: ['beeldje', 170, 100, { ...SPION, s1: 1, s2: 1, s3: 0, toon: 1, terug: 1 }] }], E);
/** Eigen getallen: pasfoto 5 cm en poster 20 cm; boom 6 m en 3 cm op de foto; f = 4, v = 12, b = 6. */
export const N1 = { klein: 5, groot: 20 }, BOOM = { echt: 600, foto: 3 }, FVB = { f: 4, v: 12, b: 6 };
film('lz-passen', 'Een pasfoto van 5 cm past vier keer op een poster van 20 cm.', 200, { p: ['persoon', 60, 186, { g: .6 }], a: ['blok', 60, 166, { b: 34, h: 42, k: 'none' }], ta: T(60, 134, '5 cm') },
  ['Een pasfoto is 5 cm hoog. Er komt een poster van.', {}],
  ['De poster is 20 cm hoog. Hoeveel keer zo groot is dat?', { q: ['persoon', 200, 184, { g: 2.4 }], b: ['blok', 200, 103, { b: 136, h: 168, k: 'none' }], tb: T(310, 106, '20 cm') }],
  ['Stapel de pasfoto op. Hij past er 4 keer op. Dus N = 20 : 5 = 4.', { q: ['persoon', 200, 184, { g: 2.4 }], b: ['blok', 200, 103, { b: 136, h: 168, k: 'none' }], tb: T(310, 106, '20 cm'), ...rij(4, i => ['c' + i, ['blok', 112, 166 - i * 42, { b: 30, h: 42, k: VAK, t: String(i + 1), m: 16 }]]) }]);
film('lz-boom', 'Een boom van 6 meter staat 3 centimeter hoog op een foto. Eerst reken je om naar centimeter.', 190, { boom: ['boom', 56, 172, { g: 2.3 }], tb: T(56, 188, '6 m'), foto: ['blok', 140, 142, { b: 44, h: 56, k: WIT }], mini: ['boom', 140, 164, { g: .7 }], tf: T(140, 188, '3 cm') },
  ['Een boom is in het echt 6 m hoog. Op de foto is hij 3 cm.', {}],
  ['Deel je zomaar 3 : 6 = 0,5, dan zou de foto half zo hoog zijn als de boom. Dat klopt niet.', { a: T(265, 70, '3 : 6 = 0,5', { m: 19 }), o: ['oordeel', 265, 100, { ja: 0 }] }],
  ['Maak de eenheden eerst gelijk: 6 m = 600 cm. Dan is N = 3 : 600 = 0,005.', { b: T(265, 50, '6 m = 600 cm', { m: 19 }), a: T(265, 84, '3 : 600 = 0,005', { m: 19 }), o: ['oordeel', 265, 114, { ja: 1 }] }]);
const stuk = (id, n, x, y, k) => rij(n, i => [id + i, ['blok', x + i * 56, y, { b: 54, h: 30, t: '1/12', k }]]);
film('lz-stukjes', 'De breuken van de lenzenformule als stukjes van een twaalfde. Aan het eind draai je de breuk om.', 200, {},
  ['Neem f = 4 cm en v = 12 cm. Dan is 1/f = 1/4. Dat zijn 3 stukjes van 1/12.', { t1: T(20, 44, '1/f', { a: 'start', m: 18 }), ...stuk('a', 3, 100, 38, GEEL) }],
  ['Voor 1/v heb je 1 stukje van 1/12 nodig.', { t1: T(20, 44, '1/f', { a: 'start', m: 18 }), ...stuk('a', 3, 100, 38, GEEL), t2: T(20, 94, '1/v', { a: 'start', m: 18 }), ...stuk('b', 1, 100, 88, VAK) }],
  ['Er blijven 2 stukjes over voor 1/b. Dus 1/b = 2/12.', { t1: T(20, 44, '1/f', { a: 'start', m: 18 }), ...stuk('a', 3, 100, 38, GEEL), t2: T(20, 94, '1/v', { a: 'start', m: 18 }), ...stuk('b', 1, 100, 88, VAK), t3: T(20, 144, '1/b', { a: 'start', m: 18 }), ...stuk('c', 2, 156, 138, BLAUW) }],
  ['Nu nog omdraaien: b = 12 : 2 = 6 cm. Die laatste stap vergeet bijna iedereen wel eens.', { t3: T(180, 70, '1/b = 2/12', { m: 24 }), p: ['pijl', 180, 84, { dx: 0, dy: 30 }], t4: T(180, 146, 'b = 12 : 2 = 6 cm', { m: 24 }) }]);
film('lz-sterk', 'Twee bolle lenzen. De sterke buigt het licht dichter bij de lens samen dan de zwakke.', 170, {},
  ['Deze lens buigt het licht maar een beetje. Het komt pas na 50 cm samen: S = 1 : 0,50 = 2 dpt.', { b: ['bundel', 90, 76, { brand: 200, l: 80, pap: 200 }], t: T(230, 158, 'f = 50 cm') }],
  ['Deze lens is boller en buigt het licht veel meer. Het komt na 20 cm al samen: S = 1 : 0,20 = 5 dpt.', { b: ['bundel', 90, 76, { brand: 80, l: 80, pap: 80 }], t: T(230, 158, 'f = 20 cm') }], E);
film('lz-oog', 'Een oog kijkt eerst ver weg en dan dichtbij. De ooglens wordt boller, zodat het beeld weer scherp is.', 170, {},
  ['Je kijkt naar iets ver weg. De ooglens is plat. Het licht komt precies op het netvlies samen.', { o: ['oogbol', 200, 84, { brand: 84, d: 5 }], t: T(50, 156, 'ver weg') }],
  ['Nu kijk je naar je telefoon. Blijft de lens plat, dan komt het licht pas achter het netvlies samen. Je ziet een vlek.', { o: ['oogbol', 200, 84, { brand: 150, d: 5, dicht: 130 }], t: T(70, 156, 'dichtbij') }],
  ['Een spiertje maakt de ooglens boller. Het licht buigt meer en het beeld is weer scherp.', { o: ['oogbol', 200, 84, { brand: 84, d: 10, dicht: 130 }], t: T(70, 156, 'dichtbij') }], E);
film('lz-bril', 'Een bijziend oog: het licht komt te vroeg samen. Een holle bril schuift het punt naar het netvlies.', 170, {},
  ['Een bijziend oog kijkt ver weg. Het licht komt vóór het netvlies samen. Daarna gaat het weer uit elkaar: een vlek.', { o: ['oogbol', 200, 84, { brand: 55, d: 8 }] }],
  ['Zet er een holle lens voor. Die laat het licht eerst een beetje uitwaaieren.', { o: ['oogbol', 200, 84, { brand: 70, d: 8, bril: -1 }] }],
  ['Daardoor komt het pas verderop samen, precies op het netvlies. Bij een verziend oog moet het andersom.', { o: ['oogbol', 200, 84, { brand: 84, d: 8, bril: -1 }] }], E);
/* Buis met twee lenzen: objectief in (0,0), oculair op 190. Een klein vlekje licht reist mee: het tussenbeeld verschijnt bij toon. */
const buis = r => `<rect x="-14" y="-50" width="222" height="100" rx="8" fill="#eef0f5" ${R}/>${r.toon > .5 ? pijltjeOp(150, -26, TERUG) : ''}${glas(38, 10)}<g transform="translate(190 0)">${glas(44, 11)}</g>`;
const pijltjeOp = (x, h, k) => `<g transform="translate(${x} 0)">${pijltje(0, h, k)}</g>`;
const E2 = { soorten: { buis, pijlding: r => pijltje(0, r.h, r.k) } };
film('lz-buis', 'Een klein pijltje wordt in twee stappen vergroot: eerst door het objectief, dan door het oculair.', 200, { b: ['buis', 90, 96, { toon: 0 }] },
  ['Links ligt iets heel kleins. Vlak ernaast zit de eerste lens: het objectief.', { p: ['pijlding', 50, 96, { h: 9, k: '#c2410c' }], t: T(90, 176, 'objectief') }],
  ['Het objectief maakt in de buis een groter beeld. Het staat ondersteboven. Dat is het tussenbeeld.', { p: ['pijlding', 50, 96, { h: 9, k: '#c2410c' }], b: ['buis', 90, 96, { toon: 1 }], t: T(240, 176, 'tussenbeeld') }],
  ['Je kijkt door de tweede lens: het oculair. Dat is een loep. Je ziet het tussenbeeld nog groter.', { p: ['pijlding', 50, 96, { h: 9, k: '#c2410c' }], b: ['buis', 90, 96, { toon: 1 }], o: ['oog', 334, 96, { g: 1.1 }], t: T(280, 176, 'oculair') }], E2);
film('lz-maan', 'De maan is ver weg en klein. Een beeldje dichtbij je oog lijkt groter.', 190, {},
  ['De maan is ver weg. Je ziet haar klein, al is ze heel groot.', { m: ['schijf', 280, 60, { r: 10 }], o: ['oog', 50, 96, { g: 1.2, spiegel: 1 }], t: T(280, 100, 'ver weg') }],
  ['Het objectief haalt een beeldje van de maan de buis in. Dat beeldje is klein, maar ligt vlak bij je.', { m: ['schijf', 280, 60, { r: 10 }], n: ['schijf', 130, 96, { r: 10 }], o: ['oog', 50, 96, { g: 1.2, spiegel: 1 }], t: T(140, 140, 'dichtbij') }],
  ['Door het oculair zie je dat beeldje groot. Daarom zie je kraters.', { n: ['schijf', 200, 90, { r: 62 }], o: ['oog', 50, 96, { g: 1.2, spiegel: 1 }] }],
  { soorten: { schijf: r => `<circle r="${f(r.r)}" fill="#e5e7eb" ${R}/>${[[-.4, -.3, .2], [.3, .1, .25], [-.1, .5, .15], [.35, -.5, .12]].map(([x, y, q]) => `<circle cx="${f(x * r.r)}" cy="${f(y * r.r)}" r="${f(q * r.r)}" fill="#c3c9d3" stroke="${INKT}" stroke-width=".8"/>`).join('')}` } });

const h = (tekst, naam, na = '') => `<p>${tekst}</p>${beeld(naam)}${na ? `<p>${na}</p>` : ''}`;
export const HULP = {
  'lz-breken': { voorkennis: [{ naar: '../breking/index.html', tekst: 'Breking', waarom: 'Daar zie je waarom licht van richting verandert als het glas in gaat.' }], snap: h('Waarom gaat licht niet gewoon rechtdoor? In glas gaat licht <b>langzamer</b> dan in lucht. Kijk wat er gebeurt met een karretje dat schuin het zand in rijdt.', 'lz-kar'),
    voorkennis: [{ naar: '../licht-en-schaduw/index.html', tekst: 'Licht en schaduw', waarom: 'Daar zie je dat licht rechtdoor gaat zolang er niets in de weg staat.' }] },
  'lz-bol': { snap: h('Je hebt vast weleens met een vergrootglas in de zon gespeeld. Het kleine, felle puntje op het papier is het <b>brandpunt</b>. Daar komt de naam vandaan: papier kan er gaan branden.', 'lz-zon') },
  'lz-hol': { snap: h('Hoe kan een brandpunt <b>vóór</b> de lens liggen? Er komt daar echt geen licht samen. Het lijkt alleen zo, als je de stralen terug volgt.', 'lz-spot') },
  'lz-scherm': { snap: h('Een beeld is scherp als het licht uit <b>één punt</b> van het voorwerp ook weer in <b>één punt</b> op het scherm komt. Anders zie je een vlek.', 'lz-scherm') },
  'lz-stralen': { snap: h('Er gaan heel veel stralen door de lens. Je tekent er maar drie, omdat je van die drie precies weet hoe ze lopen. Twee zijn al genoeg.', 'lz-drie') },
  'lz-ver': { snap: h('Hoe past een heel gebouw op een klein sensortje in je telefoon? Dat kan omdat het gebouw <b>ver weg</b> staat. Kijk wat er gebeurt als een voorwerp dichterbij komt.', 'lz-foto') },
  'lz-tussen': { snap: h('Je zou denken: voorwerp dichterbij, dus beeld ook dichterbij. Het is juist andersom. Hoe dichter bij F, hoe <b>verder weg</b> en hoe <b>groter</b> het beeld.', 'lz-beamer') },
  'lz-loep': { snap: h('Een virtueel beeld kun je wel <b>zien</b>, maar niet op een scherm opvangen. Net als je spiegelbeeld: achter de spiegel staat ook niemand. Je ogen denken alleen dat het licht daarvandaan komt.', 'lz-loep') },
  'lz-holbeeld': { snap: h('In veel voordeuren zit een klein gaatje met een holle lens: de deurspion. Je ziet dan een hele persoon, heel klein en rechtop. Hoe dichtbij iemand ook staat, het beeld past er altijd in.', 'lz-deurspion') },
  'lz-vergroting': { snap: h('N is alleen maar een vraag: <b>hoeveel keer past het kleine in het grote?</b> Er staat geen eenheid achter, want het is een aantal keer.', 'lz-passen') },
  'lz-gebouw': { snap: h('Hier gaat het vaak mis met de <b>eenheden</b>. Reken altijd eerst alles om naar centimeter. Kijk daarna of je antwoord kan kloppen. Een gebouw hoort groter te zijn dan zijn foto.', 'lz-boom') },
  'lz-formule': { snap: h('Met deze formule reken je met <b>breuken</b>. Je zoekt niet b, maar eerst 1/b. Pas helemaal aan het eind draai je de breuk om.', 'lz-stukjes', 'Op je rekenmachine kan het ook, met de knop <b>x⁻¹</b> of <b>1/x</b>.') },
  'lz-sterkte': { snap: h('Een sterke lens klinkt als een grote brandpuntsafstand, maar het is net andersom. Een sterke lens buigt het licht <b>snel</b> samen. Dus kleine f, grote S.', 'lz-sterk') },
  'lz-twee': { snap: h('Eén lens vergroot maar een beetje. Zet je er een tweede achter, dan vergroot die het <b>vergrote beeld</b> nog een keer. Vergroot de eerste lens drie keer en de tweede vier keer, dan zie je het voorwerp twaalf keer zo groot.', 'lz-buis') , meer: '<p>Zit er ergens een grens? Ja. Details die kleiner zijn dan ongeveer 200 nm, de helft van de golflengte van licht, kun je met een gewone lichtmicroscoop niet zien. Een elektronenmicroscoop kan wel verder.</p>' },
  'lz-telescoop': { snap: h('Een telescoop haalt de maan niet echt dichterbij. Hij maakt een klein beeld <b>vlak bij je oog</b>. Daar kijk je met een loep naar.', 'lz-maan'), meer: '<p>Een lens breekt blauw licht iets sterker dan rood. Daardoor krijgt een ster een gekleurd randje: <b>kleurschifting</b>. Grote telescopen gebruiken daarom een holle spiegel. Een spiegel kaatst elke kleur hetzelfde terug. Bij <a href="../breking/index.html?tab=uitleg">Breking</a> zie je waarom kleuren anders breken.</p>' },
  'lz-oog': { snap: h('Bij een camera schuift de lens naar voren of naar achteren. In je oog kan dat niet: het netvlies zit vast. Daarom verandert de ooglens zelf van <b>vorm</b>.', 'lz-oog') },
  'lz-bril': { snap: h('Welke bril hoort bij wie? Kijk alleen naar de plek waar het licht samenkomt. Ligt die te dichtbij, dan moet hij naar achteren. Een holle lens doet dat.', 'lz-bril') },
  vervolg: [
    { naar: '../kleur-en-spectrum/index.html', tekst: 'Kleur en spectrum', waarom: 'Daar ontdek je uit welke kleuren licht bestaat.' },
    { naar: '../../biologie/zintuigen/index.html', tekst: 'Zintuigen', waarom: 'Voor vwo: daar volg je het licht verder, tot in de zintuigcellen van je oog.' }
  ]
};
