// Oefenen op het model — de rekenkern zonder DOM.
// Maakt vragen uit het model van een proef (module), kijkt antwoorden na,
// houdt rondes bij en past de hulp aan. Zie LEESMIJ.md in deze map.

import {afgerondGoed} from './getal.js';

export const HULP = ['Zelfstandig', 'Minder hulp', 'Met hulp'];
export const RONDE = {kort: {lengte: 6, beheerst: 5}, lang: {lengte: 10, beheerst: 8}};

// De voorbeeldzin bij een stap is per lab en per onderdeel verschillend: zie voorbeeldVoor().
// Hier staat alleen een neutrale terugval die bij elk onderdeel past.
export const NEUTRAAL = {
  kijk: 'Zoek een onderdeel in de tekening en leg uit wat het doet.',
  voorspel: 'Je zet één instelling hoger. Wordt een meetwaarde groter, kleiner of blijft hij gelijk?',
  stel: 'Zet een schuif zo dat een meetwaarde precies op het doel komt.',
  reken: 'Kies de formule, vul de meetwaarden in en reken het antwoord uit.',
  mix: 'Wijs aan, voorspel, stel in en reken.'
};
export const STAPPEN = [
  {id: 'kijk', titel: 'Kijk en benoem', zin: 'Wijs onderdelen aan in de tekening en leg uit wat ze doen.', voorbeeld: NEUTRAAL.kijk, soorten: ['wijs', 'begrip'], ronde: 'kort'},
  {id: 'voorspel', titel: 'Voorspel en test', zin: 'Je verandert één instelling. Voorspel wat een meetwaarde doet. Daarna test het model je voorspelling.', voorbeeld: NEUTRAAL.voorspel, soorten: ['voorspel', 'categorie'], ronde: 'kort'},
  {id: 'stel', titel: 'Stel in', zin: 'Zet een schuif zo dat de meting op het doel komt, net als een operator.', voorbeeld: NEUTRAAL.stel, soorten: ['stel'], ronde: 'kort'},
  {id: 'reken', titel: 'Reken in stappen', zin: 'Kies de formule, vul de meetwaarden in en reken uit.', voorbeeld: NEUTRAAL.reken, soorten: ['reken'], ronde: 'kort'},
  {id: 'mix', titel: 'Alles door elkaar', zin: 'Alle soorten vragen van dit onderdeel gemengd.', voorbeeld: NEUTRAAL.mix, soorten: '*', ronde: 'lang'}
];

// ---------- hulpjes ----------
export function maakRng(seed = Date.now()) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
export const kies = (rng, lijst) => lijst[Math.floor(rng() * lijst.length)];
export function schud(rng, lijst) {
  const a = [...lijst];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
export const rond = (x, d = 1) => Math.round(x * 10 ** d) / 10 ** d;
export const fmt = (x, d = 1) => typeof x === 'number'
  ? rond(x, d).toLocaleString('nl-NL', {maximumFractionDigits: d, useGrouping: false})
  : String(x);
export function leesGetal(tekst) {
  let s = String(tekst ?? '').trim().replace(/\s/g, '').replace(/^≈/, '').replace('−', '-');
  if (s.includes('.') && s.includes(',')) s = s.replace(/\./g, '');
  s = s.replace(',', '.');
  return /^-?\d+(\.\d+)?(e-?\d+)?$/i.test(s) ? Number(s) : NaN;
}
export const esc = v => String(v).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'})[c]);
const klein = s => s.charAt(0).toLowerCase() + s.slice(1);
const groot = s => s.charAt(0).toUpperCase() + s.slice(1);
const metEenheid = (waarde, eenheid) => `${waarde}${eenheid ? ' ' + eenheid : ''}`;

export const standaard = module => Object.fromEntries((module.inputs ?? []).map(f => [f.id, f.value]));
export function tijdVan(module) {
  if (Number.isFinite(module.oefenen?.tijd)) return module.oefenen.tijd;
  const fasen = (module.steps ?? []).map(s => s[2]).filter(Number.isFinite);
  return fasen.length ? Math.max(...fasen) : 0.5;
}
// Metingen als Map naam → {value, unit, digits}.
// Uitkomsten worden onthouden: sommige modellen (productielijnen) rekenen een hele tijdlijn door.
const geheugen = new WeakMap();
export function metingen(module, params, t) {
  if (!geheugen.has(module)) geheugen.set(module, new Map());
  const g = geheugen.get(module), sleutel = JSON.stringify(params) + '|' + t;
  if (!g.has(sleutel)) {
    if (g.size > 3000) g.clear();
    const r = module.model(params, t);
    g.set(sleutel, new Map(module.metrics(r, params).map(m => [m.name, m])));
  }
  return g.get(sleutel);
}
const getoond = m => fmt(m.value, m.digits ?? 1);

// Waarden van een schuif: zes punten van min tot max, op de stapgrootte.
export function reeks(veld, aantal = 6) {
  const uit = new Set();
  for (let i = 0; i < aantal; i++) uit.add(opStap(veld, veld.min + (veld.max - veld.min) * i / (aantal - 1)));
  return [...uit];
}
export function opStap(veld, x) {
  const stap = veld.step || 1;
  const w = veld.min + Math.round((x - veld.min) / stap) * stap;
  return rond(Math.min(veld.max, Math.max(veld.min, w)), 6);
}
const willekeurig = (rng, veld) => veld.values ? kies(rng, veld.values) : opStap(veld, veld.min + rng() * (veld.max - veld.min));
function zet(module, params, id, waarde) {
  const p = {...params, [id]: waarde};
  module.change?.(p, id);
  return p;
}

// Labels uit de tekening (gemaakt met label() in machines/beeld.js).
export function labelsUit(svg) {
  const uit = [], namen = new Set();
  const re = /<g class="machine-label"><path d="M([\d.-]+) ([\d.-]+) L[^"]*"[^>]*\/><circle[^>]*\/><text[^>]*>([^<]+)<\/text><\/g>/g;
  for (const [, x, y, naam] of String(svg).matchAll(re)) {
    const n = naam.trim();
    if (n.length < 3 || namen.has(n) || /^[\d\s.,]+$/.test(n)) continue;
    namen.add(n);
    uit.push({naam: n, x: Number(x), y: Number(y)});
  }
  return uit;
}
const teken = (module, params, t) => {
  const v = {overlay: module.overlays?.[0], flow: true, labels: true};
  try { return module.draw ? module.draw(params, module.model(params, t), t, v) : ''; } catch { return ''; }
};

// ---------- analyse van een module ----------
const cache = new WeakMap();
const relatief = (a, b) => Math.abs(b - a) / Math.max(Math.abs(a), Math.abs(b), 1e-9);

export function analyseer(module) {
  if (cache.has(module)) return cache.get(module);
  const cfg = module.oefenen ?? {};
  const uit = new Set(['Fase', ...(cfg.uitsluiten ?? [])]);
  const t = tijdVan(module);
  const basis = standaard(module);
  const res = {t, basis, getallen: [], teksten: [], relaties: [], categorieen: [], labels: []};
  cache.set(module, res);
  if (!module.inputs?.length && !cfg.vragen) return res;
  let m0, m1;
  try { m0 = metingen(module, basis, t); m1 = metingen(module, basis, t + 0.0137); } catch { m0 = new Map(); m1 = m0; }
  const alleen = cfg.metingen ? new Set(cfg.metingen) : null;
  for (const [naam, m] of m0) {
    if (uit.has(naam) || (alleen && !alleen.has(naam))) continue;
    const stabiel = getoond(m) === getoond(m1.get(naam) ?? {value: NaN});
    if (!stabiel) continue;
    if (typeof m.value === 'number' && Number.isFinite(m.value)) res.getallen.push(naam);
    else if (typeof m.value === 'string') res.teksten.push(naam);
  }
  const tekstwaarden = new Map(res.teksten.map(n => [n, new Set([m0.get(n).value])]));
  for (const veld of module.inputs ?? []) {
    if (uit.has(veld.id)) continue;
    const waarden = veld.values ?? reeks(veld);
    const rijen = waarden.map(w => { try { return metingen(module, zet(module, basis, veld.id, w), t); } catch { return null; } });
    if (rijen.some(r => !r)) continue;
    for (const naam of res.getallen) {
      const ys = rijen.map(r => r.get(naam)?.value);
      if (!ys.every(Number.isFinite)) continue;
      let op = 0, neer = 0;
      for (let i = 1; i < ys.length; i++) {
        if (relatief(ys[i - 1], ys[i]) < 1e-6) continue;
        if (ys[i] > ys[i - 1]) op++; else neer++;
      }
      const totaal = relatief(Math.min(...ys), Math.max(...ys));
      const soort = totaal < 1e-6 ? 'geen' : !veld.values && op && !neer && totaal > 0.08 ? 'stijgt'
        : !veld.values && neer && !op && totaal > 0.08 ? 'daalt' : totaal > 0.05 ? 'wisselend' : 'zwak';
      res.relaties.push({veld: veld.id, meting: naam, soort, keuze: Boolean(veld.values)});
    }
    for (const naam of res.teksten) {
      const ws = rijen.map(r => r.get(naam)?.value);
      ws.forEach(w => typeof w === 'string' && tekstwaarden.get(naam).add(w));
      if (new Set(ws).size > 1) res.categorieen.push({veld: veld.id, meting: naam});
    }
  }
  res.tekstwaarden = tekstwaarden;
  res.categorieen = res.categorieen.filter(c => tekstwaarden.get(c.meting).size >= 3);
  res.labels = labelsUit(teken(module, basis, t));
  return res;
}

// ---------- sjablonen ----------
// Elk sjabloon: {id, soort, stap, niveau, model:true|false, maak(rng, ctx) → vraag}
const sjabloonCache = new WeakMap();
export function sjablonen(module) {
  if (!sjabloonCache.has(module)) {
    // Houd alleen sjablonen over die met willekeurige startwaarden ook echt een vraag opleveren.
    const rng = maakRng(20261213);
    sjabloonCache.set(module, alleSjablonen(module).filter(s => {
      if (!s.model) return true;
      let gelukt = 0;
      for (let i = 0; i < 3; i++) { try { if (s.maak(rng, i % 3)) gelukt++; } catch { /* telt als mislukt */ } }
      return gelukt >= 2;
    }));
  }
  return sjabloonCache.get(module);
}
function alleSjablonen(module) {
  const a = analyseer(module);
  const cfg = module.oefenen ?? {};
  const lijst = [];
  const veldVan = id => module.inputs.find(f => f.id === id);
  if (a.labels.length >= 3) {
    for (const l of a.labels) lijst.push({id: `wijs:${l.naam}`, soort: 'wijs', stap: 'kijk', model: true, maak: (rng, h) => maakWijs(module, l.naam, rng, h)});
  }
  let geen = 0;
  for (const r of a.relaties) {
    if (r.soort === 'zwak') continue;
    if (r.soort === 'geen') {
      // Een paar "heeft geen invloed"-vragen zijn leerzaam; meer niet.
      if (geen >= 2 || !a.relaties.some(x => x.veld === r.veld && ['stijgt', 'daalt'].includes(x.soort))) continue;
      geen++;
    }
    lijst.push({id: `voorspel:${r.veld}:${r.meting}`, soort: 'voorspel', stap: 'voorspel', model: true, maak: (rng, h) => maakVoorspel(module, veldVan(r.veld), r.meting, rng, h)});
    if (['stijgt', 'daalt'].includes(r.soort) && !r.keuze) {
      lijst.push({id: `stel:${r.veld}:${r.meting}`, soort: 'stel', stap: 'stel', model: true, maak: (rng, h) => maakStel(module, veldVan(r.veld), r.meting, r.soort, rng, h)});
    }
  }
  for (const c of a.categorieen) {
    lijst.push({id: `categorie:${c.veld}:${c.meting}`, soort: 'categorie', stap: 'voorspel', model: true, maak: (rng, h) => maakCategorie(module, veldVan(c.veld), c.meting, rng, h)});
  }
  for (const r of cfg.reken ?? []) {
    lijst.push({id: `reken:${r.id}`, soort: 'reken', stap: 'reken', niveau: r.niveau ?? 0, model: true, maak: (rng, h) => maakReken(module, r, rng, h)});
  }
  for (const v of cfg.vragen ?? []) {
    lijst.push({id: `eigen:${v.id}`, soort: v.soort ?? 'eigen', stap: v.stap ?? 'voorspel', niveau: v.niveau ?? 0, model: true, maak: (rng, h) => normaliseer(v.maak(rng, {module, hulp: h, analyse: a, standaard: standaard(module), t: tijdVan(module)}), v, rng)});
  }
  (module.questions ?? []).forEach((q, i) => {
    lijst.push({id: `begrip:${i}`, soort: 'begrip', stap: 'kijk', niveau: q.level ?? 0, model: false, maak: rng => maakBegrip(q, rng)});
  });
  return lijst;
}
export const modelvragen = module => sjablonen(module).filter(s => s.model);

// Willekeurige startwaarden voor de andere schuiven (licht rond de standaard).
function startwaarden(module, rng, behalve) {
  const p = {...standaard(module)};
  for (const f of module.inputs ?? []) {
    if (f.id === behalve || f.values || (module.oefenen?.vast ?? []).includes(f.id)) continue;
    if (rng() < 0.5) continue;
    const spreiding = (f.max - f.min) * 0.25;
    p[f.id] = opStap(f, p[f.id] + (rng() * 2 - 1) * spreiding);
  }
  return p;
}

function maakWijs(module, naam, rng, hulp) {
  const t = tijdVan(module);
  let params = startwaarden(module, rng), labels = labelsUit(teken(module, params, t));
  if (!labels.some(l => l.naam === naam)) { params = standaard(module); labels = labelsUit(teken(module, params, t)); }
  const doel = labels.find(l => l.naam === naam);
  const aantal = hulp >= 2 ? 3 : hulp === 1 ? 5 : labels.length;
  const anderen = schud(rng, labels.filter(l => l !== doel)).slice(0, Math.max(2, aantal - 1));
  const punten = schud(rng, [doel, ...anderen]).map((l, i) => ({...l, nr: i + 1}));
  const nr = punten.find(p => p.naam === naam).nr;
  const links = doel.x < 320 ? 'linker' : 'rechter', boven = doel.y < 181 ? 'boven' : 'onder';
  return {
    soort: 'wijs', tag: 'wijs aan', vraag: 'Waar zit dit onderdeel in de tekening?', groot: naam,
    params, t, punten, dek: [],
    stappen: [{
      soort: 'punt', titel: 'Kies het juiste punt', instructie: 'Klik op een genummerd punt in de tekening of op een knop hieronder.',
      punten, doel: nr,
      hint: `Het onderdeel zit in de ${links} helft van de tekening, aan de ${boven}kant.`,
      goedTekst: `Punt ${nr} is ${klein(naam)}.`,
      fout: k => { const p = punten.find(x => x.nr === k); return `Punt ${k} is ${klein(p.naam)}. Dat is een ander onderdeel. Zoek ${klein(naam)}.`; }
    }]
  };
}

const richting = (a, b) => relatief(a, b) < 1e-6 ? 'gelijk' : b > a ? 'stijgt' : 'daalt';
const KEUZE = {stijgt: 'Neemt toe', daalt: 'Neemt af', gelijk: 'Blijft gelijk'};

function maakVoorspel(module, veld, meting, rng, hulp) {
  const t = tijdVan(module);
  const cfg = module.oefenen ?? {};
  let kandidaat = null;
  for (let poging = 0; poging < 40 && !kandidaat; poging++) {
    const basis = poging < 25 ? startwaarden(module, rng, veld.id) : standaard(module);
    const a = willekeurig(rng, veld), b = willekeurig(rng, veld);
    if (a === b || (!veld.values && Math.abs(b - a) < (veld.max - veld.min) * 0.2)) continue;
    const pa = zet(module, basis, veld.id, a), pb = zet(module, basis, veld.id, b);
    let ma, mb;
    try { ma = metingen(module, pa, t).get(meting); mb = metingen(module, pb, t).get(meting); } catch { continue; }
    if (!ma || !mb || !Number.isFinite(ma.value) || !Number.isFinite(mb.value)) continue;
    const r = richting(ma.value, mb.value);
    const zichtbaarAnders = getoond(ma) !== getoond(mb);
    if (r !== 'gelijk' && (!zichtbaarAnders || relatief(ma.value, mb.value) < 0.04)) continue;
    if (r === 'gelijk' && zichtbaarAnders) continue;
    kandidaat = {a, b, pa, pb, ma, mb, r};
  }
  if (!kandidaat) return null;
  const {a, b, pa, pb, ma, mb, r} = kandidaat;
  const eenheid = veld.unit ? ' ' + veld.unit : '';
  const van = veld.values ? `van <b>${esc(a)}</b> naar <b>${esc(b)}</b>` : `van <b>${fmt(a, 3)}${eenheid}</b> naar <b>${fmt(b, 3)}${eenheid}</b>`;
  const waarom = cfg.waarom?.[`${veld.id}:${meting}`] ?? '';
  const voor = metEenheid(getoond(ma), ma.unit), na = metEenheid(getoond(mb), mb.unit);
  const test = r === 'gelijk' ? `${meting} bleef ${voor}.` : `${meting} ging van ${voor} naar ${na}.`;
  const opties = ['stijgt', 'daalt', 'gelijk'].map(k => ({
    tekst: KEUZE[k], goed: k === r,
    fout: k === r ? '' : r === 'gelijk'
      ? `Je dacht dat ${klein(veld.name)} invloed heeft op ${klein(meting)}. In dit model hangt ${klein(meting)} daar niet van af.`
      : k === 'gelijk'
        ? `Je dacht dat ${klein(veld.name)} geen invloed heeft op ${klein(meting)}. Die invloed is er wel.`
        : `Je dacht dat ${klein(meting)} ${k === 'stijgt' ? 'toeneemt' : 'afneemt'}. Het is andersom.`
  }));
  const stappen = [];
  const echt = getoond(ma);
  const nep = [...new Set(schud(rng, [ma.value * 2, ma.value / 2, ma.value * 3, ma.value / 3]).map(x => fmt(x, ma.digits ?? 1)).filter(x => x !== echt))];
  if (hulp >= 2 && nep.length >= 2) {
    stappen.push({
      soort: 'keuze', titel: 'Lees eerst af', minHulp: 2,
      instructie: `Kijk bij Meetwaarden onder de tekening. Hoe groot is ${klein(meting)} nu?`,
      opties: schud(rng, [{tekst: metEenheid(echt, ma.unit), goed: true}, ...nep.slice(0, 2).map(x => ({tekst: metEenheid(x, ma.unit), goed: false, fout: `Dat is niet wat er nu staat. Zoek het vakje ${meting} bij Meetwaarden.`}))]),
      goedTekst: `Goed afgelezen. Dit is de waarde vóór de verandering.`
    });
  }
  stappen.push({
    soort: 'keuze', titel: 'Voorspel', instructie: `Wat doet ${klein(meting)}?`, opties,
    hint: cfg.hints?.[veld.id] ?? `Verander in gedachten alleen ${klein(veld.name)}. Welk onderdeel in de tekening merkt dat als eerste? Volg het effect tot aan ${klein(meting)}.`,
    goedTekst: `Je voorspelling klopt. ${waarom}`.trim()
  });
  return {
    soort: 'voorspel', tag: 'voorspel en test',
    vraag: `Je verandert ${klein(veld.name)} ${van}. De rest blijft gelijk.${module.resetOnInput ? ` Je kijkt naar de stand na ${fmt(t)} s.` : ''}`,
    groot: `Wat doet ${klein(meting)}?`,
    params: pa, t, dek: hulp >= 1 ? [] : [meting], dekNa: [],
    na: {params: pb, tekst: `Getest met het model: ${test}`, markeer: meting},
    stappen
  };
}

function maakCategorie(module, veld, meting, rng, hulp) {
  const t = tijdVan(module);
  const a = analyseer(module);
  for (let poging = 0; poging < 40; poging++) {
    const basis = poging < 25 ? startwaarden(module, rng, veld.id) : standaard(module);
    const va = willekeurig(rng, veld), vb = willekeurig(rng, veld);
    if (va === vb) continue;
    const pa = zet(module, basis, veld.id, va), pb = zet(module, basis, veld.id, vb);
    let wa, wb;
    try { wa = metingen(module, pa, t).get(meting)?.value; wb = metingen(module, pb, t).get(meting)?.value; } catch { continue; }
    if (typeof wb !== 'string' || wa === wb) continue;
    const andere = schud(rng, [...a.tekstwaarden.get(meting)].filter(w => w !== wb));
    if (andere.length < 2) continue;
    const opties = [wb, ...andere.slice(0, 2)].map(w => ({
      tekst: w, goed: w === wb,
      fout: w === wa ? `Dit was de melding vóór de verandering. Door ${klein(veld.name)} verandert ${klein(meting)} wel.` : `Deze melding past bij een andere instelling. Denk na over wat ${klein(veld.name)} met de machine doet.`
    }));
    const van = veld.values ? `van <b>${esc(va)}</b> naar <b>${esc(vb)}</b>` : `van <b>${fmt(va, 3)} ${esc(veld.unit)}</b> naar <b>${fmt(vb, 3)} ${esc(veld.unit)}</b>`;
    return {
      soort: 'categorie', tag: 'voorspel en test',
      vraag: `Nu staat bij ${klein(meting)}: <b>${esc(wa)}</b>. Je verandert ${klein(veld.name)} ${van}.`,
      groot: `Wat staat er dan bij ${klein(meting)}?`,
      params: pa, t, dek: [],
      na: {params: pb, tekst: `Getest met het model: ${meting} wordt "${wb}".`, markeer: meting},
      stappen: [{soort: 'keuze', titel: 'Voorspel', instructie: 'Kies de melding die het model geeft.', opties: schud(rng, opties),
        hint: `Bedenk wat ${klein(veld.name)} met het proces doet. Wordt het veiliger, zwaarder of anders van vorm?`,
        goedTekst: `Het model geeft: ${wb}.`}]
    };
  }
  return null;
}

function maakStel(module, veld, meting, soort, rng, hulp) {
  const t = tijdVan(module);
  const meet = (p, w) => metingen(module, zet(module, p, veld.id, w), t).get(meting);
  for (let poging = 0; poging < 40; poging++) {
    const basis = poging < 25 ? startwaarden(module, rng, veld.id) : standaard(module);
    const start = willekeurig(rng, veld), doel = willekeurig(rng, veld);
    if (Math.abs(doel - start) < (veld.max - veld.min) * 0.3) continue;
    let m, mDoel, mStart;
    try { mDoel = meet(basis, doel); mStart = meet(basis, start); m = mDoel; } catch { continue; }
    if (!Number.isFinite(mDoel?.value) || !Number.isFinite(mStart?.value)) continue;
    let ys;
    try { ys = reeks(veld, 10).map(w => meet(basis, w).value); } catch { continue; }
    const monotoon = ys.every((y, i) => i === 0 || (soort === 'stijgt' ? y >= ys[i - 1] - 1e-9 : y <= ys[i - 1] + 1e-9));
    const bereik = Math.max(...ys) - Math.min(...ys);
    if (!monotoon || !(bereik > 0)) continue;
    const stap = veld.step || 1;
    const buren = [doel - 2 * stap, doel + 2 * stap].filter(w => w >= veld.min && w <= veld.max).map(w => meet(basis, w).value);
    const marge = Math.max(...buren.map(w => Math.abs(w - mDoel.value)), Math.abs(mDoel.value) * 0.03);
    const d = m.digits ?? 1;
    const min = rond(mDoel.value - marge, d), max = rond(mDoel.value + marge, d);
    const vs = rond(mStart.value, d);
    if (vs >= min && vs <= max) continue;
    if (min === max || marge > 0.15 * bereik) continue;
    const omhoog = (doel > start);
    const stappen = [];
    if (hulp >= 2) {
      stappen.push({
        soort: 'keuze', titel: 'Welke kant op?', minHulp: 2,
        instructie: `Nu is ${klein(meting)} ${metEenheid(getoond(mStart), m.unit)}. Moet ${klein(veld.name)} hoger of lager?`,
        opties: [
          {tekst: `${veld.name} hoger`, goed: omhoog, fout: `Als ${klein(veld.name)} hoger wordt, ${soort === 'stijgt' ? 'stijgt' : 'daalt'} ${klein(meting)}. Dan ga je van het doel af.`},
          {tekst: `${veld.name} lager`, goed: !omhoog, fout: `Als ${klein(veld.name)} lager wordt, ${soort === 'stijgt' ? 'daalt' : 'stijgt'} ${klein(meting)}. Dan ga je van het doel af.`}
        ],
        hint: `${groot(meting)} moet ${mDoel.value > mStart.value ? 'omhoog' : 'omlaag'}. Gaat dat met een hogere of een lagere ${klein(veld.name)}?`,
        goedTekst: `Goed. ${groot(meting)} ${soort === 'stijgt' ? 'stijgt' : 'daalt'} als ${klein(veld.name)} hoger wordt.`
      });
    }
    stappen.push({
      soort: 'schuif', titel: 'Stel in', veld, start, meting,
      instructie: `Schuif ${klein(veld.name)} tot ${klein(meting)} tussen ${fmt(min, d)} en ${fmt(max, d)} ${m.unit} ligt. Klik dan op Controleer.`,
      min, max, digits: d, eenheid: m.unit,
      meet: w => meet(basis, w),
      hint: `Begin met een grote stap. Kijk of ${klein(meting)} de goede kant op gaat. Ga daarna in kleine stappen verder.`,
      richting: soort
    });
    return {
      soort: 'stel', tag: 'stel in',
      vraag: `Zet ${klein(veld.name)} zo dat ${klein(meting)} ongeveer <b>${metEenheid(getoond(mDoel), m.unit)}</b> wordt.`,
      groot: `${meting}: ${metEenheid(getoond(mDoel), m.unit)}`,
      params: zet(module, basis, veld.id, start), basis, t, dek: hulp >= 2 ? [meting] : [],
      stappen
    };
  }
  return null;
}

// Rekensjabloon uit het model: {id, doel, gegeven:[metingnamen of veld-id's], formule:{juist, fout:[[tekst,denkfout]]},
// bereken:(g)=>getal, eenheid, invullen:(g)=>tekst, fouten:[[(g)=>getal, tekst]], kies:(rng,p)=>p, vraag:(g)=>tekst, niveau}
function maakReken(module, r, rng, hulp) {
  const t = tijdVan(module);
  for (let poging = 0; poging < 30; poging++) {
    let params = startwaarden(module, rng);
    if (r.kies) params = r.kies(rng, params) ?? params;
    let ms;
    try { ms = module.inputs?.length || module.model ? metingen(module, params, t) : new Map(); } catch { continue; }
    const g = {}, regels = [];
    let ok = true;
    for (const naam of r.gegeven) {
      const veld = module.inputs?.find(f => f.id === naam);
      if (veld) { g[naam] = params[naam]; regels.push(`${veld.name}: ${metEenheid(fmt(params[naam], 3), veld.unit)}`); continue; }
      const m = ms.get(naam);
      if (!m || !Number.isFinite(m.value)) { ok = false; break; }
      g[naam] = leesGetal(getoond(m));
      regels.push(`${m.name}: ${metEenheid(getoond(m), m.unit)}`);
    }
    if (!ok) continue;
    const antwoord = r.bereken(g, params);
    if (!Number.isFinite(antwoord) || (r.geldig && !r.geldig(g, params, antwoord))) continue;
    const tol = Math.max(Math.abs(antwoord) * (r.tol ?? 0.03), r.absTol ?? 1e-9);
    const stappen = [];
    const formuleOpties = [{tekst: r.formule.juist, goed: true}, ...r.formule.fout.map(([tekst, fout]) => ({tekst, goed: false, fout}))];
    stappen.push({soort: 'keuze', titel: 'Kies de formule', minHulp: 1, instructie: 'Welke formule hoort bij deze vraag?',
      opties: schud(rng, formuleOpties), hint: `Kijk naar de eenheid van het antwoord: ${r.eenheid}. Welke formule geeft die eenheid?`,
      goedTekst: `Goed. Je gebruikt ${r.formule.juist}.`});
    stappen.push({soort: 'getal', titel: 'Vul in en reken uit', instructie: `Geef je antwoord in ${r.eenheid}.`,
      antwoord, eenheid: r.eenheid, tol, digits: r.digits ?? 2,
      invullen: hulp >= 2 && r.invullen ? r.invullen(g) : '',
      hint: r.invullen ? `Vul in: ${r.invullen(g)}` : `Gebruik ${r.formule.juist}.`,
      fouten: (r.fouten ?? []).map(([f, tekst]) => ({waarde: f(g, params), tekst})),
      goedTekst: `${r.invullen ? r.invullen(g) + ' = ' : ''}${fmt(antwoord, r.digits ?? 2)} ${r.eenheid}.`});
    return {
      soort: 'reken', tag: 'reken in stappen',
      vraag: (r.vraag ? r.vraag(g, params) : `Bereken ${klein(r.doel)}.`) + (regels.length ? `<br><span class="small">Gegeven: ${regels.map(esc).join(' · ')}</span>` : ''),
      groot: `${r.doel} = ? ${r.eenheid}`,
      params, t, dek: [r.doel, ...(r.dek ?? [])],
      na: {params, tekst: `Het model geeft: ${r.doel} ${fmt(antwoord, r.digits ?? 2)} ${r.eenheid}.`, markeer: r.doel},
      stappen
    };
  }
  return null;
}

function maakBegrip(q, rng) {
  if (!q.options) {
    return {soort: 'begrip', tag: 'begrip', vraag: q.prompt, groot: '', dek: [], stappen: [{
      soort: 'getal', titel: 'Reken uit', instructie: `Geef je antwoord in ${q.unit}.`, antwoord: q.answer, eenheid: q.unit,
      tol: q.tolerance, digits: 2, hint: 'Schrijf eerst op welke grootheden je kent. Let op de eenheden.', fouten: [], goedTekst: q.feedback}]};
  }
  const opties = q.options.map(o => ({tekst: o, goed: o === q.correct, fout: `"${o}" klopt niet. Kijk nog eens naar de tekening en denk na over wat dit onderdeel doet.`}));
  const fout = schud(rng, opties.filter(o => !o.goed))[0];
  return {soort: 'begrip', tag: 'begrip', vraag: q.prompt, groot: '', dek: [], stappen: [{
    soort: 'keuze', titel: 'Kies het goede antwoord', instructie: 'Kies één antwoord.', opties: schud(rng, opties),
    hint: `Dit antwoord klopt in elk geval niet: ${fout.tekst}`, goedTekst: q.feedback}]};
}

// Eigen sjablonen mogen een korte vorm gebruiken; maak er een volledige vraag van.
function normaliseer(v, bron, rng) {
  if (!v) return null;
  const uit = {soort: bron.soort ?? 'eigen', tag: v.tag ?? bron.tag ?? 'model', dek: [], ...v};
  uit.stappen = (v.stappen ?? []).map(s => s.soort === 'keuze' && s.opties
    ? {...s, opties: s.vasteVolgorde ? s.opties : schud(rng, s.opties)} : s);
  return uit;
}

// Hulpjes voor eigen sjablonen (zie LEESMIJ.md).
// keuzeStap('Voorspel', 'Wat gebeurt er?', 'Goed antwoord', [['Fout antwoord', 'Denkfout: waarom dit niet klopt.'], ...], {hint, goedTekst})
export const keuzeStap = (titel, instructie, goed, fout, extra = {}) => ({
  soort: 'keuze', titel, instructie,
  opties: [{tekst: goed, goed: true}, ...fout.map(([tekst, f]) => ({tekst, goed: false, fout: f}))], ...extra
});
// getalStap('Reken uit', 'Geef je antwoord in N.', 1178, 'N', {tol, hint, fouten: [{waarde, tekst}], goedTekst})
export const getalStap = (titel, instructie, antwoord, eenheid, extra = {}) => ({
  soort: 'getal', titel, instructie, antwoord, eenheid, digits: 2, fouten: [],
  tol: Math.max(Math.abs(antwoord) * 0.02, 1e-9), ...extra
});

// ---------- nakijken ----------
export function controleer(stap, antwoord) {
  if (stap.soort === 'keuze') {
    const o = stap.opties[antwoord];
    return o?.goed ? {goed: true, tekst: stap.goedTekst ?? ''} : {goed: false, tekst: o?.fout || 'Dit antwoord klopt niet.'};
  }
  if (stap.soort === 'punt') {
    return antwoord === stap.doel ? {goed: true, tekst: stap.goedTekst} : {goed: false, tekst: stap.fout(antwoord)};
  }
  if (stap.soort === 'getal') {
    const x = leesGetal(antwoord);
    if (!Number.isFinite(x)) return {goed: false, leeg: true, tekst: 'Typ een getal. Gebruik een komma voor decimalen.'};
    if (Math.abs(x - stap.antwoord) <= stap.tol || afgerondGoed(stap.antwoord, x)) return {goed: true, tekst: stap.goedTekst ?? ''};
    for (const f of stap.fouten ?? []) {
      if (Number.isFinite(f.waarde) && Math.abs(x - f.waarde) <= Math.max(stap.tol, Math.abs(f.waarde) * 0.02)) return {goed: false, tekst: f.tekst};
    }
    if (stap.antwoord) {
      for (const factor of [1000, 3600, 60, 100, 10]) {
        for (const [k, woord] of [[factor, 'groot'], [1 / factor, 'klein']]) {
          if (Math.abs(x - stap.antwoord * k) <= Math.abs(stap.antwoord * k) * 0.03) {
            return {goed: false, tekst: `Je antwoord is precies ${factor} keer te ${woord}. Controleer de eenheden: zet alles eerst om naar de goede eenheid.`};
          }
        }
      }
      if (Math.abs(x + stap.antwoord) <= stap.tol) return {goed: false, tekst: 'Je hebt het goede getal, maar met het verkeerde teken. Trek je in de goede volgorde af?'};
    }
    return {goed: false, tekst: x > stap.antwoord ? 'Je antwoord is te groot. Kijk welke waarde je invult en of je vermenigvuldigt of deelt.' : 'Je antwoord is te klein. Kijk welke waarde je invult en of je vermenigvuldigt of deelt.'};
  }
  if (stap.soort === 'schuif') {
    const m = stap.meet(antwoord);
    const v = rond(m.value, stap.digits);
    if (v >= stap.min && v <= stap.max) return {goed: true, tekst: `${groot(stap.meting)} is nu ${fmt(m.value, stap.digits)} ${stap.eenheid}. Dat ligt binnen het doel.`};
    const teHoog = v > stap.max;
    const hoger = (stap.richting === 'stijgt') !== teHoog;
    return {goed: false, tekst: `${groot(stap.meting)} is ${fmt(m.value, stap.digits)} ${stap.eenheid}. Dat is te ${teHoog ? 'hoog' : 'laag'}. Zet ${klein(stap.veld.name)} ${hoger ? 'hoger' : 'lager'}.`};
  }
  return {goed: false, tekst: ''};
}
export function juistAntwoord(stap) {
  if (stap.soort === 'keuze') return stap.opties.find(o => o.goed)?.tekst ?? '';
  if (stap.soort === 'punt') return `punt ${stap.doel}`;
  if (stap.soort === 'getal') return `${fmt(stap.antwoord, stap.digits ?? 2)} ${stap.eenheid}`;
  if (stap.soort === 'schuif') return `tussen ${fmt(stap.min, stap.digits)} en ${fmt(stap.max, stap.digits)} ${stap.eenheid}`;
  return '';
}

// ---------- rondes en hulp ----------
export function pool(module, stapId, niveau = 2) {
  const stap = STAPPEN.find(s => s.id === stapId);
  return sjablonen(module).filter(s => (s.niveau ?? 0) <= niveau && (stap.soorten === '*' || s.stap === stapId));
}
export function beschikbareStappen(module, niveau = 2) {
  return STAPPEN.filter(s => s.id === 'mix' ? pool(module, 'mix', niveau).length >= 3 : pool(module, s.id, niveau).length > 0);
}
// Voorbeeldzin bij een stap van het leerpad, passend bij dit lab en dit onderdeel.
// Volgorde: module.oefenen.voorbeelden[stap] → een tekst die het lab zelf zette (stapTeksten)
// → een zin uit het model van dit onderdeel → de neutrale tekst.
const aanhaling = s => `‘${String(s).trim()}’`;
export function voorbeeldVoor(module, stapId) {
  const eigen = module?.oefenen?.voorbeelden?.[stapId];
  if (eigen) return eigen;
  const stap = STAPPEN.find(s => s.id === stapId);
  if (stap && stap.voorbeeld !== NEUTRAAL[stapId]) return stap.voorbeeld;
  let a = null;
  try { a = module ? analyseer(module) : null; } catch { a = null; }
  const veld = id => (module?.inputs ?? []).find(f => f.id === id);
  if (a && stapId === 'kijk' && a.labels.length >= 3) return `Waar zit ${aanhaling(a.labels[0].naam)} in de tekening?`;
  if (a && stapId === 'voorspel') {
    const r = a.relaties.find(x => ['stijgt', 'daalt'].includes(x.soort) && !x.keuze && veld(x.veld));
    if (r) return `Je zet ${aanhaling(veld(r.veld).name)} hoger. Wat doet ${aanhaling(r.meting)}?`;
  }
  if (a && stapId === 'stel') {
    const r = a.relaties.find(x => ['stijgt', 'daalt'].includes(x.soort) && !x.keuze && veld(x.veld));
    if (r) return `Zet ${aanhaling(veld(r.veld).name)} zo dat ${aanhaling(r.meting)} op het doel komt.`;
  }
  if (stapId === 'reken') {
    const r = (module?.oefenen?.reken ?? [])[0];
    if (r?.doel) return `Bereken ${aanhaling(r.doel)} uit de gegeven meetwaarden.`;
  }
  return NEUTRAAL[stapId] ?? stap?.voorbeeld ?? '';
}
export function nieuweRonde(module, stapId, niveau, rng) {
  const stap = STAPPEN.find(s => s.id === stapId);
  const {lengte, beheerst} = RONDE[stap.ronde];
  const p = pool(module, stapId, niveau);
  // Verdeel de soorten eerlijk, en herhaal een sjabloon pas als alles een keer is geweest.
  const perSoort = new Map();
  for (const s of schud(rng, p)) { if (!perSoort.has(s.soort)) perSoort.set(s.soort, []); perSoort.get(s.soort).push(s); }
  const volgorde = [];
  const rijen = schud(rng, [...perSoort.values()]);
  for (let i = 0; volgorde.length < p.length; i++) for (const rij of rijen) if (rij[i]) volgorde.push(rij[i]);
  const reeksen = [];
  while (reeksen.length < lengte && volgorde.length) reeksen.push(volgorde[reeksen.length % volgorde.length]);
  return {stap: stapId, lengte, beheerst, reeks: reeksen.map(s => s.id), i: 0, uitslag: []};
}
export function maakVraag(module, sjabloonId, hulp, rng) {
  const s = sjablonen(module).find(x => x.id === sjabloonId);
  for (let i = 0; i < 4; i++) {
    let v = null;
    try { v = s?.maak(rng, hulp); } catch (e) { v = null; }
    if (v && v.stappen?.length) {
      v.sjabloon = sjabloonId;
      v.stappen = v.stappen.filter(st => (st.minHulp ?? 0) <= hulp);
      return v;
    }
  }
  return null;
}
// LABSTIJL §5: 2 goed op rij vanaf Met hulp of 3 goed op rij vanaf Minder hulp → minder hulp; één fout → meer hulp.
export function pasHulpAan(hulp, opRij, foutloos) {
  if (!foutloos) return {hulp: Math.min(2, hulp + 1), opRij: 0, verandering: hulp < 2 ? 'meer' : ''};
  const n = opRij + 1;
  if ((hulp === 2 && n >= 2) || (hulp === 1 && n >= 3)) return {hulp: hulp - 1, opRij: 0, verandering: 'minder'};
  return {hulp, opRij: n, verandering: ''};
}
export function uitslag(ronde) {
  const foutloos = ronde.uitslag.filter(u => u.foutloos).length;
  return {foutloos, fout: ronde.uitslag.length - foutloos, hints: ronde.uitslag.filter(u => u.hint).length, beheerst: foutloos >= ronde.beheerst};
}
