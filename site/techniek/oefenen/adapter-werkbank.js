// Adapter: sluit de werkbank-labs aan op de oefenmotor "Oefenen op het model" (zie LEESMIJ.md).
// - canvasModule: Fiets en Trein en spoor (fietstechnieklab/werkbank.js, tekening op een canvas,
//   model met init/step/read).
// - svgModule: Schepen en Vliegtuig en helikopter (bronnen/scheepvaart-luchtvaarttechniek, tekening in SVG,
//   model met model(p, s) en metrics met readMetric).
// De adapter maakt van zo'n proef een module in de vorm die motor.js verwacht: inputs, model(params, t),
// metrics(resultaat) en draw() met labels voor Wijs aan. motor.js en oefenen.js blijven ongewijzigd.
import {esc} from './motor.js';

const rond = x => Math.round(x * 10) / 10;
const zonderCijfers = naam => naam && !/\d/.test(naam);

// Labels in de vorm van label() uit machines/beeld.js, zodat motor.js ze herkent (labelsUit).
// Ze zijn onzichtbaar; oefenen.js vervangt ze bij Wijs aan door genummerde punten.
export function labelMarkup(labels) {
  return labels.map(l => `<g class="machine-label"><path d="M${rond(l.x)} ${rond(l.y)} L${rond(l.x)} ${rond(l.y)}" stroke="none"/><circle r="0"/><text visibility="hidden">${esc(l.naam)}</text></g>`).join('');
}

// Instellingen van de oefenvragen per module, met namen in gewone taal.
// cfg: {namen: {oude meetnaam: nieuwe naam}, velden: {id: nieuwe naam}, metingen: [oude namen die meedoen],
//       verberg: [veld-id's die niet in vragen komen], start: {id: startwaarde}, tijd, wijs: [labelnamen],
//       onderdelen: {labelnaam: naam in gewone taal},
//       waarom, hints, reken, vragen, vast, uitsluiten}
function oefenCfg(cfg, namen) {
  const {velden, verberg, start, wijs, onderdelen, keuzes, namen: _n, metingen, ...rest} = cfg;
  return {...rest, metingen: metingen ? metingen.map(n => namen[n] ?? n) : undefined, uitsluiten: [...(cfg.uitsluiten ?? []), ...(verberg ?? [])]};
}

// ---------- canvas (Fiets, Trein en spoor) ----------

// Een canvas-context die niets tekent, maar wel de transformaties bijhoudt. Daarmee vinden we
// waar de labels in de tekening staan, ook in node (modeltest).
function meetContext() {
  let m = [1, 0, 0, 1, 0, 0];
  const stapel = [];
  const mul = (a, b) => [a[0] * b[0] + a[2] * b[1], a[1] * b[0] + a[3] * b[1], a[0] * b[2] + a[2] * b[3], a[1] * b[2] + a[3] * b[3],
    a[0] * b[4] + a[2] * b[5] + a[4], a[1] * b[4] + a[3] * b[5] + a[5]];
  const leeg = () => ({addColorStop() {}, width: 0});
  const eigen = {
    save: () => stapel.push(m), restore: () => { m = stapel.pop() ?? m; },
    translate: (x, y) => { m = mul(m, [1, 0, 0, 1, x, y]); },
    scale: (x, y = x) => { m = mul(m, [x, 0, 0, y, 0, 0]); },
    rotate: a => { m = mul(m, [Math.cos(a), Math.sin(a), -Math.sin(a), Math.cos(a), 0, 0]); },
    transform: (a, b, c, d, e, f) => { m = mul(m, [a, b, c, d, e, f]); },
    setTransform: (a = 1, b = 0, c = 0, d = 1, e = 0, f = 0) => { m = typeof a === 'object' ? [a.a, a.b, a.c, a.d, a.e, a.f] : [a, b, c, d, e, f]; },
    resetTransform: () => { m = [1, 0, 0, 1, 0, 0]; },
    measureText: t => ({width: String(t).length * 8}),
    punt: (x, y) => ({x: m[0] * x + m[2] * y + m[4], y: m[1] * x + m[3] * y + m[5]})
  };
  const waarden = {};
  return new Proxy(eigen, {
    get: (o, k) => k in o ? o[k] : k in waarden ? waarden[k] : leeg,
    set: (o, k, v) => { waarden[k] = v; return true; }
  });
}
// Path2D bestaat niet in node; de meetcontext tekent toch niets.
globalThis.Path2D ??= class { moveTo() {} lineTo() {} arc() {} arcTo() {} quadraticCurveTo() {} bezierCurveTo() {} closePath() {} rect() {} ellipse() {} };

// Waar staan de labels? Geeft [{naam, x, y}] in canvascoördinaten (720 × 400).
export function canvasLabels(scene, tekening, params, toestand) {
  const ctx = meetContext();
  const d = tekening(ctx);
  const uit = [];
  d.label = (x, y, x2, y2, naam) => { uit.push({naam: String(naam), ...ctx.punt(x, y)}); };
  try { scene(d, params, toestand, false); } catch { /* een onvolledige meting geeft gewoon minder labels */ }
  return uit;
}

export function canvasModule(bron, {scene, tekening, cfg = {}, dt = 0.02}) {
  const keuzes = Object.fromEntries(bron.inputs.filter(i => i.options).map(i => [i.id, i.options]));
  const basis = Object.fromEntries(bron.inputs.map(i => [i.id, i.initial]));
  const namen = cfg.namen ?? {};
  // Van motorparameters (keuze als tekst) naar de parameters van de proef (keuze als nummer).
  const naarBron = p => {
    const q = {...basis, ...p};
    for (const [id, opties] of Object.entries(keuzes)) if (typeof q[id] === 'string') q[id] = Math.max(0, opties.indexOf(q[id]));
    return q;
  };
  const wijs = cfg.wijs ? new Set(cfg.wijs) : null;
  const inputs = bron.inputs.map(i => {
    const naam = cfg.velden?.[i.id] ?? i.label;
    const begin = cfg.start?.[i.id] ?? i.initial;
    return i.options ? {id: i.id, name: naam, values: i.options, value: i.options[begin]}
      : {id: i.id, name: naam, unit: i.unit ?? '', min: i.min, max: i.max, step: i.step, value: begin};
  });
  const module = {
    id: bron.id, title: bron.title, code: bron.code, inputs,
    steps: [], questions: [vraagUitBank(bron)].filter(Boolean),
    naarBron,
    model(p, t = 0) {
      const q = naarBron(p);
      const s = bron.init(q);
      const n = Math.round(t / dt);
      for (let i = 0; i < n; i++) bron.step(q, s, dt);
      return {q, s};
    },
    metrics(r) {
      return bron.read(r.q, r.s).filter(m => m.value !== null && m.value !== undefined)
        .map(m => ({name: namen[m.name] ?? m.name, value: m.value, unit: m.unit ?? '', digits: m.decimals ?? 1}));
    },
    draw(p, r) {
      const labels = canvasLabels(scene, tekening, r.q, r.s)
        .filter(l => zonderCijfers(l.naam) && (!wijs || wijs.has(l.naam)))
        .map(l => ({...l, naam: cfg.onderdelen?.[l.naam] ?? l.naam}));
      return labelMarkup(labels);
    }
  };
  module.oefenen = {tijd: cfg.tijd ?? 2, ...oefenCfg(cfg, namen)};
  return module;
}

// De bestaande begripvraag van de proef (module.question) als begripvraag voor Kijk en benoem.
function vraagUitBank(bron) {
  const q = bron.question;
  if (!q) return null;
  const [prompt, opties, goed, uitleg] = q;
  return {prompt, correct: opties[goed], options: opties, feedback: uitleg, level: 0};
}

// ---------- SVG (Schepen, Vliegtuig en helikopter) ----------

export function svgModule(bron, {draw, readMetric, cfg = {}}) {
  const namen = cfg.namen ?? {};
  const alleen = cfg.metingen ? new Set(cfg.metingen) : null;
  // keuzes: {veld-id: {'Zoet water': 1000, 'Zout water': 1025}} maakt van een schuif een keuzelijst in Oefenen.
  const keuzes = cfg.keuzes ?? {};
  const inputs = bron.inputs.map(f => {
    const naam = cfg.velden?.[f.id] ?? f.name;
    if (keuzes[f.id]) {
      const values = Object.keys(keuzes[f.id]);
      return {id: f.id, name: naam, values, value: values.find(k => keuzes[f.id][k] === f.value) ?? values[0]};
    }
    return {...f, name: naam, value: cfg.start?.[f.id] ?? f.value};
  });
  const naarBron = p => {
    const q = {...p};
    for (const [id, kaart] of Object.entries(keuzes)) if (typeof q[id] === 'string' && q[id] in kaart) q[id] = kaart[q[id]];
    return q;
  };
  const stap = cfg.dt ?? 0.2;
  const module = {
    id: bron.id, title: bron.title, code: bron.code, inputs, steps: [], naarBron,
    questions: [begripUitQuiz(bron)].filter(Boolean),
    model(motorParams, t = 0) {
      const p = naarBron(motorParams);
      let s = bron.initial ? bron.initial(p) : {};
      if (bron.advance && t > 0) {
        const n = Math.ceil(t / stap);
        for (let i = 0; i < n; i++) s = bron.advance(p, s, t / n, (i + 1) * t / n);
      }
      return {p, s, r: bron.model(p, s)};
    },
    metrics(res) {
      return bron.metrics.filter(m => !alleen || alleen.has(m.name))
        .map(m => ({name: namen[m.name] ?? m.name, value: readMetric(m, res.r), unit: m.unit ?? '', digits: m.digits ?? 1}));
    },
    draw(p, res, t) {
      const wijs = cfg.wijs ? new Set(cfg.wijs) : null;
      // partPositions(p, r): onderdelen die met het model meebewegen (bijvoorbeeld een schip dat dieper zakt).
      const plek = bron.partPositions?.(res.p, res.r);
      return draw(bron.id, res.p, res.r, t) + labelMarkup(bron.parts.map(([naam, , x, y], i) => ({naam, x: plek?.[i]?.[0] ?? x, y: plek?.[i]?.[1] ?? y}))
        .filter(({naam}) => !wijs || wijs.has(naam)).map(l => ({...l, naam: cfg.onderdelen?.[l.naam] ?? l.naam})));
    }
  };
  module.oefenen = {tijd: cfg.tijd ?? (bron.advance ? 30 : 0), ...oefenCfg(cfg, namen)};
  // metingen is al toegepast in metrics(); de motor hoeft niet nog eens te filteren.
  delete module.oefenen.metingen;
  return module;
}

function begripUitQuiz(bron) {
  const q = bron.quiz;
  if (!q) return null;
  const [prompt, goed, a, b, uitleg] = q;
  return {prompt, correct: goed, options: [goed, a, b], feedback: uitleg, level: 0};
}
