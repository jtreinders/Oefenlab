/* Hulpteksten bij Uitleg van Veren en krachtmeters (gedeeld/uitleghulp.js, regels: LABSTIJL.md §7a). De stappen staan in WALK (vmbo)
   en WALK_VWO in veren-krachtmeters.html. Spaarzaam: alleen bij een echt struikelpunt. De getallen komen niet in Oefenen voor. */
import './veren-hulpbeelden.js';
import { maak, zet, INKT, VAK, BLAUW, GRIJS, WIT, f, nl, rij } from '../hulpbeeld.js';
const ROOD = '#c2410c';
const veer = r => `<path d="M0 0${Array.from({ length: 9 }, (_, i) => `L${i % 2 ? -11 : 11} ${f(r.l * (i + .5) / 9)}`).join('')}L0 ${f(r.l)}" fill="none" stroke="${INKT}" stroke-width="2.5" stroke-linejoin="round"/>`;
const plafond = (x, b, y = 24) => ['lijn', x - b / 2, y, { dx: b, dy: 0, d: 5 }];

/* Groeien aan de deurpost, en dan een veer. Schaal: kind 1,3 px per cm, veer 11 px per cm. */
export const KIND = [100, 112], VEERTJE = [7, 10];
const KS = 1.3, VS = 11, GROND = 186;
const kind = r => `<circle cy="${f(-r.h + 13)}" r="13" fill="${BLAUW}" stroke="${INKT}" stroke-width="2"/><path d="M-13 ${f(-r.h + 60)}V${f(-r.h + 40)}q0 -12 13 -12t13 12V${f(-r.h + 60)}H8V0H-8V${f(-r.h + 60)}Z" fill="${BLAUW}" stroke="${INKT}" stroke-width="2" stroke-linejoin="round"/>`;
const post = n => ({ v: ['lijn', 20, GROND, { dx: 130, dy: 0, d: 3 }], p: ['lijn', 40, GROND, { dx: 0, dy: -166, d: 6 }], k: ['kind', 78, GROND, { h: KIND[n] * KS }], s0: ['lijn', 34, GROND - KIND[0] * KS, { dx: 24, dy: 0, d: 3 }], tk: ['tekst', 85, 208, { t: KIND[n] + ' cm lang', m: 16 }],
  ...(n ? { g: ['blok', 112, GROND - (KIND[0] + KIND[1]) / 2 * KS, { b: 12, h: (KIND[1] - KIND[0]) * KS, k: VAK }], tg: ['tekst', 122, GROND - (KIND[0] + KIND[1]) / 2 * KS + 5, { t: '12 cm erbij', a: 'start' }] } : {}) });
const hang = n => ({ pl: plafond(262, 90), ve: ['veer', 262, 24, { l: VEERTJE[n] * VS }], tv: ['tekst', 262, 208, { t: VEERTJE[n] + ' cm lang', m: 16 }],
  ...(n ? { w: ['blok', 262, 24 + VEERTJE[1] * VS + 15, { b: 40, h: 30, k: GRIJS }], u: ['blok', 292, 24 + (VEERTJE[0] + VEERTJE[1]) / 2 * VS, { b: 12, h: (VEERTJE[1] - VEERTJE[0]) * VS, k: VAK }], tu: ['tekst', 302, 24 + (VEERTJE[0] + VEERTJE[1]) / 2 * VS + 5, { t: '3 cm', a: 'start' }] } : {}) });
export const GROEI = zet('vk-groei', maak({ naam: 'Een kind groeit van 100 naar 112 centimeter: 12 centimeter erbij. Een veer wordt van 7 centimeter 10 centimeter lang: 3 centimeter erbij.', hoog: 216, soorten: { veer, kind }, scenes: [
  { tekst: 'Een kind staat tegen de deurpost. Het is 100 cm lang.', items: post(0) },
  { tekst: 'Later is het 112 cm lang. Het is dus 12 cm gegroeid.', items: post(1) },
  { tekst: 'Deze veer is zonder gewicht 7 cm lang.', items: { ...post(1), ...hang(0) } },
  { tekst: 'Met een gewicht is hij 10 cm lang. De uitrekking is wat erbij kwam: 3 cm.', items: { ...post(1), ...hang(1) } }
] }));

/* Twee keer zoveel kracht: de uitrekking verdubbelt, de lengte niet. Schaal 5 px per cm. */
export const DUB = { L0: 15, F: [0, 2, 4], u: F => F * 1.5 };
const rij3 = n => { const it = { pl: plafond(180, 300) }; DUB.F.slice(0, n + 1).forEach((F, i) => { const x = 58 + i * 108, y0 = 24 + DUB.L0 * 5, u = DUB.u(F) * 5;
  it['v' + i] = ['veer', x, 24, { l: DUB.L0 * 5 + u }]; if (i) { it['w' + i] = ['blok', x, y0 + u + 11 * i, { b: 34, h: 22 * i, k: GRIJS, t: F + ' N' }]; it['u' + i] = ['blok', x + 26, y0 + u / 2, { b: 12, h: u, k: VAK }]; it['t' + i] = ['tekst', x + 36, y0 + u / 2 + 5, { t: nl(DUB.u(F)) + ' cm', a: 'start' }]; }
  it['l' + i] = ['tekst', x, 206, { t: `${DUB.L0 + DUB.u(F)} cm lang` }]; }); return it; };
export const DUBBEL = zet('vk-dubbel', maak({ naam: 'Een veer van 15 centimeter. Bij 2 newton komt er 3 centimeter bij, bij 4 newton 6 centimeter.', hoog: 216, soorten: { veer }, scenes: [
  { tekst: 'Zonder gewicht is de veer 15 cm lang.', items: rij3(0) },
  { tekst: 'Bij 2 N komt er 3 cm bij. Hij is nu 18 cm lang.', items: rij3(1) },
  { tekst: 'Bij 4 N komt er 6 cm bij: twee keer zoveel. De hele veer is 21 cm lang, niet 36 cm.', items: rij3(2) }
] }));

/* Een brief op een personenweegschaal en op een keukenweegschaal. */
const schaal = r => `<rect x="${f(-r.b / 2)}" width="${f(r.b)}" height="34" rx="6" fill="${GRIJS}" stroke="${INKT}" stroke-width="2"/><rect x="-46" y="6" width="92" height="22" rx="4" fill="${WIT}" stroke="${INKT}" stroke-width="1.5"/><text y="23" font-size="16" font-weight="700" text-anchor="middle" fill="${INKT}">${r.t}</text>`;
const brief = () => `<rect x="-26" y="-20" width="52" height="20" fill="${WIT}" stroke="${INKT}" stroke-width="2"/><path d="M-26 -20L0 -7L26 -20" fill="none" stroke="${INKT}" stroke-width="2"/>`;
const koffer = () => `<path d="M-12 -62v-10h24v10" fill="none" stroke="${INKT}" stroke-width="4"/><rect x="-42" y="-62" width="84" height="62" rx="8" fill="${VAK}" stroke="${INKT}" stroke-width="2"/>`;
const wegen = (soort, y, t) => ({ gr: ['lijn', 60, 170, { dx: 240, dy: 0, d: 3 }], ['s' + soort]: ['schaal', 180, 136, { b: soort === 'p' ? 170 : 112, t }], n: ['tekst', 180, 196, { t: soort === 'p' ? 'personenweegschaal, tot 150 kg' : 'keukenweegschaal, tot 5 kg' }], ...y });
export const WEGEN = zet('vk-wegen', maak({ naam: 'Een brief op een personenweegschaal geeft 0 kilogram. Op een keukenweegschaal geeft hij 20 gram. Een koffer is te zwaar voor de keukenweegschaal.', hoog: 206, soorten: { schaal, brief, koffer }, scenes: [
  { tekst: 'Je legt een brief op een personenweegschaal. Die wijst 0,0 kg aan. Je weet dus nog niets.', items: wegen('p', { br: ['brief', 180, 136, {}] }, '0,0 kg') },
  { tekst: 'Op een keukenweegschaal zie je het wel: 20 g.', items: wegen('k', { br: ['brief', 180, 136, {}] }, '20 g') },
  { tekst: 'Zet je er een koffer van 20 kg op, dan is hij te klein. Hij kan stukgaan.', items: wegen('k', { ko: ['koffer', 180, 136, {}] }, 'fout') }
] }));

/* Dezelfde zak knikkers op aarde en op de maan. 3 px per newton. */
export const ZAK = { m: 3, g: { aarde: 10, maan: 1.6 }, Fz: p => ZAK.m * ZAK.g[p] };
const zak = () => `<path d="M-14 -72Q-20 -60 -36 -44Q-52 -4 -26 0H26Q52 -4 36 -44Q20 -60 14 -72Z" fill="${WIT}" stroke="${INKT}" stroke-width="2.5"/><path d="M-16 -64H16" stroke="${INKT}" stroke-width="3"/>${[[-22, -10], [-7, -10], [8, -10], [23, -10], [-15, -24], [0, -24], [15, -24], [-8, -38], [7, -38], [-26, -25], [27, -25], [0, -51]].map(([x, y]) => `<circle data-knikker="1" cx="${x}" cy="${y}" r="7" fill="${BLAUW}" stroke="${INKT}" stroke-width="1.3"/>`).join('')}`;
const plek = (x, p, k) => ({ ['g' + p]: ['blok', x, 118, { b: 150, h: 12, k }], ['z' + p]: ['zak', x, 112, {}], ['f' + p]: ['pijl', x, 88, { dx: 0, dy: ZAK.Fz(p) * 3, k: ROOD }], ['m' + p]: ['tekst', x, 26, { t: (p === 'aarde' ? 'aarde' : 'maan') + ': 3 kg', m: 17 }], ['n' + p]: ['tekst', x + 14, 148, { t: nl(ZAK.Fz(p), p === 'maan' ? 1 : 0) + ' N', m: 17, a: 'start' }] });
export const KNIKKERS = zet('vk-knikkers', maak({ naam: 'Een zak met twaalf knikkers op aarde en op de maan. Het blijven twaalf knikkers, maar de pijl van de zwaartekracht is op de maan veel korter.', hoog: 226, soorten: { zak }, scenes: [
  { tekst: 'Een zak knikkers heeft een massa van 3 kg. De aarde trekt eraan met 30 N.', items: plek(95, 'aarde', '#b9d8a8') },
  { tekst: 'Neem dezelfde zak mee naar de maan. Er zitten nog net zoveel knikkers in. De massa is nog steeds 3 kg.', items: { ...plek(95, 'aarde', '#b9d8a8'), gmaan: plek(265, 'maan', GRIJS).gmaan, zmaan: plek(265, 'maan', GRIJS).zmaan, mmaan: plek(265, 'maan', GRIJS).mmaan } },
  { tekst: 'De maan trekt veel minder hard aan de zak: maar 4,8 N.', items: { ...plek(95, 'aarde', '#b9d8a8'), ...plek(265, 'maan', GRIJS) } }
] }));

/* IJzerdraad buigen: een klein beetje en te ver. */
const draad = r => { const a = r.hoek * Math.PI / 180; return `<path d="M0 0Q70 0 ${f(70 + 90 * Math.cos(a))} ${f(-90 * Math.sin(a))}" fill="none" stroke="${INKT}" stroke-width="6" stroke-linecap="round"/>`; };
const buig = (hoek, t) => ({ kl: ['blok', 72, 130, { b: 44, h: 54, k: GRIJS }], st: ['lijn', 94, 130, { dx: 160, dy: 0, d: 2, streep: 1, k: '#8a93a6' }], d: ['draad', 94, 130, { hoek }], ['t' + t]: ['tekst', 180, 190, { t, m: 17 }] });
export const BUIGEN = zet('vk-buigen', maak({ naam: 'Een ijzerdraad in een klem. Na een klein beetje buigen springt hij terug. Na ver buigen blijft hij krom.', hoog: 206, soorten: { draad }, scenes: [
  { tekst: 'Buig een ijzerdraad een heel klein beetje.', items: buig(14, 'klein beetje') },
  { tekst: 'Laat los. Hij springt helemaal terug: elastisch.', items: buig(0, 'elastisch') },
  { tekst: 'Buig hem nu veel verder.', items: buig(62, 'te ver') },
  { tekst: 'Laat los. Hij veert een stukje terug, maar blijft krom: plastisch.', items: buig(44, 'plastisch') }
] }));

/* Bungeesprong. Het koord is slap 60 px lang; veerkracht (px) = uitrekking (px); zwaartekracht = 40 px = 600 N (60 kg). Beide pijlen beginnen op de springer. Laagste punt uit de energie: Fz(L + u) = ½u². */
export const SPRONG = { L: 60, Fz: 40, Fv: u => Math.max(0, u), laagst: 40 + Math.sqrt(40 * 40 + 2 * 40 * 60) };
const TOP = 14, spring = u => { const y = TOP + SPRONG.L + u; return { pl: plafond(180, 120, TOP), ko: ['lijn', 180, TOP, { dx: 0, dy: SPRONG.L + u - 30, d: 3, k: '#8a93a6' }], m: ['mens', 180, y, { k: BLAUW }], fz: ['pijl', 180, y - 10, { dx: 0, dy: SPRONG.Fz, k: ROOD }], tz: ['tekst', 194, y + 16, { t: 'zwaartekracht', a: 'start' }], sl: ['lijn', 14, 232, { dx: 20, dy: 0, d: 3 }], st: ['tekst', 42, 237, { t: '= 300 N', a: 'start', m: 14 }],
  ...(u ? { fv: ['pijl', 188, y - 10, { dx: 0, dy: -SPRONG.Fv(u), k: '#7a3fc0' }], tv: ['tekst', 202, y - 10 - SPRONG.Fv(u) / 2, { t: 'veerkracht', a: 'start' }] } : {}) }; };
export const BUNGEE = zet('vk-bungee', maak({ naam: 'Een springer aan een bungeekoord. De veerkracht groeit van nul, via even groot als de zwaartekracht, tot veel groter in het laagste punt.', hoog: 246, scenes: [
  { tekst: 'Het koord is nog niet uitgerekt. Alleen de zwaartekracht werkt: de springer gaat steeds sneller.', items: spring(0) },
  { tekst: 'Hier zijn de krachten even groot. Toch stopt hij niet. Hij heeft nog veel vaart.', items: spring(40) },
  { tekst: 'Het laagste punt: hij staat heel even stil. Het koord is ver uitgerekt en trekt veel harder dan de zwaartekracht.', items: spring(SPRONG.laagst) },
  { tekst: 'Daarom schiet hij meteen weer omhoog.', items: spring(60) }
] }));

const KIES = { snap: `<p>Waarom niet gewoon de grootste krachtmeter? Leg eens een brief op een personenweegschaal. Bij een krachtmeter gaat het net zo.</p><div data-uh-anim="vk-wegen"></div><p>Kies dus een meter die groot genoeg is, maar niet groter dan nodig.</p>` };
export const HULP = {
  uitrekking: {
    snap: `<p>Haal <b>lengte</b> en <b>uitrekking</b> niet door elkaar. De lengte is de hele veer. De uitrekking is alleen het stuk dat <b>erbij</b> kwam. Vergelijk het met groeien.</p><div data-uh-anim="vk-groei"></div>`
  },
  evenredig: {
    snap: `<p>Wat wordt er twee keer zo groot? Niet de <b>hele veer</b>, maar alleen het stuk dat erbij komt.</p><div data-uh-anim="vk-dubbel"></div><p>Reken dus altijd met de uitrekking en niet met de lengte.</p>`,
    voorkennis: [{ stap: 'uitrekking', tekst: '1. Een veer rekt uit', waarom: 'Daar zie je het verschil tussen lengte en uitrekking.' }]
  },
  grafiek: { geen: 'het beeld laat de rechte lijn en de meetpunten zien' },
  'slap-stug': { geen: 'één duidelijke regel, met beide veren in één beeld' },
  krachtmeter: {
    snap: `<p>Hoeveel newton is één streepje? Doe het in drie stappen. Stel: er staat 20 en 40 op de schaal.</p><ol><li>Verschil tussen die getallen: 40 − 20 = 20 N.</li><li>Tel de vakjes ertussen. Bijvoorbeeld 4.</li><li>Eén vakje is 20 : 4 = 5 N.</li></ol><p>Tel de <b>vakjes</b>, niet de streepjes. Dan zit je er nooit één naast.</p>
<div data-uh-anim="vk-vakjes"></div>`,
    voorkennis: [{ naar: '../meetinstrumenten/index.html', tekst: 'Meetinstrumenten aflezen', waarom: 'Daar oefen je het aflezen van een schaal.' }]
  },
  'kies-meter': KIES,
  zwaartekracht: { geen: 'twee korte rekenstappen, voorgerekend in de stap' },
  elastisch: {
    meer: `<p>Is ijzerdraad elastisch of plastisch? <b>Allebei!</b> Het hangt ervan af hoe ver je buigt.</p><div data-uh-anim="vk-buigen"></div><p>Bijna elk materiaal heeft zo'n grens. Daarom staat op een krachtmeter een maximum.</p>`
  },
  elders: {
    snap: `<p>Hoe kan je massa gelijk blijven als de zwaartekracht verandert? <b>Massa</b> is hoeveel stof er is. <b>Zwaartekracht</b> is hoe hard er aan die stof getrokken wordt.</p><div data-uh-anim="vk-knikkers"></div>`
  },
  'fu-diagram': { geen: 'benoemt de assen; het beeld laat de lijn zien' },
  veerconstante: {
    snap: `<p>C = 80 N/m betekent: 80 newton <b>per meter</b>. Niemand rekt een veertje een hele meter uit. Je neemt dus een deel, net als bij een prijs per kilo.</p><div class="tabelvak"><table><thead><tr><th>uitrekking</th><th>kracht</th></tr></thead><tbody><tr><td>1 m</td><td>80 N</td></tr><tr><td>0,1 m</td><td>8 N</td></tr><tr><td>0,05 m</td><td>4 N</td></tr></tbody></table></div><p>5 cm is dus 0,05 m. Vul je 5 in, dan vind je 400 N: honderd keer te veel.</p>
<div data-uh-anim="vk-deel"></div>`
  },
  'c-aflezen': {
    snap: `<p>Waarom een punt <b>ver</b> van de oorsprong? Je leest nooit precies af. Stel: je zit er steeds 1 N naast.</p><ul><li>Bij 5 N is dat een vijfde deel: 20%.</li><li>Bij 50 N is dat maar 2%.</li></ul><p>Dezelfde afleesfout telt bij een groot getal dus veel minder mee.</p>
<div data-uh-anim="vk-fout"></div>`
  },
  'stug-slap': {
    snap: `<p>Was een stugge veer niet juist <b>minder</b> steil? Dat hangt af van wat er op de assen staat.</p><ul><li>Uitrekking verticaal: de slappe veer is steil, want er komt veel uitrekking bij.</li><li>Kracht verticaal: de stugge veer is steil, want er is veel kracht nodig.</li></ul><p>Kijk dus altijd eerst naar de <b>assen</b>. In een (F,u)-diagram staat F verticaal.</p>
<div data-uh-anim="vk-assen"></div>`
  },
  'n-per-cm': { geen: 'één omrekenregel, met een controle erbij' },
  'stil-hangen': {
    snap: `<p>In het laagste punt sta je even stil. Zijn de krachten dan gelijk? Nee. Stilstaan is iets anders dan <b>stil blijven</b> hangen. Volg de twee pijlen.</p><div data-uh-anim="vk-bungee"></div>`
  },
  'kies-meter-vwo': KIES,
  'zwaartekracht-vwo': { geen: 'twee korte rekenstappen, voorgerekend in de stap' },
  vervolg: [
    { naar: 'krachten-tekenen.html', tekst: 'Krachten tekenen', waarom: 'Teken een kracht als pijl op schaal.' },
    { naar: 'krachten-samenstellen.html', tekst: 'Krachten samenstellen', waarom: 'Wat gebeurt er als er meer krachten tegelijk werken?' }
  ]
};
