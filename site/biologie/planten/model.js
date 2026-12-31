/* Planten – gegevens en rekenregels (geen DOM). Getest met: node --test bronnen/tests/planten.test.mjs */
const klem = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));

/** Delen van de bloem, met de plek in de tekening (460 × 330). */
export const BLOEM = {
  kroon: { n: 'kroonblad', p: [92, 112], doet: 'Vaak groot en gekleurd. Lokt insecten.' },
  kelk: { n: 'kelkblad', p: [134, 268], doet: 'Beschermt de bloem als die nog in de knop zit.' },
  knop: { n: 'helmknop', p: [165, 112], doet: 'Hier wordt stuifmeel gemaakt.' },
  draad: { n: 'helmdraad', p: [177, 178], doet: 'Steeltje dat de helmknop omhoog houdt.' },
  stempel: { n: 'stempel', p: [230, 84], doet: 'Vangt stuifmeel op. Is vaak plakkerig.' },
  stijl: { n: 'stijl', p: [230, 138], doet: 'Steeltje tussen de stempel en het vruchtbeginsel.' },
  vrucht: { n: 'vruchtbeginsel', p: [262, 214], doet: 'Hierin liggen de zaadbeginsels. Het groeit uit tot vrucht.' },
  zaad: { n: 'zaadbeginsel', p: [230, 236], doet: 'Hierin ligt de eicel. Het groeit uit tot zaad.' }
};
/** Delen van een zaadplant. */
export const PLANT = {
  bloem: { n: 'bloem', p: [226, 62], doet: 'Zorgt voor de voortplanting.' },
  vrucht: { n: 'vrucht', p: [300, 146], doet: 'Beschermt de zaden en helpt ze verspreiden.' },
  blad: { n: 'blad', p: [168, 104], doet: 'Vangt licht en maakt suiker (fotosynthese). Door huidmondjes gaan gassen in en uit.' },
  stengel: { n: 'stengel', p: [226, 188], doet: 'Geeft stevigheid. Vaten vervoeren water, mineralen en suiker.' },
  wortel: { n: 'wortel', p: [214, 284], doet: 'Houdt de plant vast. Neemt met wortelharen water en mineralen op.' }
};
/** Wat eet je? w = het deel van de plant. */
export const ETEN = {
  peen: { n: 'worteltje', w: 'wortel', zin: 'De plant bewaart hier reservestoffen in de wortel.' },
  asperge: { n: 'asperge', w: 'stengel', zin: 'Je eet een jonge stengel.' },
  sla: { n: 'sla', w: 'blad', zin: 'Je eet de bladeren.' },
  broccoli: { n: 'broccoli', w: 'bloem', zin: 'Je eet bloemknoppen die nog dicht zijn.' },
  tomaat: { n: 'tomaat', w: 'vrucht', zin: 'Er zitten zaden in. Een tomaat is dus een vrucht.' },
  erwt: { n: 'erwt', w: 'zaad', zin: 'Een erwt is een zaad. De peul is de vrucht.' },
  aardappel: { n: 'aardappel', w: 'knol', zin: 'Een knol is een dik stuk stengel onder de grond, vol zetmeel.' },
  ui: { n: 'ui', w: 'bol', zin: 'Een bol bestaat uit dikke bladeren onder de grond: de rokken.' }
};

/** Kenmerken van een bloem en bij welke bestuiving ze passen. */
export const KENMERK = {
  kroon: { insect: 'groot', wind: 'klein' }, lok: { insect: 'ja', wind: 'nee' }, stuif: { insect: 'plak', wind: 'licht' }, meel: { insect: 'binnen', wind: 'buiten' }
};
export const INSECTBLOEM = { kroon: 'groot', lok: 'ja', stuif: 'plak', meel: 'binnen' }, WINDBLOEM = { kroon: 'klein', lok: 'nee', stuif: 'licht', meel: 'buiten' };
/** Hoeveel van de vier kenmerken passen bij deze bestuiving? */
export const past = (bloem, via) => Object.entries(KENMERK).filter(([k, v]) => bloem[k] === v[via]).length;
/** Landt een insect op deze bloem? Kleur of nectar en geur is genoeg. */
export const komtInsect = b => b.kroon === 'groot' || b.lok === 'ja';

/** Verspreiding van zaden. wijze: wind, dieren, zelf of water. */
export const REIS = {
  paardenbloem: { n: 'paardenbloem', wijze: 'wind', zin: 'Pluisjes werken als een parachute. De wind neemt ze mee.' },
  esdoorn: { n: 'esdoorn', wijze: 'wind', zin: 'Vleugels laten de vrucht draaien. Hij valt langzaam en waait opzij.' },
  klit: { n: 'klit', wijze: 'dieren', zin: 'Haakjes blijven aan een vacht hangen. Verderop vallen de zaden eraf.' },
  bes: { n: 'lijsterbes', wijze: 'dieren', zin: 'Een vogel eet de bes. De zaden komen er verderop met de poep weer uit.' },
  spring: { n: 'springzaad', wijze: 'zelf', zin: 'De rijpe vrucht springt open en schiet de zaden weg.' },
  kokos: { n: 'kokospalm', wijze: 'water', zin: 'De vrucht drijft. Het zeewater neemt hem mee.' }
};
export const WIJZE = { wind: 'door de wind', dieren: 'door dieren', zelf: 'de plant schiet ze weg', water: 'door het water' };
/** Hoe ver (0–1 van het beeld) een zaad komt bij windkracht w (0–10). Alleen wind maakt verschil bij windverspreiders. */
export const reikwijdte = (soort, w) => ({ paardenbloem: .03 + .097 * w, esdoorn: .04 + .055 * w, klit: .86, bes: .84, spring: .4, kokos: .9 })[soort];

/* ---------- kiemen (bruine boon) ---------- */
/** Wat houdt het kiemen tegen? null = het zaad kan kiemen. */
export const kiemStop = ({ water = 'goed', T = 20 }) => water === 'droog' ? 'geen water' : water === 'nat' ? 'geen zuurstof' : T < 10 ? 'te koud' : T > 38 ? 'te warm' : null;
/** Snelheid van kiemen: 1 bij 25 °C. */
export const kiemSnelheid = T => T < 10 || T > 38 ? 0 : T <= 25 ? .3 + .7 * (T - 10) / 15 : 1 - .7 * (T - 25) / 13;
/** Groei 0 (zaad) tot 1 (plantje met bladeren) na een aantal dagen. */
export const groei = (o, dag) => kiemStop(o) ? 0 : klem((dag * kiemSnelheid(o.T ?? 20) - .5) / 9.5);
/** Een zaad dat wel water krijgt, zwelt op. */
export const zwel = (o, dag) => o.water === 'droog' ? 0 : klem(dag / 1.5);

/* ---------- groeien naar het licht (kiemplant van haver) ---------- */
/** Buiging in graden na een aantal uren. Plus = naar rechts. Alleen de top merkt van welke kant het licht komt. */
export const buiging = ({ van = 'rechts', kap = 'geen' }, uur) => { const k = { links: -1, rechts: 1 }[van] || 0; if (!k || kap === 'top') return 0; return k * 62 * (1 - Math.exp(-uur / 7)); };
/** Lengte van een cel aan de linker- en de rechterkant (1 = begin). De schaduwkant strekt meer. */
export const celLengte = (o, uur) => { const b = buiging(o, uur) / 62, basis = 1 + .035 * uur; return [basis + Math.max(0, b) * .75, basis + Math.max(0, -b) * .75]; };
/** Hoek van een wortel- of stengeltop (graden) die van `start` naar `doel` buigt door de zwaartekracht. */
export const zwaarte = (start, doel, uur) => { let d = ((doel - start + 540) % 360) - 180; if (d === -180) d = 180; return start + d * (1 - Math.exp(-uur / 10)); };

/* ---------- groeien uit een stek: zelfde aanleg, ander milieu ---------- */
/** Lengte (cm) van een stek na 8 weken bij licht en water van 0 tot 10. Verzonnen voorbeeld. */
export const stekLengte = (licht, water) => Math.round(8 + 42 * Math.min(1, licht / 7) * Math.min(1, water / 6));

/* ---------- overwinteren ---------- */
export const WINTER = {
  klaproos: { n: 'klaproos', hoe: 'als zaad', zin: 'De plant gaat dood. Alleen de zaden overleven de winter.' },
  tulp: { n: 'tulp', hoe: 'als bol onder de grond', zin: 'Bloem en blad sterven af. De bol met reservestoffen blijft over.' },
  rabarber: { n: 'rabarber', hoe: 'met dikke wortels onder de grond', zin: 'De bladeren sterven af. In de wortels zitten reservestoffen.' },
  beuk: { n: 'beuk', hoe: 'als boom zonder bladeren', zin: 'De boom verliest zijn bladeren. Zo verliest hij weinig water.' },
  den: { n: 'den', hoe: 'als boom met naalden', zin: 'Naalden verliezen weinig water. Ze kunnen blijven zitten.' }
};
export const SEIZOEN = ['lente', 'zomer', 'herfst', 'winter'];

/* ---------- nakomelingen ---------- */
const toeval = s => () => { s = (Math.imul(s, 48271) >>> 0) % 2147483647 || 1; return s / 2147483647; };
/** Acht nakomelingen: kleur 0–4 (0 en 4 zijn de ouders), hoogte en aantal bloemen. Een knol of stek is gelijk aan de ouder. */
export const nakomelingen = (hoe, r = 1) => { const t = toeval(r * 7919 + 17); for (let i = 0; i < 5; i++) t(); return Array.from({ length: 8 }, () => hoe === 'stek' ? { kleur: 0, h: 1 } : { kleur: Math.floor(t() * 5), h: .72 + t() * .5 }); };
