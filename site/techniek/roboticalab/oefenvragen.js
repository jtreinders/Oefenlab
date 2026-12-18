// Oefenen op het model voor Robotica (zie ../oefenen/LEESMIJ.md).
// Elk onderdeel krijgt schuiven, een model en meetwaarden; de gedeelde motor maakt daar voorspel- en
// instelvragen van. Hier staan de reken- en eigen vragen (robottypen, programmeren, robotcel).
import {range, choice, metric} from '../machines/gegevens.js';
import {keuzeStap, getalStap, schud, kies, fmt as f, esc} from '../oefenen/motor.js';
import {forward, inverse, home, types, trajectory, tools, objects, grip, collision, rad} from './model.js';
import {parse, execute, stations} from './programma.js';

const G = 9.81;
const cm = x => x * 100;
const naamNaarId = (lijst, naam) => Object.keys(lijst).find(k => lijst[k].name === naam) ?? naam;

// ---------- gewrichten: bedienen en directe kinematica ----------
const gewrichten = [range('base', 'Basis', '°', home[0], -90, 90, 5), range('shoulder', 'Schouder', '°', home[1], -15, 90, 5),
  range('elbow', 'Elleboog', '°', home[2], -120, 30, 5)];
const q = p => [p.base, p.shoulder, p.elbow, 0, 0, 0];
const armModel = p => ({p, frame: forward(q(p))});
const armMeting = ({p, frame}) => {
  const [x, y, z] = frame.tcp;
  return [metric('Hoogte grijper', cm(z), 'cm', 0), metric('Afstand tot de voet', cm(Math.hypot(x, y)), 'cm', 0),
    metric('Hoek onderarm', p.shoulder + p.elbow, '°', 0), metric('X-positie', cm(x), 'cm', 0), metric('Y-positie', cm(y), 'cm', 0)];
};
const rekenHoek = {
  id: 'hoek-onderarm', niveau: 0, doel: 'Hoek onderarm', eenheid: '°', digits: 0, gegeven: ['shoulder', 'elbow'],
  vraag: () => 'De ellebooghoek meet je ten opzichte van de bovenarm. Welke hoek maakt de onderarm met de vloer?',
  formule: {juist: 'hoek onderarm = schouder + elleboog', fout: [['hoek onderarm = elleboog', 'Denkfout: de elleboog draait mee met de bovenarm. Tel de schouderhoek erbij.'],
    ['hoek onderarm = schouder − elleboog', 'Denkfout: de hoeken tellen op, met hun teken. Een negatieve elleboog maakt de som vanzelf kleiner.']]},
  bereken: g => g.shoulder + g.elbow, invullen: g => `hoek = ${f(g.shoulder, 0)} + (${f(g.elbow, 0)})`,
  fouten: [[g => g.elbow, 'Je gebruikt alleen de elleboog. De onderarm hangt aan de bovenarm, dus tel de schouderhoek erbij.'],
    [g => g.shoulder - g.elbow, 'Je trekt de elleboog af. Tel hem op, met zijn eigen teken.']],
  geldig: g => g.shoulder + g.elbow !== g.shoulder - g.elbow, tol: 0, absTol: .5
};
const rekenReik = {
  id: 'reikwijdte', niveau: 2, doel: 'Afstand tot de voet', eenheid: 'cm', digits: 0, gegeven: ['shoulder', 'elbow'],
  vraag: () => 'Bereken de horizontale afstand van de voet tot de pols. De bovenarm is 62 cm, de onderarm 49 cm.',
  formule: {juist: 'r = 62·cos(θ₁) + 49·cos(θ₁ + θ₂)', fout: [['r = 62·sin(θ₁) + 49·sin(θ₁ + θ₂)', 'Denkfout: sinus geeft de hoogte. Voor de horizontale afstand gebruik je de cosinus.'],
    ['r = 62·cos(θ₁) + 49·cos(θ₂)', 'Denkfout: θ₂ is relatief aan de bovenarm. De onderarm staat onder θ₁ + θ₂.']]},
  bereken: g => Math.abs(62 * Math.cos(g.shoulder * rad) + 49 * Math.cos((g.shoulder + g.elbow) * rad)),
  invullen: g => `r = 62·cos(${f(g.shoulder, 0)}°) + 49·cos(${f(g.shoulder + g.elbow, 0)}°)`,
  fouten: [[g => 62 * Math.cos(g.shoulder * rad) + 49 * Math.cos(g.elbow * rad), 'Je gebruikt alleen de ellebooghoek voor de onderarm. Gebruik schouder + elleboog.']],
  geldig: g => 62 * Math.cos(g.shoulder * rad) + 49 * Math.cos((g.shoulder + g.elbow) * rad) > 5, tol: .02, absTol: 1
};
const rekenHoogte = {
  id: 'hoogte', niveau: 2, doel: 'Hoogte grijper', eenheid: 'cm', digits: 0, gegeven: ['shoulder', 'elbow'],
  vraag: () => 'Bereken de hoogte van de pols boven de vloer. De schouder zit 37 cm hoog, de armen zijn 62 en 49 cm.',
  formule: {juist: 'z = 37 + 62·sin(θ₁) + 49·sin(θ₁ + θ₂)', fout: [['z = 62·sin(θ₁) + 49·sin(θ₁ + θ₂)', 'Denkfout: de schouder staat al 37 cm boven de vloer. Tel die hoogte erbij.'],
    ['z = 37 + 62·cos(θ₁) + 49·cos(θ₁ + θ₂)', 'Denkfout: cosinus geeft de horizontale afstand. Voor hoogte gebruik je de sinus.']]},
  bereken: g => 37 + 62 * Math.sin(g.shoulder * rad) + 49 * Math.sin((g.shoulder + g.elbow) * rad),
  invullen: g => `z = 37 + 62·sin(${f(g.shoulder, 0)}°) + 49·sin(${f(g.shoulder + g.elbow, 0)}°)`,
  fouten: [[g => 62 * Math.sin(g.shoulder * rad) + 49 * Math.sin((g.shoulder + g.elbow) * rad), 'Je vergeet de 37 cm van de schouder boven de vloer.']],
  tol: .02, absTol: 1
};
const welkGewricht = {
  id: 'welk-gewricht', stap: 'kijk', niveau: 0, tag: 'bedienen',
  maak: (rng, ctx) => {
    const doel = kies(rng, [
      ['De grijper moet naar links of rechts draaien, op dezelfde hoogte.', 'Basis', 'De basis draait de hele arm om de verticale as. De hoogte blijft gelijk.'],
      ['De grijper moet hoger, terwijl de onderarm dezelfde stand houdt ten opzichte van de bovenarm.', 'Schouder', 'De schouder kantelt de hele arm omhoog. De elleboog draait mee.'],
      ['Alleen de onderarm moet omhoog of omlaag knikken.', 'Elleboog', 'De elleboog zit tussen boven- en onderarm. Hij knikt alleen de onderarm.']]);
    const uitleg = {Basis: 'De basis draait de arm rond; de hoogte verandert dan niet.', Schouder: 'De schouder kantelt de hele arm, niet alleen de onderarm.', Elleboog: 'De elleboog knikt alleen de onderarm.'};
    return {
      vraag: doel[0], groot: 'Welk gewricht gebruik je?', params: {...ctx.standaard}, dek: [],
      stappen: [keuzeStap('Kies het gewricht', 'Kies één antwoord.', doel[1], Object.keys(uitleg).filter(k => k !== doel[1]).map(k => [k, uitleg[k]]),
        {hint: 'Volg de arm vanaf de voet: wat draait rond, wat kantelt, wat knikt?', goedTekst: doel[2]})]
    };
  }
};

// ---------- pak-en-plaatsmissie voor Basis (#1412) ----------
// Het blokje ligt bij PAK op de werktafel, links van de opslagbak. De leerling bedient alleen basis en schouder
// (de elleboog staat vast) en de grijper. Elk antwoord komt uit forward() en collision() van het robotmodel.
const ELLEBOOG = -75, PAK_BASIS = -20, PAK_SCHOUDER = 40, BAND_BASIS = 20;
const tcpBij = (b, sch) => forward([b, sch, ELLEBOOG, 0, 0, 0]).tcp;
const blok = tcpBij(PAK_BASIS, PAK_SCHOUDER);
const missie = (b, sch, vast = false) => ({base: b, shoulder: sch, elbow: ELLEBOOG, missie: vast ? 'vast' : 'pak'});
// Eerste basishoek op de draai van PAK naar de afleverplek waarbij de arm iets raakt (of null).
const eersteBotsing = sch => {
  for (let b = PAK_BASIS; b <= BAND_BASIS; b++) { const hit = collision([b, sch, ELLEBOOG, 0, 0, 0]); if (hit) return {b, hit}; }
  return null;
};
const pakMissie = {
  id: 'pak-en-plaats', stap: 'stel', niveau: 0, tag: 'missie',
  maak: rng => {
    const start = kies(rng, [25, 30, 35, -60, -55]);
    const hoogte = w => metric('Hoogte boven blokje', cm(tcpBij(PAK_BASIS, w)[2] - blok[2]), 'cm', 0);
    const draai = w => metric('Draaihoek naar het blokje', w - PAK_BASIS, '°', 0);
    return {
      tag: 'missie: pak het blokje',
      vraag: 'Missie <b>pak het blokje</b>. Het blokje ligt op de werktafel, naast de blauwe opslagbak. Je gebruikt alleen de basis en de schouder.',
      groot: 'Breng de grijper naar het blokje',
      params: missie(PAK_BASIS, 60), t: 0, dek: [],
      stappen: [
        {soort: 'schuif', titel: 'Draai de basis', veld: gewrichten[0], start, meting: 'Draaihoek naar het blokje', richting: 'stijgt',
          instructie: 'Draai de basis tot de arm recht naar het blokje wijst. Klik dan op Controleer.', min: -5, max: 5, digits: 0, eenheid: '°',
          meet: draai, hint: 'Kijk van bovenaf: wijst de arm links of rechts van het blokje? Draai de basis die kant op.'},
        {soort: 'schuif', titel: 'Laat de grijper zakken', veld: gewrichten[1], start: 60, meting: 'Hoogte boven blokje', richting: 'stijgt',
          instructie: 'Laat de schouder zakken tot de grijper om het blokje zit. Niet lager: dan raak je de tafel.', min: -2, max: 4, digits: 0, eenheid: 'cm',
          meet: hoogte, hint: 'Een kleinere schouderhoek laat de hele arm zakken. Ga in kleine stappen.'}
      ],
      na: {params: missie(PAK_BASIS, PAK_SCHOUDER), tekst: 'Getest met het model: de grijper staat om het blokje. Nu kun je hem sluiten.'}
    };
  }
};
const pakBotsing = {
  id: 'pak-botsing', stap: 'voorspel', niveau: 0, tag: 'missie',
  maak: rng => {
    const raak = eersteBotsing(PAK_SCHOUDER);
    if (!raak) return null;
    const veilig = [45, 50, 55, 60, 65].find(sch => !eersteBotsing(sch));
    const opties = [...new Set([veilig, PAK_SCHOUDER + 5 === veilig ? veilig + 10 : PAK_SCHOUDER + 5, veilig + 15])].filter(Boolean);
    return {
      tag: 'missie: breng het blokje weg',
      vraag: `Het blokje zit in de grijper. De afleverplek (de markering in het beeld) ligt aan de andere kant van de opslagbak. Je draait de basis meteen van ${PAK_BASIS}° naar ${BAND_BASIS}°, zonder de arm op te tillen.`,
      groot: 'Wat gebeurt er?',
      params: missie(PAK_BASIS, PAK_SCHOUDER, true), t: 0, dek: [],
      stappen: [
        keuzeStap('Voorspel', 'Kies één antwoord.', `De arm botst tegen de ${raak.hit.toLowerCase()}`, [
          ['Het blokje komt veilig bij de afleverplek', 'De arm hangt laag. Tussen het blokje en de afleverplek staat iets in de weg. Kijk in het beeld wat ertussen staat.'],
          ['De arm botst tegen het hek van de verboden zone', 'Het hek staat verderop, voorbij de afleverplek. Wat kom je eerder tegen?']
        ], {hint: 'Volg in gedachten de grijper op deze hoogte van het blokje naar de afleverplek. Wat staat er in de weg?',
          goedTekst: `Klopt. Bij een basishoek van ${raak.b}° raakt de arm de ${raak.hit.toLowerCase()}. Til het blokje eerst op.`}),
        keuzeStap('Til op', 'Hoe hoog moet de schouder minstens staan om veilig naar de afleverplek te draaien?', `${veilig}°`,
          opties.filter(o => o !== veilig).map(o => [`${o}°`, o < veilig ? `Bij ${o}° raakt de arm nog iets tijdens het draaien.` : `Bij ${o}° gaat het ook, maar het kan lager. ${veilig}° is al veilig.`]),
          {hint: 'Probeer in gedachten steeds 5° hoger. Bij welke stand raakt de arm niets meer?',
            goedTekst: `Bij ${veilig}° raakt de arm niets meer. Dan draai je veilig naar de afleverplek en laat je pas daar zakken.`})
      ],
      na: {params: missie(raak.b, PAK_SCHOUDER, true), tekst: `Getest met het model: zonder optillen botst de arm bij ${raak.b}° tegen de ${raak.hit.toLowerCase()}.`}
    };
  }
};
const pakVolgorde = {
  id: 'pak-volgorde', stap: 'kijk', niveau: 0, tag: 'missie',
  maak: () => ({
    tag: 'missie', vraag: 'Je wilt het blokje van de tafel naar de afleverplek brengen, zonder te botsen.', groot: 'Welke volgorde is veilig?',
    params: missie(PAK_BASIS, 60), t: 0, dek: [],
    stappen: [keuzeStap('Kies', 'Kies de goede volgorde.', 'Boven het blokje draaien, zakken, grijper dicht, optillen, draaien, zakken, grijper open', [
      ['Grijper dicht, zakken, draaien, optillen, grijper open', 'Als je de grijper sluit voordat je bij het blokje bent, pak je niets.'],
      ['Boven het blokje draaien, zakken, grijper dicht, meteen draaien, grijper open', 'Zonder optillen sleep je het blokje laag langs de opslagbak. Dan bots je.']
    ], {hint: 'Denk aan je eigen hand: eerst erboven, dan pakken, dan optillen.', goedTekst: 'Goed. Eerst boven het doel, dan pas zakken. Optillen vóór je draait voorkomt botsingen.'})]
  })
};

const draaiOpHoogte = {
  id: 'draai-op-hoogte', stap: 'voorspel', niveau: 0,
  maak: () => {
    const voor = missie(-35, 60, true), na = missie(15, 60, true);
    const hoogte = cm(tcpBij(voor.base, voor.shoulder)[2]);
    return {
      vraag: 'De grijper houdt een blokje vast. Je draait alleen de voet van de robot. De schouder en elleboog blijven staan.',
      groot: 'Wat gebeurt er met de hoogte van het blokje?',
      params: voor, dek: ['Hoogte grijper'],
      na: {params: na, tekst: `De grijper staat nog op ${f(hoogte, 0)} cm boven de vloer.`, markeer: 'Hoogte grijper'},
      stappen: [keuzeStap('Voorspel de hoogte', 'Kijk om welke as de voet draait.', 'De hoogte blijft gelijk', [
        ['Het blokje gaat omhoog', 'De voet draait om een verticale as. Zoek een gewricht waarmee de arm ook kan kantelen.'],
        ['Het blokje gaat omlaag', 'De schouder en elleboog houden dezelfde hoek. Kijk wat de voet wel verplaatst.']
      ], {hint: 'Vergelijk deze beweging met draaien op een draaistoel.'})]
    };
  }
};
const handLos = {
  id: 'grijper-loslaten', stap: 'kijk', niveau: 0,
  maak: () => ({
    vraag: 'De robot heeft het onderdeel naar de andere kant gebracht. In het beeld hangt de gesloten grijper nog hoog boven de afleverplek.',
    groot: 'Hoe leg je het onderdeel neer?',
    params: missie(BAND_BASIS, 65, true),
    stappen: [keuzeStap('Kies de handeling', 'Leg het onderdeel neer zonder het te laten vallen.',
      'Laat de grijper zakken en open hem pas bij de tafel', [
        ['Doe de grijper direct open', 'Er is nog ruimte tussen het onderdeel en de tafel. Het onderdeel zou vallen.'],
        ['Draai de basis verder en open de grijper', 'De basis verandert de horizontale plek. Kijk waar de afleverplek ligt.']
      ], {hint: 'Zoek de afstand tussen het blokje en het vlak waarop het moet komen.'})]
  })
};

// ---------- inverse kinematica ----------
const doelpunt = [range('x', 'Doel X', 'cm', 81, 30, 100, 2), range('y', 'Doel Y', 'cm', -22, -60, 60, 2), range('z', 'Doel Z', 'cm', 68, 20, 120, 2)];
const inversModel = p => ({p, res: inverse([p.x / 100, p.y / 100, p.z / 100])});
const inversMeting = ({p, res}) => [metric('Horizontale afstand', Math.hypot(p.x, p.y), 'cm', 0),
  metric('Afstand tot schouder', Math.hypot(Math.hypot(p.x, p.y), p.z - 37), 'cm', 0),
  metric('Basishoek', Math.atan2(p.y, p.x) / rad, '°', 0), metric('Aantal oplossingen', res.solutions.length, '', 0),
  metric('Ellebooghoek', res.solutions[0] ? Math.abs(res.solutions[0].q[2]) : 'geen oplossing', res.solutions[0] ? '°' : '', 0)];

// ---------- trajecten ----------
const begin = [.83, -.31, .45], eind = [.74, .35, .55];
const SPACE = {'Cartesische ruimte': 'cart', 'Gewrichtsruimte': 'joint'}, SHAPE = {'Rechte stukken': 'straight', 'Gebogen baan': 'curve'};
const trajectInputs = [range('seconds', 'Bewegingstijd', 's', 4, 1, 8, .5), choice('space', 'Interpolatie', Object.keys(SPACE)),
  choice('shape', 'Vorm van de baan', Object.keys(SHAPE)), choice('ease', 'Snelheidsprofiel', ['Vloeiend', 'Gelijkmatig']),
  range('zmid', 'Hoogte tussenpunt', 'cm', 91, 60, 110, 2)];
function trajectModel(p) {
  const punten = [begin, [.64, 0, p.zmid / 100], eind];
  const r = trajectory(punten, {space: SPACE[p.space] ?? 'cart', shape: SHAPE[p.shape] ?? 'straight', seconds: p.seconds, ease: p.ease !== 'Gelijkmatig'});
  return {p, r, punten};
}
const lengte = frames => frames.slice(1).reduce((s, fr, i) => s + Math.hypot(...fr.tcp.map((v, j) => v - frames[i].tcp[j])), 0);
function trajectMeting({p, r}) {
  if (r.error || !r.frames.length) return [metric('Lengte traject', 'geen geldig traject'), metric('Piek baansnelheid', 'geen geldig traject')];
  const L = lengte(r.frames);
  return [metric('Lengte traject', L, 'm', 2), metric('Gemiddelde snelheid', L / p.seconds, 'm/s', 2),
    metric('Piek baansnelheid', Math.max(...r.frames.map(x => x.speed)), 'm/s', 2),
    metric('Piekversnelling', Math.max(...r.frames.map(x => x.acceleration)), 'm/s²', 1),
    metric('Hoogste punt', cm(Math.max(...r.frames.map(x => x.tcp[2]))), 'cm', 0)];
}
const rekenGemiddeld = {
  id: 'gemiddelde-snelheid', niveau: 0, doel: 'Gemiddelde snelheid', eenheid: 'm/s', digits: 2, gegeven: ['Lengte traject', 'seconds'],
  vraag: () => 'Hoe snel beweegt de grijper gemiddeld over het hele traject?',
  formule: {juist: 'v = s : t', fout: [['v = s × t', 'Denkfout: in meer tijd dezelfde afstand betekent langzamer. Deel door de tijd.'], ['v = t : s', 'Denkfout: snelheid is meter per seconde. De afstand staat boven de deelstreep.']]},
  bereken: g => g['Lengte traject'] / g.seconds, invullen: g => `v = ${f(g['Lengte traject'], 2)} : ${f(g.seconds, 1)}`,
  fouten: [[g => g['Lengte traject'] * g.seconds, 'Je vermenigvuldigt. Snelheid is afstand gedeeld door tijd.'], [g => g.seconds / g['Lengte traject'], 'Je deelt andersom. Afstand gedeeld door tijd.']],
  tol: .03, absTol: .005
};

// ---------- robotcel ----------
const celBegin = [.88, -.39, .46], celEind = [.88, .36, .46];
const celInputs = [range('zmid', 'Hoogte tussenpunt', 'cm', 86, 40, 110, 2), range('xmid', 'Tussenpunt X', 'cm', 72, 50, 95, 1),
  range('ymid', 'Tussenpunt Y', 'cm', -3, -30, 30, 1)];
function celModel(p) {
  const punten = [celBegin, [p.xmid / 100, (p.ymid ?? -3) / 100, p.zmid / 100], celEind];
  return {p, r: trajectory(punten, {cell: true, seconds: 2}), punten};  // de tijd verandert de geometrie niet
}
const botsing = r => r.error ? 'Geen geldig traject' : r.collisionAt?.hit ?? 'Geen botsing';
const celMeting = ({p, r}) => {
  const ok = r.frames.length > 1, L = ok ? lengte(r.frames) : NaN;
  return [metric('Eerste botsing', botsing(r)), metric('Hoogste punt', ok ? cm(Math.max(...r.frames.map(x => x.tcp[2]))) : NaN, 'cm', 0),
    metric('Laagste punt', ok ? cm(Math.min(...r.frames.map(x => x.tcp[2]))) : NaN, 'cm', 0),
    metric('Lengte traject', L, 'm', 2)];
};
const waarBotst = {
  id: 'waar-botst', stap: 'kijk', niveau: 1, tag: 'zoek de blokkade',
  maak: (rng) => {
    const z = kies(rng, [40, 44, 48, 52, 56]), x = kies(rng, [60, 72, 85]);
    const b = botsing(celModel({zmid: z, xmid: x, ymid: -3, seconds: 4}).r);
    const namen = ['Opslagbak', 'Werktafel', 'Verboden zone', 'Vloer'];
    if (!namen.includes(b)) return null;
    const de = n => n === 'Vloer' ? 'de vloer' : 'de ' + n.toLowerCase();
    return {
      vraag: `Het tussenpunt staat laag: ${z} cm hoog en ${x} cm naar voren. De virtuele controle meldt een blokkade.`, groot: 'Wat raakt de arm als eerste?',
      params: {zmid: z, xmid: x, ymid: -3, seconds: 4}, dek: ['Eerste botsing'],
      na: {params: {zmid: z, xmid: x, ymid: -3, seconds: 4}, tekst: `Getest met het model: de eerste blokkade is ${de(b)}.`, markeer: 'Eerste botsing'},
      stappen: [keuzeStap('Kies', 'Kijk waar de blauwe lijn overgaat in de bruine lijn.', b,
        namen.filter(n => n !== b).slice(0, 2).map(n => [n, `${n === 'Vloer' ? 'De vloer' : 'De ' + n.toLowerCase()} ligt niet op de plek waar de baan eerst stopt. Zoek de markering in de tekening.`]),
        {hint: 'De puntmarkering in de tekening laat de eerste blokkade zien.', goedTekst: `De baan stopt bij ${de(b)}.`})]
    };
  }
};
const celUit = z => botsing(celModel({zmid: z, xmid: 72, ymid: -3}).r);
const kortsteRoute = {
  id: 'kortste-route', stap: 'voorspel', niveau: 1, tag: 'plan efficiënt',
  maak: (rng) => {
    const hoogtes = [40, 50, 60, 70, 80, 90, 100, 110];
    const vrij = hoogtes.filter(z => celUit(z) === 'Geen botsing'), raak = hoogtes.filter(z => !['Geen botsing', 'Geen geldig traject'].includes(celUit(z)));
    if (vrij.length < 2 || !raak.length) return null;
    const goed = vrij[0], hoger = kies(rng, vrij.slice(1)), laag = kies(rng, raak);
    const L = z => lengte(celModel({zmid: z, xmid: 72, ymid: -3}).r.frames);
    return {
      vraag: 'Je wilt een veilige route die zo kort mogelijk is. Een kortere route kost minder tijd per product.', groot: 'Welk tussenpunt kies je?',
      params: {zmid: goed, xmid: 72, ymid: -3}, dek: ['Eerste botsing', 'Lengte traject'],
      na: {params: {zmid: goed, xmid: 72, ymid: -3}, tekst: `Getest met het model: ${goed} cm is vrij en de route is ${f(L(goed), 2)} m lang.`, markeer: 'Lengte traject'},
      stappen: [keuzeStap('Kies', 'Kies één hoogte.', `${goed} cm`, [[`${hoger} cm`, `Die route is ook vrij, maar langer: ${f(L(hoger), 2)} m. Lager kan ook nog veilig.`],
        [`${laag} cm`, `Op ${laag} cm botst de arm. Een kortere route mag niet ten koste gaan van de veiligheid.`]],
      {hint: 'Zoek het laagste tussenpunt waarbij de arm nog nergens tegenaan komt.', goedTekst: 'Dit is de laagste vrije route.'})]
    };
  }
};
const hogerHelpt = {
  id: 'hoger-helpt', stap: 'voorspel', niveau: 0, tag: 'voorspel en test',
  maak: (rng) => {
    const z1 = kies(rng, [40, 50, 60]), z2 = kies(rng, [80, 90, 100, 110]);
    const b1 = celUit(z1), b2 = celUit(z2);
    if (b1 === 'Geen botsing' || b1 === 'Geen geldig traject' || b2 === 'Geen geldig traject') return null;
    const goed = b2 === 'Geen botsing' ? 'De botsing verdwijnt' : 'De arm botst nog steeds';
    return {
      vraag: `Met een tussenpunt op ${z1} cm botst de arm. Je zet het tussenpunt op <b>${z2} cm</b>.`, groot: 'Wat gebeurt er?',
      params: {zmid: z1, xmid: 72, ymid: -3}, dek: [],
      na: {params: {zmid: z2, xmid: 72, ymid: -3}, tekst: `Getest met het model: ${b2 === 'Geen botsing' ? 'de route is nu vrij.' : 'nog steeds een blokkade: ' + b2.toLowerCase() + '.'}`, markeer: 'Eerste botsing'},
      stappen: [keuzeStap('Voorspel', 'Kies één antwoord.', goed, [[goed === 'De botsing verdwijnt' ? 'De arm botst nog steeds' : 'De botsing verdwijnt',
        goed === 'De botsing verdwijnt' ? 'Hoger boven de bak en de tafel heeft de arm genoeg ruimte.' : 'Ook op deze hoogte raakt een deel van de arm nog iets.'],
        ['De arm komt nu bij de verboden zone', 'Het tussenpunt gaat alleen omhoog, niet opzij naar de verboden zone.']],
      {hint: 'De opslagbak is 47 cm hoog. Geef de arm ruimte erboven, ook voor de elleboog.', goedTekst: 'Goed voorspeld.'})]
    };
  }
};
const bereikVerboden = {
  id: 'bereik-verboden', stap: 'kijk', niveau: 0, tag: 'veilig werken',
  maak: (rng, ctx) => {
    const [vraag, goed, fout] = kies(rng, [
      ['Een punt ligt binnen het werkbereik van de robot, maar in de verboden zone.', 'Nee, de verboden zone blijft verboden', [['Ja, want de robot kan er komen', 'Kunnen is niet hetzelfde als mogen. In de verboden zone kunnen mensen of machines staan.']]],
      ['De grijper blijft ruim boven de bak, maar de elleboog komt door de bak heen.', 'Ja, ook de armdelen mogen niets raken', [['Nee, alleen de grijper telt', 'De hele arm beweegt door de ruimte. Een botsing met de elleboog is ook een botsing.']]],
      ['De robot gaat langzamer over dezelfde baan.', 'Nee, het obstakel staat er nog steeds', [['Ja, langzaam botsen telt niet', 'Snelheid verandert de baan niet. Een obstakel op de baan blijft een botsing.']]]]);
    const groot = vraag.includes('verboden') ? 'Mag de robot daarheen?' : vraag.includes('elleboog') ? 'Is dit een botsing?' : 'Verdwijnt een botsing daardoor?';
    return {vraag, groot, params: {...ctx.standaard}, dek: [],
      stappen: [keuzeStap('Kies', 'Kies één antwoord.', goed, fout, {hint: 'Denk aan de hele robot en aan wie er in de buurt werkt.', goedTekst: 'Een veilige route houdt de hele arm vrij van obstakels en verboden zones.'})]};
  }
};
const celVraag = {
  id: 'kies-tussenpunt', stap: 'voorspel', niveau: 0, tag: 'plan een veilige route',
  maak: (rng) => {
    const hoogtes = schud(rng, [40, 50, 60, 70, 80, 90, 100, 110]);
    const uit = hoogtes.map(z => ({z, b: botsing(celModel({zmid: z, xmid: 72, seconds: 4}).r)}));
    const vrij = uit.filter(u => u.b === 'Geen botsing'), raak = uit.filter(u => u.b !== 'Geen botsing' && u.b !== 'Geen geldig traject');
    if (!vrij.length || raak.length < 2) return null;
    const goed = vrij[0];
    return {
      vraag: 'De robot moet van de linker naar de rechter plek. Onderweg staan de opslagbak en de werktafel.', groot: 'Op welke hoogte zet je het tussenpunt?',
      params: {zmid: raak[0].z, xmid: 72, seconds: 4}, dek: ['Eerste botsing'],
      na: {params: {zmid: goed.z, xmid: 72, seconds: 4}, tekst: `Getest met het model: met een tussenpunt op ${goed.z} cm komt de arm nergens tegenaan.`, markeer: 'Eerste botsing'},
      stappen: [keuzeStap('Kies de hoogte', 'Kies één hoogte voor het tussenpunt.', `${goed.z} cm`,
        raak.slice(0, 2).map(u => [`${u.z} cm`, `Op ${u.z} cm raakt de arm ${u.b === 'Vloer' ? 'de vloer' : 'de ' + u.b.toLowerCase()}. Kies een route die er ruim omheen gaat.`]),
        {hint: 'Een obstakel ontwijk je vaak door eerst omhoog te gaan. Denk ook aan de armdelen, niet alleen aan de grijper.', goedTekst: 'Die route is vrij van obstakels.'})]
    };
  }
};
const celVoorspel = {
  id: 'botst-het', stap: 'voorspel', niveau: 0, tag: 'voorspel en test',
  maak: (rng) => {
    const z = kies(rng, [40, 50, 60, 90, 100, 110]);
    const b = botsing(celModel({zmid: z, xmid: 72, seconds: 4}).r);
    if (b === 'Geen geldig traject') return null;
    const goed = b === 'Geen botsing' ? 'Nee, de route is vrij' : 'Ja, de arm raakt iets';
    return {
      vraag: `Het tussenpunt staat op <b>${z} cm</b> hoogte. De robot rijdt van links naar rechts.`, groot: 'Botst de robot ergens tegenaan?',
      params: {zmid: z, xmid: 72, seconds: 4}, dek: ['Eerste botsing'],
      na: {params: {zmid: z, xmid: 72, seconds: 4}, tekst: `Getest met het model: ${b === 'Geen botsing' ? 'geen botsing.' : 'eerste botsing met ' + (b === 'Vloer' ? 'de vloer' : 'de ' + b.toLowerCase()) + '.'}`, markeer: 'Eerste botsing'},
      stappen: [keuzeStap('Voorspel', 'Kijk naar de blauwe lijn en de obstakels.', goed,
        [[goed.startsWith('Ja') ? 'Nee, de route is vrij' : 'Ja, de arm raakt iets', goed.startsWith('Ja') ? 'Let op de hele arm, niet alleen op de grijper. Een laag tussenpunt leidt de arm door de bak of over de tafel.' : 'Hoog genoeg boven de bak en de tafel komt de arm nergens tegenaan.']],
        {hint: 'Hoe hoog is de opslagbak (47 cm)? Komt de arm daar ruim boven?', goedTekst: 'Goed voorspeld.'})]
    };
  }
};

// ---------- grijpers ----------
const TOOLS = ['parallel', 'triple', 'vacuum', 'magnet'].map(k => tools[k].name), PARTS = Object.values(objects).map(o => o.name);
const grijpInputs = [choice('tool', 'Gereedschap', TOOLS), choice('part', 'Werkstuk', PARTS), range('force', 'Beschikbare kracht', 'N', 50, 0, 200, 2),
  range('mass', 'Massa', 'kg', 1, .2, 6, .1), range('mu', 'Wrijvingscoëfficiënt', '', .35, .1, .8, .01), range('offset', 'Afstand zwaartepunt', 'cm', 1, 0, 10, .5)];
function grijpModel(p) {
  const tool = naamNaarId(tools, p.tool), part = objects[naamNaarId(objects, p.part)] ?? objects.box;
  const r = grip(tool, {...part, mass: p.mass}, p.force, p.mu, p.offset / 100);
  const past = tool === 'vacuum' ? part.sealed && part.shape === 'vlak' : tool === 'magnet' ? part.steel : true;
  const oordeel = !past ? 'Past niet bij dit werkstuk' : p.offset > 4 ? 'Kantelt' : r.ok ? 'Houdt vast' : 'Glijdt weg';
  return {p, r, oordeel, fingers: tools[tool].fingers};
}
const grijpMeting = ({p, r, oordeel}) => [metric('Gewicht', p.mass * G, 'N', 1), metric('Benodigde kracht', r.required ?? NaN, 'N', 1), metric('Oordeel', oordeel)];
const rekenBek = {
  id: 'kracht-per-bek', niveau: 1, doel: 'Benodigde kracht', eenheid: 'N', digits: 1, gegeven: ['mass', 'mu'],
  kies: (rng, p) => ({...p, tool: 'Parallelgrijper', part: 'Kunststof doos'}),
  vraag: () => 'Een parallelgrijper heeft 2 bekken. Je rekent met veiligheidsfactor 2 en g = 9,81 N/kg. Hoeveel klemkracht per bek is minstens nodig?',
  formule: {juist: 'F = 2 · m · g : (n · μ)', fout: [['F = 2 · m · g · n · μ', 'Denkfout: meer bekken en meer wrijving maken het juist makkelijker. Deel erdoor.'], ['F = m · g : (n · μ)', 'Denkfout: je vergeet de veiligheidsfactor 2.']]},
  bereken: g => 2 * g.mass * G / (2 * g.mu), invullen: g => `F = 2 × ${f(g.mass, 1)} × 9,81 : (2 × ${f(g.mu, 2)})`,
  fouten: [[g => g.mass * G / (2 * g.mu), 'Je vergeet de veiligheidsfactor 2.'], [g => 2 * g.mass * G / g.mu, 'Je vergeet dat er twee bekken zijn. Deel ook door n = 2.']],
  tol: .02, absTol: .2
};
const rekenGewicht = {
  id: 'gewicht', niveau: 0, doel: 'Gewicht', eenheid: 'N', digits: 1, gegeven: ['mass'],
  vraag: () => 'Hoe groot is de zwaartekracht op het werkstuk? Gebruik g = 9,81 N/kg.',
  formule: {juist: 'F = m × g', fout: [['F = m : g', 'Denkfout: een zwaarder werkstuk heeft meer zwaartekracht. Vermenigvuldig.'], ['F = m + g', 'Denkfout: zwaartekracht is massa keer g.']]},
  bereken: g => g.mass * G, invullen: g => `F = ${f(g.mass, 1)} × 9,81`,
  fouten: [[g => g.mass / G, 'Je deelt door g. Vermenigvuldig de massa met 9,81.']], tol: .01, absTol: .05
};
const welkGereedschap = {
  id: 'welk-gereedschap', stap: 'kijk', niveau: 0, tag: 'kies het gereedschap',
  maak: (rng) => {
    const [part, goed, uitleg] = kies(rng, [['Glasplaat', 'Vacuümgrijper', 'Een vlak, glad en luchtdicht oppervlak houdt onderdruk goed vast.'],
      ['Stalen bus', 'Magneetgrijper', 'Staal is ferromagnetisch. Een magneet trekt het aan.'],
      ['Poreuze kartonnen koker', 'Parallelgrijper', 'Karton laat lucht door en is niet magnetisch. Bekken met wrijving werken wel.']]);
    const fout = {'Vacuümgrijper': 'Vacuüm werkt alleen op een vlak, luchtdicht oppervlak.', 'Magneetgrijper': 'Een magneet werkt alleen op ijzerhoudend metaal, zoals staal.',
      'Parallelgrijper': 'Bekken kunnen dit wel vasthouden, maar er is een gereedschap dat beter past bij dit oppervlak.', 'Lasgereedschap': 'Een laskop bewerkt en kan niets oppakken.'};
    return {
      vraag: `De robot moet een <b>${part.toLowerCase()}</b> oppakken.`, groot: 'Welk gereedschap past het best?',
      params: {tool: goed, part, force: 120, mass: objects[naamNaarId(objects, part)].mass, mu: objects[naamNaarId(objects, part)].mu, offset: 1}, dek: ['Oordeel'],
      stappen: [keuzeStap('Kies het gereedschap', 'Kies één antwoord.', goed, Object.keys(fout).filter(k => k !== goed).slice(0, 3).map(k => [k, fout[k]]),
        {hint: 'Is het oppervlak vlak en luchtdicht? Is het materiaal magnetisch?', goedTekst: uitleg})]
    };
  }
};

// ---------- robottypen ----------
const TYPEN = Object.values(types).map(t => t.name);
const typeModel = p => ({t: types[naamNaarId(types, p.type)] ?? types.six});
const typeMeting = ({t}) => [metric('Robottype', t.name), metric('Vrijheidsgraden', t.axes.length, '', 0), metric('Werkbereik', t.range), metric('Aandrijving', t.drive)];
const herkenType = id => ({
  id: 'herken-' + id, stap: 'kijk', niveau: ['cart', 'six', 'scara'].includes(id) ? 0 : 1, tag: 'herken de robot',
  maak: (rng) => {
    const t = types[id];
    const anderen = schud(rng, Object.values(types).filter(x => x !== t)).slice(0, 2);
    return {
      vraag: `Kijk naar de robot in de tekening. Aandrijving: <i>${esc(t.drive)}</i>.`, groot: 'Welk robottype is dit?',
      params: {type: t.name}, dek: ['Robottype'],
      na: {params: {type: t.name}, tekst: `Dit is een ${t.name.toLowerCase()}e robot: ${t.axes.join(', ').toLowerCase()}.`, markeer: 'Robottype'},
      stappen: [keuzeStap('Kies het type', 'Kies één antwoord.', t.name, anderen.map(a => [a.name, `Een ${a.name.toLowerCase()}e robot heeft ${a.drive.toLowerCase()}. Kijk welke delen schuiven en welke draaien.`]),
        {hint: 'Tel de assen. Schuiven ze in een rechte lijn of draaien ze?', goedTekst: `Werkbereik: ${t.range.toLowerCase()}.`})]
    };
  }
});
const telAssen = id => ({
  id: 'assen-' + id, stap: 'voorspel', niveau: 0, tag: 'tel de assen',
  maak: () => {
    const t = types[id], n = t.axes.length;
    const fout = [...new Set([n - 1, n + 1, n === 6 ? 3 : 6])].filter(x => x !== n && x > 0).slice(0, 2);
    return {
      vraag: `Kijk naar de ${t.name.toLowerCase()}e robot. Elke as die los kan bewegen, is een vrijheidsgraad.`, groot: 'Hoeveel vrijheidsgraden heeft hij?',
      params: {type: t.name}, dek: ['Vrijheidsgraden'], na: {params: {type: t.name}, tekst: `De assen: ${t.axes.join(', ').toLowerCase()}.`, markeer: 'Vrijheidsgraden'},
      stappen: [keuzeStap('Tel', 'Kies het aantal.', String(n), fout.map(x => [String(x), x < n ? 'Je mist een as. Tel ook de draaiing van het gereedschap of de hoogteslag.' : 'Je telt een as te veel. Tel alleen delen die los van elkaar bewegen.']),
        {hint: 'Noem de assen één voor één, vanaf de voet tot het gereedschap.', goedTekst: `${n} vrijheidsgraden.`})]
    };
  }
});

// ---------- programmeren ----------
const pre = code => `<pre class="oef-code">${esc(code)}</pre>`;
const doe = code => execute(parse(code));
const PLEK = {PAK: 'Bij PAK', LEG: 'Bij LEG', HOOG: 'Bij HOOG', THUIS: 'Bij THUIS', gedragen: 'In de grijper'};
const prog = (id, stap, niveau, maak) => ({id, stap, niveau, tag: 'programma', maak});
const programmaVragen = [
  prog('herhaal-aantal', 'kijk', 0, rng => {
    const n = kies(rng, [2, 3, 4, 5]);
    const code = `HERHAAL ${n}\n  GA HOOG\n  GA PAK\nEINDE`;
    const keer = doe(code).trace.filter(s => s.arg === 'HOOG').length;
    return {vraag: 'Lees het programma.' + pre(code), groot: 'Hoe vaak komt de arm bij HOOG?', params: {station: 'PAK'},
      stappen: [getalStap('Tel', 'Geef het aantal keer.', keer, 'keer', {tol: 0, digits: 0, hint: 'Alles tussen HERHAAL en EINDE wordt een aantal keer uitgevoerd.',
        fouten: [{waarde: 1, tekst: 'De regel staat er één keer, maar HERHAAL voert hem vaker uit.'}, {waarde: 2 * n, tekst: 'Je telt ook GA PAK mee. Tel alleen de bezoeken aan HOOG.'}], goedTekst: `HERHAAL ${n} voert GA HOOG ${n} keer uit.`})]};
  }),
  prog('looptijd', 'reken', 0, rng => {
    const w = kies(rng, [1, 2, 3]);
    const code = `GA PAK\nGRIJP DICHT\nGA HOOG\nWACHT ${w}\nGA LEG\nGRIJP OPEN`;
    const t = doe(code).state.seconds;
    return {vraag: 'Een GA-regel duurt 1 s, een GRIJP-regel 0,2 s en WACHT duurt het opgegeven aantal seconden.' + pre(code), groot: 'Hoe lang duurt het programma?', params: {station: 'LEG'},
      stappen: [getalStap('Reken uit', 'Geef je antwoord in seconden.', t, 's', {tol: .01, hint: 'Tel per regel de tijd op: drie GA-regels, twee GRIJP-regels en één WACHT.',
        fouten: [{waarde: 3 + w, tekst: 'Je vergeet de GRIJP-regels. Elke GRIJP duurt 0,2 s.'}, {waarde: 3.4, tekst: 'Je vergeet de WACHT-regel.'}], goedTekst: `3 × 1 + 2 × 0,2 + ${w} = ${f(t, 1)} s.`})]};
  }),
  prog('teller-eind', 'reken', 0, rng => {
    const a = kies(rng, [0, 1, 2]), n = kies(rng, [2, 3, 4]), b = kies(rng, [1, 2, 3]);
    const code = `ZET TELLER ${a}\nHERHAAL ${n}\n  TEL TELLER ${b}\nEINDE`;
    const v = doe(code).state.teller;
    return {vraag: 'Lees het programma.' + pre(code), groot: 'Wat is TELLER aan het eind?', params: {station: 'THUIS'},
      stappen: [getalStap('Reken uit', 'Geef de waarde van TELLER.', v, '', {tol: 0, digits: 0, hint: 'Begin bij de startwaarde. Tel er elke herhaling hetzelfde bij op.',
        fouten: [{waarde: n * b, tekst: `Je vergeet de startwaarde ${a}.`}, {waarde: a + b, tekst: 'TEL staat binnen HERHAAL. Hij wordt dus vaker uitgevoerd.'}], goedTekst: `${a} + ${n} × ${b} = ${v}.`})]};
  }),
  prog('werkstuk-waar', 'kijk', 0, rng => {
    const code = kies(rng, ['GA PAK\nGRIJP DICHT\nGA HOOG\nGA LEG\nGRIJP OPEN', 'GA PAK\nGRIJP DICHT\nGA HOOG', 'GA HOOG\nGRIJP DICHT\nGA LEG\nGRIJP OPEN', 'GA PAK\nGRIJP DICHT\nGA LEG\nGA HOOG']);
    const plek = PLEK[doe(code).state.part];
    const fout = {'Bij PAK': 'Het werkstuk ligt alleen nog bij PAK als de grijper daar niet dicht is gegaan.', 'Bij LEG': 'Het werkstuk ligt pas bij LEG als de grijper daar opengaat.',
      'In de grijper': 'Het werkstuk zit alleen in de grijper als die dicht is gegaan bij het werkstuk en daarna niet meer open.'};
    return {vraag: 'Het werkstuk ligt eerst bij PAK.' + pre(code), groot: 'Waar is het werkstuk aan het eind?', params: {station: doe(code).state.station},
      stappen: [keuzeStap('Kies', 'Volg het programma regel voor regel.', plek, Object.keys(fout).filter(k => k !== plek).map(k => [k, fout[k]]),
        {hint: 'Waar staat de arm op het moment dat de grijper dicht gaat? En waar gaat hij weer open?', goedTekst: `Het werkstuk is ${plek.toLowerCase()}.`})]};
  }),
  prog('als-sensor', 'voorspel', 1, rng => {
    const st = kies(rng, ['PAK', 'HOOG', 'LEG']);
    const code = `GA ${st}\nALS SENSOR\n  GRIJP DICHT\nEINDE`;
    const ja = doe(code).trace.some(s => s.op === 'GRIJP');
    return {vraag: 'De sensor is actief als de arm bij het werkstuk staat. Het werkstuk ligt bij PAK.' + pre(code), groot: 'Gaat de grijper dicht?', params: {station: st},
      stappen: [keuzeStap('Voorspel', 'Kies één antwoord.', ja ? 'Ja' : 'Nee', [[ja ? 'Nee' : 'Ja', ja ? 'De arm staat bij het werkstuk. Dan is de sensor actief en loopt het blok.' : 'De arm staat niet bij het werkstuk. De sensor is dan niet actief en het blok wordt overgeslagen.']],
        {hint: 'Staat de arm na GA bij het werkstuk?', goedTekst: ja ? 'De sensor ziet het werkstuk, dus het ALS-blok loopt.' : 'De sensor ziet niets, dus het ALS-blok wordt overgeslagen.'})]};
  }),
  prog('als-teller', 'voorspel', 1, rng => {
    const a = kies(rng, [0, 1, 2, 3]), k = kies(rng, [2, 3]);
    const code = `ZET TELLER ${a}\nALS TELLER >= ${k}\n  GA LEG\nEINDE`;
    const ja = doe(code).trace.some(s => s.arg === 'LEG');
    return {vraag: 'Lees het programma.' + pre(code), groot: 'Gaat de arm naar LEG?', params: {station: ja ? 'LEG' : 'THUIS'},
      stappen: [keuzeStap('Voorspel', 'Kies één antwoord.', ja ? 'Ja' : 'Nee', [[ja ? 'Nee' : 'Ja', `TELLER is ${a}. Is ${a} groter dan of gelijk aan ${k}?`]],
        {hint: '>= betekent: groter dan of gelijk aan.', goedTekst: `${a} ${a >= k ? '≥' : '<'} ${k}, dus het blok ${ja ? 'loopt' : 'loopt niet'}.`})]};
  }),
  prog('fout-einde', 'kijk', 1, () => {
    const code = 'HERHAAL 2\n  GA HOOG\n  GA PAK';
    let melding = '';
    try { parse(code); } catch (e) { melding = e.message; }
    return {vraag: 'Je start dit programma.' + pre(code), groot: 'Welke melding geeft de robot?', params: {station: 'THUIS'},
      stappen: [keuzeStap('Kies', 'Kies de melding.', melding, [['Regel 2: onbekende of onvolledige opdracht.', 'GA HOOG is een geldige regel. Kijk naar het blok als geheel.'], ['Het programma loopt goed.', 'Een HERHAAL-blok moet worden afgesloten.']],
        {hint: 'Elk HERHAAL- of ALS-blok heeft een afsluitende regel nodig.', goedTekst: 'Na de herhaalde regels hoort EINDE.'})]};
  }),
  prog('fout-onbekend', 'kijk', 1, rng => {
    const fout = kies(rng, ['GA KEUKEN', 'GRIJP HALF', 'WACHT LANG']);
    const code = `GA PAK\n${fout}\nGA LEG`;
    let melding = '';
    try { parse(code); } catch (e) { melding = e.message; }
    return {vraag: 'Je start dit programma.' + pre(code), groot: 'Welke melding geeft de robot?', params: {station: 'THUIS'},
      stappen: [keuzeStap('Kies', 'Kies de melding.', melding, [['Sluit elk blok af met EINDE.', 'In dit programma staat geen blok. Kijk naar de woorden in elke regel.'], ['Regel 1: onbekende of onvolledige opdracht.', 'GA PAK is een geldige regel.']],
        {hint: 'Stations: THUIS, PAK, HOOG, LEG. Grijper: OPEN of DICHT. WACHT krijgt een getal.', goedTekst: 'Regel 2 kent de robot niet.'})]};
  }),
  prog('laatste-station', 'kijk', 0, rng => {
    const lijst = schud(rng, ['PAK', 'HOOG', 'LEG', 'THUIS']).slice(0, 3);
    const code = lijst.map(s => 'GA ' + s).join('\n') + '\nGRIJP OPEN';
    const st = doe(code).state.station;
    return {vraag: 'Lees het programma.' + pre(code), groot: 'Waar staat de arm aan het eind?', params: {station: 'THUIS'},
      stappen: [keuzeStap('Kies', 'Kies het station.', st, lijst.filter(s => s !== st).map(s => [s, `De arm komt wel langs ${s}, maar gaat daarna verder. Kijk naar de laatste GA-regel.`]),
        {hint: 'GRIJP verplaatst de arm niet.', goedTekst: `De laatste GA-regel is GA ${st}.`})]};
  }),
  prog('ontbrekende-regel', 'voorspel', 0, rng => {
    const goed = 'GRIJP DICHT', opties = ['GRIJP DICHT', 'GRIJP OPEN', 'WACHT 1'];
    const lukt = r => doe(`GA PAK\n${r}\nGA HOOG\nGA LEG\nGRIJP OPEN`).state.part === 'LEG';
    if (!lukt(goed) || opties.filter(lukt).length !== 1) return null;
    return {vraag: 'Het werkstuk moet van PAK naar LEG. Eén regel ontbreekt.' + pre('GA PAK\n???\nGA HOOG\nGA LEG\nGRIJP OPEN'), groot: 'Welke regel hoort op ???', params: {station: 'PAK'},
      stappen: [keuzeStap('Kies de regel', 'Kies één regel.', goed, [['GRIJP OPEN', 'De grijper is al open. Dan blijft het werkstuk bij PAK liggen.'], ['WACHT 1', 'Wachten pakt niets op. Het werkstuk blijft liggen.']],
        {hint: 'Wat moet de grijper doen als hij bij het werkstuk staat?', goedTekst: 'Eerst pakken, dan verplaatsen, dan loslaten.'})]};
  }),
  prog('regels-uitgevoerd', 'reken', 1, rng => {
    const n = kies(rng, [2, 3, 4]);
    const code = `GA PAK\nHERHAAL ${n}\n  GRIJP DICHT\n  GRIJP OPEN\nEINDE`;
    const aantal = doe(code).trace.length;
    return {vraag: 'Lees het programma. HERHAAL en EINDE tellen niet mee.' + pre(code), groot: 'Hoeveel regels voert de robot uit?', params: {station: 'PAK'},
      stappen: [getalStap('Tel', 'Geef het aantal uitgevoerde regels.', aantal, 'regels', {tol: 0, digits: 0, hint: 'Tel GA PAK één keer. Tel de regels in het blok net zo vaak als HERHAAL zegt.',
        fouten: [{waarde: 3, tekst: 'Je telt elke regel één keer. Het blok wordt herhaald.'}, {waarde: 2 * n, tekst: 'Je vergeet GA PAK vóór het blok.'}], goedTekst: `1 + ${n} × 2 = ${aantal}.`})]};
  }),
  prog('grijper-stand', 'kijk', 0, rng => {
    const code = kies(rng, ['GA PAK\nGRIJP DICHT\nGA HOOG', 'GA PAK\nGRIJP DICHT\nGA LEG\nGRIJP OPEN', 'GRIJP DICHT\nWACHT 1\nGRIJP OPEN\nGRIJP DICHT']);
    const dicht = doe(code).state.closed;
    return {vraag: 'Lees het programma.' + pre(code), groot: 'Is de grijper aan het eind open of dicht?', params: {station: doe(code).state.station},
      stappen: [keuzeStap('Kies', 'Kies één antwoord.', dicht ? 'Dicht' : 'Open', [[dicht ? 'Open' : 'Dicht', 'Kijk naar de laatste GRIJP-regel. Die bepaalt de stand.']],
        {hint: 'Alleen GRIJP verandert de grijper. GA en WACHT niet.', goedTekst: `De laatste GRIJP-regel zet de grijper ${dicht ? 'dicht' : 'open'}.`})]};
  })
];

// ---------- per onderdeel ----------
export const oefenvragen = {
  typen: {inputs: [choice('type', 'Robottype', TYPEN, types.six.name)], model: typeModel, metrics: typeMeting,
    cfg: {vragen: [...Object.keys(types).map(herkenType), ...Object.keys(types).map(telAssen)]}},
  bedienen: {inputs: gewrichten, model: armModel, metrics: armMeting, cfg: {uitsluiten: ['Hoek onderarm'], meetniveaus: {'X-positie': 1, 'Y-positie': 1}, reken: [rekenHoek], vragen: [welkGewricht, pakMissie, pakBotsing, pakVolgorde, draaiOpHoogte, handLos]}},
  direct: {inputs: gewrichten, model: armModel, metrics: armMeting, cfg: {reken: [rekenHoek, rekenReik, rekenHoogte]}},
  inverse: {inputs: doelpunt, model: inversModel, metrics: inversMeting, cfg: {reken: [{
    id: 'horizontaal', niveau: 1, doel: 'Horizontale afstand', eenheid: 'cm', digits: 0, gegeven: ['x', 'y'],
    vraag: () => 'Bereken hoe ver het doel horizontaal van de voet ligt.',
    formule: {juist: 'r = √(X² + Y²)', fout: [['r = X + Y', 'Denkfout: X en Y staan haaks op elkaar. Gebruik de stelling van Pythagoras.'], ['r = √(X² + Y² + Z²)', 'Denkfout: de hoogte Z hoort niet bij de horizontale afstand.']]},
    bereken: g => Math.hypot(g.x, g.y), invullen: g => `r = √(${f(g.x, 0)}² + ${f(g.y, 0)}²)`,
    fouten: [[g => g.x + g.y, 'Je telt X en Y op. Ze staan haaks op elkaar: gebruik Pythagoras.']], tol: .01, absTol: .6
  }, {
    id: 'basishoek', niveau: 2, doel: 'Basishoek', eenheid: '°', digits: 0, gegeven: ['x', 'y'],
    vraag: () => 'Bereken hoeveel graden de basis moet draaien om naar het doel te wijzen.',
    formule: {juist: 'θ = atan(Y : X)', fout: [['θ = atan(X : Y)', 'Denkfout: de hoek meet je vanaf de X-as. Y staat boven de deelstreep.'], ['θ = sin(Y : X)', 'Denkfout: uit een verhouding vind je de hoek met de inverse tangens.']]},
    bereken: g => Math.atan2(g.y, g.x) / rad, invullen: g => `θ = atan(${f(g.y, 0)} : ${f(g.x, 0)})`,
    fouten: [[g => Math.atan2(g.x, g.y) / rad, 'Je deelt X door Y. De hoek vanaf de X-as is atan(Y : X).']], geldig: g => Math.abs(g.y) > 4, tol: .02, absTol: 1
  }]}},
  traject: {inputs: trajectInputs, model: trajectModel, metrics: trajectMeting, cfg: {reken: [rekenGemiddeld]}},
  gereedschap: {inputs: grijpInputs, model: grijpModel, metrics: grijpMeting, cfg: {reken: [rekenGewicht, rekenBek], vragen: [welkGereedschap]}},
  programmeren: {inputs: [], cfg: {vragen: programmaVragen}},
  robotcel: {inputs: celInputs, model: celModel, metrics: celMeting, cfg: {vragen: [celVraag, celVoorspel, waarBotst, bereikVerboden, kortsteRoute, hogerHelpt]}}
};

// Wat het beeld moet tonen bij een oefenvraag.
export function stand(module, params) {
  const id = module.id;
  if (id === 'typen') { const t = naamNaarId(types, params.type); return {type: t, q: ['six', 'cobot'].includes(t) ? [...home] : [25, -24, 0, 20]}; }
  if (['bedienen', 'direct'].includes(id)) {
    if (!params.missie) return {q: q(params)};
    // Pak-en-plaatsmissie: werktafel, opslagbak en het blokje in beeld; in de grijper beweegt het blokje mee.
    const vast = params.missie === 'vast';
    return {q: q(params), cell: true, closed: vast, part: vast ? forward(q(params)).tcp : blok, target: stations.LEG};
  }
  if (id === 'inverse') {
    const target = [params.x / 100, params.y / 100, params.z / 100];
    const sol = inverse(target).solutions[0];
    return {target, q: sol ? sol.q : [...home]};
  }
  if (id === 'traject' || id === 'robotcel') {
    const {r, punten} = id === 'traject' ? trajectModel(params) : celModel(params);
    const i = r.collisionAt ? r.frames.indexOf(r.collisionAt) : r.frames.length;
    return {path: r.frames.slice(0, i + 1).map(x => x.tcp), blockedPath: r.collisionAt ? r.frames.slice(i).map(x => x.tcp) : null,
      q: r.frames[0]?.q ?? [...home], target: r.collisionAt?.tcp ?? punten.at(-1), hit: r.collisionAt?.hit, reach: id === 'robotcel'};
  }
  if (id === 'gereedschap') {
    const tool = naamNaarId(tools, params.tool);
    return {tool, closed: false, part: [.69, -.26, .075]};
  }
  if (id === 'programmeren') {
    const st = stations[params.station] ?? stations.THUIS;
    return {q: inverse(st).solutions[0]?.q ?? [...home], part: stations.PAK};
  }
  return {};
}

export function koppel(module) {
  const def = oefenvragen[module.id];
  if (!def) return module;
  const extra = {inputs: def.inputs, oefenen: {tijd: 0, ...def.cfg}};
  if (def.model) Object.assign(extra, {model: def.model, metrics: def.metrics});
  return Object.assign(module, extra);
}
