const cap = (x, a, b) => Math.min(b, Math.max(a, x));
const approach = (initial, target, time, tau) => target + (initial - target) * Math.exp(-time / tau);

export const profiles = {
  noor: {name:'Noor', rest:65, maximum:195, on:35, off:55, power:210},
  milan: {name:'Milan', rest:57, maximum:186, on:29, off:40, power:255},
  sam: {name:'Sam', rest:72, maximum:201, on:44, off:68, power:175}
};

export const protocols = {
  kracht: {name:'Kracht', gain:.046, fitnessTau:13, cost:.091, fatigueTau:2.1},
  snelheid: {name:'Snelheid', gain:.032, fitnessTau:10, cost:.076, fatigueTau:1.55},
  duur: {name:'Uithoudingsvermogen', gain:.043, fitnessTau:17, cost:.070, fatigueTau:1.8}
};

export function energy(t, intensity) {
  const relative = intensity / 100;
  const cp = (.27 + .86 * relative) * Math.exp(-t / (11 - 5 * relative));
  const anaerobic = (.11 + .82 * relative ** 2) * (.28 + (1 - Math.exp(-t / 5))) * Math.exp(-t / (28 + 44 * relative)) + .019;
  const aerobic = .12 + (.62 + .18 * (1 - relative)) * (1 - Math.exp(-t / (24 + 14 * relative)));
  const total = cp + anaerobic + aerobic;
  return {cp:100 * cp/total, glycolysis:100 * anaerobic/total, aerobic:100 * aerobic/total};
}

export function heart(t, {profile, intensity, duration}) {
  const p = profiles[profile];
  const target = p.rest + (p.maximum - p.rest) * intensity / 100;
  const peak = approach(p.rest, target, duration, p.on);
  const bpm = t <= duration ? approach(p.rest, target, t, p.on) : approach(peak, p.rest, t - duration, p.off);
  return {bpm, reserve:100 * (bpm - p.rest)/(p.maximum - p.rest), peak, target};
}

export function sessionDays(frequency, pattern) {
  return Array.from({length:frequency}, (_, i) => pattern === 'cluster' ? i : Math.floor(i * 7 / frequency));
}

// Sessiebelasting volgens de sessie-RPE-methode (Foster): minuten × RPE (1–10).
// Oudere aanroepen met intensity (%) blijven werken: minuten × intensiteit als breuk.
export function load(t, config) {
  const {duration, intensity, rpe, frequency, pattern} = config;
  const one = rpe != null ? duration * rpe : duration * intensity / 100;
  const days = sessionDays(frequency, pattern);
  let cumulative = 0, residue = 0;
  for (const day of days) {
    if (t < day) continue;
    cumulative += one;
    residue += one * Math.exp(-(t - day) / 1.35);
  }
  return {one, total:one * frequency, cumulative, residue, sessions:days};
}

export function interval(t, config) {
  const {profile, intensity, work, rest, repeats, active} = config;
  const block = work + rest;
  const tEnd = repeats * block;
  const at = cap(t, 0, tEnd);
  const cycle = Math.min(repeats - 1, Math.floor(at / block));
  const phase = at - cycle * block;
  const high = profiles[profile].power * intensity / 100;
  const low = active ? profiles[profile].power * .22 : 0;
  const stress = .34 + .56 * intensity / 100;
  const recoveryFloor = active ? .06 : 0;
  const offRate = active ? 43 : 32;
  let fatigue = 0;
  for (let i = 0; i < cycle; i++) {
    fatigue = approach(fatigue, stress, work, 54);
    fatigue = approach(fatigue, recoveryFloor, rest, offRate);
  }
  const inWork = phase < work;
  fatigue = approach(fatigue, stress, Math.min(phase, work), 54);
  if (!inWork) fatigue = approach(fatigue, recoveryFloor, phase - work, offRate);
  const demand = inWork ? high : low;
  return {inWork, cycle:cycle + 1, fatigue:100 * fatigue, demand, power:inWork ? high * (1 - .34 * fatigue) : low};
}

export function adaptation(t, config) {
  const {type, load: dose, spacing, sessions} = config;
  const p = protocols[type];
  let gain = 0, fatigue = 0;
  for (let n = 0; n < sessions; n++) {
    const age = t - n * spacing;
    if (age < 0) break;
    gain += dose * p.gain * Math.exp(-age / p.fitnessTau);
    fatigue += dose * p.cost * Math.exp(-age / p.fatigueTau);
  }
  return {gain, fatigue, capacity:100 + gain - fatigue};
}

export function sample(model, config, end, changes = []) {
  const times = Array.from({length:181}, (_, i) => i * end / 180);
  for (const change of changes) if (change > 0 && change <= end) times.push(change - .00001, change);
  return [...new Set(times)].sort((a,b) => a-b).map(t => [t, model(t, config)]);
}

/* ---------- Schemabouwer: trainingsprincipes ---------- */

export const DAGEN = ['Maandag','Dinsdag','Woensdag','Donderdag','Vrijdag','Zaterdag','Zondag'];
export const DAGKORT = ['Ma','Di','Wo','Do','Vr','Za','Zo'];

export const SOORTEN = {
  rust:{naam:'Rust', kort:'Rust', training:false},
  licht:{naam:'Licht bewegen (wandelen, rustig fietsen)', kort:'Licht', training:false},
  duur:{naam:'Duurtraining (joggen, fietsen, zwemmen)', kort:'Duur', training:true, groep:'cardio'},
  interval:{naam:'Intervaltraining (hard en rustig om de beurt)', kort:'Interval', training:true, groep:'cardio'},
  kracht:{naam:'Krachttraining (hele lichaam)', kort:'Kracht', training:true, groep:'kracht'},
  sport:{naam:'Sporttraining of wedstrijd', kort:'Sport', training:true, groep:'sport'}
};

export const DOELEN = {
  conditie:'Betere conditie (uithoudingsvermogen)',
  kracht:'Sterker worden',
  sport:'Beter worden in mijn sport'
};

// "nu" = ongeveer hoeveel minuten training per week je nu al doet (vuistregel voor de les).
export const NIVEAUS = {
  weinig:{naam:'Ik sport bijna niet', nu:30},
  regelmatig:{naam:'Ik sport 1 tot 3 uur per week', nu:120},
  veel:{naam:'Ik sport meer dan 3 uur per week', nu:240}
};

export const PRINCIPES = {
  overload:'Overload',
  specificiteit:'Specificiteit',
  herstel:'Herstel',
  progressie:'Progressie',
  richtlijn:'Beweegrichtlijn'
};

export const ZWAAR = 7;

export function leegSchema(doel = 'conditie', niveau = 'weinig') {
  return {doel, niveau, dagen:DAGEN.map(() => ({soort:'rust', minuten:0, rpe:1})), verhoog:{duur:false, keer:false, zwaarte:false}};
}

const isTraining = dag => !!SOORTEN[dag.soort]?.training;
const isRust = dag => !isTraining(dag);
const isZwaar = dag => isTraining(dag) && dag.rpe >= ZWAAR;

export function belasting(dag) {
  return isTraining(dag) ? dag.minuten * dag.rpe : 0;
}

export function samenvatting(schema) {
  const s = {training:0, cardio:0, kracht:0, sport:0, minuten:0, beweegminuten:0, punten:0, zwaar:0, rustdagen:0, sessies:{cardio:0, kracht:0, sport:0}};
  for (const dag of schema.dagen) {
    const soort = SOORTEN[dag.soort];
    s.beweegminuten += dag.soort === 'rust' ? 0 : dag.minuten;
    if (!soort.training) { s.rustdagen++; continue; }
    s.training++;
    s.minuten += dag.minuten;
    s[soort.groep] += dag.minuten;
    s.sessies[soort.groep]++;
    s.punten += belasting(dag);
    if (isZwaar(dag)) s.zwaar++;
  }
  return s;
}

const naam = i => DAGEN[(i + 7) % 7].toLowerCase();

function overload(schema, s) {
  const nu = NIVEAUS[schema.niveau].nu;
  const actief = schema.dagen.map((d, i) => i).filter(i => isTraining(schema.dagen[i]));
  if (!s.training) return ['fout', 'Je hebt nog geen training ingevuld. Kies bij een paar dagen een soort training.', []];
  if (!schema.dagen.some(d => isTraining(d) && d.rpe >= 5))
    return ['fout', 'Al je trainingen zijn licht (RPE 4 of lager). Dan krijgt je lichaam te weinig prikkel om zich aan te passen. Maak minstens één training matig zwaar (RPE 5 of 6).', actief];
  if (s.minuten <= nu)
    return ['fout', `Je schema (${s.minuten} minuten) is niet zwaarder dan wat je nu al doet (ongeveer ${nu} minuten). Je lichaam hoeft zich dan niet aan te passen. Train iets langer of één keer vaker.`, actief];
  if (s.minuten > 2 * nu + 90)
    return ['let-op', `Je schema (${s.minuten} minuten) is veel zwaarder dan wat je nu doet (ongeveer ${nu} minuten). Zo'n grote sprong geeft meer kans op blessures. Begin lichter en bouw elke week een beetje op.`, actief];
  return ['goed', `Je schema (${s.minuten} minuten) is net iets zwaarder dan wat je nu doet. Dat is een goede prikkel.`, []];
}

function specificiteit(schema, s) {
  const dagenVan = groep => schema.dagen.map((d, i) => SOORTEN[d.soort].groep === groep ? i : -1).filter(i => i >= 0);
  if (!s.training) return ['fout', 'Vul eerst trainingen in. Dan kijk ik of ze bij je doel passen.', []];
  if (schema.doel === 'conditie') {
    if (!s.sessies.cardio && !s.sessies.sport) return ['fout', 'Je doel is conditie, maar je hebt geen duur-, interval- of sporttraining. Conditie train je door lang of vaak achter elkaar te bewegen.', dagenVan('kracht')];
    if (s.kracht > s.cardio + s.sport) return ['fout', 'Je doel is conditie, maar je traint vooral kracht. Vervang een krachttraining door duur- of intervaltraining.', dagenVan('kracht')];
    return ['goed', 'Je doel is conditie en de meeste trainingen zijn duur-, interval- of sporttraining. Dat past.', []];
  }
  if (schema.doel === 'kracht') {
    if (!s.sessies.kracht) return ['fout', 'Je doel is sterker worden, maar je hebt geen krachttraining. Spieren worden sterker als je ze tegen weerstand laat werken.', []];
    if (s.sessies.kracht < 2) return ['let-op', 'Je hebt één krachttraining per week. Om sterker te worden train je 2 tot 3 keer per week.', dagenVan('kracht')];
    if (s.cardio > 2 * s.kracht) return ['fout', 'Je doel is kracht, maar je traint vooral conditie. Maak van een duurtraining een krachttraining.', dagenVan('cardio')];
    return ['goed', `Je doel is kracht en je traint ${s.sessies.kracht} keer kracht. Dat past.`, []];
  }
  if (!s.sessies.sport) return ['fout', 'Je doel is beter worden in je sport, maar je traint je sport zelf niet. Oefen ook de bewegingen van je sport.', []];
  return ['goed', 'Je traint je sport zelf. Extra duur- of krachttraining kan helpen, als je genoeg hersteltijd houdt.', []];
}

function herstel(schema) {
  const d = schema.dagen;
  const at = i => d[(i + 7) % 7];
  if (!d.some(isTraining)) return ['fout', 'Vul eerst trainingen in.', []];
  if (!d.some(isRust)) return ['fout', 'Je hebt geen rustdag. Je lichaam wordt sterker tijdens het herstel, niet tijdens de training. Maak van minstens één dag een rustdag.', [0,1,2,3,4,5,6]];
  for (let i = 0; i < 7; i++) {
    if (isZwaar(at(i)) && isZwaar(at(i + 1)) && !isRust(at(i + 2)))
      return ['fout', `Je hebt geen hersteldag na twee zware dagen (${naam(i)} en ${naam(i + 1)}). Maak van ${naam(i + 2)} een rustdag of een dag met licht bewegen.`, [(i + 2) % 7]];
  }
  for (let i = 0; i < 7; i++) {
    if (at(i).soort === 'kracht' && at(i + 1).soort === 'kracht' && at(i).rpe >= 5 && at(i + 1).rpe >= 5)
      return ['fout', `Je traint ${naam(i)} en ${naam(i + 1)} allebei kracht. In een beginnersschema train je steeds het hele lichaam. Je spieren hebben dan minstens één dag rust nodig. Laat een dag tussen twee krachttrainingen.`, [(i + 1) % 7]];
  }
  const zwaar = d.filter(isZwaar).length;
  if (zwaar >= 4) return ['let-op', `Je hebt ${zwaar} zware dagen (RPE 7 of hoger). Dat is veel. Maak een paar trainingen rustiger.`, d.map((x, i) => isZwaar(x) ? i : -1).filter(i => i >= 0)];
  return ['goed', 'Na zware dagen heb je genoeg tijd om te herstellen.', []];
}

function progressie(schema) {
  const n = Object.values(schema.verhoog).filter(Boolean).length;
  if (n === 0) return ['let-op', 'Je verhoogt volgende week niets. Na een paar weken went je lichaam aan je schema en word je niet meer beter. Kies één ding om te verhogen.', ['blok']];
  if (n > 1) return ['fout', 'Je verhoogt meer dan één ding tegelijk. Verhoog per week één ding: de duur, het aantal keer of de zwaarte.', ['blok']];
  return ['goed', 'Je verhoogt één ding per week. Zo bouw je rustig op. Bij kracht maak je het pas zwaarder als je alle herhalingen goed kunt doen.', []];
}

function richtlijn(schema, s) {
  const perDag = Math.round(s.beweegminuten / 7);
  const spierBot = schema.dagen.filter(d => (d.soort === 'kracht' || d.soort === 'sport') && d.rpe >= 5).length;
  const tekst = `Je schema geeft gemiddeld ${perDag} minuten bewegen per dag. De richtlijn voor jongeren is elke dag minstens een uur. Fietsen naar school, buitenspelen en gym tellen ook mee.`;
  if (spierBot < 3) return ['let-op', `${tekst} Je doet ${spierBot} keer per week iets voor spieren en botten (kracht of sport). De richtlijn is minstens 3 keer per week.`, []];
  return ['goed', `${tekst} Je doet ${spierBot} keer per week iets voor spieren en botten. Dat past bij de richtlijn.`, []];
}

export function analyseer(schema) {
  const s = samenvatting(schema);
  const uitkomst = {overload:overload(schema, s), specificiteit:specificiteit(schema, s), herstel:herstel(schema), progressie:progressie(schema), richtlijn:richtlijn(schema, s)};
  return Object.entries(uitkomst).map(([id, [status, tekst, dagen]]) => ({id, naam:PRINCIPES[id], status, tekst, dagen}));
}

/* ---------- Hartslag ---------- */

// Zones als percentage van de hartslagreserve (indeling ACSM, 10e editie), met RPE 1–10 en de praattest.
export const ZONES = [
  {id:'licht', naam:'Licht', van:30, tot:40, rpe:'3–4', praat:'Je kunt makkelijk praten en zingen.', doel:'herstel en opwarmen'},
  {id:'matig', naam:'Matig', van:40, tot:60, rpe:'5–6', praat:'Je kunt praten, maar niet zingen.', doel:'basisconditie, lang volhouden'},
  {id:'zwaar', naam:'Zwaar', van:60, tot:85, rpe:'7–8', praat:'Je kunt nog maar een paar woorden zeggen.', doel:'betere conditie, tempo, intervallen'},
  {id:'maximaal', naam:'Zeer zwaar', van:85, tot:100, rpe:'9–10', praat:'Praten lukt niet meer.', doel:'korte sprints, alleen heel kort'}
];

export function karvonen(rust, max, procent) {
  const reserve = max - rust;
  const deel = reserve * procent / 100;
  return {reserve, deel, doel:rust + deel};
}

export function procentReserve(rust, max, hartslag) {
  return 100 * (hartslag - rust) / (max - rust);
}

export function zoneVan(rust, max, hartslag) {
  const p = procentReserve(rust, max, hartslag);
  if (p < 30) return {procent:p, zone:null};
  return {procent:p, zone:ZONES.find(z => p < z.tot) || ZONES.at(-1)};
}

// Schatting van de maximale hartslag met 220 − leeftijd (besluit JT: overal dezelfde, bekende formule).
// De uitkomst is onzeker: bij volwassenen zit hij er vaak 10 slagen of meer naast. Voor jongeren onder 18
// bestaat geen betrouwbare formule; daar is de spreiding nog groter (15 tot 20 slagen, Gelbart e.a.).
export function schatMax(leeftijd) {
  const schatting = 220 - leeftijd;
  const jong = leeftijd < 18;
  const marge = jong ? 20 : 12;
  return {schatting, laag:schatting - marge, hoog:schatting + marge, formule:'220 − leeftijd', jong};
}

// Vaste waarschuwing bij elke uitkomst van 220 − leeftijd.
export const ONZEKER_MAX = 'Deze uitkomst is onzeker: je echte maximum kan 10 slagen of meer hoger of lager zijn. Voor jongeren bestaat geen betrouwbare formule.';
