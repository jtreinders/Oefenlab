/* Animaties onder de hulpknoppen van Luchtdruk (LABSTIJL.md §7a). De teksten staan in uitleghulp.js, de bouwstenen in ../hulpbouw.js. */
import { film, klok, T, P, RAND, INKT, VAK, BLAUW, GRIJS, GEEL, GROEN, HUID, f } from '../hulpbouw.js';
const mod = (x, m) => (x % m + m) % m, klem = x => Math.max(0, Math.min(1, x)), rij = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
/* Duwer: leunt tegen iets rechts van zich; s = -1 spiegelt. */
const duwer = r => { const w = 1.5 * Math.sin(klok.s * 9); return `<g transform="scale(${r.kant < 0 ? -1 : 1} 1)"><path d="M-34 0L-20 -34L-2 -62" fill="none" stroke="${INKT}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M-12 0L-18 -34" stroke="${INKT}" stroke-width="7" stroke-linecap="round"/><path d="M-22 -34L-4 -66" stroke="${r.kant < 0 ? BLAUW : VAK}" stroke-width="17" stroke-linecap="round"/><path d="M-6 -62L${f(22 + w)} -58" stroke="${INKT}" stroke-width="6" stroke-linecap="round"/><circle cx="4" cy="-82" r="11" fill="${HUID}" ${RAND}/></g>`; };
const deur = r => { const o = r.op ? klem((mod(klok.s, 3.4) - .5) / 1.4) : 0; return `<path d="M0 0V-108L${f(46 * o)} ${f(-108 + 10 * o)}V${f(-10 * o)}z" fill="${GROEN}" ${RAND}/><rect x="-5" y="-108" width="10" height="108" fill="${o > .05 ? '#fff' : GROEN}" fill-opacity="${o > .05 ? 0 : 1}" ${RAND}/>`; };
/* Stapel kussens: onderste het platst. wijs = welk kussen gekleurd is. */
const stapel = r => { let y = 0; return rij(7, i => { const h = 9 + 4.2 * i, y0 = y; y -= h; return `<rect x="${f(-58 - (6 - i) * 3)}" y="${f(y0 - h)}" width="${f(116 + (6 - i) * 6)}" height="${f(h)}" rx="${f(h / 2.2)}" fill="${Math.round(r.wijs) === 0 ? (i === 0 ? VAK : '#fff') : i === 6 ? BLAUW : '#fff'}" ${RAND}/>`; }); };
/* Wip met lucht (links) en kwik (rechts). kl = scheef in graden. */
const wip = r => `<path d="M0 0L-14 30H14z" fill="${GRIJS}" ${RAND}/><g transform="rotate(${f(r.kl + .8 * Math.sin(klok.s * 2))})"><rect x="-110" y="-7" width="220" height="8" fill="#d8b98a" ${RAND}/><path d="M-84 -58v44m-10 -10l10 12 10 -12" fill="none" stroke="${VAK}" stroke-width="${f(4 + 3 * r.p)}" stroke-linecap="round" stroke-linejoin="round"/><rect x="72" y="${f(-8 - r.h)}" width="26" height="${f(r.h)}" fill="#aeb6c2" ${RAND}/></g>`;
/* Doosje met hefboom; in = hoe ver ingedrukt. */
const hefboom = r => { const u = r.in * (.5 - .5 * Math.cos(klok.s * 1.8)), y = -40 + 9 * u, h = -14 * u; return `<path d="M-50 0V${f(y)}q12 -5 25 0t25 0t25 0t25 0V0z" fill="${GEEL}" ${RAND}/><path d="M0 ${f(y - 34)}v26m-7 -8l7 9 7 -9" fill="none" stroke="${VAK}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><g transform="translate(-34 -52) rotate(${f(-h)})"><path d="M0 0H190" stroke="${INKT}" stroke-width="5" stroke-linecap="round"/><circle r="5" fill="#fff" ${RAND}/><path d="M190 -9L204 0L190 9z" fill="${INKT}"/></g><path d="M176 -84V8" stroke="${INKT}" stroke-width="2"/>${rij(7, i => `<path d="M176 ${-78 + i * 14}h9" stroke="${INKT}" stroke-width="2"/>`)}`; };
/* Waterpeil met een berg of een kuil; h > 0 = berg. */
const peil = r => { const w = 1.5 * Math.sin(klok.s * 3); return `<path d="M-150 60V0H-60Q-40 0 -30 ${f(-r.h * .5)}T0 ${f(-r.h + w)}T30 ${f(-r.h * .5)}T60 0H150V60z" fill="${BLAUW}" ${RAND}/><path d="M-150 0H150" stroke="${INKT}" stroke-width="2" stroke-dasharray="6 6"/>`; };
/* Zuignap tegen een wand rechts, met deeltjes; leeg = 1: weinig deeltjes binnen. */
const nap = r => { const bol = r.leeg ? 12 : 34; return `<rect x="60" y="-66" width="16" height="132" fill="#dbe7fb" ${RAND}/><path d="M60 -52Q${60 - bol} -30 ${46 - bol} -8H${24 - bol}V8H${46 - bol}Q${60 - bol} 30 60 52" fill="#e58d7a" fill-opacity=".85" ${RAND}/>${rij(r.leeg ? 1 : 5, i => `<circle cx="${f(48 - (i % 2) * 7 + 2 * Math.sin(klok.s * 7 + i))}" cy="${f(-26 + i * 13 + 2 * Math.cos(klok.s * 6 + i))}" r="3.6" fill="${BLAUW}" ${RAND}/>`)}${rij(10, i => { const u = mod(klok.s * .9 + i * .37, 2), x = u < 1 ? -120 + 92 * u : -28 - 92 * (u - 1); return `<circle cx="${f(x)}" cy="${f(-56 + i * 12.4)}" r="3.6" fill="${BLAUW}" ${RAND}/>`; })}`; };
/* Glas met rietje; gat = 1: lucht komt binnen en het drinken blijft staan. */
const rietje = r => { const u = r.gat ? .04 : klem(mod(klok.s, 3) / 1.6), y = 10 - 88 * u; return `<path d="M-48 -26L-40 70H40L48 -26" fill="none" ${RAND} stroke-width="2.6"/><path d="M-45 10L-40 69H40L45 10z" fill="#f3b562"/><rect x="-6" y="-84" width="12" height="142" fill="#fff" ${RAND}/><rect x="-4" y="${f(y)}" width="8" height="${f(57 - y)}" fill="#f3b562"/>${r.gat ? `<circle cx="-6" cy="-52" r="4" fill="${INKT}"/>${rij(3, i => `<circle cx="${f(-60 + mod(klok.s * 40 + i * 18, 52))}" cy="-52" r="3.4" fill="${BLAUW}"/>`)}` : ''}<path d="M-22 -112Q-24 -88 0 -84Q24 -88 22 -112z" fill="${HUID}" ${RAND}/>`; };
const ballon = r => { const y = -34 * klem(mod(klok.s, 4) / 3); return `<g transform="translate(0 ${f(y)})"><path d="M-12 22Q-40 -8 -34 -34A34 34 0 0 1 34 -34Q40 -8 12 22z" fill="${VAK}" ${RAND}/><path d="M0 -67Q-14 -20 -4 22M0 -67Q14 -20 4 22" fill="none" stroke="#fff" stroke-width="3"/><path d="M-11 22L-9 36M11 22L9 36" ${RAND}/><rect x="-11" y="36" width="22" height="14" fill="#b98c58" ${RAND}/></g>`; };
/* Afkoelende lucht: stippen die boven druppels worden. */
const damp = () => rij(9, i => { const u = mod(klok.s * .22 + i / 9, 1), y = 130 * (1 - u), nat = u > .62; return `<circle cx="${f(18 + (i * 37) % 90)}" cy="${f(y)}" r="${nat ? 5.5 : 3}" fill="${nat ? BLAUW : '#fff'}" ${RAND}/>`; });
const helling = r => { const c = 260 / r.v, u = klem(mod(klok.s, c + .8) / c) ** 1.6; return `<path d="M0 0V${-r.h}L${r.b} 0z" fill="#d9e6cf" ${RAND}/><circle cx="${f(r.b * u + 5)}" cy="${f(-r.h * (1 - u) - 9)}" r="9" fill="${VAK}" ${RAND}/>`; };
const wijzer = r => { const u = klem(mod(klok.s, 4) / 2.6), h = -150 + (r.van + (r.naar - r.van) * u) * 120; return `<circle r="50" fill="#fff" ${RAND}/>${rij(7, i => `<path d="M40 0H47" transform="rotate(${-150 + i * 20})" stroke="${INKT}" stroke-width="2.4"/>`)}<path d="M-9 0H36" transform="rotate(${f(h)})" stroke="${VAK}" stroke-width="5" stroke-linecap="round"/><circle r="5" fill="${INKT}"/>`; };
const lucht = r => Math.round(r.w) ? `<path d="M-40 14h76a17 17 0 0 0 2 -34a23 23 0 0 0 -42 -10a21 21 0 0 0 -32 12a16 16 0 0 0 -4 32z" fill="${GRIJS}" ${RAND}/>${rij(4, i => `<path d="M${-26 + i * 18} ${f(22 + mod(klok.s * 40 + i * 13, 32))}l-3 9" stroke="${BLAUW}" stroke-width="3.5" stroke-linecap="round"/>`)}` : `<circle r="19" fill="#fcd34d" ${RAND}/>${rij(9, i => `<path d="M25 0H${f(34 + 2 * Math.sin(klok.s * 4))}" transform="rotate(${i * 40})" stroke="#c98500" stroke-width="3.4" stroke-linecap="round"/>`)}`;
const S = { soorten: { duwer, deur, stapel, wip, hefboom, peil, nap, rietje, ballon, damp, helling, wijzer, lucht } };
film('ld-deur', 'Twee mensen duwen aan twee kanten tegen een deur.', 170, { d: ['deur', 180, 156, {}] },
  ['Links duwt iemand hard. Dat is de lucht binnen.', { a: ['duwer', 146, 156, { kant: 1 }] }],
  ['Rechts duwt iemand even hard terug. Dat is de lucht buiten. De deur staat stil.', { a: ['duwer', 146, 156, { kant: 1 }], b: ['duwer', 214, 156, { kant: -1 }] }], S);
film('ld-weg', 'Een van de twee duwers loopt weg. De deur vliegt open.', 170, {},
  ['Ze duwen allebei. Je merkt niets van de kracht.', { d: ['deur', 180, 156, {}], a: ['duwer', 146, 156, { kant: 1 }], b: ['duwer', 214, 156, { kant: -1 }] }],
  ['De rechter is weg. Meteen duwt de linker de deur open.', { d: ['deur', 180, 156, { op: 1 }], a: ['duwer', 146, 156, { kant: 1 }], t: T(296, 90, 'leeg', { a: 'middle' }) }], S);
film('ld-kussens', 'Een stapel van zeven kussens. Onderaan zijn ze plat.', 180, {},
  ['Op het onderste kussen rust de hele stapel. Het is het platst. Zo is de lucht aan zee.', { s: ['stapel', 130, 170, { wijs: 0 }], t: T(256, 160, 'aan zee') }],
  ['Op het bovenste kussen rust niets. Het is dik en luchtig. Zo is de lucht op een berg.', { s: ['stapel', 130, 170, { wijs: 6 }], t: T(256, 40, 'op de berg') }], S);
film('ld-wip', 'Een wip met links de lucht en rechts een kolom kwik.', 160, { a: T(96, 26, 'lucht', { a: 'middle' }), b: T(266, 26, 'kwik', { a: 'middle' }) },
  ['De lucht duwt net zo hard als het kwik weegt. De wip staat recht.', { w: ['wip', 180, 122, { kl: 0, p: .4, h: 40 }] }],
  ['De luchtdruk stijgt. Er kan nu meer kwik bij: het kwik in de buis staat hoger.', { w: ['wip', 180, 122, { kl: 0, p: 1, h: 58 }] }], S);
film('ld-hefboom', 'De lucht drukt een doosje in. Een lange hefboom beweegt mee.', 150, {},
  ['Lage luchtdruk: het doosje beweegt bijna niet.', { h: ['hefboom', 96, 130, { in: .15 }] }],
  ['Hoge luchtdruk: het doosje gaat iets omlaag. De punt van de hefboom beweegt veel meer.', { h: ['hefboom', 96, 130, { in: 1 }] }], S);
film('ld-peil', 'Een waterpeil met een berg en daarna met een kuil.', 160, { n: T(20, 74, 'buiten', { a: 'start' }) },
  ['Boven het gewone peil: overdruk, zoals in een fietsband.', { p: ['peil', 180, 90, { h: 52 }], t: T(180, 26, 'overdruk', { a: 'middle' }) }],
  ['Onder het gewone peil: onderdruk, zoals in een stofzuiger.', { p: ['peil', 180, 90, { h: -40 }], t: T(180, 26, 'onderdruk', { a: 'middle' }) }], S);
film('ld-nap', 'Een zuignap tegen een ruit, eerst met lucht eronder en dan bijna zonder.', 160, { b: T(64, 154, 'buiten', { a: 'middle' }) },
  ['Onder het rubber zit nog lucht. Binnen en buiten botsen even veel deeltjes. De zuignap valt.', { z: ['nap', 180, 76, { leeg: 0 }] }],
  ['De lucht is eruit geduwd. Alleen buiten botsen nog veel deeltjes. De zuignap zit vast.', { z: ['nap', 180, 76, { leeg: 1 }] }], S);
film('ld-gaatje', 'Drinken met een heel rietje en met een rietje met een gaatje.', 200, {},
  ['Een heel rietje: de druk in je mond wordt lager. Het drinken komt omhoog.', { r: ['rietje', 150, 122, { gat: 0 }] }],
  ['Een gaatje: er stroomt lucht naar binnen. Er is bijna geen drukverschil. Het drinken blijft beneden.', { r: ['rietje', 150, 122, { gat: 1 }], t: T(212, 74, 'gaatje') }], S);
film('ld-ballon', 'Een luchtballon stijgt op. Daarna wordt waterdamp hoog in de lucht druppels.', 190, {},
  ['Warme lucht stijgt op. Bij de grond wordt de druk lager.', { b: ['ballon', 180, 126, {}], p: P(262, 156, 0, -80, { k: VAK }) }],
  ['Hoger wordt de lucht kouder. De waterdamp wordt druppels. Zo ontstaat een wolk.', { d: ['damp', 110, 34, {}], t: T(250, 44, 'koud'), u: T(250, 164, 'warm') }], S);
film('ld-helling', 'Een bal rolt van een flauwe en van een steile helling.', 150, {},
  ['Isobaren ver uit elkaar: een flauwe helling. De bal gaat langzaam. Weinig wind.', { h: ['helling', 40, 136, { h: 48, b: 280, v: 80 }] }],
  ['Isobaren dicht bij elkaar: een steile helling. De bal gaat snel. Veel wind.', { h: ['helling', 100, 136, { h: 108, b: 130, v: 260 }] }], S);
film('ld-wijzer', 'Een barometer daalt en stijgt.', 140, {},
  ['De wijzer daalt. Er komt lagere druk aan. Neem een jas mee.', { w: ['wijzer', 110, 72, { van: .85, naar: .2 }], l: ['lucht', 260, 60, { w: 1 }] }],
  ['De wijzer stijgt. Er komt hogere druk aan. Het wordt waarschijnlijk droger.', { w: ['wijzer', 110, 72, { van: .2, naar: .85 }], l: ['lucht', 260, 66, { w: 0 }] }], S);
