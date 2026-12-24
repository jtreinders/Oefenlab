// Meetwaarden per onderdeel. Gedeeld door app.js (Vrij proberen, Uitleg, Oefenen) en oefenmodel.js (oefenmotor).
import { phaseInstant } from './model.js';
import { phaseSample } from './wisselstroom.js';
import { number } from './questions.js';

const measure = (label, value, unit = '', alert = false) => ({ label, value, unit, alert });

export function readings(id, a, r) {
  switch (id) {
    case 'transformator': return [
      measure('Wikkelverhouding N₂/N₁', r.ratio), measure('Uitgangsspanning', r.u2, 'V'),
      measure('Primaire stroom (effectief)', r.i1, 'A'), measure('Secundaire stroom (effectief)', r.i2, 'A'),
      measure('Piekflux', r.flux * 1000, 'mWb'), measure('Ingangsvermogen', r.input, 'W'),
      measure('Uitgangsvermogen', r.output, 'W'), measure('Koperverlies', r.copperLoss, 'W'),
      measure('Kernverlies', r.coreLoss, 'W'), measure('Rendement', r.efficiency === null ? '—' : r.efficiency * 100, '%'),
    ];
    case 'transport': return [
      measure('Lijnstroom', r.current, 'A'), measure('Weerstand per lijn', r.resistance, 'Ω'),
      measure('Vermogen aan de ingang', r.supply, 'MW'), measure('Vermogen bij ontvangst', a.power, 'MW'),
      measure('Zendspanning', r.sendingVoltage, 'kV'), measure('Lijnverlies', r.loss, 'MW'),
      measure('Verlies per uur', r.loss, 'MWh'), measure('Verliesdeel van opwek', 100 * r.loss / r.supply, '%'),
    ];
    case 'driefasen': return [
      measure('Takspanning (effectief)', r.windingVoltage, 'V'), measure('Takstroom (effectief)', r.windingCurrent, 'A'),
      measure('Lijnstroom (effectief)', r.lineCurrent, 'A'), measure('Totaal vermogen', r.power / 1000, 'kW'),
      ...phaseInstant(a.time, a.voltage).map((u, i) => measure(`L${i + 1} op ${number(a.time, 3)} ms`, u, 'V')),
    ];
    case 'faseverschil': {
      const sample = phaseSample(r, a.time / 20);
      return [
        measure('Faseverschil φ', r.lag * 180 / Math.PI, '°'), measure('Stroom (effectief)', r.current, 'A'),
        measure('Spanning op cursor', sample.u, 'V'), measure('Stroom op cursor', sample.i, 'A'),
        measure('Momentaan vermogen', sample.p, 'W'), measure('Gemiddeld vermogen', r.average, 'W'),
        measure('Energiestroom', Math.abs(sample.p) < 1e-8 ? 'Nul' : sample.p > 0 ? 'Naar de belasting' : 'Naar de bron'),
      ];
    }
    case 'arbeidsfactor': return [
      measure('Werkelijk vermogen P', r.p / 1000, 'kW'), measure('Blindvermogen Q', r.q / 1000, 'kvar'),
      measure('Schijnbaar vermogen S', r.s / 1000, 'kVA'), measure('Arbeidsfactor', r.factor),
      measure('Netstroom', r.i, 'A'), measure('Netstroom zonder condensator', r.uncompensatedCurrent, 'A'),
      measure('Voorbeeld kabelverlies', r.lineLoss, 'W'),
    ];
    case 'harmonischen': return [
      measure('Grondfrequentie', a.frequency, 'Hz'), measure('Frequentie derde harmonische', 3 * a.frequency, 'Hz'),
      measure('Grondgolf (effectief)', r.coefficients[0], 'A'), measure('Totale stroom (effectief)', r.rms, 'A'),
      measure('Totale harmonische vervorming', 100 * r.thd, '%'),
      ...r.coefficients.slice(1).map((value, i) => measure(`I${3 + 2 * i} (effectief)`, Math.abs(value), 'A')),
    ];
    case 'laadpalen': return [
      measure('Gevraagd per auto', r.requested, 'kW'), measure('Uit net per auto', r.perCar, 'kW'),
      measure('Naar accu per auto', r.perCar * a.efficiency, 'kW'), measure('Alle auto’s uit het net', r.total, 'kW'),
      measure('Stroom per gebruikte aansluitfase', r.lineCurrent, 'A'), measure('Laadtijd per auto', r.hours, 'uur'),
      measure('Totaal omzettingsverlies', r.loss, 'kW'),
    ];
    case 'netbalancering': {
      const s = r[a.time];
      const residual = Math.abs(s.residual) < 1e-8 ? 0 : s.residual;
      return [
        measure('Productie', s.production, 'MW'), measure('Vraag', s.load, 'MW'),
        measure('Verschil vóór regeling (vraag − productie)', s.gap, 'MW'),
        measure(s.storage.power > 0 ? 'Opslag levert' : 'Opslag neemt op', Math.abs(s.storage.power), 'MW'),
        measure('Voorraad einde kwartier', s.storage.stored, 'MWh'),
        measure(s.transfer >= 0 ? 'Import' : 'Export', Math.abs(s.transfer), 'MW'),
        measure(residual > 0 ? 'Resttekort' : residual < 0 ? 'Restoverschot' : 'In balans', Math.abs(residual), 'MW', residual !== 0),
      ];
    }
    case 'netcongestie': {
      const s = r.samples[a.time];
      const overload = s.current - a.limit > 1e-8;
      return [
        measure('Woningen', s.housePower, 'kW'), measure('Warmtepompen', s.heat, 'kW'),
        measure('Zonnepanelen', s.sun, 'kW'), measure('Auto’s', s.carPower, 'kW'),
        measure(s.storage.power > 0 ? 'Opslag levert' : 'Opslag neemt op', Math.abs(s.storage.power), 'kW'),
        measure('Voorraad einde kwartier', s.storage.stored, 'kWh'),
        measure(s.grid >= 0 ? 'Import via kabel' : 'Teruglevering via kabel', Math.abs(s.grid), 'kW'),
        measure(overload ? 'Kabelstroom · boven grens' : 'Kabelstroom · binnen grens', s.current, 'A', overload),
        measure('Kabelgrens', a.limit, 'A'), measure('Dagsmaximum (absolute waarde)', r.peak, 'kW'),
        measure('Tijd boven kabelgrens', r.overloadHours, 'uur'),
        measure('Ontbrekende auto-energie bij vertrek', r.remaining, 'kWh', r.remaining > 1e-8),
      ];
    }
  }
}

