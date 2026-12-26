/* De resustijdlijn — één verklarende animatie voor de hulpknoppen in Uitleg (issue #2266).

   Eén tijdlijn over twee zwangerschappen. De moeder is resusnegatief, beide kinderen zijn resuspositief.
   Te zien is wanneer bloed van het kind bij de moeder komt, wanneer haar afweer daarna anti-D gaat maken,
   dat er geheugencellen overblijven en waarom daardoor pas het volgende kind anti-D krijgt.

   Gebruik, in de uitleghulp.js van het lab (na `gedeeld/uitleghulp.js`, dat labschil.js al laadt):
     import { resusAnimatie } from './resus-tijdlijn.js';
     resusAnimatie('resus-tijdlijn');
   en in de hulptekst: <div data-uh-anim="resus-tijdlijn"></div>
   Een variant is een instelling, geen kopie:
     resusAnimatie('resus-later', { model: { tussen: 60, lek: 16 } });
   `model` verandert getallen van het rekenmodel. Alle tijden en aantallen komen uit `momenten`, `cellen` en `antistof`.

   Geen DOM: het model, `toestand`, `teksten` en `beeld` draaien ook in Node.
   Getest met: node --test bronnen/tests/resus-tijdlijn.test.mjs */
const INKT = '#16233b', ZACHT = '#4f5a6e', NU = '#c2410c';                       // inkt, bijtekst, de lijn voor "nu"
const KD = '#7a4fb0', RODE = '#d9584f', BLOED = '#fde4dc', WAND = '#a0524a', CEL = '#a9da8e';   // anti-D, rode bloedcel, bloed, vaatwand en B-cel: de kleuren van het labbeeld
const klem = x => Math.max(0, Math.min(1, x)), EPS = 1e-9;

/** De getallen van het model. Een onderwijsmodel: de volgorde klopt, de getallen zijn een voorbeeld en geen medische waarden.
    Tijd in weken, vanaf het begin van de eerste zwangerschap.
    duur: lengte van een zwangerschap · tussen: weken tussen de eerste geboorte en het begin van de tweede zwangerschap ·
    lek: de week van de tweede zwangerschap waarin er een beetje bloed van het kind bij de moeder komt ·
    passend: hoeveel B-cellen van de moeder vooraf op antigeen D passen · deeltijd: weken tussen twee delingen ·
    rondes: hoe vaak de passende cellen zich na een contact delen · blijft: het deel van de cellen dat geheugencel wordt
    (de rest wordt plasmacel en maakt anti-D) · leven: halveringstijd van de plasmacellen · half: halveringstijd van anti-D. */
export const STANDAARD = { duur: 40, tussen: 40, lek: 22, passend: 1, deeltijd: 1, rondes: 6, blijft: 1 / 16, leven: 2, half: 3 };
const PER_WEEK = 50;   // rekenstappen per week

const heel = x => Math.abs(x - Math.round(x)) < EPS;
/** Voegt de instelling samen met de standaard en weigert getallen waarbij de zinnen niet meer kloppen. */
export function model(inst) {
  const m = { ...STANDAARD, ...(inst && inst.model) }, na = m.rondes * m.deeltijd;
  if (!(m.lek > 0 && m.lek + na < m.duur)) throw new Error('resus-tijdlijn: de tweede reactie moet vóór de tweede geboorte klaar zijn');
  if (!(m.tussen > na + 8 * Math.max(m.leven, m.half))) throw new Error('resus-tijdlijn: tussen de zwangerschappen moet het anti-D kunnen zakken');
  if (![m.duur, m.tussen, m.lek, na, m.rondes, m.passend, m.passend * 2 ** m.rondes * m.blijft].every(heel) || m.passend < 1 || m.blijft <= 0 || m.blijft >= 1) throw new Error('resus-tijdlijn: weken en aantallen cellen moeten hele getallen zijn');
  return m;
}

/** De gebeurtenissen op de tijdlijn, in weken. Het bloed van moeder en kind blijft gescheiden; er komt alleen bloed van het kind
    bij de moeder bij de eerste geboorte en, een beetje, in week `lek` van de tweede zwangerschap. */
export function momenten(m = STANDAARD) {
  const begin2 = m.duur + m.tussen, lek = begin2 + m.lek, na = m.rondes * m.deeltijd;
  return { begin1: 0, geboorte1: m.duur, klaar1: m.duur + na, begin2, lek, klaar2: lek + na, geboorte2: begin2 + m.duur, contacten: [m.duur, lek] };
}
export const eind = (m = STANDAARD) => momenten(m).geboorte2;
/** Welke zwangerschap is er in deze week? 1, 2 of 0 (geen). De week van de geboorte hoort er nog bij. */
export function zwanger(week, m = STANDAARD) { const M = momenten(m); return week <= M.geboorte1 + EPS ? 1 : week >= M.begin2 - EPS && week <= M.geboorte2 + EPS ? 2 : 0; }

/** Rekenmodel, deel 1: de B-cellen van de moeder die op antigeen D passen.
    Zonder contact gebeurt er niets. Na een contact deelt elke passende cel zich `rondes` keer, één keer per `deeltijd`.
    Van de cellen die er dan zijn, blijft het deel `blijft` over als geheugencel. De rest is plasmacel: die maakt anti-D en sterft af.
    Bij een volgend contact beginnen de geheugencellen. Dat zijn er meer dan de passende cellen van het begin: dat is het hele verschil.
    Geeft { rust, kloon, plasma, geheugen, makers, passen, delingen, contact }. */
export function cellen(week, m = STANDAARD) {
  const na = m.rondes * m.deeltijd; let begin = m.passend, geheugen = 0, plasma = 0, kloon = 0, delingen = 0, contact = 0;
  for (const c of momenten(m).contacten) {
    if (week < c - EPS) break;
    contact++;
    if (week < c + na - EPS) { kloon = begin * 2 ** ((week - c) / m.deeltijd); delingen = Math.floor((week - c) / m.deeltijd + EPS); geheugen = 0; break; }
    const top = begin * 2 ** m.rondes; geheugen = top * m.blijft; kloon = 0; delingen = m.rondes;
    plasma += (top - geheugen) * .5 ** ((week - c - na) / m.leven); begin = geheugen;
  }
  const rust = contact ? 0 : m.passend;
  return { rust, kloon, plasma, geheugen, makers: kloon * (1 - m.blijft) + plasma, passen: rust + kloon + plasma + geheugen, delingen, contact };
}
/** Rekenmodel, deel 2: hoe snel de hoeveelheid anti-D in het bloed van de moeder verandert:
    wat de plasmacellen erbij maken, min wat er wordt afgebroken (elke `half` weken de helft). */
export const helling = (makers, antiD, m = STANDAARD) => makers - antiD * Math.LN2 / m.half;

const tabellen = new Map();
/* Rekent de hoeveelheid anti-D één keer door, in kleine stappen (middelpuntsmethode). */
function tabel(m) {
  const sleutel = JSON.stringify(m); if (tabellen.has(sleutel)) return tabellen.get(sleutel);
  const n = Math.round(eind(m) * PER_WEEK), h = 1 / PER_WEEK, S = [0];
  for (let i = 0; i < n; i++) { const w = i * h, half = S[i] + h / 2 * helling(cellen(w, m).makers, S[i], m); S.push(S[i] + h * helling(cellen(w + h / 2, m).makers, half, m)); }
  const T = { S, n, max: Math.max(...S) }; tabellen.set(sleutel, T); return T;
}
/** De hoeveelheid anti-D in het bloed van de moeder in deze week (een maat zonder eenheid). */
export function antistof(week, m = STANDAARD) { const T = tabel(m), p = klem(week / eind(m)) * T.n, i = Math.min(T.n - 1, Math.floor(p)); return T.S[i] + (T.S[i + 1] - T.S[i]) * (p - i); }
export const hoogste = (m = STANDAARD) => tabel(m).max;
/** Anti-D is IgG: de placenta geeft het door. Zolang het kind niet geboren is, krijgt het dus het anti-D van de moeder. */
export const bijKind = (week, m = STANDAARD) => { const M = momenten(m), k = zwanger(week, m); return k && week < (k === 1 ? M.geboorte1 : M.geboorte2) - EPS ? antistof(week, m) : 0; };
/** Hoeveel keer zo veel anti-D er na de tweede reactie is als na de eerste (op hetzelfde moment na het contact). */
export const keer = (m = STANDAARD) => { const M = momenten(m); return antistof(M.klaar2, m) / antistof(M.klaar1, m); };

export const FASEN = 7;
/** De zeven stilstaande beelden zijn de gebeurtenissen zelf: begin, eerste geboorte, eerste reactie klaar, begin van de tweede
    zwangerschap, het lek, tweede reactie klaar, tweede geboorte. */
export const stilstaand = (m = STANDAARD) => { const M = momenten(m); return [M.begin1, M.geboorte1, M.klaar1, M.begin2, M.lek, M.klaar2, M.geboorte2]; };
const RUST = .3;   // het eerste stuk van elke fase staat het beeld stil op de gebeurtenis, daarna loopt de tijd door naar de volgende
/** De week die bij tijdstip t (0 tot 1) hoort. t = 0, 1/6, … , 1 vallen precies op een gebeurtenis: dat zijn de beelden bij "minder beweging". */
export function weekVan(t, m = STANDAARD) {
  const W = stilstaand(m), p = klem(t) * (FASEN - 1), i = Math.min(FASEN - 2, Math.floor(p + EPS)), u = klem((p - i - RUST) / (1 - RUST));
  return W[i] + (W[i + 1] - W[i]) * u;
}
/** De teller boven het beeld: in welke zwangerschap en welke week, of hoeveel weken na de eerste geboorte. */
export function klok(week, m = STANDAARD) {
  const M = momenten(m), k = zwanger(week, m);
  return { deel: k, week: Math.floor((k === 1 ? week : k === 2 ? week - M.begin2 : week - M.geboorte1) + EPS) };
}
/** Wat er op tijdstip t te zien is: de fase, de week en alles wat het model over die week zegt. */
export function toestand(t, inst) {
  const m = model(inst), week = weekVan(t, m);
  return { fase: Math.min(FASEN - 1, Math.floor(klem(t) * (FASEN - 1) + EPS)), week, klok: klok(week, m), zwanger: zwanger(week, m), ...cellen(week, m), antiD: antistof(week, m), bijKind: bijKind(week, m) };
}

/** Een getal zoals het in het beeld en in de zinnen staat: heel, of met één decimaal en een komma. */
export const nl = x => (heel(x) ? String(Math.round(x)) : x.toFixed(1).replace('.', ','));
const weken = x => `${nl(x)} ${heel(x) && Math.round(x) === 1 ? 'week' : 'weken'}`;

/** De zeven vaste zinnen, één per fase. Elke zin noemt haar eigen moment en blijft dus waar terwijl de tijd doorloopt.
    Elk getal komt uit het model. */
export function teksten(inst) {
  const m = model(inst), M = momenten(m), na = m.rondes * m.deeltijd, top = m.passend * 2 ** m.rondes, g = cellen(M.klaar1, m).geheugen, top2 = g * 2 ** m.rondes;
  return [
    `Een tijdlijn met twee zwangerschappen. De moeder is resusnegatief, beide kinderen zijn resuspositief. De moeder heeft nog geen anti-D.`,
    `Week ${nl(m.duur)}: het eerste kind wordt geboren. Tot nu toe bleef het bloed gescheiden. Nu pas komt er bloed van het kind bij de moeder.`,
    `${weken(na)} na de geboorte: ${m.passend === 1 ? 'de passende B-cel heeft' : `de ${m.passend} passende B-cellen hebben`} zich ${m.rondes} keer gedeeld, tot ${nl(top)} cellen. Zij maken anti-D, maar het eerste kind is al geboren. Er blijven ${nl(g)} geheugencellen.`,
    `De tweede zwangerschap begint, ${weken(m.tussen)} na de geboorte. Het anti-D is bijna weg. De ${nl(g)} geheugencellen zijn er nog.`,
    `Week ${nl(m.lek)} van de tweede zwangerschap: er lekt een beetje bloed van het kind naar de moeder. De ${nl(g)} geheugencellen gaan meteen delen.`,
    `${weken(na)} later: van ${nl(g)} naar ${nl(top2)} cellen. Er is ${nl(Math.round(keer(m) * 10) / 10)} keer zo veel anti-D als de eerste keer. Het gaat door de placenta en breekt rode bloedcellen van het kind af.`,
    `Het tweede kind wordt geboren. Het kreeg ${weken(m.duur - m.lek)} lang anti-D van de moeder. Bij het eerste kind kwam het anti-D pas na de geboorte.`
  ];
}

/* Maten van de tekening (viewBox 360 × 300). Van boven naar beneden: de teller, de twee kinderen, de placenta,
   het anti-D van de moeder en haar passende B-cellen. Alles staat op dezelfde tijdas. */
const X0 = 18, X1 = 342, KY = 46, KH = 40, PY = KY + KH, GY = 212, GH = 74, CY = 256;
const f1 = x => x.toFixed(1);
/** De plek van een week op de tijdas. */
export const opAs = (week, m = STANDAARD) => X0 + (X1 - X0) * week / eind(m);
/** De hoogte van de lijn voor anti-D: recht evenredig met de hoeveelheid. `ruimte` is de hoogte bij de grootste hoeveelheid. */
export const antiHoogte = (antiD, m = STANDAARD, ruimte = GH) => ruimte * antiD / hoogste(m);
/** De dikte van de strook met passende B-cellen: 3 bij één cel en bij elke verdubbeling 2,2 erbij. */
export const celHoogte = n => (n < 1 ? 3 * n : 3 + 2.2 * Math.log2(n));

/* De weken waarop een lijn getekend wordt: elke halve week, plus de knikken en het moment zelf. */
function punten(van, tot, m) {
  const M = momenten(m), uit = new Set([van, tot]);
  for (let w = Math.ceil(van * 2) / 2; w < tot; w += .5) uit.add(w);
  for (const w of [M.geboorte1, M.klaar1, M.lek, M.klaar2]) if (w > van && w < tot) uit.add(w);
  return [...uit].sort((a, b) => a - b);
}
/** Elke drie weken (vanaf week 2,5) een pijltje door de placenta, op de weken waarin het kind anti-D van de moeder krijgt
    (meer dan een twintigste van de grootste hoeveelheid: minder is in het beeld niet te zien). */
export function doorgegeven(m = STANDAARD) {
  const M = momenten(m), uit = [];
  for (const b of [M.begin1, M.begin2]) for (let w = b + 2.5; w < b + m.duur; w += 3) if (bijKind(w, m) > hoogste(m) / 20) uit.push(w);
  return uit;
}

/** Tekent het beeld op tijdstip t. Geeft { svg, tekst } terug, zoals gedeeld/uitleghulp.js vraagt. */
export function beeld(t, inst) {
  const m = model(inst), M = momenten(m), S = toestand(t, inst), nu = S.week, x = w => f1(opAs(w, m));
  let s = `<svg viewBox="0 0 360 300" xmlns="http://www.w3.org/2000/svg" font-family="inherit">`;
  /* de teller */
  const K = S.klok, tel = `<tspan data-week="${K.deel}" font-size="19">${K.week}</tspan>`;
  s += `<text x="${X0}" y="20" font-size="17" font-weight="700" fill="${INKT}">${K.deel ? `${K.deel === 1 ? 'Eerste' : 'Tweede'} zwangerschap · week ${tel}` : `${tel} ${K.week === 1 ? 'week' : 'weken'} na de eerste geboorte`}</text>`;
  /* de twee kinderen: een balk per zwangerschap. Wat nog komt is gestippeld, wat geweest is gevuld. */
  [[1, M.begin1, M.geboorte1, 'eerste kind'], [2, M.begin2, M.geboorte2, 'tweede kind']].forEach(([k, van, tot, naam]) => {
    const a = opAs(van, m), b = opAs(tot, m), tm = Math.min(nu, tot), bezig = nu >= van - EPS;
    s += `<text x="${f1(b)}" y="38" font-size="14" text-anchor="end" fill="${ZACHT}">geboorte</text>`;
    if (tm > van) s += `<rect data-geweest="${k}" x="${f1(a)}" y="${KY}" width="${f1(opAs(tm, m) - a)}" height="${KH}" fill="${BLOED}"/>`;
    /* het anti-D dat dit kind van de moeder krijgt: dezelfde lijn als bij de moeder, zolang het kind niet geboren is */
    const P = punten(van, Math.max(van, tm), m).map(w => [opAs(w, m), antiHoogte(bijKind(Math.min(w, tot - 1e-6), m), m, KH - 24)]);
    if (P.some(p => p[1] > .25)) s += `<path data-kind-antid="${k}" d="M${f1(P[0][0])} ${PY}${P.map(p => `L${f1(p[0])} ${f1(PY - p[1])}`).join('')}L${f1(P.at(-1)[0])} ${PY}z" fill="${KD}" fill-opacity=".55" stroke="${KD}" stroke-width="1.5" stroke-linejoin="round"/>`;
    s += `<rect data-kind="${k}" x="${f1(a)}" y="${KY}" width="${f1(b - a)}" height="${KH}" fill="none" stroke="${bezig ? INKT : ZACHT}" stroke-width="${bezig ? 2.5 : 1.5}"${bezig ? '' : ' stroke-dasharray="5 4"'}/>`;
    s += `<text x="${f1(a + 7)}" y="${KY + 17}" font-size="14" fill="${bezig ? INKT : ZACHT}">${naam}</text>`;
    s += `<line data-placenta="${k}" x1="${f1(a)}" y1="${PY + 2}" x2="${f1(b)}" y2="${PY + 2}" stroke="${WAND}" stroke-width="5"${bezig ? '' : ' stroke-opacity=".35"'}/>`;
  });
  /* bloed van het kind komt bij de moeder: een druppel naar beneden, op het moment van het contact */
  M.contacten.forEach((c, i) => { if (nu >= c - EPS) s += `<path data-contact="${i + 1}" d="M${x(c)} ${PY + 21}l-5.5 -7.5a5.5 5.5 0 1 1 11 0z" fill="${RODE}" stroke="${INKT}" stroke-width="1.3" stroke-linejoin="round"/>`; });
  /* anti-D gaat door de placenta naar het kind: pijltjes omhoog, alleen op weken waarin het model dat zegt */
  for (const w of doorgegeven(m)) if (nu >= w) s += `<path data-door d="M${x(w)} ${PY + 8}l4 9h-8z" fill="${KD}" stroke="${INKT}" stroke-width="1" stroke-linejoin="round"/>`;
  /* de moeder: de hoeveelheid anti-D in haar bloed, tot aan nu */
  const A = punten(0, nu, m).map(w => `${x(w)} ${f1(GY - antiHoogte(antistof(w, m), m))}`);
  if (nu > 0) s += `<path d="M${x(0)} ${GY}L${A.join('L')}L${x(nu)} ${GY}z" fill="${KD}" fill-opacity=".22"/><path data-antid d="M${A.join('L')}" fill="none" stroke="${KD}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>`;
  s += `<line x1="${X0}" y1="${GY}" x2="${X1}" y2="${GY}" stroke="${INKT}" stroke-width="2"/>`;
  /* de moeder: haar B-cellen die op antigeen D passen. De strook wordt dikker als ze delen en houdt de dikte van de geheugencellen over. */
  const C = punten(0, nu, m).map(w => `${x(w)} ${f1(CY - celHoogte(cellen(w, m).passen))}`);
  s += `<path data-cellen d="M${x(0)} ${CY}L${C.join('L')}L${x(nu)} ${CY}z" fill="${CEL}" stroke="${INKT}" stroke-width="1.5" stroke-linejoin="round"/>`;
  if (nu >= M.klaar1 - EPS) s += `<text data-geheugen x="${x(M.klaar1)}" y="${CY + 17}" font-size="14" fill="${INKT}">geheugencellen</text>`;
  /* nu: één lijn door alle stroken. De namen van de stroken staan erover, met een witte rand, zodat ze leesbaar blijven. */
  s += `<line data-nu x1="${x(nu)}" y1="${KY - 4}" x2="${x(nu)}" y2="${CY + 3}" stroke="${NU}" stroke-width="2"/>`;
  const naam = (tx, y, tekst, kleur = INKT, extra = '') => `<text x="${tx}" y="${y}" font-size="14" fill="${kleur}" stroke="#fff" stroke-width="4" stroke-linejoin="round" paint-order="stroke"${extra}>${tekst}</text>`;
  s += naam(x(m.duur / 2), PY + 19, 'placenta', ZACHT, ' text-anchor="middle"') + naam(X0, 124, 'anti-D in het bloed van de moeder') + naam(X0, 234, 'passende B-cellen');
  /* legenda */
  s += `<path d="M${X0 + 7} 296l-6.5 -8a6.5 6.5 0 1 1 13 0z" fill="${RODE}" stroke="${INKT}" stroke-width="1.3" stroke-linejoin="round"/><text x="${X0 + 19}" y="295" font-size="14" fill="${INKT}">bloed van het kind</text>`;
  s += `<rect x="186" y="283" width="14" height="13" fill="${KD}" fill-opacity=".55" stroke="${KD}" stroke-width="1.5"/><text x="206" y="295" font-size="14" fill="${INKT}">anti-D</text>`;
  s += `<line x1="268" y1="283" x2="268" y2="297" stroke="${NU}" stroke-width="2"/><text x="275" y="295" font-size="14" fill="${INKT}">nu</text>`;
  return { svg: s + '</svg>', tekst: teksten(inst)[S.fase] };
}

/** Registreert de animatie onder een naam, eventueel met andere getallen als instelling. Doet niets buiten de browser
    (of het controlescript), want dan bestaat UitlegHulp niet. */
export function resusAnimatie(naam, inst) {
  if (typeof window === 'undefined' || !window.UitlegHulp) return;
  model(inst);   // een instelling die niet past, wordt hier geweigerd
  window.UitlegHulp.animaties[naam] = {
    duur: 38000, fasen: FASEN,
    naam: 'Een tijdlijn met twee zwangerschappen. Bovenaan de twee kinderen, daaronder de hoeveelheid anti-D in het bloed van de moeder en haar B-cellen die op antigeen D passen. Het anti-D komt de eerste keer pas na de geboorte, de tweede keer tijdens de zwangerschap.',
    teken: t => beeld(t, inst)
  };
}
