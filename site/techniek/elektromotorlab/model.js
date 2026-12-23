/* Elektromotorlab — de natuurkunde en de opgaven. Geen DOM: dit bestand is ook met node te testen. */

import {getalGoed} from '../../gedeeld/nakijken.js';

/* ---------- richtingen en de rechterhandregel ----------
   Assen in het beeld: x naar rechts, y omhoog, z uit het scherm (naar je toe).
   Rechterhandregel: vingers langs B, duim langs I, de kracht komt uit je handpalm: F = I × B. */
export const RICHTING = {
  omhoog: [0, 1, 0], omlaag: [0, -1, 0], links: [-1, 0, 0], rechts: [1, 0, 0],
  uit: [0, 0, 1], in: [0, 0, -1],
};
export const RICHTING_TEKST = {
  omhoog: '↑ omhoog', omlaag: '↓ omlaag', links: '← naar links', rechts: '→ naar rechts',
  uit: '⊙ uit het scherm, naar je toe', in: '⊗ het scherm in, van je af',
};
export const TEGEN = {omhoog: 'omlaag', omlaag: 'omhoog', links: 'rechts', rechts: 'links', uit: 'in', in: 'uit'};
export function kruis(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
export function naamVan(v) {
  for (const [k, w] of Object.entries(RICHTING)) if (w[0] === v[0] && w[1] === v[1] && w[2] === v[2]) return k;
  return null;
}
/** Richting van de lorentzkracht bij stroom I en veld B (namen uit RICHTING). Null als I en B evenwijdig zijn. */
export function lorentz(I, B) { return naamVan(kruis(RICHTING[I], RICHTING[B])); }

/* ---------- gelijkstroommotor met één spoel ----------
   Toestand s = {a, w, I, T}: hoek van spoelzijde A (rad), hoeksnelheid (rad/s, + = tegen de klok in),
   stroom in de keten (A) en temperatuur van de wikkeling (°C).
   Instelling p = {U, pol, mag, last, commutator, contact, open, vast}:
   pol +1 = rechter borstel is de pluspool; mag +1 = noordpool links (B naar rechts);
   last = belastingskoppel (N m); contact 0..1 = hoe goed de borstels contact maken. */
export const DC = {R: 2, K: 0.015, J: 2e-6, b: 2.3e-6, Tc: 0.002, Rth: 10, C: 0.8};

/** Stroomrichting in zijde A: +1 = uit het scherm (⊙), −1 = het scherm in (⊗). */
export function stroomZijdeA(a, pol, commutator = true) {
  const c = commutator ? (Math.cos(a) >= 0 ? 1 : -1) : 1;
  return -pol * c;
}
/** De 'koppelfactor' q: hoe goed de spoel staat om te draaien. Met commutator nooit negatief. */
export function dcFactor(a, mag, commutator = true) {
  const c = commutator ? (Math.cos(a) >= 0 ? 1 : -1) : 1;
  return mag * c * Math.cos(a);
}
/** Koppel (N m) bij stroom I: τ = −pol · K · I · q. */
export function dcKoppel(a, I, p) { return -p.pol * DC.K * I * dcFactor(a, p.mag, p.commutator); }

/** Eén tijdstap van dt seconden (echte motortijd). Muteert s. */
export function dcStap(s, p, dt) {
  const q = dcFactor(s.a, p.mag, p.commutator);
  // Tegenspanning (V): de motor werkt ook als dynamo. Met commutator rekenen we met de gemiddelde
  // tegenspanning van een anker met veel spoelen (2/π van de top); het beeld toont één spoel.
  const qTegen = p.commutator ? p.mag * 2 / Math.PI : q;
  const tegen = -p.pol * DC.K * qTegen * s.w;
  const U = p.open ? 0 : p.U * (p.contact ?? 1);
  s.I = p.open || (p.contact ?? 1) === 0 ? 0 : (U - tegen) / DC.R;
  if (p.vast) { s.w = 0; return s; }
  const tau = -p.pol * DC.K * s.I * q - DC.b * s.w;
  wrijving(s, tau, DC.Tc + (p.last || 0), DC.J, dt);
  s.a = ((s.a + s.w * dt) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI);
  return s;
}
// Zelfde stappen als in het scherm. Meet het gemiddelde over de laatste 0,10 s.
export function dcBelastingsproef(spanning, last) {
  const params = {U: spanning, pol: 1, mag: 1, last, commutator: true, contact: 1};
  const stand = {a: .5, w: 0, I: 0};
  const dt = 0.000025;
  const meetstappen = 4000;
  let stroom = 0, snelheid = 0;
  for (let i = 0; i < 24000; i++) {
    dcStap(stand, params, dt);
    if (i >= 24000 - meetstappen) {
      stroom += stand.I;
      snelheid += stand.w;
    }
  }
  return {params, stand: {...stand, Igem: stroom / meetstappen, wgem: snelheid / meetstappen}};
}

/** Droge wrijving en belasting werken tegen de beweging in; stilstaand houden ze de as vast tot hun maximum. */
function wrijving(s, tau, rem, J, dt) {
  if (Math.abs(s.w) < 1e-6) {
    if (Math.abs(tau) <= rem) { s.w = 0; return; }
    s.w += (tau - Math.sign(tau) * rem) / J * dt; return;
  }
  const w0 = s.w;
  s.w += (tau - Math.sign(s.w) * rem) / J * dt;
  if (Math.sign(s.w) !== Math.sign(w0)) s.w = 0;
}
/** Temperatuur van de wikkeling; dt in seconden (de warmte loopt in het lab versneld). */
export function warmte(s, R, dt) {
  s.Iwarm = (s.Iwarm ?? 0) + (Math.abs(s.I) - (s.Iwarm ?? 0)) * Math.min(1, dt / 2);   // stroom gemiddeld over ~2 s
  const P = s.Iwarm * s.Iwarm * R;
  s.T += (P - (s.T - 20) / DC.Rth) / DC.C * dt;
  return s;
}
export const omwPerMin = w => Math.abs(w) * 60 / (2 * Math.PI);

/* ---------- borstelloze motor (BLDC) ----------
   De rotor is een magneet; a = richting van zijn noordpool. De elektronica leest de stand met een sensor
   en zet telkens het spoelpaar aan waarvan het veld 60° tot 120° vóór de rotor ligt. */
export const BL = {R: 2, K: 0.015, J: 3e-6, b: 2.3e-6, Tc: 0.002};
const ZESTIG = Math.PI / 3;
/** Richting van het statorveld (rad, veelvoud van 60°). dir +1 = tegen de klok in. */
export function bldcVeld(a, dir = 1, elektronica = true, vasteRichting = 0) {
  if (!elektronica) return vasteRichting;
  return Math.round((a + dir * Math.PI / 2) / ZESTIG) * ZESTIG;
}
export function bldcStap(s, p, dt) {
  const veld = p.sensorDefect ? (s.veldVast ?? 0) : bldcVeld(s.a, p.dir, p.elektronica !== false, p.vasteRichting ?? 0);
  s.veld = veld;
  const f = Math.sin(veld - s.a);
  const tegen = BL.K * f * s.w;
  s.I = p.open ? 0 : (p.U - tegen) / BL.R;
  const tau = BL.K * s.I * f - BL.b * s.w;
  wrijving(s, tau, BL.Tc + (p.last || 0), BL.J, dt);
  s.a = ((s.a + s.w * dt) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI);
  return s;
}

/* ---------- draaistroommotor (asynchrone motor met kooianker) ----------
   Genormaliseerd: koppel in eenheden van het nominale koppel, snelheid als fractie van het draaiveld.
   Koppelkromme volgens Kloss. Een lijnonderbreking geeft een wisselveld: geen aanloopkoppel. */
export const DS = {Tk: 2.5, sk: 0.3, J: 0.05, f: 50, poolparen: 1};
export const nSync = (f = DS.f, p = DS.poolparen) => 60 * f / p;
export function klossKoppel(slip) {
  if (slip === 0) return 0;
  return 2 * DS.Tk / (slip / DS.sk + DS.sk / slip);
}
/** Koppel bij slip s; fasen 3 of 2 (lijnonderbreking); spanningsfactor u (1 = juiste spanning op de wikkeling). */
export function dsKoppel(slip, fasen = 3, u = 1) {
  const T = fasen === 3 ? klossKoppel(slip) : 0.5 * (klossKoppel(slip) - klossKoppel(2 - slip));
  return T * u * u;
}
/** Lijnstroom als veelvoud van de nominale stroom. */
export function dsStroom(slip, u = 1) {
  const s = Math.abs(slip);
  // magnetiseerstroom groeit sterk bij te hoge spanning (verzadiging van het ijzer)
  return Math.sqrt(Math.pow(0.4 * u ** 4, 2) + Math.pow(u * 6 * s / Math.sqrt(s * s + 0.45 * 0.45), 2));
}
/** Stap: s = {v (fractie van het draaiveld, met teken), fase}; p = {dir ±1, fasen, u, last}. dt in echte seconden. */
export function dsStap(s, p, dt) {
  const v = s.w * p.dir;                                  // snelheid in de richting van het veld
  const slip = 1 - v;
  const T = dsKoppel(slip, p.fasen, p.u) * p.dir;
  const rem = (p.last || 0) + 0.03;
  wrijving(s, T, rem, DS.J, dt);
  s.v = s.w; s.slip = slip;
  return s;
}

/* ---------- ster en driehoek ---------- */
/** Spanning op één wikkeling (V) bij netspanning U (tussen twee fasen). */
export const wikkelSpanning = (U, schakeling) => schakeling === 'ster' ? U / Math.sqrt(3) : U;
/** Welke schakeling hoort bij een motorplaatje 'laag/hoog V Δ/Y' op een net van U volt? */
export function juisteSchakeling(plaat, U) {
  const [laag, hoog] = plaat;
  if (Math.abs(U - hoog) < 1) return 'ster';
  if (Math.abs(U - laag) < 1) return 'driehoek';
  return null;
}

/* ---------- getallen ---------- */
export function leesGetal(s) {
  if (s == null) return NaN;
  const t = String(s).trim().replace(/\s+/g, '').replace(/[−–]/g, '-').replace(',', '.').replace(/%$/, '');
  if (!/^[-+]?\d*\.?\d+$/.test(t)) return NaN;
  return Number(t);
}
export function nl(x, d = 2) { return Number(x).toFixed(d).replace('.', ','); }
/** Klopt een antwoord? Marge 2% of de afrondingsmarge van het antwoord. */
export function klopt(invoer, goed, rel = 0.02) {
  const v = typeof invoer === 'number' ? invoer : leesGetal(invoer);
  return getalGoed({antwoord: goed, tol: rel, minMarge: 0.006}, v);
}

/* ---------- opgaven ---------- */
const kies = (arr, r) => arr[Math.floor(r() * arr.length)];
const schud = (arr, r) => { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const rond = (x, d) => Math.round(x * 10 ** d) / 10 ** d;

/* Niveau 1: rechterhandregel */
const BVELD = ['rechts', 'links', 'omhoog', 'omlaag', 'in', 'uit'];
function vraagRegel(r) {
  const B = kies(BVELD, r);
  const I = kies(Object.keys(RICHTING).filter(k => lorentz(k, B)), r);
  const F = lorentz(I, B);
  const st = [{label: 'Richting van de kracht F', keuze: schud(Object.keys(RICHTING), r).map(k => RICHTING_TEKST[k]), antwoord: RICHTING_TEKST[F],
    hint: 'Strek je rechterhand. Vingers in de richting van B, duim in de richting van I. De kracht komt uit je handpalm.',
    uitleg: `Vingers ${RICHTING_TEKST[B].split(' ').slice(1).join(' ')}, duim ${RICHTING_TEKST[I].split(' ').slice(1).join(' ')}: de kracht gaat ${RICHTING_TEKST[F].split(' ').slice(1).join(' ')}.`}];
  if (r() < 0.4) st.push({label: 'Je draait de stroom om. Wat doet de kracht?', keuze: ['De kracht draait ook om', 'De kracht blijft hetzelfde', 'De kracht wordt nul'], antwoord: 'De kracht draait ook om',
    hint: 'Draai je duim om. Waar wijst je handpalm dan?', uitleg: 'Stroom omdraaien betekent dat de kracht omdraait. Hetzelfde gebeurt als je het magneetveld omdraait.'});
  return {level: 1, soort: 'regel', regel: {B, I, F}, onderwerp: 'rechterhandregel', ask: `Het magneetveld B wijst ${RICHTING_TEKST[B].split(' ').slice(1).join(' ')}. De stroom I gaat ${RICHTING_TEKST[I].split(' ').slice(1).join(' ')}.`, big: 'Welke kant op werkt de kracht op de draad?', stappen: st};
}

/* Niveau 2: draairichting */
function vraagDraai(r) {
  if (r() < 0.35) {
    const eerst = kies(['met de klok mee', 'tegen de klok in'], r), ander = eerst === 'met de klok mee' ? 'tegen de klok in' : 'met de klok mee';
    const acties = [
      {t: 'Je poolt de spanning om (plus en min wisselen).', om: true},
      {t: 'Je draait de magneet om (noord en zuid wisselen).', om: true},
      {t: 'Je poolt de spanning om én je draait de magneet om.', om: false},
      {t: 'Je maakt de spanning twee keer zo groot.', om: false},
    ];
    const x = kies(acties, r);
    return {level: 2, soort: 'motor', motor: {a: 0.6, pol: 1, mag: 1}, onderwerp: 'draairichting', ask: `Een gelijkstroommotor draait ${eerst}. ${x.t}`, big: 'Hoe draait de motor nu?',
      stappen: [{label: 'Draairichting', keuze: ['met de klok mee', 'tegen de klok in'], antwoord: x.om ? ander : eerst,
        hint: 'Draait de stroom óf het veld om, dan draait de kracht om. Draaien ze allebei om, dan blijft de kracht gelijk.',
        uitleg: x.om ? 'Eén ding omgedraaid: de krachten draaien om, de motor draait de andere kant op.' : (x.t.includes('twee keer') ? 'Meer spanning: de motor draait sneller, maar dezelfde kant op.' : 'Twee keer omgedraaid: de kracht blijft dezelfde kant op werken.')}]};
  }
  let a; do { a = r() * 2 * Math.PI; } while (Math.abs(Math.cos(a)) < 0.4);
  const pol = r() < 0.5 ? 1 : -1, mag = r() < 0.5 ? 1 : -1;
  const sA = stroomZijdeA(a, pol), xA = Math.cos(a);
  const rechtsS = xA > 0 ? sA : -sA;                       // stroom in de rechter zijde
  const Bdir = mag > 0 ? 'rechts' : 'links';
  const Fr = lorentz(rechtsS > 0 ? 'uit' : 'in', Bdir);
  const tau = dcKoppel(a, 1, {pol, mag, commutator: true});
  const draai = tau < 0 ? 'met de klok mee' : 'tegen de klok in';
  return {level: 2, soort: 'motor', motor: {a, pol, mag}, onderwerp: 'draairichting',
    ask: `In het beeld zie je de spoel van voren. Het veld gaat van N naar Z. ⊙ betekent: de stroom komt naar je toe. ⊗: de stroom gaat van je af.`,
    big: 'Welke kant draait de spoel op?',
    stappen: [
      {label: 'Kracht op de rechter zijde van de spoel', tussen: true, keuze: [RICHTING_TEKST.omhoog, RICHTING_TEKST.omlaag], antwoord: RICHTING_TEKST[Fr],
        hint: 'B wijst van N naar Z. Gebruik de rechterhandregel voor de draad rechts.', uitleg: `B ${Bdir === 'rechts' ? 'naar rechts' : 'naar links'}, stroom ${rechtsS > 0 ? 'naar je toe (⊙)' : 'van je af (⊗)'}: de kracht wijst ${Fr}.`},
      {label: 'Draairichting van de spoel', keuze: ['met de klok mee', 'tegen de klok in'], antwoord: draai,
        hint: 'De linker zijde krijgt een kracht de andere kant op. Samen draaien ze de spoel.', uitleg: `Rechts ${Fr}, links ${TEGEN[Fr]}: de spoel draait ${draai}.`},
    ]};
}

/* Kennisvragen: niveaus 3, 5 en 6 */
const K = (vraag, goed, fout, uitleg, extra = {}) => ({vraag, goed, fout, uitleg, ...extra});
export const BANK = {
  3: [
    K('Wat doet de commutator?', 'Hij keert elke halve slag de stroom in de spoel om', ['Hij maakt het magneetveld sterker', 'Hij zet wisselspanning om in gelijkspanning voor de batterij', 'Hij houdt de spoel stil in het dode punt'], 'Zo blijft de kracht de spoel steeds dezelfde kant op draaien.'),
    K('Op welk moment keert de commutator de stroom om?', 'Als de spoel loodrecht op het magneetveld staat', ['Als de spoel evenwijdig aan het magneetveld staat', 'Elke hele slag', 'Alleen bij het starten'], 'Dan staan de zijden boven en onder: in het dode punt. Net daarna moet de kracht omgekeerd werken.'),
    K('Wat gebeurt er zonder commutator?', 'De spoel slingert heen en weer en blijft dan staan', ['De motor draait twee keer zo snel', 'De motor draait de andere kant op', 'Er gaat geen stroom meer lopen'], 'Na een halve slag trekken de krachten de spoel terug. Hij komt tot rust in het dode punt.'),
    K('Waarom staat een motor met één spoel soms stil in het dode punt?', 'De krachten werken dan in het vlak van de spoel en geven geen draaiing', ['Er loopt dan geen stroom', 'Het magneetveld is daar nul', 'De borstels zijn dan versleten'], 'In het dode punt trekken de krachten de spoel uit elkaar, niet rond.'),
    K('Waarom heeft een echte motor veel spoelen in plaats van één?', 'Er staat altijd een spoel goed: de motor draait gelijkmatig en start altijd', ['Dan is er geen commutator nodig', 'Dan hoeft er geen magneet in', 'Dan draait hij de andere kant op'], 'Met veel spoelen is er geen dood punt meer. Het koppel schommelt bijna niet.'),
    K('Wat zijn koolborstels?', 'Blokjes koolstof die tegen de commutator drukken en de stroom doorgeven', ['Borsteltjes die stof uit de motor vegen', 'Magneetjes die het veld sterker maken', 'Een rem die de motor stilzet'], 'Koolstof geleidt, glijdt soepel en slijt in plaats van de koperen commutator.'),
    K('Hoe kun je een gelijkstroommotor de andere kant op laten draaien?', 'Plus en min van de spanning omwisselen', ['De spanning hoger maken', 'De belasting verhogen', 'De commutator weghalen'], 'Dan loopt de stroom andersom en draaien de krachten om.'),
    K('Je maakt de spanning hoger. Wat gebeurt er met een onbelaste gelijkstroommotor?', 'Hij gaat sneller draaien', ['Hij gaat langzamer draaien', 'Hij draait de andere kant op', 'Er verandert niets'], 'Het toerental van een gelijkstroommotor is ongeveer evenredig met de spanning.'),
    K('Een motor zit vast en kan niet draaien. Waarom wordt de stroom dan heel groot?', 'Er is geen tegenspanning: alleen de weerstand van de wikkeling remt de stroom', ['De spanning van de bron stijgt', 'De koolborstels maken kortsluiting', 'Het magneetveld wordt sterker'], 'Een draaiende motor werkt ook als dynamo en wekt een tegenspanning op. Stilstaand is die nul, dus I = U / R.'),
    K('Wat gebeurt er met de stroom als je een draaiende motor zwaarder belast?', 'De stroom wordt groter', ['De stroom wordt kleiner', 'De stroom blijft gelijk', 'De stroom keert om'], 'De motor draait langzamer, de tegenspanning daalt en er loopt meer stroom. Zo levert hij meer koppel.'),
  ],
  5: [
    K('Waar zitten de magneten bij een borstelloze motor?', 'Op de rotor; de spoelen zitten vast in de stator', ['In de stator; de spoelen draaien mee', 'In de koolborstels', 'Er zitten geen magneten in'], 'Omdat de spoelen stilstaan, zijn er geen sleepcontacten nodig.'),
    K('Wat vervangt de commutator in een borstelloze motor?', 'Elektronica die met een sensor de stand van de rotor meet', ['Een tweede set koolborstels', 'Een sterkere magneet', 'Een tandwielkast'], 'De elektronica zet de spoelen om de beurt aan, net vóór de rotor uit.'),
    K('Noem een voordeel van een borstelloze motor.', 'Geen borstels die slijten of vonken', ['Hij heeft geen stroom nodig', 'Hij werkt zonder magneten', 'Hij is altijd goedkoper'], 'Daarom zit hij in drones, ventilatoren, accuboormachines en elektrische auto’s.'),
    K('De sensor van een borstelloze motor is kapot. Wat merk je?', 'De motor start niet goed of schokt', ['De motor draait sneller', 'De motor wordt stiller', 'Er verandert niets'], 'De elektronica weet niet waar de rotor staat en zet de verkeerde spoelen aan.'),
    K('Wat is het draaiveld van een draaistroommotor?', 'Een magneetveld dat ronddraait doordat de drie fasen na elkaar hun maximum hebben', ['Een draaiende magneet op de as', 'Het veld van de koolborstels', 'Het veld van de aarde'], 'Drie spoelparen, elk op een eigen fase, maken samen één veld dat rondgaat.'),
    K('Waarom draait de rotor van een asynchrone motor iets langzamer dan het draaiveld?', 'Alleen bij verschil in snelheid wekt het veld stroom op in de rotor', ['Door wrijving in de lagers alleen', 'Omdat de stator sneller draait', 'Omdat de koolborstels remmen'], 'Dat verschil heet slip. Zonder slip geen inductiestroom en geen koppel.'),
    K('Hoe keer je de draairichting van een draaistroommotor om?', 'Twee fasen omwisselen', ['Plus en min omwisselen', 'De nul loskoppelen', 'Van ster naar driehoek schakelen'], 'Dan draait het veld de andere kant op, en de rotor volgt.'),
    K('Op het motorplaatje staat 230/400 V Δ/Y. Het net is 400 V. Hoe sluit je aan?', 'In ster', ['In driehoek', 'Maakt niet uit', 'Op één fase'], 'Het hoge getal hoort bij ster (Y). In ster krijgt elke wikkeling 400 / √3 = 230 V.'),
    K('Op het motorplaatje staat 400/690 V Δ/Y. Het net is 400 V. Hoe sluit je aan?', 'In driehoek', ['In ster', 'Maakt niet uit', 'Op één fase'], 'Het lage getal hoort bij driehoek (Δ). Elke wikkeling krijgt dan 400 V; daarvoor is hij gemaakt.'),
    K('Waarom start men een grote motor soms eerst in ster en dan in driehoek?', 'In ster is de aanloopstroom drie keer zo klein', ['In ster draait hij de andere kant op', 'In ster is het koppel groter', 'In ster is er geen draaiveld'], 'Zo daalt de spanning op het net minder bij het starten. Het aanloopkoppel is in ster ook drie keer zo klein.'),
  ],
  6: [
    K('Een gelijkstroommotor hapert, vonkt veel bij de commutator en valt soms stil.', 'Versleten koolborstels', ['Onderbroken wikkeling', 'Lijnonderbreking', 'Te lage belasting'], 'De borstels maken slecht contact. Vervang de borstels en kijk of de commutator schoon en rond is.'),
    K('Een gelijkstroommotor krijgt wel spanning, maar er loopt 0 A en de as draait niet.', 'Onderbroken wikkeling of aansluiting', ['Vastgelopen lager', 'Te zwaar belast', 'Versleten lager'], 'Er is geen gesloten stroomkring. Meet de weerstand van de wikkeling: oneindig groot betekent onderbroken.'),
    K('De motor draait langzaam, trekt veel stroom en wordt erg heet.', 'Te zwaar belast', ['Onderbroken wikkeling', 'Spanning te hoog', 'Geen belasting'], 'Een zware last remt de motor. De tegenspanning daalt en de stroom stijgt. Verminder de last of kies een sterkere motor.'),
    K('De as zit vast. Er loopt een heel grote stroom en de motor bromt of zoemt.', 'Vastgelopen lager (of de last zit vast)', ['Versleten koolborstels', 'Onderbroken wikkeling', 'Te lage spanning'], 'Stilstaand is er geen tegenspanning: I = U / R. Zet de motor direct uit, anders brandt de wikkeling door.'),
    K('Een draaistroommotor bromt luid en start niet. Draait hij al, dan loopt hij door maar wordt hij heet.', 'Lijnonderbreking: één fase valt weg', ['Twee fasen omgewisseld', 'Versleten koolborstels', 'Te weinig belasting'], 'Met twee fasen is er geen draaiveld maar een wisselveld. Controleer zekeringen en aansluitingen; de motorbeveiliging moet hem uitschakelen.'),
    K('Een draaistroommotor draait de verkeerde kant op.', 'Twee fasen zijn omgewisseld', ['Lijnonderbreking', 'Ster en driehoek omgewisseld', 'Vastgelopen lager'], 'Wissel twee fasen om. Dan draait het veld, en de motor, de goede kant op.'),
    K('Een motor met plaatje 230/400 V Δ/Y is op een net van 400 V in driehoek aangesloten.', 'Te hoge spanning op de wikkelingen: hij wordt te heet', ['Hij draait de verkeerde kant op', 'Hij start niet', 'Er gebeurt niets bijzonders'], 'Elke wikkeling krijgt 400 V in plaats van 230 V. Sluit hem in ster aan.'),
    K('Een borstelloze motor schokt bij het starten en draait niet rond.', 'De positiesensor of de elektronica is defect', ['Versleten koolborstels', 'Lijnonderbreking', 'De magneet is te sterk'], 'Zonder goede meting van de rotorstand zet de elektronica de verkeerde spoelen aan.'),
  ],
};
function vraagBank(level, r) {
  const x = kies(BANK[level], r);
  const titel = {3: 'commutator', 5: 'borstelloos en draaistroom', 6: 'storing'}[level];
  return {level, soort: level === 6 ? 'storing' : 'kennis', onderwerp: titel, ask: level === 6 ? 'Een monteur merkt het volgende:' : 'Kies het beste antwoord.', big: x.vraag,
    stappen: [{label: level === 6 ? 'Wat is de oorzaak?' : 'Antwoord', keuze: schud([x.goed, ...x.fout], r), antwoord: x.goed, hint: x.uitleg.split('. ')[0] + '.', uitleg: x.uitleg}]};
}

/* Niveau 4: vermogen en rendement */
function vraagReken(r) {
  const t = kies(['P', 'I', 'eta', 'vast', 'E'], r);
  if (t === 'P') {
    const U = kies([6, 9, 12, 24, 230], r), I = rond(U > 100 ? 0.5 + r() * 4 : 0.2 + r() * 2.8, U > 100 ? 1 : 2);
    return {level: 4, soort: 'reken', onderwerp: 'P = U · I', ask: `Een motor werkt op ${U} V. Er loopt ${nl(I, U > 100 ? 1 : 2)} A.`, big: 'Hoeveel elektrisch vermogen neemt hij op?',
      stappen: [{label: 'Opgenomen vermogen P', eenheid: 'W', antwoord: U * I, hint: 'P = U · I.', uitleg: `P = ${U} × ${nl(I, U > 100 ? 1 : 2)} = ${nl(U * I, 1)} W.`}]};
  }
  if (t === 'I') {
    const U = kies([12, 24, 230, 400], r), P = kies(U > 100 ? [750, 1100, 1500, 2200] : [24, 36, 60, 90, 120], r);
    return {level: 4, soort: 'reken', onderwerp: 'I = P / U', ask: `Op een motor staat ${P} W. Hij werkt op ${U} V (reken alsof het gelijkspanning is).`, big: 'Hoe groot is de stroom?',
      stappen: [{label: 'Stroom I', eenheid: 'A', antwoord: P / U, hint: 'P = U · I, dus I = P / U.', uitleg: `I = ${P} / ${U} = ${nl(P / U, 2)} A.`}]};
  }
  if (t === 'eta') {
    const U = kies([12, 24, 230], r), I = rond(U > 100 ? 1 + r() * 5 : 0.5 + r() * 3, 1), eta = kies([0.6, 0.7, 0.75, 0.8, 0.85, 0.9], r);
    const Pin = U * I, Pn = rond(Pin * eta, 0);
    return {level: 4, soort: 'reken', onderwerp: 'rendement', ask: `Een motor op ${U} V trekt ${nl(I, 1)} A. Hij levert ${Pn} W aan bewegingsenergie per seconde (nuttig vermogen).`, big: 'Wat is het rendement?',
      stappen: [
        {label: 'Opgenomen vermogen', eenheid: 'W', tussen: true, antwoord: Pin, hint: 'P = U · I.', uitleg: `P = ${U} × ${nl(I, 1)} = ${nl(Pin, 0)} W.`},
        {label: 'Rendement η', eenheid: '%', antwoord: Pn / Pin * 100, hint: 'η = P nuttig / P opgenomen × 100%.', uitleg: `η = ${Pn} / ${nl(Pin, 0)} × 100% = ${nl(Pn / Pin * 100, 1)}%. De rest wordt warmte.`},
      ]};
  }
  if (t === 'vast') {
    const U = kies([6, 12, 24], r), R = kies([0.5, 1, 1.5, 2, 3, 4], r);
    return {level: 4, soort: 'reken', onderwerp: 'vastgelopen motor', ask: `Een gelijkstroommotor van ${U} V heeft een wikkeling van ${nl(R, 1)} Ω. De as zit vast.`, big: 'Hoe groot is de stroom nu?',
      stappen: [{label: 'Stroom I', eenheid: 'A', antwoord: U / R, hint: 'Stilstaand is er geen tegenspanning. Alleen de weerstand telt: I = U / R.', uitleg: `I = ${U} / ${nl(R, 1)} = ${nl(U / R, 1)} A. Veel meer dan normaal: de wikkeling wordt snel heet.`}]};
  }
  const P = kies([0.75, 1.1, 1.5, 2.2, 3], r), h = kies([2, 3, 4, 6, 8], r);
  return {level: 4, soort: 'reken', onderwerp: 'energie', ask: `Een motor neemt ${nl(P, P < 1 ? 2 : 1)} kW op en draait ${h} uur.`, big: 'Hoeveel elektrische energie gebruikt hij?',
    stappen: [{label: 'Energie E', eenheid: 'kWh', antwoord: P * h, hint: 'E = P · t, met P in kW en t in uur.', uitleg: `E = ${nl(P, 2)} × ${h} = ${nl(P * h, 1)} kWh.`}]};
}
function vraagDraaistroomReken(r) {
  const U = kies([400, 690], r);
  return {level: 5, soort: 'reken', onderwerp: 'ster', ask: `Een draaistroommotor zit in ster op een net van ${U} V (spanning tussen twee fasen).`, big: 'Welke spanning staat er op één wikkeling?',
    stappen: [{label: 'Spanning op een wikkeling', eenheid: 'V', antwoord: U / Math.sqrt(3), hint: 'In ster: U wikkeling = U net / √3 (√3 ≈ 1,73).', uitleg: `${U} / √3 = ${nl(U / Math.sqrt(3), 0)} V.`}]};
}

export const LEVELS = [
  {id: 1, title: 'De rechterhandregel', ex: 'vingers B · duim I · palm F', desc: 'Welke kant op werkt de kracht op een stroomdraad in een magneetveld?'},
  {id: 2, title: 'Welke kant draait hij?', ex: 'met of tegen de klok', desc: 'Bepaal de draairichting van de spoel. Wat gebeurt er als je ompoolt?'},
  {id: 3, title: 'Commutator en borstels', ex: 'dode punt · stroom omkeren', desc: 'Hoe de gelijkstroommotor blijft draaien, en waarom de stroom stijgt bij belasting.'},
  {id: 4, title: 'Vermogen en rendement', ex: 'P = U · I · η', desc: 'Reken aan vermogen, stroom, energie en rendement.'},
  {id: 5, title: 'Borstelloos en draaistroom', ex: 'sensor · draaiveld · Y/Δ', desc: 'De borstelloze motor, het draaiveld, ster en driehoek.'},
  {id: 6, title: 'Storingen zoeken', ex: 'wat merk je, wat is er mis?', desc: 'Van verschijnsel naar oorzaak.'},
  {id: 7, title: 'Alles door elkaar', ex: 'kies zelf de aanpak', desc: 'Opgaven uit alle onderdelen.'},
];
export function maakVraag(level, r = Math.random) {
  if (level === 7) level = kies([1, 2, 3, 4, 5, 6], r);
  if (level === 1) return vraagRegel(r);
  if (level === 2) return vraagDraai(r);
  if (level === 4) return vraagReken(r);
  if (level === 5 && r() < 0.25) return vraagDraaistroomReken(r);
  return vraagBank(level, r);
}
