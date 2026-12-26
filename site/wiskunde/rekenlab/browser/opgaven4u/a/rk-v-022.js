// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import { kandidaat, getal, keuze } from '../../opgaven4s/a/opgave.js';
import { table } from '../../gegevens4q/gegevens.js';

function recept(tier, trek) {
  const start = [2,4,4,6,8][tier-1];
  const gewenst = [4,2,7,9,11][tier-1];
  const graan = trek(12,18)*start;
  const vloeistof = trek(20,28)*start;
  return {
    prompt: `Dit recept is voor ${start} personen. Hoeveel mL melk en gram havermout heb je voor ${gewenst} personen nodig? Houd het recept hetzelfde.`,
    visual: {soort:'tabellen', tafels:[table('Pap maken',['Personen','Melk (mL)','Havermout (g)'],
      [[start,vloeistof,graan],[gewenst,'?','?']])]},
    velden: [
      getal('factor','Factor van het aantal personen','Deel het nieuwe aantal door het oorspronkelijke aantal.'),
      getal('melk','Melk (mL)','Vermenigvuldig de oorspronkelijke hoeveelheid melk met dezelfde factor.'),
      getal('graan','Havermout (g)','Vermenigvuldig de oorspronkelijke hoeveelheid havermout met dezelfde factor.'),
    ],
    oplossingen: {factor:`${gewenst}/${start}`, melk:gewenst*vloeistof/start, graan:gewenst*graan/start},
    signalen: ['recept-schalen'],
    hints: [
      'Zoek hoeveel keer zo groot of zo klein het nieuwe aantal personen is.',
      'Dezelfde factor geldt voor beide ingrediënten.',
      `De factor is ${gewenst}/${start}. Vermenigvuldig melk en havermout met die factor.`,
    ],
    uitleg: `Voor ${gewenst} personen heb je ${gewenst*vloeistof/start} mL melk en ${gewenst*graan/start} g havermout nodig.`,
  };
}

function meng(tier, trek) {
  const a = [1,1,2,3,4][tier-1];
  const b = [2,4,3,5,7][tier-1];
  const schaal = trek(2, 5+tier) * (tier === 1 ? 100 : 125);
  const geheel = (a+b)*schaal;
  return {
    prompt: `Maak ${geheel} mL drank. Op ${a} ${a===1?'deel':'delen'} sap gebruik je ${b} delen water. Hoeveel sap en water heb je nodig?`,
    visual: {soort:'tabellen', tafels:[table('Verhouding in delen',['Sap','Water','Samen'],
      [[a,b,'?'],['?','?',`${geheel} mL`]])]},
    velden: [
      getal('delen','Totaal aantal gelijke delen','Tel de verhoudingsdelen van sap en water op.', {notation:'integer'}),
      getal('sap','Sap (mL)','Bereken eerst de inhoud van één deel. Neem daarna het passende aantal delen.'),
      getal('water','Water (mL)','Gebruik het aantal waterdelen en de inhoud van één deel.'),
    ],
    oplossingen: {delen:a+b,sap:a*schaal,water:b*schaal},
    signalen: ['deel-deel-mengen'],
    hints: [
      'De verhouding vertelt hoeveel delen ieder ingrediënt krijgt.',
      'Tel sapdelen en waterdelen bij elkaar op voor het totaal.',
      `Eén deel is ${geheel} gedeeld door ${a+b}, dus ${schaal} mL.`,
    ],
    uitleg: `${a} delen sap zijn ${a*schaal} mL en ${b} delen water zijn ${b*schaal} mL.`,
  };
}

const toon = n => String(n).replace('.', ',');

function mengMetLiters(tier, trek) {
  const a = trek(2, 5);
  const b = a + trek(1, 5);
  const perDeel = 25 * trek(3, 21);
  const sap = a * perDeel;
  const water = b * perDeel;
  const samen = sap + water;
  const vanuitSap = tier === 5;
  const gegevenMl = vanuitSap ? sap : samen;
  const liters = toon(gegevenMl / 1000) + ' L';
  const stap = vanuitSap ? 'Deel het aantal mL sap door het aantal sapdelen.'
    : 'Deel het totale aantal mL door alle delen samen.';
  return {
    prompt: `Op ${a} delen sap gebruik je ${b} delen water. ${vanuitSap
      ? `Je hebt ${liters} sap. Bereken hoeveel water erbij moet en hoeveel drank je krijgt.`
      : `Maak ${liters} drank. Bereken hoeveel sap en water je nodig hebt.`}`,
    visual: {soort:'tabellen', tafels:[table('Verhouding in delen',['Sap','Water','Samen'],
      [[a,b,'?'],[vanuitSap ? liters : '?','?',vanuitSap ? '?' : liters]])]},
    velden: [
      getal('perDeel','Eén deel (mL)',stap, {fouten:{
        [gegevenMl]: 'Dit is de gegeven hoeveelheid. Deel die eerst door het bijbehorende aantal delen.',
      }}),
      getal('water','Water (mL)','Vermenigvuldig de inhoud van één deel met het aantal waterdelen.'),
      vanuitSap
        ? getal('samen','Drank samen (mL)','Tel de hoeveelheid sap en water in mL bij elkaar op.')
        : getal('sap','Sap (mL)','Vermenigvuldig de inhoud van één deel met het aantal sapdelen.'),
    ],
    oplossingen: {perDeel, water, ...(vanuitSap ? {samen} : {sap})},
    signalen: ['deel-deel-mengen'],
    hints: ['Zet de gegeven liters eerst om naar mL. Eén liter is 1000 mL.', stap,
      `Eén deel is ${gegevenMl} mL ÷ ${vanuitSap ? a : a+b} = ${perDeel} mL.`],
    uitleg: `${a} delen sap zijn ${sap} mL en ${b} delen water zijn ${water} mL. Samen is dat ${samen} mL.`,
  };
}

export const recepten = kandidaat('rk.v.022', ['recept', 'mengsel'],
  (tier, variant, trek, _herzien, verdiept) => {
    if (variant === 'recept') return recept(tier, trek);
    return verdiept && tier >= 4 ? mengMetLiters(tier, trek) : meng(tier, trek);
  });
