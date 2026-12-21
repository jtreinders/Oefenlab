// Oefenvragen voor het lab Osmose. De goede antwoorden volgen uit het model (model.js).
// Vorm: zie ../../aardrijkskunde/oefenmotor.js. beeld = wat de app rechts tekent:
//   { soort:'baden', voor:[paneel...], na:[paneel...] }  (na = beeld na een goed antwoord)
//   { soort:'dichtbij', voor:paneel, na:paneel, metingen:[[naam, waarde]...] }
//   { soort:'membraan', plant, volume, bad }  ·  { soort:'foto', foto:'turgor'|'plasmolyse' }
import { baden, badKort, celToestand, eindVolume, mpaPerMosm, osmoseToestand, richting, toniciteit, waterpotentiaal } from './model.js';

const nl = (n, d = 0) => n.toLocaleString('nl-NL', { maximumFractionDigits: d, minimumFractionDigits: d }).replace('-', '−');
const KEUS = ['zoet', 'gelijk', 'zout'];

// fase: 'start' (volume 1), 'onderweg' (halverwege, het water stroomt nog: dikke pijl zichtbaar) of 'eind' (evenwicht: pijlen even dik).
const faseVolume = (plant, bad, fase) => {
  const eind = eindVolume(plant, bad);
  if (fase === 'eind' || (fase === 'onderweg' && celToestand(plant, eind) === 'gebarsten')) return eind;
  return fase === 'onderweg' ? 1 + 0.5 * (eind - 1) : 1;
};
export const paneel = (plant, k, fase = 'eind', extra = {}) => ({
  plant, bad: baden[k], volume: faseVolume(plant, baden[k], fase), naam: badKort[k], ...extra
});

// ---------- 1. Voorspellen: zoet, gelijk of zout ----------
const plantOpties = [
  { t: 'De cel neemt water op en wordt stevig', r: 'in', toestand: 'turgor' },
  { t: 'De cel zwelt op en barst', r: 'in', bijzonder: 'Een plantencel heeft een stevige celwand. Die houdt de cel tegen, zodat hij niet barst.' },
  { t: 'De celinhoud krimpt en laat los van de celwand', r: 'uit', toestand: 'plasmolyse' },
  { t: 'De hele cel krimpt, ook de celwand', r: 'uit', bijzonder: 'De celwand is stevig en blijft even groot. Alleen de celinhoud krimpt.' },
  { t: 'Er gaat evenveel water in als uit; de cel blijft gelijk', r: 'geen', toestand: 'slap' }
];
const dierOpties = [
  { t: 'De cel zwelt op en barst', r: 'in', toestand: 'gebarsten' },
  { t: 'De cel wordt stevig, want de celwand houdt hem tegen', r: 'in', bijzonder: 'Een dierlijke cel heeft geen celwand. Niets houdt hem tegen: hij zwelt op tot hij barst.' },
  { t: 'De cel krimpt en krijgt een rimpelige rand', r: 'uit', toestand: 'gekrompen' },
  { t: 'De celinhoud laat los van de celwand', r: 'uit', bijzonder: 'Een dierlijke cel heeft geen celwand. De hele cel krimpt.' },
  { t: 'Er gaat evenveel water in als uit; de cel blijft gelijk', r: 'geen', toestand: 'normaal' }
];
const richtingFout = {
  zoet: 'Zoet water bevat minder opgeloste stof dan de cel. Water gaat dan netto de cel in.',
  gelijk: 'Binnen en buiten is even zout. Er gaat dan evenveel water in als uit.',
  zout: 'Zout water bevat meer opgeloste stof dan de cel. Water gaat dan netto de cel uit.'
};

export function voorspelVraag(plant, k) {
  const eind = celToestand(plant, eindVolume(plant, baden[k]));
  const netto = richting(plant, 1, baden[k]);
  const opties = plant ? plantOpties : dierOpties;
  const goed = opties.find(o => o.toestand === eind);
  let fout = opties.filter(o => o !== goed);
  if (fout.length > 3) fout = fout.filter(o => !(o.bijzonder && o.r !== goed.r)).slice(0, 3);
  const cel = plant ? 'plantencel' : 'dierlijke cel';
  const badWoord = { zoet: 'zoet water', gelijk: 'water dat even zout is als de cel', zout: 'zout water' }[k];
  return {
    id: `voorspel-${plant ? 'plant' : 'dier'}-${k}`,
    v: `Een ${cel} ligt in ${badWoord}. Voorspel: wat gebeurt er na een tijdje?`,
    goed: goed.t,
    fout: fout.map(o => [o.t, o.r === netto && o.bijzonder ? o.bijzonder : richtingFout[k]]),
    uitleg: `Rechts zie je het model na een tijdje. ${{ in: 'Netto ging er water de cel in.', uit: 'Netto ging er water de cel uit.', geen: 'Er ging evenveel water in als uit.' }[netto]}`,
    hint: 'Vergelijk buiten en binnen. Water gaat netto naar de kant met de meeste opgeloste stof (de meeste paarse blokjes).',
    beeld: { soort: 'baden', voor: [paneel(plant, k, 'start', { pijlen: false })], na: [onderweg(plant, k)] }
  };
}
// Beeld na het antwoord: bijna aan het eind, zodat de dikke pijl de richting nog laat zien. Een gebarsten cel blijft gebarsten.
function onderweg(plant, k) {
  const eind = eindVolume(plant, baden[k]);
  return paneel(plant, k, 'eind', { volume: celToestand(plant, eind) === 'gebarsten' ? eind : 1 + 0.8 * (eind - 1) });
}

// ---------- 2. Aflezen: welk bad is het? ----------
const zicht = {
  turgor: 'drukt de celinhoud stevig tegen de wand. Die cel nam water op: dat is zoet water.',
  slap: 'is de cel niet veranderd. Daar is het bad even zout als de cel.',
  plasmolyse: 'is de celinhoud losgelaten van de celwand. Die cel verloor water: dat is zout water.',
  gebarsten: 'is de cel gebarsten. Die cel nam veel water op: dat is zoet water.',
  normaal: 'is de cel niet veranderd. Daar is het bad even zout als de cel.',
  gekrompen: 'is de cel gekrompen. Die cel verloor water: dat is zout water.'
};
const volgorden = [['zout', 'zoet', 'gelijk'], ['gelijk', 'zout', 'zoet'], ['zoet', 'gelijk', 'zout']];

export function welkBadVraag(plant, doel, n) {
  const volgorde = volgorden[n % 3];
  const letters = ['A', 'B', 'C'];
  const naam = k => 'Bad ' + letters[volgorde.indexOf(k)];
  const panelen = volgorde.map(k => paneel(plant, k, 'eind', { naam: naam(k), deeltjes: false, pijlen: false }));
  const badWoord = { zoet: 'zoet water', gelijk: 'water dat even zout is als de cel', zout: 'zout water' }[doel];
  return {
    id: `welkbad-${plant ? 'plant' : 'dier'}-${doel}`,
    v: `Drie ${plant ? 'plantencellen' : 'dierlijke cellen'} lagen een tijdje in drie baden. In welk bad zit ${badWoord}?`,
    goed: naam(doel),
    fout: volgorde.filter(k => k !== doel).map(k => [naam(k), `In ${naam(k).toLowerCase()} ${zicht[celToestand(plant, eindVolume(plant, baden[k]))]}`]),
    uitleg: `In ${naam(doel).toLowerCase()} ${zicht[celToestand(plant, eindVolume(plant, baden[doel]))]}`,
    hint: plant ? 'Kijk of de celinhoud tegen de celwand drukt, gewoon blijft of loslaat.' : 'Kijk of de cel gewoon blijft, krimpt of barst.',
    beeld: { soort: 'baden', voor: panelen, na: volgorde.map(k => paneel(plant, k, 'eind', { naam: naam(k) + ' · ' + badKort[k] })) }
  };
}

const verklaar = [
  {
    id: 'verklaar-zout-uit', v: 'Waarom gaat er water de cel uit als de cel in zout water ligt?',
    goed: 'Buiten zit meer opgeloste stof dan binnen. Water gaat netto naar de kant met de meeste opgeloste stof.',
    fout: [['Het zout trekt de celwand samen', 'Het zout doet niets met de wand. Het gaat om water dat door het membraan beweegt.'],
      ['Het zout gaat de cel in en duwt het water eruit', 'De opgeloste stof kan in dit model niet door het membraan. Alleen water beweegt.'],
      ['Water gaat altijd de cel uit', 'In zoet water gaat er juist water de cel in. De richting hangt af van binnen en buiten.']],
    uitleg: 'Water gaat netto naar de kant met de meeste opgeloste stof. In zout water is dat buiten.',
    hint: 'Tel de paarse blokjes binnen en buiten de cel.',
    beeld: { soort: 'baden', voor: [paneel(true, 'zout')] }
  },
  {
    id: 'verklaar-sla', v: 'Sla met een zoute dressing wordt na een tijdje slap. Hoe komt dat?',
    goed: 'De bladcellen verliezen water aan de zoute dressing',
    fout: [['De bladcellen nemen zout op en zwellen', 'In een zoute omgeving gaat water de cellen uit. Dan zwellen ze niet.'],
      ['De celwanden lossen op in de dressing', 'De celwanden blijven heel. De celinhoud krimpt doordat er water uit gaat.'],
      ['De bladcellen nemen te veel water op', 'Dat gebeurt in zoet water. De dressing is zout.']],
    uitleg: 'De cellen verliezen water. De celinhoud drukt niet meer tegen de wand en het blad wordt slap.',
    hint: 'Een dressing met zout is te vergelijken met het bad met zout water.',
    beeld: { soort: 'baden', voor: [paneel(true, 'zout', 'eind', { naam: 'Zoute dressing' })] }
  },
  {
    id: 'verklaar-gelijk', v: 'Een cel ligt in water dat even zout is als de cel. Wat doet het water?',
    goed: 'Het gaat de cel in en uit, evenveel in als uit',
    fout: [['Het staat stil', 'Watermoleculen bewegen altijd. Ze gaan beide kanten op.'],
      ['Het gaat alleen de cel in', 'Binnen en buiten is even zout. Er is geen netto stroom naar binnen.'],
      ['Het gaat alleen de cel uit', 'Binnen en buiten is even zout. Er is geen netto stroom naar buiten.']],
    uitleg: 'Water beweegt beide kanten op. Omdat beide stromen even groot zijn, verandert de cel niet.',
    hint: 'Kijk naar de twee pijlen. Zijn ze even dik?',
    beeld: { soort: 'baden', voor: [paneel(false, 'gelijk')] }
  }
];

// ---------- 3. Plantencel en dierlijke cel ----------
const celVergelijk = k => {
  const plantEerst = k === 'zout';
  const cellen = plantEerst ? [true, false] : [false, true];
  return {
    id: `vergelijk-${k}`,
    v: `Twee cellen lagen een tijdje in ${k === 'zout' ? 'zout' : 'zoet'} water. Welke cel is een plantencel?`,
    goed: `Cel ${plantEerst ? 1 : 2}`,
    fout: [[`Cel ${plantEerst ? 2 : 1}`, k === 'zout' ? 'Deze cel is als geheel gekrompen. Hij heeft geen celwand: het is een dierlijke cel.' : 'Deze cel is gebarsten. Een plantencel barst niet door zijn celwand.']],
    uitleg: 'De plantencel herken je aan de dikke celwand. Die blijft even groot, ook als de celinhoud verandert.',
    hint: 'Zoek een stevige rand die niet van grootte verandert.',
    beeld: { soort: 'baden', voor: cellen.map((p, i) => ({ ...paneel(p, k), naam: `Cel ${i + 1}`, deeltjes: false })) }
  };
};

const celVragen = [
  celVergelijk('zout'), celVergelijk('zoet'),
  {
    id: 'cel-niet-barsten', v: 'Wat zorgt ervoor dat een plantencel in zoet water niet barst?',
    goed: 'De celwand',
    fout: [['Het celmembraan', 'Het celmembraan is dun en laat water door. Het houdt de cel niet tegen.'],
      ['De vacuole', 'De vacuole vult zich juist met water. Daardoor drukt de cel tegen de wand.'],
      ['De kern', 'De kern stuurt de cel aan, maar houdt geen water tegen.']],
    uitleg: 'De celwand is stevig. De gevulde celinhoud drukt ertegen, maar de wand geeft bijna niet mee.',
    hint: 'Welk deel heeft een dierlijke cel niet?',
    beeld: { soort: 'dichtbij', voor: paneel(true, 'zoet') }
  },
  {
    id: 'cel-vacuole', v: 'Een plantencel neemt water op. Waar komt het meeste water terecht?',
    goed: 'In de vacuole',
    fout: [['In de celwand', 'De celwand is een stevige laag om de cel. Daar wordt geen water opgeslagen.'],
      ['In de kern', 'De kern is klein. Het water gaat vooral naar het grote blaasje in het midden.'],
      ['In de bladgroenkorrels', 'Bladgroenkorrels maken voedsel met licht. Ze slaan geen water op.']],
    uitleg: 'De vacuole is een groot blaasje met celvocht. Die zwelt op als de cel water opneemt.',
    hint: 'Kijk in het beeld welk deel het grootst is.',
    beeld: { soort: 'dichtbij', voor: paneel(true, 'gelijk', 'start'), na: paneel(true, 'zoet') }
  },
  {
    id: 'cel-ruimte', v: 'Na een tijd in zout water zit er ruimte tussen de celwand en de celinhoud. Wat zit daar?',
    goed: 'Zout water uit het bad',
    fout: [['Lucht', 'De cel ligt onder water. De celwand laat water en zout gewoon door.'],
      ['Niets, de ruimte is leeg', 'De ruimte is niet leeg. De celwand laat het buitenwater door.'],
      ['Celvocht uit de vacuole', 'Het celvocht zit binnen het celmembraan. De ruimte ligt erbuiten.']],
    uitleg: 'De celwand laat water en opgeloste stof door. Het zoute buitenwater vult de ruimte.',
    hint: 'Kijk naar de paarse blokjes tussen de wand en de celinhoud.',
    beeld: { soort: 'dichtbij', voor: paneel(true, 'zout') }
  },
  {
    id: 'cel-bloed', v: 'Rode bloedcellen komen in zout water. Wat zie je daarna onder de microscoop?',
    goed: 'Gekrompen cellen met een rimpelige rand',
    fout: [['Opgezwollen cellen', 'In zout water gaat water de cel uit. De cellen worden kleiner.'],
      ['Celinhoud die loslaat van de celwand', 'Bloedcellen zijn dierlijke cellen. Ze hebben geen celwand.'],
      ['Cellen die er net zo uitzien als eerst', 'Het water is zouter dan de cel. Dan verandert de cel wel.']],
    uitleg: 'Een dierlijke cel in zout water verliest water en krimpt. De rand wordt rimpelig.',
    hint: 'Een bloedcel is een dierlijke cel.',
    beeld: { soort: 'baden', voor: [paneel(false, 'gelijk', 'start', { pijlen: false, naam: 'Voor' })], na: [paneel(false, 'gelijk', 'start', { naam: 'Voor', pijlen: false }), paneel(false, 'zout', 'eind', { naam: 'Na' })] }
  },
  {
    id: 'cel-membraan', v: 'Welk deel van de cel laat water wél door, maar de opgeloste stof niet?',
    goed: 'Het celmembraan',
    fout: [['De celwand', 'De celwand laat water én opgeloste stof door. Daarom komt er zout water tussen wand en celinhoud.'],
      ['De kern', 'De kern zit binnen in de cel. Het water moet eerst door de buitenste laag.'],
      ['De vacuole', 'De vacuole zit binnen in de cel. Het gaat om de laag die de celinhoud afsluit.']],
    uitleg: 'Het celmembraan laat water door en houdt de opgeloste stof tegen. Zo ontstaat osmose.',
    hint: 'Bekijk het membraan van dichtbij.',
    beeld: { soort: 'membraan', plant: false, volume: 1, bad: 300 }
  }
];
const verwacht = {
  plant: { zoet: 'drukt de celinhoud stevig tegen de wand', gelijk: 'blijft de cel zoals hij was', zout: 'laat de celinhoud los van de celwand' },
  dier: { zoet: 'zwelt de cel op en barst hij', gelijk: 'blijft de cel zoals hij was', zout: 'krimpt de cel' }
};
const badNaam = k => (k === 'gelijk' ? 'Even zout als de cel' : badKort[k]);
const leesCel = (plant, k) => ({
  id: `leescel-${plant ? 'plant' : 'dier'}-${k}`,
  v: `Deze ${plant ? 'plantencel' : 'dierlijke cel'} lag een tijdje in een bad. Welk bad was het?`,
  goed: badNaam(k),
  fout: KEUS.filter(x => x !== k).map(x => [badNaam(x),
    `In ${x === 'gelijk' ? 'water dat even zout is als de cel' : badKort[x].toLowerCase()} ${verwacht[plant ? 'plant' : 'dier'][x]}. Dat zie je hier niet.`]),
  uitleg: `Hier ${zicht[celToestand(plant, eindVolume(plant, baden[k]))]}`,
  hint: plant ? 'Drukt de celinhoud tegen de wand, raakt hij de wand net, of laat hij los?' : 'Is de cel gewoon, gekrompen of gebarsten?',
  beeld: { soort: 'dichtbij', voor: paneel(plant, k, 'eind', { deeltjes: false, pijlen: false }), na: paneel(plant, k) }
});
KEUS.forEach(k => celVragen.push(leesCel(true, k), leesCel(false, k)));

// ---------- 4. Osmose, turgor en plasmolyse ----------
const begrippen = [
  {
    id: 'begrip-turgor', v: 'Hoe heet de toestand van deze plantencel?', goed: 'Turgor',
    fout: [['Plasmolyse', 'Bij plasmolyse laat de celinhoud los van de wand. Hier drukt hij juist tegen de wand.'],
      ['Osmose', 'Osmose is het proces: water dat door een membraan gaat. Het is geen toestand van de cel.'],
      ['Diffusie', 'Diffusie is het verspreiden van deeltjes. Het is geen toestand van de cel.']],
    uitleg: 'Turgor is de druk van de celinhoud tegen de celwand. Daardoor is een plant stevig.',
    hint: 'Drukt de celinhoud tegen de wand of laat hij los?',
    beeld: { soort: 'dichtbij', voor: paneel(true, 'zoet', 'eind', { pijlen: false }) }
  },
  {
    id: 'begrip-plasmolyse', v: 'Hoe heet de toestand van deze plantencel?', goed: 'Plasmolyse',
    fout: [['Turgor', 'Bij turgor drukt de celinhoud tegen de wand. Hier is hij juist losgelaten.'],
      ['Osmose', 'Osmose is het proces: water dat door een membraan gaat. Het is geen toestand van de cel.'],
      ['Diffusie', 'Diffusie is het verspreiden van deeltjes. Het is geen toestand van de cel.']],
    uitleg: 'Bij plasmolyse is de celinhoud zoveel gekrompen dat het celmembraan loslaat van de celwand.',
    hint: 'Kijk naar de ruimte tussen de wand en de celinhoud.',
    beeld: { soort: 'dichtbij', voor: paneel(true, 'zout', 'eind', { pijlen: false }) }
  },
  {
    id: 'begrip-foto-plasmolyse', v: 'Je ziet echte cellen onder de microscoop. Wat zie je?', goed: 'Plasmolyse: de roze celinhoud is losgelaten van de wand',
    fout: [['Turgor: de celinhoud drukt tegen de wand', 'Kijk naar de lichte ruimtes tussen de roze inhoud en de wand. Daar is de inhoud losgelaten.'],
      ['Gebarsten cellen', 'De celwanden zijn heel. Plantencellen barsten niet door hun wand.']],
    uitleg: 'Deze cellen lagen in een zoute oplossing. De celinhoud verloor water en liet los van de wand.',
    hint: 'Zoek lichte ruimtes binnen de celwanden.',
    beeld: { soort: 'foto', foto: 'plasmolyse' }
  },
  {
    id: 'begrip-foto-turgor', v: 'Je ziet echte waterpestcellen onder de microscoop. Wat zie je?', goed: 'Turgor: de celinhoud vult de cellen helemaal',
    fout: [['Plasmolyse: de celinhoud is losgelaten van de wand', 'Er is geen ruimte tussen de celinhoud en de wand. De cellen zijn helemaal gevuld.'],
      ['Gebarsten cellen', 'De celwanden zijn heel en de cellen sluiten mooi op elkaar aan.']],
    uitleg: 'De bladgroenkorrels liggen tegen de wand. De celinhoud vult de cel: dat is turgor.',
    hint: 'Zie je lege ruimte tussen de groene inhoud en de wand?',
    beeld: { soort: 'foto', foto: 'turgor' }
  },
  {
    id: 'begrip-osmose', v: 'Wat gebeurt er bij osmose als aan beide kanten de druk gelijk is?', goed: 'Water gaat door een membraan naar de kant met de meeste opgeloste stof',
    fout: [['Opgeloste stof gaat door een membraan naar de kant met het meeste water', 'Bij osmose beweegt juist het water. De opgeloste stof kan niet door het membraan.'],
      ['Water verdampt uit de cel', 'Verdampen is iets anders. Bij osmose gaat vloeibaar water door een membraan.'],
      ['Water gaat naar de kant met de minste opgeloste stof', 'Andersom: water gaat netto naar de kant met de meeste opgeloste stof.']],
    uitleg: 'Osmose is de netto beweging van water door een membraan dat de opgeloste stof tegenhoudt.',
    hint: 'Bekijk het membraan van dichtbij. Wat kan erdoor?',
    beeld: { soort: 'membraan', plant: false, volume: 1, bad: 600 }
  },
  {
    id: 'begrip-semipermeabel', v: 'Het celmembraan is semipermeabel. Wat betekent dat?', goed: 'Het laat sommige stoffen door en andere niet',
    fout: [['Het laat alle stoffen door', 'Dan zou ook de opgeloste stof erdoor gaan. Dan is er geen osmose.'],
      ['Het laat niets door', 'Water kan wel door het membraan. Kijk naar het waterkanaal.'],
      ['Het is half zo dik als de celwand', 'Semi betekent hier half: half doorlaatbaar. Het gaat niet om de dikte.']],
    uitleg: 'Semipermeabel betekent selectief doorlaatbaar: water kan erdoor, de opgeloste stof in dit model niet.',
    hint: 'Permeabel betekent doorlaatbaar.',
    beeld: { soort: 'membraan', plant: false, volume: 1, bad: 300 }
  },
  {
    id: 'begrip-herstel', v: 'Een plantencel met plasmolyse komt in zoet water. Wat gebeurt er?', goed: 'De celinhoud neemt water op en drukt weer tegen de wand',
    fout: [['De cel blijft zo, plasmolyse is blijvend', 'Zolang de cel leeft, kan hij weer water opnemen. Kijk na je antwoord naar het model.'],
      ['De celwand krimpt naar de celinhoud toe', 'De celwand is stevig. Die verandert bijna niet van grootte.'],
      ['De cel barst', 'De celwand houdt de cel tegen. Een plantencel barst niet in zoet water.']],
    uitleg: 'In zoet water gaat er netto water naar binnen. De celinhoud zwelt weer op tot turgor.',
    hint: 'In zoet water gaat het water de andere kant op dan in zout water.',
    beeld: { soort: 'dichtbij', voor: { ...paneel(true, 'zout'), bad: baden.zoet, naam: 'Zoet water', pijlen: false }, na: paneel(true, 'zoet') }
  },
  {
    id: 'begrip-plant-slap', v: 'Een plant in de vensterbank krijgt een week geen water. De bladeren hangen slap. Hoe komt dat?', goed: 'De cellen hebben te weinig water; de turgor is weg',
    fout: [['De celwanden zijn gebroken', 'De celwanden zijn nog heel. Ze worden alleen niet meer opgevuld.'],
      ['De cellen zijn gebarsten', 'Cellen barsten bij te veel water, en plantencellen niet eens door hun wand.'],
      ['Er zit te veel water in de cellen', 'Andersom: de plant kreeg juist geen water.']],
    uitleg: 'Zonder water drukt de celinhoud niet meer tegen de wand. Zonder turgor is het blad slap.',
    hint: 'Wat maakt een plantencel stevig?',
    beeld: { soort: 'baden', voor: [paneel(true, 'gelijk', 'start', { naam: 'Slap', deeltjes: false, pijlen: false }), paneel(true, 'zoet', 'eind', { naam: 'Stevig', deeltjes: false, pijlen: false })] }
  },
  {
    id: 'begrip-richting', v: 'In welke richting gaat water netto bij osmose?', goed: 'Van weinig opgeloste stof naar veel opgeloste stof',
    fout: [['Van veel opgeloste stof naar weinig opgeloste stof', 'Andersom: water gaat naar de kant waar de oplossing het sterkst is.'],
      ['Altijd de cel in', 'In zout water gaat water de cel uit.'],
      ['Altijd de cel uit', 'In zoet water gaat water de cel in.']],
    uitleg: 'Water gaat netto naar de kant met de meeste opgeloste stof. Daar is relatief het minste water.',
    hint: 'Denk aan een cel in zout water: welke kant gaat het water op?',
    beeld: { soort: 'baden', voor: [paneel(false, 'zout')] }
  },
  {
    id: 'begrip-slak', v: 'Je strooit zout op een slak. De slak verliest veel water. Hoe kan dat?', goed: 'Buiten de cellen komt veel opgeloste stof; water gaat de cellen uit',
    fout: [['Het zout zuigt de slak leeg als een spons', 'Het zout doet niets actiefs. Water beweegt zelf, door osmose.'],
      ['De cellen nemen het zout op en barsten', 'Door het zout gaat water juist de cellen uit. Ze krimpen.'],
      ['Het zout lost de celwanden op', 'Slakken zijn dieren. Hun cellen hebben geen celwand.']],
    uitleg: 'Het zout lost op in het slijm. Buiten de cellen komt veel opgeloste stof, dus water gaat de cellen uit.',
    hint: 'Een slak is een dier. Denk aan een dierlijke cel in zout water.',
    beeld: { soort: 'baden', voor: [paneel(false, 'zout')] }
  }
];

// ---------- 5. Concentratie in mOsm/L ----------
const mOsm = n => `${nl(n)} mOsm/L`;
function toniciteitVraag(bad) {
  const naam = toniciteit(bad);
  const alle = { Hypotoon: 'minder opgeloste stof dan de cel', Isotoon: 'evenveel opgeloste stof als de cel', Hypertoon: 'meer opgeloste stof dan de cel' };
  return {
    id: `toniciteit-${bad}`,
    v: `Een cel bevat ${mOsm(300)}. Het bad bevat ${mOsm(bad)}. Hoe noem je dit bad?`,
    goed: naam,
    fout: Object.keys(alle).filter(n => n !== naam).map(n => [n, `${n} betekent: het bad bevat ${alle[n]}. Hier bevat het bad ${alle[naam]}.`]),
    uitleg: `Het bad is ${naam.toLowerCase()}: het bevat ${alle[naam]}.`,
    hint: 'Hypo = minder, iso = gelijk, hyper = meer. Vergelijk het bad met de cel.',
    beeld: { soort: 'dichtbij', voor: { plant: false, bad, volume: 1, naam: '', pijlen: false }, metingen: [['Binnen', mOsm(300)], ['Buiten', mOsm(bad)]] }
  };
}
function richtingGetalVraag(plant, bad) {
  const r = richting(plant, 1, bad);
  const tekst = { in: 'Netto de cel in', uit: 'Netto de cel uit', geen: 'Evenveel in als uit' };
  return {
    id: `richting-${plant ? 'plant' : 'dier'}-${bad}`,
    v: `Een ${plant ? 'plantencel' : 'dierlijke cel'} met ${mOsm(300)} komt in een bad van ${mOsm(bad)}. Welke kant gaat water op?`,
    goed: tekst[r],
    fout: Object.entries(tekst).filter(([k]) => k !== r).map(([k, t]) => [t, {
      in: 'Water gaat netto naar de kant met de hoogste concentratie. Dat is hier niet binnen.',
      uit: 'Water gaat netto naar de kant met de hoogste concentratie. Dat is hier niet buiten.',
      geen: 'De concentraties zijn niet gelijk. Dan is er wel een netto stroom.'
    }[k]]),
    uitleg: `${tekst[r]}: water gaat netto naar de kant met de hoogste concentratie opgeloste stof.`,
    hint: 'Welke kant heeft de hoogste concentratie?',
    beeld: { soort: 'dichtbij', voor: { plant, bad, volume: 1, naam: '', pijlen: false }, na: { plant, bad, volume: 1, naam: '' }, metingen: [['Binnen', mOsm(300)], ['Buiten', mOsm(bad)]] }
  };
}
function volumeVraag(bad) {
  const antwoord = Math.round(300 / bad * 100);
  return {
    id: `volume-${bad}`, soort: 'getal',
    v: `Een dierlijke cel bevat ${mOsm(300)} en komt in een groot bad van ${mOsm(bad)}. Alleen water gaat door het membraan. Hoe groot wordt het volume na een tijdje, in procent van het begin?`,
    antwoord, eenheid: '%', marge: 0.02,
    fouten: [[Math.round(bad / 300 * 100), 'Je deelde andersom. De hoeveelheid opgeloste stof binnen blijft gelijk: binnen wordt net zo geconcentreerd als buiten.'],
      [100, 'Het volume verandert wel: water stroomt tot binnen en buiten even geconcentreerd zijn.']],
    uitleg: `Binnen blijft 300 × 1 gelijk. Evenwicht bij ${nl(bad)} mOsm/L: volume = 300 / ${nl(bad)} = ${antwoord} %.`,
    hint: 'De hoeveelheid opgeloste stof binnen blijft gelijk. Concentratie × volume is dus constant.',
    beeld: { soort: 'dichtbij', voor: { plant: false, bad, volume: 1, naam: '', pijlen: false }, na: { plant: false, bad, volume: eindVolume(false, bad), naam: '' }, metingen: [['Binnen bij de start', mOsm(300)], ['Buiten', mOsm(bad)]] }
  };
}
function concentratieVraag(procent) {
  const antwoord = Math.round(300 / (procent / 100));
  return {
    id: `concentratie-${procent}`, soort: 'getal',
    v: `Een dierlijke cel bevatte ${mOsm(300)}. Hij is gekrompen tot ${procent} % van zijn volume. Hoeveel mOsm/L bevat hij nu?`,
    antwoord, eenheid: 'mOsm/L', marge: 0.02,
    fouten: [[Math.round(300 * procent / 100), 'De cel is kleiner geworden, dus de opgeloste stof zit dichter op elkaar. De concentratie wordt hoger, niet lager.']],
    uitleg: `De opgeloste stof blijft binnen. 300 / ${nl(procent / 100, 2)} = ${nl(antwoord)} mOsm/L.`,
    hint: 'Minder water met dezelfde hoeveelheid opgeloste stof geeft een hogere concentratie.',
    beeld: { soort: 'dichtbij', voor: { plant: false, bad: 300 / (procent / 100), volume: procent / 100, naam: '', pijlen: false }, metingen: [['Volume', `${procent} %`]] }
  };
}

// ---------- 6. Waterpotentiaal en turgor (vwo) ----------
const mpa = n => `${nl(n, 2)} MPa`;
function psiVraag(c) {
  const antwoord = -c * mpaPerMosm;
  return {
    id: `psi-${c}`, soort: 'getal',
    v: `Bereken de osmotische potentiaal ψs van een oplossing van ${mOsm(c)} bij 20 °C. Gebruik ψs = −c·R·T met R = 8,31 J/(mol·K). Geef je antwoord in MPa.`,
    antwoord: Math.round(antwoord * 100) / 100, eenheid: 'MPa', marge: 0.03,
    fouten: [[-antwoord, 'ψs is negatief: opgeloste stof verlaagt de waterpotentiaal. Zet een minteken voor je antwoord.'],
      [antwoord * 1000, 'Je antwoord staat in kPa. Deel door 1000 voor MPa.'],
      [-c * 8.314 * 20 / 1e6, 'Gebruik de temperatuur in kelvin: 20 °C = 293 K.']],
    uitleg: `${nl(c)} mOsm/L = ${nl(c)} mol/m³. ψs = −${nl(c)} × 8,31 × 293 Pa = ${mpa(antwoord)}.`,
    hint: '1 mOsm/L is 1 mol/m³. Reken eerst in pascal; 1 MPa = 1 000 000 Pa.'
  };
}
function psiRichting(plant, bad, volume) {
  const psi = waterpotentiaal(plant, volume, bad);
  const r = richting(plant, volume, bad);
  const tekst = { in: 'Netto de cel in', uit: 'Netto de cel uit', geen: 'Netto geen stroom' };
  return {
    id: `psirichting-${plant ? 'plant' : 'dier'}-${bad}-${Math.round(volume * 100)}`,
    v: `Een ${plant ? 'plantencel' : 'dierlijke cel'} ligt in een bad van ${mOsm(bad)}. Lees ψ binnen en ψ buiten af. Welke kant gaat water netto op?`,
    goed: tekst[r],
    fout: Object.entries(tekst).filter(([k]) => k !== r).map(([k, t]) => [t, k === 'geen'
      ? 'De waterpotentiaal is binnen en buiten niet gelijk. Dan stroomt er netto water.'
      : 'Water stroomt van een hoge naar een lage waterpotentiaal. Let op: −0,2 is hoger dan −0,7.']),
    uitleg: `Water gaat van hoge naar lage ψ. Binnen ${mpa(psi.binnen)}, buiten ${mpa(psi.buiten)}.`,
    hint: 'Water stroomt van hoge naar lage waterpotentiaal. Hoe minder negatief, hoe hoger.',
    beeld: { soort: 'dichtbij', voor: { plant, bad, volume, naam: '', pijlen: false }, na: { plant, bad, volume, naam: '' },
      metingen: [['ψ binnen', mpa(psi.binnen)], ['ψ buiten', mpa(psi.buiten)]] }
  };
}

const psiBegrippen = [
  {
    id: 'psi-hoog-laag', v: 'Water stroomt door een membraan. Van waar naar waar?', goed: 'Van hoge naar lage waterpotentiaal',
    fout: [['Van lage naar hoge waterpotentiaal', 'Andersom. Zuiver water heeft ψ = 0, de hoogste waarde. Water stroomt daar vandaan.'],
      ['Van hoge naar lage druk, los van de concentratie', 'Druk telt mee, maar de concentratie ook. Samen vormen ze de waterpotentiaal.']],
    uitleg: 'Water stroomt van hoge naar lage ψ, net als een bal die van hoog naar laag rolt.',
    hint: 'Zuiver water heeft ψ = 0. Een oplossing heeft een negatieve ψ.'
  },
  {
    id: 'psi-evenwicht', v: 'Een plantencel in zoet water heeft binnen een hogere concentratie dan buiten. Toch stroomt er netto geen water meer. Waardoor?', goed: 'De turgordruk (ψp) compenseert het verschil in concentratie',
    fout: [['Het membraan is dichtgegaan', 'Het membraan laat nog steeds water door, in beide richtingen.'],
      ['De concentraties zijn toch gelijk geworden', 'Kijk naar de metingen: binnen is nog steeds geconcentreerder.'],
      ['De celwand laat geen water meer door', 'De celwand laat water door. Hij geeft wel tegendruk.']],
    uitleg: 'Bij evenwicht is ψ binnen gelijk aan ψ buiten. De positieve druk ψp maakt de lagere ψs goed.',
    hint: 'ψ = ψs + ψp. Welke term kan in een plantencel groter dan nul worden?',
    beeld: { soort: 'dichtbij', voor: paneel(true, 'zoet'), metingen: (() => { const v = eindVolume(true, baden.zoet); const t = osmoseToestand(true, v, baden.zoet); const p = waterpotentiaal(true, v, baden.zoet); return [['Binnen', mOsm(t.binnen)], ['Buiten', mOsm(baden.zoet)], ['ψp', mpa(p.druk)]]; })() }
  },
  {
    id: 'psi-dier', v: 'Waarom kan een dierlijke cel in zoet water geen evenwicht bereiken zoals een plantencel?', goed: 'Hij heeft geen celwand die tegendruk geeft',
    fout: [['Zijn membraan laat geen water door', 'Water gaat juist door het membraan naar binnen. Daardoor zwelt de cel.'],
      ['Hij heeft geen vacuole', 'Ook zonder grote vacuole neemt de cel water op. Het gaat om de tegendruk.'],
      ['Dierlijke cellen bevatten geen opgeloste stof', 'Ook dierlijke cellen bevatten opgeloste stof, ongeveer 300 mOsm/L.']],
    uitleg: 'Zonder celwand blijft ψp ongeveer 0. De cel blijft water opnemen tot hij barst.',
    hint: 'Welke druk ontstaat in een plantencel en niet in een dierlijke cel?',
    beeld: { soort: 'baden', voor: [paneel(false, 'zoet')] }
  },
  {
    id: 'psi-teken', v: 'Een plantencel heeft turgor. Welk teken heeft de drukpotentiaal ψp?', goed: 'Positief',
    fout: [['Negatief', 'Bij turgor duwt de celinhoud tegen de wand. Dat is een overdruk: positief.'],
      ['Nul', 'ψp is nul bij een slappe cel of bij plasmolyse. Bij turgor is er druk.']],
    uitleg: 'Turgor is overdruk. ψp is dan positief en verhoogt de waterpotentiaal in de cel.',
    hint: 'Turgor is een druk die de celinhoud tegen de wand uitoefent.',
    beeld: { soort: 'dichtbij', voor: paneel(true, 'zoet', 'eind', { pijlen: false }) }
  },
  {
    id: 'psi-plasmolyse', v: 'Een plantencel is in plasmolyse. Hoe groot is ψp?', goed: 'Nul',
    fout: [['Positief', 'De celinhoud raakt de wand niet meer. Er is dus geen druk tegen de wand.'],
      ['Negatief', 'In dit model is de druk nooit negatief. Zonder contact met de wand is ψp nul.']],
    uitleg: 'Bij plasmolyse drukt de celinhoud niet tegen de wand: ψp = 0, en ψ binnen = ψs.',
    hint: 'Raakt de celinhoud de wand nog?',
    beeld: { soort: 'dichtbij', voor: paneel(true, 'zout', 'eind', { pijlen: false }) }
  }
];

// ---------- Niveaus ----------
const instap = {
  title: 'Zoet, gelijk of zout', desc: 'Voorspel wat een cel doet en lees het af in het beeld.',
  vragen: () => [...KEUS.flatMap(k => [voorspelVraag(true, k), voorspelVraag(false, k)]),
    ...KEUS.flatMap((k, i) => [welkBadVraag(true, k, i), welkBadVraag(false, k, i + 1)]), ...verklaar]
};
const cellen = {
  title: 'Plantencel en dierlijke cel', desc: 'Celwand, celmembraan en vacuole: wat doen ze bij osmose?',
  vragen: () => celVragen
};
const begrip = {
  title: 'Osmose, turgor en plasmolyse', desc: 'Gebruik de vaktermen bij tekeningen en echte microscoopfoto’s.',
  vragen: () => begrippen
};
const concentratie = {
  title: 'Rekenen met mOsm/L', desc: 'Hypotoon, isotoon en hypertoon; volume en concentratie berekenen.',
  vragen: () => [...[100, 300, 450, 200].map(toniciteitVraag), richtingGetalVraag(false, 500), richtingGetalVraag(true, 150), richtingGetalVraag(false, 300), richtingGetalVraag(true, 600),
    ...[400, 500, 600, 250].map(volumeVraag), ...[60, 75].map(concentratieVraag)]
};
const potentiaal = {
  title: 'Waterpotentiaal (vwo)', desc: 'ψ = ψs + ψp: richting, evenwicht met turgor en ψs berekenen.',
  vragen: () => [...psiBegrippen, ...[200, 300, 400, 500].map(psiVraag),
    psiRichting(true, 600, 1), psiRichting(false, 100, 1), psiRichting(true, 100, eindVolume(true, 100)), psiRichting(true, 100, 0.6)]
};

export const niveaus = {
  bk: { naam: 'vmbo-b/k', levels: [instap, cellen] },
  gt: { naam: 'vmbo-gt/havo', levels: [instap, cellen, begrip] },
  hv: { naam: 'havo/vwo', levels: [begrip, concentratie, potentiaal] }
};
