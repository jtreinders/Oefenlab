/* Hulpteksten bij Uitleg van Reactiesnelheid, vmbo (gedeeld/uitleghulp.js, regels: LABSTIJL.md §7a). De stappen staan in WALK in index.html. */
import { T, rij, bol, blok, teken, hekAnimatie, WORPEN, HARDER, over, INKT, KLEUR } from '../hulpbouw.js';
import { blokjesAnimatie } from '../../biologie/vertering/meer-oppervlak.js';
blokjesAnimatie('rs-oppervlak', { stof: 'magnesium' });

/* Twee kranen: de emmers worden even vol, maar de ene is eerder klaar. */
const emmer = r => `<rect x="-42" y="${(-r.v).toFixed(1)}" width="84" height="${r.v.toFixed(1)}" fill="${KLEUR[4]}"/><path d="M-50 -92L-42 0H42L50 -92" fill="none" stroke="${INKT}" stroke-width="3"/>`;
const kraan = r => `<path d="M-34 -8H4V10H-8V4H-34Z" fill="${KLEUR.grijs}" stroke="${INKT}" stroke-width="2"/>${r.b > .3 ? `<rect x="${-2 - r.b / 2}" y="11" width="${r.b}" height="${r.l}" fill="${KLEUR[4]}"/>` : ''}`;
const kranen = (a, b, ka, kb, klok) => ({ ka: ['kraan', 92, 34, { b: ka, l: 124 }], kb: ['kraan', 272, 34, { b: kb, l: 124 }], a: ['emmer', 90, 170, { v: a }], b: ['emmer', 270, 170, { v: b }], u: T(180, 200, klok) });
teken('rs-kranen', 'Twee emmers onder twee kranen. De kraan die harder loopt, heeft de emmer eerder vol. Aan het eind zijn beide emmers even vol.', 210, [
  ['Twee kranen gaan tegelijk open. De linker kraan loopt hard, de rechter zacht.', kranen(4, 4, 12, 4, 'start')],
  ['Na 10 seconden is de linker emmer vol. Per seconde kwam er meer water uit: dat is een hogere snelheid.', kranen(84, 28, 0, 4, 'na 10 seconden')],
  ['Na 30 seconden is de rechter emmer ook vol. Er zit evenveel water in. Alleen het tempo was anders.', kranen(84, 84, 0, 0, 'na 30 seconden')]
], { emmer, kraan });

/* Schoolplein: 4 en daarna 12 kinderen op hetzelfde plein. */
const PLEIN = blok(180, 92, 320, 148, '#eef2e4', '', { rond: 6 }), K1 = [[70, 80], [290, 74], [120, 148], [250, 150]], K2 = [[230, 84], [150, 90], [60, 140], [312, 128], [190, 140], [106, 66], [178, 66], [332, 78]];
const kind = (id, [x, y], k) => [id, ['mens', x, y, { k }]], BOTS = [[100, 142, 'k2', 'n2'], [240, 82, 'n0', 'k1'], [168, 90, 'n1', 'n6'], [304, 134, 'n3', 'k3']];
const druk = { plein: PLEIN, ...rij(4, i => kind('k' + i, K1[i], 1)), ...rij(8, i => kind('n' + i, K2[i], 2)) };
const gebotst = { ...druk }; BOTS.forEach(([x, y, a, b], i) => { gebotst[a] = ['mens', x - 9, y, { k: a[0] === 'k' ? 1 : 2 }]; gebotst[b] = ['mens', x + 9, y, { k: b[0] === 'k' ? 1 : 2 }]; gebotst['s' + i] = T(x, y - 36, '✶', 24, { k: '#b3261e' }); });
teken('rs-plein', 'Een schoolplein met eerst vier en daarna twaalf rennende kinderen. Op het volle plein botsen ze vaker.', 200, [
  ['Vier kinderen rennen over een schoolplein. Er is veel ruimte. Ze botsen bijna nooit.', { plein: PLEIN, ...rij(4, i => kind('k' + i, K1[i], 1)), u: T(180, 190, '4 kinderen') }],
  ['Nu rennen er twaalf kinderen over hetzelfde plein. Ze rennen niet harder. Het is alleen voller.', { ...druk, u: T(180, 190, '12 kinderen, hetzelfde plein') }],
  ['Ze botsen veel vaker. Zo is het ook met zuurdeeltjes in water: meer deeltjes in dezelfde ruimte botsen vaker.', { ...gebotst, u: T(180, 190, 'vaker een botsing') }]
]);

hekAnimatie('rs-hek', 'Acht ballen worden over een hek gegooid. Bij harder gooien komen er meer over het hek.', [
  ['Je gooit acht ballen naar een hek. Niet elke bal krijgt evenveel energie mee.', 'top', 75, WORPEN, 'gewoon gooien'],
  [`Alleen ${over(75, WORPEN)} ballen komen eroverheen. De andere vallen terug: te weinig energie.`, 'neer', 75, WORPEN, `${over(75, WORPEN)} van de 8 eroverheen`],
  ['Nu gooi je alle ballen harder. Het hek is even hoog gebleven.', 'top', 75, HARDER, 'harder gooien'],
  [`Er komen er ${over(75, HARDER)} overheen. Zo is het ook bij een hogere temperatuur: meer botsingen hebben genoeg energie.`, 'neer', 75, HARDER, `${over(75, HARDER)} van de 8 eroverheen`]
]);

/* Breekstaafjes: warm fel en kort, koud zwak en lang. */
const staaf = r => `<circle r="${(20 + 34 * r.f).toFixed(1)}" fill="#a3e635" opacity="${(.45 * r.f).toFixed(2)}"/><rect x="-11" y="-42" width="22" height="84" rx="11" fill="${r.f > .05 ? '#d9f99d' : KLEUR.grijs}" stroke="${INKT}" stroke-width="2"/>`;
const staafjes = (a, b, t) => ({ a: ['staaf', 95, 84, { f: a }], b: ['staaf', 265, 84, { f: b }], la: T(95, 164, 'in warm water', 16), lb: T(265, 164, 'in de vriezer', 16), u: T(180, 194, t) });
teken('rs-licht', 'Twee breekstaafjes. In warm water geeft het staafje fel licht en is het snel op. In de vriezer geeft het zwak licht, maar veel langer.', 204, [
  ['Je knakt twee breekstaafjes. Binnenin begint een reactie die licht geeft.', staafjes(.6, .6, 'net geknakt')],
  ['Het ene gaat in warm water, het andere in de vriezer. In warm water gaat de reactie sneller: het licht wordt fel.', staafjes(1, .22, 'even later')],
  ['Het warme staafje is het eerst uit. Het koude geeft nog zwak licht: daar zijn de beginstoffen nog niet op.', staafjes(0, .2, 'veel later')]
], { staaf });

/* Drie stoffen in hetzelfde water: alleen de stof verschilt. De tijden zijn een orde van grootte. */
const NAT = [70, 180, 290], BELLEN = [[50, 94], [70, 100], [90, 94], [60, 56], [82, 52]];
const inWater = (na, roest, u) => ({ ...Object.fromEntries(NAT.map((x, i) => ['g' + i, ['bak', x, 142, {}]])), na: ['klont', 70, 74, { g: na }], fe: ['spijker', 180, 118, { r: roest }], au: ['ring', 290, 120, {}],
  l0: T(70, 166, 'natrium', 16), l1: T(180, 166, 'ijzer', 16), l2: T(290, 166, 'goud', 16), u: T(180, 194, u) });
teken('rs-stoffen', 'Drie bakjes water met natrium, ijzer en goud. Het natrium is na een paar seconden weg, het ijzer roest in weken en het goud blijft hetzelfde.', 204, [
  ['Drie bakjes met hetzelfde water, even warm. In elk bakje ligt een andere stof.', inWater(1, 0, 'start')],
  ['Natrium reageert meteen heftig met water. Er komt waterstofgas vrij. Aan ijzer en goud zie je nog niets.', { ...inWater(.6, 0, 'na een paar seconden'), ...rij(5, i => ['b' + i, bol(...BELLEN[i], 6, 'wit')]) }],
  ['Het natrium is al lang op. Nu zit er roest op de ijzeren spijker.', inWater(0, 1, 'na een paar weken')],
  ['Het goud glanst na jaren nog steeds. Alles was gelijk, behalve de stof. De soort stof bepaalt dus mee hoe snel het gaat.', inWater(0, 1.8, 'na jaren')]
], {
  bak: () => `<path d="M-44 -68H44V0H-44Z" fill="#dcecfb"/><path d="M-44 -92V0H44V-92" fill="none" stroke="${INKT}" stroke-width="3"/>`,
  klont: r => r.g > .02 ? `<rect x="${(-13 * r.g).toFixed(1)}" y="${(-11 * r.g).toFixed(1)}" width="${(26 * r.g).toFixed(1)}" height="${(20 * r.g).toFixed(1)}" rx="4" fill="#cbd0d6" stroke="${INKT}" stroke-width="2"/>` : '',
  spijker: r => `<path d="M-30 -7V7M-30 -4H20L32 0L20 4H-30" fill="#9aa1a8" stroke="${INKT}" stroke-width="2"/><path d="M-28 -2L-20 -3L-14 0L-18 3H-28ZM-8 -3H4L8 1L0 3L-6 1ZM12 -3H20L26 0L18 3Z" fill="#b4531a" stroke="#b4531a" stroke-width="${(3 * r.r).toFixed(1)}" stroke-linejoin="round" opacity="${Math.min(1, r.r).toFixed(2)}"/>`,
  ring: () => `<circle r="16" fill="none" stroke="${INKT}" stroke-width="10"/><circle r="16" fill="none" stroke="#f2c230" stroke-width="6"/>`
});

/* De pont: brengt steeds mensen over en blijft zelf over. */
const pont = () => `<path d="M-32 0H32L22 16H-22Z" fill="#8a5a00" stroke="${INKT}" stroke-width="2"/>`, OEVER = { l: blok(58, 150, 116, 50, '#d9e8c4', '', { rond: 0 }), r: blok(302, 150, 116, 50, '#d9e8c4', '', { rond: 0 }), w: blok(180, 158, 128, 34, '#cfe4f7', '', { rond: 0 }) };
const lnks = i => [18 + 18 * i, 125], rechts = i => [252 + 18 * i, 125], man = (i, [x, y]) => ['m' + i, ['mens', x, y, { k: 1 }]];
const reis = (klaar, boot, x) => rij(6, i => man(i, i < klaar ? rechts(i) : i < klaar + boot ? [x - 10 + 20 * (i - klaar), 140] : lnks(i)));
teken('rs-pont', 'Zes mensen moeten naar de overkant van een rivier. Een pont brengt ze twee aan twee over. Aan het eind is de pont er nog.', 208, [
  ['Zes mensen willen naar de overkant. Zonder pont moeten ze ver omlopen. Dat duurt lang.', { ...OEVER, pont: ['pont', 150, 140, {}], ...reis(0, 0, 0), u: T(180, 200, '1 pont, 6 mensen') }],
  ['Een pont brengt er steeds twee over. Dat gaat veel sneller.', { ...OEVER, pont: ['pont', 180, 140, {}], ...reis(0, 2, 180), u: T(180, 200, '1 pont, 6 mensen') }],
  ['De pont vaart terug en haalt de volgende twee op. Hij raakt niet op.', { ...OEVER, pont: ['pont', 180, 140, {}], ...reis(2, 2, 180), u: T(180, 200, '1 pont, 6 mensen') }],
  ['Iedereen is over en de pont ligt er nog. Een katalysator is net zo’n pont: je hebt er achteraf nog evenveel van.', { ...OEVER, pont: ['pont', 210, 140, {}], ...reis(6, 0, 0), u: T(180, 200, 'nog steeds 1 pont') }]
], { pont });

/* Bacteriën: bij kamertemperatuur verdubbelen ze steeds, in de koelkast veel trager. De tijden zijn een voorbeeld. */
const bakje = (x, n, id) => ({ ['s' + id]: blok(x, 88, 150, 128, '#fff7e0', '', { rond: 16 }), ...rij(n, i => [id + i, ['bacterie', x - 57 + 16.3 * (i % 8), 36 + 14.8 * Math.floor(i / 8), {}]]) });
const melk = (a, b, u) => ({ ...bakje(92, a, 'a'), ...bakje(268, b, 'b'), la: T(92, 172, 'op tafel', 16), lb: T(268, 172, 'in de koelkast', 16), u: T(180, 198, u) });
teken('rs-bacterien', 'Twee pakken melk. Op tafel verdubbelt het aantal bacteriën steeds, in de koelkast gaat dat veel langzamer.', 208, [
  ['Twee glazen melk met evenveel bacteriën. Eén staat op tafel, één in de koelkast.', melk(1, 1, 'start')],
  ['Bacteriën delen zich: uit één komen er twee. Op tafel is dat al drie keer gebeurd.', melk(8, 1, 'een paar uur later')],
  ['Op tafel verdubbelt het aantal steeds opnieuw. In de koelkast gaat het delen ook door, maar veel langzamer.', melk(64, 2, 'nog later')]
], { bacterie: () => `<rect x="-6" y="-4" width="12" height="8" rx="4" fill="#7fb069" stroke="${INKT}" stroke-width="1"/>` });

/* Waterstofperoxide op een schaafwond: het enzym blijft, de belletjes zijn zuurstof. */
const BEL = [[120, 92], [146, 80], [170, 94], [196, 78], [222, 92], [134, 60], [182, 54], [214, 62]], arm = { arm: blok(180, 134, 330, 62, '#e8b98f', '', { rond: 30 }), wond: blok(172, 112, 128, 14, '#c0392b', '', { rond: 7 }) }, enz = rij(3, i => ['z' + i, blok(130 + 42 * i, 112, 15, 10, 2, '', { rond: 5 })]);
teken('rs-wond', 'Een schaafwond met druppels waterstofperoxide erop. Er ontstaan belletjes zuurstof. De enzymen blijven over.', 206, [
  ['Een schaafwond. In het bloed zit een enzym (oranje).', { ...arm, ...enz, u: T(180, 194, 'enzym in het bloed', 16) }],
  ['Er vallen druppels waterstofperoxide op.', { ...arm, ...enz, ...rij(3, i => ['d' + i, bol(130 + 42 * i, 62, 10, 4)]), u: T(180, 194, 'waterstofperoxide erbij', 16) }],
  ['Het ontleedt meteen. De belletjes zuurstof vormen schuim. De drie enzymen zijn er nog.', { ...arm, ...enz, ...rij(8, i => ['b' + i, bol(...BEL[i], 9 + i % 3 * 2, 'wit')]), u: T(180, 194, 'schuim van zuurstof', 16) }]
]);

export const HULP = {
  'rs-wat': {
    snap: `<p>Een snelle reactie geeft niet méér gas dan een langzame. Het gas komt er alleen <b>eerder</b>. Snelheid gaat over: hoeveel per seconde? Kijk maar naar twee kranen.</p><div data-uh-anim="rs-kranen"></div>`
  },
  'rs-botsen': { geen: 'het vat toont de botsingen zelf; de volgende stappen gaan over vaker en harder botsen' },
  'rs-verdeling': {
    snap: `<p>Hoe krijg je meer oppervlak zonder dat er magnesium bij komt? Door te <b>snijden</b>. Elke snede maakt twee nieuwe buitenkanten. Die zaten eerst binnenin, waar het zuur niet bij kon.</p><div data-uh-anim="rs-oppervlak"></div>`
  },
  'rs-concentratie': {
    snap: `<p>Concentratie zegt hoe <b>vol</b> het is. Bij een hogere concentratie bewegen de deeltjes niet harder. Er zijn er alleen meer in dezelfde ruimte. Denk aan een schoolplein.</p><div data-uh-anim="rs-plein"></div>`
  },
  'rs-temperatuur': { voorkennis: [{ naar: '../../natuurkunde/warmtelab/index.html', tekst: 'Warmte', waarom: 'Daar zie je dat deeltjes sneller bewegen als het warmer wordt.' }],
    snap: `<p>Niet elke botsing geeft een reactie. De deeltjes moeten hard genoeg botsen. Vergelijk het met ballen die je over een hek gooit.</p><div data-uh-anim="rs-hek"></div><p>Zijn de deeltjes sneller, dan halen meer botsingen het hek.</p>`,
    meer: `<p>Ook licht kan van een reactie komen. Dat zie je bij een <b>breekstaafje</b>. Leg er een in warm water en een in de vriezer. Dan zie je de reactiesnelheid gewoon aan het licht.</p><div data-uh-anim="rs-licht"></div>`
  },
  'rs-stof': {
    snap: `<p>Soms is alles gelijk: even warm, even fijn, evenveel water. Toch reageert de ene stof snel en de andere bijna niet. Dat ligt aan de <b>stof zelf</b>. Vergelijk drie metalen in water.</p><div data-uh-anim="rs-stoffen"></div><p>Probeer dit niet zelf: natrium in water is gevaarlijk.</p>`
  },
  'rs-katalysator': {
    snap: `<p>Een katalysator doet wel mee, maar raakt niet op. Hoe kan dat? Vergelijk hem met een <b>pont</b> over een rivier.</p><div data-uh-anim="rs-pont"></div><p>Zo gebruikt een klein beetje katalysator steeds dezelfde route opnieuw.</p>`,
    meer: `<p>Ook in je lichaam zitten katalysatoren. Ze heten <b>enzymen</b>. In je bloed zit een enzym dat waterstofperoxide heel snel ontleedt. Komt er waterstofperoxide op een wondje, dan gaat het schuimen. De belletjes zijn zuurstof. Het enzym doet dus hetzelfde als bruinsteen.</p><div data-uh-anim="rs-wond"></div>`
  },
  'rs-voedsel': {
    snap: `<p>De koelkast maakt bacteriën <b>niet dood</b>. Ze delen zich er alleen langzamer. Daarom wordt melk in de koelkast ook een keer zuur.</p><div data-uh-anim="rs-bacterien"></div><p>In de diepvries staat het delen stil. Na het ontdooien gaat het weer verder.</p>`
  },
  vervolg: [
    { naar: '../verbranding/index.html', tekst: 'Verbranden en blussen', waarom: 'Daar zie je waarom fijn hout veel sneller brandt dan een blok.' },
    { naar: 'vwo.html?niveau=havo', tekst: 'Reactiesnelheid voor havo en vwo', waarom: 'Daar reken je de snelheid uit en zie je hoeveel energie een botsing nodig heeft.' },
    { naar: '../../koken/bruin-bakken/index.html', tekst: 'Bruin bakken', waarom: 'Daar zie je wat temperatuur doet met brood, vlees en suiker.' }
  ]
};
