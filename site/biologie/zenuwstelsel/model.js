/* Zenuwstelsel en reflexen – modellen (geen DOM). */
/** Kniepeesreflex met een onderbreking. schop = reflex, voel = bewust voelen, wil = het been zelf strekken. */
export const KNIP = {
  '': { n: 'niets', schop: true, voel: true, wil: true, zin: 'Alles werkt.' },
  sens: { n: 'gevoelszenuw', schop: false, voel: false, wil: true, zin: 'De impulsen uit de spier komen niet aan. Er is geen reflex en geen gevoel. Zelf strekken lukt wel.' },
  mot: { n: 'bewegingszenuw', schop: false, voel: true, wil: false, zin: 'De spier krijgt geen impulsen meer. Er is geen reflex en zelf strekken lukt niet. Het gevoel blijft.' },
  boven: { n: 'ruggenmerg, hoger', schop: true, voel: false, wil: false, zin: 'De reflexboog zelf is heel, dus de reflex werkt nog. Er is geen verbinding met de hersenen: geen gevoel en geen wil.' }
};
/** Waar valt gevoel en beweging uit? plek: schors, nek of borst. kant: links, rechts of beide (gezien vanuit de persoon). */
export function uitval(plek, kant) {
  const ander = { links: 'rechts', rechts: 'links' }, K = kant === 'beide' ? ['links', 'rechts'] : [plek === 'schors' ? ander[kant] : kant], D = plek === 'borst' ? ['been'] : ['arm', 'been'], r = {};
  for (const k of ['links', 'rechts']) for (const d of ['arm', 'been']) r[`${d}-${k}`] = K.includes(k) && D.includes(d);
  return r;
}
export const uitvalZin = (plek, kant) => { const U = uitval(plek, kant), z = k => ({ links: 'linker', rechts: 'rechter' })[k], arm = plek !== 'borst'; if (kant === 'beide') return `Geen gevoel en beweging in ${arm ? 'armen en benen' : 'beide benen'}.`; const k = U['been-links'] ? z('links') : z('rechts'); return `Geen gevoel en beweging in ${arm ? `${k}arm en ` : ''}${k}been.`; };

/** Autonoom zenuwstelsel. p = 0 rust tot 1 actie; blok = '' | 'para' | 'ortho'. Onderwijsmodel. */
export function autonoom(p, blok = '') {
  const pa = blok === 'para' ? 0 : 1 - p, or = blok === 'ortho' ? 0 : p;
  return { pa, or, hart: 100 - 40 * pa + 80 * or, pupil: 4.5 - 2 * pa + 2.5 * or, lucht: 1 - .22 * pa + .3 * or, darm: Math.max(0, 50 + 50 * pa - 50 * or), speeksel: Math.max(0, 45 + 55 * pa - 40 * or), blaas: pa - or, lever: or };
}
/** Tijd in ms voor een weg van s meter met v m/s en n synapsen van elk een halve milliseconde. */
export const tijd = (s, v, n = 0) => s / v * 1000 + n * .5;
/** Aandeel van de motorische schors per lichaamsdeel (afgerond, ter vergelijking). */
export const SCHORS = [['been en voet', 14, 'been'], ['romp', 6, 'romp'], ['arm', 10, 'arm'], ['hand en vingers', 32, 'hand'], ['gezicht', 16, 'gezicht'], ['mond en tong', 22, 'mond']];
/** Gebieden in de hersenen: x, y in de tekening van de zijkant (860 × 570, voorkant links). */
export const GEBIED = {
  motor: { n: 'primaire motorische schors', doet: 'Stuurt impulsen naar je skeletspieren.', stuk: 'Bewust bewegen lukt niet meer, aan de andere kant van het lichaam.' },
  premotor: { n: 'premotorcortex', doet: 'Maakt het plan voor een beweging en stuurt dat naar de primaire motorische schors.', stuk: 'De spieren werken wel, maar een reeks bewegingen in de juiste volgorde lukt slecht.' },
  sens: { n: 'primaire sensorische schors', doet: 'Ontvangt impulsen van tastzintuigen. Je wordt je bewust van een aanraking.', stuk: 'Je voelt niets meer, aan de andere kant van het lichaam.' },
  visueel: { n: 'primaire visuele schors', doet: 'Ontvangt impulsen uit de ogen.', stuk: 'Je ziet een deel niet meer, terwijl je ogen gezond zijn.' },
  gehoor: { n: 'primair gehoorcentrum', doet: 'Ontvangt impulsen uit de oren. Je hoort geluid.', stuk: 'Bij schade aan beide kanten hoor je geluid niet meer bewust.' },
  broca: { n: 'gebied van Broca', doet: 'Maakt het plan voor spreken. Ligt meestal links.', stuk: 'Je begrijpt taal, maar spreken gaat moeizaam.' },
  wernicke: { n: 'gebied van Wernicke', doet: 'Betekenis van gesproken taal. Ligt meestal links.', stuk: 'Je spreekt vloeiend, maar begrijpt woorden niet goed.' },
  balk: { n: 'hersenbalk', doet: 'Verbindt de linker- en rechterhelft van de grote hersenen.', stuk: 'De twee helften wisselen nauwelijks nog informatie uit.' },
  thalamus: { n: 'thalamus', doet: 'Schakelstation: bepaalt welke impulsen uit zintuigen naar de schors gaan.', stuk: 'Impulsen uit zintuigen bereiken de schors niet goed.' },
  hypothalamus: { n: 'hypothalamus', doet: 'Bewaakt onder andere temperatuur en osmotische waarde. Stuurt het autonome zenuwstelsel en de hypofyse aan.', stuk: 'Je lichaam regelt bijvoorbeeld de temperatuur niet goed meer.' },
  klein: { n: 'kleine hersenen', doet: 'Stemmen bewegingen op elkaar af en bewaken je evenwicht.', stuk: 'Bewegen lukt wel, maar schokkerig en onzeker.' },
  stam: { n: 'hersenstam', doet: 'Regelt ademhaling, hartslag en slikken. Hier kruisen veel zenuwbanen.', stuk: 'Levensgevaarlijk: de ademhaling kan stoppen.' }
};
