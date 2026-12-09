import {wisselsom} from './priemgetallen-kern.js';
import {geheel, toeval, werkstap} from './klassiek-rekenblad.js';

const tekens = {op:'+', af:'−', keer:'×', deel:':'};
const rest = (n, m) => ((n % m) + m) % m;

export function cijferrest(n, m) {
  const positief = Math.abs(n);
  const som = (n < 0 ? -1 : 1) * (m === 11 ? wisselsom(positief) : [...String(positief)].reduce((totaal, c) => totaal + Number(c), 0));
  return {som, rest:rest(som, m)};
}

function formule([eerste, ...termen]) {
  return `${eerste}${termen.map(t => t < 0 ? ` − ${-t}` : ` + ${t}`).join('')}`;
}

export function proevenwerk({a: invoerA, b: invoerB, c: invoerC, soort}) {
  if (!Object.hasOwn(tekens, soort)) throw new Error('Kies een bewerking.');
  const a = geheel(invoerA, 999999, 'Eerste getal');
  const b = geheel(invoerB, 999999, 'Tweede getal', soort === 'deel' ? 1 : 0);
  const tekstC = String(invoerC).trim().replace('−', '-');
  if (!/^-?\d{1,12}$/.test(tekstC)) throw new Error('Vul een hele uitkomst in met maximaal 12 cijfers. Een minteken mag.');
  const c = Number(tekstC);
  // Een deling zonder rest controleer je als deler × opgegeven quotiënt = deeltal.
  const exact = soort === 'deel' ? BigInt(b) * BigInt(c) === BigInt(a)
    : (soort === 'op' ? a + b : soort === 'af' ? a - b : a * b) === c;
  const titel = `${a} ${tekens[soort]} ${b} = ${c}`;
  const [x,y,z] = soort === 'deel' ? [b,c,a] : [a,b,c];
  const teken = soort === 'deel' ? '×' : tekens[soort];
  const begin = soort === 'deel' ? `Schrijf als vermenigvuldiging: ${x} × ${y} = ${z}. Kijk daarna naar resten.` : 'Vervang elk getal door zijn rest bij delen door 9 of 11.';
  const stappen = [];
  const uitslagen = {};
  for (const m of [9, 11]) {
    const naam = m === 9 ? 'Negenproef' : 'Elfproef';
    const resten = [x,y,z].map((n, i) => {
      const cijfer = cijferrest(n, m);
      // Ook het teken van afgetrokken nullen laten zien in de elfproef.
      const groep = [...String(Math.abs(n))].reverse();
      const somTekst = m === 9 ? formule(groep.map(Number)) : groep[0] + groep.slice(1).map((c, j) => ` ${j % 2 === 0 ? '−' : '+'} ${c}`).join('');
      const berekening = n < 0 ? `−(${somTekst})` : somTekst;
      const plaats = ['eerste getal', 'tweede getal', 'getal rechts van ='][i];
      const hint = m === 9 ? 'Tel de cijfers op. Neem bij een negatief getal het tegengestelde van die som.' : 'Begin rechts. Gebruik om en om plus en min. Keer het teken van de som om bij een negatief getal.';
      stappen.push(werkstap(`${naam} · Wat is de ${m === 9 ? 'cijfersom' : 'om-en-om-som'} van ${n} (${plaats})?`, cijfer.som,
        `${naam} · ${berekening} = ${cijfer.som}.`, hint, {modus:'text'}));
      if (cijfer.som !== cijfer.rest) stappen.push(werkstap(`Wat is de rest van ${cijfer.som} bij delen door ${m}?`, cijfer.rest,
        `Van ${cijfer.som} naar rest ${cijfer.rest} door een veelvoud van ${m} af te halen of erbij te doen.`,
        `Zoek een rest tussen 0 en ${m - 1}. Tel bij een negatieve som eerst ${m} erbij, zo vaak als nodig.`));
      return cijfer.rest;
    });
    const [rx,ry,rz] = resten;
    const links = teken === '+' ? rx + ry : teken === '−' ? rx - ry : rx * ry;
    const rLinks = rest(links, m);
    stappen.push(werkstap(`${naam} · Welke rest heeft ${rx} ${teken} ${ry} bij delen door ${m}?`, rLinks,
      `Links: ${rx} ${teken} ${ry} = ${links}, rest ${rLinks}. Rechts: rest ${rz}.`,
      `Reken eerst ${rx} ${teken} ${ry} uit. Breng je antwoord terug tot een rest van 0 tot ${m - 1}.`));
    uitslagen[m] = rLinks === rz;
    const conclusie = uitslagen[m] ? 'De resten zijn gelijk. De som kan kloppen.' : 'De resten verschillen. De ingevoerde uitkomst is fout.';
    stappen.push(werkstap(`${naam} · Zijn de resten links en rechts gelijk? Typ ja of nee.`, uitslagen[m] ? 'ja' : 'nee', conclusie,
      `Vergelijk rest ${rLinks} links met rest ${rz} rechts.`, {modus:'text'}));
  }
  const verschil = soort === 'deel' ? BigInt(b) * BigInt(c) - BigInt(a) : BigInt(c) - BigInt(soort === 'op' ? a + b : soort === 'af' ? a - b : a * b);
  const onzichtbaar = verschil !== 0n && uitslagen[9] && uitslagen[11];
  const samenvatting = `Negenproef: ${uitslagen[9] ? 'gelijke resten' : 'verschillende resten'}. Elfproef: ${uitslagen[11] ? 'gelijke resten' : 'verschillende resten'}.`;
  const slot = `${samenvatting} ${exact ? 'Narekenen: deze vergelijking klopt.' : 'Narekenen: deze vergelijking klopt niet.'} ${onzichtbaar ? `Het verschil (${verschil < 0n ? -verschil : verschil}) is een veelvoud van 99. Beide proeven missen het.` : 'Gelijke resten zijn geen bewijs dat een som klopt.'}`;
  const nu = soort === 'deel' ? `Reken terug: ${b} × ${c} = ${BigInt(b) * BigInt(c)}. Vergelijk dit met ${a}.` : `Reken de oorspronkelijke som precies uit. Vergelijk ${soort === 'op' ? a + b : soort === 'af' ? a - b : a * b} met de ingevulde uitkomst ${c}.`;
  return {titel, begin, stappen, slot, exact, uitslagen, nu, skill:'rk.g.022'};
}

const voorbeeld = (naam, a, soort, b, c) => ({naam, waarden:{a, soort, b, c}});
export const lab = {
  id:'getalproeven', bouw:proevenwerk,
  velden:[{naam:'a', label:'Eerste getal', lengte:6}, {naam:'soort', label:'Bewerking', keuzes:[['op','Optellen'], ['af','Aftrekken'], ['keer','Vermenigvuldigen'], ['deel','Delen zonder rest']]}, {naam:'b', label:'Tweede getal', lengte:6}, {naam:'c', label:'Ingevulde uitkomst', modus:'text', lengte:13}],
  voorbeelden:[voorbeeld('Beide vinden de fout · 347 + 128 = 476', 347, 'op', 128, 476),
    voorbeeld('De negenproef mist de verwisseling · 48 + 27 = 57', 48, 'op', 27, 57),
    voorbeeld('De elfproef mist de fout · 83 − 27 = 67', 83, 'af', 27, 67),
    voorbeeld('Beide missen de fout · 34 × 5 = 269', 34, 'keer', 5, 269),
    voorbeeld('Bij een juiste deling · 144 : 12 = 12', 144, 'deel', 12, 12)],
  lessen:[
    {id:'rest', titel:'Cijfers optellen en resten vergelijken', doel:'Vind een rekenfout met de negenproef.', voorbeeld:0, uitleg:'Een getal heeft bij delen door 9 dezelfde rest als zijn cijfersom. Dat komt doordat 10, 100 en 1000 bij delen door 9 telkens rest 1 hebben.', plan:['Tel de cijfers van elk getal op.', 'Neem per cijfersom de rest bij delen door 9.', 'Reken met de resten en vergelijk de twee kanten van het gelijkteken.']},
    {id:'elf', titel:'Om en om optellen en aftrekken', doel:'Werk vanaf rechts en behandel ook negatieve deelsommen.', voorbeeld:1, uitleg:'Bij de elfproef begin je rechts. Tel het eerste, derde, vijfde enzovoort erbij. Trek de andere cijfers af. Bij delen door 11 gedragen 10, 100, 1000 zich als −1, 1, −1.', plan:['Maak voor elk getal de om-en-om-som.', 'Tel bij een negatieve som 11 op tot je tussen 0 en 10 uitkomt. Haal bij een grotere som elfvouden af.', 'Vergelijk de resten na de bewerking.']},
    {id:'blind', titel:'Wanneer missen de proeven een fout?', doel:'Vergelijk beide proeven met exact narekenen.', voorbeeld:3, uitleg:'Een verschil van 9 blijft onzichtbaar voor de negenproef. Een verschil van 11 blijft onzichtbaar voor de elfproef. Bij een verschil van 99 kunnen beide de fout missen.', plan:['Voer beide proeven uit.', 'Reken de oorspronkelijke som na.', 'Gebruik een geslaagde proef alleen als snelle controle.']},
    {id:'deel', titel:'Een deling controleren', doel:'Gebruik terugvermenigvuldigen bij een deling zonder rest.', voorbeeld:4, uitleg:'Voor 144 : 12 = 12 controleer je 12 × 12 = 144. Zo kun je met resten van gehele getallen werken.', plan:['Schrijf deler × ingevulde uitkomst = deeltal.', 'Vervang ieder getal door zijn rest.', 'Controleer de uitkomst ook door echt terug te vermenigvuldigen.']}
  ],
  nu:'Een veelgebruikte aanpak is eerst schatten en dan narekenen met een andere aanpak, bijvoorbeeld terugrekenen. Schatten en de twee proeven kunnen fouten signaleren. Exact narekenen geeft zekerheid.',
  oefen(les, beurt) {
    const a = toeval(30, 259), b = toeval(11, 99);
    if (les === 'deel') return {a:a*b, soort:'deel', b, c:a + [0,1,9,11][beurt % 4]};
    if (les === 'blind') return {a, soort:'keer', b, c:a*b + [99,9,11,0,1][beurt % 5]};
    if (les === 'elf') return {a, soort:'af', b, c:a-b + [9,0,11,1][beurt % 4]};
    return {a, soort:'op', b, c:a+b + [1,0,9,11][beurt % 4]};
  }
};
