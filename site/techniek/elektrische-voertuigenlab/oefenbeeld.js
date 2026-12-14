// Oefenvragen op het model van Elektrische auto. Elke vraag hoort bij een beeld: de doorsnede, het accuschema
// of het BMS met de meetwaarden van die situatie. De antwoorden komen uit hetzelfde model als Vrij proberen.
// Vorm: som(niveau, context, ...stappen) met daarbij beeld = {instellingen, tijd, dek: [meetwaarden die afgedekt zijn]}
// en eventueel na = {instellingen, tijd}: wat het beeld na het antwoord laat zien (voorspel en test).
import { bereken } from './meten.js';
import { standaard } from './lessen.js';
import { formatteer as n } from './taal.js';

const kies = (rng, lijst) => lijst[Math.floor(rng() * lijst.length)];
const getal = (vraag, antwoord, eenheid, hint, terug, marge = 0.03) => ({ vraag, antwoord, eenheid, hint, terug, marge });
const keuze = (vraag, antwoord, afleiders, hint, terug) => ({ vraag, antwoord, opties: [antwoord, ...afleiders], hint, terug });
const som = (niveau, context, beeld, na, ...stappen) => ({ niveau, context, beeld, na, stappen, model: true });
const KEUZE = ['Neemt toe', 'Neemt af', 'Blijft gelijk'];
const richting = (a, b) => Math.abs(b - a) < 1e-6 * Math.max(1, Math.abs(a)) ? 'Blijft gelijk' : b > a ? 'Neemt toe' : 'Neemt af';
const voorspel = (vraag, a, b, hint, terug) => keuze(vraag, richting(a, b), KEUZE.filter(k => k !== richting(a, b)), hint, terug);

const rit = (id, extra, t) => bereken(id, { ...standaard(id), ...extra }).frames[t];

function aandrijving(rng) {
  const massa = kies(rng, [1200, 1400]), zwaar = massa + kies(rng, [600, 800, 1000]);
  const a = rit('aandrijving', { massa }, 8), b = rit('aandrijving', { massa: zwaar }, 8);
  const f = rit('aandrijving', {}, 8);
  const i = kies(rng, [6, 7, 12, 15]);
  const fi = rit('aandrijving', { i }, 8);
  return [
    som('vmbo', 'De auto trekt op in de stad. Kijk naar de pijlen in de doorsnede.', { instellingen: {}, tijd: 8, dek: [] }, null,
      keuze('Waar komt de energie vandaan die de wielen laat draaien?', 'Uit het accupakket', ['Uit de remschijven', 'Uit de wielen zelf'],
        'Volg de blauwe pijl terug naar het begin.', 'Bij aandrijven loopt het vermogen van de accu via inverter en motor naar de wielen.'),
      keuze('Welk onderdeel komt direct na de accu?', 'De inverter', ['De reductie (tandwielen)', 'De remschijf'],
        'Volg de blauwe pijl vanaf de accu één stap verder.', 'De inverter maakt van de gelijkspanning van de accu een wisselspanning voor de motor.')),
    som('vmbo', `De auto trekt op in de stad. Je maakt hem ${zwaar - massa} kg zwaarder: van ${massa} kg naar ${zwaar} kg.`,
      { instellingen: { massa }, tijd: 8, dek: ['Accu (+ = levert)'] }, { instellingen: { massa: zwaar }, tijd: 8 },
      voorspel('Wat doet het vermogen uit de accu bij dezelfde snelheid?', a.accuKW, b.accuKW,
        'Een zwaardere auto versnellen kost meer kracht.', `Getest met het model: ${n(a.accuKW, 1)} kW wordt ${n(b.accuKW, 1)} kW. Meer massa vraagt meer kracht om op te trekken.`)),
    som('vmbo', 'De auto rijdt in de stad. Lees de meetwaarden onder de doorsnede.', { instellingen: {}, tijd: 8, dek: [] }, null,
      getal('Hoeveel vermogen levert de accu nu?', Math.round(f.accuKW * 10) / 10, 'kW', 'Zoek het vakje Accu (+ = levert). Een plus betekent: de accu geeft energie af.',
        `De accu levert ${n(f.accuKW, 1)} kW. Het teken + betekent dat de accu energie afgeeft.`, 0.02),
      keuze('Waarom komt er minder vermogen bij de wielen aan dan de accu levert?', 'Onderweg wordt een deel warmte', ['De wielen maken energie', 'De accu meet verkeerd'],
        'Vergelijk Accu, Na inverter, Motoras en Wielen.', 'Elke stap verliest een beetje energie als warmte. Ook het hulpverbruik (licht, verwarming) gaat eraf.')),
    som('vmbo', `Je verandert de overbrenging van 9 : 1 naar ${i} : 1. De auto rijdt even hard.`,
      { instellingen: {}, tijd: 8, dek: ['Motortoerental'] }, { instellingen: { i }, tijd: 8 },
      voorspel('Wat doet het toerental van de motor?', f.rpm, fi.rpm, 'Bij 9 : 1 draait de motor 9 keer voor één wielomwenteling.',
        `Getest met het model: ${n(f.rpm, 0)} omw/min wordt ${n(fi.rpm, 0)} omw/min. Een grotere verhouding laat de motor sneller draaien bij dezelfde wielsnelheid.`)),
    som('mbo', 'De auto trekt op in de stad. Gebruik de meetwaarden onder de doorsnede.', { instellingen: {}, tijd: 8, dek: ['Wielen (+ = aandrijven)'] }, null,
      getal('Bereken het rendement van de elektromotor in %.', f.asKW / f.inverterKW * 100, '%', 'Rendement = wat eruit gaat / wat erin gaat × 100%. In: Na inverter. Uit: Motoras.',
        `${n(f.asKW, 1)} / ${n(f.inverterKW, 1)} × 100% ≈ ${n(f.asKW / f.inverterKW * 100, 0)}%. De rest wordt warmte in de motor.`)),
  ];
}

function accupakket(rng) {
  const s = kies(rng, [48, 72, 96]), p = kies(rng, [2, 3, 4]);
  const m = bereken('accupakket', { ...standaard('accupakket'), serie: s, parallel: p }).pakket;
  const m2 = bereken('accupakket', { ...standaard('accupakket'), serie: s, parallel: p * 2 }).pakket;
  const stroom = kies(rng, [4, 6, 8]);
  const k1 = bereken('accupakket', { ...standaard('accupakket'), serie: s, parallel: p, stroom }).pakket;
  const k2 = bereken('accupakket', { ...standaard('accupakket'), serie: s, parallel: p, stroom: stroom * 3 }).pakket;
  return [
    som('vmbo', `Het schema toont ${s} groepen in serie, elk met ${p} cellen parallel. Je verdubbelt het aantal cellen per groep.`,
      { instellingen: { serie: s, parallel: p }, tijd: 0, dek: ['Nominale spanning'] }, { instellingen: { serie: s, parallel: 2 * p }, tijd: 0 },
      voorspel('Wat doet de spanning van het pakket?', m.spanning, m2.spanning, 'Parallelle cellen staan naast elkaar met plus aan plus.',
        'Getest met het model: de spanning blijft gelijk. Parallel geeft meer capaciteit (Ah), geen extra spanning.')),
    som('vmbo', `Het schema toont ${s} groepen in serie, elk met ${p} cellen parallel. Je verdubbelt het aantal cellen per groep.`,
      { instellingen: { serie: s, parallel: p }, tijd: 0, dek: ['Capaciteit'] }, { instellingen: { serie: s, parallel: 2 * p }, tijd: 0 },
      voorspel('Wat doet de capaciteit in Ah?', m.capaciteit, m2.capaciteit, 'Meer cellen naast elkaar kunnen samen meer lading leveren.',
        `Getest met het model: ${n(m.capaciteit, 1)} Ah wordt ${n(m2.capaciteit, 1)} Ah.`)),
    som('vmbo', `Kijk naar het schema: ${s} groepen in serie van elk 3,6 V.`, { instellingen: { serie: s, parallel: p }, tijd: 0, dek: ['Nominale spanning', 'Klemspanning', 'Spanningsval'] }, null,
      getal('Wat is de spanning van het hele pakket?', s * 3.6, 'V', 'In serie tel je de spanningen op.', `${s} × 3,6 V = ${n(s * 3.6, 1)} V.`, 0.01)),
    som('vmbo', `De belastingstroom gaat van ${stroom} A naar ${stroom * 3} A.`,
      { instellingen: { serie: s, parallel: p, stroom }, tijd: 0, dek: ['Klemspanning'] }, { instellingen: { serie: s, parallel: p, stroom: stroom * 3 }, tijd: 0 },
      voorspel('Wat doet de klemspanning?', k1.klem, k2.klem, 'Elke cel heeft een kleine interne weerstand. Meer stroom geeft daar meer spanningsval.',
        `Getest met het model: ${n(k1.klem, 1)} V wordt ${n(k2.klem, 1)} V. Meer stroom geeft meer spanningsval in de cellen.`)),
    som('mbo', `${s}S${p}P met cellen van 3,6 V en 3 Ah. Gebruik het schema.`, { instellingen: { serie: s, parallel: p }, tijd: 0, dek: ['Nominale energie'] }, null,
      getal('Bereken de energie van het pakket in kWh.', s * 3.6 * p * 3 / 1000, 'kWh', 'E = U × capaciteit. Deel Wh door 1000.',
        `${n(s * 3.6, 1)} V × ${p * 3} Ah = ${n(s * 3.6 * p * 3, 0)} Wh = ${n(s * 3.6 * p * 3 / 1000, 2)} kWh.`)),
  ];
}

function bms(rng) {
  const st = standaard('bms');
  const eind = (extra) => { const fr = bereken('bms', { ...st, ...extra }).frames; return fr.length - 1; };
  const verschil = kies(rng, [10, 12, 16]);
  const aan = bereken('bms', { ...st, verschil }).frames, uit = bereken('bms', { ...st, verschil, balanceren: 'uit' }).frames;
  return [
    som('vmbo', 'Het BMS bewaakt zes groepen. Kijk naar de balkjes in het beeld.', { instellingen: { verschil }, tijd: 0, dek: [] }, null,
      keuze('Wat laat het beeld zien over de groepen?', 'Ze hebben niet allemaal dezelfde laadstand', ['Alle groepen zijn precies even vol', 'De groepen zijn allemaal leeg'],
        'Vergelijk de hoogte van de balkjes.', 'De groepen verschillen in laadstand. Het BMS meet elke groep apart.')),
    som('vmbo', `Het pakket staat 15 minuten in rust. Je zet balanceren uit.`,
      { instellingen: { verschil }, tijd: aan.length - 1, dek: ['SOC-spreiding'] }, { instellingen: { verschil, balanceren: 'uit' }, tijd: uit.length - 1 },
      voorspel('Wat doet de spreiding na 15 minuten, vergeleken met balanceren aan?', aan.at(-1).spreiding, uit.at(-1).spreiding,
        'Balanceren laat de volste groepen een beetje ontladen over een weerstand.',
        `Getest met het model: zonder balanceren blijft de spreiding ${n(uit.at(-1).spreiding, 1)} procentpunt. Met balanceren was het ${n(aan.at(-1).spreiding, 1)}.`)),
    som('vmbo', 'Na een koude nacht is het pakket −6 °C. Je sluit de lader aan.',
      { instellingen: { actie: 'laden', temperatuur: -6 }, tijd: eind({ actie: 'laden', temperatuur: -6 }), dek: ['Stroom (+ = laden)'] }, null,
      keuze('Wat doet het BMS?', 'Het opent het relais: geen laadstroom', ['Het laadt extra snel om op te warmen', 'Het laadt gewoon door'],
        'Een koude accu kan beschadigen bij laden. Kijk naar het relais in het beeld.', 'Onder 0 °C laat dit BMS niet laden. Het relais is open; de laadstroom is 0 A.')),
    som('vmbo', 'Je laadt het pakket. De eerste groep zit al op 95%.', { instellingen: { actie: 'laden', soc: 95 }, tijd: 0, dek: [] },
      { instellingen: { actie: 'laden', soc: 95 }, tijd: eind({ actie: 'laden', soc: 95 }) },
      keuze('Wat doet het BMS als één groep vol is?', 'Het stopt het laden: het relais gaat open', ['Het laadt door tot alle groepen vol zijn', 'Het verlaagt de temperatuur'],
        'Door alle groepen in serie loopt dezelfde stroom. Kan één groep nog meer hebben als hij vol is?', 'Een te volle groep kan beschadigen. Het BMS opent het relais zodra één groep zijn grens haalt.')),
    som('mbo', 'Lees de spanning van de groepen af in de meetwaarden.', { instellingen: { verschil }, tijd: 0, dek: [] }, null,
      getal('Hoeveel volt verschilt de hoogste groep met de laagste?', Math.round((aan[0].maxV - aan[0].minV) * 100) / 100, 'V', 'Trek de laagste spanning af van de hoogste.',
        `${n(aan[0].maxV, 2)} − ${n(aan[0].minV, 2)} = ${n(aan[0].maxV - aan[0].minV, 2)} V.`, 0.02)),
  ];
}

function regen(rng) {
  const f = rit('regen', {}, 27), vol = rit('regen', { soc: 100 }, 27), uit = rit('regen', { regen: 'uit' }, 27);
  const koud = rit('regen', { temp: -10 }, 27);
  const twee = kies(rng, [['soc', 100, 'De accu is vol (100%).', vol], ['regen', 'uit', 'Je zet regeneratie uit.', uit], ['temp', -10, 'De accu is −10 °C.', koud]]);
  return [
    som('vmbo', 'De auto remt van 70 km/h naar stilstand. Kijk naar de pijlen in de doorsnede.', { instellingen: {}, tijd: 27, dek: [] }, null,
      keuze('Welke kant op gaat het vermogen nu?', 'Van de wielen naar de accu', ['Van de accu naar de wielen', 'Er stroomt geen vermogen'],
        'Bij remmen werkt de motor als generator.', 'De wielen drijven de motor aan. Die werkt als generator en laadt de accu.'),
      keuze('Wat betekent het minteken bij Accu (+ = levert)?', 'De accu wordt geladen', ['De accu levert extra veel', 'De meting is kapot'],
        'Plus is leveren. Wat is dan min?', 'Een negatief getal betekent hier: er gaat energie de accu in.')),
    som('vmbo', `De auto remt van 70 km/h. ${twee[2]}`,
      { instellingen: {}, tijd: 27, dek: ['Naar remschijven'] }, { instellingen: { [twee[0]]: twee[1] }, tijd: 27 },
      voorspel('Wat doet het vermogen naar de remschijven?', f.schijfKW, twee[3].schijfKW, 'Als de accu niets kan opnemen, moet de gewone rem meer doen.',
        `Getest met het model: ${n(f.schijfKW, 0)} kW wordt ${n(twee[3].schijfKW, 0)} kW. Wat de generator niet opneemt, wordt warmte in de remschijven.`)),
    som('vmbo', 'De auto remt hard. Lees de meetwaarden.', { instellingen: {}, tijd: 27, dek: [] }, null,
      getal('Hoeveel kW gaat er naar de elektrische bus?', Math.round(f.regenKW * 10) / 10, 'kW', 'Zoek het vakje Naar elektrische bus.', `${n(f.regenKW, 1)} kW wordt teruggewonnen.`, 0.02),
      keuze('Waar gaat de rest van de remvraag heen?', 'Naar de remschijven, als warmte', ['Naar de banden, als licht', 'Nergens heen'],
        'Vergelijk Remvraag, Naar elektrische bus en Naar remschijven.', 'Remvraag = naar bus + naar remschijven. De schijven maken er warmte van.')),
    som('vmbo', 'De accu is helemaal vol (100%). Je remt van 70 km/h.', { instellingen: { soc: 100 }, tijd: 27, dek: ['Naar elektrische bus'] }, null,
      keuze('Hoeveel remenergie gaat terug naar de accu?', 'Bijna niets', ['Alles', 'Ongeveer de helft'],
        'Kan een volle accu nog lading opnemen?', `Het model geeft ${n(vol.regenKW, 1)} kW naar de bus. Een volle accu kan bijna niets opnemen; de remschijven doen het werk.`)),
    som('mbo', 'De auto remt hard. Gebruik de meetwaarden.', { instellingen: {}, tijd: 27, dek: [] }, null,
      getal('Welk deel van de remvraag komt als elektrisch vermogen op de bus? Geef het in %.', f.regenKW / f.remKW * 100, '%', 'Naar elektrische bus / Remvraag aan de wielen × 100%.',
        `${n(f.regenKW, 1)} / ${n(f.remKW, 0)} × 100% ≈ ${n(f.regenKW / f.remKW * 100, 0)}%. De rest wordt warmte: in de remschijven en als verlies in motor en inverter.`, 0.04)),
  ];
}

function actieradius(rng) {
  const st = standaard('actieradius');
  const m = (extra) => bereken('actieradius', { ...st, ...extra }).stationair;
  const v1 = kies(rng, [60, 70, 80]), v2 = v1 + kies(rng, [40, 50]);
  const heat = kies(rng, [3, 4, 5]);
  const a = m({ snelheid: v1 }), b = m({ snelheid: v2 }), c = m({ heat: 0 }), d = m({ heat });
  return [
    som('vmbo', `Je rijdt niet ${v1} maar ${v2} km/h op de snelweg.`, { instellingen: { snelheid: v1 }, tijd: 20, dek: ['Geschatte actieradius'] }, { instellingen: { snelheid: v2 }, tijd: 20 },
      voorspel('Wat doet de actieradius?', a.bereik, b.bereik, 'Hoe harder je rijdt, hoe meer luchtweerstand.', `Getest met het model: ${n(a.bereik, 0)} km wordt ${n(b.bereik, 0)} km.`)),
    som('vmbo', `Het is koud. Je zet de verwarming van 0 kW op ${heat} kW.`, { instellingen: { heat: 0 }, tijd: 20, dek: ['Geschatte actieradius'] }, { instellingen: { heat }, tijd: 20 },
      voorspel('Wat doet de actieradius?', c.bereik, d.bereik, 'De verwarming haalt ook energie uit de accu.', `Getest met het model: ${n(c.bereik, 0)} km wordt ${n(d.bereik, 0)} km.`)),
    som('vmbo', 'Waarom rijdt een elektrische auto in de stad verder dan op de snelweg?', { instellingen: { snelheid: 50 }, tijd: 20, dek: [] }, { instellingen: { snelheid: 120 }, tijd: 20 },
      keuze('Kies de beste reden.', 'Bij lage snelheid is de luchtweerstand veel kleiner', ['In de stad is de accu groter', 'In de stad rijdt de auto op benzine'],
        'Vergelijk Luchtweerstand bij 50 km/h en bij 120 km/h.', `Bij 50 km/h is de luchtweerstand ${n(m({ snelheid: 50 }).lucht, 0)} N, bij 120 km/h ${n(m({ snelheid: 120 }).lucht, 0)} N. Remmen in de stad levert ook energie terug.`)),
    som('vmbo', 'Lees het verbruik af in de meetwaarden.', { instellingen: { snelheid: v1 }, tijd: 20, dek: ['Geschatte actieradius'] }, null,
      getal('Er zit 30 kWh in de accu. Hoe ver kom je ongeveer?', 30 / a.per100 * 100, 'km', 'Per 100 km gebruik je het getal bij Constant verbruik. Deel 30 door dat getal en vermenigvuldig met 100.',
        `30 / ${n(a.per100, 1)} × 100 ≈ ${n(30 / a.per100 * 100, 0)} km.`, 0.03)),
    som('mbo', `Test bij ${v2} km/h. Gebruik de meetwaarden.`, { instellingen: { snelheid: v2 }, tijd: 20, dek: ['Luchtweerstand uit accu'] }, null,
      getal('Bereken het vermogen tegen de luchtweerstand in kW (P = F × v).', b.lucht * v2 / 3.6 / 1000, 'kW', 'Zet km/h om naar m/s (delen door 3,6). P = F × v geeft W.',
        `${n(b.lucht, 0)} N × ${n(v2 / 3.6, 1)} m/s ≈ ${n(b.lucht * v2 / 3.6 / 1000, 1)} kW aan de wielen. De accu levert iets meer door verliezen.`, 0.04)),
  ];
}

function hybride(rng) {
  const soc = kies(rng, [15, 18, 20]);
  const serie = rit('hybride', { type: 'serie', soc: 45 }, 22);
  const plugHoog = rit('hybride', { type: 'plugin', soc: 80 }, 22), plugLaag = rit('hybride', { type: 'plugin', soc }, 22);
  return [
    som('vmbo', 'De seriehybride rijdt. Kijk naar de pijlen in de doorsnede.', { instellingen: { type: 'serie' }, tijd: 22, dek: [] }, null,
      keuze('Wat drijft de wielen aan bij een seriehybride?', 'Alleen de elektromotor', ['Alleen de brandstofmotor', 'De remschijven'],
        'Volg de paarse pijl van de tank. Waar gaat de energie eerst heen?', 'De brandstofmotor drijft een generator aan. Alleen de elektromotor drijft de wielen aan.')),
    som('vmbo', 'De plug-inhybride vertrekt met een volle accu (80%).', { instellingen: { type: 'plugin', soc: 80 }, tijd: 22, dek: ['Chemisch brandstofvermogen'] }, null,
      keuze('Gebruikt hij nu brandstof?', plugHoog.fuelKW > 0.1 ? 'Ja' : 'Nee, hij rijdt elektrisch', [plugHoog.fuelKW > 0.1 ? 'Nee, hij rijdt elektrisch' : 'Ja', 'Alleen bij remmen'],
        'Een plug-in rijdt eerst elektrisch zolang de laadstand hoog genoeg is.', `Het model geeft ${n(plugHoog.fuelKW, 1)} kW brandstofvermogen.`)),
    som('vmbo', `De plug-inhybride vertrekt met maar ${soc}% in de accu.`, { instellingen: { type: 'plugin', soc: 80 }, tijd: 22, dek: ['Chemisch brandstofvermogen'] }, { instellingen: { type: 'plugin', soc }, tijd: 22 },
      voorspel('Wat doet het brandstofverbruik vergeleken met een volle accu?', plugHoog.fuelKW, plugLaag.fuelKW, 'Met een bijna lege accu moet de brandstofmotor het werk doen.',
        `Getest met het model: ${n(plugHoog.fuelKW, 1)} kW wordt ${n(plugLaag.fuelKW, 1)} kW brandstofvermogen.`)),
    som('vmbo', 'De parallelhybride rijdt op de snelweg. Kijk naar de pijlen in de doorsnede.', { instellingen: { type: 'parallel', route: 'snelweg' }, tijd: 60, dek: [] }, null,
      keuze('Wat kan de parallelhybride wat de seriehybride niet kan?', 'De brandstofmotor kan de wielen direct aandrijven', ['Hij laadt via de uitlaat', 'Hij rijdt zonder accu'],
        'Zoek een oranje pijl van de brandstofmotor naar de wielen.', 'Bij een parallelhybride heeft de brandstofmotor een mechanische verbinding met de wielen.')),
    som('mbo', 'De seriehybride rijdt. Gebruik de meetwaarden.', { instellingen: { type: 'serie' }, tijd: 22, dek: [] }, null,
      getal('Welk deel van het brandstofvermogen komt als elektriciteit uit de generator? Geef het in %.', serie.genKW / serie.fuelKW * 100, '%', 'Generator naar bus / chemisch brandstofvermogen × 100%.',
        `${n(serie.genKW, 1)} / ${n(serie.fuelKW, 1)} × 100% ≈ ${n(serie.genKW / serie.fuelKW * 100, 0)}%. De rest wordt warmte in de motor.`, 0.04)),
  ];
}

const maak = { aandrijving, accupakket, bms, regen, actieradius, hybride };
export function modelopgaven(id, rng = Math.random) {
  return maak[id] ? maak[id](rng) : [];
}
