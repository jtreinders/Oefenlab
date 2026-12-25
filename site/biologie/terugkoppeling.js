/* Terugkoppeling — één verklarende animatie voor de hulpknoppen in Uitleg (issue #2266).

   Eén regelkring, twee keer gevolgd: waarde → meten → regelcentrum → reactie → terug naar de waarde.
   Eerst met omkering (de reactie werkt de afwijking tegen: negatieve terugkoppeling), daarna dezelfde kring
   zonder omkering (de reactie versterkt de afwijking: positieve terugkoppeling).

   Gebruik, in de uitleghulp.js van een lab (na `gedeeld/uitleghulp.js`, dat labschil.js al laadt):
     import { kringAnimatie } from '../terugkoppeling.js';
     kringAnimatie('terugkoppeling');
   en in de hulptekst: <div data-uh-anim="terugkoppeling"></div>
   Een variant is een instelling, geen kopie:
     kringAnimatie('kring-laag', { model: { start: 84 } });      // de waarde begint onder de norm
   `model` verandert getallen van het rekenmodel (norm, start, sterkte). De getallen in beeld komen altijd uit `rondje`.

   Geen DOM: `rondje`, `verloop`, `toestand`, `teksten` en `beeld` draaien ook in Node.
   Getest met: node --test bronnen/tests/terugkoppeling.test.mjs */
const INKT = '#16233b', ZACHT = '#4f5a6e', VAK = '#15803d', OVER = '#c2410c';   // inkt, bijtekst, vakkleur biologie, de reactie (zoals in tegenstroom.js)
const klem = x => Math.max(0, Math.min(1, x)), deel = (t, a, b) => klem((t - a) / (b - a));

/** De getallen van het model. norm: de waarde die het moet zijn · start: de waarde na de verstoring ·
    sterkte: welk deel van de afwijking de reactie in één rondje verandert (0,5 = de helft). */
export const STANDAARD = { norm: 100, start: 140, sterkte: .5 };
export const RONDJES = 3;

/** Rekenmodel: één rondje door de kring.
    meten: de receptor meet de waarde · regelcentrum: vergelijkt met de norm (afwijking = waarde − norm) ·
    reactie: zo groot als sterkte × afwijking · met omkering gaat de reactie tegen de afwijking in, zonder omkering gaat ze mee.
    Dat ene minteken is het hele verschil tussen negatieve en positieve terugkoppeling. */
export function rondje(waarde, omkering, m = STANDAARD) {
  const afwijking = waarde - m.norm, reactie = m.sterkte * afwijking, verandering = omkering ? -reactie : reactie;
  return { gemeten: waarde, afwijking, reactie, verandering, nieuw: waarde + verandering };
}
/** De rondjes achter elkaar, vanaf de startwaarde. */
export function verloop(omkering, m = STANDAARD, n = RONDJES) {
  const uit = []; let w = m.start;
  for (let i = 0; i < n; i++) { const r = rondje(w, omkering, m); uit.push(r); w = r.nieuw; }
  return uit;
}

export const FASEN = 2 * (RONDJES + 1);
/* Tijdlijn (t van 0 tot 1). Acht fasen: begin en drie rondjes met omkering, dan begin en drie rondjes zonder.
   Een rondje loopt in het eerste stuk van zijn fase en staat daarna stil. Bij "minder beweging" toont de leerling
   t = 0, 1/7, … , 1: dat is van elke fase het stilstaande, affe beeld. */
export const GRENS = Array.from({ length: FASEN - 1 }, (_, i) => (i + .3) / (FASEN - 1));
const KLAAR = .08;            // zoveel van een fasestap vóór het stilstaande beeld is het rondje rond
const HALTES = [.25, .5, .75]; // het signaal komt aan bij meten, regelcentrum en reactie
const SCHUIF = .86;           // vanaf hier in het rondje verschuift de waarde naar haar nieuwe plek

const model = inst => ({ ...STANDAARD, ...(inst && inst.model) });
const zacht = x => x * x * (3 - 2 * x);

/** Wat er op tijdstip t te zien is: de fase, met of zonder omkering, het hoeveelste rondje (0 = het beginbeeld),
    hoe ver het signaal is (p van 0 tot 1), welke vakken al een getal tonen en de waarde op dit moment. */
export function toestand(t, inst) {
  const m = model(inst), fase = GRENS.filter(g => t >= g).length, omkering = fase <= RONDJES, ronde = fase % (RONDJES + 1);
  const V = verloop(omkering, m), R = ronde ? V[ronde - 1] : null, p = ronde ? deel(t, GRENS[fase - 1], (fase - KLAAR) / (FASEN - 1)) : 1;
  const waarde = R ? R.gemeten + R.verandering * zacht(deel(p, SCHUIF, 1)) : m.start;
  return { fase, omkering, ronde, p, R, waarde, onderweg: !!R && p > 0 && p < 1,
    toon: { meten: !!R && p >= HALTES[0], centrum: !!R && p >= HALTES[1], reactie: !!R && p >= HALTES[2] },
    spoor: V.slice(0, ronde).map(r => r.gemeten) };   // de waarden van eerder in dit deel, als open rondjes op de lijn
}

/** Een getal zoals het in beeld en in de zinnen staat: heel, of met één decimaal en een komma. */
export const getal = x => Number.isInteger(+x.toFixed(6)) ? String(Math.round(x)) : x.toFixed(1).replace('.', ',');
/** De waarde zoals ze in het vak staat. Terwijl ze verschuift, telt het getal in hele stappen mee. */
export const inBeeld = S => S.R && S.waarde !== S.R.gemeten && S.waarde !== S.R.nieuw ? String(Math.round(S.waarde)) : getal(S.waarde);
const kant = a => a > 0 ? 'boven' : 'onder', stap = v => `${getal(Math.abs(v))} ${v < 0 ? 'eraf' : 'erbij'}`;

/** De acht vaste zinnen, één per fase. Elk getal komt uit het model. */
export function teksten(inst) {
  const m = model(inst), N = getal(m.norm), zin = (omkering) => {
    const V = verloop(omkering, m), a = r => `${getal(Math.abs(r.afwijking))} ${kant(r.afwijking)} de norm`, w = r => `De waarde wordt ${getal(r.nieuw)}.`;
    const maat = Math.abs(V[1].reactie) < Math.abs(V[0].reactie) ? 'kleiner' : 'groter', nog = omkering ? 'nog' : 'al';
    return [
      omkering ? `Met omkering. De norm is ${N}. De waarde is ${getal(m.start)}. Volg het signaal drie keer de kring rond.`
        : `Zonder omkering. Dezelfde kring en hetzelfde begin: de norm is ${N}, de waarde is ${getal(m.start)}. Alleen werkt de reactie nu mee.`,
      `Rondje 1. Gemeten: ${getal(V[0].gemeten)}. Dat is ${a(V[0])}. De reactie ${omkering ? 'werkt dat tegen' : 'versterkt dat'}: ${stap(V[0].verandering)}. ${w(V[0])}`,
      `Rondje 2. Gemeten: ${getal(V[1].gemeten)}. Dat is ${nog} ${a(V[1])}. De reactie is ${maat}: ${stap(V[1].verandering)}. ${w(V[1])}`,
      `Rondje 3. Gemeten: ${getal(V[2].gemeten)}. Dat is ${nog} ${a(V[2])}: ${stap(V[2].verandering)}. ${w(V[2])} ${omkering ? 'Elke ronde komt de waarde dichter bij de norm.' : 'Elke ronde loopt de waarde verder weg.'}`
    ];
  };
  return [...zin(true), ...zin(false)];
}

/* Maten van de tekening (viewBox 360 × 318). Vier vakken in een kring, met de klok mee; eronder een lijn met de norm en de waarde. */
const VAKKEN = {
  waarde: { x: 120, y: 34, w: 120, h: 54, naam: 'waarde' },
  meten: { x: 250, y: 106, w: 96, h: 54, naam: 'meten' },
  centrum: { x: 96, y: 180, w: 168, h: 54, naam: 'regelcentrum' },
  reactie: { x: 14, y: 106, w: 96, h: 54, naam: 'reactie' }
};
/* De vier stukken van de kring: van vak naar vak, met één bocht. Tekening en signaal gebruiken dezelfde punten. */
export const ROUTE = [
  [[240, 61], [298, 61], [298, 106]],     // waarde → meten
  [[298, 160], [298, 207], [264, 207]],   // meten → regelcentrum
  [[96, 207], [62, 207], [62, 160]],      // regelcentrum → reactie
  [[62, 106], [62, 61], [120, 61]]        // reactie → waarde: hier zit de omkering (of niet)
];
const lang = ([a, b]) => Math.abs(b[0] - a[0]) + Math.abs(b[1] - a[1]);
/** De plek van het signaal op de kring, voor p van 0 tot 1. Elk stuk duurt even lang; in de vakken zelf springt het door. */
export function opRoute(p) {
  const i = Math.min(3, Math.floor(klem(p) * 4)), f = klem(p) * 4 - i, [a, b, c] = ROUTE[i], l1 = lang([a, b]), l2 = lang([b, c]), s = f * (l1 + l2);
  const [van, naar, u] = s <= l1 ? [a, b, s / l1] : [b, c, (s - l1) / l2];
  return [van[0] + (naar[0] - van[0]) * u, van[1] + (naar[1] - van[1]) * u];
}
const LX0 = 24, LX1 = 336, LY = 282;
/** De schaal van de lijn onderaan: alle waarden van beide delen passen erop, met wat ruimte aan de randen. Geeft de x van een waarde. */
export function opLijn(w, m = STANDAARD) {
  const alle = [m.norm, m.start, ...verloop(true, m).map(r => r.nieuw), ...verloop(false, m).map(r => r.nieuw)], lo = Math.min(...alle), hi = Math.max(...alle), rand = (hi - lo) * .06;
  return LX0 + (LX1 - LX0) * (w - (lo - rand)) / (hi - lo + 2 * rand);
}
const f1 = x => x.toFixed(1);

/** Tekent het beeld op tijdstip t. Geeft { svg, tekst } terug, zoals gedeeld/uitleghulp.js vraagt. */
export function beeld(t, inst) {
  const m = model(inst), S = toestand(t, inst), R = S.R;
  const halte = !S.onderweg ? null : S.p >= HALTES[2] ? 'reactie' : S.p >= HALTES[1] ? 'centrum' : S.p >= HALTES[0] ? 'meten' : 'waarde';
  let s = `<svg viewBox="0 0 360 318" xmlns="http://www.w3.org/2000/svg" font-family="inherit">`;
  s += `<text data-deel="${S.omkering ? 'met' : 'zonder'}" x="14" y="22" font-size="17" font-weight="700" fill="${INKT}">${S.omkering ? 'Met omkering: werkt tegen' : 'Zonder omkering: versterkt'}</text>`;
  /* de kring: drie gewone pijlen en de pijl van de reactie terug naar de waarde */
  ROUTE.forEach((r, i) => {
    const [a, b, c] = r, k = i === 3 ? OVER : INKT, dx = Math.sign(c[0] - b[0]), dy = Math.sign(c[1] - b[1]), ex = c[0] - 9 * dx, ey = c[1] - 9 * dy;
    s += `<path d="M${a[0]} ${a[1]}L${b[0]} ${b[1]}L${ex} ${ey}" fill="none" stroke="${k}" stroke-width="${i === 3 ? 4 : 2.5}" stroke-linejoin="round"/>`;
    s += `<path d="M${c[0]} ${c[1]}L${ex - 6 * dy} ${ey - 6 * dx}L${ex + 6 * dy} ${ey + 6 * dx}z" fill="${k}"/>`;
  });
  /* de plek van de omkering: een − als de reactie tegenwerkt, een + als ze meewerkt */
  s += `<g data-omkering="${S.omkering ? 'ja' : 'nee'}"><circle cx="62" cy="61" r="13" fill="#fff" stroke="${OVER}" stroke-width="3"/><path d="M55 61h14${S.omkering ? '' : 'M62 54v14'}" stroke="${OVER}" stroke-width="3.5" stroke-linecap="round"/></g>`;
  s += `<text x="180" y="128" font-size="14" text-anchor="middle" fill="${INKT}">de reactie</text><text x="180" y="150" font-size="17" font-weight="700" text-anchor="middle" fill="${OVER}">${S.omkering ? 'werkt tegen' : 'versterkt'}</text>`;
  /* de vier vakken; het vak waar het signaal net was, is ingekleurd */
  const inhoud = {
    waarde: `<tspan data-getal="waarde" font-size="19" font-weight="700">${inBeeld(S)}</tspan>`,
    meten: S.toon.meten ? `<tspan data-getal="gemeten" font-size="19" font-weight="700">${getal(R.gemeten)}</tspan>` : '',
    centrum: S.toon.centrum ? `<tspan data-getal="afwijking" font-size="19" font-weight="700">${getal(Math.abs(R.afwijking))}</tspan><tspan font-size="14"> ${kant(R.afwijking)} de norm</tspan>` : '',
    reactie: S.toon.reactie ? `<tspan data-getal="reactie" font-size="19" font-weight="700">${getal(Math.abs(R.verandering))}</tspan><tspan font-size="14"> ${R.verandering < 0 ? 'eraf' : 'erbij'}</tspan>` : ''
  };
  for (const [k, v] of Object.entries(VAKKEN)) {
    const cx = v.x + v.w / 2, aan = halte === k;
    s += `<rect ${aan ? `data-halte="${k}" ` : ''}x="${v.x}" y="${v.y}" width="${v.w}" height="${v.h}" rx="9" fill="${aan ? VAK : '#fff'}" fill-opacity="${aan ? .14 : 1}" stroke="${aan ? VAK : INKT}" stroke-width="2.5"/>`;
    s += `<text x="${cx}" y="${v.y + 19}" font-size="14" text-anchor="middle" fill="${INKT}">${v.naam}</text>`;
    if (inhoud[k]) s += `<text x="${cx}" y="${v.y + 44}" text-anchor="middle" fill="${INKT}">${inhoud[k]}</text>`;
  }
  /* het signaal: een bolletje dat de kring rondgaat, alleen terwijl een rondje loopt */
  if (S.onderweg) { const [x, y] = opRoute(S.p); s += `<circle data-signaal cx="${f1(x)}" cy="${f1(y)}" r="7" fill="${VAK}" stroke="#fff" stroke-width="2"/>`; }
  /* de lijn onderaan: de norm als streep, eerdere waarden als open rondjes, de waarde van nu als dicht bolletje */
  const xn = opLijn(m.norm, m), xw = opLijn(S.waarde, m), links = xn < (LX0 + LX1) / 2;
  s += `<line x1="${LX0}" y1="${LY}" x2="${LX1}" y2="${LY}" stroke="${INKT}" stroke-width="2.5" stroke-linecap="round"/>`;
  s += `<line data-norm x1="${f1(xn)}" y1="${LY - 9}" x2="${f1(xn)}" y2="${LY + 12}" stroke="${ZACHT}" stroke-width="2.5" stroke-dasharray="5 4"/>`;
  s += `<text x="${f1(xn + (links ? -6 : 6))}" y="${LY + 30}" text-anchor="${links ? 'start' : 'end'}" fill="${INKT}"><tspan font-size="14">norm </tspan><tspan data-getal="norm" font-size="19" font-weight="700">${getal(m.norm)}</tspan></text>`;
  S.spoor.forEach((w, i) => { s += `<circle data-spoor="${i}" cx="${f1(opLijn(w, m))}" cy="${LY}" r="5.5" fill="#fff" stroke="${VAK}" stroke-width="2"/>`; });
  s += `<circle data-punt cx="${f1(xw)}" cy="${LY}" r="8" fill="${VAK}" stroke="${INKT}" stroke-width="2"/>`;
  s += `<text x="${f1(Math.max(LX0 + 24, Math.min(LX1 - 24, xw)))}" y="${LY - 17}" font-size="14" text-anchor="middle" fill="${INKT}">waarde</text>`;
  return { svg: s + '</svg>', tekst: teksten(inst)[S.fase] };
}

/** Registreert de animatie onder een naam, eventueel met andere getallen voor het model. Doet niets buiten de browser
    (of het controlescript), want dan bestaat UitlegHulp niet. */
export function kringAnimatie(naam, inst) {
  if (typeof window === 'undefined' || !window.UitlegHulp) return;
  window.UitlegHulp.animaties[naam] = {
    duur: 36000, fasen: FASEN,
    naam: 'Een regelkring met vier vakken: waarde, meten, regelcentrum en reactie. Een signaal gaat drie keer rond. Eerst werkt de reactie de afwijking tegen, daarna versterkt ze die.',
    teken: t => beeld(t, inst)
  };
}
