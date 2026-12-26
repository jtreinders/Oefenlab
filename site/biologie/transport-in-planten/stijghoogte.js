/* Stijghoogte — één verklarende animatie voor de hulpknoppen in Uitleg (issue #2266).

   Twee glazen buisjes in een bak water: een nauw en een wijd. De wand trekt het water omhoog (adhesie en cohesie), het gewicht
   van het water trekt omlaag. Het water stopt waar die twee even groot zijn. In het nauwe buisje is dat hoger dan in het wijde.
   Daarna gaat het beeld naar de schaal van een boom: de maatstreep telt dan in meters en de buisjes zijn bijna niet meer te zien.

   Gebruik, in de uitleghulp.js van het lab (na `gedeeld/uitleghulp.js`, dat labschil.js al laadt):
     import { stijgAnimatie } from './stijghoogte.js';
     stijgAnimatie('stijghoogte');
   en in de hulptekst: <div data-uh-anim="stijghoogte"></div>
   Een variant is een instelling, geen kopie:
     stijgAnimatie('stijghoogte-struik', { model: { nauw: 45, wijd: 180, boom: 20 } });
   `model` verandert getallen van het rekenmodel: de stralen in µm en de hoogte van de boom in m. De hoogtes komen altijd uit
   `stijghoogte`; een instelling waarbij de zinnen of het beeld niet meer kloppen, wordt geweigerd.

   Geen DOM: `omhoog`, `omlaag`, `stijghoogte`, `toestand`, `teksten` en `beeld` draaien ook in Node.
   Getest met: node --test bronnen/tests/stijghoogte.test.mjs */
const INKT = '#16233b', ZACHT = '#4f5a6e', GEWICHT = '#c2410c';
const WATER = '#2f86d6', GLAS = '#8d9bb0', STAM = '#b5854f', KROON = '#6fae4e', KROONRAND = '#3f7d3a';   // water, glas, hout en blad zoals in het labbeeld
const klem = x => Math.max(0, Math.min(1, x)), zacht = u => u * u * (3 - 2 * u), EPS = 1e-9;

/** De getallen van het model. nauw, wijd: de straal van de buisjes in µm · boom: de hoogte van de boom in m ·
    spanning: de oppervlaktespanning van water bij 20 °C in N/m · dichtheid in kg/m³ · g in N/kg · schaal: het eind van de maatstreep in m. */
export const STANDAARD = { nauw: 30, wijd: 150, boom: 30, spanning: .0728, dichtheid: 998, g: 9.81, schaal: .6 };

/** De trek van de wand in N. De wand trekt aan het water langs de hele rand van het buisje: de omtrek maal de oppervlaktespanning.
    (Het glas is schoon: het water ligt vlak tegen de wand aan, zodat de hele trek omhoog wijst.) */
export const omhoog = (r, m = STANDAARD) => 2 * Math.PI * r * 1e-6 * m.spanning;
/** Het gewicht in N van het water dat boven de bak in het buisje staat, bij een hoogte van h meter. */
export const omlaag = (r, h, m = STANDAARD) => m.dichtheid * m.g * Math.PI * (r * 1e-6) ** 2 * h;
/** Hoe ver het gewicht al is, vergeleken met de trek van de wand: 0 = nog geen water in het buisje, 1 = even groot. */
export const verhouding = (r, h, m = STANDAARD) => omlaag(r, h, m) / omhoog(r, m);
/** De stijghoogte in m: de hoogte waarbij het gewicht even groot is als de trek van de wand. */
export const stijghoogte = (r, m = STANDAARD) => 2 * m.spanning / (m.dichtheid * m.g * r * 1e-6);

/** Een hoogte zoals hij in het beeld en in de zinnen staat: hele centimeters, of meters met één decimaal en een komma. */
export const cm = h => String(Math.round(h * 100));
export const meter = h => h.toFixed(1).replace('.', ',');

export const FASEN = 6;
/* De tijdlijn (t van 0 tot 1). Het water stijgt in drie stukken, steeds even snel, en staat daartussen stil.
   PAUZE: hoe ver het water dan is, als deel van de stijghoogte in het nauwe buisje. LOOP: wanneer het stijgt.
   Daarna: ZOOM (het beeld gaat naar de schaal van de boom) en TEKORT (de pijl naar de top van de boom groeit).
   Zo geven de tijden 0, 0,2, 0,4, 0,6, 0,8 en 1 elk een af beeld: dat zijn de beelden bij "minder beweging". */
export const PAUZE = [.1, .4, 1], LOOP = [[.14, .16], [.26, .32], [.42, .54]], ZOOM = [.64, .76], TEKORT = [.86, .94];

/** Hoe ver het water op tijdstip t is, als deel (0 tot 1) van de stijghoogte in het nauwe buisje. */
export function voortgang(t) {
  let s = 0;
  LOOP.forEach(([a, b], i) => { const van = i ? PAUZE[i - 1] : 0; if (t >= b) s = PAUZE[i]; else if (t > a) s = van + (PAUZE[i] - van) * (t - a) / (b - a); });
  return s;
}
/** Het tijdstip waarop het water voor het eerst zo ver is (het omgekeerde van `voortgang`). */
export function tijdVan(s) {
  for (let i = 0; i < LOOP.length; i++) { const van = i ? PAUZE[i - 1] : 0, [a, b] = LOOP[i]; if (s <= PAUZE[i] + EPS) return a + (b - a) * klem((s - van) / (PAUZE[i] - van)); }
  return LOOP[LOOP.length - 1][1];
}

function model(inst) {
  const m = { ...STANDAARD, ...(inst && inst.model) }, hn = stijghoogte(m.nauw, m), hw = stijghoogte(m.wijd, m), fout = z => { throw new Error('stijghoogte: ' + z); };
  if (!(m.nauw > 0 && m.wijd > m.nauw)) fout('het wijde buisje moet wijder zijn dan het nauwe');
  /* het wijde buisje moet klaar zijn tussen de eerste en de tweede stilstand, anders kloppen de zinnen van fase 1 en 2 niet */
  if (!(hw / hn > PAUZE[0] + .05 && hw / hn < PAUZE[1] - .05)) fout('het wijde buisje moet 3 tot 6 keer zo wijd zijn als het nauwe');
  if (!(hn <= m.schaal && hn >= m.schaal / 2)) fout('de stijghoogte in het nauwe buisje moet op de bovenste helft van de maatstreep vallen');
  if (!(m.boom >= 20 * hn && m.boom % 10 === 0)) fout('de boom moet een rond aantal meters hoog zijn en veel hoger dan het water komt');
  return m;
}

/** Rekenmodel op tijdstip t: de hoogte van het water in beide buisjes (in m) en hoe ver het gewicht is, vergeleken met de trek van de wand.
    Het water stijgt zolang de trek van de wand groter is dan het gewicht, en stopt waar ze even groot zijn. */
export function hoogten(t, m = STANDAARD) {
  const hn = stijghoogte(m.nauw, m), hw = stijghoogte(m.wijd, m), front = voortgang(t) * hn, nauw = Math.min(front, hn), wijd = Math.min(front, hw);
  return { nauw, wijd, deel: { nauw: verhouding(m.nauw, nauw, m), wijd: verhouding(m.wijd, wijd, m) }, klaar: { nauw: nauw >= hn - EPS, wijd: wijd >= hw - EPS } };
}

/** De grenzen tussen de zes fasen: het water gaat stijgen, het wijde buisje is klaar (uit het model), het nauwe buisje is klaar,
    het beeld gaat naar de schaal van de boom, de pijl naar de top verschijnt. */
export const grenzen = inst => { const m = model(inst); return [LOOP[0][0], tijdVan(stijghoogte(m.wijd, m) / stijghoogte(m.nauw, m)), LOOP[2][1], ZOOM[0], TEKORT[0]]; };

/** Wat er op tijdstip t te zien is: de fase, de hoogtes, de zoom (0 = buisjes, 1 = boom) en hoe ver de pijl naar de top is (0 tot 1). */
export function toestand(t, inst) {
  const m = model(inst);
  return { ...hoogten(t, m), fase: grenzen(inst).filter(g => t >= g).length, zoom: zacht(klem((t - ZOOM[0]) / (ZOOM[1] - ZOOM[0]))), pijl: zacht(klem((t - TEKORT[0]) / (TEKORT[1] - TEKORT[0]))) };
}

/** De zes vaste zinnen, één per fase. Elk getal komt uit het model. De zinnen noemen een hoogte met haar eigen moment
    ("bij … cm", "stopt bij … cm"), zodat ze waar blijven terwijl het water verder stijgt. */
export function teksten(inst) {
  const m = model(inst), hn = stijghoogte(m.nauw, m), hw = stijghoogte(m.wijd, m);
  return [
    `Twee glazen buisjes staan in een bak water. Het nauwe buisje heeft een straal van ${m.nauw} µm, het wijde een straal van ${m.wijd} µm.`,
    `De wand trekt het water omhoog. Bij ${cm(PAUZE[0] * hn)} cm is het gewicht van het water in beide buisjes nog kleiner dan de trek van de wand. Het water stijgt verder.`,
    `In het wijde buisje stopt het water bij ${cm(hw)} cm. Daar is het gewicht even groot als de trek van de wand. In het nauwe buisje stijgt het water nog.`,
    `In het nauwe buisje stopt het water pas bij ${cm(hn)} cm. Ook daar is het gewicht nu even groot als de trek van de wand.`,
    `Zet er een boom van ${m.boom} m naast. De maatstreep telt nu in meters. De buisjes zijn bijna niet meer te zien.`,
    `Het water kwam ${meter(hn)} m hoog. Tot de top van de boom is het nog ${meter(m.boom - hn)} m. Cohesie en adhesie kunnen dat niet alleen.`
  ];
}

/* Maten van de tekening (viewBox 360 × 264). XR: de maatstreep · XC, Y0: het midden van de bak en het wateroppervlak (hoogte 0) ·
   TOP: het eind van de maatstreep · NAUW, WIJD: de plek van de buisjes ten opzichte van XC · BN: de halve binnenbreedte van het nauwe buisje.
   De buisjes zijn veel breder getekend dan ze zijn, maar hun breedtes verhouden zich als hun stralen. */
export const XR = 44, XC = 160, Y0 = 184, TOP = 34, NAUW = -36, WIJD = 44, BN = 3;
const BALK = { x0: 62, x1: 320, y: { nauw: 228, wijd: 246 }, h: 12 }, PIJLX = 200, BOOMX = 18;   // BOOMX: de boom staat 18 m naast de buisjes
/** Pixels per meter bij een zoom van 0 (de maatstreep loopt tot `schaal`) tot 1 (de maatstreep loopt tot de top van de boom). */
export const pixels = (zoom, m = STANDAARD) => { const p0 = (Y0 - TOP) / m.schaal, p1 = (Y0 - TOP) / m.boom; return p0 * (p1 / p0) ** zoom; };
/** De plek op het scherm van een hoogte in m. */
export const opMaat = (h, zoom, m = STANDAARD) => Y0 - h * pixels(zoom, m);
/** De halve binnenbreedte van een buisje in het beeld. */
export const halveBreedte = (r, m = STANDAARD) => BN * r / m.nauw;
/** Hoe breed de balk "gewicht" is gevuld: recht evenredig met het gewicht, vol als het gewicht even groot is als de trek van de wand. */
export const balkBreedte = deel => (BALK.x1 - BALK.x0) * klem(deel);
const f1 = x => x.toFixed(1), f3 = x => x.toFixed(3);

/** Tekent het beeld op tijdstip t. Geeft { svg, tekst } terug, zoals gedeeld/uitleghulp.js vraagt. */
export function beeld(t, inst) {
  const m = model(inst), S = toestand(t, inst), z = S.zoom, pp = pixels(z, m), p0 = pixels(0, m), k = pp / p0, hn = stijghoogte(m.nauw, m);
  const dichtbij = klem(1 - z * 3), ver = klem(z * 3 - 2);   // wat alleen bij de buisjes hoort, en wat alleen bij de boom hoort
  let s = `<svg viewBox="0 0 360 264" xmlns="http://www.w3.org/2000/svg" font-family="inherit">`;

  /* de maatstreep: in centimeters bij de buisjes, in meters zodra het beeld naar de boom gaat */
  const eenheid = z > 0 ? 'm' : 'cm', stap = z > 0 ? 5 : .1, tot = z > 0 ? m.boom : m.schaal;
  s += `<text data-eenheid="${eenheid}" x="${XR}" y="22" font-size="15" font-weight="700" text-anchor="middle" fill="${INKT}">${eenheid}</text>`;
  s += `<line x1="${XR}" y1="${TOP}" x2="${XR}" y2="${Y0}" stroke="${INKT}" stroke-width="2"/>`;
  for (let i = 0; i * stap <= tot + EPS; i++) {
    const h = i * stap, y = opMaat(h, z, m), groot = i % 2 === 0; if (y < TOP - .5) break;
    s += `<line x1="${XR - (groot ? 8 : 5)}" y1="${f1(y)}" x2="${XR}" y2="${f1(y)}" stroke="${INKT}" stroke-width="${groot ? 2 : 1.2}"/>`;
    if (groot) s += `<text data-maat="${f1(y)}" x="${XR - 11}" y="${f1(y + 5)}" font-size="14" text-anchor="end" fill="${INKT}">${z > 0 ? h : cm(h)}</text>`;
  }

  /* de bak en de twee buisjes, op schaal van de maatstreep (krimpen mee als het beeld naar de boom gaat) */
  s += `<g data-proef transform="translate(${XC} ${Y0}) scale(${f3(k)})">`;
  s += `<rect x="-78" y="0" width="166" height="18" fill="${WATER}" fill-opacity=".35"/>`;
  for (const [naam, x] of [['nauw', NAUW], ['wijd', WIJD]]) {
    const b = halveBreedte(m[naam], m), y = -S[naam] * p0, c = Math.min(3, b * .6);   // c: het water kruipt langs de wand iets omhoog
    s += `<path data-water="${naam}" d="M${f1(x - b)} 12L${f1(x - b)} ${f1(y - c)}Q${x} ${f1(y + c)} ${f1(x + b)} ${f1(y - c)}L${f1(x + b)} 12z" fill="${WATER}"/>`;
    for (const r of [-1, 1]) s += `<line data-glas="${naam}" x1="${f1(x + r * (b + 1.5))}" y1="-158" x2="${f1(x + r * (b + 1.5))}" y2="12" stroke="${GLAS}" stroke-width="3"/>`;
  }
  s += `<path d="M-78 -10V18H88V-10" fill="none" stroke="${INKT}" stroke-width="2.5" stroke-linejoin="round"/></g>`;

  if (dichtbij > 0) {
    s += `<g data-dichtbij opacity="${f3(dichtbij)}">`;
    for (const [naam, x, anker] of [['nauw', NAUW, 'end'], ['wijd', WIJD, 'start']]) {
      const b = halveBreedte(m[naam], m), tx = XC + x + (anker === 'end' ? -1 : 1) * (b + 11), ty = Math.min(Y0 - 14, opMaat(S[naam], 0, m) + 6);
      s += `<text x="${XC + x}" y="22" font-size="15" text-anchor="middle" fill="${INKT}">${naam}</text>`;
      /* de hoogte staat naast het buisje, op de hoogte van het water */
      s += `<text x="${f1(tx)}" y="${f1(ty)}" text-anchor="${anker}" fill="${INKT}"><tspan data-hoogte="${naam}" font-size="19" font-weight="700">${cm(S[naam])}</tspan><tspan font-size="14"> cm</tspan></text>`;
      /* de balk: het gewicht van het water, vergeleken met de trek van de wand (de streep rechts). Vol = even groot: het water stopt. */
      const by = BALK.y[naam];
      s += `<text x="14" y="${by + 11}" font-size="14" fill="${INKT}">${naam}</text>`;
      s += `<rect x="${BALK.x0}" y="${by}" width="${BALK.x1 - BALK.x0}" height="${BALK.h}" fill="#fff" stroke="${ZACHT}" stroke-width="1.2"/>`;
      s += `<rect data-balk="${naam}" x="${BALK.x0}" y="${by}" width="${f1(balkBreedte(S.deel[naam]))}" height="${BALK.h}" fill="${GEWICHT}"/>`;
      if (S.klaar[naam]) s += `<text data-gelijk="${naam}" x="${BALK.x1 + 16}" y="${by + 12}" font-size="17" font-weight="700" text-anchor="middle" fill="${INKT}">=</text>`;
    }
    s += `<text x="${BALK.x0}" y="219" font-size="14" fill="${INKT}">gewicht van het water</text><text x="${BALK.x1 + 4}" y="219" font-size="14" text-anchor="end" fill="${INKT}">trek van de wand</text>`;
    s += `<line x1="${BALK.x1}" y1="223" x2="${BALK.x1}" y2="${BALK.y.wijd + BALK.h + 3}" stroke="${INKT}" stroke-width="3"/></g>`;
  }

  if (z > 0) {
    /* de boom, op dezelfde schaal als de maatstreep: zijn top staat op de hoogte `boom` */
    const bx = XC + BOOMX * pp, top = opMaat(m.boom, z, m);
    s += `<line x1="${XR}" y1="${Y0}" x2="346" y2="${Y0}" stroke="${ZACHT}" stroke-width="2" opacity="${f3(klem(z * 3))}"/>`;
    s += `<rect x="${f1(bx - .45 * pp)}" y="${f1(opMaat(m.boom * .55, z, m))}" width="${f1(.9 * pp)}" height="${f1(m.boom * .55 * pp)}" fill="${STAM}"/>`;
    s += `<ellipse data-kroon="${f1(top)}" cx="${f1(bx)}" cy="${f1(opMaat(m.boom * .68, z, m))}" rx="${f1(m.boom * .23 * pp)}" ry="${f1(m.boom * .32 * pp)}" fill="${KROON}" stroke="${KROONRAND}" stroke-width="2"/>`;
  }
  if (ver > 0) {
    s += `<g data-ver opacity="${f3(ver)}"><text x="${f1(XC + BOOMX * pixels(1, m))}" y="22" font-size="15" text-anchor="middle" fill="${INKT}">boom</text>`;
    /* de buisjes zijn nu een paar pixels hoog: een streepje water met een bijschrift */
    s += `<rect data-streep x="${XC - 2}" y="${f1(opMaat(hn, z, m))}" width="4" height="${f1(hn * pp)}" fill="${WATER}"/>`;
    s += `<line x1="${XC}" y1="${Y0 + 5}" x2="${XC}" y2="${Y0 + 13}" stroke="${ZACHT}" stroke-width="1.5"/><text x="${XC}" y="${Y0 + 29}" font-size="15" text-anchor="middle" fill="${INKT}">de buisjes</text>`;
    s += `<text x="${XC}" y="${Y0 + 52}" text-anchor="middle" fill="${INKT}"><tspan font-size="14">water tot </tspan><tspan data-tot font-size="19" font-weight="700">${meter(hn)}</tspan><tspan font-size="14"> m</tspan></text></g>`;
  }
  if (S.pijl > 0) {
    /* wat er nog ontbreekt: een pijl van het water in het nauwe buisje naar de top van de boom */
    const van = opMaat(hn, 1, m), naar = opMaat(hn + S.pijl * (m.boom - hn), 1, m), top = opMaat(m.boom, 1, m);
    s += `<line x1="${XR}" y1="${f1(top)}" x2="${f1(XC + BOOMX * pixels(1, m))}" y2="${f1(top)}" stroke="${ZACHT}" stroke-width="1.5" stroke-dasharray="5 4" opacity="${f3(S.pijl)}"/>`;
    s += `<line data-pijl x1="${PIJLX}" y1="${f1(van)}" x2="${PIJLX}" y2="${f1(naar + 9)}" stroke="${GEWICHT}" stroke-width="3"/><path d="M${PIJLX} ${f1(naar)}l-7 10h14z" fill="${GEWICHT}"/>`;
    s += `<g opacity="${f3(S.pijl)}"><text x="${PIJLX - 10}" y="98" font-size="15" text-anchor="end" fill="${INKT}">nog te gaan</text>`;
    s += `<text x="${PIJLX - 10}" y="122" text-anchor="end" fill="${INKT}"><tspan data-tekort font-size="19" font-weight="700">${meter(m.boom - hn)}</tspan><tspan font-size="14"> m</tspan></text></g>`;
  }
  return { svg: s + '</svg>', tekst: teksten(inst)[S.fase] };
}

/** Registreert de animatie onder een naam, eventueel met andere getallen als instelling. Doet niets buiten de browser
    (of het controlescript), want dan bestaat UitlegHulp niet. */
export function stijgAnimatie(naam, inst) {
  model(inst);   // een instelling die niet past, wordt hier al geweigerd
  if (typeof window === 'undefined' || !window.UitlegHulp) return;
  window.UitlegHulp.animaties[naam] = {
    duur: 28000, fasen: FASEN,
    naam: 'Twee glazen buisjes in een bak water, een nauw en een wijd, naast een maatstreep. Het water stijgt in het nauwe buisje hoger dan in het wijde. Daarna staat er een boom naast, die veel hoger is.',
    teken: t => beeld(t, inst)
  };
}
