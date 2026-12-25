/* De klepregel — één verklarende animatie voor de hulpknoppen in Uitleg (issue #2266).

   Twee drukmeters aan weerszijden van één klep. De klep klapt om zodra de wijzers elkaar passeren:
   hij gaat open als de druk ervóór hoger wordt dan erachter, en slaat dicht als hij weer lager wordt.

   Gebruik, in de uitleghulp.js van een lab (na `gedeeld/uitleghulp.js`, dat labschil.js al laadt):
     import { klepAnimatie } from '../klepregel.js';
     klepAnimatie('klepregel');
   en in de hulptekst: <div data-uh-anim="klepregel"></div>
   Een variant is een instelling, geen kopie:
     klepAnimatie('klep-ader', { voor: 'onder de klep', achter: 'boven de klep', klep: 'de aderklep', model: { top: 6, achter0: 3 } });
   `voor` en `achter` zijn de namen van de twee ruimtes (zo dat "De druk <voor> is …" een goede zin is), `klep` en `vloeistof`
   staan met lidwoord, `model` verandert getallen van het rekenmodel. De drukken komen altijd uit `drukken`.

   Geen DOM: `drukken`, `momenten`, `toestand`, `teksten` en `beeld` draaien ook in Node.
   Getest met: node --test bronnen/tests/klepregel.test.mjs */
const INKT = '#16233b', ZACHT = '#4f5a6e', BLOED = '#c93a2e', DUW = '#c2410c';   // inkt, bijtekst, bloed (zoals in het labbeeld), duwpijl
const klem = x => Math.max(0, Math.min(1, x));

/** De getallen van het model. Drukken in kPa, tijd van 0 tot 1 (één keer open en één keer dicht).
    laag, top: de druk vóór de klep in rust en op het hoogste punt · begin, piek, eind: wanneer die druk gaat stijgen, het hoogst is
    en weer in rust is · achter0: de druk achter de klep aan het begin · volg: hoe snel de druk achter de klep bijtrekt als de klep
    open is · lek: hoe langzaam de vloeistof achter de klep wegstroomt · max: het eind van de schaal op de meters. */
export const STANDAARD = { laag: 1, top: 15, begin: .06, piek: .55, eind: .94, achter0: 9, volg: .15, lek: 1.2, max: 20 };
const STAPPEN = 4000;

/** De druk vóór de klep: de ruimte wordt samengeknepen en ontspant weer (een vloeiende heuvel). Dit is de aandrijving van het model. */
export function voorDruk(x, m = STANDAARD) {
  if (x <= m.begin || x >= m.eind) return m.laag;
  const u = x < m.piek ? (x - m.begin) / (m.piek - m.begin) : (m.eind - x) / (m.eind - m.piek);
  return m.laag + (m.top - m.laag) * (1 - Math.cos(Math.PI * u)) / 2;
}
/** De stroom door de klep. De klep laat maar één kant door: alleen als de druk ervóór hoger is, in verhouding tot het verschil. */
export const stroom = (voor, achter, m = STANDAARD) => Math.max(0, voor - achter) / m.volg;
/** Hoe snel de druk achter de klep verandert: wat er door de klep bij komt, min wat er verderop wegstroomt. */
export const helling = (voor, achter, m = STANDAARD) => stroom(voor, achter, m) - achter / m.lek;

const tabellen = new Map();
/* Rekent de druk achter de klep één keer door, in 4000 kleine stappen (middelpuntsmethode). `door` telt op hoeveel er door de klep ging. */
function tabel(m) {
  const sleutel = JSON.stringify(m); if (tabellen.has(sleutel)) return tabellen.get(sleutel);
  const h = 1 / STAPPEN, achter = [m.achter0], door = [0];
  for (let i = 0; i < STAPPEN; i++) {
    const x = i * h, y = achter[i], half = y + h / 2 * helling(voorDruk(x, m), y, m), vm = voorDruk(x + h / 2, m);
    achter.push(y + h * helling(vm, half, m)); door.push(door[i] + h * stroom(vm, half, m));
  }
  const T = { achter, door }; tabellen.set(sleutel, T); return T;
}
const lees = (lijst, x) => { const p = klem(x) * STAPPEN, i = Math.min(STAPPEN - 1, Math.floor(p)); return lijst[i] + (lijst[i + 1] - lijst[i]) * (p - i); };

/** Rekenmodel: de twee drukken op tijdstip x (0 tot 1), de stroom door de klep en wat er tot nu toe doorheen ging.
    De klep is open als de druk ervóór hoger is dan erachter. Dat is de klepregel, en het enige wat de klep bepaalt. */
export function drukken(x, m = STANDAARD) {
  const T = tabel(m), voor = voorDruk(klem(x), m), achter = lees(T.achter, x);
  return { voor, achter, open: voor > achter, stroom: stroom(voor, achter, m), door: lees(T.door, x) };
}

/** De twee momenten waarop de wijzers elkaar passeren: { open, dicht }, elk met het tijdstip x en de druk op dat moment. */
export function momenten(m = STANDAARD) {
  const T = tabel(m), d = i => voorDruk(i / STAPPEN, m) - T.achter[i], uit = {};
  for (let i = 1; i <= STAPPEN; i++) {
    const a = d(i - 1), b = d(i); if ((a > 0) === (b > 0)) continue;
    const x = (i - 1 + a / (a - b)) / STAPPEN, naam = b > 0 ? 'open' : 'dicht';
    if (!uit[naam]) uit[naam] = { x, druk: lees(T.achter, x) };
  }
  return uit;
}

export const FASEN = 6;
/** De grenzen tussen de zes fasen komen uit het model: de druk gaat stijgen, de klep gaat open, de druk is het hoogst,
    de klep slaat dicht, de druk is terug in rust. Bij "minder beweging" toont de leerling x = 0, 0,2, 0,4, 0,6, 0,8 en 1:
    met de standaardgetallen is dat precies één beeld per fase (de test bewaakt dat). */
export const grenzen = (m = STANDAARD) => { const k = momenten(m); return [m.begin, k.open.x, m.piek, k.dicht.x, m.eind]; };

const model = inst => ({ ...STANDAARD, ...(inst && inst.model) });
/** Wat er op tijdstip t te zien is: de fase, de twee drukken en de stand van de klep (0 = dicht, 1 = open).
    De klep klapt om binnen een verschil van 0,4 kPa: zo snel dat het samenvalt met het passeren van de wijzers. */
export function toestand(t, inst) {
  const m = model(inst), D = drukken(t, m);
  return { ...D, fase: grenzen(m).filter(g => t >= g).length, klep: klem((D.voor - D.achter) / .4) };
}

/** Een druk zoals hij in het beeld en in de zinnen staat: één decimaal, met een komma. */
export const kpa = x => x.toFixed(1).replace('.', ',');
const hoofd = s => s[0].toUpperCase() + s.slice(1);
const NAMEN = { voor: 'vóór de klep', achter: 'achter de klep', klep: 'de klep', vloeistof: 'het bloed' };

/** De zes vaste zinnen, één per fase. Elk getal komt uit het model: de drukken op het stilstaande beeld van die fase
    en de druk waarbij de wijzers elkaar passeren. */
export function teksten(inst) {
  const I = { ...NAMEN, ...inst }, m = model(inst), K = momenten(m), S = Array.from({ length: FASEN }, (_, i) => drukken(i / (FASEN - 1), m));
  const paar = i => `${kpa(S[i].voor)} tegen ${kpa(S[i].achter)} kPa`;
  return [
    `De druk ${I.voor} is ${kpa(S[0].voor)} kPa. ${hoofd(I.achter)} is het ${kpa(S[0].achter)} kPa. Daar is de druk hoger: ${I.vloeistof} duwt ${I.klep} dicht.`,
    `De druk ${I.voor} stijgt, maar is nog lager dan ${I.achter}: ${paar(1)}. ${hoofd(I.klep)} blijft dicht.`,
    `Bij ${kpa(K.open.druk)} kPa passeren de wijzers elkaar. Nu is de druk ${I.voor} hoger: ${paar(2)}. ${hoofd(I.vloeistof)} duwt ${I.klep} open en stroomt erdoor.`,
    `De druk ${I.voor} daalt al, maar is nog hoger dan ${I.achter}: ${paar(3)}. ${hoofd(I.klep)} blijft open.`,
    `Bij ${kpa(K.dicht.druk)} kPa passeren de wijzers elkaar opnieuw. Nu is de druk ${I.voor} lager: ${paar(4)}. ${hoofd(I.vloeistof)} wil terug en duwt ${I.klep} dicht.`,
    `De druk ${I.voor} is terug op ${kpa(S[5].voor)} kPa. ${hoofd(I.achter)} is het nog ${kpa(S[5].achter)} kPa. ${hoofd(I.klep)} blijft dicht tot de druk ${I.voor} weer hoger is.`
  ];
}

/* Maten van de tekening (viewBox 360 × 242). De buis is links en rechts open: daar stroomt de vloeistof in en uit. */
const X0 = 14, X1 = 346, MIDX = 180, CY = 122, R = 56, BUIS = 166, H = 42, MIDY = BUIS + H / 2, SCHARNIER = 176;
const METER = { voor: 96, achter: 264 };

/** Plek op de schaal van een meter: 0 staat links, het eind van de schaal rechts. */
export const opSchaal = (druk, straal, cx, m = STANDAARD) => { const a = Math.PI * (1 - klem(druk / m.max)); return [cx + straal * Math.cos(a), CY - straal * Math.sin(a)]; };
const f1 = x => x.toFixed(1);

/** Tekent het beeld op tijdstip t. Geeft { svg, tekst } terug, zoals gedeeld/uitleghulp.js vraagt. */
export function beeld(t, inst) {
  const I = { ...NAMEN, ...inst }, m = model(inst), S = toestand(t, inst), verschil = S.voor - S.achter, open = S.open;
  let s = `<svg viewBox="0 0 360 242" xmlns="http://www.w3.org/2000/svg" font-family="inherit">`;
  s += `<text data-klep="${open ? 'open' : 'dicht'}" x="${X0}" y="22" font-size="17" font-weight="700" fill="${INKT}">${hoofd(I.klep)} is ${open ? 'open' : 'dicht'}</text>`;
  /* de twee drukmeters: dezelfde schaal, een wijzer voor de eigen druk en op de rand een merkje voor de druk aan de andere kant */
  for (const [k, ander] of [['voor', 'achter'], ['achter', 'voor']]) {
    const cx = METER[k], p = (d, r) => opSchaal(d, r, cx, m).map(f1).join(' ');
    s += `<text x="${cx}" y="46" font-size="15" text-anchor="middle" fill="${INKT}">${I[k]}</text>`;
    s += `<path d="M${cx - R} ${CY}A${R} ${R} 0 0 1 ${cx + R} ${CY}z" fill="#fff" stroke="${INKT}" stroke-width="2.5" stroke-linejoin="round"/>`;
    for (let d = 0; d <= m.max; d += m.max / 20) { const lang = Math.round(d / (m.max / 20)) % 5 === 0; s += `<path d="M${p(d, R - (lang ? 11 : 6))}L${p(d, R - 2)}" stroke="${lang ? INKT : ZACHT}" stroke-width="${lang ? 2 : 1.2}"/>`; }
    const [mx, my] = opSchaal(S[ander], R + 3, cx, m), [bx, by] = opSchaal(S[ander], R + 14, cx, m), dx = (by - my) * .55, dy = (mx - bx) * .55;
    s += `<path data-merk="${k}" d="M${f1(mx)} ${f1(my)}L${f1(bx + dx)} ${f1(by + dy)}L${f1(bx - dx)} ${f1(by - dy)}z" fill="${ZACHT}" stroke="${ZACHT}" stroke-width="1.2" stroke-linejoin="round"/>`;
    s += `<path data-wijzer="${k}" d="M${cx} ${CY}L${p(S[k], R - 9)}" stroke="${BLOED}" stroke-width="3.5" stroke-linecap="round"/><circle cx="${cx}" cy="${CY}" r="5" fill="${INKT}"/>`;
    s += `<text x="${cx}" y="${CY + 25}" text-anchor="middle" fill="${INKT}"><tspan data-druk="${k}" font-size="19" font-weight="700">${kpa(S[k])}</tspan><tspan font-size="14"> kPa</tspan></text>`;
  }
  /* tussen de meters: is de druk ervóór lager of hoger? */
  s += `<text data-teken x="${MIDX}" y="${CY + 26}" font-size="22" font-weight="700" text-anchor="middle" fill="${DUW}">${verschil > 0 ? '&gt;' : '&lt;'}</text>`;
  /* de buis met de klep: hoe hoger de druk, hoe voller de kleur (het getal staat er altijd bij) */
  s += `<rect x="${X0}" y="${BUIS}" width="${MIDX - X0}" height="${H}" fill="${BLOED}" fill-opacity="${(.08 + S.voor / m.max * .42).toFixed(3)}"/>`;
  s += `<rect x="${MIDX}" y="${BUIS}" width="${X1 - MIDX}" height="${H}" fill="${BLOED}" fill-opacity="${(.08 + S.achter / m.max * .42).toFixed(3)}"/>`;
  s += `<line x1="${X0}" y1="${BUIS}" x2="${X1}" y2="${BUIS}" stroke="${INKT}" stroke-width="2.5"/><line x1="${X0}" y1="${BUIS + H}" x2="${X1}" y2="${BUIS + H}" stroke="${INKT}" stroke-width="2.5"/>`;
  /* stroming: pijlpunten die alleen opschuiven als er echt iets door de klep gaat (hun plek volgt uit wat er al doorheen ging) */
  if (S.stroom > 0) for (const y of [MIDY - 11, MIDY + 11]) for (let j = 0; j < 4; j++) {
    const x = X0 + 12 + (X1 - X0 - 24) * ((S.door * .7 + j / 4 + (y > MIDY ? .125 : 0)) % 1);
    s += `<path data-stroom d="M${f1(x - 4)} ${y - 5}l6 5l-6 5" fill="none" stroke="${ZACHT}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`;
  }
  /* de klep: twee slippen die vastzitten aan de wand. Dicht raken de punten elkaar, open liggen ze langs de wand. */
  const tipX = SCHARNIER + 14 + 14 * S.klep, uit = 19 - 15 * S.klep;
  for (const r of [-1, 1]) s += `<path data-slip d="M${SCHARNIER} ${MIDY + r * H / 2}L${f1(tipX)} ${f1(MIDY + r * (H / 2 - uit))}" stroke="${INKT}" stroke-width="4.5" stroke-linecap="round"/>`;
  /* de duwpijl: van de kant met de hoogste druk naar de klep, dikker bij een groter verschil */
  if (Math.abs(verschil) >= .05) {
    const r = verschil > 0 ? 1 : -1, x0 = verschil > 0 ? 126 : 244, x1 = x0 + 30 * r, dik = (2 + Math.abs(verschil) / 2.5).toFixed(1);
    s += `<g data-duw="${verschil > 0 ? 'open' : 'dicht'}"><line x1="${x0}" y1="${MIDY}" x2="${x1}" y2="${MIDY}" stroke="${DUW}" stroke-width="${dik}"/><path d="M${x1 + 10 * r} ${MIDY}l${-10 * r} -7v14z" fill="${DUW}"/></g>`;
  }
  /* legenda */
  s += `<line x1="${X0}" y1="230" x2="${X0 + 12}" y2="230" stroke="${DUW}" stroke-width="3"/><path d="M${X0 + 20} 230l-8 -5v10z" fill="${DUW}"/><text x="${X0 + 27}" y="235" font-size="14" fill="${INKT}">${I.vloeistof} duwt</text>`;
  s += `<path d="M${MIDX + 30} 236l-6 -11h12z" fill="${ZACHT}" stroke="${ZACHT}" stroke-width="1.2" stroke-linejoin="round"/><text x="${MIDX + 42}" y="235" font-size="14" fill="${INKT}">druk andere kant</text>`;
  return { svg: s + '</svg>', tekst: teksten(inst)[S.fase] };
}

/** Registreert de animatie onder een naam, met de namen en eventueel andere getallen als instelling. Doet niets buiten de browser
    (of het controlescript), want dan bestaat UitlegHulp niet. */
export function klepAnimatie(naam, inst) {
  if (typeof window === 'undefined' || !window.UitlegHulp) return;
  window.UitlegHulp.animaties[naam] = {
    duur: 22000, fasen: FASEN,
    naam: 'Twee drukmeters aan weerszijden van één klep in een buis. De klep klapt om zodra de wijzers elkaar passeren: eerst gaat hij open, daarna slaat hij dicht.',
    teken: t => beeld(t, inst)
  };
}
