import { transformer, transport, threePhase, charging, ROOT3 } from './model.js';

export const number = (value, digits = 2) => value === null ? '—' :
  new Intl.NumberFormat('nl-NL', { maximumFractionDigits: digits }).format(Math.abs(value) < 1e-9 ? 0 : value);

function question(given, prompt, unit, answer, hint, feedback) {
  return { given, prompt, unit, answer, hint, feedback };
}

export function makeQuestion(module, level, index) {
  const n = index + 1;
  switch (module) {
    case 'transformator': {
      const primary = 200 + n * 50;
      const secondary = n % 2 ? primary / 2 : primary * 2;
      const load = 40 + n * 10;
      const t = transformer({ primary, secondary, voltage: 230, load, losses: true });
      const given = `U₁ = 230 V, N₁ = ${primary} en N₂ = ${secondary}.`;
      if (level === 'vmbo') return question(given, 'Bereken U₂ voor de ideale transformator.', 'V',
        230 * t.ratio, 'Gebruik U₂/U₁ = N₂/N₁.', 'De spanning verandert met dezelfde factor als het aantal windingen.');
      if (level === 'mbo') return question(`${given} De ideale uitgang voedt ${load} Ω.`,
        'Bereken de secundaire stroom.', 'A', 230 * t.ratio / load, 'Bereken eerst U₂ en gebruik dan I₂ = U₂/R.',
        'De uitgangsstroom volgt uit de uitgangsspanning en de belasting.');
      return question(`${given} De koperweerstanden zijn 0,8 Ω primair en 0,4 Ω secundair. Rlast = ${load} Ω.`,
        'Bereken het totale koperverlies.', 'W', t.copperLoss, 'Herleid R₁ naar secundair met R₁ × (N₂/N₁)².',
        'Vermenigvuldig de totale herleide koperweerstand met I₂².');
    }
    case 'transport': {
      const voltage = n % 2 ? 110 : 220;
      const current = 80 + n * 20;
      const power = 30 + 10 * n;
      if (level === 'vmbo') return question(`Op hetzelfde traject stijgt de spanning van ${voltage} kV naar ${voltage * 2} kV. De oude lijnstroom is ${current} A. De afname blijft gelijk.`,
        'Hoe groot wordt de nieuwe stroom?', 'A', current / 2, 'Bij gelijk vermogen is spanning × stroom constant.',
        'Een tweemaal zo hoge spanning vraagt bij gelijk vermogen en arbeidsfactor half zoveel stroom.');
      if (level === 'mbo') return question(`U = ${voltage} kV, P = ${power} MW en cos φ = 1.`,
        'Bereken de lijnstroom.', 'A', transport({ voltage, power, distance: 50, factor: 1 }).current,
        'Gebruik P = √3 × U × I en reken MW om naar W en kV naar V.',
        'Gebruik de effectieve spanning tussen twee fasen.');
      const factor = 0.9;
      const distance = n * 25;
      return question(`U = ${voltage} kV, P = ${power} MW, cos φ = 0,90 en lengte = ${distance} km. Weerstand per lijn is 0,08 Ω/km.`,
        'Bereken het totale lijnverlies.', 'MW', transport({ voltage, power, distance, factor }).loss,
        'Bereken I met P = √3 × U × I × cos φ. Gebruik 3 × I² × R voor de drie lijnen.',
        'Bereken het verlies eerst in W. Deel daarna door 1 000 000.');
    }
    case 'driefasen': {
      const voltage = [230, 400, 690][index % 3];
      const connection = index % 2 ? 'driehoek' : 'ster';
      const resistance = 30 + 10 * n;
      const t = threePhase({ voltage, connection, resistance });
      const given = `Drie gelijke takken in ${connection}. De lijnspanning is ${voltage} V.`;
      if (level === 'vmbo') {
        return index % 2 ? question(given, 'Welke spanning staat over één tak?', 'V',
          t.windingVoltage, 'Een tak van de driehoek zit tussen twee fasen.', 'De takspanning is gelijk aan de lijnspanning.') :
          question(`De periode duurt ${[12, 18, 30][index / 2]} ms. De fasen lopen een derde periode achter elkaar.`,
            'Hoeveel milliseconden zitten er tussen de top van L1 en de eerstvolgende top van L2?', 'ms',
            [4, 6, 10][index / 2], 'Deel de tijd van één periode door drie.',
            'Een faseverschil van 120° is een derde van 360°.');
      }
      if (level === 'mbo') return question(`${given} Elke tak is ${resistance} Ω.`, 'Bereken de lijnstroom.', 'A',
        t.lineCurrent, 'Bereken de takstroom met U/R. In driehoek is de lijnstroom √3 maal de takstroom.',
        'Controleer welke spanning over de tak staat en welke stroom door de lijn loopt.');
      return question(`${given} Elke tak is ${resistance} Ω.`, 'Bereken het totale werkzame vermogen.', 'kW',
        t.power / 1000, 'Bereken het vermogen voor één tak met U²/R.', 'Tel het vermogen van drie takken op en reken W om naar kW.');
    }
    case 'faseverschil': {
      const volts = 20 + 5 * n;
      if (level === 'vmbo') return question(`Een weerstand van 10 Ω is aangesloten op ${volts} V.`,
        'Bereken de effectieve stroom.', 'A', volts / 10, 'Gebruik I = U / R.', 'Deel de spanning door de weerstand.');
      if (level === 'mbo') return question(`Een ideale spoel staat aan een bron van ${40 + 5 * n} Hz.`,
        'Bereken hoeveel milliseconden de stroom achterloopt op de spanning.', 'ms', 250 / (40 + 5 * n),
        'Een kwart periode. T = 1 / f.', 'Deel 1000 ms door vier maal de frequentie.');
      return question(`Een weerstand en een ideale spoel worden vergeleken bij ${volts} V en 2 A effectief.`,
        'Bereken het verschil in gemiddeld vermogen.', 'W', volts * 2, 'Bij de spoel is de arbeidsfactor nul.',
        'De weerstand vraagt U × I. De ideale spoel wisselt energie uit zonder netto afname.');
    }
    case 'arbeidsfactor': {
      const active = 3 + n;
      const reactive = 4;
      const apparent = Math.hypot(active, reactive);
      if (level === 'vmbo') return question(`Een installatie neemt ${active} kW en ${reactive} kvar op. De condensator compenseert ${reactive} kvar.`,
        'Hoeveel werkelijk vermogen neemt de installatie op na correctie?', 'kW', active,
        'De condensator verandert de blindstroom.', 'Het werkelijke vermogen van de last blijft gelijk.');
      if (level === 'mbo') return question(`P = ${active} kW en Q = ${reactive} kvar.`,
        'Bereken het schijnbare vermogen.', 'kVA', apparent, 'Gebruik S = √(P² + Q²).', 'Gebruik de stelling van Pythagoras.');
      return question(`P = ${active} kW en Q = ${reactive} kvar bij 230 V. De condensator compenseert precies.`,
        'Bereken hoeveel ampère de netstroom afneemt.', 'A', 1000 * (apparent - active) / 230,
        'Bereken S voor en na compensatie en gebruik I = S / U.', 'Na volledige compensatie is S gelijk aan P.');
    }
    case 'harmonischen': {
      const f = 40 + 5 * n;
      const fundamental = 5 + n;
      const third = 3, fifth = 4;
      if (level === 'vmbo') return question(`De grondfrequentie is ${f} Hz.`,
        'Wat is de frequentie van de derde harmonische?', 'Hz', 3 * f, 'Vermenigvuldig met drie.', 'De harmonische orde is de frequentiefactor.');
      if (level === 'mbo') return question(`I₁ = ${fundamental} A, I₃ = ${third} A en I₅ = ${fifth} A effectief.`,
        'Bereken de THD.', '%', 100 * Math.hypot(third, fifth) / fundamental, 'Tel de kwadraten van I₃ en I₅ op.',
        'Deel de wortel door I₁ en vermenigvuldig met 100.');
      return question(`I₁ = ${fundamental} A, I₃ = ${third} A en I₅ = ${fifth} A effectief.`,
        'Bereken de totale effectieve stroom.', 'A', Math.hypot(fundamental, third, fifth),
        'Tel de kwadraten van alle effectieve componenten op.', 'Neem de wortel van de som van de kwadraten.');
    }
    case 'laadpalen': {
      const phases = n % 2 ? 1 : 3;
      const amps = [8, 8, 16, 16, 32, 32][index];
      const energy = 15 + n * 5;
      const cars = level === 'hbo' ? 2 + n % 4 : 1;
      const limit = 40;
      const efficiency = level === 'vmbo' ? 1 : 0.9;
      const c = charging({ phases, amps, energy, cars, limit, efficiency });
      const given = `${phases} fase(n) van 230 V per auto. Elke auto vraagt ${amps} A per gebruikte fase.`;
      if (level === 'vmbo') return question(given, 'Hoeveel vermogen vraagt één auto?', 'kW', c.requested,
        'Vermenigvuldig 230 V met de gevraagde stroom en het aantal gebruikte fasen.', 'Deel het vermogen in W door 1000.');
      return question(`${given} Elke accu vraagt ${energy} kWh bij 90% rendement. ${cars} auto(’s) delen ${limit} A per gebruikte fase gelijk.`,
        'Hoe lang duurt het laden?', 'uur', c.hours,
        'Bereken eerst de stroom per auto. Vermenigvuldig het netvermogen per auto met 0,90.',
        'Deel de gevraagde energie door het vermogen dat de accu bereikt.');
    }
    case 'netbalancering': {
      const deficit = 5 * n + 5;
      if (level === 'vmbo') return question(`De vraag is 80 MW. De productie levert ${80 - deficit} MW.`,
        'Hoe groot is het tekort?', 'MW', deficit, 'Trek productie af van vraag.', 'Bij een tekort is de vraag groter dan de productie.');
      if (level === 'mbo') return question(`De vraag is 80 MW. De productie levert ${80 - deficit} MW. De import levert het hele tekort gedurende 15 minuten.`,
        'Hoeveel energie importeert de regio?', 'MWh', deficit / 4, 'Een kwartier is 0,25 uur.',
        'Vermenigvuldig het importvermogen met de tijd in uren.');
      const stock = 2 + n;
      const storage = Math.min(25, stock * 0.95 * 4, deficit);
      return question(`Het tekort is ${deficit} MW. Opslag met ${stock} MWh voorraad levert maximaal 25 MW en heeft 95% ontlaadrendement. De regelaar vraagt het volle tekort aan opslag en daarna maximaal 5 MW import.`,
        'Hoeveel tekort blijft na regeling in dit kwartier over?', 'MW', Math.max(0, deficit - storage - 5),
        'Vermenigvuldig de voorraad met 0,95 en deel door 0,25 uur. Denk aan de limiet van 25 MW.',
        'Trek het beschikbare opslagvermogen en daarna de begrensde import af van het tekort.');
    }
    case 'netcongestie': {
      const pv = 30 + 5 * n;
      const base = 70 + 10 * n;
      const charge = 50 + 10 * n;
      const raw = base + charge - pv;
      if (level === 'vmbo') return question(`Woningen en pompen vragen ${base} kW, auto’s vragen ${charge} kW en PV levert ${pv} kW.`,
        'Hoeveel vermogen voert de kabel aan?', 'kW', raw,
        'Tel de twee soorten vraag op en trek de lokale productie af.', 'Alleen de vraag die lokaal overblijft gaat over de kabel.');
      if (level === 'mbo') return question(`De wijk importeert ${raw} kW. De lijnspanning is 400 V en cos φ = 1.`,
        'Bereken de effectieve kabelstroom per fase.', 'A', raw * 1000 / (ROOT3 * 400),
        'Gebruik P = √3 × U × I en reken kW om naar W.', 'De lijnstroom volgt uit het totale driefasenvermogen.');
      const limit = n < 4 ? 160 : 250;
      return question(`Basisvraag ${base} kW, PV ${pv} kW. De kabel mag ${limit} A per fase bij 400 V en cos φ = 1. De auto’s vragen ${charge} kW.`,
        'Hoeveel laadvermogen kan slim laden nu toestaan?', 'kW',
        Math.min(charge, Math.max(0, ROOT3 * 400 * limit / 1000 - base + pv)),
        'Reken eerst de kabelgrens uit in kW. Trek de netto basisvraag af.',
        'Het beschikbare laadvermogen is maximaal de kabelruimte en maximaal wat de auto’s vragen.');
    }
  }
}

export function correctAnswer(raw, expected) {
  const answer = raw.trim().replace(/[ \u00a0\u202f]/g, '').replace(',', '.').replace('−', '-');
  return /^[+-]?(?:\d+(?:\.\d+)?|\.\d+)$/.test(answer) &&
    Math.abs(Number(answer) - expected) <= 0.005000001;
}
