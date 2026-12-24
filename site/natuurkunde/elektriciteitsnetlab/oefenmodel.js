// Koppeling tussen Stroomnet en transformator en de techniekmotor "Oefenen op het model"
// (../../techniek/oefenen/LEESMIJ.md). De motor blijft ongewijzigd; dit bestand vertaalt de onderdelen naar zijn vorm.
import { range, choice, metric } from '../../techniek/machines/gegevens.js';
import { keuzeStap, kies } from '../../techniek/oefenen/motor.js';
import { modules, defaults } from './modules.js';
import { readings } from './metingen.js';
import { transformer } from './model.js';

const getal = (x, d = 2) => Number(x).toLocaleString('nl-NL', { maximumFractionDigits: d, useGrouping: false });

function velden(m) {
  return m.controls.map(c => c.options
    ? choice(c.key, c.label, c.options.map(([, naam]) => naam), c.options.find(([w]) => w === c.value)[1])
    : range(c.key, c.label, c.unit ?? '', c.value, c.min, c.max, c.step));
}
export function naarLab(id, params) {
  const m = modules[id], p = defaults(m);
  for (const c of m.controls) {
    if (!(c.key in params)) continue;
    p[c.key] = c.options ? (c.options.find(([, naam]) => naam === params[c.key]) ?? c.options[0])[0] : params[c.key];
  }
  return p;
}
const label = (id, key, waarde) => modules[id].controls.find(c => c.key === key).options.find(([w]) => w === waarde)[1];

const REKEN = {
  transformator: [{
    id: 'u2', niveau: 0, doel: 'Uitgangsspanning', eenheid: 'V', digits: 1,
    gegeven: ['voltage', 'primary', 'secondary'],
    kies: (rng, p) => ({ ...p, losses: 'Uit', voltage: kies(rng, ['115 V', '230 V']) }),
    vraag: () => 'De transformator is ideaal: er gaat geen energie verloren. Bereken de spanning over de secundaire spoel.',
    formule: { juist: 'U₂ = U₁ × N₂ / N₁', fout: [['U₂ = U₁ × N₁ / N₂', 'Denkfout: je hebt de verhouding omgedraaid. Meer windingen aan de uitgang (N₂) geeft juist meer spanning.'], ['U₂ = U₁ × N₂', 'Denkfout: het gaat om de verhouding van de windingen. Deel ook door N₁.']] },
    bereken: g => parseFloat(g.voltage) * g.secondary / g.primary,
    invullen: g => `U₂ = ${parseFloat(g.voltage)} × ${g.secondary} / ${g.primary}`,
    fouten: [[g => parseFloat(g.voltage) * g.primary / g.secondary, 'Je hebt de verhouding omgedraaid: U₁ × N₁ / N₂. De spanning verandert in dezelfde richting als het aantal windingen. Zet N₂ boven de deelstreep.'],
      [g => parseFloat(g.voltage) * g.secondary, 'Je vergeet te delen door N₁. Gebruik de verhouding N₂ / N₁.']],
    geldig: (g, p) => g.primary !== g.secondary, tol: 0.01
  }, {
    id: 'i2', niveau: 1, doel: 'Secundaire stroom (effectief)', eenheid: 'A', digits: 2,
    gegeven: ['Uitgangsspanning', 'load'],
    kies: (rng, p) => ({ ...p, losses: 'Uit', load: kies(rng, ['20 Ω', '50 Ω', '100 Ω']) }),
    vraag: () => 'Bereken de stroom door de belasting.',
    formule: { juist: 'I₂ = U₂ / R', fout: [['I₂ = U₂ × R', 'Denkfout: een grotere weerstand laat minder stroom door. Deel door R.'], ['I₂ = R / U₂', 'Denkfout: de wet van Ohm is I = U / R.']] },
    bereken: g => g.Uitgangsspanning / parseFloat(g.load),
    invullen: g => `I₂ = ${getal(g.Uitgangsspanning, 1)} / ${parseFloat(g.load)}`,
    fouten: [[g => g.Uitgangsspanning * parseFloat(g.load), 'Je vermenigvuldigt. Gebruik I = U / R.']],
    geldig: (g, p, a) => a > 0.05, tol: 0.02, absTol: 0.01
  }, {
    id: 'rendement', niveau: 2, doel: 'Rendement', eenheid: '%', digits: 1,
    gegeven: ['Uitgangsvermogen', 'Ingangsvermogen'],
    kies: (rng, p) => ({ ...p, losses: 'Aan', load: kies(rng, ['20 Ω', '50 Ω', '100 Ω']) }),
    vraag: () => 'Bereken het rendement van de transformator.',
    formule: { juist: 'η = P uit / P in × 100%', fout: [['η = P in / P uit × 100%', 'Denkfout: dan kom je boven 100%. Het nuttige vermogen staat boven de deelstreep.'], ['η = P in − P uit', 'Denkfout: dat is het verlies in W, geen percentage.']] },
    bereken: g => 100 * g.Uitgangsvermogen / g.Ingangsvermogen,
    invullen: g => `η = ${getal(g.Uitgangsvermogen)} / ${getal(g.Ingangsvermogen)} × 100%`,
    fouten: [[g => 100 * g.Ingangsvermogen / g.Uitgangsvermogen, 'Je deelt andersom.'], [g => g.Uitgangsvermogen / g.Ingangsvermogen, 'Vermenigvuldig met 100 voor procenten.']],
    geldig: (g, p, a) => g.Ingangsvermogen > 5, tol: 0.01, absTol: 0.2
  }],
  transport: [{
    id: 'stroom', niveau: 1, doel: 'Lijnstroom', eenheid: 'A', digits: 0,
    gegeven: ['power', 'voltage', 'factor'],
    vraag: () => 'Bereken de stroom in elke lijn. Gebruik P = √3 × U × I × cos φ (√3 ≈ 1,73).',
    formule: { juist: 'I = P / (√3 × U × cos φ)', fout: [['I = P / (U × cos φ)', 'Denkfout: bij drie fasen hoort de factor √3 erbij.'], ['I = √3 × U × cos φ / P', 'Denkfout: de formule staat omgedraaid. Meer vermogen vraagt meer stroom, dus P staat boven.']] },
    bereken: g => g.power * 1e6 / (Math.sqrt(3) * parseFloat(g.voltage) * 1e3 * g.factor),
    invullen: g => `I = ${g.power} 000 000 / (1,73 × ${parseFloat(g.voltage)} 000 × ${getal(g.factor)})`,
    fouten: [[g => g.power / (Math.sqrt(3) * parseFloat(g.voltage) * g.factor), 'Je rekent met MW en kV. Zet eerst om: MW → W (× 1 000 000) en kV → V (× 1000).'],
      [g => g.power * 1e6 / (parseFloat(g.voltage) * 1e3 * g.factor), 'Je vergeet √3. Bij een driefasennet deel je ook door √3.']],
    geldig: () => true, tol: 0.02
  }, {
    id: 'verlies', niveau: 2, doel: 'Lijnverlies', eenheid: 'MW', digits: 2,
    gegeven: ['Lijnstroom', 'Weerstand per lijn'],
    vraag: () => 'Bereken het warmteverlies in de drie lijnen samen. Geef het antwoord in MW.',
    formule: { juist: 'P = 3 × I² × R', fout: [['P = I² × R', 'Denkfout: er zijn drie lijnen. Elke lijn verliest I² × R.'], ['P = 3 × I × R', 'Denkfout: het verlies groeit met het kwadraat van de stroom.']] },
    bereken: g => 3 * g.Lijnstroom ** 2 * g['Weerstand per lijn'] / 1e6,
    invullen: g => `P = 3 × ${getal(g.Lijnstroom, 0)}² × ${getal(g['Weerstand per lijn'])} W → deel door 1 000 000`,
    fouten: [[g => g.Lijnstroom ** 2 * g['Weerstand per lijn'] / 1e6, 'Dit is één lijn. Vermenigvuldig met 3.']],
    geldig: (g, p, a) => a > 0.05, tol: 0.03
  }],
  driefasen: [{
    id: 'takspanning', niveau: 1, doel: 'Takspanning (effectief)', eenheid: 'V', digits: 0,
    gegeven: ['voltage'],
    kies: (rng, p) => ({ ...p, connection: 'Ster (Y)' }),
    vraag: () => 'De belasting staat in ster. Bereken de spanning over één tak.',
    formule: { juist: 'U tak = U lijn / √3', fout: [['U tak = U lijn × √3', 'Denkfout: in ster is de takspanning kleiner dan de lijnspanning.'], ['U tak = U lijn', 'Denkfout: dat geldt voor driehoek. In ster deel je door √3.']] },
    bereken: g => parseFloat(g.voltage) / Math.sqrt(3),
    invullen: g => `U tak = ${parseFloat(g.voltage)} / 1,73`,
    fouten: [[g => parseFloat(g.voltage) * Math.sqrt(3), 'Je vermenigvuldigt met √3. In ster deel je.']],
    geldig: () => true, tol: 0.01
  }, {
    id: 'takstroom', niveau: 1, doel: 'Takstroom (effectief)', eenheid: 'A', digits: 2,
    gegeven: ['Takspanning (effectief)', 'resistance'],
    vraag: () => 'Bereken de stroom door één tak.',
    formule: { juist: 'I tak = U tak / R', fout: [['I tak = U tak × R', 'Denkfout: de wet van Ohm is I = U / R.'], ['I tak = U lijn / R', 'Denkfout: over één tak staat de takspanning.']] },
    bereken: g => g['Takspanning (effectief)'] / g.resistance,
    invullen: g => `I tak = ${getal(g['Takspanning (effectief)'], 0)} / ${g.resistance}`,
    fouten: [[g => g['Takspanning (effectief)'] * g.resistance, 'Je vermenigvuldigt. Deel de spanning door de weerstand.']],
    geldig: () => true, tol: 0.02, absTol: 0.02
  }],
  laadpalen: [{
    id: 'gevraagd', niveau: 0, doel: 'Gevraagd per auto', eenheid: 'kW', digits: 1,
    gegeven: ['phases', 'amps'],
    vraag: () => 'Bereken het laadvermogen dat één auto vraagt. Per fase is de spanning 230 V.',
    formule: { juist: 'P = fasen × 230 × I', fout: [['P = 230 × I', 'Denkfout: bij driefasig laden levert elke fase vermogen. Tel ze mee.'], ['P = fasen × 230 / I', 'Denkfout: vermogen is spanning maal stroom.']] },
    bereken: g => (g.phases.startsWith('Drie') ? 3 : 1) * 230 * parseFloat(g.amps) / 1000,
    invullen: g => `P = ${g.phases.startsWith('Drie') ? 3 : 1} × 230 × ${parseFloat(g.amps)} W → deel door 1000`,
    fouten: [[g => (g.phases.startsWith('Drie') ? 3 : 1) * 230 * parseFloat(g.amps), 'Dit is in W. Deel door 1000 voor kW.'], [g => 230 * parseFloat(g.amps) / 1000, 'Je telt maar één fase. Deze auto laadt met drie fasen.']],
    geldig: () => true, tol: 0.02
  }, {
    id: 'laadtijd', niveau: 1, doel: 'Laadtijd per auto', eenheid: 'uur', digits: 2,
    gegeven: ['energy', 'Naar accu per auto'],
    vraag: () => 'Bereken hoe lang het laden duurt.',
    formule: { juist: 't = E / P', fout: [['t = E × P', 'Denkfout: meer vermogen maakt het laden juist korter. Deel door P.'], ['t = P / E', 'Denkfout: de formule staat omgedraaid. Energie staat boven de deelstreep.']] },
    bereken: g => g.energy / g['Naar accu per auto'],
    invullen: g => `t = ${g.energy} / ${getal(g['Naar accu per auto'])}`,
    fouten: [[g => g['Naar accu per auto'] / g.energy, 'Je deelt andersom.']],
    geldig: () => true, tol: 0.02, absTol: 0.02
  }],
  netbalancering: [{
    id: 'verschil', niveau: 0, doel: 'Verschil vóór regeling (vraag − productie)', eenheid: 'MW', digits: 1,
    gegeven: ['Vraag', 'Productie'],
    vraag: () => 'Bereken het verschil tussen vraag en productie in dit kwartier.',
    formule: { juist: 'verschil = vraag − productie', fout: [['verschil = productie − vraag', 'Denkfout: in dit lab is een tekort positief. Begin bij de vraag.'], ['verschil = vraag + productie', 'Denkfout: je zoekt het verschil, dus trek af.']] },
    bereken: g => g.Vraag - g.Productie,
    invullen: g => `verschil = ${getal(g.Vraag, 1)} − ${getal(g.Productie, 1)}`,
    fouten: [[g => g.Productie - g.Vraag, 'Je hebt het teken omgedraaid. Reken vraag min productie.']],
    geldig: (g, p, a) => Math.abs(a) > 2, tol: 0.02, absTol: 0.1
  }],
  netcongestie: [{
    id: 'stroom', niveau: 2, doel: 'Kabelstroom · binnen grens', eenheid: 'A', digits: 0,
    gegeven: ['Import via kabel'],
    kies: (rng, p) => ({ ...p, limit: '400 A' }),
    vraag: () => 'Bereken de stroom per fase in de wijkkabel. Gebruik P = √3 × 400 V × I.',
    formule: { juist: 'I = P / (√3 × 400)', fout: [['I = P / 400', 'Denkfout: bij drie fasen deel je ook door √3.'], ['I = P / (3 × 400)', 'Denkfout: de lijnspanning is 400 V; de factor is √3, niet 3.']] },
    bereken: g => g['Import via kabel'] * 1000 / (Math.sqrt(3) * 400),
    invullen: g => `I = ${getal(g['Import via kabel'], 1)} × 1000 / (1,73 × 400)`,
    fouten: [[g => g['Import via kabel'] / (Math.sqrt(3) * 400), 'Je rekent met kW. Zet eerst om naar W (× 1000).']],
    geldig: (g, p, a) => a > 10, tol: 0.03
  }],
};

// Kijkvragen bij het schema: eerst begrijpen, dan pas rekenen (vmbo, NaSk1 K/5).
const EIGEN = {
  transformator: [{
    id: 'omhoog-omlaag', stap: 'kijk', niveau: 0, maak: (rng, ctx) => {
      const n1 = kies(rng, [200, 300, 400, 500, 600, 800]), n2 = kies(rng, [100, 200, 250, 400, 600, 800, 1000].filter(x => x !== n1));
      const params = { ...ctx.standaard, primary: n1, secondary: n2, losses: 'Uit' };
      const omhoog = n2 > n1;
      return { tag: 'kijk en benoem', vraag: `Bekijk de twee spoelen in het schema. De primaire spoel (ingang) heeft ${n1} windingen. De secundaire spoel (uitgang) heeft ${n2} windingen.`,
        groot: 'Wat doet de spanning?', params, t: 0, dek: ['Uitgangsspanning'],
        na: { params, tekst: `Getest met het model: U₂ = ${getal(transformer({ primary: n1, secondary: n2, voltage: 230, load: 50, losses: false }).u2, 1)} V bij 230 V in.`, markeer: 'Uitgangsspanning' },
        stappen: [keuzeStap('Kies', 'Vergelijk het aantal windingen van de twee spoelen.', omhoog ? 'De spanning gaat omhoog' : 'De spanning gaat omlaag',
          [[omhoog ? 'De spanning gaat omlaag' : 'De spanning gaat omhoog', 'Je hebt de richting omgedraaid. De spoel met de meeste windingen heeft de hoogste spanning.'],
            ['De spanning blijft gelijk', 'De spanning blijft alleen gelijk als beide spoelen evenveel windingen hebben.']],
          { hint: 'Elke winding krijgt evenveel spanning. Meer windingen = meer spanning.', goedTekst: `Goed. ${omhoog ? 'Meer' : 'Minder'} windingen aan de uitgang geeft ${omhoog ? 'meer' : 'minder'} spanning.` })] };
    }
  }, {
    id: 'welke-spoel', stap: 'kijk', niveau: 0, maak: (rng, ctx) => {
      const omlaag = rng() < 0.5;
      return { tag: 'kijk en benoem', vraag: `Een transformator moet de spanning ${omlaag ? 'omlaag' : 'omhoog'} brengen, bijvoorbeeld ${omlaag ? 'van 230 V naar 12 V voor een lader' : 'van 10 kV naar 150 kV bij een centrale'}.`,
        groot: 'Welke spoel heeft de meeste windingen?', params: { ...ctx.standaard }, t: 0, dek: [],
        stappen: [keuzeStap('Kies de spoel', 'Denk aan: meer windingen = meer spanning.', omlaag ? 'De primaire spoel (ingang)' : 'De secundaire spoel (uitgang)',
          [[omlaag ? 'De secundaire spoel (uitgang)' : 'De primaire spoel (ingang)', 'Dan gaat de spanning de andere kant op. De kant met de hoogste spanning heeft de meeste windingen.'],
            ['Ze hebben er evenveel', 'Met evenveel windingen blijft de spanning gelijk.']],
          { hint: 'Zoek eerst de kant met de hoogste spanning.', goedTekst: 'Goed. De kant met de hoogste spanning heeft de meeste windingen.' })] };
    }
  }],
  transport: [{
    id: 'waarom-hoog', stap: 'kijk', niveau: 0, maak: (rng, ctx) => {
      const [a, b] = kies(rng, [['110 kV', '380 kV'], ['150 kV', '380 kV'], ['110 kV', '220 kV']]);
      const params = { ...ctx.standaard, voltage: b };
      return { tag: 'voorspel en test', vraag: `Het net levert hetzelfde vermogen. De spanning gaat van ${a} naar ${b}.`, groot: 'Wat gebeurt er met het warmteverlies in de kabels?',
        params: { ...ctx.standaard, voltage: a }, t: 0, dek: ['Lijnverlies', 'Lijnstroom'],
        na: { params, tekst: 'Getest met het model: bij hogere spanning is de stroom kleiner, en het verlies veel kleiner.', markeer: 'Lijnverlies' },
        stappen: [keuzeStap('Voorspel', 'Denk eerst aan de stroom: P = U × I.', 'Het verlies wordt kleiner',
          [['Het verlies wordt groter', 'Een hogere spanning lijkt gevaarlijker, maar bij hetzelfde vermogen is de stroom kleiner. Minder stroom = minder warmte.'], ['Het verlies blijft gelijk', 'Het verlies hangt af van de stroom. Die verandert wel.']],
          { hint: 'Bij hetzelfde vermogen: hogere spanning, dan kleinere stroom.', goedTekst: 'Goed. Daarom transporteren we elektriciteit met hoogspanning.' })] };
    }
  }],
};

// Begripvragen (Kijk en benoem). Eerst het correcte antwoord, daarna twee misvattingen.
const b = (prompt, correct, fout1, fout2, feedback, level = 0) => ({ prompt, correct, options: [correct, fout1, fout2], feedback, level });
const BEGRIP = {
  transformator: [b('Waarom werkt een transformator niet op gelijkspanning?', 'Er is dan geen veranderende flux', 'De spoelen worden te heet', 'Gelijkspanning is te hoog', 'Alleen een veranderend magnetisch veld wekt spanning op in de tweede spoel.')],
  transport: [b('Waarom gebruikt het hoogspanningsnet zo’n hoge spanning?', 'Dan is de stroom kleiner en het verlies ook', 'Dan gaat de stroom sneller', 'Dan zijn de kabels dunner te maken zonder verlies', 'Bij hetzelfde vermogen geeft een hoge spanning een kleine stroom. Het verlies is I² × R.')],
  driefasen: [b('Hoeveel stroomdraden met spanning heeft een driefasenaansluiting?', 'Drie: L1, L2 en L3', 'Eén', 'Zes', 'Drie fasedraden, elk met een eigen spanning die op een ander moment piekt.'),
    b('Wat is in een driehoekschakeling gelijk aan de lijnspanning?', 'De spanning over één tak', 'De stroom door één tak', 'Het totale vermogen', 'In driehoek staat elke tak tussen twee fasen.')],
  faseverschil: [
    b('Bij welke ideale belasting bereiken U en I tegelijk hun positieve top?', 'Weerstand', 'Spoel', 'Condensator', 'Bij een weerstand geldt op elk tijdstip u = R × i.'),
    b('Wat betekent een negatief momentaan vermogen over de belasting?', 'Energie keert terug naar de bron', 'De spanning is altijd negatief', 'De stroom is altijd nul', 'Het teken van u × i geeft de richting van de energieoverdracht.'),
    b('De spanning piekt op 5 ms. Wanneer piekt de stroom in de ideale spoel bij 50 Hz?', 'Op 10 ms', 'Op 5 ms', 'Op 0 ms', 'De spoelstroom loopt een kwart van de 20 ms achter.', 1),
    b('Welke factorverandering geeft 100 V bij 20 Ω ten opzichte van 50 V bij 20 Ω?', 'De effectieve stroom verdubbelt', 'De stroom halveert', 'De impedantie verdubbelt', 'De verhouding U / |Z| verdubbelt.', 1),
    b('Een ideale condensator neemt en levert tijdens één periode steeds energie. Wat is P gemiddeld?', '0 W', 'U × I', '−U × I', 'De positieve en negatieve stukken onder p(t) zijn even groot.', 2),
    b('Met u = Uₚ sin(ωt), welke uitdrukking hoort bij ideale L?', 'i = Iₚ sin(ωt − π/2)', 'i = Iₚ sin(ωt + π/2)', 'i = Iₚ sin(ωt)', 'Voor een spoel is u evenredig met de afgeleide van i.', 2),
  ],
  arbeidsfactor: [
    b('Wat gebeurt er met het ingestelde werkelijke lastvermogen als je capaciteit toevoegt?', 'Het blijft gelijk', 'Het valt altijd weg', 'Het verdubbelt', 'De condensator verandert de blindstroom aan de netkant.'),
    b('Waar sluit de simulator de condensatorbank aan?', 'Parallel aan de inductieve last', 'In serie met de voedingskabel', 'Los van de installatie', 'Bij parallelle aansluiting staat dezelfde spanning over beide takken.'),
    b('Hoe groot is S bij P = 3 kW en Q = 4 kvar?', '5 kVA', '7 kVA', '1 kVA', 'Bereken √(3² + 4²) met de vermogensdriehoek.', 1),
    b('Waar ligt het minimum van de netstroom bij vast P en vaste U?', 'Bij Qnet = 0', 'Bij maximale capaciteit', 'Bij maximale Qnet', 'Dan geldt S = P, dus I = P / U.', 1),
    b('Wat zie je bij overcompensatie met de parallelcondensator?', 'Qnet wordt negatief en de stroom loopt voor', 'Qnet wordt positief en de stroom loopt achter', 'Pnet wordt negatief', 'De leidende capacitieve bijdrage is dan groter dan de nalopende inductieve bijdrage.', 2),
    b('De netstroom daalt van 10 A naar 8 A. Wat gebeurt met I²R in dezelfde kabel?', 'Het daalt met 36%', 'Het daalt met 20%', 'Het daalt met 64%', '8² / 10² = 0,64. Het verlies is nog 64% van de oude waarde.', 2),
  ],
  harmonischen: [
    b('Wat zie je in het spectrum van een zuivere sinus?', 'Alleen de grondfrequentie', 'Alleen de derde harmonische', 'Geen enkele frequentie', 'Een sinus bestaat uit één frequentie.'),
    b('Welke belasting past bij de getoonde smalle stroompulsen?', 'Een niet-lineaire belasting', 'Een ideale constante weerstand op een sinusbron', 'Een open schakelaar', 'Een niet-lineaire belasting kan alleen rond de spanningstoppen stroom opnemen.'),
    b('Wat is de vijfde harmonische van 50 Hz?', '250 Hz', '55 Hz', '10 Hz', 'Vermenigvuldig de grondfrequentie met vijf.', 1),
    b('Welke eenheid gebruiken de hoogtes van de spectrumstaven?', 'A effectief', 'Hz', 'W', 'De hoogte geeft de effectieve stroom van die component. De horizontale as benoemt de frequentie.', 1),
    b('Bij I₁ = 10 A, I₃ = 3 A en I₅ = 4 A zijn de overige componenten nul. Wat is THD?', '50%', '70%', '5%', '√(3² + 4²) / 10 = 0,50.', 2),
    b('Welke effectieve totale stroom volgt voor diezelfde componenten van 10 A, 3 A en 4 A?', 'Ongeveer 11,18 A', '17 A', '10 A', 'Voor verschillende frequenties tel je de kwadraten op. Neem daarna de wortel.', 2),
  ],
  laadpalen: [b('Wat begrenst hoeveel auto’s tegelijk snel kunnen laden?', 'De stroomlimiet per fase van de aansluiting', 'De kleur van de laadpaal', 'De grootte van de auto', 'Alle auto’s delen dezelfde aansluiting. De stroom per fase mag niet boven de limiet.'),
    b('Waarom komt er minder energie in de accu dan er uit het net gaat?', 'Bij het laden gaat een deel verloren als warmte', 'De accu geeft energie terug aan het net', 'Het net levert minder dan het meet', 'Het laadrendement is kleiner dan 100%.')],
  netbalancering: [b('Wat moet er in het stroomnet op elk moment kloppen?', 'Productie en verbruik moeten gelijk zijn', 'De spanning moet nul zijn', 'Alle centrales moeten aan staan', 'Elektriciteit kun je in het net zelf niet bewaren. Opslag en import vangen verschillen op.'),
    b('Wat doet de opslag bij een overschot aan zonnestroom?', 'Hij laadt op', 'Hij levert extra stroom', 'Hij schakelt de vraag uit', 'Bij een overschot neemt de opslag energie op.')],
  netcongestie: [b('Wat betekent netcongestie?', 'De kabel kan niet meer stroom aan', 'Er is te weinig zonnestroom', 'De spanning is te laag ingesteld', 'Congestie is een file op het stroomnet: de kabel zit vol.'),
    b('Hoe helpt slim laden bij een volle wijkkabel?', 'Auto’s laden later, als de kabel minder vol is', 'Auto’s laden met een hogere stroom', 'De kabel wordt dikker', 'Slim laden verschuift het laden naar rustige uren.')],
};

export const oefenmodules = Object.fromEntries(Object.entries(modules).map(([id, m]) => [id, {
  id, title: m.title,
  inputs: velden(m),
  model: params => m.solve(naarLab(id, params)),
  metrics: (r, params) => readings(id, naarLab(id, params), r)
    .filter(x => typeof x.value === 'number' && Number.isFinite(x.value)).map(x => metric(x.label, x.value, x.unit, 2)),
  questions: BEGRIP[id] ?? [],
  oefenen: { tijd: 0, reken: REKEN[id] ?? [], vragen: EIGEN[id] ?? [], uitsluiten: ['time', 'Kabelgrens', 'L1 op 0 ms', 'L2 op 0 ms', 'L3 op 0 ms'] },
}]));
export { label };
