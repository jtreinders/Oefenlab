// A4b — profielcontract voor de regionale scènegenerator.
// Eén scène = vijf gescheiden delen. Alleen `model` mag ooit de rekenkern bereiken,
// en alleen via modelInvoer(). Illustratiegetallen (pixels, kleuren, dichtheden) zijn nooit
// natuurkundige grootheden. Zie overdracht/weerlab/fase-a4b/ARCHITECTUUR.md.
import {STANDAARD} from '../kern/pakketje.mjs';

export const DELEN = Object.freeze(['geo', 'illustratie', 'model', 'animatie', 'didactiek']);

// Invoer die de bestaande stuwingsregenkern werkelijk gebruikt. Technische rekenstappen
// (stapKm, maxDz, uitvoerKm) horen hier bewust niet bij: die zijn geen leerlingvariabelen.
export const KERN_SLEUTELS = Object.freeze(['temperatuur', 'rv', 'rvLand', 'berghoogte', 'wind', 'efficientie']);
const KERN_GRENZEN = Object.freeze({temperatuur: [-10, 35], rv: [1, 100], rvLand: [1, 100], berghoogte: [0, 3000], efficientie: [0, 1]});

// Woorden die in illustratie/animatie niet als sleutel mogen voorkomen: anders lijkt een
// tekenparameter een fysische grootheid (bijvoorbeeld "neerslag: 0.8" als dichtheid van regenstrepen).
const FYSISCH = /^(temperatuur|temp|rv|rvland|vocht|luchtvochtigheid|neerslag|neerslagmm|verdamping|transpiratie|wind|windsnelheid|druk|luchtdruk|efficientie|debiet|afvoer|smelt|smeltwater|energie|straling|berghoogte|dauwpunt)$/i;

// Soorten informatie die de leerling mag zien (besluit B: geen getal zonder soort).
export const SOORTEN = Object.freeze({
  berekend: 'Berekend: uitkomst van het model in deze app.',
  klimaatgemiddelde: 'Klimaatgemiddelde: gegevens uit een klimatologische dataset.',
  schematisch: 'Schematisch: educatieve voorstelling, niet berekend.'
});

// Koppeling met de rekenkern. 'geen' = deze scène toont geen berekend weer.
// 'stuwingsregen' = de bestaande lokale doorsnede (zee → berg → land) is geldig voor dit beeld.
export const KOPPELINGEN = Object.freeze(['geen', 'stuwingsregen']);
export const WEERWEERGAVE = Object.freeze(['model', 'schematisch', 'geen']);
export const STATIC_LAGEN = Object.freeze(['lucht', 'zee', 'relief', 'kust', 'water', 'vegetatie', 'bodem']);
export const PROCESSEN = Object.freeze(['verdamping', 'condensatie', 'neerslag', 'afstroming', 'infiltratie', 'grondwater', 'transpiratie']);
// 'uit-model': plek volgt uit berekende modelpunten (alleen bij koppeling met de kern).
export const PROCES_STATUS = Object.freeze(['uit-model', 'zoals-getekend', 'zeldzaam', 'seizoensgebonden', 'niet-van-toepassing']);

const isObj = v => v && typeof v === 'object' && !Array.isArray(v);

function sleutelsDoor(obj, pad, f) {
  if (Array.isArray(obj)) obj.forEach((v, i) => sleutelsDoor(v, `${pad}[${i}]`, f));
  else if (isObj(obj)) for (const [k, v] of Object.entries(obj)) { f(k, `${pad}.${k}`, v); sleutelsDoor(v, `${pad}.${k}`, f); }
}

/** Geeft een lijst met fouten. Leeg = geldig. `locaties` is het register uit klimaatlocaties.mjs. */
export function valideerScene(s, locaties = []) {
  const f = [];
  if (!isObj(s)) return ['scène is geen object'];
  if (typeof s.id !== 'string' || !/^[a-z0-9-]+$/.test(s.id)) f.push('id ontbreekt of bevat andere tekens dan a-z, 0-9, -');
  for (const d of DELEN) if (!isObj(s[d])) f.push(`deel "${d}" ontbreekt`);
  for (const k of Object.keys(s)) if (!['id', 'status', ...DELEN].includes(k)) f.push(`onbekend deel "${k}"`);
  if (f.length) return f;
  const {geo, illustratie: il, model, animatie: an, didactiek: di} = s;

  // 1. Geo: verwijst naar het register; geen dubbele coördinaten of klimaattypen.
  if (geo.locatie !== null) {
    const p = locaties.find(l => l.id === geo.locatie);
    if (!p) f.push(`geo.locatie "${geo.locatie}" staat niet in klimaatlocaties`);
    else if (typeof p.landschap?.kust === 'boolean' && p.landschap.kust !== il.kust?.aanwezig)
      f.push(`kust in illustratie (${il.kust?.aanwezig}) wijkt af van het locatieregister (${p.landschap.kust})`);
  }
  for (const k of ['coord', 'type', 'groep']) if (k in geo) f.push(`geo.${k} hoort alleen in klimaatlocaties.mjs`);

  // 2. Illustratie: tekenparameters, geen fysische sleutels.
  for (const d of ['illustratie', 'animatie']) sleutelsDoor(s[d], d, (k, pad) => { if (FYSISCH.test(k) && pad !== `animatie.processen.${k}`) f.push(`${pad}: fysische naam in ${d}; gebruik een tekenterm`); });
  for (const laag of ['terrein', 'vegetatie', 'bodem', 'lucht', 'water']) if (!isObj(il[laag]) || typeof il[laag].soort !== 'string') f.push(`illustratie.${laag}.soort ontbreekt`);
  for (const laag of ['zee', 'kust']) if (!isObj(il[laag]) || typeof il[laag].aanwezig !== 'boolean') f.push(`illustratie.${laag}.aanwezig ontbreekt`);
  if (il.kust?.aanwezig && !il.zee?.aanwezig) f.push('een kust zonder zee kan niet');
  if (!isObj(il.geometrie) || typeof il.geometrie.soort !== 'string') f.push('illustratie.geometrie.soort ontbreekt');
  if (typeof il.weergave !== 'string' || !il.weergave.startsWith('Schematisch')) f.push('illustratie.weergave moet als schematisch benoemd zijn');

  // 3. Model: alleen kerninvoer, met bron en soort; geen tekenwaarden.
  if (!KOPPELINGEN.includes(model.koppeling)) f.push(`model.koppeling moet één zijn van ${KOPPELINGEN.join(', ')}`);
  sleutelsDoor(model, 'model', (k, pad) => { if (/^(kleur|asset|x|y|pixel|dichtheid|palet|maat)$/i.test(k)) f.push(`${pad}: tekenterm in model`); });
  const inv = model.invoer || {};
  if (model.koppeling === 'geen' && Object.keys(inv).length) f.push('model.invoer moet leeg zijn bij koppeling "geen"');
  for (const [k, v] of Object.entries(inv)) {
    if (!KERN_SLEUTELS.includes(k)) { f.push(`model.invoer.${k} is geen invoer van de rekenkern`); continue; }
    if (!isObj(v)) { f.push(`model.invoer.${k} moet een object zijn`); continue; }
    if (!v.bron) f.push(`model.invoer.${k} mist een bron of motivering`);
    if (!['klimaatgemiddelde', 'schematisch'].includes(v.soort)) f.push(`model.invoer.${k}.soort moet klimaatgemiddelde of schematisch zijn`);
    if (k === 'wind') { if (!['aanlandig', 'aflandig'].includes(v.standaard)) f.push('model.invoer.wind.standaard ongeldig'); continue; }
    const [lo, hi] = KERN_GRENZEN[k], [a, b] = v.bereik || [];
    if (!(Number.isFinite(a) && Number.isFinite(b) && lo <= a && a <= b && b <= hi)) f.push(`model.invoer.${k}.bereik valt buiten ${lo}–${hi}`);
    else if (!(Number.isFinite(v.standaard) && v.standaard >= a && v.standaard <= b)) f.push(`model.invoer.${k}.standaard valt buiten het bereik`);
  }
  if (model.koppeling === 'stuwingsregen') {
    const r = il.geometrie.registratie;
    if (!il.zee.aanwezig) f.push('stuwingsregen vraagt een zee aan het begin van de doorsnede');
    if (!r || !['kust', 'top', 'land'].every(k => Number.isFinite(r[k]))) f.push('stuwingsregen vraagt registratieankers kust, top en land');
  }
  if (!Array.isArray(model.ontbreekt)) f.push('model.ontbreekt moet een lijst zijn (wat niet berekend wordt)');

  // 4. Animatie: weer en processen.
  if (!WEERWEERGAVE.includes(an.weer)) f.push(`animatie.weer moet één zijn van ${WEERWEERGAVE.join(', ')}`);
  if (an.weer === 'model' && model.koppeling === 'geen') f.push('animatie.weer "model" kan niet zonder koppeling met de rekenkern');
  if (!isObj(an.processen)) f.push('animatie.processen ontbreekt');
  else for (const p of PROCESSEN) {
    const v = an.processen[p];
    if (!isObj(v)) { f.push(`animatie.processen.${p} ontbreekt`); continue; }
    if (!PROCES_STATUS.includes(v.status)) f.push(`animatie.processen.${p}.status ongeldig`);
    if (v.status === 'uit-model' && model.koppeling === 'geen') f.push(`animatie.processen.${p}: "uit-model" kan niet zonder koppeling met de rekenkern`);
    if (!['niet-van-toepassing', 'uit-model'].includes(v.status) && !(Array.isArray(v.anker) && v.anker.length === 2 && v.anker.every(Number.isFinite))) f.push(`animatie.processen.${p}.anker ontbreekt`);
  }

  // 5. Didactiek: wat de leerling leest.
  for (const k of ['titel', 'afbakening', 'begroeiing']) if (typeof di[k] !== 'string' || di[k].length < 10) f.push(`didactiek.${k} ontbreekt`);
  return f;
}

/**
 * De enige brug van scène naar rekenkern. Neemt uitsluitend kerninvoer uit `keuzes` of de
 * standaard van de scène, begrensd op het bereik van de scène. Illustratie, animatie en
 * didactiek worden niet gelezen. Bij koppeling 'geen' is er geen berekening: null.
 */
export function modelInvoer(scene, keuzes = {}) {
  const m = scene.model;
  if (m.koppeling !== 'stuwingsregen') return null;
  const uit = {};
  for (const k of KERN_SLEUTELS) {
    const spec = m.invoer[k];
    if (!spec) continue; // de kern gebruikt dan zijn eigen STANDAARD
    if (k === 'wind') { uit.wind = ['aanlandig', 'aflandig'].includes(keuzes.wind) ? keuzes.wind : spec.standaard; continue; }
    const v = Number.isFinite(keuzes[k]) ? keuzes[k] : spec.standaard;
    uit[k] = Math.min(spec.bereik[1], Math.max(spec.bereik[0], v));
  }
  return uit;
}

/** Instelbare bereiken voor de bediening; alleen wat werkelijk invloed heeft op de kern. */
export function instelbaar(scene) {
  if (scene.model.koppeling === 'geen') return {};
  return Object.fromEntries(Object.entries(scene.model.invoer).filter(([k, v]) => k === 'wind' || v.bereik[0] < v.bereik[1]));
}

export const KERN_STANDAARD = STANDAARD;
