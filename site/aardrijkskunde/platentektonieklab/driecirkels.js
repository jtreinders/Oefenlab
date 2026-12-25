/* Drie cirkels — één verklarende animatie voor de hulpknoppen in Uitleg (issue #2266).

   Drie meetstations op een kaart hebben dezelfde aardbeving gemeten. Rond elk station groeit een cirkel tot de afstand
   die bij zijn tijdsverschil tussen P- en S-golf hoort. Twee cirkels laten twee plekken over, de derde wijst er één aan.

   Gebruik, in de uitleghulp.js van het lab (na `gedeeld/uitleghulp.js`, dat app.js al laadt):
     import { cirkelAnimatie } from './driecirkels.js';
     cirkelAnimatie('drie-cirkels');
   en in de hulptekst: <div data-uh-anim="drie-cirkels"></div>
   Een variant is een instelling, geen kopie:
     cirkelAnimatie('drie-cirkels-ver', { model: { bron: [200, 150], stations: [vanaf('K', [200, 150], 84, 200, 90), …], breedte: 420 } });
   `model.bron` is de plek van de beving, `model.stations` de plekken van de stations (in km op de kaart, x naar het oosten,
   y naar het noorden), `model.breedte` de breedte van de kaart in km. De afstanden worden nergens ingevuld: ze volgen uit
   de aankomsttijden van de golven, met de golfsnelheden van het lab (model.js).

   Geen DOM: `metingen`, `kruispunten`, `plek`, `toestand`, `teksten` en `beeld` draaien ook in Node.
   Getest met: node --test bronnen/platentektonieklab/tests/driecirkels.test.mjs */
import { waveSpeeds } from './model.js';

const INKT = '#263d4c', ZACHT = '#4f5a6e', LAND = '#eef5f7', STATION = '#faf4e1';   // inkt, achtergrond en station zoals in het labbeeld
const CIRKEL = '#6d463b', KRUIS = '#8e2d20';                                        // afstandscirkel (geen golfkleur) en snijpunt
const klem = x => Math.max(0, Math.min(1, x));

/** Een station op een gekozen afstand (km) en richting (graden, 0 = oost, 90 = noord) van een punt. `wijs` is de richting
    waarin de straal van de cirkel wordt getekend. Handig om ronde getallen te krijgen; het model rekent daarna gewoon met x en y. */
export const vanaf = (naam, [x, y], afstand, graden, wijs) =>
  ({ naam, x: x + afstand * Math.cos(graden * Math.PI / 180), y: y + afstand * Math.sin(graden * Math.PI / 180), wijs });

const BRON = [170, 222];
/** De getallen van het model: de plek van de beving, drie stations en de breedte van de kaart, alles in km. */
export const STANDAARD = {
  bron: BRON,
  stations: [vanaf('A', BRON, 63, 185, 250), vanaf('B', BRON, 105, 250, 300), vanaf('C', BRON, 147, 330, 20)],
  breedte: 460
};

/* ---------- rekenmodel ---------- */
/** Vooruit: een golf vertrekt bij de bron en komt na afstand : snelheid aan. Het station meet alleen het verschil. */
export function aankomst(afstand) {
  const p = afstand / waveSpeeds.p, s = afstand / waveSpeeds.s;
  return { p, s, verschil: s - p };
}
/** Terug: elke kilometer loopt de S-golf 1/vS − 1/vP seconde verder achter. Het tijdsverschil gedeeld daardoor is de afstand. */
export const afstandUit = verschil => verschil / (1 / waveSpeeds.s - 1 / waveSpeeds.p);

/** Wat elk station meet en wat het daaruit afleidt. `afstand` is de echte afstand tot de bron (die kent het station niet),
    `straal` de afstand die het station uitrekent uit zijn tijdsverschil. Meer dan die straal weet de tekening niet. */
export function metingen(m = STANDAARD) {
  return m.stations.map(s => {
    const afstand = Math.hypot(s.x - m.bron[0], s.y - m.bron[1]), a = aankomst(afstand);
    return { ...s, afstand, ...a, straal: afstandUit(a.verschil) };
  });
}

/** De twee snijpunten van twee cirkels ({ x, y, straal }); leeg als ze elkaar niet snijden. */
export function kruispunten(a, b) {
  const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy);
  if (!d || d > a.straal + b.straal || d < Math.abs(a.straal - b.straal)) return [];
  const langs = (d * d + a.straal * a.straal - b.straal * b.straal) / (2 * d), dwars = Math.sqrt(Math.max(0, a.straal * a.straal - langs * langs));
  const mx = a.x + dx * langs / d, my = a.y + dy * langs / d;
  return [[mx - dy * dwars / d, my + dx * dwars / d], [mx + dy * dwars / d, my - dx * dwars / d]];
}
/** De plek die de drie cirkels samen aanwijzen. Gebruikt alleen de plekken van de stations en hun stralen, niet de bron.
    Geeft { plek, ander, mis }: het snijpunt van de eerste twee cirkels waar ook de derde doorheen gaat, het andere snijpunt,
    en hoeveel km de derde cirkel dat andere snijpunt mist. */
export function plek(M) {
  const naast = p => Math.abs(Math.hypot(p[0] - M[2].x, p[1] - M[2].y) - M[2].straal);
  const [goed, ander] = kruispunten(M[0], M[1]).sort((p, q) => naast(p) - naast(q));
  return { plek: goed, ander, mis: naast(ander), rest: naast(goed) };
}

/* ---------- tijdlijn ---------- */
export const FASEN = 5;
/** Vijf fasen: de metingen · cirkel 1 · cirkel 2 (twee plekken) · cirkel 3 · de ene plek. Elke fase begint met beweging en
    staat daarna stil. Bij "minder beweging" toont de leerling t = 0, 0,25, 0,5, 0,75 en 1: elk valt in de stilstand van een eigen fase. */
export const GRENS = [.06, .3, .55, .8];
/** Het deel van de tijd dat de grootste cirkel nodig heeft om te groeien. Alle cirkels groeien even snel (in km per tijd). */
export const GROEI = .16;

const model = inst => ({ ...STANDAARD, ...(inst && inst.model) });
/** Wat er op tijdstip t te zien is: de fase, per station de straal van zijn cirkel op dit moment, of de twee snijpunten
    al in beeld zijn (zodra de tweede cirkel af is) en of de plek is aangewezen (laatste fase). */
export function toestand(t, inst) {
  const m = model(inst), M = metingen(m), snel = Math.max(...M.map(s => s.straal)) / GROEI;
  const cirkels = M.map((s, i) => { const straal = Math.min(s.straal, Math.max(0, t - GRENS[i]) * snel); return { ...s, nu: straal, bezig: t >= GRENS[i], klaar: straal >= s.straal }; });
  return { fase: GRENS.filter(g => t >= g).length, cirkels, snijpunten: cirkels[1].klaar, gevonden: t >= GRENS[3], ...plek(M) };
}

/** Getallen zoals ze in het beeld en in de zinnen staan: seconden met één decimaal en een komma, kilometers heel. */
export const sec = x => x.toFixed(1).replace('.', ',');
export const km = x => String(Math.round(x));

/** De vijf vaste zinnen, één per fase. Elk getal komt uit het model. */
export function teksten(inst) {
  const M = metingen(model(inst)), [a, b, c] = M, meet = s => `Station ${s.naam} mat ${sec(s.verschil)} s verschil`;
  return [
    `Drie stations maten dezelfde aardbeving. Elk station kent alleen zijn eigen tijdsverschil tussen de P-golf en de S-golf.`,
    `${meet(a)}. Dat hoort bij ${km(a.straal)} km. De bron ligt ergens op deze cirkel. De richting weet station ${a.naam} niet.`,
    `${meet(b)}. Dat hoort bij ${km(b.straal)} km. De twee cirkels snijden elkaar op twee plekken. Op één daarvan ligt de bron.`,
    `${meet(c)}. Dat hoort bij ${km(c.straal)} km. De derde cirkel gaat maar door één van de twee plekken.`,
    `Alleen op deze plek kloppen alle drie de afstanden: ${km(a.straal)} km van ${a.naam}, ${km(b.straal)} km van ${b.naam} en ${km(c.straal)} km van ${c.naam}. Daar ligt het epicentrum.`
  ];
}

/* ---------- tekening ---------- */
/* Maten van de tekening (viewBox 360 × 322). Boven de kaart, eronder per station een regel met tijdsverschil en afstand. */
const X0 = 14, Y0 = 12, KB = 332, KH = 212, RIJ0 = 268, RIJ = 23, MAAT = 50;
/** Kilometers op de kaart naar punten in de tekening. Het noorden is boven. */
export const schaal = (m = STANDAARD) => KB / m.breedte;
export const opKaart = ([x, y], m = STANDAARD) => [X0 + x * schaal(m), Y0 + KH - y * schaal(m)];
const f1 = x => x.toFixed(1);
const driehoek = (x, y, r = 8) => `M${f1(x - r)} ${f1(y + r * .7)}L${f1(x)} ${f1(y - r)}L${f1(x + r)} ${f1(y + r * .7)}z`;

/** Tekent het beeld op tijdstip t. Geeft { svg, tekst } terug, zoals gedeeld/uitleghulp.js vraagt. */
export function beeld(t, inst) {
  const m = model(inst), S = toestand(t, inst), k = schaal(m);
  let s = `<svg viewBox="0 0 360 322" xmlns="http://www.w3.org/2000/svg" font-family="inherit">`;
  s += `<clipPath id="dc-kaart"><rect x="${X0}" y="${Y0}" width="${KB}" height="${KH}"/></clipPath>`;
  s += `<rect x="${X0}" y="${Y0}" width="${KB}" height="${KH}" fill="${LAND}"/><g clip-path="url(#dc-kaart)">`;
  /* de cirkels: alle plekken op de berekende afstand van het station, met de straal als stippellijn */
  for (const c of S.cirkels) {
    if (!c.bezig || c.nu <= 0) continue;
    const [cx, cy] = opKaart([c.x, c.y], m), a = c.wijs * Math.PI / 180, [ex, ey] = opKaart([c.x + c.nu * Math.cos(a), c.y + c.nu * Math.sin(a)], m);
    s += `<circle data-cirkel="${c.naam}" cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(c.nu * k)}" fill="${CIRKEL}" fill-opacity=".05" stroke="${CIRKEL}" stroke-width="${c.klaar ? 2.5 : 2}"/>`;
    s += `<line data-straal-lijn="${c.naam}" x1="${f1(cx)}" y1="${f1(cy)}" x2="${f1(ex)}" y2="${f1(ey)}" stroke="${CIRKEL}" stroke-width="1.6" stroke-dasharray="5 4"/>`;
  }
  /* de twee plekken waar de eerste twee cirkels elkaar snijden; in de laatste fase blijft er één over */
  if (S.snijpunten) {
    const [ax, ay] = opKaart(S.ander, m), [px, py] = opKaart(S.plek, m);
    s += `<circle data-snijpunt="ander" cx="${f1(ax)}" cy="${f1(ay)}" r="7" fill="#fff" stroke="${S.gevonden ? ZACHT : KRUIS}" stroke-width="2.5"/>`;
    if (S.gevonden) s += `<path data-afgevallen="ander" d="M${f1(ax - 10)} ${f1(ay - 10)}l20 20m0 -20l-20 20" stroke="${ZACHT}" stroke-width="2.5" stroke-linecap="round"/>`;
    s += `<circle data-snijpunt="plek" cx="${f1(px)}" cy="${f1(py)}" r="${S.gevonden ? 8 : 7}" fill="${S.gevonden ? KRUIS : '#fff'}" stroke="${S.gevonden ? '#fff' : KRUIS}" stroke-width="2.5"/>`;
    const links = px > X0 + KB / 2;   // het woord staat aan de kant waar de meeste ruimte is
    if (S.gevonden) s += `<text data-epicentrum="plek" x="${f1(px + (links ? -13 : 13))}" y="${f1(py + 5)}" font-size="15" font-weight="700" text-anchor="${links ? 'end' : 'start'}" fill="${INKT}" stroke="${LAND}" stroke-width="4" paint-order="stroke">epicentrum</text>`;
  }
  /* de stations: een driehoek zoals in het labbeeld, met de letter erbij */
  for (const c of S.cirkels) {
    const [x, y] = opKaart([c.x, c.y], m);
    s += `<path data-station="${c.naam}" d="${driehoek(x, y)}" fill="${STATION}" stroke="${INKT}" stroke-width="2" stroke-linejoin="round"/>`;
    s += `<text x="${f1(x)}" y="${f1(y - 13)}" font-size="16" font-weight="700" text-anchor="middle" fill="${INKT}" stroke="${LAND}" stroke-width="4" paint-order="stroke">${c.naam}</text>`;
  }
  /* de maatstreep, rechtsboven */
  const mx = X0 + KB - 12 - MAAT * k, my = Y0 + 34;
  s += `<path data-maat="${f1(MAAT * k)}" d="M${f1(mx)} ${my - 5}v5h${f1(MAAT * k)}v-5" fill="none" stroke="${INKT}" stroke-width="2"/>`;
  s += `<text data-maatgetal="km" x="${f1(mx + MAAT * k / 2)}" y="${my - 8}" font-size="14" text-anchor="middle" fill="${INKT}" stroke="${LAND}" stroke-width="4" paint-order="stroke">${MAAT} km</text>`;
  s += `</g><rect x="${X0}" y="${Y0}" width="${KB}" height="${KH}" fill="none" stroke="${INKT}" stroke-width="2"/>`;
  /* onder de kaart: per station het gemeten tijdsverschil en de straal van zijn cirkel op dit moment */
  s += `<text x="${X0 + 108}" y="${RIJ0 - 26}" font-size="14" fill="${ZACHT}">tijdsverschil</text><text x="${X0 + 228}" y="${RIJ0 - 26}" font-size="14" fill="${ZACHT}">afstand</text>`;
  S.cirkels.forEach((c, i) => {
    const y = RIJ0 + i * RIJ, nu = S.fase === i + 1;
    if (nu) s += `<rect data-nu="${c.naam}" x="${X0}" y="${y - 19}" width="${KB}" height="${RIJ}" rx="6" fill="${CIRKEL}" fill-opacity=".1"/>`;
    s += `<path d="${driehoek(X0 + 14, y - 6, 7)}" fill="${STATION}" stroke="${INKT}" stroke-width="2" stroke-linejoin="round"/>`;
    s += `<text x="${X0 + 28}" y="${y}" font-size="15" fill="${INKT}">station <tspan font-weight="700">${c.naam}</tspan></text>`;
    s += `<text x="${X0 + 108}" y="${y}" fill="${INKT}"><tspan data-verschil="${c.naam}" font-size="19" font-weight="700">${sec(c.verschil)}</tspan><tspan font-size="14"> s</tspan></text>`;
    s += `<text x="${X0 + 228}" y="${y}" fill="${INKT}">${c.bezig
      ? `<tspan data-straal="${c.naam}" font-size="19" font-weight="700">${km(c.nu)}</tspan><tspan font-size="14"> km</tspan>`
      : `<tspan data-onbekend="${c.naam}" font-size="19" font-weight="700">?</tspan><tspan font-size="14"> km</tspan>`}</text>`;
  });
  return { svg: s + '</svg>', tekst: teksten(inst)[S.fase] };
}

/** Registreert de animatie onder een naam, eventueel met andere getallen als instelling. Doet niets buiten de browser
    (of het controlescript), want dan bestaat UitlegHulp niet. */
export function cirkelAnimatie(naam, inst) {
  if (typeof window === 'undefined' || !window.UitlegHulp) return;
  window.UitlegHulp.animaties[naam] = {
    duur: 21000, fasen: FASEN,
    naam: 'Een kaart met drie meetstations. Rond elk station groeit een cirkel tot de afstand die bij zijn tijdsverschil hoort. De drie cirkels gaan samen door één plek: het epicentrum.',
    teken: t => beeld(t, inst)
  };
}
