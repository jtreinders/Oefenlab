/* De regelkring van de bloeddruk: opstaan uit bed — één verklarende animatie voor de hulpknoppen in Uitleg (issue #2266).

   Je staat op. Bloed zakt naar je benen en de bloeddruk in je hals daalt. De drukreceptoren geven minder impulsen,
   de hersenstam stuurt hart en vaten aan en de bloeddruk komt terug bij de norm. De impulsen lopen zichtbaar de kring rond.

   Gebruik, in uitleghulp.js van dit lab (na `gedeeld/uitleghulp.js`, dat labschil.js al laadt):
     import { drukkringAnimatie } from './regelkring-bloeddruk.js';
     drukkringAnimatie('opstaan');
   en in de hulptekst: <div data-uh-anim="opstaan"></div>
   Een variant is een instelling, geen kopie:
     drukkringAnimatie('opstaan-warm', { model: { zak: .3 } });      // er zakt meer bloed naar de benen
   `model` verandert getallen van het rekenmodel. De getallen in beeld komen altijd uit `op`.

   Geen DOM: `op`, `onderweg`, `momenten`, `modeltijd`, `toestand`, `teksten` en `beeld` draaien ook in Node.
   Getest met: node --test bronnen/tests/regelkring-bloeddruk.test.mjs */
const INKT = '#16233b', ZACHT = '#4f5a6e', VAK = '#15803d', OVER = '#c2410c', BLOED = '#c93a2e';   // inkt, bijtekst, vakkleur biologie, het resultaat, bloed
const ORTHO = '#c2632b', PARA = '#2f7d5b';                                                          // de twee zenuwen, zoals in het beeld van het lab
const klem = x => Math.max(0, Math.min(1, x)), zacht = x => { x = klem(x); return x * x * (3 - 2 * x); };

/** De getallen van het model. Tijd in seconden, druk in kPa.
    norm: de bloeddruk in de halsslagader die het moet zijn · zak: welk deel van het bloed bij het opstaan niet meer terugkomt bij het hart ·
    start, opstaan: wanneer het opstaan begint en hoe lang het duurt · heen: de tijd van receptor tot hersenstam ·
    terug: de tijd van hersenstam tot hart en vaten · sterkte: hoe snel de hersenstam bijstuurt bij een afwijking ·
    hart, vaten: hoeveel de hartslag en de weerstand van de slagadertjes toenemen per eenheid aansturing ·
    slag: de hartslag in rust (per minuut) · impulsen, ortho, para: impulsen per seconde in rust (receptor en de twee zenuwen) ·
    tussen, eind: het moment van het vijfde stilstaande beeld en het eind. */
export const STANDAARD = { norm: 12, zak: .25, start: 2, opstaan: .6, heen: .6, terug: .6, sterkte: 1.1, hart: .2, vaten: 1 / 9, slag: 65, impulsen: 10, ortho: 5, para: 8, tussen: 8, eind: 14 };
const STAP = .005;

/** Hoe ver je overeind bent: 0 = je ligt, 1 = je staat. */
export const staat = (s, m = STANDAARD) => zacht((s - m.start) / m.opstaan);
/** Welk deel van het bloed terugkomt bij het hart. Sta je, dan blijft een deel in je benen. Dit is de verstoring. */
export const terugstroom = (s, m = STANDAARD) => 1 - m.zak * staat(s, m);
/** De bloeddruk: wat het hart wegpompt keer de weerstand van de vaten. `sturing` is de aansturing die bij hart en vaten is aangekomen. */
export const drukBij = (terug, sturing, m = STANDAARD) => m.norm * terug * (1 + m.hart * sturing) * (1 + m.vaten * sturing);
/** De drukreceptor: hoe hoger de druk, hoe verder de vaatwand uitrekt en hoe meer impulsen per seconde. */
export const receptor = (druk, m = STANDAARD) => m.impulsen * druk / m.norm;
/** De hersenstam vergelijkt wat binnenkomt met wat bij de norm hoort. Komt er te weinig binnen, dan neemt de aansturing toe (per seconde). */
export const bijsturen = (binnen, m = STANDAARD) => m.sterkte * (1 - binnen / m.impulsen);

const tabellen = new Map();
/* Rekent de kring één keer door in kleine stappen. De twee zenuwen zijn een vertraging: wat de receptor nu afgeeft, komt `heen`
   later bij de hersenstam aan; wat de hersenstam nu afgeeft, komt `terug` later bij hart en vaten aan.
   N, O, Q en B tellen de impulsen van de receptor, de twee zenuwen en de hartslagen op (voor de bolletjes en het kloppen). */
function tabel(m) {
  const sleutel = JSON.stringify(m); if (tabellen.has(sleutel)) return tabellen.get(sleutel);
  const n = Math.round(m.eind / STAP), d1 = Math.round(m.heen / STAP), d2 = Math.round(m.terug / STAP);
  if (!(d1 >= 1 && d2 >= 1 && m.zak > 0 && m.zak < .5 && m.start >= 0 && m.start + m.opstaan + m.heen + m.terug < m.tussen && m.tussen < m.eind)) throw new Error('regelkring-bloeddruk: deze instelling past niet bij het model');
  const druk = [], sturing = [0], binnen = i => i >= d1 ? receptor(druk[i - d1], m) : m.impulsen;
  for (let i = 0; i <= n; i++) {
    druk[i] = drukBij(terugstroom(i * STAP, m), i >= d2 ? sturing[i - d2] : 0, m);
    if (i < n) sturing[i + 1] = sturing[i] + STAP * (bijsturen(binnen(i), m) + bijsturen(binnen(i + 1), m)) / 2;   // binnen(i + 1) is al bekend: de zenuw vertraagt
  }
  const tel = f => { const uit = [0]; for (let i = 0; i < n; i++) uit.push(uit[i] + STAP * (f(i) + f(i + 1)) / 2); return uit; };
  const T = { n, d1, d2, druk, sturing,
    N: tel(i => receptor(druk[i], m)), O: tel(i => m.ortho * (1 + sturing[i])), Q: tel(i => m.para * (1 - sturing[i] / 2)),
    B: tel(i => m.slag * (1 + m.hart * (i >= d2 ? sturing[i - d2] : 0)) / 60) };
  if (Math.abs(druk[n] - m.norm) > .04 || Math.max(...druk) > m.norm + .02) throw new Error('regelkring-bloeddruk: met deze instelling komt de bloeddruk niet rustig terug bij de norm');
  tabellen.set(sleutel, T); return T;
}
const lees = (lijst, s, n) => { const p = Math.max(0, Math.min(n, s / STAP)), i = Math.min(n - 1, Math.floor(p)); return lijst[i] + (lijst[i + 1] - lijst[i]) * (p - i); };

/** Rekenmodel: alles wat er op modeltijd s (seconden) aan de hand is. Vóór s = 0 lig je al een tijd: alles is in rust.
    druk: de bloeddruk · impulsen: wat de receptor nu afgeeft · binnen: wat nu bij de hersenstam aankomt ·
    sturing: de aansturing die de hersenstam nu afgeeft · aangekomen: de aansturing die nu bij hart en vaten is ·
    hartslag (per minuut) en weerstand (1 = in rust) volgen daaruit. */
export function op(s, m = STANDAARD) {
  const T = tabel(m), a = x => x <= 0 ? 0 : lees(T.sturing, x, T.n), p = x => x <= 0 ? m.norm : lees(T.druk, x, T.n);
  const sturing = a(s), aangekomen = a(s - m.terug), druk = p(s);
  return { staat: staat(s, m), terugstroom: terugstroom(s, m), druk, impulsen: receptor(druk, m), binnen: receptor(p(s - m.heen), m),
    sturing, aangekomen, ortho: m.ortho * (1 + sturing), para: m.para * (1 - sturing / 2),
    hartslag: m.slag * (1 + m.hart * aangekomen), weerstand: 1 + m.vaten * aangekomen };
}

const BAAN = { gevoel: ['N', 'impulsen', 'heen'], ortho: ['O', 'ortho', 'terug'], para: ['Q', 'para', 'terug'] };
/* Het aantal impulsen (of hartslagen) tot modeltijd s; vóór s = 0 liep alles al in het tempo van rust. */
const geteld = (lijst, rust, s, T) => s <= 0 ? rust * s : lees(lijst, s, T.n);
/* Het moment waarop impuls nummer k vertrok. */
function vertrek(lijst, rust, k, T) {
  if (k <= 0) return k / rust;
  let lo = 0, hi = T.n; while (hi - lo > 1) { const mid = (lo + hi) >> 1; if (lijst[mid] <= k) lo = mid; else hi = mid; }
  return (lo + (k - lijst[lo]) / (lijst[hi] - lijst[lo])) * STAP;
}
/** De impulsen die op modeltijd s onderweg zijn in een zenuw ('gevoel', 'ortho' of 'para'): voor elke impuls hoe ver hij is (0 tot 1).
    Een impuls vertrekt telkens als er weer één bij is geteld en doet `heen` of `terug` over de zenuw. Minder impulsen per seconde
    geeft dus vanzelf meer ruimte tussen de bolletjes. */
export function onderweg(baan, s, m = STANDAARD) {
  const T = tabel(m), [lijst, rust, duur] = BAAN[baan], uit = [];
  for (let k = Math.ceil(geteld(T[lijst], m[rust], s - m[duur], T) - .5); k + .5 <= geteld(T[lijst], m[rust], s, T); k++) {
    const u = (s - vertrek(T[lijst], m[rust], k + .5, T)) / m[duur]; if (u >= 0 && u < 1) uit.push(u);
  }
  return uit;
}
/** Hoeveel hartslagen er tot modeltijd s zijn geweest (het hart in het beeld klopt hierop). */
export const slagen = (s, m = STANDAARD) => { const T = tabel(m); return geteld(T.B, m.slag / 60, s, T); };

export const FASEN = 6;
/** De modeltijden van de zes stilstaande beelden. Ze volgen uit het model: je ligt · je staat (de druk is gedaald) ·
    de lagere stroom impulsen is bij de hersenstam · de nieuwe aansturing is bij hart en vaten · onderweg terug · terug bij de norm. */
export const momenten = (m = STANDAARD) => { const sta = m.start + m.opstaan; return [0, sta, sta + m.heen, sta + m.heen + m.terug, m.tussen, m.eind]; };
/* De film (t van 0 tot 1). Elke fase loopt naar haar moment toe en staat daar stil; de stilstaande beelden t = 0, 0,2, … , 1
   vallen in die stilstand. Dat zijn de beelden bij "minder beweging". Het begin loopt vertraagd: de impulsen zijn dan te volgen. */
export const GRENS = [.09, .29, .49, .64, .84];          // hier begint fase 1 tot en met 5
const KLAAR = [.18, .38, .58, .78, .98];                  // hier is het moment van die fase bereikt
/** Draaiboek: de modeltijd (seconden) die bij filmtijd t hoort. */
export function modeltijd(t, m = STANDAARD) {
  const M = momenten(m), punten = [[0, 0], [.02, 0], [GRENS[0], m.start]];
  for (let k = 1; k < FASEN; k++) { punten.push([KLAAR[k - 1], M[k]]); if (k < FASEN - 1) punten.push([GRENS[k], M[k]]); }
  punten.push([1, M[FASEN - 1]]);
  const x = klem(t), i = Math.max(1, punten.findIndex(p => p[0] >= x)), [t0, s0] = punten[i - 1], [t1, s1] = punten[i];
  return s0 + (s1 - s0) * (t1 > t0 ? (x - t0) / (t1 - t0) : 1);
}

const model = inst => ({ ...STANDAARD, ...(inst && inst.model) });
/** Wat er op filmtijd t te zien is: de fase, de modeltijd en alles uit `op`. */
export function toestand(t, inst) {
  const m = model(inst), s = modeltijd(t, m);
  return { ...op(s, m), s, fase: GRENS.filter(g => t >= g).length };
}

/** Een druk zoals hij in het beeld en in de zinnen staat: één decimaal, met een komma. */
export const kpa = x => x.toFixed(1).replace('.', ',');
/** Impulsen per seconde: heel als het kan, anders één decimaal. */
export const getal = x => x.toFixed(1).replace(/\.0$/, '').replace('.', ',');
/** Hartslagen per minuut: een heel getal. */
export const heel = x => String(Math.round(x));

/** De zes vaste zinnen, één per fase. Elk getal komt uit het model, op het moment van het stilstaande beeld. */
export function teksten(inst) {
  const m = model(inst), S = momenten(m).map(s => op(s, m));
  return [
    `Je ligt. De bloeddruk in je halsslagader is ${kpa(S[0].druk)} kPa. Dat is de norm. De drukreceptoren geven ${getal(S[0].impulsen)} impulsen per seconde en je hart klopt ${heel(S[0].hartslag)} keer per minuut.`,
    `Je staat op. Bloed zakt naar je benen en er komt minder terug bij je hart. De bloeddruk in je hals daalt van ${kpa(S[0].druk)} naar ${kpa(S[1].druk)} kPa.`,
    `De wand van de slagader wordt minder uitgerekt. De drukreceptoren geven daardoor minder impulsen: ${getal(S[1].impulsen)} in plaats van ${getal(S[0].impulsen)} per seconde.`,
    `De hersenstam krijgt minder impulsen dan bij de norm hoort. Hij stuurt meer orthosympatische en minder parasympatische impulsen naar hart en vaten.`,
    `Het hart klopt sneller en de slagadertjes worden nauwer. Dat werkt de daling tegen: de bloeddruk stijgt weer, eerst tot ${kpa(S[4].druk)} kPa.`,
    `De bloeddruk is terug op ${kpa(S[5].druk)} kPa en de receptoren geven weer ${getal(S[5].impulsen)} impulsen per seconde. Zolang je staat, klopt je hart ${heel(S[5].hartslag)} in plaats van ${heel(S[0].hartslag)} keer per minuut.`
  ];
}

/* Maten van de tekening (viewBox 360 × 340). Vier vakken in een kring, met de klok mee. In het midden de persoon. */
const VAKKEN = {
  druk: { x: 110, y: 32, w: 140, h: 62, naam: 'bloeddruk in je hals' },
  receptor: { x: 250, y: 116, w: 96, h: 56, naam: 'drukreceptor' },
  stam: { x: 96, y: 212, w: 168, h: 56, naam: 'hersenstam' },
  hart: { x: 14, y: 108, w: 96, h: 74, naam: 'hart en vaten' }
};
/** De stukken van de kring: van vak naar vak, met één bocht. Tekening en bolletjes gebruiken dezelfde punten.
    rek: de druk rekt de vaatwand uit · gevoel: de gevoelszenuw · ortho en para: de twee zenuwen naar hart en vaten ·
    gevolg: wat hart en vaten met de bloeddruk doen. */
export const ROUTE = {
  rek: [[250, 63], [298, 63], [298, 116]],
  gevoel: [[298, 172], [298, 240], [264, 240]],
  ortho: [[96, 250], [46, 250], [46, 182]],
  para: [[96, 232], [78, 232], [78, 182]],
  gevolg: [[62, 108], [62, 63], [110, 63]]
};
const lang = (a, b) => Math.abs(b[0] - a[0]) + Math.abs(b[1] - a[1]);
/** De plek op een stuk van de kring, voor u van 0 (begin) tot 1 (eind). */
export function opRoute(naam, u) {
  const [a, b, c] = ROUTE[naam], l1 = lang(a, b), l2 = lang(b, c), d = klem(u) * (l1 + l2), [van, naar, f] = d <= l1 ? [a, b, d / l1] : [b, c, (d - l1) / l2];
  return [van[0] + (naar[0] - van[0]) * f, van[1] + (naar[1] - van[1]) * f];
}
const BX0 = 124, BX1 = 236, BY = 84;
/** De plek van een druk op het balkje in het vak van de bloeddruk. De norm en de laagste druk passen er allebei op. */
export const opBalk = (druk, m = STANDAARD) => { const lo = m.norm * (1 - m.zak) - .5, hi = m.norm + .5; return BX0 + (BX1 - BX0) * klem((druk - lo) / (hi - lo)); };
/** De wijdte van het getekende slagadertje (px). Meer weerstand is een nauwer vat; het verschil is uitvergroot getekend. */
export const wijdte = weerstand => Math.max(2, 10 * (1 - 2.5 * (weerstand - 1)));
/** Hoe groot het hart getekend is: het klopt bij elke hartslag uit het model. */
export const klop = slag => 1 + .16 * Math.max(0, 1 - (slag - Math.floor(slag)) / .3);
const HALTE = [null, 'druk', 'receptor', 'stam', 'hart', 'druk'];
const f1 = x => x.toFixed(1);

/** Tekent het beeld op filmtijd t. Geeft { svg, tekst } terug, zoals gedeeld/uitleghulp.js vraagt. */
export function beeld(t, inst) {
  const m = model(inst), S = toestand(t, inst), halte = HALTE[S.fase], zak = (1 - S.terugstroom) / m.zak;
  let s = `<svg viewBox="0 0 360 340" xmlns="http://www.w3.org/2000/svg" font-family="inherit">`;
  s += `<text data-stand="${S.staat <= 0 ? 'ligt' : S.staat >= 1 ? 'staat' : 'op'}" x="14" y="22" font-size="17" font-weight="700" fill="${INKT}">${S.staat <= 0 ? 'Je ligt' : S.staat >= 1 ? 'Je staat' : 'Je staat op'}</text>`;
  /* de kring: twee gewone pijlen (rek en gevolg) en drie zenuwen */
  const pijl = (naam, kleur, dik, streep) => {
    const [a, b, c] = ROUTE[naam], dx = Math.sign(c[0] - b[0]), dy = Math.sign(c[1] - b[1]), ex = c[0] - 9 * dx, ey = c[1] - 9 * dy;
    s += `<path d="M${a[0]} ${a[1]}L${b[0]} ${b[1]}L${ex} ${ey}" fill="none" stroke="${kleur}" stroke-width="${dik}" stroke-linejoin="round"${streep ? ` stroke-dasharray="${streep}"` : ''}/>`;
    s += `<path d="M${c[0]} ${c[1]}L${ex - 6 * dy} ${ey - 6 * dx}L${ex + 6 * dy} ${ey + 6 * dx}z" fill="${kleur}"/>`;
  };
  pijl('rek', INKT, 2.5); pijl('gevoel', ZACHT, 2.5); pijl('ortho', ORTHO, 3); pijl('para', PARA, 3, '7 4'); pijl('gevolg', OVER, 4);
  /* de persoon in het midden: hij ligt, komt overeind en staat. Zakt er bloed naar de benen, dan kleuren die donkerder. */
  const cx = 180, cy = 140;
  s += `<g data-persoon data-benen="${Math.round(zak * 100)}" transform="rotate(${f1(-90 * (1 - S.staat))} ${cx} ${cy})">`;
  s += `<rect x="${cx - 7}" y="${cy - 14}" width="14" height="42" rx="7" fill="#fff"/>`;
  s += `<rect x="${cx - 7}" y="${cy - 14}" width="14" height="22" fill="${BLOED}" fill-opacity="${(.3 - .18 * zak).toFixed(3)}"/><rect x="${cx - 7}" y="${cy + 8}" width="14" height="20" fill="${BLOED}" fill-opacity="${(.3 + .5 * zak).toFixed(3)}"/>`;
  s += `<rect x="${cx - 7}" y="${cy - 14}" width="14" height="42" rx="7" fill="none" stroke="${INKT}" stroke-width="2.5"/><circle cx="${cx}" cy="${cy - 22}" r="6.5" fill="#fff" stroke="${INKT}" stroke-width="2.5"/></g>`;
  if (zak > 0) s += `<text data-zakt x="${cx}" y="200" font-size="14" text-anchor="middle" fill="${INKT}">bloed zakt naar je benen</text>`;
  /* de vier vakken; het vak waar de fase over gaat, is ingekleurd */
  const groot = (naam, tekst) => `<tspan data-getal="${naam}" font-size="19" font-weight="700">${tekst}</tspan>`, klein = tekst => `<tspan font-size="14">${tekst}</tspan>`;
  const inhoud = {
    druk: [72, groot('druk', kpa(S.druk)) + klein(' kPa')],
    receptor: [158, groot('impulsen', getal(S.impulsen)) + klein(' per s')],
    stam: [254, klein('krijgt ') + groot('binnen', getal(S.binnen)) + klein(' per s')],
    hart: [150, groot('hartslag', heel(S.hartslag)) + klein(' per min')]
  };
  for (const [k, v] of Object.entries(VAKKEN)) {
    const mid = v.x + v.w / 2, aan = halte === k;
    s += `<rect ${aan ? `data-halte="${k}" ` : ''}x="${v.x}" y="${v.y}" width="${v.w}" height="${v.h}" rx="9" fill="${aan ? VAK : '#fff'}" fill-opacity="${aan ? .14 : 1}" stroke="${aan ? VAK : INKT}" stroke-width="2.5"/>`;
    s += `<text x="${mid}" y="${v.y + 18}" font-size="14" text-anchor="middle" fill="${INKT}">${v.naam}</text>`;
    s += `<text x="${mid}" y="${inhoud[k][0]}" text-anchor="middle" fill="${INKT}">${inhoud[k][1]}</text>`;
  }
  /* het balkje van de bloeddruk: een streep voor de norm, een bolletje voor de druk van nu */
  s += `<line x1="${BX0}" y1="${BY}" x2="${BX1}" y2="${BY}" stroke="${INKT}" stroke-width="2.5" stroke-linecap="round"/>`;
  s += `<line data-norm x1="${f1(opBalk(m.norm, m))}" y1="${BY - 7}" x2="${f1(opBalk(m.norm, m))}" y2="${BY + 7}" stroke="${ZACHT}" stroke-width="2.5" stroke-dasharray="4 3"/>`;
  s += `<circle data-punt cx="${f1(opBalk(S.druk, m))}" cy="${BY}" r="5" fill="${BLOED}" stroke="${INKT}" stroke-width="2"/>`;
  /* hart en slagadertje: het hart klopt op de hartslag uit het model, het vat is nauwer bij meer weerstand */
  const k = klop(slagen(S.s, m)), w = wijdte(S.weerstand);
  s += `<path data-hartje transform="translate(38 166) scale(${(1.5 * k).toFixed(3)})" d="M0 5C-9 -2 -4.5 -8 0 -3.5C4.5 -8 9 -2 0 5z" fill="${BLOED}" stroke="${INKT}" stroke-width="1.2" stroke-linejoin="round"/>`;
  s += `<rect x="60" y="158" width="40" height="16" rx="3" fill="#f3d3ce" stroke="${INKT}" stroke-width="2"/><rect data-vat="${f1(w)}" x="61" y="${f1(166 - w / 2)}" width="38" height="${f1(w)}" fill="${BLOED}" fill-opacity=".75"/>`;
  /* de impulsen: bolletjes die over de zenuwen lopen, op de plek die uit het model volgt */
  for (const baan of ['gevoel', 'ortho', 'para']) for (const u of onderweg(baan, S.s, m)) { const [x, y] = opRoute(baan, u); s += `<circle data-impuls="${baan}" cx="${f1(x)}" cy="${f1(y)}" r="3" fill="${INKT}" stroke="#fff" stroke-width="1.2"/>`; }
  /* legenda */
  s += `<circle cx="21" cy="290" r="3" fill="${INKT}"/><text x="32" y="295" font-size="14" fill="${INKT}">impuls</text>`;
  s += `<line x1="180" y1="290" x2="204" y2="290" stroke="${ZACHT}" stroke-width="2.5"/><text x="210" y="295" font-size="14" fill="${INKT}">gevoelszenuw</text>`;
  s += `<line x1="14" y1="310" x2="38" y2="310" stroke="${ORTHO}" stroke-width="3"/><text x="44" y="315" font-size="14" fill="${INKT}">orthosympatisch</text>`;
  s += `<line x1="180" y1="310" x2="204" y2="310" stroke="${PARA}" stroke-width="3" stroke-dasharray="7 4"/><text x="210" y="315" font-size="14" fill="${INKT}">parasympatisch</text>`;
  s += `<text x="14" y="334" font-size="14" fill="${ZACHT}">Het begin is vertraagd getekend.</text>`;
  return { svg: s + '</svg>', tekst: teksten(inst)[S.fase] };
}

/** Registreert de animatie onder een naam, eventueel met andere getallen voor het model. Doet niets buiten de browser
    (of het controlescript), want dan bestaat UitlegHulp niet. */
export function drukkringAnimatie(naam, inst) {
  if (typeof window === 'undefined' || !window.UitlegHulp) return;
  window.UitlegHulp.animaties[naam] = {
    duur: 40000, fasen: FASEN,
    naam: 'De regelkring van de bloeddruk met vier vakken: bloeddruk, drukreceptor, hersenstam, hart en vaten. Iemand staat op. De bloeddruk daalt, impulsen lopen de kring rond en de bloeddruk komt terug bij de norm.',
    teken: t => beeld(t, inst)
  };
}
