/* De manchetdruk zakt door de drukgolf — één verklarende animatie voor de hulpknoppen in Uitleg (issue #2266).

   Een grafiek met de bloeddruk in de slagader (een golf) en de druk in de manchet (een lijn die langzaam zakt).
   Het stuk van de golf boven de manchetdruk licht op: daar is de slagader open. Het kloppen begint als de top van de golf
   voor het eerst boven de manchetdruk uitkomt, en stopt als de hele golf erboven ligt.

   Gebruik, in de uitleghulp.js van een lab (na `gedeeld/uitleghulp.js`, dat labschil.js al laadt):
     import { manchetAnimatie } from '../manchetdruk.js';
     manchetAnimatie('manchetdruk');
   en in de hulptekst: <div data-uh-anim="manchetdruk"></div>
   Een variant is een instelling, geen kopie:
     manchetAnimatie('manchet-hoog', { model: { instroom: 52, start: 22, einddruk: 10.5, hoog: 23 } });
   `vat` staat met lidwoord, `model` verandert getallen van het rekenmodel. De drukken komen altijd uit `drukken`.

   Geen DOM: `drukken`, `momenten`, `toestand`, `teksten` en `beeld` draaien ook in Node.
   Getest met: node --test bronnen/tests/manchetdruk.test.mjs */
const INKT = '#16233b', ZACHT = '#4f5a6e', BLOED = '#c93a2e', MANCHET = '#2a5a96', BAND = '#7da7d9', KLOP = '#c2410c', LICHT = '#f0b414';   // inkt, bijtekst, bloed, manchet (lijn en band, zoals in het labbeeld), klop, oplichten
const klem = x => Math.max(0, Math.min(1, x));

/** De getallen van het model. Drukken in kPa, tijd van 0 tot 1 (de hele meting).
    slagen: het aantal hartslagen tijdens de meting · systole: het deel van een slag waarin het hart bloed de slagader in perst ·
    instroom: hoe sterk die stoot is · rek: hoe langzaam de druk tussen twee slagen wegzakt (in slagen; de rekbare wand en de weerstand
    van de vaten samen) · start, einddruk: de druk in de manchet aan het begin en aan het eind · begin, eind: wanneer de manchet
    begint en ophoudt met leeglopen · gat: bij welk drukverschil de slagader helemaal open is · laag, hoog: de schaal van de grafiek. */
export const STANDAARD = { slagen: 15, systole: .3, instroom: 43.7, rek: 1.7, start: 18.6, einddruk: 8.7, begin: .04, eind: .87, gat: 2, laag: 8, hoog: 19.5 };
const PER_SLAG = 250;

/** Wat het hart per tijdseenheid de slagader in perst, op tijdstip s (in slagen): een stoot tijdens de systole, daarna niets. */
export function stoot(s, m = STANDAARD) { const u = s - Math.floor(s); return u < m.systole ? m.instroom * Math.sin(Math.PI * u / m.systole) : 0; }
/** Hoe snel de bloeddruk verandert (per slag): wat het hart erbij perst, min wat er door de vaten wegstroomt. */
export const helling = (s, druk, m = STANDAARD) => stoot(s, m) - druk / m.rek;
/** De druk in de manchet: eerst vast, dan gelijkmatig lager, dan weer vast. */
export function manchet(x, m = STANDAARD) { return m.start + (m.einddruk - m.start) * klem((x - m.begin) / (m.eind - m.begin)); }
/** De stroom onder de manchet door. De slagader is alleen open als de bloeddruk hoger is dan de manchetdruk. */
export const stroom = (bloed, band) => Math.max(0, bloed - band);

const tabellen = new Map();
/* Rekent de bloeddruk één keer door, in 250 kleine stappen per slag (middelpuntsmethode). Eerst 60 slagen vooraf, zodat elke slag
   gelijk is aan de vorige. `door` telt op hoeveel bloed er onder de manchet door ging. */
function tabel(m) {
  const sleutel = JSON.stringify(m); if (tabellen.has(sleutel)) return tabellen.get(sleutel);
  const h = 1 / PER_SLAG, n = m.slagen * PER_SLAG, stap = (s, y) => y + h * helling(s + h / 2, y + h / 2 * helling(s, y, m), m);
  let y = 0; for (let i = 0; i < 60 * PER_SLAG; i++) y = stap((i % PER_SLAG) * h, y);
  const bloed = [y], door = [0], open = [], dicht = [];
  for (let i = 0; i < n; i++) {
    bloed.push(stap(i * h, bloed[i]));
    const a = bloed[i] - manchet(i / n, m), b = bloed[i + 1] - manchet((i + 1) / n, m);
    door.push(door[i] + h * (stroom(bloed[i], manchet(i / n, m)) + stroom(bloed[i + 1], manchet((i + 1) / n, m))) / 2);
    if ((a > 0) !== (b > 0)) (b > 0 ? open : dicht).push((i + a / (a - b)) / n);
  }
  const slag = bloed.slice(0, PER_SLAG), T = { bloed, door, open, dicht, n, boven: Math.max(...slag), onder: Math.min(...slag) };
  T.dal = slag.indexOf(T.onder) / PER_SLAG;   // het deel van een slag waarop de bloeddruk het laagst is
  tabellen.set(sleutel, T); return T;
}
const lees = (T, lijst, x) => { const p = klem(x) * T.n, i = Math.min(T.n - 1, Math.floor(p)); return lijst[i] + (lijst[i + 1] - lijst[i]) * (p - i); };

/** Rekenmodel: de bloeddruk en de manchetdruk op tijdstip x (0 tot 1), of de slagader open is, de stroom onder de manchet door
    en wat er tot nu toe doorheen ging. De slagader is open als de bloeddruk hoger is dan de manchetdruk: meer bepaalt het niet. */
export function drukken(x, m = STANDAARD) {
  const T = tabel(m), bloed = lees(T, T.bloed, x), band = manchet(klem(x), m);
  return { bloed, manchet: band, open: bloed > band, stroom: stroom(bloed, band), door: lees(T, T.door, x) };
}
/** De hoogste en de laagste bloeddruk in één slag: de top en het dal van de golf. */
export const golf = (m = STANDAARD) => { const T = tabel(m); return { boven: T.boven, onder: T.onder }; };

/** De momenten die uit het model volgen. `kloppen`: elk tijdstip waarop de slagader openschiet terwijl hij daarvoor dicht was.
    `begin` is de eerste klop. `einde` is het eerste dal van de golf waarin de slagader open blijft: daar blijft de volgende klop weg.
    Elk met het tijdstip x en de manchetdruk die de arts op dat moment afleest. `midden`: de manchetdruk is halverwege die twee. */
export function momenten(m = STANDAARD) {
  const T = tabel(m), op = x => ({ x, druk: manchet(x, m) }), begin = op(T.open[0]);
  const einde = op((Math.floor(T.open[T.open.length - 1] * m.slagen - T.dal) + 1 + T.dal) / m.slagen);
  const half = (begin.druk + einde.druk) / 2;
  return { kloppen: T.open, sluiten: T.dicht, begin, einde, midden: { x: m.begin + (m.eind - m.begin) * (m.start - half) / (m.start - m.einddruk), druk: half } };
}

export const FASEN = 5;
/** De grenzen tussen de vijf fasen komen uit het model: de eerste klop, de manchetdruk halverwege, het eerste dal zonder klop en het moment
    waarop de manchet ophoudt met leeglopen. Bij "minder beweging" toont de leerling x = 0, 0,25, 0,5, 0,75 en 1:
    met de standaardgetallen is dat precies één beeld per fase (de test bewaakt dat). */
export const grenzen = (m = STANDAARD) => { const K = momenten(m); return [K.begin.x, K.midden.x, K.einde.x, m.eind]; };

const model = inst => ({ ...STANDAARD, ...(inst && inst.model) });
/** Wat er op tijdstip t te zien is: de fase, de twee drukken, wat je hoort ('niets' of 'kloppen'), hoeveel kloppen er al waren
    en hoe ver de slagader open is (0 = dicht, 1 = helemaal open). */
export function toestand(t, inst) {
  const m = model(inst), D = drukken(t, m), K = momenten(m);
  return { ...D, fase: grenzen(m).filter(g => t >= g).length, hoor: t >= K.begin.x && t < K.einde.x ? 'kloppen' : 'niets', geklopt: K.kloppen.filter(x => x <= t).length, wijd: klem((D.bloed - D.manchet) / m.gat) };
}

/** Een druk zoals hij in het beeld en in de zinnen staat: één decimaal, met een komma. */
export const kpa = x => x.toFixed(1).replace('.', ',');
const hoofd = s => s[0].toUpperCase() + s.slice(1);
const NAMEN = { vat: 'de slagader' };

/** De vijf vaste zinnen, één per fase. Elk getal komt uit het model: de manchetdruk bij de eerste en bij de laatste klop. */
export function teksten(inst) {
  const I = { ...NAMEN, ...inst }, K = momenten(model(inst)), b = kpa(K.begin.druk), e = kpa(K.einde.druk);
  return [
    `De manchetdruk is hoger dan de top van de golf. De manchet drukt ${I.vat} dicht. Er stroomt geen bloed door: je hoort niets.`,
    `Bij ${b} kPa komt de top van de golf voor het eerst boven de manchetdruk uit. ${hoofd(I.vat)} schiet even open: het kloppen begint.`,
    `De manchetdruk zakt verder. Een steeds groter stuk van de golf komt erboven uit. ${hoofd(I.vat)} is per slag langer open en gaat daarna weer dicht: je hoort kloppen.`,
    `Bij ${e} kPa ligt ook het dal van de golf boven de manchetdruk. ${hoofd(I.vat)} gaat niet meer dicht: het kloppen stopt.`,
    `De manchetdruk is lager dan het dal van de golf. Het bloed stroomt gewoon door: je hoort niets. Afgelezen: ${b} kPa bij het begin en ${e} kPa bij het einde van het kloppen.`
  ];
}

/* Maten van de tekening (viewBox 360 × 292). Boven de grafiek, daaronder de rij met kloppen en de slagader onder de manchet. */
const X0 = 14, X1 = 346, GX0 = 44, GY0 = 40, GY1 = 168, RIJ = 181, AY = 238, VOL = 13, PAD = 200, HALF = 38;
const f1 = x => x.toFixed(1);
/** Plek in de grafiek: tijdstip x (0 tot 1) van links naar rechts, de druk van onder naar boven. */
export const opGrafiek = (x, druk, m = STANDAARD) => [GX0 + (X1 - GX0) * klem(x), GY1 - (GY1 - GY0) * (druk - m.laag) / (m.hoog - m.laag)];
/** Halve hoogte van de slagader op plek px: vol, behalve onder de manchet. Daar is hij zo wijd als het drukverschil toelaat. */
export const halveHoogte = (px, wijd) => { const u = klem(1 - Math.abs(px - PAD) / (HALF + 26)), s = u > .4 ? 1 : (1 - Math.cos(Math.PI * u / .4)) / 2; return VOL * (1 - s) + s * VOL * wijd; };

const lijnen = new Map();
/* De golf als lijn, één keer per instelling: 24 punten per slag. */
function golflijn(m) {
  const sleutel = JSON.stringify(m); if (lijnen.has(sleutel)) return lijnen.get(sleutel);
  const n = m.slagen * 24, d = Array.from({ length: n + 1 }, (_, i) => opGrafiek(i / n, drukken(i / n, m).bloed, m).map(f1).join(' ')).join('L');
  lijnen.set(sleutel, d); return d;
}

/** Tekent het beeld op tijdstip t. Geeft { svg, tekst } terug, zoals gedeeld/uitleghulp.js vraagt. */
export function beeld(t, inst) {
  const I = { ...NAMEN, ...inst }, m = model(inst), S = toestand(t, inst), K = momenten(m), T = tabel(m), P = (x, d) => opGrafiek(x, d, m), nu = P(t, 0)[0];
  let s = `<svg viewBox="0 0 360 292" xmlns="http://www.w3.org/2000/svg" font-family="inherit">`;
  s += `<text data-hoor="${S.hoor}" x="${X0}" y="23" font-size="17" font-weight="700" fill="${INKT}">Je hoort: ${S.hoor}</text>`;
  s += `<text x="${X1}" y="23" text-anchor="end" fill="${MANCHET}"><tspan font-size="14">manchet </tspan><tspan data-druk="manchet" font-size="19" font-weight="700">${kpa(S.manchet)}</tspan><tspan font-size="14"> kPa</tspan></text>`;
  /* de grafiek: assen, daarna het stuk van de golf boven de manchetdruk (tot nu toe), de golf zelf en de lijn van de manchet */
  s += `<path d="M${GX0} ${GY0 - 6}V${GY1}H${X1}" fill="none" stroke="${ZACHT}" stroke-width="1.5"/><text x="4" y="${GY0 + 8}" font-size="14" fill="${ZACHT}">druk</text><text x="${X1}" y="${RIJ + 5}" font-size="14" text-anchor="end" fill="${ZACHT}">tijd →</text>`;
  const tot = Math.round(klem(t) * T.n); let vlak = '', stuk = [];
  const sluit = () => { if (stuk.length > 1) { const onder = stuk.map(i => P(i / T.n, manchet(i / T.n, m)).map(f1).join(' ')).reverse().join('L'); vlak += `M${stuk.map(i => P(i / T.n, T.bloed[i]).map(f1).join(' ')).join('L')}L${onder}z`; } stuk = []; };
  for (let i = 0; i <= tot; i += 2) { if (T.bloed[i] > manchet(i / T.n, m)) stuk.push(i); else sluit(); }
  sluit();
  if (vlak) s += `<path data-boven d="${vlak}" fill="${LICHT}" fill-opacity=".75" stroke="${KLOP}" stroke-width="1.2" stroke-linejoin="round"/>`;
  s += `<path data-golf d="M${golflijn(m)}" fill="none" stroke="${BLOED}" stroke-width="2.2" stroke-linejoin="round"/>`;
  s += `<rect x="${f1(nu)}" y="${GY0 - 6}" width="${f1(X1 - nu + 2)}" height="${GY1 - GY0 + 5}" fill="#fff" fill-opacity=".62"/>`;   // wat nog komt, staat er licht
  const [mx, my] = P(t, S.manchet), [, by] = P(t, S.bloed), lijn = [[0, m.start], [Math.min(t, m.begin), m.start], [Math.min(t, m.eind), manchet(Math.min(t, m.eind), m)], [t, S.manchet]];
  s += `<path data-manchetlijn d="M${lijn.map(([x, d]) => P(x, d).map(f1).join(' ')).join('L')}" fill="none" stroke="${MANCHET}" stroke-width="3" stroke-dasharray="8 4"/>`;
  s += `<line x1="${f1(nu)}" y1="${GY0 - 6}" x2="${f1(nu)}" y2="${GY1}" stroke="${ZACHT}" stroke-width="1.2"/>`;
  s += `<circle data-punt="bloed" cx="${f1(mx)}" cy="${f1(by)}" r="4.5" fill="${BLOED}" stroke="#fff" stroke-width="1.5"/><circle data-punt="manchet" cx="${f1(mx)}" cy="${f1(my)}" r="4.5" fill="${MANCHET}" stroke="#fff" stroke-width="1.5"/>`;
  /* de twee momenten van aflezen, zodra ze voorbij zijn: een rondje op de lijn van de manchet met de druk erbij */
  for (const [k, naam, links] of [['begin', 'begin', false], ['einde', 'einde', true]]) if (t >= K[k].x) {
    const [x, y] = P(K[k].x, K[k].druk);
    s += `<circle data-moment="${k}" cx="${f1(x)}" cy="${f1(y)}" r="6" fill="none" stroke="${INKT}" stroke-width="2.2"/>`;
    s += `<text x="${f1(x + (links ? -9 : 9))}" y="${f1(y + (links ? 22 : -9))}" text-anchor="${links ? 'end' : 'start'}" fill="${INKT}"><tspan font-size="14">${naam} </tspan><tspan data-druk="${k}" font-size="19" font-weight="700">${kpa(K[k].druk)}</tspan><tspan font-size="14"> kPa</tspan></text>`;
  }
  /* de rij met kloppen: één streepje op elk moment dat de slagader openschoot */
  s += `<text x="4" y="${RIJ + 5}" font-size="14" fill="${INKT}">klop</text>`;
  for (const x of K.kloppen) if (x <= t) s += `<rect data-klop x="${f1(P(x, 0)[0] - 2.5)}" y="${RIJ - 8}" width="5" height="16" rx="2" fill="${KLOP}"/>`;
  /* de slagader onder de manchet: vol bloed, en onder de manchet zo wijd als het drukverschil toelaat */
  const bv = [], on = []; for (let x = X0; x <= X1; x += 4) { const r = Math.max(1, halveHoogte(x, S.wijd)); bv.push(`${x} ${f1(AY - r)}`); on.push(`${x} ${f1(AY + r)}`); }
  const r0 = Math.max(1, VOL * S.wijd);
  s += `<text data-vat="${S.open ? 'open' : 'dicht'}" x="${X0}" y="${AY - 31}" font-size="14" font-weight="700" fill="${INKT}">${hoofd(I.vat)} is ${S.open ? 'open' : 'dicht'}</text><text x="${X1}" y="${AY - 31}" font-size="14" text-anchor="end" fill="${INKT}">manchet</text>`;
  s += `<path d="M${X1 - 58} ${AY - 36}H${PAD + HALF - 12}V${AY - VOL - 15}" fill="none" stroke="${ZACHT}" stroke-width="1.2"/>`;
  s += `<path data-vatvorm d="M${bv.join('L')}L${on.reverse().join('L')}z" fill="${BLOED}" fill-opacity=".3"/><path d="M${bv.join('L')}" fill="none" stroke="${BLOED}" stroke-width="2.5"/><path d="M${on.reverse().join('L')}" fill="none" stroke="${BLOED}" stroke-width="2.5"/>`;
  for (const r of [-1, 1]) s += `<rect data-band x="${PAD - HALF}" y="${f1(r < 0 ? AY - VOL - 14 : AY + r0 + 2)}" width="${2 * HALF}" height="${f1(VOL + 12 - r0)}" rx="5" fill="${BAND}" stroke="${MANCHET}" stroke-width="1.5"/>`;
  /* stroming: pijlpunten die alleen opschuiven als er echt bloed onder de manchet door gaat (hun plek volgt uit wat er al doorheen ging) */
  if (S.stroom > 0) for (let j = 0; j < 6; j++) {
    const x = X0 + 10 + (X1 - X0 - 20) * ((S.door * .09 + j / 6) % 1), r = halveHoogte(x, S.wijd); if (r < 5) continue;
    s += `<path data-stroom d="M${f1(x - 3)} ${AY - 4}l5 4l-5 4" fill="none" stroke="${INKT}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`;
  }
  /* legenda */
  s += `<line x1="${X0}" y1="279" x2="${X0 + 16}" y2="279" stroke="${BLOED}" stroke-width="2.5"/><text x="${X0 + 21}" y="284" font-size="14" fill="${INKT}">bloeddruk</text>`;
  s += `<line x1="118" y1="279" x2="136" y2="279" stroke="${MANCHET}" stroke-width="3" stroke-dasharray="8 4"/><text x="141" y="284" font-size="14" fill="${INKT}">manchetdruk</text>`;
  s += `<rect x="238" y="272" width="14" height="14" fill="${LICHT}" fill-opacity=".75" stroke="${KLOP}" stroke-width="1.2"/><text x="257" y="284" font-size="14" fill="${INKT}">${I.vat.replace(/^(de|het) /, '')} open</text>`;
  return { svg: s + '</svg>', tekst: teksten(inst)[S.fase] };
}

/** Registreert de animatie onder een naam, met eventueel andere getallen als instelling. Doet niets buiten de browser
    (of het controlescript), want dan bestaat UitlegHulp niet. */
export function manchetAnimatie(naam, inst) {
  if (typeof window === 'undefined' || !window.UitlegHulp) return;
  window.UitlegHulp.animaties[naam] = {
    duur: 26000, fasen: FASEN,
    naam: 'Een grafiek met de bloeddruk als golf en de manchetdruk als lijn die langzaam zakt. Het stuk van de golf boven de manchetdruk licht op. Eronder een streepje bij elke klop, en de slagader onder de manchet.',
    teken: t => beeld(t, inst)
  };
}
