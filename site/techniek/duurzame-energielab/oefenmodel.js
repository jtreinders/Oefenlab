// Koppeling tussen Zonnepanelen, wind en waterstof en de techniekmotor "Oefenen op het model"
// (../oefenen/LEESMIJ.md). De motor blijft ongewijzigd; dit bestand vertaalt de proeven naar zijn vorm.
import { range, choice, metric } from '../machines/gegevens.js';
import { keuzeStap, getalStap, kies, schud } from '../oefenen/motor.js';
import { modules as lessen, makeQuestion } from './lessen.js';
import { metrics as meetwaarden } from './beeld.js';
import { solar, storage, STORE, JAAR_PER_KWP } from './model.js';

const getal = (x, d = 1) => Number(x).toLocaleString('nl-NL', { maximumFractionDigits: d, useGrouping: false });

function velden(les) {
  return les.settings.map(s => s.options
    ? choice(s.key, s.label, s.options.map(([, naam]) => naam), s.options.find(([w]) => w === les.defaults[s.key])[1])
    : range(s.key, s.label, s.unit, les.defaults[s.key], s.min, s.max, s.step));
}
export function naarLab(les, params) {
  const p = { ...les.defaults };
  for (const s of les.settings) {
    if (!(s.key in params)) continue;
    p[s.key] = s.options ? (s.options.find(([, naam]) => naam === params[s.key]) ?? s.options[0])[0] : params[s.key];
  }
  return p;
}

const REKEN = {
  zonnepanelen: [{
    id: 'licht', niveau: 0, doel: 'Licht op het hele vlak', eenheid: 'W', digits: 0,
    gegeven: ['sun', 'area'],
    vraag: () => 'Bereken hoeveel licht er op het hele paneel valt.',
    formule: { juist: 'P licht = G × A', fout: [['P licht = G / A', 'Denkfout: een groter paneel vangt meer licht. Vermenigvuldig met het oppervlak.'], ['P licht = G + A', 'Denkfout: W/m² en m² tel je niet op. Vermenigvuldig.']] },
    bereken: g => g.sun * g.area,
    invullen: g => `P licht = ${getal(g.sun, 0)} × ${getal(g.area)}`,
    fouten: [[g => g.sun / g.area, 'Je deelt. Vermenigvuldig W/m² met m².']],
    geldig: (g, p, a) => a > 50, tol: 0.01
  }, {
    id: 'kwh', niveau: 0, doel: 'Opbrengst', eenheid: 'kWh', digits: 2,
    gegeven: ['Elektrisch vermogen', 'hours'],
    vraag: () => 'Bereken hoeveel energie het paneel in deze tijd levert.',
    formule: { juist: 'E = P × t (P in kW, t in uur)', fout: [['E = P / t', 'Denkfout: hoe langer het paneel levert, hoe meer energie. Vermenigvuldig.'], ['E = P + t', 'Denkfout: energie is vermogen maal tijd.']] },
    bereken: g => g['Elektrisch vermogen'] * g.hours / 1000,
    invullen: g => `E = ${getal(g['Elektrisch vermogen'] / 1000, 3)} kW × ${getal(g.hours)} h`,
    fouten: [[g => g['Elektrisch vermogen'] * g.hours, 'Dit is Wh. Deel door 1000 voor kWh.']],
    geldig: (g, p, a) => a > 0.05 && g.hours >= 1, tol: 0.02, absTol: 0.01
  }, {
    id: 'jaar', niveau: 1, doel: 'Jaaropbrengst', eenheid: 'kWh', digits: 0,
    gegeven: ['Piekvermogen', 'Richtingsfactor'],
    kies: (rng, p) => ({ ...p, shade: 0, area: kies(rng, [4, 6, 8, 10, 12, 16, 20]) }),
    vraag: () => `Bereken de jaaropbrengst. Bij de beste stand levert 1 kWp per jaar ${JAAR_PER_KWP} kWh.`,
    formule: { juist: `E jaar = P piek × ${JAAR_PER_KWP} × richtingsfactor`, fout: [[`E jaar = P piek × ${JAAR_PER_KWP}`, 'Denkfout: dat geldt alleen voor een dak op het zuiden met de beste helling. Neem de richtingsfactor mee.'], [`E jaar = P piek / ${JAAR_PER_KWP} × richtingsfactor`, 'Denkfout: meer kWp geeft meer kWh. Vermenigvuldig.']] },
    bereken: g => g.Piekvermogen * JAAR_PER_KWP * g.Richtingsfactor / 100,
    invullen: g => `E jaar = ${getal(g.Piekvermogen, 2)} × ${JAAR_PER_KWP} × ${getal(g.Richtingsfactor / 100, 2)}`,
    fouten: [[g => g.Piekvermogen * JAAR_PER_KWP, 'Je vergeet de richtingsfactor. Een dak dat niet perfect ligt, levert minder.'],
      [g => g.Piekvermogen * JAAR_PER_KWP * g.Richtingsfactor, 'Reken het percentage eerst om: 85% = 0,85.']],
    geldig: (g, p, a) => a > 50, tol: 0.02
  }, {
    id: 'vermogen', niveau: 2, doel: 'Elektrisch vermogen', eenheid: 'W', digits: 0,
    gegeven: ['Licht op het hele vlak', 'shade', 'Celrendement'],
    vraag: () => 'Bereken het elektrische vermogen van het paneel.',
    formule: { juist: 'P = P licht × (1 − schaduwfractie) × η', fout: [['P = P licht × η', 'Denkfout: het beschaduwde deel krijgt in dit model geen licht. Haal het eerst van het licht af.'], ['P = P licht × schaduwfractie × η', 'Denkfout: je rekent nu met het donkere deel. Gebruik het deel dat wél licht krijgt.']] },
    bereken: g => g['Licht op het hele vlak'] * (1 - g.shade / 100) * g.Celrendement / 100,
    invullen: g => `P = ${getal(g['Licht op het hele vlak'], 0)} × ${getal(1 - g.shade / 100, 2)} × ${getal(g.Celrendement / 100, 3)}`,
    fouten: [[g => g['Licht op het hele vlak'] * g.Celrendement / 100, 'Je vergeet de schaduw. Alleen het onbeschaduwde deel levert stroom.']],
    geldig: (g, p, a) => a > 20 && g.shade > 0, tol: 0.03
  }],
  'pv-installaties': [{
    id: 'dc', niveau: 1, doel: 'DC-vermogen', eenheid: 'W', digits: 0,
    gegeven: ['Werkspanning', 'Totale stroom'],
    vraag: () => 'Bereken het DC-vermogen in het werkpunt.',
    formule: { juist: 'P = U × I', fout: [['P = U / I', 'Denkfout: dat geeft de weerstand in Ω, geen vermogen.'], ['P = U + I', 'Denkfout: vermogen is spanning maal stroom.']] },
    bereken: g => g.Werkspanning * g['Totale stroom'],
    invullen: g => `P = ${getal(g.Werkspanning, 2)} × ${getal(g['Totale stroom'], 2)}`,
    fouten: [[g => g.Werkspanning / g['Totale stroom'], 'Je deelt. Dat is de weerstand. Vermenigvuldig spanning en stroom.']],
    geldig: (g, p, a) => a > 20, tol: 0.03
  }],
  windenergie: [{
    id: 'oppervlak', niveau: 0, doel: 'Rotoroppervlak', eenheid: 'm²', digits: 0,
    gegeven: ['diameter'],
    vraag: () => 'Bereken het oppervlak dat de rotorbladen rondzwaaien.',
    formule: { juist: 'A = π × (D/2)²', fout: [['A = π × D²', 'Denkfout: in de formule staat de straal, de helft van de diameter.'], ['A = π × D', 'Denkfout: π × D is de omtrek, geen oppervlak.']] },
    bereken: g => Math.PI * (g.diameter / 2) ** 2,
    invullen: g => `A = 3,14 × (${getal(g.diameter, 0)}/2)²`,
    fouten: [[g => Math.PI * g.diameter ** 2, 'Je rekent met de diameter. Neem eerst de helft: de straal.'], [g => Math.PI * g.diameter, 'Dit is de omtrek. Het oppervlak is π × r².']],
    geldig: () => true, tol: 0.01
  }, {
    id: 'rendement', niveau: 1, doel: 'Rendement wind → stroom', eenheid: '%', digits: 1,
    gegeven: ['Elektrisch vermogen', 'Windvermogen'],
    vraag: () => 'Bereken welk deel van het windvermogen stroom wordt.',
    formule: { juist: 'η = P elektrisch / P wind × 100%', fout: [['η = P wind / P elektrisch × 100%', 'Denkfout: dan kom je boven 100%. Het nuttige vermogen staat boven de deelstreep.'], ['η = P wind − P elektrisch', 'Denkfout: dat is het verlies in kW, geen percentage.']] },
    bereken: g => 100 * g['Elektrisch vermogen'] / g.Windvermogen,
    invullen: g => `η = ${getal(g['Elektrisch vermogen'], 2)} / ${getal(g.Windvermogen, 2)} × 100%`,
    fouten: [[g => 100 * g.Windvermogen / g['Elektrisch vermogen'], 'Je deelt andersom.'], [g => g['Elektrisch vermogen'] / g.Windvermogen, 'Vermenigvuldig met 100 voor procenten.']],
    geldig: (g, p, a) => g['Elektrisch vermogen'] > 5, tol: 0.03, absTol: 0.3
  }],
  elektrolyse: [{
    id: 'energie', niveau: 0, doel: 'Energieverbruik', eenheid: 'kWh', digits: 1,
    gegeven: ['Elektrisch vermogen in', 'hours'],
    vraag: () => 'Bereken hoeveel elektrische energie de elektrolyser in deze tijd gebruikt.',
    formule: { juist: 'E = P × t', fout: [['E = P / t', 'Denkfout: hoe langer hij draait, hoe meer energie. Vermenigvuldig.'], ['E = P + t', 'Denkfout: energie is vermogen maal tijd.']] },
    bereken: g => g['Elektrisch vermogen in'] * g.hours,
    invullen: g => `E = ${getal(g['Elektrisch vermogen in'], 2)} kW × ${getal(g.hours)} h`,
    fouten: [[g => g['Elektrisch vermogen in'] / g.hours, 'Je deelt door de tijd. Vermenigvuldig.']],
    geldig: (g, p, a) => a > 0.5 && g.hours >= 1, tol: 0.02, absTol: 0.06
  }],
  energiesysteem: [{
    id: 'geleverd', niveau: 0, doel: 'Geleverd aan verbruik', eenheid: 'kWh', digits: 1,
    gegeven: ['Etmaalvraag', 'Niet geleverd'],
    vraag: () => 'Bereken hoeveel energie het verbruik deze dag echt kreeg.',
    formule: { juist: 'geleverd = vraag − niet geleverd', fout: [['geleverd = vraag + niet geleverd', 'Denkfout: wat niet geleverd is, heeft het verbruik juist niet gekregen.'], ['geleverd = productie − vraag', 'Denkfout: dat is het overschot of tekort, niet wat het verbruik kreeg.']] },
    bereken: g => g.Etmaalvraag - g['Niet geleverd'],
    invullen: g => `geleverd = ${getal(g.Etmaalvraag, 2)} − ${getal(g['Niet geleverd'], 2)}`,
    fouten: [[g => g.Etmaalvraag + g['Niet geleverd'], 'Je telt op. Trek het tekort af van de vraag.']],
    geldig: (g, p, a) => g['Niet geleverd'] > 1, tol: 0.02, absTol: 0.06
  }],
};

const DAKEN = [['zuid', 35], ['zuid', 0], ['zuid', 90], ['oost', 35], ['west', 20], ['zuidoost', 45], ['noord', 35], ['zuidwest', 30], ['noordwest', 45], ['oost', 10]];
const NAAM = { zuid: 'zuid', zuidoost: 'zuidoost', zuidwest: 'zuidwest', oost: 'oost', west: 'west', noordoost: 'noordoost', noordwest: 'noordwest', noord: 'noord' };
const facingLabel = f => lessen.zonnepanelen.settings.find(s => s.key === 'facing').options.find(([w]) => w === f)[1];

const EIGEN = {
  zonnepanelen: [{
    // K/PIE/5.2: invloed van hellingshoek en richting op de opbrengst.
    id: 'beste-dak', stap: 'voorspel', niveau: 0, maak: (rng, ctx) => {
      const drie = schud(rng, DAKEN).slice(0, 3);
      const opbrengst = ([f, t]) => solar({ ...lessen.zonnepanelen.defaults, area: 10, shade: 0, tilt: t, facing: f }).yearly;
      const rij = drie.map(d => ({ d, e: opbrengst(d) })).sort((a, b) => b.e - a.e);
      if (rij[0].e - rij[1].e < 25) return null;
      const naam = ([f, t]) => `Dak op het ${NAAM[f]}, helling ${t}°`;
      const beste = rij[0].d;
      const params = { ...ctx.standaard, area: 10, shade: 0, tilt: beste[1], facing: facingLabel(beste[0]) };
      return {
        tag: 'voorspel en test', vraag: 'Drie buren leggen elk 10 m² zonnepanelen. Hun daken liggen anders. <span class="small">De <b>hellingshoek</b> is hoe schuin het dak is (0° = plat). De <b>richting</b> is de kant waar het dak naar wijst.</span>',
        groot: 'Welk dak levert per jaar het meest?', params: { ...ctx.standaard, area: 10, shade: 0 }, t: 0, dek: ['Jaaropbrengst', 'Richtingsfactor'],
        na: { params, tekst: `Getest met het model: ${rij.map(x => `${naam(x.d).toLowerCase()}: ${getal(x.e, 0)} kWh`).join(' · ')}.`, markeer: 'Jaaropbrengst' },
        stappen: [keuzeStap('Kies het dak', 'Bedenk waar de zon in Nederland het grootste deel van de dag staat.', naam(beste),
          rij.slice(1).map(x => [naam(x.d), x.d[0].startsWith('noord') ? 'Een dak op het noorden wijst van de zon af. Het krijgt vooral los, verstrooid licht.'
            : x.d[1] === 90 ? 'Een staand paneel vangt de hoge zomerzon slecht op.' : x.d[1] === 0 ? 'Een plat paneel staat niet naar de zon gekeerd. Het vangt minder dan een schuin paneel op het zuiden.'
              : `Dit dak levert ook goed, maar het andere dak staat beter naar de zon gericht.`]),
          { hint: 'In Nederland staat de zon midden op de dag in het zuiden, en nooit recht boven je.', goedTekst: 'Goed. Een dak dat schuin naar de middagzon wijst, vangt over een jaar het meeste licht.' })]
      };
    }
  }, {
    id: 'verlies-procent', stap: 'reken', niveau: 1, maak: (rng, ctx) => {
      const [f, t] = kies(rng, DAKEN.slice(1));
      const factor = solar({ ...lessen.zonnepanelen.defaults, tilt: t, facing: f }).factor;
      const params = { ...ctx.standaard, tilt: t, facing: facingLabel(f) };
      const antwoord = Math.round(100 * (1 - factor));
      if (antwoord < 3) return null;
      return {
        tag: 'reken in stappen', vraag: `Een dak ligt op het ${NAAM[f]}, met een helling van ${t}°. Lees de richtingsfactor af onder de tekening.`,
        groot: 'Hoeveel procent minder levert dit dak dan het beste dak?', params, t: 0, dek: ['Jaaropbrengst'],
        stappen: [getalStap('Reken uit', 'Geef je antwoord in %.', antwoord, '%', { tol: 1.01, digits: 0,
          hint: 'Het beste dak heeft een richtingsfactor van 100%. Trek de factor van dit dak daarvan af.',
          fouten: [{ waarde: 100 - antwoord, tekst: 'Dit is de richtingsfactor zelf. Je zoekt hoeveel er ontbreekt tot 100%.' }],
          goedTekst: `100% − ${getal(100 * factor, 0)}% = ${antwoord}%.` })]
      };
    }
  }],
};

// Zware modellen: minder meetwaarden doorrekenen (zie LEESMIJ van de motor).
const EXTRA = {
  energiesysteem: { uitsluiten: ['hour', 'phase', 'Beginvoorraad', 'Eindvoorraad'] },
  'pv-installaties': { metingen: ['AC-uitvoer', 'Werkspanning', 'DC-vermogen', 'Totale stroom'], vast: ['sun', 'temperature', 'voltage'] },
};

// De begripvragen die het lab al had (één per vaardigheid), als begripvragen voor Kijk en benoem.
function begrip(id) {
  const uit = [];
  for (let i = 0; i < 3; i++) {
    const q = makeQuestion(id, i, 0);
    uit.push({ prompt: q.concept, correct: q.options[q.correct], options: [q.options[q.correct], ...q.options.filter((_, k) => k !== q.correct)], feedback: q.conceptFeedback, level: 0 });
  }
  return uit;
}

const OPSLAG = Object.entries(STORE);
const opslagNaam = t => STORE[t].label;
EIGEN.energieopslag = [{
  id: 'beste-opslag', stap: 'voorspel', niveau: 0, maak: (rng, ctx) => {
    const uren = kies(rng, [6, 24, 168, 720]);
    const elek = OPSLAG.filter(([, s]) => s.output === 'elektriciteit').map(([k]) => k);
    const drie = schud(rng, elek);
    const rij = drie.map(t => ({ t, e: storage({ ...lessen.energieopslag.defaults, technology: t, hours: uren }).useful })).sort((a, b) => b.e - a.e);
    if (rij[0].e - rij[1].e < 2) return null;
    const params = { ...ctx.standaard, hours: uren, technology: opslagNaam(rij[0].t) };
    return { tag: 'voorspel en test', vraag: `Je slaat 100 kWh elektriciteit op en haalt die er na ${uren} uur weer uit als elektriciteit.`,
      groot: 'Welke opslag geeft het meeste terug?', params: { ...ctx.standaard, hours: uren }, t: 0, dek: [],
      na: { params, tekst: `Getest met het model: ${rij.map(x => `${opslagNaam(x.t).toLowerCase()} ${getal(x.e, 0)} kWh`).join(' · ')}.` },
      stappen: [keuzeStap('Kies', 'Denk aan de verliezen bij laden, bewaren en ontladen.', opslagNaam(rij[0].t),
        rij.slice(1).map(x => [opslagNaam(x.t), x.t === 'waterstof' ? 'Waterstof maken en weer omzetten kost bij elke stap veel energie. Daardoor krijg je het minst terug.'
          : x.t === 'pomp' ? 'Pompen en turbine verliezen elk iets. Een accu verliest bij laden en ontladen minder.' : 'Een accu verliest elke dag een klein beetje. Na lange tijd telt dat op.']),
        { hint: 'Hoe vaker de energie van vorm verandert, hoe meer er verloren gaat.', goedTekst: 'Goed. De route met de minste omzettingen geeft het meeste terug.' })] };
  }
}, {
  id: 'vorm', stap: 'kijk', niveau: 0, maak: (rng, ctx) => {
    const [t, spec] = kies(rng, OPSLAG);
    const andere = schud(rng, OPSLAG.filter(([k]) => k !== t)).slice(0, 2);
    return { tag: 'kijk en benoem', vraag: `Bekijk de doorsnede van de opslag: <b>${spec.label}</b>.`, groot: 'In welke vorm zit de energie tijdens het bewaren?',
      params: { ...ctx.standaard, technology: spec.label, phase: 'Bewaren' }, t: 0, dek: [],
      stappen: [keuzeStap('Kies de vorm', 'Kijk wat er in de opslag zit.', spec.form,
        andere.map(([, s]) => [s.form, `Die vorm hoort bij ${s.label.toLowerCase()}. Kijk nog eens naar de doorsnede.`]),
        { hint: 'Elektriciteit kun je bijna niet als elektriciteit bewaren. Ze wordt eerst omgezet.', goedTekst: `Goed. ${spec.label} bewaart energie als ${spec.form}.` })] };
  }
}, {
  id: 'uitvoer', stap: 'kijk', niveau: 0, maak: (rng, ctx) => {
    const warm = OPSLAG.find(([, s]) => s.output === 'warmte');
    const andere = schud(rng, OPSLAG.filter(([, s]) => s.output !== 'warmte')).slice(0, 2);
    return { tag: 'kijk en benoem', vraag: "Een gezin wil 's avonds douchen met energie van de zonnepanelen van overdag.", groot: 'Welke opslag geeft direct warmte terug?',
      params: { ...ctx.standaard }, t: 0, dek: [],
      stappen: [keuzeStap('Kies', 'Kijk naar de soort energie die de opslag teruggeeft.', warm[1].label,
        andere.map(([, s]) => [s.label, `${s.label} geeft elektriciteit terug. Die moet je dan nog omzetten in warmte.`]),
        { hint: 'Douchen vraagt warm water, geen stroom.', goedTekst: 'Goed. Een warmtevat bewaart warm water en geeft warmte terug.' })] };
  }
}, {
  id: 'nuttig', stap: 'reken', niveau: 0, maak: (rng, ctx) => {
    const [t, spec] = kies(rng, OPSLAG.filter(([, s]) => s.output === 'elektriciteit'));
    const input = kies(rng, [50, 100, 200, 400]), uren = kies(rng, [0, 24]);
    const r = storage({ ...lessen.energieopslag.defaults, technology: t, input, hours: uren });
    const params = { ...ctx.standaard, technology: spec.label, input, hours: uren };
    return { tag: 'reken in stappen', vraag: `Je stopt ${input} kWh in de opslag (${spec.label.toLowerCase()}). Het ketenrendement is ${getal(r.eta * 100, 0)}%.`,
      groot: 'Hoeveel kWh krijg je terug?', params, t: 0, dek: ['Nuttige elektriciteit'],
      na: { params, tekst: `Het model geeft: ${getal(r.useful, 1)} kWh.`, markeer: 'Nuttige elektriciteit' },
      stappen: [getalStap('Reken uit', 'Geef je antwoord in kWh.', input * Math.round(r.eta * 100) / 100, 'kWh', { tol: Math.max(1, input * 0.01), digits: 1,
        hint: 'Reken het rendement om naar een getal: 80% = 0,80. Vermenigvuldig met de energie die erin gaat.',
        fouten: [{ waarde: input * Math.round(r.eta * 100), tekst: 'Reken het percentage eerst om: deel door 100.' }, { waarde: input / (Math.round(r.eta * 100) / 100), tekst: 'Je deelt door het rendement. Je krijgt minder terug, dus vermenigvuldig.' }],
        goedTekst: `${input} × ${getal(Math.round(r.eta * 100) / 100, 2)} = ${getal(input * Math.round(r.eta * 100) / 100, 1)} kWh.` })] };
  }
}, {
  id: 'rendement', stap: 'reken', niveau: 1, maak: (rng, ctx) => {
    const [t, spec] = kies(rng, OPSLAG);
    const uren = kies(rng, [24, 168]);
    const r = storage({ ...lessen.energieopslag.defaults, technology: t, hours: uren });
    const params = { ...ctx.standaard, technology: spec.label, hours: uren };
    return { tag: 'reken in stappen', vraag: `De opslag (${spec.label.toLowerCase()}) krijgt 100 kWh en geeft na ${uren} uur ${getal(r.useful, 1)} kWh terug als ${spec.output}.`,
      groot: 'Bereken het ketenrendement.', params, t: 0, dek: ['Ketenrendement'],
      na: { params, tekst: `Het model geeft: ${getal(r.eta * 100, 1)}%.`, markeer: 'Ketenrendement' },
      stappen: [getalStap('Reken uit', 'Geef je antwoord in %.', r.useful, '%', { tol: 0.6, digits: 1,
        hint: 'Rendement = wat eruit komt gedeeld door wat erin gaat, maal 100%.',
        fouten: [{ waarde: 100 * 100 / r.useful, tekst: 'Je deelt andersom. Wat eruit komt staat boven de deelstreep.' }],
        goedTekst: `${getal(r.useful, 1)} / 100 × 100% = ${getal(r.useful, 1)}%.` })] };
  }
}];

export const oefenmodules = Object.fromEntries(Object.entries(lessen).map(([id, les]) => [id, {
  id, title: les.title,
  inputs: velden(les),
  model: params => les.run(naarLab(les, params)),
  metrics: (r, params) => meetwaarden(id, naarLab(les, params), r).map(([naam, waarde, eenheid, cijfers = 2]) => metric(naam, waarde, eenheid, cijfers)),
  questions: begrip(id),
  oefenen: { tijd: 0, reken: REKEN[id] ?? [], vragen: EIGEN[id] ?? [], uitsluiten: ['hour', 'phase', 'Beginvoorraad'], ...(EXTRA[id] ?? {}) },
}]));
