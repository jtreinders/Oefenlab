// Teksten voor niveau Basis (fase 2). Alleen data: geen code die tekent of rekent.
// Taal: B1, korte zinnen, één instructie per zin. Begrippen: zie overdracht/weerlab/04-didactiek.md.

export const UITLEG = [
  {doel: 'zee', lagen: ['stromen'],
   tekst: 'De zon verwarmt de zee. Water verdampt. Het wordt waterdamp. Waterdamp is een gas. Je ziet het niet.'},
  {doel: 'wind', lagen: ['stromen'],
   tekst: 'De wind blaast de lucht met waterdamp naar het land.'},
  {doel: 'berg', lagen: ['stromen'],
   tekst: 'De lucht moet over de berg. Hoe hoger de lucht komt, hoe kouder het wordt.'},
  {doel: 'wolk', lagen: ['wolken'],
   tekst: 'In koude lucht wordt waterdamp weer water. Er ontstaan heel kleine druppeltjes. Samen vormen ze een wolk.'},
  {doel: 'regen', lagen: ['wolken'],
   tekst: 'De druppeltjes groeien en vallen als regen. Dat gebeurt vóór de berg, aan de kant van de zee.'},
  {doel: 'rivier', lagen: ['wolken', 'grond'],
   tekst: 'Regenwater stroomt via de rivier terug naar zee. Een deel zakt in de grond. Dat wordt grondwater.'},
  {doel: 'achter', lagen: ['wolken', 'temp'],
   tekst: 'Achter de berg is bijna geen waterdamp meer over. Daar is het droog. De lucht is daar ook warmer.'}
];

export const ONDERDELEN = {
  zee: {naam: 'Zee',
    tekst: ['De zon verwarmt het water van de zee.', 'Een deel van het water verdampt. Het wordt waterdamp.', 'Waterdamp is een gas. Je ziet het niet.']},
  wolk: {naam: 'Wolk',
    tekst: ['Een wolk bestaat uit heel kleine waterdruppeltjes. Soms ook uit ijskristallen.', 'Een wolk is dus geen waterdamp. Die zie je namelijk niet.', 'De druppeltjes ontstaan als de lucht afkoelt.']},
  berg: {naam: 'Berg',
    tekst: ['De wind duwt de lucht tegen de berg omhoog.', 'Hoe hoger de lucht komt, hoe kouder het wordt.', 'Daarom ontstaan wolken aan de kant waar de wind vandaan komt.']},
  rivier: {naam: 'Rivier',
    tekst: ['Regenwater stroomt over de grond naar beneden.', 'Het water komt samen in een rivier.', 'De rivier stroomt terug naar zee.']},
  bos: {naam: 'Bos',
    tekst: ['Bomen en planten houden regenwater vast.', 'Daardoor zakt er meer water in de grond.', 'Planten geven ook water terug aan de lucht.']},
  grondwater: {naam: 'Grondwater',
    tekst: ['Een deel van de regen zakt in de bodem.', 'Diep in de grond vormt het grondwater.', 'Grondwater stroomt heel langzaam naar de rivier of de zee.']},
  achter: {naam: 'Achter de berg',
    tekst: ['Hier komt lucht aan die al over de berg is gegaan.', 'De lucht is zijn waterdamp kwijtgeraakt. Er valt bijna geen regen.', 'Bij het dalen wordt de lucht warmer en droger.']}
};

// Ideeën in Vrij proberen (geen beoordeling).
export const IDEEEN = [
  'Bij welke berghoogte begint het te regenen?',
  'Wat gebeurt er als de wind van het land naar de zee waait?',
  'Maak de berg zo hoog mogelijk. Wat zie je op de top?'
];

// Woorden voor luchtvochtigheid en temperatuurverschil (Basis noemt geen procenten).
export function vochtWoord(rv) {
  return rv < 45 ? 'droog' : rv < 65 ? 'vrij droog' : rv < 90 ? 'vochtig' : 'heel vochtig';
}
export function warmteWoord(verschil) {
  return verschil > 1.5 ? 'warmer' : verschil < -1.5 ? 'kouder' : 'even warm';
}
/** Vergelijking met de plek waar de lucht vandaan kwam, bijvoorbeeld 'warmer dan boven zee'. */
export function warmteZin(verschil, wind) {
  const plek = wind === 'aanlandig' ? 'boven zee' : 'in het binnenland';
  const w = warmteWoord(verschil);
  return w === 'even warm' ? `even warm als ${plek}` : `${w} dan ${plek}`;
}

/** De statusregel: wat er in het landschap gebeurt, in woorden. */
export function statusTekst(s, wind, regenWoord) {
  const aanlandig = wind === 'aanlandig';
  if (s.regenTotaal < 0.05) {
    return aanlandig
      ? 'Er valt geen regen. De lucht wordt niet koud genoeg voor een wolk.'
      : 'Er valt geen regen. De wind komt van het land. Er komt geen vochtige lucht van zee.';
  }
  const kant = aanlandig ? 'vóór de berg' : 'aan de landkant van de berg';
  const plek = aanlandig ? 'Achter de berg' : 'Aan de kust';
  const sneeuw = s.sneeuw ? ' Op de top valt sneeuw.' : '';
  return `Regen ${kant}: ${regenWoord(s.regenLoef)}.${sneeuw} ${plek} is het ${vochtWoord(s.rvEind)}.`;
}
