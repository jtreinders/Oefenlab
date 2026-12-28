// Koppeling tussen Auto: remmen, sturen en veren en de techniekmotor "Oefenen op het model"
// (../oefenen/LEESMIJ.md). De motor blijft ongewijzigd. Elke module krijgt:
// inputs (schuiven en keuzes), model(params, t), metrics() en draw() met labels voor Wijs aan.
import { range, choice, metric } from '../machines/gegevens.js';
import { keuzeStap, getalStap, kies, schud } from '../oefenen/motor.js';
import { lessons, settingsFor } from './lessen.js';
import { simulation, spatialContext, readings } from './meting.js';
import { draw } from './beeld.js';
import { sourceQuestions } from './vragen.js';

const getal = (x, d = 1) => Number(x).toLocaleString('nl-NL', { maximumFractionDigits: d, useGrouping: false });
// Aantal decimalen dat in beeld komt: geen schijnnauwkeurigheid (geen 18.095,57 N).
export const decimalen = (waarde, eenheid = '') => {
  const a = Math.abs(waarde);
  if (['N', 'N·m', 'bar', '%', 'mm', 'omw/min'].includes(eenheid)) return a < 10 ? 1 : 0;
  if (['m', '°', '°/s', 'km/h', 'm/s²'].includes(eenheid)) return 1;
  return a >= 100 ? 0 : a >= 10 ? 1 : 2;
};

// Moment in de proef waarop de vragen gaan. ABS: halverwege de noodstop; de remweg komt uit het laatste beeld.
const TIJD = { schijfrem: 1, trommelrem: 1, abs: 1, esp: 1.9, sturen: 1.25, vering: 0.66, ophanging: 0.72, gewicht: 2 };

function velden(les) {
  return les.controls.map(c => c.entries
    ? choice(c.key, c.label, c.entries.map(([, naam]) => naam), c.entries.find(([k]) => k === c.value)[1])
    : range(c.key, c.label, c.unit, c.value, c.min, c.max, c.step));
}
const naarOefenen = id => Object.fromEntries(velden(lessons[id]).map(v => [v.id, v.value]));
export function naarLab(id, params) {
  const les = lessons[id];
  const p = settingsFor(les);
  for (const c of les.controls) {
    if (!(c.key in params)) continue;
    p[c.key] = c.entries ? (c.entries.find(([, naam]) => naam === params[c.key]) ?? c.entries.find(([k]) => k === c.value))[0] : params[c.key];
  }
  return p;
}

// Een hele proef doorrekenen kost een paar milliseconden; onthoud de laatste uitkomsten.
const proeven = new Map();
export function proef(id, p) {
  const sleutel = id + JSON.stringify(p);
  if (!proeven.has(sleutel)) {
    if (proeven.size > 400) proeven.clear();
    const frames = simulation(id, p);
    proeven.set(sleutel, { frames, spatial: spatialContext(id, frames) });
  }
  return proeven.get(sleutel);
}
export function beeldOp(frames, t) {
  return frames.find(f => f.t >= t - 1e-9) ?? frames.at(-1);
}

function meetwaarden(id, r) {
  const { frame, frames } = r;
  const lijst = readings(id, frame).map(([naam, waarde, eenheid]) => [naam, waarde, eenheid]);
  if (id === 'abs') {
    const eind = frames.at(-1);
    const remweg = s => s.stopTime === null ? NaN : s.x;
    return [
      ['Remweg met ABS', remweg(eind.on), 'm'], ['Remweg zonder ABS', remweg(eind.off), 'm'],
      ['Slip met ABS', 100 * frame.on.slip, '%'], ['Slip zonder ABS', 100 * frame.off.slip, '%'],
      ['Remdruk met ABS', frame.on.bar, 'bar'],
    ];
  }
  if (id === 'sturen') return [...lijst, ['Benodigde kracht', frame.demand, 'N']];
  if (id === 'gewicht') {
    const remt = frame.manoeuvre === 'remmen', stop = waarde => remt ? waarde : NaN;
    return [['Last vooras', frame.front, 'N'], ['Last achteras', frame.rear, 'N'], ['Last linkerwielen', frame.left, 'N'], ['Last rechterwielen', frame.right, 'N'],
      ['Gebruikte grip', frame.used, '%'], ['Reactieafstand', stop(frame.reactionDistance), 'm'], ['Remweg', stop(frame.brakeDistance), 'm']];
  }
  if (id === 'vering') {
    const top = Math.max(...frames.map(s => s.body)) * 1000;
    return [['Geschatte eigenfrequentie', frame.naturalHz, 'Hz'], ['Hoogste stand carrosserie', top, 'mm'],
      ['Veerkracht', frame.springForce, 'N']];
  }
  return lijst;
}

function module(id, oefenen, extra = {}) {
  const les = lessons[id];
  const t = TIJD[id];
  return {
    id, title: les.title, inputs: velden(les), steps: [], ...extra,
    model: (params, tijd = t) => {
      const p = naarLab(id, params);
      const { frames, spatial } = proef(id, p);
      return { p, frames, spatial, frame: beeldOp(frames, tijd) };
    },
    metrics: r => meetwaarden(id, r).map(([naam, waarde, eenheid]) =>
      metric(naam, typeof waarde === 'number' ? waarde : String(waarde), eenheid, typeof waarde === 'number' ? decimalen(waarde, eenheid) : 0)),
    // Voor de motor: altijd met onzichtbare labels, zodat Wijs aan de onderdelen kent.
    draw: (params, r) => draw(id, r.frame, { ...r.spatial, index: r.frames.indexOf(r.frame), punten: true }),
    questions: sourceQuestions[id].map(q => ({ prompt: q.prompt, options: q.choices, correct: q.choices[0], feedback: q.feedback })),
    oefenen: { tijd: t, ...oefenen },
  };
}

// ---------- rekenvragen en eigen vragen ----------
const opp = d => Math.PI * (d / 2000) ** 2;           // zuigeroppervlak in m² uit diameter in mm
const kracht = (bar, d) => bar * 1e5 * opp(d);

const schijfremReken = [{
  id: 'zuigerkracht', niveau: 0, doel: 'Kracht per blok', eenheid: 'N', digits: 0,
  gegeven: ['Remdruk', 'diameter'],
  vraag: () => 'Bereken de kracht waarmee de zuiger het remblok aandrukt. 1 bar = 100.000 Pa. Het zuigeroppervlak is A = π × r².',
  formule: { juist: 'F = p × A', fout: [['F = p / A', 'Denkfout: een grotere zuiger geeft juist méér kracht. Vermenigvuldig druk en oppervlak.'], ['F = p × d', 'Denkfout: de kracht hangt af van het oppervlak van de zuiger, niet van de diameter zelf.']] },
  bereken: g => kracht(g.Remdruk, g.diameter),
  invullen: g => `F = ${getal(g.Remdruk * 1e5, 0)} Pa × π × ${getal(g.diameter / 2000, 3)}²`,
  fouten: [[g => g.Remdruk * 1e5 * Math.PI * (g.diameter / 1000) ** 2, 'Je gebruikt de diameter als straal. De straal is de helft van de diameter.'],
    [g => g.Remdruk * Math.PI * (g.diameter / 2000) ** 2, 'Je rekent met bar. Reken eerst om: 1 bar = 100.000 Pa.']],
  geldig: (g, p, a) => a > 500, tol: 0.03
}, {
  id: 'remkoppel', niveau: 1, doel: 'Remkoppel', eenheid: 'N·m', digits: 0,
  gegeven: ['Kracht per blok', 'friction'],
  vraag: () => 'Bereken het remkoppel. Er zijn twee blokken. De wrijvingskracht werkt op 0,12 m van de as.',
  formule: { juist: 'M = μ × 2F × 0,12 m', fout: [['M = μ × F × 0,12 m', 'Denkfout: de zwevende klauw drukt twee blokken aan. Beide leveren wrijving.'], ['M = 2F × 0,12 m', 'Denkfout: zonder wrijving geen remkoppel. Vermenigvuldig met μ.']] },
  bereken: g => g.friction * 2 * g['Kracht per blok'] * 0.12,
  invullen: g => `M = ${getal(g.friction, 2)} × 2 × ${getal(g['Kracht per blok'], 0)} × 0,12`,
  fouten: [[g => g.friction * g['Kracht per blok'] * 0.12, 'Je rekent met één blok. De klauw drukt twee blokken tegen de schijf.']],
  geldig: (g, p, a) => a > 30, tol: 0.03
}];

const trommelReken = [{
  id: 'oplopend', niveau: 2, doel: 'Oplopende schoen', eenheid: 'N', digits: 0,
  gegeven: ['Remdruk', 'diameter', 'friction'],
  vraag: () => 'Bereken de aandrukkracht op de oplopende schoen. De zuigerkracht is F = p × A (1 bar = 100.000 Pa). In dit model geldt N = F / (1 − 0,8μ).',
  formule: { juist: 'N = F / (1 − 0,8μ)', fout: [['N = F / (1 + 0,8μ)', 'Denkfout: dat is de aflopende schoen. Bij de oplopende schoen helpt de wrijving mee.'], ['N = F × 0,8μ', 'Denkfout: de zuigerkracht blijft de basis. De wrijving maakt hem alleen groter.']] },
  bereken: g => kracht(g.Remdruk, g.diameter) / (1 - 0.8 * g.friction),
  invullen: g => `N = ${getal(kracht(g.Remdruk, g.diameter), 0)} / (1 − 0,8 × ${getal(g.friction, 2)})`,
  fouten: [[g => kracht(g.Remdruk, g.diameter) / (1 + 0.8 * g.friction), 'Dat is de kracht op de aflopende schoen.']],
  geldig: (g, p, a) => a > 300, tol: 0.03
}, {
  id: 'zuiger-trommel', niveau: 1, doel: 'Zuigerkracht wielcilinder', eenheid: 'N', digits: 0,
  gegeven: ['Remdruk', 'diameter'],
  vraag: () => 'Bereken de kracht van één zuiger in de wielcilinder. 1 bar = 100.000 Pa.',
  formule: { juist: 'F = p × A', fout: [['F = p / A', 'Denkfout: meer oppervlak geeft meer kracht. Vermenigvuldig.'], ['F = 2 × p × A', 'Denkfout: elke zuiger levert zijn eigen kracht p × A.']] },
  bereken: g => kracht(g.Remdruk, g.diameter),
  invullen: g => `F = ${getal(g.Remdruk * 1e5, 0)} × π × ${getal(g.diameter / 2000, 3)}²`,
  fouten: [[g => g.Remdruk * 1e5 * Math.PI * (g.diameter / 1000) ** 2, 'Je gebruikt de diameter als straal.']],
  geldig: (g, p, a) => a > 300, tol: 0.03
}];

const absReken = [{
  id: 'remwegverschil', niveau: 0, doel: 'Verschil in remweg', eenheid: 'm', digits: 1,
  gegeven: ['Remweg met ABS', 'Remweg zonder ABS'],
  vraag: () => 'Hoeveel meter verschillen de twee remwegen?',
  formule: { juist: 'verschil = grootste − kleinste remweg', fout: [['verschil = remweg met ABS + remweg zonder ABS', 'Denkfout: een verschil vind je door af te trekken.'], ['verschil = remweg met ABS / remweg zonder ABS', 'Denkfout: delen geeft een verhouding, geen afstand in meter.']] },
  bereken: g => Math.abs(g['Remweg zonder ABS'] - g['Remweg met ABS']),
  invullen: g => `verschil = ${getal(Math.max(g['Remweg met ABS'], g['Remweg zonder ABS']))} − ${getal(Math.min(g['Remweg met ABS'], g['Remweg zonder ABS']))}`,
  fouten: [[g => g['Remweg zonder ABS'] + g['Remweg met ABS'], 'Je telt op. Trek de kleinste remweg af van de grootste.']],
  dek: [],
  geldig: (g, p, a) => a > 1, tol: 0.02, absTol: 0.15
}];

const sturenReken = [{
  id: 'bestuurder', niveau: 0, doel: 'Kracht bestuurder', eenheid: 'N', digits: 0,
  gegeven: ['Benodigde kracht', 'Hulpkracht'],
  kies: (rng, p) => ({ ...p, type: kies(rng, ['Hydraulisch', 'Elektrisch']) }),
  vraag: () => 'De tandheugel heeft een kracht nodig. De stuurhulp levert een deel. Hoeveel kracht levert de bestuurder?',
  formule: { juist: 'F bestuurder = F nodig − F hulp', fout: [['F bestuurder = F nodig + F hulp', 'Denkfout: de hulp neemt werk over. De bestuurder levert minder, niet meer.'], ['F bestuurder = F hulp', 'Denkfout: samen leveren ze de benodigde kracht. Trek de hulp af van wat nodig is.']] },
  bereken: g => g['Benodigde kracht'] - g.Hulpkracht,
  invullen: g => `F = ${getal(g['Benodigde kracht'], 0)} − ${getal(g.Hulpkracht, 0)}`,
  fouten: [[g => g['Benodigde kracht'] + g.Hulpkracht, 'Je telt op. De hulp gaat eraf.']],
  geldig: (g, p, a) => a > 20 && g.Hulpkracht > 50, tol: 0.02, absTol: 3
}, {
  id: 'drukverschil', niveau: 2, doel: 'Drukverschil', eenheid: 'bar', digits: 1,
  gegeven: ['Hulpkracht'],
  kies: (rng, p) => ({ ...p, type: 'Hydraulisch' }),
  vraag: () => 'Bereken het drukverschil over de zuiger van de hydraulische stuurhulp. A = 5,5 cm² = 0,00055 m². 1 bar = 100.000 Pa.',
  formule: { juist: 'p = F / A', fout: [['p = F × A', 'Denkfout: hoe groter de zuiger, hoe kleiner de druk die nodig is. Deel door A.'], ['p = A / F', 'Denkfout: meer kracht vraagt meer druk. De kracht staat boven de deelstreep.']] },
  bereken: g => g.Hulpkracht / 0.00055 / 1e5,
  invullen: g => `p = ${getal(g.Hulpkracht, 0)} / 0,00055 = … Pa`,
  fouten: [[g => g.Hulpkracht / 5.5, 'Reken het oppervlak eerst om naar m².']],
  geldig: (g, p, a) => a > 1, tol: 0.03
}];

const veringReken = [{
  id: 'veerkracht', niveau: 0, doel: 'Veerkracht statisch', eenheid: 'N', digits: 0,
  gegeven: ['spring'],
  kies: (rng, p) => ({ ...p, indruk: kies(rng, [10, 15, 20, 25, 30, 40]) }),
  vraag: (g, p) => `De veer wordt ${p.indruk} mm ingedrukt. Hoe groot is de veerkracht? Reken kN/m eerst om naar N/m en mm naar m.`,
  formule: { juist: 'F = k × u', fout: [['F = k / u', 'Denkfout: hoe verder je indrukt, hoe groter de kracht. Vermenigvuldig.'], ['F = m × g', 'Denkfout: dat is het gewicht. De veer geeft een kracht die van de indrukking afhangt.']] },
  bereken: (g, p) => g.spring * 1000 * p.indruk / 1000,
  invullen: g => `F = ${getal(g.spring * 1000, 0)} N/m × … m`,
  fouten: [[(g) => g.spring * 1000, 'Je vergeet de indrukking in meter.']],
  dek: [], tol: 0.02
}, {
  id: 'eigenfrequentie', niveau: 2, doel: 'Geschatte eigenfrequentie', eenheid: 'Hz', digits: 2,
  gegeven: ['spring', 'mass'],
  vraag: () => 'Schat de eigenfrequentie van de carrosserie. Reken kN/m om naar N/m.',
  formule: { juist: 'f = √(k / m) / (2π)', fout: [['f = √(m / k) / (2π)', 'Denkfout: een stijvere veer laat sneller trillen. k staat boven de deelstreep.'], ['f = k / m', 'Denkfout: de wortel en de 2π horen erbij.']] },
  bereken: g => Math.sqrt(g.spring * 1000 / g.mass) / (2 * Math.PI),
  invullen: g => `f = √(${getal(g.spring * 1000, 0)} / ${getal(g.mass, 0)}) / (2π)`,
  fouten: [[g => Math.sqrt(g.spring / g.mass) / (2 * Math.PI), 'Je rekent met kN/m. Reken eerst om naar N/m.'], [g => Math.sqrt(g.spring * 1000 / g.mass), 'Je vergeet te delen door 2π.']],
  tol: 0.03
}];

// ABS: welk wiel blokkeert? (eigen modelvraag met het beeld van de noodstop)
const absVragen = [{
  id: 'blokkeert', stap: 'voorspel', niveau: 0,
  maak: rng => {
    const speed = kies(rng, [50, 60, 70, 80, 90]);
    const surface = kies(rng, ['Nat asfalt', 'Droog asfalt', 'Los grind', 'Sneeuw', 'IJs'].filter(n => lessons.abs.controls[1].entries.some(([, x]) => x === n)));
    const params = { speed, surface, pedal: 100 };
    return {
      tag: 'voorspel en test', vraag: `Noodstop met ${speed} km/h op ${surface.toLowerCase()}. Beide auto's remmen vol.`, groot: 'Welk wiel blokkeert: het staat stil terwijl de auto nog rijdt?',
      params, t: 1, dek: ['Slip met ABS', 'Slip zonder ABS'],
      stappen: [keuzeStap('Voorspel', 'Kies het wiel dat blokkeert.', 'Het wiel zonder ABS', [
        ['Het wiel met ABS', 'Het wiel met ABS draait nog. De regelaar laat de druk zakken zodra het wiel bijna blokkeert.'],
        ['Allebei', 'ABS voorkomt juist dat het wiel blijft stilstaan. Kijk naar de linkerkant van de tekening.']
      ], { hint: 'Een geblokkeerd wiel heeft 100% slip. Welk systeem houdt de slip laag?', goedTekst: 'Goed. Zonder ABS blokkeert het wiel: 100% slip. Met ABS blijft het wiel draaien, zodat je kunt blijven sturen.' })],
      na: { params, t: 1, tekst: 'Getest met het model: zonder ABS is de slip 100% (wiel geblokkeerd), met ABS blijft hij laag.', markeer: 'Slip zonder ABS' }
    };
  }
}, {
  id: 'sturen-blijven', stap: 'voorspel', niveau: 0,
  maak: rng => {
    const surface = kies(rng, ['Nat asfalt', 'Droog asfalt', 'Sneeuw'].filter(n => lessons.abs.controls[1].entries.some(([, x]) => x === n)));
    const params = { speed: kies(rng, [60, 80, 100]), surface, pedal: 100 };
    return {
      tag: 'voorspel', vraag: `Je remt vol op ${surface.toLowerCase()} en moet tegelijk een obstakel ontwijken.`, groot: 'Met welke auto kun je nog sturen?',
      params, t: 1, dek: [],
      stappen: [keuzeStap('Voorspel', 'Kies één antwoord.', 'Met ABS', [
        ['Zonder ABS', 'Zonder ABS blokkeren de wielen. Een band die schuift, geeft bijna geen zijwaartse kracht. Dan stuur je niet.'],
        ['Met allebei even goed', 'Een geblokkeerd wiel schuift. Alleen een draaiend wiel kan zijwaarts grip geven.']
      ], { hint: 'Kan een wiel dat stilstaat zijwaarts duwen tegen de weg?', goedTekst: 'Klopt. Met ABS blijven de wielen draaien. Een draaiend wiel houdt zijwaartse grip, dus je kunt sturen.' })]
    };
  }
}];

const espVragen = [{
  id: 'welk-wiel', stap: 'voorspel', niveau: 1,
  maak: rng => {
    const situatie = kies(rng, ['onderstuur', 'overstuur']);
    const links = rng() < 0.5;
    const params = { balance: situatie === 'onderstuur' ? 'Vooras verliest eerder grip' : 'Achteras verliest eerder grip', speed: 48, grip: 0.72, steer: links ? 6 : -6 };
    const goed = situatie === 'onderstuur' ? (links ? 'linksachter' : 'rechtsachter') : (links ? 'rechtsvoor' : 'linksvoor');
    const alle = ['linksvoor', 'rechtsvoor', 'linksachter', 'rechtsachter'];
    const fout = schud(rng, alle.filter(w => w !== goed)).slice(0, 2);
    return {
      tag: 'voorspel en test', vraag: `Bocht naar ${links ? 'links' : 'rechts'} met ${situatie}. ${situatie === 'onderstuur' ? 'De auto draait te weinig de bocht in.' : 'De achterkant glijdt naar buiten.'}`,
      groot: 'Welk wiel remt ESP?', params, t: 1.9, dek: ['Remwiel'],
      stappen: [keuzeStap('Voorspel', 'Kies het wiel.', goed, fout.map(w => [w,
        situatie === 'onderstuur' ? `Bij onderstuur moet de auto verder de bocht in draaien. Dat doet een rem op het binnenste achterwiel, niet ${w}.`
          : `Bij overstuur moet ESP de draaiing afremmen. Dat doet een rem op het buitenste voorwiel, niet ${w}.`]),
      { hint: situatie === 'onderstuur' ? 'De auto moet méér draaien. Een rem aan de binnenkant van de bocht trekt de auto naar binnen.' : 'De auto draait te veel. Een rem aan de buitenkant voorin werkt de draaiing tegen.' })],
      na: { params, t: 1.9, tekst: `Getest met het model: ESP remt ${goed}. Het rode wiel in de tekening.`, markeer: 'Remwiel' }
    };
  }
}];

const ophangingVragen = [{
  id: 'rol', stap: 'voorspel', niveau: 0,
  maak: rng => {
    const kant = kies(rng, ['Linkerwiel', 'Rechterwiel', 'Beide wielen']);
    const params = { geometry: 'Korte bovenarm', side: kant, height: kies(rng, [60, 80, 100]), coupling: 35 };
    const goed = kant === 'Beide wielen' ? 'De carrosserie gaat recht omhoog' : kant === 'Linkerwiel' ? 'De carrosserie helt naar rechts' : 'De carrosserie helt naar links';
    const opties = ['De carrosserie gaat recht omhoog', 'De carrosserie helt naar rechts', 'De carrosserie helt naar links'];
    return {
      tag: 'voorspel en test', vraag: `${kant === 'Beide wielen' ? 'Beide wielen rijden' : `Alleen het ${kant.toLowerCase()} rijdt`} over een drempel.`, groot: 'Wat doet de carrosserie?',
      params, t: 0.72, dek: ['Rolhoek'],
      stappen: [keuzeStap('Voorspel', 'Kies één antwoord.', goed, opties.filter(o => o !== goed).map(o => [o,
        kant === 'Beide wielen' ? 'Beide kanten gaan even hoog. Dan is er geen hoogteverschil en dus geen rol.' : `De kant met de drempel gaat omhoog. Dan helt de carrosserie naar de andere kant.`]),
      { hint: 'Welke kant van de auto gaat omhoog? Gaat de andere kant even ver mee?' })],
      na: { params, t: 0.72, tekst: 'Getest met het model: kijk naar de stand van de carrosserie en de rolhoek.', markeer: 'Rolhoek' }
    };
  }
}];

const veringVragen = [{
  id: 'demper', stap: 'voorspel', niveau: 0,
  maak: rng => {
    const laag = kies(rng, [200, 300, 400]), hoog = kies(rng, [1600, 2000, 2400]);
    const omhoog = rng() < 0.5;
    const van = omhoog ? laag : hoog, naar = omhoog ? hoog : laag;
    const params = { profile: 'Drempel', height: 55, mass: 300, spring: 24, damping: van, frequency: 1.3 };
    return {
      tag: 'voorspel en test', vraag: `De auto rijdt over een drempel. Je zet de demping van <b>${van}</b> naar <b>${naar} N·s/m</b>.`,
      groot: 'Hoe lang trilt de carrosserie na?',
      params, t: 1.34, dek: [],
      stappen: [keuzeStap('Voorspel', 'Kies één antwoord.', omhoog ? 'Korter' : 'Langer', [
        [omhoog ? 'Langer' : 'Korter', omhoog ? 'Een sterkere demper zet meer bewegingsenergie om in warmte. De trilling sterft dus sneller uit.' : 'Met minder demping blijft er meer bewegingsenergie over. De auto deint langer na.'],
        ['Even lang', 'De demper bepaalt hoe snel de trilling uitsterft. Meer of minder demping maakt dus wel verschil.']
      ], { hint: 'Een schokdemper zet beweging om in warmte. Wat gebeurt er als hij dat sterker doet?' })],
      na: { params: { ...params, damping: naar }, t: 2.4, tekst: 'Getest met het model: vergelijk de stand van de carrosserie na de drempel.' }
    };
  }
}];

const gewichtReken = [{
  id: 'reactieafstand', niveau: 0, doel: 'Reactieafstand', eenheid: 'm', digits: 1,
  gegeven: ['speed', 'reaction'],
  vraag: () => 'Bereken de reactieafstand. Reken de snelheid eerst om: deel km/h door 3,6.',
  formule: { juist: 's = v × t', fout: [['s = v / t', 'Denkfout: wie langer wacht met remmen, rijdt juist verder door. Vermenigvuldig.'], ['s = v² × t', 'Denkfout: het kwadraat hoort bij de remweg. Tijdens je reactie is de snelheid constant.']] },
  bereken: g => g.speed / 3.6 * g.reaction,
  invullen: g => `s = ${getal(g.speed)} / 3,6 × ${getal(g.reaction)}`,
  fouten: [[g => g.speed * g.reaction, 'Je rekent met km/h. Deel eerst door 3,6 om m/s te krijgen.']],
  geldig: (g, p, a) => a > 3 && p.manoeuvre === 'Remmen', tol: 0.03
}, {
  id: 'remweg', niveau: 1, doel: 'Remweg', eenheid: 'm', digits: 1,
  gegeven: ['speed', 'demand'],
  vraag: () => 'Bereken de remweg. De banden houden grip, dus de auto haalt de gevraagde vertraging. Deel km/h eerst door 3,6.',
  formule: { juist: 's = v² / (2 × a)', fout: [['s = v / (2 × a)', 'Denkfout: de snelheid telt in het kwadraat mee.'], ['s = v² × 2 × a', 'Denkfout: harder remmen geeft een kortere remweg. Deel door de vertraging.']] },
  bereken: g => (g.speed / 3.6) ** 2 / (2 * g.demand),
  invullen: g => `s = (${getal(g.speed)} / 3,6)² / (2 × ${getal(g.demand)})`,
  fouten: [[g => g.speed ** 2 / (2 * g.demand), 'Je rekent met km/h. Deel eerst door 3,6.'], [g => (g.speed / 3.6) ** 2 / g.demand, 'Je vergeet de 2 onder de streep.']],
  geldig: (g, p, a) => a > 2 && p.manoeuvre === 'Remmen' && p.surface === 'Droog asfalt' && p.demand <= 9, tol: 0.03
}, {
  id: 'verplaatsing', niveau: 2, doel: 'Extra last op de vooras', eenheid: 'N', digits: 0,
  gegeven: ['mass', 'demand', 'height'],
  vraag: () => 'Bereken hoeveel last er bij het remmen van de achteras naar de vooras gaat. De wielbasis is 2,60 m. De auto haalt de gevraagde vertraging.',
  formule: { juist: 'ΔF = m × a × h / L', fout: [['ΔF = m × g × h / L', 'Denkfout: zonder remmen verschuift er niets. Gebruik de vertraging.'], ['ΔF = m × a × L / h', 'Denkfout: een hoger zwaartepunt geeft meer verplaatsing. De hoogte staat boven de streep.']] },
  bereken: g => g.mass * g.demand * g.height / 100 / 2.6,
  invullen: g => `ΔF = ${getal(g.mass, 0)} × ${getal(g.demand)} × ${getal(g.height / 100, 2)} / 2,60`,
  fouten: [[g => g.mass * g.demand * g.height / 2.6, 'Je rekent met centimeter. Gebruik de hoogte in meter.']],
  geldig: (g, p, a) => a > 100 && p.manoeuvre === 'Remmen' && p.surface === 'Droog asfalt' && p.demand <= 9, tol: 0.03
}];

const gewichtVragen = [{
  id: 'ruilen', stap: 'voorspel', niveau: 0,
  maak: rng => {
    const [wat, last, meer, waarom] = kies(rng, [
      ['Remmen', 'Last achteras', false, 'Bij remmen duikt de neus. De vooras draagt meer, dus de achteras minder.'],
      ['Optrekken', 'Last achteras', true, 'Bij optrekken komt de neus omhoog. De achteras draagt dan meer.'],
      ['Bocht naar links', 'Last rechterwielen', true, 'In een bocht naar links helt de auto naar rechts. De rechterwielen dragen dan meer.'],
      ['Bocht naar links', 'Last linkerwielen', false, 'In een bocht naar links helt de auto naar rechts. De linkerwielen dragen dan minder.']]);
    const params = { ...naarOefenen('gewicht'), manoeuvre: wat, demand: 3, speed: 80 };
    return {
      tag: 'voorspel en test', vraag: `De auto rijdt eerst rustig rechtuit. Daarna: <b>${wat.toLowerCase()}</b>.`, groot: `Wat gebeurt er met: ${last.toLowerCase()}?`,
      params, t: 0, dek: [last],
      stappen: [keuzeStap('Voorspel', 'Kies één antwoord.', meer ? 'Wordt groter' : 'Wordt kleiner', [
        [meer ? 'Wordt kleiner' : 'Wordt groter', waarom], ['Blijft gelijk', 'Het totale gewicht blijft gelijk, maar de verdeling over de wielen verandert.']],
      { hint: 'Hoe beweegt jouw lichaam in de auto? De last gaat dezelfde kant op.' })],
      na: { params, t: 2, tekst: 'Getest met het model: vergelijk de pijlen naast de wielen.', markeer: last }
    };
  }
}];

const voorbeelden = {
  schijfrem: { kijk: 'Waar zit de zuiger van de remklauw?', voorspel: 'Je verhoogt de remdruk. Wat doet de kracht per blok?', stel: 'Zet de remdruk zo dat het remkoppel op het doel komt.', reken: 'Bereken de kracht per blok met F = p × A.' },
  trommelrem: { kijk: 'Waar zit de wielcilinder?', reken: 'Bereken de kracht van de zuiger in de wielcilinder.' },
  abs: { kijk: 'Welk wiel staat stil terwijl de auto nog rijdt?', reken: 'Hoeveel meter scheelt de remweg met en zonder ABS?' },
  esp: { kijk: 'Lees de stuurwens en de draaiing van de auto af.', voorspel: 'Welk wiel remt ESP bij onderstuur?' },
  sturen: { kijk: 'Waar zit het rondsel?', reken: 'Hoeveel kracht levert de bestuurder nog?' },
  vering: { kijk: 'Waar zit de schokdemper?', voorspel: 'Je zet de demping hoger. Trilt de auto korter of langer na?', reken: 'Bereken de veerkracht met F = k × u.' },
  ophanging: { kijk: 'Waar zit de fusee?', voorspel: 'Eén wiel rijdt over een drempel. Wat doet de carrosserie?' },
  gewicht: { kijk: 'Lees af hoeveel de vooras draagt.', voorspel: 'Je remt. Draagt de achteras meer of minder?', stel: 'Kies een snelheid zodat de remweg op het doel komt.', reken: 'Bereken de reactieafstand met s = v × t.' },
};

export const oefenmodules = {
  schijfrem: module('schijfrem', { reken: schijfremReken, voorbeelden: voorbeelden.schijfrem }),
  trommelrem: module('trommelrem', { reken: trommelReken, voorbeelden: voorbeelden.trommelrem }),
  abs: module('abs', { reken: absReken, vragen: absVragen, voorbeelden: voorbeelden.abs, uitsluiten: ['Remdruk met ABS'] }),
  esp: module('esp', { vragen: espVragen, voorbeelden: voorbeelden.esp }),
  sturen: module('sturen', { reken: sturenReken, voorbeelden: voorbeelden.sturen }),
  vering: module('vering', { reken: veringReken, vragen: veringVragen, voorbeelden: voorbeelden.vering, uitsluiten: ['Veerkracht'] }),
  ophanging: module('ophanging', { vragen: ophangingVragen, voorbeelden: voorbeelden.ophanging }),
  gewicht: module('gewicht', { reken: gewichtReken, vragen: gewichtVragen, voorbeelden: voorbeelden.gewicht }),
};
