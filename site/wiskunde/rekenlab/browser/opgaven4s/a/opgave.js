// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import { random } from '../../random.js';
import { check } from '../../check.js';

export const getal = (id, label, feedback, options = {}) => ({ id, label, feedback, kind: 'number', ...options });
export const keuze = (id, label, feedback, options) => ({ id, label, feedback, kind: 'choice', options });
export const oppervlakteEenheid = eenheid => keuze('eenheid', 'Eenheid', 'Kies de vierkante eenheid.',
  [eenheid, eenheid + '²', eenheid + '³']);

export function kandidaat(id, vormen, maker) {
  return {
    id,
    vormen,
    make(tier, variant, trek, herzien = false, verdiept = false) {
      if (!Number.isInteger(tier) || tier < 1 || tier > 5 || !vormen.includes(variant)) {
        throw new RangeError('Onbekende tier of opgavevorm.');
      }
      const { oplossingen, hints, uitleg, velden, signalen, ...vraag } = maker(tier, variant, trek, herzien, verdiept);
      const fouten = Object.fromEntries(velden.filter(veld => veld.fouten).map(veld => [veld.id, veld.fouten]));
      return {
        vraag: { id, tier, variant, ...vraag, velden: velden.map(({ fouten, ...veld }) => veld) },
        fouten,
        signalen,
        oplossingen: Array.isArray(oplossingen) ? oplossingen : [oplossingen],
        hints,
        uitleg,
      };
    },
    generate(tier, variant, seed) {
      if (!Number.isInteger(seed) || seed < 0 || seed > 0xffffffff) throw new RangeError('Verwacht een 32-bits seed.');
      return this.make(tier, variant, random(seed));
    },
  };
}

export function beoordeel(model, invoer) {
  const { velden } = model.vraag;
  const antwoord = invoer && typeof invoer === 'object' && !Array.isArray(invoer) ? invoer : {};
  const passend = model.oplossingen.find(optie => !Object.hasOwn(optie, 'indeling') || optie.indeling === antwoord.indeling);
  const components = Object.fromEntries(velden.map(veld => {
    const waarde = Object.hasOwn(antwoord, veld.id) ? antwoord[veld.id] : undefined;
    const verwacht = passend?.[veld.id];
    if (verwacht === undefined || !['string', 'number'].includes(typeof waarde)) return [veld.id, false];
    if (veld.conditioneel && verwacht === '') return [veld.id, String(waarde).trim() === ''];
    const uitkomst = check({
      rules: { geometricTolerance: 0 },
      answer: { kind: veld.kind, notation: veld.notation, value: String(verwacht) },
    }, waarde);
    return [veld.id, uitkomst.correct];
  }));
  const feedback = Object.fromEntries(velden.filter(veld => !components[veld.id]).map(veld => [
    veld.id, Object.hasOwn(model.fouten[veld.id] ?? {}, antwoord[veld.id])
      ? model.fouten[veld.id][antwoord[veld.id]] : veld.feedback,
  ]));
  return { correct: Object.keys(antwoord).length === velden.length && Object.values(components).every(Boolean), components, feedback };
}

export const tijd = minuten => {
  const klokminuten = (minuten % 1440 + 1440) % 1440;
  return [Math.floor(klokminuten / 60), klokminuten % 60].map(n => String(n).padStart(2, '0')).join(':');
};

export const datumTekst = datum => new Intl.DateTimeFormat('nl-NL', {
  day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC',
}).format(datum);
