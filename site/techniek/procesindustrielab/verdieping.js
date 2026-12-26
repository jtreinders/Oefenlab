const solvents = ['Oplosmiddel A', 'Oplosmiddel B', 'Oplosmiddel C'];
const round = value => Math.round(value * 100) / 100;
const display = x => new Intl.NumberFormat('nl-NL', { maximumFractionDigits: 2 }).format(x);
const q = (question, answer, unit, hint, feedback) => ({ question, answer, unit, hint, feedback, precision: 0.06 });

export function application(module, p, result) {
  switch (module.id) {
    case 'destillatie': {
      const liquid = p.light / 100;
      const vapor = 2.2 * liquid / (1 + 1.2 * liquid);
      return q(`Op een schotel bestaat ${p.light}% van de vloeistof uit lichte stof. α = 2,2. Hoeveel procent lichte stof zit in de evenwichtsdamp?`,
        100 * vapor, '%', 'Bereken y = αx/[1+(α−1)x] met x als fractie.',
        `Met x = ${display(liquid)} komt y uit op ${display(vapor * 100)}%. De damp is rijker aan lichte stof.`);
    }
    case 'raffinage': {
      const mass = round(result.output.find(product => product.label === 'Kerosine').mass);
      const purity = round(result.readings[1].value);
      return q(`De kerosinesnede is ${display(mass)} kg/h en bevat ${display(purity)}% kerosinefamilie. Hoeveel kg kerosinefamilie gaat per uur naar deze snede?`,
        mass * purity / 100, 'kg/h', 'Vermenigvuldig het massadebiet met de massafractie.',
        'De rest van het debiet bestaat uit stoffen waarvan het kooktraject overlapt.');
    }
    case 'mengreactor': {
      const tau = round(p.volume / p.flow);
      const k = 0.12;
      return q(`De verblijftijd is ${display(tau)} min, de effectieve k is 0,12 min⁻¹ en de voeding heeft ${display(p.concentration)} mol/L A. Hoeveel mol/L A zit bij stationair bedrijf in de uitlaat?`,
        p.concentration / (1 + k * tau), 'mol/L', 'Gebruik Cₐ = Cₐ₀/(1+kτ).',
        'De mengtank is ideaal gemengd. De uitlaat en de tank hebben dezelfde concentratie.');
    }
    case 'buisreactor': {
      const length = p.length;
      const time = 2.5 * length / p.flow;
      return q(`Een buis van ${length} m bevat 2,5 L vloeistof per meter. Het debiet is ${p.flow} L/min. Wat is de gemiddelde verblijftijd?`,
        time, 'min', 'Bereken eerst het buisvolume en deel dat door het debiet.',
        `Het buisvolume is ${display(2.5 * length)} L. De verblijftijd bepaalt hoe lang de vloeistof opwarmt en reageert.`);
    }
    case 'batchreactor':
      return q(`De lading is ${p.load} kg en gaat van 20 °C naar ${p.temp} °C. Bereken de warmtevraag bij cₚ = 4,18 kJ/(kg·K).`,
        p.load * 4.18 * (p.temp - 20) / 1000, 'MJ', 'Vermenigvuldig massa, soortelijke warmte en temperatuurverschil. Deel kJ door 1000.',
        'Bij het afkoelen voert het model diezelfde voelbare warmte af.');
    case 'centrifuge':
      return q(`De centrifuge draait ${p.rpm} omw/min op 0,12 m van de as. Hoe groot is de radiale versnelling in veelvouden van g? Neem g = 9,81 m/s².`,
        0.12 * (2 * Math.PI * p.rpm / 60) ** 2 / 9.81, 'g', 'Zet om naar rad/s met ω = 2πn/60. Bereken ω²r en deel door g.',
        'Het toerental werkt kwadratisch door in de versnelling en de Stokes-schatting van de afvang.');
    case 'filtratie': {
      const dp = p.pressure;
      const area = 1.8;
      return q(`Een schone filterpers heeft ${display(area)} m² filteroppervlak en een weerstand van 9 × 10¹⁰ m⁻¹. De viscositeit is 0,001 Pa·s en Δp is ${dp} kPa. Bereken het begindebiet.`,
        dp * 1000 * area / (0.001 * 9e10) * 60000, 'L/min',
        'Gebruik q = Δp A/(μRₘ). Zet kPa om naar Pa en m³/s naar L/min.',
        'Bij de start is er nog geen koekweerstand. Aangroei verlaagt het berekende debiet later.');
    }
    case 'kristallisatie': {
      const temp = p.cool;
      return q(`Een vat bevat 100 kg water en koelt helemaal af tot ${temp} °C. Hoeveel kg van de doelstof kan bij evenwicht opgelost blijven bij s(T) = 0,16 + 0,0038T kg/kg water?`,
        100 * (0.16 + 0.0038 * temp), 'kg', 'Bereken de oplosbaarheid op de eindtemperatuur en vermenigvuldig met 100 kg water.',
        'Een overmaat kan uitkristalliseren. De groeisnelheid bepaalt hoe snel de vloeistof die grens bereikt.');
    }
    case 'indampen': {
      const duty = 12 + p.dryer;
      return q(`Een verdamper gebruikt ${duty} kW uitsluitend voor faseovergang van water. λ = 2300 kJ/kg. Hoeveel water verdampt per uur?`,
        duty * 3600 / 2300, 'kg/h', 'Vermenigvuldig kJ/s met 3600 en deel door de benodigde kJ per kg.',
        'Deze vraag gebruikt alleen latente warmte. In het procesdashboard vraagt opwarming ook energie.');
    }
    case 'gaswassing': {
      const A = p.liquid / (0.55 * p.gas);
      return q(`Bij ${p.liquid} kg/h waswater, ${p.gas} kg/h dragergas en m = 0,55 is er één ideale trap. De voeding bevat ${p.load} g/kg dragergas. Welke uitlaatconcentratie volgt?`,
        p.load / (1 + A), 'g/kg dragergas', 'Bereken A = L/(mG). Bij één trap deel je de ingang door 1 + A.',
        'Bij meer trappen groeit de noemer verder met hogere machten van A.');
    }
    case 'extractie': {
      const K = [0.7, 2.2, 4.2][solvents.indexOf(p.solventType)];
      return q(`Een enkele trap gebruikt ${p.solvent} kg/h oplosmiddel bij ${p.feed} kg/h voeding zonder soluut. K = ${display(K)}. Hoeveel procent van de doelstof blijft achter in het raffinaat?`,
        100 * p.feed / (p.feed + K * p.solvent), '%', 'Bereken F/(F + KS) en vermenigvuldig met 100.',
        'De rest van de doelstof verlaat deze trap met het extract.');
    }
    case 'fabriek': {
      const pressure = round(result.view.pressure);
      const flow = round(result.massIn / 1000);
      return q(`De productiepomp geeft ${display(pressure)} kPa drukstijging bij ${display(flow)} m³/h. Bereken het hydraulisch vermogen.`,
        pressure * flow / 3600, 'kW', 'Bereken Δp × Q in kPa en m³/s. Deel het uurdebiet door 3600.',
        'Het asvermogen is hoger door verlies in de pomp.');
    }
    case 'appelsap': {
      const target = round(result.readings[3].value);
      const recovery = p.target > 16 ? (target - 16) / (p.target - 16) : 0;
      return q(`De sapstroom komt bij 16 °C binnen en bereikt ${display(target)} °C na voorverwarmen met heet sap. De naverwarmer brengt het sap naar ${p.target} °C. Welk percentage van de totale opwarming levert de warmteterugwinning?`,
        100 * recovery, '%', 'Deel de temperatuurstijging in de wisselaar door de totale temperatuurstijging.',
        'Door hetzelfde sapdebiet verhoudt de temperatuurstijging zich recht evenredig met de warmtestroom.');
    }
    default:
      throw new RangeError(module.id);
  }
}
