// Koppeling tussen Ventilatie, riool en isolatie (deel van Installaties in huis) en de techniekmotor
// "Oefenen op het model" (../oefenen/LEESMIJ.md). De motor blijft ongewijzigd.
import { range, choice, metric } from '../machines/gegevens.js';
import { keuzeStap, getalStap, kies } from '../oefenen/motor.js';
import { modules as lessen } from './lessen.js';
import { thermalField, waterColumn } from './model.js';

const getal = (x, d = 1) => Number(x).toLocaleString('nl-NL', { maximumFractionDigits: d, useGrouping: false });

function velden(les) {
  return les.controls.map(c => c.options
    ? choice(c.key, c.label, Object.values(c.options), c.options[String(les.defaults[c.key])])
    : range(c.key, c.label, c.unit, les.defaults[c.key], c.min, c.max, c.step));
}
export function naarLab(les, params) {
  const p = { ...les.defaults };
  for (const c of les.controls) {
    if (!(c.key in params)) continue;
    if (!c.options) { p[c.key] = params[c.key]; continue; }
    const sleutel = Object.keys(c.options).find(k => c.options[k] === params[c.key]) ?? String(les.defaults[c.key]);
    const d = les.defaults[c.key];
    p[c.key] = typeof d === 'boolean' ? sleutel === 'true' : typeof d === 'number' ? Number(sleutel) : sleutel;
  }
  return p;
}

// Het temperatuurveld is lineair in binnen- en buitentemperatuur. Reken het per detail één keer uit
// met binnen 1 en buiten 0 en schaal daarna; zo blijft Oefenen snel. (Zelfde uitkomst als thermalField.)
const velden01 = {};
export function veldSnel(p) {
  velden01[p.detail] ??= thermalField({ ...p, inside: 1, outside: 0, humidity: 50 });
  const e = velden01[p.detail], d = p.inside - p.outside;
  const echt = thermalField({ ...p, outside: p.inside }); // alleen voor het dauwpunt: zonder temperatuurverschil is het veld direct klaar
  const min = p.outside + d * e.min, schaal = t => p.outside + d * t;
  return { ...e, t: e.t.map(schaal), surface: e.surface.map(schaal), min, dew: echt.dew, margin: min - echt.dew,
    loss: d * e.loss, outsideLoss: d * e.outsideLoss, extra: d * e.extra };
}
export function oplossen(id, p) {
  return id === 'koudebruggen' ? veldSnel(p) : lessen[id].solve(p);
}

const REKEN = {
  ventilatie: [{
    id: 'ventilatievoud', niveau: 0, doel: 'Ventilatievoud', eenheid: 'h⁻¹', digits: 2,
    gegeven: ['Luchtdebiet', 'volume'],
    vraag: () => 'Bereken het ventilatievoud: hoe vaak per uur de lucht in de kamer helemaal ververst wordt.',
    formule: { juist: 'n = Q / V', fout: [['n = V / Q', 'Denkfout: meer lucht per uur moet een groter ventilatievoud geven. Zet het debiet boven de deelstreep.'], ['n = Q × V', 'Denkfout: dan krijg je m⁶/h. Deel het debiet door het volume.']] },
    bereken: g => g.Luchtdebiet / g.volume,
    invullen: g => `n = ${getal(g.Luchtdebiet)} / ${getal(g.volume, 0)}`,
    fouten: [[g => g.volume / g.Luchtdebiet, 'Je deelt andersom. Het debiet (m³/h) staat boven de deelstreep.']],
    geldig: (g, p, a) => a > 0.05, tol: 0.03, absTol: 0.01
  }, {
    id: 'ventilatiewarmte', niveau: 2, doel: 'Netto warmte naar buiten', eenheid: 'W', digits: 0,
    gegeven: ['Luchtdebiet', 'inside', 'outside'],
    vraag: () => 'Bereken hoeveel warmte de verse lucht meeneemt. Lucht: ρ = 1,2 kg/m³ en c = 1005 J/(kg·K).',
    formule: { juist: 'P = ρ × c × Q/3600 × (T binnen − T buiten)', fout: [['P = ρ × c × Q × (T binnen − T buiten)', 'Denkfout: Q staat in m³ per uur. Deel door 3600 voor m³ per seconde.'], ['P = ρ × c × Q/3600 × T binnen', 'Denkfout: alleen het temperatuurverschil telt.']] },
    bereken: g => 1.2 * 1005 * g.Luchtdebiet / 3600 * (g.inside - g.outside),
    invullen: g => `P = 1,2 × 1005 × ${getal(g.Luchtdebiet)}/3600 × (${getal(g.inside)} − ${getal(g.outside)})`,
    fouten: [[g => 1.2 * 1005 * g.Luchtdebiet * (g.inside - g.outside), 'Je antwoord is 3600 keer te groot. Reken m³/h om naar m³/s.']],
    geldig: (g, p, a) => a > 20, tol: 0.03
  }],
  wtw: [{
    id: 'toevoer', niveau: 1, doel: 'Toevoer naar woning', eenheid: '°C', digits: 1,
    gegeven: ['outside', 'inside', 'efficiency'],
    kies: (rng, p) => ({ ...p, bypass: 'Via wisselaar', flow: Math.max(60, p.flow) }),
    vraag: () => 'Bereken hoe warm de verse lucht de woning in gaat.',
    formule: { juist: 'T toe = T buiten + η × (T binnen − T buiten)', fout: [['T toe = T binnen + η × (T binnen − T buiten)', 'Denkfout: de verse lucht komt van buiten. Begin bij de buitentemperatuur.'], ['T toe = η × T buiten', 'Denkfout: het rendement werkt op het temperatuurverschil, niet op de buitentemperatuur.']] },
    bereken: g => g.outside + g.efficiency / 100 * (g.inside - g.outside),
    invullen: g => `T toe = ${getal(g.outside)} + ${getal(g.efficiency / 100, 2)} × (${getal(g.inside)} − ${getal(g.outside)})`,
    fouten: [[g => g.inside + g.efficiency / 100 * (g.inside - g.outside), 'Je begint bij binnen. De verse lucht start bij de buitentemperatuur.'],
      [g => g.outside + g.efficiency * (g.inside - g.outside), 'Reken het rendement eerst om: 80% = 0,80.']],
    geldig: (g, p, a) => Math.abs(g.inside - g.outside) > 3, tol: 0.02, absTol: 0.15
  }, {
    id: 'wtw-voud', niveau: 0, doel: 'Ventilatievoud', eenheid: 'h⁻¹', digits: 2,
    gegeven: ['flow', 'volume'],
    vraag: () => 'Bereken het ventilatievoud.',
    formule: { juist: 'n = Q / V', fout: [['n = V / Q', 'Denkfout: meer lucht per uur moet een groter ventilatievoud geven.'], ['n = Q − V', 'Denkfout: het ventilatievoud is een verhouding, geen verschil.']] },
    bereken: g => g.flow / g.volume,
    invullen: g => `n = ${getal(g.flow, 0)} / ${getal(g.volume, 0)}`,
    fouten: [[g => g.volume / g.flow, 'Je deelt andersom. Het debiet staat boven de deelstreep.']],
    geldig: (g, p, a) => a > 0.05, tol: 0.03, absTol: 0.01
  }],
  riolering: [{
    id: 'waterkolom', niveau: 2, doel: 'Gelijkwaardige waterkolom', eenheid: 'mm', digits: 1,
    gegeven: ['Piekdruk t.o.v. kamer'],
    vraag: () => 'Hoe hoog is een waterkolom die dezelfde druk geeft? Gebruik: 1 mm water geeft 9,81 Pa.',
    formule: { juist: 'h = |p| / 9,81', fout: [['h = |p| × 9,81', 'Denkfout: elke mm water geeft 9,81 Pa. Dus deel je de druk door 9,81.'], ['h = |p| / 1000', 'Denkfout: 1 mm water is geen 1000 Pa. Gebruik 9,81 Pa per mm.']] },
    bereken: g => Math.abs(g['Piekdruk t.o.v. kamer']) / 9.81,
    invullen: g => `h = ${getal(Math.abs(g['Piekdruk t.o.v. kamer']), 0)} / 9,81`,
    fouten: [[g => Math.abs(g['Piekdruk t.o.v. kamer']) * 9.81, 'Je vermenigvuldigt. Deel de druk door 9,81 Pa per mm.']],
    geldig: (g, p, a) => a > 1, tol: 0.03, absTol: 0.2
  }],
  sifon: [{
    id: 'restslot', niveau: 0, doel: 'Resterend waterslot', eenheid: 'mm', digits: 1,
    gegeven: ['seal', 'evaporation', 'days'],
    vraag: () => 'Bereken hoe diep het waterslot nog is.',
    formule: { juist: 'diepte = begindiepte − verdamping × dagen', fout: [['diepte = begindiepte + verdamping × dagen', 'Denkfout: door verdamping verdwijnt water. Trek het af.'], ['diepte = begindiepte − verdamping', 'Denkfout: elke dag verdampt er water. Vermenigvuldig met het aantal dagen.']] },
    bereken: g => g.seal - g.evaporation * g.days,
    invullen: g => `diepte = ${getal(g.seal, 0)} − ${getal(g.evaporation)} × ${getal(g.days, 0)}`,
    fouten: [[g => g.seal - g.evaporation, 'Je trekt de verdamping van één dag af. Vermenigvuldig eerst met het aantal dagen.'],
      [g => g.seal + g.evaporation * g.days, 'Je telt op. Verdamping maakt het waterslot juist minder diep.']],
    geldig: (g, p, a) => a > 3 && g.days > 1 && g.evaporation > 0.2, tol: 0.02, absTol: 0.15
  }, {
    id: 'doorslag', niveau: 1, doel: 'Druk bij doorslag', eenheid: 'Pa', digits: 0,
    gegeven: ['Resterend waterslot'],
    vraag: () => 'Bij welk drukverschil slaat het waterslot door? Gebruik: 1 mm water houdt 9,81 Pa tegen.',
    formule: { juist: 'p = 9,81 × diepte in mm', fout: [['p = diepte / 9,81', 'Denkfout: een dieper waterslot houdt meer druk tegen. Vermenigvuldig.'], ['p = 1000 × diepte', 'Denkfout: 1 mm water houdt 9,81 Pa tegen, geen 1000 Pa.']] },
    bereken: g => 9.81 * g['Resterend waterslot'],
    invullen: g => `p = 9,81 × ${getal(g['Resterend waterslot'])}`,
    fouten: [[g => g['Resterend waterslot'] / 9.81, 'Je deelt. Vermenigvuldig de diepte met 9,81.']],
    geldig: (g, p, a) => a > 30, tol: 0.03
  }],
  isolatie: [{
    id: 'u-waarde', niveau: 1, doel: 'Warmtedoorgang (U-waarde)', eenheid: 'W/(m²K)', digits: 3,
    gegeven: ['Totale R-waarde'],
    vraag: () => 'Bereken de U-waarde van de gevel. De U-waarde zegt hoeveel warmte er per m² en per graad verschil doorheen gaat.',
    formule: { juist: 'U = 1 / R', fout: [['U = R', 'Denkfout: een grote R (goede isolatie) moet een kleine U geven.'], ['U = R × 100', 'Denkfout: U is het omgekeerde van R.']] },
    bereken: g => 1 / g['Totale R-waarde'],
    invullen: g => `U = 1 / ${getal(g['Totale R-waarde'], 2)}`,
    fouten: [[g => g['Totale R-waarde'], 'Je neemt R zelf. U is het omgekeerde: 1 gedeeld door R.']],
    geldig: () => true, tol: 0.02, absTol: 0.002
  }, {
    id: 'warmtestroom', niveau: 1, doel: 'Warmtestroom gevel', eenheid: 'W', digits: 0,
    gegeven: ['Warmtedoorgang (U-waarde)', 'area', 'inside', 'outside'],
    vraag: () => 'Bereken hoeveel warmte er per seconde door de hele gevel gaat.',
    formule: { juist: 'P = U × A × (T binnen − T buiten)', fout: [['P = U × (T binnen − T buiten)', 'Denkfout: dat is per m². Vermenigvuldig ook met het oppervlak.'], ['P = U × A × T binnen', 'Denkfout: alleen het temperatuurverschil telt.']] },
    bereken: g => g['Warmtedoorgang (U-waarde)'] * g.area * (g.inside - g.outside),
    invullen: g => `P = ${getal(g['Warmtedoorgang (U-waarde)'], 3)} × ${getal(g.area, 0)} × (${getal(g.inside)} − ${getal(g.outside)})`,
    fouten: [[g => g['Warmtedoorgang (U-waarde)'] * (g.inside - g.outside), 'Dit is de warmtestroom per m². Vermenigvuldig met het oppervlak.']],
    geldig: (g, p, a) => a > 10, tol: 0.03
  }, {
    id: 'energie', niveau: 0, doel: 'Warmte door gevel in gekozen tijd', eenheid: 'kWh', digits: 2,
    gegeven: ['Warmtestroom gevel', 'hours'],
    vraag: () => 'Bereken hoeveel energie er in deze tijd door de gevel weglekt.',
    formule: { juist: 'E = P × t (P in kW, t in uur)', fout: [['E = P / t', 'Denkfout: hoe langer het duurt, hoe meer warmte er weglekt. Vermenigvuldig.'], ['E = P + t', 'Denkfout: energie is vermogen maal tijd.']] },
    bereken: g => g['Warmtestroom gevel'] * g.hours / 1000,
    invullen: g => `E = ${getal(g['Warmtestroom gevel'] / 1000, 3)} × ${getal(g.hours, 0)}`,
    fouten: [[g => g['Warmtestroom gevel'] / 1000 / g.hours, 'Je deelt door de tijd. Vermenigvuldig met het aantal uren.']],
    geldig: (g, p, a) => a > 0.05, tol: 0.03, absTol: 0.01
  }],
  koudebruggen: [{
    id: 'marge', niveau: 0, doel: 'Oppervlak boven (+) of onder (−) dauwpunt', eenheid: 'K', digits: 1,
    gegeven: ['Koudste binnenoppervlak', 'Dauwpunt van de binnenlucht'],
    vraag: () => 'Hoeveel graden zit het koudste stuk muur boven het dauwpunt? Een negatief getal betekent: hier condenseert vocht.',
    formule: { juist: 'marge = T oppervlak − T dauwpunt', fout: [['marge = T dauwpunt − T oppervlak', 'Denkfout: dan krijg je het teken andersom. Begin bij het oppervlak.'], ['marge = T oppervlak + T dauwpunt', 'Denkfout: je zoekt het verschil, dus je trekt af.']] },
    bereken: g => g['Koudste binnenoppervlak'] - g['Dauwpunt van de binnenlucht'],
    invullen: g => `marge = ${getal(g['Koudste binnenoppervlak'])} − ${getal(g['Dauwpunt van de binnenlucht'])}`,
    fouten: [[g => g['Dauwpunt van de binnenlucht'] - g['Koudste binnenoppervlak'], 'Je hebt het teken omgedraaid. Reken oppervlak min dauwpunt.']],
    geldig: (g, p, a) => Math.abs(a) > 0.5, tol: 0.02, absTol: 0.15
  }],
};

// Eigen vragen: kijkvragen bij het beeld, met de uitleg van de term erbij.
const EIGEN = {
  ventilatie: [{
    id: 'route', stap: 'kijk', niveau: 0, maak: (rng, ctx) => {
      const wind = kies(rng, [-24, -14, 0, 6, 12, 20]);
      const params = { ...ctx.standaard, system: 'Twee natuurlijke openingen', wind, outside: kies(rng, [-5, 2, 8]) };
      const r = lessen.ventilatie.solve(naarLab(lessen.ventilatie, params));
      if (Math.abs(r.signedFlow) < 3) return null;
      const laag = r.signedFlow > 0;
      return { tag: 'kijk naar de pijlen', vraag: `Kijk naar de pijlen in de woning. De wind is ${wind > 0 ? 'mee' : wind < 0 ? 'tegen' : 'stil'} (${getal(wind, 0)} km/u). <span class="small">De <b>drijvende druk</b> is het drukverschil dat de lucht laat stromen. Het komt van de temperatuur en van de wind.</span>`,
        groot: 'Waar komt de verse lucht binnen?', params, t: 0, dek: ['Netto drijvende druk'],
        na: { params, tekst: `Getest met het model: de drijvende druk is ${getal(r.pressure, 2)} Pa. Lucht komt ${laag ? 'laag' : 'hoog'} binnen.`, markeer: 'Netto drijvende druk' },
        stappen: [keuzeStap('Kies de route', 'Volg een pijl van buiten naar binnen.', laag ? 'Laag binnen, hoog naar buiten' : 'Hoog binnen, laag naar buiten',
          [[laag ? 'Hoog binnen, laag naar buiten' : 'Laag binnen, hoog naar buiten', 'Kijk nog eens naar de richting van de pijlen bij de roosters. Bij deze wind is de route andersom.'],
            ['Door beide roosters naar buiten', 'Er gaat net zoveel lucht naar binnen als naar buiten. Eén opening is altijd de ingang.']],
          { hint: 'Warme binnenlucht is lichter dan koude buitenlucht. Wind kan dat tegenwerken.', goedTekst: 'Goed gezien. De drijvende druk bepaalt de route.' })] };
    }
  }],
  riolering: [{
    id: 'afschot', stap: 'reken', niveau: 0, maak: (rng, ctx) => {
      const lengte = kies(rng, [3, 4, 5, 6, 8]), afschot = kies(rng, [0.5, 1, 1.5, 2]);
      const params = { ...ctx.standaard, slope: afschot };
      return { tag: 'reken in stappen', vraag: `Een liggende afvoerbuis is ${lengte} m lang. Het afschot is ${getal(afschot)}%. <span class="small">Afschot is hoe schuin de buis loopt: 1% betekent 1 cm daling per meter.</span>`,
        groot: 'Hoeveel cm ligt het eind lager?', params, t: 0, dek: [],
        stappen: [getalStap('Reken uit', 'Geef je antwoord in cm.', lengte * afschot, 'cm', { tol: 0.05,
          hint: 'Reken eerst uit hoeveel de buis per meter daalt. Vermenigvuldig dat met de lengte.',
          fouten: [{ waarde: lengte / afschot, tekst: 'Je deelt. Bij een langere buis is de daling groter: vermenigvuldig.' }, { waarde: lengte * afschot / 100, tekst: 'Dit is de daling in meter. Geef het antwoord in cm.' }],
          goedTekst: `${lengte} × ${getal(afschot)} = ${getal(lengte * afschot)} cm.` })] };
    }
  }],
  sifon: [{
    id: 'slot-kijk', stap: 'kijk', niveau: 0, maak: (rng, ctx) => {
      const days = kies(rng, [0, 10, 20, 30, 40]), pressure = kies(rng, [-500, -200, 0, 200, 500]);
      const params = { ...ctx.standaard, days, pressure };
      const r = lessen.sifon.solve(naarLab(lessen.sifon, params));
      return { tag: 'kijk naar het waterslot', vraag: `Bekijk de sifon in de tekening. De sifon is ${days} dagen niet gebruikt. De druk in het riool is ${getal(pressure, 0)} Pa.`,
        groot: 'Houdt het waterslot de rioollucht nog tegen?', params, t: 0, dek: ['Resterend waterslot', 'Druk bij doorslag'],
        na: { params, tekst: `Getest met het model: het waterslot is ${getal(r.depth)} mm diep en houdt ${getal(r.limit, 0)} Pa tegen.` },
        stappen: [keuzeStap('Kies', 'Vergelijk de diepte van het water met het drukverschil.', r.broken ? 'Nee, er kan lucht langs' : 'Ja, het water sluit af',
          [[r.broken ? 'Ja, het water sluit af' : 'Nee, er kan lucht langs', r.broken ? 'Het water is te ondiep voor dit drukverschil, of het is opgedroogd. Dan kan lucht langs.' : 'Het water is nog diep genoeg voor dit drukverschil.']],
          { hint: 'Elke mm water houdt ongeveer 10 Pa tegen. Vergelijk dat met de druk in het riool.', goedTekst: 'Goed. Elke mm water houdt 9,81 Pa tegen.' })] };
    }
  }],
};

export const oefenmodules = Object.fromEntries(Object.entries(lessen).map(([id, les]) => [id, {
  id, title: les.title,
  inputs: velden(les),
  model: params => oplossen(id, naarLab(les, params)),
  metrics: (r, params) => les.metrics(r, naarLab(les, params)).map(([naam, , eenheid, waarde, cijfers]) => metric(naam, waarde, eenheid, cijfers)),
  questions: les.questions.map(([prompt, correct, wrong, feedback], i) => ({ prompt, correct, options: [correct, ...wrong], feedback, level: i < 2 ? 0 : 1 })),
  oefenen: { tijd: 0, reken: REKEN[id] ?? [], vragen: EIGEN[id] ?? [], uitsluiten: ['CO₂ bij aanvang'] },
}]));
export { waterColumn };
