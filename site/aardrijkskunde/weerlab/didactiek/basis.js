// Teksten voor niveau Basis (fase 2). Alleen data: geen code die tekent of rekent.
// Taal: B1, korte zinnen, één instructie per zin. Begrippen: zie overdracht/weerlab/04-didactiek.md.

export const UITLEG = [
  {id: 'wk-zee', titel: 'Water verdampt', doel: 'zee', lagen: ['stromen'],
   tekst: 'De zon verwarmt de zee. Water verdampt. Het wordt waterdamp. Waterdamp is een gas. Je ziet het niet.'},
  {id: 'wk-wind', titel: 'De wind neemt waterdamp mee', doel: 'wind', lagen: ['stromen'],
   tekst: 'De wind blaast de lucht met waterdamp naar het land.'},
  {id: 'wk-berg', titel: 'Lucht stijgt en koelt af', doel: 'berg', lagen: ['stromen'],
   tekst: 'De lucht moet over de berg. Hoe hoger de lucht komt, hoe kouder het wordt.'},
  {id: 'wk-wolk', titel: 'Er ontstaat een wolk', doel: 'wolk', lagen: ['wolken'],
   tekst: 'Als vochtige lucht voldoende afkoelt, condenseert waterdamp. Er ontstaan heel kleine druppeltjes. Samen vormen ze een wolk.'},
  {id: 'wk-regen', titel: 'Het gaat regenen', doel: 'regen', lagen: ['wolken'],
   tekst: 'Als de druppeltjes groot genoeg worden, vallen ze als regen. In dit voorbeeld gebeurt dat aan de loefzijde, aan de kant van de zee.'},
  {id: 'wk-rivier', titel: 'Terug naar zee', doel: 'rivier', lagen: ['wolken', 'grond'],
   tekst: 'Regenwater stroomt via de rivier terug naar zee. Een deel zakt in de grond. Dat wordt grondwater.'},
  {id: 'wk-achter', titel: 'Droog achter de berg', doel: 'achter', lagen: ['wolken', 'temp'],
   tekst: 'Een deel van het water is als regen gevallen. Achter de berg daalt de lucht en warmt die op. De relatieve vochtigheid (hoe dicht de lucht bij verzadiging is) daalt. Daardoor is het er vaak droger.'}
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
    tekst: ['Hier komt lucht aan die al over de berg is gegaan.', 'Een deel van het water kan als regen zijn gevallen. De lucht bevat nog steeds waterdamp.', 'Bij het dalen warmt de lucht op en daalt de relatieve vochtigheid.']}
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
