/* EPSP's optellen — één verklarende animatie voor de hulpknoppen in Uitleg (issue #2266).

   Een neuron met twee stimulerende synapsen en daaronder de potentiaal bij het begin van het axon.
   Vier keer hetzelfde beeld, met telkens één verschil:
     in de tijd    één synaps vuurt twee keer: eerst ver uit elkaar, dan snel achter elkaar;
     in plaats     twee synapsen vuren elk één keer: eerst na elkaar, dan tegelijk.
   Te zien is wanneer de som de drempel haalt.

   Gebruik, in de uitleghulp.js van het lab (na `gedeeld/uitleghulp.js`, dat labschil.js al laadt):
     import { summatieAnimatie } from './summatie-animatie.js';
     summatieAnimatie('epsp-optellen');
   en in de hulptekst: <div data-uh-anim="epsp-optellen"></div>
   Een variant is een instelling, geen kopie:
     summatieAnimatie('epsp-pq', { a: 'P', b: 'Q', model: { A: 16, B: 8, tau: 6 } });
   `a` en `b` zijn de letters van de twee synapsen, `model` verandert getallen van het rekenmodel.
   Een instelling waarbij de zinnen niet meer kloppen (bijvoorbeeld twee EPSP's die samen de drempel niet halen) wordt geweigerd.

   Geen DOM: `epsp`, `som`, `vuurt`, `toppen`, `toestand`, `teksten` en `beeld` draaien ook in Node.
   Getest met: node --test bronnen/tests/summatie-animatie.test.mjs */
const INKT = '#16233b', ZACHT = '#4f5a6e', GROEN = '#2d9a48', DREMPEL = '#c2410c', CEL = '#f7d9a8', IMPULS = '#f0b41e';   // groen = stimulerend, cel en impuls zoals in het labbeeld
const klem = x => Math.max(0, Math.min(1, x));

/** De getallen van het model. Potentiaal in mV, tijd in ms.
    rust, drempel: de rustpotentiaal en de drempel bij het begin van het axon · tau: hoe snel het membraan lading weglekt
    (na tau ms is nog 37% van een EPSP over) · duur: zo lang staan de poorten bij een synaps open · A, B: de hoogte van één EPSP
    van synaps A en van synaps B · start: het eerste vuren · ver, snel: de tijd tussen twee keer vuren · tmax: het eind van de tijdas ·
    loop: zo lang doet de impuls over het getekende stuk axon. */
export const STANDAARD = { rust: -70, drempel: -50, tau: 5, duur: 2, A: 13, B: 11, start: 2, ver: 18, snel: 2.5, tmax: 30, loop: 8 };

/** Wat een open synaps per ms aan de potentiaal toevoegt. Zo gekozen dat één EPSP precies zijn hoogte haalt. */
export const instroom = (hoogte, m = STANDAARD) => hoogte / (m.tau * (1 - Math.exp(-m.duur / m.tau)));
/** Het hele model in één regel: de potentiaal boven rust verandert met wat er door open synapsen bij komt, min wat er weglekt. */
export const helling = (v, erbij, m = STANDAARD) => erbij - v / m.tau;
/** Eén EPSP, s ms na het vuren: stijgt zolang de poorten open zijn en dooft daarna uit. Dit is de oplossing van `helling`. */
export function epsp(s, hoogte, m = STANDAARD) {
  if (s <= 0) return 0;
  return s < m.duur ? instroom(hoogte, m) * m.tau * (1 - Math.exp(-s / m.tau)) : hoogte * Math.exp(-(s - m.duur) / m.tau);
}

/** De vier situaties: wie vuurt wanneer. Twee keer dezelfde synaps (in de tijd), daarna twee synapsen (in plaats). */
export const situaties = (m = STANDAARD) => [
  [{ t: m.start, syn: 'a' }, { t: m.start + m.ver, syn: 'a' }],
  [{ t: m.start, syn: 'a' }, { t: m.start + m.snel, syn: 'a' }],
  [{ t: m.start, syn: 'a' }, { t: m.start + m.ver, syn: 'b' }],
  [{ t: m.start, syn: 'a' }, { t: m.start, syn: 'b' }]
];
const hoogte = (e, m) => e.syn === 'a' ? m.A : m.B;
/** Wat elke EPSP op tijdstip ms bijdraagt, en wat er op dat moment door open synapsen bij komt. */
export const delen = (ms, sit, m = STANDAARD) => sit.map(e => epsp(ms - e.t, hoogte(e, m), m));
export const erbij = (ms, sit, m = STANDAARD) => sit.reduce((t, e) => t + (ms >= e.t && ms < e.t + m.duur ? instroom(hoogte(e, m), m) : 0), 0);
/** De som van alle EPSP's: de potentiaal boven rust. Het neuron telt gewoon op. */
export const som = (ms, sit, m = STANDAARD) => delen(ms, sit, m).reduce((a, b) => a + b, 0);

/** Het moment (ms) waarop de som de drempel haalt, of null als dat niet gebeurt. Vanaf dan ontstaat er een impuls. */
export function vuurt(sit, m = STANDAARD) {
  const nodig = m.drempel - m.rust, h = .01;
  for (let i = 1; i * h <= m.tmax; i++) {
    if (som(i * h, sit, m) < nodig) continue;
    let a = (i - 1) * h, b = i * h;
    for (let k = 0; k < 40; k++) { const c = (a + b) / 2; if (som(c, sit, m) >= nodig) b = c; else a = c; }
    return b;
  }
  return null;
}
/** De toppen van de som vóór een eventuele impuls: een top valt op het moment dat een synaps sluit. */
export function toppen(sit, m = STANDAARD) {
  const v = vuurt(sit, m), tijden = [...new Set(sit.map(e => e.t + m.duur))].sort((a, b) => a - b);
  return tijden.filter(t => v === null || t < v).map(t => ({ ms: t, mV: m.rust + som(t, sit, m) }));
}
/** De potentiaal op tijdstip ms. Na het halen van de drempel is er een impuls; het model van de EPSP's geldt dan niet meer. */
export function potentiaal(ms, sit, m = STANDAARD) {
  const v = vuurt(sit, m), impuls = v !== null && ms >= v;
  return { mV: impuls ? null : m.rust + som(ms, sit, m), impuls, vuurt: v };
}

const VERWACHT = [false, true, false, true];
const modellen = new Map();
/** Het model bij een instelling. Weigert getallen waarbij de vaste zinnen niet meer kloppen. */
export function model(inst) {
  const sleutel = JSON.stringify((inst && inst.model) || {}); if (modellen.has(sleutel)) return modellen.get(sleutel);
  const m = { ...STANDAARD, ...(inst && inst.model) };
  situaties(m).forEach((sit, i) => {
    if ((vuurt(sit, m) !== null) !== VERWACHT[i]) throw new Error(`summatie-animatie: situatie ${i + 1} ${VERWACHT[i] ? 'haalt de drempel niet' : 'haalt de drempel'}; de zinnen kloppen dan niet`);
    if (sit.some(e => e.t + m.duur > m.tmax)) throw new Error('summatie-animatie: een EPSP valt buiten de tijdas');
    if (!VERWACHT[i] && toppen(sit, m).some(p => Math.round(p.mV) >= m.drempel)) throw new Error('summatie-animatie: een top is afgerond gelijk aan de drempel');
  });
  if (m.snel < m.duur || m.ver < m.duur) throw new Error('summatie-animatie: een synaps vuurt opnieuw terwijl haar poorten nog open zijn');
  modellen.set(sleutel, m); return m;
}

export const FASEN = 5;
/** Fase 0 is de rust. Daarna vier fasen die elk op GRENS beginnen, BEWEEG lang lopen en dan stilstaan.
    Bij "minder beweging" toont de leerling t = 0, 0,25, 0,5, 0,75 en 1: elk valt in de stilstand van een eigen fase. */
export const GRENS = [.03, .28, .53, .78], BEWEEG = .19;

/** Wat er op tijdstip t (0 tot 1) te zien is: de fase, de situatie, de tijd in het model (ms) en de potentiaal. */
export function toestand(t, inst) {
  const m = model(inst), fase = GRENS.filter(g => t >= g).length;
  if (!fase) return { fase, sit: [], ms: 0, klaar: true, mV: m.rust, impuls: false, vuurt: null, delen: [], toppen: [], loop: 0 };
  const sit = situaties(m)[fase - 1], deel = klem((t - GRENS[fase - 1]) / BEWEEG), ms = m.tmax * deel, P = potentiaal(ms, sit, m);
  return { fase, sit, ms, klaar: deel >= 1, ...P, delen: delen(ms, sit, m), toppen: toppen(sit, m).filter(p => p.ms <= ms), loop: P.impuls ? klem((ms - P.vuurt) / m.loop) : 0 };
}

/** Een potentiaal zoals hij in het beeld en in de zinnen staat: hele mV, met een echt minteken. */
export const mv = x => { const r = Math.round(x); return (r < 0 ? '−' : '') + Math.abs(r); };
const getal = x => String(x).replace('.', ',');
const LETTERS = { a: 'A', b: 'B' };
export const TITELS = ['In rust', 'In de tijd: ver uit elkaar', 'In de tijd: snel achter elkaar', 'In plaats: na elkaar', 'In plaats: tegelijk'];

/** De vijf vaste zinnen, één per fase. Elk getal komt uit het model. */
export function teksten(inst) {
  const I = { ...LETTERS, ...inst }, m = model(inst), S = situaties(m), a = `synaps ${I.a}`, b = `synaps ${I.b}`;
  const hoogst = sit => mv(Math.max(...toppen(sit, m).map(p => p.mV))), los = toppen(S[2], m).map(p => mv(p.mV));
  return [
    `Het neuron is in rust: ${mv(m.rust)} mV. De drempel ligt bij ${mv(m.drempel)} mV. Synaps ${I.a} en ${b} zijn stil.`,
    `Optellen in de tijd. Synaps ${I.a} vuurt twee keer, met ${getal(m.ver)} ms ertussen. De eerste EPSP is al uitgedoofd als de tweede komt. Hoger dan ${hoogst(S[0])} mV komt de potentiaal niet: geen impuls.`,
    `Nu vuurt ${a} twee keer met maar ${getal(m.snel)} ms ertussen. De eerste EPSP is nog niet uitgedoofd. De tweede komt erbovenop en de som haalt de drempel van ${mv(m.drempel)} mV: er ontstaat een impuls.`,
    `Optellen in plaats. Synaps ${I.a} en ${b} vuren na elkaar, met ${getal(m.ver)} ms ertussen. Hun EPSP's blijven los: ${los[0]} en ${los[1]} mV. Geen impuls.`,
    `Nu vuren ${a} en ${b} tegelijk. Hun EPSP's van ${getal(m.A)} en ${getal(m.B)} mV tellen op. Dat is meer dan de ${getal(m.drempel - m.rust)} mV tot de drempel: er ontstaat een impuls.`
  ];
}

/* Maten van de tekening (viewBox 360 × 370). Boven het neuron, onder de grafiek met dezelfde tijdas in alle vier de situaties. */
const PX0 = 48, PX1 = 346, PY0 = 154, PY1 = 294, ONDER = 4, BOVEN = 4;
const SOMA = [214, 78], KNOP = { a: [66, 56], b: [66, 100] }, AXON0 = 236, AXON1 = 340;
const f1 = x => x.toFixed(1);
/** Plek in de grafiek: tijd (ms) naar x, potentiaal (mV) naar y. De test rekent hiermee elke top en elk merkje na. */
export const opAs = (ms, m = STANDAARD) => PX0 + (PX1 - PX0) * ms / m.tmax;
export const opHoogte = (mV, m = STANDAARD) => PY1 - (PY1 - PY0) * (mV - (m.rust - ONDER)) / (m.drempel + BOVEN - (m.rust - ONDER));

/* De punten van een lijn in de grafiek, van `van` tot `tot` ms, met de knikken (synaps open, synaps dicht) er precies in. */
function lijn(fn, van, tot, sit, m) {
  const T = new Set([van, tot]);
  for (let x = Math.ceil(van * 4) / 4; x < tot; x += .25) T.add(x);
  for (const e of sit) for (const k of [e.t, e.t + m.duur]) if (k > van && k < tot) T.add(k);
  return [...T].sort((p, q) => p - q).map(x => `${f1(opAs(x, m))} ${f1(opHoogte(m.rust + fn(x), m))}`).join('L');
}

/** Tekent het beeld op tijdstip t. Geeft { svg, tekst } terug, zoals gedeeld/uitleghulp.js vraagt. */
export function beeld(t, inst) {
  const I = { ...LETTERS, ...inst }, m = model(inst), S = toestand(t, inst), yR = opHoogte(m.rust, m), yD = opHoogte(m.drempel, m);
  let s = `<svg viewBox="0 0 360 370" xmlns="http://www.w3.org/2000/svg" font-family="inherit">`;
  s += `<text data-fase="${S.fase}" x="14" y="22" font-size="17" font-weight="700" fill="${INKT}">${TITELS[S.fase]}</text>`;

  /* ---- het neuron: twee synapsen op twee dendrieten, het cellichaam en het begin van het axon ---- */
  for (const k of ['a', 'b']) { const [x, y] = KNOP[k]; s += `<path d="M${x + 12} ${y}L${SOMA[0]} ${SOMA[1]}" stroke="${INKT}" stroke-width="11" stroke-linecap="round"/>`; }
  s += `<path d="M${SOMA[0]} ${SOMA[1]}H${AXON1}" stroke="${INKT}" stroke-width="11"/>`;
  for (const k of ['a', 'b']) { const [x, y] = KNOP[k]; s += `<path d="M${x + 12} ${y}L${SOMA[0]} ${SOMA[1]}" stroke="${CEL}" stroke-width="8" stroke-linecap="round"/>`; }
  s += `<circle cx="${SOMA[0]}" cy="${SOMA[1]}" r="22" fill="${CEL}" stroke="${INKT}" stroke-width="1.5"/><path d="M${SOMA[0]} ${SOMA[1]}H${AXON1 + 2}" stroke="${CEL}" stroke-width="8"/><circle cx="${SOMA[0] - 4}" cy="${SOMA[1]}" r="8" fill="#c9a0c9" stroke="${INKT}" stroke-width="1.2"/>`;
  /* het axon is rechts open: daar gaat de impuls verder. De ring is de plek waar de grafiek meet. */
  s += `<circle cx="${AXON0 + 6}" cy="${SOMA[1]}" r="9" fill="none" stroke="${INKT}" stroke-width="2" stroke-dasharray="3 3"/><text x="${AXON0 + 2}" y="${SOMA[1] + 32}" font-size="14" fill="${ZACHT}">begin axon</text>`;
  /* de synapsen: het uiteinde van een ander axon, vlak tegen de dendriet. Hoe voller de kleur, hoe groter de EPSP van die synaps op dit moment. */
  for (const k of ['a', 'b']) {
    const [x, y] = KNOP[k], h = k === 'a' ? m.A : m.B, nu = Math.max(0, ...S.sit.map((e, i) => e.syn === k ? S.delen[i] / h : 0)), open = S.sit.some(e => e.syn === k && S.ms >= e.t && S.ms < e.t + m.duur);
    s += `<path d="M14 ${y}H${x - 10}" stroke="${INKT}" stroke-width="5"/><circle cx="${x}" cy="${y}" r="11" fill="#fff" stroke="${GROEN}" stroke-width="2.5"/>`;
    s += `<circle data-synaps="${k}" data-open="${open ? 1 : 0}" data-gloed="${nu.toFixed(3)}" cx="${x}" cy="${y}" r="${open ? 11 : 8}" fill="${GROEN}" fill-opacity="${nu.toFixed(3)}"/>`;
    s += `<text x="14" y="${k === 'a' ? y - 15 : y + 26}" font-size="15" font-weight="700" fill="${INKT}">synaps ${I[k]}</text>`;
  }
  /* de impuls: een geel bolletje dat pas vertrekt als de som de drempel haalt */
  if (S.impuls) {
    const x = AXON0 + 6 + (AXON1 - AXON0 - 12) * S.loop;
    s += `<circle data-impuls="${S.loop.toFixed(3)}" cx="${f1(x)}" cy="${SOMA[1]}" r="9" fill="${IMPULS}" stroke="${INKT}" stroke-width="1.5"/>`;
    s += `<text x="${AXON1}" y="${SOMA[1] - 16}" font-size="15" font-weight="700" text-anchor="end" fill="${INKT}">impuls</text>`;
  } else if (S.fase && S.klaar) s += `<text data-geen x="${AXON1}" y="${SOMA[1] - 16}" font-size="15" text-anchor="end" fill="${ZACHT}">geen impuls</text>`;

  /* ---- de grafiek: de potentiaal bij het begin van het axon ---- */
  s += `<text x="${PX0}" y="${PY0 - 10}" font-size="14" fill="${ZACHT}">potentiaal in mV, begin van het axon</text>`;
  s += `<rect x="${PX0}" y="${PY0}" width="${PX1 - PX0}" height="${PY1 - PY0}" fill="#fff"/>`;
  s += `<line x1="${PX0}" y1="${f1(yR)}" x2="${PX1}" y2="${f1(yR)}" stroke="${ZACHT}" stroke-width="1.2"/><text x="${PX1}" y="${f1(yR + 16)}" font-size="14" text-anchor="end" fill="${ZACHT}">rust</text>`;
  s += `<line x1="${PX0}" y1="${f1(yD)}" x2="${PX1}" y2="${f1(yD)}" stroke="${DREMPEL}" stroke-width="2" stroke-dasharray="6 4"/><text x="${PX1}" y="${f1(yD - 6)}" font-size="14" text-anchor="end" fill="${DREMPEL}">drempel</text>`;
  s += `<text data-as="mv" x="${PX0 - 6}" y="${f1(yD + 5)}" font-size="15" text-anchor="end" fill="${DREMPEL}">${mv(m.drempel)}</text><text data-as="mv" x="${PX0 - 6}" y="${f1(yR + 5)}" font-size="15" text-anchor="end" fill="${INKT}">${mv(m.rust)}</text>`;
  s += `<path d="M${PX0} ${PY0}V${PY1}H${PX1}" fill="none" stroke="${INKT}" stroke-width="2"/>`;
  for (let ms = 0; ms <= m.tmax; ms += 10) {
    const x = opAs(ms, m), eind = ms + 10 > m.tmax;
    s += `<line x1="${f1(x)}" y1="${PY1}" x2="${f1(x)}" y2="${PY1 + 5}" stroke="${INKT}" stroke-width="2"/><text data-as="tijd" x="${f1(x)}" y="${PY1 + 47}" font-size="15" text-anchor="${ms ? eind ? 'end' : 'middle' : 'start'}" fill="${INKT}">${ms}${eind ? ' ms' : ''}</text>`;
  }
  if (S.fase) {
    const tot = S.vuurt !== null ? Math.min(S.ms, S.vuurt) : S.ms;
    /* onder de as: wie vuurt wanneer (verschijnt op het moment zelf) */
    const momenten = new Map(); for (const e of S.sit) if (S.ms >= e.t) momenten.set(e.t, [...(momenten.get(e.t) || []), I[e.syn]]);
    for (const [ms, wie] of momenten) { const x = opAs(ms, m); s += `<path d="M${f1(x)} ${PY1 + 7}l-5 8h10z" fill="${GROEN}" stroke="${INKT}" stroke-width="1"/><text data-vuur="${ms}" x="${f1(x)}" y="${PY1 + 29}" font-size="14" font-weight="700" text-anchor="middle" fill="${INKT}">${wie.join('+')}</text>`; }
    /* elke EPSP apart (stippellijn): wat die ene synaps alleen zou doen */
    S.sit.forEach((e, i) => { if (S.ms > e.t) s += `<path data-epsp="${e.syn}" d="M${lijn(x => epsp(x - e.t, hoogte(e, m), m), e.t, S.ms, [e], m)}" fill="none" stroke="${GROEN}" stroke-width="2" stroke-dasharray="4 3"/>`; });
    /* de som: de echte potentiaal, tot de drempel is gehaald */
    if (tot > 0) s += `<path data-som d="M${lijn(x => som(x, S.sit, m), 0, tot, S.sit, m)}" fill="none" stroke="${INKT}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>`;
    for (const p of S.toppen) s += `<text data-top="${p.ms}" x="${f1(opAs(p.ms, m) + 5)}" y="${f1(opHoogte(p.mV, m) - 8)}" font-size="19" font-weight="700" text-anchor="end" fill="${INKT}" stroke="#fff" stroke-width="4" paint-order="stroke">${mv(p.mV)}</text>`;
    if (S.impuls) {
      /* drempel gehaald: de potentiaal schiet omhoog, de grafiek uit. Dat is de impuls. */
      const x = opAs(S.vuurt, m);
      s += `<path d="M${f1(x)} ${f1(yD)}V${PY0 + 9}" stroke="${INKT}" stroke-width="3"/><path d="M${f1(x)} ${PY0 - 1}l-6 11h12z" fill="${INKT}"/>`;
      s += `<circle data-kruis="${S.vuurt.toFixed(3)}" cx="${f1(x)}" cy="${f1(yD)}" r="6" fill="${IMPULS}" stroke="${INKT}" stroke-width="2"/><text x="${f1(x + 12)}" y="${PY0 + 14}" font-size="15" font-weight="700" fill="${INKT}">impuls</text>`;
    }
    /* de tijd loopt: een dunne streep op de tijdas */
    if (!S.klaar) s += `<line data-nu="${S.ms.toFixed(2)}" x1="${f1(opAs(S.ms, m))}" y1="${PY1 - 8}" x2="${f1(opAs(S.ms, m))}" y2="${PY1 + 5}" stroke="${DREMPEL}" stroke-width="3"/>`;
  }
  /* legenda */
  s += `<line x1="14" y1="359" x2="40" y2="359" stroke="${GROEN}" stroke-width="2" stroke-dasharray="4 3"/><text x="46" y="364" font-size="14" fill="${INKT}">elke EPSP apart</text>`;
  s += `<line x1="200" y1="359" x2="226" y2="359" stroke="${INKT}" stroke-width="3"/><text x="232" y="364" font-size="14" fill="${INKT}">de som</text>`;
  return { svg: s + '</svg>', tekst: teksten(inst)[S.fase] };
}

/** Registreert de animatie onder een naam. Doet niets buiten de browser (of het controlescript), want dan bestaat UitlegHulp niet. */
export function summatieAnimatie(naam, inst) {
  if (typeof window === 'undefined' || !window.UitlegHulp) return;
  model(inst);   // een instelling die niet past, valt hier al om
  window.UitlegHulp.animaties[naam] = {
    duur: 34000, fasen: FASEN,
    naam: 'Een neuron met twee stimulerende synapsen en een grafiek van de potentiaal bij het begin van het axon. EPSP’s tellen op: eerst in de tijd, dan in plaats. Haalt de som de drempel, dan ontstaat er een impuls.',
    teken: t => beeld(t, inst)
  };
}
