/* Energiebronnen en opslag – rekenmodel en opgaven. Geen DOM; getest in bronnen/tests/energiebronnen.test.mjs.
   Afgeronde voorbeeldwaarden; de bronnen staan bij Voor de docent. */
import {komma, kies, hussel, keuze, getal} from '../../gedeeld/vraagbouw.js';
export {leesGetal, puntAanwijzing} from '../../gedeeld/nakijken.js';
export {komma, kloptStap} from '../../gedeeld/vraagbouw.js';
export const NIVEAUS = [{id: 'vmbo', naam: 'vmbo'}, {id: 'hv', naam: 'havo/vwo', extra: 'rekenen aan een stuwmeer met E = m · g · h'}];
export const vanaf = (nv, min) => nv === 'hv' || min !== 'hv';
const k = komma, hoofd = t => t.replace(/^./, q => q.toUpperCase()), punt = t => hoofd(t).replace(/\.?$/, '.');
/** Vanaf 10 000 met een spatie. */
export const n0 = x => Math.abs(x) < 9999.5 ? String(Math.round(x)) : String(Math.round(x)).replace(/\B(?=(\d{3})+$)/g, ' ');

/* ---------- bronnen ---------- */
/* keten: [voorwerp, energie die erin gaat]; aan het eind komt er altijd elektrische energie uit.
   co2 = g per kWh over de hele levensduur (middenwaarden IPCC 2014); op = de voorraad raakt op; stuur = levert op elk moment. */
export const BRON = {
  kolen: {naam: 'kolencentrale', De: 'Een kolencentrale', bron: 'steenkool', op: true, stuur: 'ja', co2: 820, soort: 'fossiel', keten: [['vuur', 'chemisch'], ['ketel', 'warmte'], ['turbine', 'beweging'], ['generator', 'beweging']]},
  gas: {naam: 'gascentrale', De: 'Een gascentrale', bron: 'aardgas', op: true, stuur: 'ja', co2: 490, soort: 'fossiel', keten: [['vuur', 'chemisch'], ['ketel', 'warmte'], ['turbine', 'beweging'], ['generator', 'beweging']]},
  kern: {naam: 'kerncentrale', De: 'Een kerncentrale', bron: 'uraan', op: true, stuur: 'ja', co2: 12, soort: 'kernenergie', keten: [['kernen', 'kernenergie'], ['ketel', 'warmte'], ['turbine', 'beweging'], ['generator', 'beweging']]},
  water: {naam: 'waterkrachtcentrale', De: 'Een waterkrachtcentrale', bron: 'water in een stuwmeer', op: false, stuur: 'ja, als het meer vol is', co2: 24, soort: 'hernieuwbaar', keten: [['stuwdam', 'zwaarte-energie'], ['turbine', 'beweging'], ['generator', 'beweging']]},
  wind: {naam: 'windturbine', De: 'Een windturbine', bron: 'wind', op: false, stuur: 'nee', co2: 11, soort: 'hernieuwbaar', keten: [['wieken', 'beweging'], ['generator', 'beweging']]},
  zon: {naam: 'zonnepaneel', De: 'Een zonnepaneel', bron: 'zonlicht', op: false, stuur: 'nee', co2: 48, soort: 'hernieuwbaar', keten: [['zonnecel', 'straling']]},
  cel: {naam: 'brandstofcel', De: 'Een brandstofcel', bron: 'waterstof', soort: 'opslag', keten: [['brandstofcel', 'chemisch']]}
};
export const VORM = {chemisch: 'chemische energie', warmte: 'warmte', beweging: 'bewegingsenergie', kernenergie: 'kernenergie', 'zwaarte-energie': 'zwaarte-energie', straling: 'stralingsenergie', elektrisch: 'elektrische energie'};
const ECHT = ['kolen', 'gas', 'kern', 'water', 'wind', 'zon'];

/* ---------- brandstof en dichtheid ---------- */
/* H = verbrandingswarmte in MJ per eenheid. */
export const BRANDSTOF = {aardgas: {naam: 'aardgas', H: 32, e: 'm³'}, benzine: {naam: 'benzine', H: 33, e: 'L'}, hout: {naam: 'hout', H: 16, e: 'kg'}, waterstof: {naam: 'waterstof', H: 120, e: 'kg'}};
/* kg = MJ per kg, l = MJ per liter. Waterstof per liter bij 700 bar. */
export const DRAGER = {
  lood: {naam: 'loodaccu', kg: .14, l: .36}, lithium: {naam: 'lithium-ion-accu', kg: .7, l: 1.8}, hout: {naam: 'droog hout', kg: 16, l: 10},
  benzine: {naam: 'benzine', kg: 44, l: 33}, waterstof: {naam: 'waterstof (700 bar)', kg: 120, l: 4.8}
};
/** Energie uit volledige splijting van 1 kg uraan-235, in MJ: 200 MeV per kern. */
export const URAAN = 200 * 1.602e-13 / (235 * 1.6605e-27) / 1e6;
export const verbranding = (H, hoeveel) => H * hoeveel;
/** Wat een auto aan boord moet hebben: 0,6 MJ per km aan de wielen. */
export const WIEL = .6, AUTO = {benzine: .25, lithium: .9, waterstof: .5};
export const meenemen = (id, km) => WIEL * km / AUTO[id] / DRAGER[id].kg;

/* ---------- accu ---------- */
export const tijd = (C, I) => C / I;               // Ah en A geeft uur
export const accuWh = (U, C) => U * C;             // V en Ah geeft Wh

/* ---------- opslag ---------- */
export const OPSLAG = {
  accu: {naam: 'accu', De: 'de accu', eta: .8, in: 'laden', uit: 'ontladen', kort: 'uren tot dagen'},
  meer: {naam: 'stuwmeer met pomp', De: 'het stuwmeer', eta: .8, in: 'de pomp', uit: 'de turbine', kort: 'dagen tot weken'},
  waterstof: {naam: 'waterstof', De: 'de waterstof', eta: .35, in: 'elektrolyse', uit: 'de brandstofcel', kort: 'maanden'}
};
export const G = {vmbo: 10, hv: 9.81};
/** Zwaarte-energie in kWh van m ton water op hoogte h. */
export const meerKWh = (ton, h, g = 9.81) => ton * 1000 * g * h / 3.6e6;

/* ---------- koelwater ---------- */
/** Restwarmte van de centrale in MW, en de grenzen voor de rivier: 3 °C warmer, hoogstens 28 °C. */
export const REST = 900, GRENS = {op: 3, max: 28};
/** Hoeveel graden de rivier warmer wordt bij een afvoer van q m³/s. */
export const opwarming = q => REST * 1e6 / (q * 1000 * 4180);
/** Hoeveel zuurstof er hoogstens in zoet water kan oplossen (mg/L) bij T °C. */
export const zuurstof = T => 14.652 - .41022 * T + .007991 * T ** 2 - .000077774 * T ** 3;
export const teWarm = (q, T) => opwarming(q) > GRENS.op || T + opwarming(q) > GRENS.max;

/* ---------- een dag met zonnepanelen ---------- */
/** Vermogen van de panelen (kW) op tijd t (uur); piek = grootste vermogen. */
export const zon = (t, piek) => t > 6 && t < 20 ? piek * Math.sin(Math.PI * (t - 6) / 14) ** 1.6 : 0;
/** Verbruik van een huis (kW): dag en nacht iets, met een piek in de ochtend en avond. */
export const gebruik = t => .25 + .45 * Math.exp(-(((t - 7.5) / 1.1) ** 2)) + 1.1 * Math.exp(-(((t - 19) / 1.9) ** 2));
/** Een dag met een thuisaccu van cap kWh; de accu begint zo vol als hij eindigt. eigen = deel van het verbruik uit eigen zon. */
export function dag(piek, cap) {
  const dt = .1, n = 240; let v = 0, rij = [], net = 0, tot = 0;
  for (let d = 0; d < 6; d++) { rij = []; net = 0; tot = 0; for (let i = 0; i < n; i++) { const t = i * dt, z = zon(t, piek), g = gebruik(t); let over = (z - g) * dt, koop = 0;
    if (over >= 0) v = Math.min(cap, v + over); else { const uit = Math.min(v, -over); v -= uit; koop = -over - uit; }
    net += koop; tot += g * dt; rij.push({t, zon: z, gebruik: g, vol: v, net: koop / dt}); } }
  return {rij, net, tot, eigen: 1 - net / tot};
}

/* ---------- leerpad ---------- */
/* Tussenstappen die bij Zelfstandig vervallen; zie gedeeld/oefensteun.js. */
export const TUSSEN = [/\|Bereken de chemische energie/, /\|Reken de capaciteit om/, /\|Welke formule/, /\|Bereken de energie in/, /\|Hoeveel energie zit er in de waterstof/, /\|Bereken de zwaarte-energie/];
export const LEVELS = [
  {id: 'soort', titel: 'Bronnen sorteren', ex: 'raakt het op?', desc: 'Fossiel, hernieuwbaar of kernenergie?'},
  {id: 'keten', titel: 'Van bron naar stroom', ex: 'warmte → beweging → stroom', desc: 'Welke energie gaat waarheen?'},
  {id: 'brandstof', titel: 'Verbrandingswarmte', ex: '3 m³ gas = … MJ', desc: 'Hoeveel energie zit er in een brandstof?'},
  {id: 'capaciteit', titel: 'Hoelang doet een accu het?', ex: 'C = I · t', desc: 'Reken met ampère-uur.'},
  {id: 'wattuur', titel: 'Energie in een accu', ex: 'E = U · C', desc: 'Reken met wattuur en kilowattuur.'},
  {id: 'dichtheid', titel: 'Energiedichtheid', ex: 'MJ per kg', desc: 'Hoe zwaar of groot is de voorraad?'},
  {id: 'opslag', titel: 'Verlies bij opslag', ex: '10 kWh erin, … eruit', desc: 'Vergelijk accu, stuwmeer en waterstof.'},
  {id: 'kiezen', titel: 'Een bron kiezen', ex: 'wat past waar?', desc: 'Weeg voordelen en nadelen af.'},
  {id: 'milieu', titel: 'Warm water in de rivier', ex: 'koelwater en vissen', desc: 'Wat doet een centrale met het water?'},
  {id: 'meer', titel: 'Rekenen aan een stuwmeer', ex: 'E = m · g · h', desc: 'Energie opslaan met hoogte.', min: 'hv'}
];
export const levelsVoor = nv => LEVELS.filter(l => vanaf(nv, l.min));
const VORMEN = Object.keys(VORM).filter(v => v !== 'elektrisch').map(v => VORM[v]);
const MAKERS = {
  soort(nv, r) {
    if (r() < .6) { const id = kies(ECHT, r), B = BRON[id]; return {tag: B.naam, prompt: `${B.De} werkt op ${B.bron}.`, beeld: {scene: 'keten', id}, samen: `${hoofd(B.bron)}: ${B.op ? 'de voorraad raakt op' : 'raakt niet op'}. ${B.soort === 'fossiel' ? 'Bij het verbranden komt CO₂ vrij.' : 'Bij het maken van de stroom komt geen CO₂ vrij.'}`, stappen: [
      keuze('Raakt deze energiebron op?', B.op ? 'ja, er is een voorraad in de grond' : 'nee, hij wordt steeds aangevuld', ['ja, er is een voorraad in de grond', 'nee, hij wordt steeds aangevuld'], r, {hint: 'Zon, wind en regen komen steeds terug. Stoffen uit de grond niet.'}),
      keuze('Bij welke soort hoort hij?', B.soort, ['fossiel', 'hernieuwbaar', 'kernenergie'], r, {hint: 'Fossiel: ontstaan uit resten van planten en dieren. Hernieuwbaar: wordt steeds aangevuld.'}),
      keuze('Komt er CO₂ vrij terwijl hij stroom maakt?', B.soort === 'fossiel' ? 'ja' : 'nee', ['ja', 'nee'], r, {hint: 'CO₂ ontstaat als je een brandstof met koolstof verbrandt.'})]}; }
    const [v, goed, fout, hint, beeld, samen] = kies([
      ['Welk rijtje heeft alleen hernieuwbare bronnen?', 'zon, wind, waterkracht', ['zon, wind, aardgas', 'waterkracht, uraan, wind'], 'Zoek in elk rijtje iets dat uit de grond komt.', {scene: 'keten', id: 'wind'}, 'Zon, wind en waterkracht worden steeds aangevuld.'],
      ['Een windturbine maakt geen CO₂ als hij draait. Toch staat er in de grafiek een kleine staaf. Hoe kan dat?', 'Bij het maken en plaatsen komt CO₂ vrij.', ['De wind bevat CO₂.', 'De wieken verbranden een beetje lucht.'], 'Denk aan het staal en het beton.', {scene: 'staven', wat: 'co2', wijs: 'wind'}, 'De grafiek telt de hele levensduur mee: bouwen, gebruiken en opruimen.'],
      ['Waarom is waterstof geen energiebron?', 'Je moet waterstof eerst zelf maken. Dat kost energie.', ['Waterstof kan niet branden.', 'Waterstof raakt nooit op.'], 'Waar vind je waterstof in de natuur? Bijna altijd vast aan andere stoffen, zoals in water.', {scene: 'keten', id: 'cel'}, 'Waterstof is een manier om energie op te slaan en te vervoeren.'],
      ['Welke centrale maakt afval dat duizenden jaren straling geeft?', 'de kerncentrale', ['de kolencentrale', 'de waterkrachtcentrale'], 'Kijk bij welke centrale atoomkernen worden gespleten.', {scene: 'tabel'}, 'Een kerncentrale maakt weinig CO₂, maar wel radioactief afval.']], r);
    return {tag: 'bronnen', prompt: v, beeld, samen, stappen: [keuze('Kies het beste antwoord.', goed, fout, r, {hint})]};
  },
  keten(nv, r) {
    const id = kies([...ECHT, 'cel'], r), B = BRON[id], K = B.keten;
    if (K.length === 1) return {tag: B.naam, prompt: `${B.De} maakt stroom uit ${B.bron}. Welke omzetting is dat?`, beeld: {scene: 'keten', id, geheim: [0]}, samen: `${hoofd(VORM[K[0][1]])} wordt meteen elektrische energie. Er is geen generator nodig.`, stappen: [
      keuze('Welke energie gaat erin?', VORM[K[0][1]], VORMEN.filter(v => v !== VORM[K[0][1]]).slice(0, 3), r, {hint: id === 'zon' ? 'Wat komt er van de zon naar het paneel?' : 'In een stof zoals waterstof zit energie die vrijkomt bij een reactie.', toon: {geheim: []}}),
      keuze('Is er een generator nodig?', 'nee', ['ja', 'nee'], r, {hint: 'Draait er iets rond?'})]};
    const i = Math.floor(r() * K.length), st = [keuze(`Welke energie gaat ${{vuur: 'de brander', kernen: 'de reactor', ketel: 'het water in de ketel', turbine: 'de turbine', generator: 'de generator', stuwdam: 'het water in de buis omlaag', wieken: 'de wieken'}[K[i][0]]} in?`, VORM[K[i][1]], VORMEN.filter(v => v !== VORM[K[i][1]] && !(id === 'kern' && v === 'chemische energie')).slice(0, 3), r, {hint: {chemisch: 'De energie zit in de brandstof zelf.', warmte: 'Het vuur of de reactor maakt iets heet.', beweging: 'Er stroomt of draait iets.', kernenergie: 'De energie zit in de atoomkernen.', 'zwaarte-energie': 'Het water ligt hoog.'}[K[i][1]], toon: {geheim: []}})];
    st.push(keuze('Welk onderdeel maakt de elektrische energie?', 'de generator', ['de generator', id === 'wind' ? 'de mast' : 'de turbine', id === 'water' ? 'het stuwmeer' : id === 'wind' ? 'de wieken' : 'de ketel'], r, {hint: 'Daarin draait een magneet bij een spoel.', toon: {wijs: K.length - 1}}));
    return {tag: B.naam, prompt: `Volg de energie in een ${B.naam}. Eén vakje is leeg.`, beeld: {scene: 'keten', id, geheim: [i]}, samen: `${K.map(q => VORM[q[1]]).filter((v, j, a) => v !== a[j - 1]).join(' → ')} → elektrische energie.`, stappen: st};
  },
  brandstof(nv, r) {
    const id = kies(Object.keys(BRANDSTOF), r), B = BRANDSTOF[id], n = kies({'m³': [2, 3, 5, 8], L: [2, 5, 10, 40], kg: id === 'hout' ? [2, 3, 5, 10] : [2, 3, 5]}[B.e], r), E = verbranding(B.H, n), eta = kies([25, 40, 50], r);
    const s = {tag: B.naam, beeld: {scene: 'brandstof', id, n, geheim: true}};
    if (r() < .5) return {...s, prompt: `De verbrandingswarmte van ${B.naam} is ${B.H} MJ per ${B.e}. Je verbrandt ${k(n)} ${B.e}. Hoeveel warmte ontstaat er?`, samen: `E = ${B.H} · ${k(n)} = ${n0(E)} MJ.`, stappen: [getal('Bereken de warmte.', E, 'MJ', `Elke ${B.e} geeft ${B.H} MJ.`, {geheim: false}, [[B.H / n, 'Je hebt gedeeld. Meer brandstof geeft meer warmte.'], [B.H + n, 'Vermenigvuldig de twee getallen.']])]};
    return {...s, prompt: `Een generator maakt stroom door ${B.naam} te verbranden. Hij gebruikt ${k(n)} ${B.e}. De verbrandingswarmte is ${B.H} MJ per ${B.e}. Het rendement is ${eta} %. Hoeveel elektrische energie levert hij?`, samen: `E = ${B.H} · ${k(n)} = ${n0(E)} MJ. Daarvan wordt ${eta} % stroom: ${k(E * eta / 100)} MJ. De rest is warmte.`, stappen: [
      getal('Bereken de chemische energie.', E, 'MJ', `Elke ${B.e} geeft ${B.H} MJ.`, {geheim: false}, [[B.H / n, 'Je hebt gedeeld. Meer brandstof geeft meer energie.']]), getal('Bereken de elektrische energie.', E * eta / 100, 'MJ', `Neem ${eta} % van de chemische energie.`, {eta}, [[E * (100 - eta) / 100, 'Dat is het deel dat warmte wordt.'], [E * 100 / eta, 'Er komt nooit meer uit dan erin gaat.']])]};
  },
  capaciteit(nv, r) {
    const [wat, C, I, m] = kies([['een fietsaccu', 12, 3], ['een fietsaccu', 14, 4], ['een oplaadbare batterij in een zaklamp', 2.4, .3, 1], ['een telefoonaccu', 4.5, .5, 1], ['een autoaccu', 60, 5], ['een batterij in een speelgoedauto', 2, .8, 1], ['een powerbank', 10, 2, 1]], r), t = tijd(C, I), u = r(), B = {scene: 'accu', C, I};
    if (u < .5) return {tag: 'gebruikstijd', prompt: `Op ${wat} staat ${m ? `${n0(C * 1000)} mAh` : `${k(C)} Ah`}. Er loopt een stroom van ${m && I < 1 ? `${n0(I * 1000)} mA` : `${k(I)} A`}. Hoelang duurt het tot hij leeg is?`, beeld: {...B, geheim: 't'}, samen: `t = C/I = ${k(C)}/${k(I)} = ${k(t)} uur.`, stappen: [
      ...(m ? [getal('Reken de capaciteit om naar Ah.', C, 'Ah', '1000 mAh = 1 Ah.', {}, [[C * 1e6, 'Deel door 1000.']], {tol: .001})] : []),
      keuze('Welke formule gebruik je?', 't = C/I', ['t = C · I', 't = I/C'], r, {hint: 'Capaciteit is stroom keer tijd: C = I · t.'}), getal('Bereken de tijd.', t, 'uur', 'Vul C in Ah en I in A in.', {geheim: ''}, [[C * I, 'Je hebt vermenigvuldigd. Een grotere stroom maakt de accu juist sneller leeg.'], [I / C, 'Je hebt omgekeerd gedeeld.']])]};
    if (u < .8) return {tag: 'capaciteit', prompt: `${hoofd(wat)} levert ${k(t)} uur lang een stroom van ${k(I)} A. Dan is hij leeg. Bereken de capaciteit.`, beeld: {...B, geheim: 'C'}, samen: `C = I · t = ${k(I)} · ${k(t)} = ${k(C)} Ah.`, stappen: [getal('Bereken de capaciteit.', C, 'Ah', 'C = I · t', {geheim: ''}, [[I / t, 'Vermenigvuldig stroom en tijd.'], [t / I, 'Vermenigvuldig stroom en tijd.']])]};
    return {tag: 'meer stroom', prompt: 'Je zet je elektrische fiets op een hogere stand. De stroom uit de accu wordt twee keer zo groot. Wat gebeurt er met de tijd tot de accu leeg is?', beeld: {scene: 'accu', C: 12, I: 6}, samen: 'De capaciteit blijft gelijk. Twee keer zoveel stroom betekent de helft van de tijd.', stappen: [keuze('Kies het goede antwoord.', 'Die wordt twee keer zo kort.', ['Die wordt twee keer zo lang.', 'Die blijft gelijk.'], r, {hint: 'In de accu zit een vaste hoeveelheid lading.'})]};
  },
  wattuur(nv, r) {
    const [wat, U, C, P, ding] = kies([['een fietsaccu', 36, 14, 126, 'de motor'], ['een fietsaccu', 48, 10, 120, 'de motor'], ['een laptopaccu', 12, 5, 20, 'de laptop'], ['een autoaccu', 12, 60, 90, 'de koelbox'], ['een accu van een camper', 12, 100, 60, 'de koelkast']], r), E = accuWh(U, C);
    const st = [getal('Bereken de energie in de accu.', E, 'Wh', 'E = U · C', {geheim: ''}, [[C / U, 'Vermenigvuldig spanning en capaciteit.'], [U / C, 'Vermenigvuldig spanning en capaciteit.'], [E / 1000, 'Dat is in kWh.']])];
    if (r() < .5) return {tag: 'hoelang?', prompt: `Op ${wat} staat ${U} V en ${C} Ah. Een apparaat gebruikt ${P} W: ${ding}. Hoelang werkt het op een volle accu?`, beeld: {scene: 'accu', C, I: P / U, U, geheim: 'E'}, samen: `E = ${U} · ${C} = ${n0(E)} Wh. t = ${n0(E)}/${P} = ${k(E / P)} uur.`, stappen: [...st, getal('Bereken de tijd.', E / P, 'uur', 'E = P · t, dus t = E/P. Wh gedeeld door W geeft uur.', {}, [[P / E, 'Je hebt omgekeerd gedeeld.'], [E * P, 'Deel de energie door het vermogen.']])]};
    return {tag: 'naar kWh', prompt: `Op ${wat} staat ${U} V en ${C} Ah. Hoeveel kilowattuur zit er in een volle accu?`, beeld: {scene: 'accu', C, I: P / U, U, geheim: 'E'}, samen: `E = ${U} · ${C} = ${n0(E)} Wh = ${k(E / 1000)} kWh.`, stappen: [...st, {...getal('Reken om naar kWh.', E / 1000, 'kWh', '1000 Wh = 1 kWh.', {}, [[E * 1000, 'Deel door 1000.']]), kort: 'Hoeveel kilowattuur zit er in de volle accu?'}]};
  },
  dichtheid(nv, r) {
    const t = r(); if (t < .4) { const id = kies(['lithium', 'hout', 'benzine', 'waterstof'], r), D = DRAGER[id], E = kies([210, 420, 840], r), m = E / D.kg, naam = D.naam.replace(' (700 bar)', ''); return {tag: naam, prompt: `Je hebt ${E} MJ energie nodig. De energiedichtheid van ${id === 'lithium' ? 'een lithium-ion-accu' : naam} is ${k(D.kg)} MJ/kg. Hoeveel kilogram heb je nodig?`, beeld: {scene: 'staven', wat: 'kg', wijs: id}, samen: `m = ${E}/${k(D.kg)} = ${k(m)} kg.`, stappen: [getal('Bereken de massa.', m, 'kg', `In elke kilogram zit ${k(D.kg)} MJ. Hoe vaak past dat in ${E} MJ?`, {}, [[E * D.kg, 'Je hebt vermenigvuldigd. Deel de energie door de energiedichtheid.'], [D.kg / E, 'Je hebt omgekeerd gedeeld.']])]}; }
    if (t < .7) { const a = hussel(Object.keys(DRAGER), r).slice(0, 3), w = r() < .5 ? 'kg' : 'l', b = a.reduce((p, q) => DRAGER[q][w] > DRAGER[p][w] ? q : p); return {tag: w === 'kg' ? 'per kilogram' : 'per liter', prompt: `Vergelijk de energiedichtheid per ${w === 'kg' ? 'kilogram' : 'liter'} in de grafiek. ${w === 'kg' ? 'Welke voorraad is het lichtst bij evenveel energie' : 'Welke voorraad is het kleinst bij evenveel energie'}: ${a.map(q => DRAGER[q].naam).join(', ')}?`, beeld: {scene: 'staven', wat: w}, samen: `${hoofd(DRAGER[b].naam)} heeft hier de meeste energie per ${w === 'kg' ? 'kilogram' : 'liter'}: ${k(DRAGER[b][w])} MJ.`, stappen: [keuze('Kies de goede.', DRAGER[b].naam, a.map(q => DRAGER[q].naam), r, {hint: 'Hoe langer de staaf, hoe minder je nodig hebt.'})]}; }
    const [v, goed, fout, hint, beeld] = kies([
      ['Waterstof heeft heel veel energie per kilogram. Waarom is een tank voor waterstof toch groot?', 'Waterstof heeft weinig energie per liter.', ['Waterstof is een heel zwaar gas.', 'Waterstof geeft weinig warmte.'], 'Vergelijk de grafiek per kilogram met de grafiek per liter.', {scene: 'staven', wat: 'l', wijs: 'waterstof'}],
      ['Waarom vliegen grote vliegtuigen nog niet op accu’s?', 'De accu’s zouden veel te zwaar worden.', ['Accu’s werken niet in de lucht.', 'Een accu levert geen vermogen.'], 'Kijk naar de energie per kilogram.', {scene: 'staven', wat: 'kg', wijs: 'lithium'}],
      ['Uit 1 kg uraan-235 komt ongeveer 80 miljoen MJ. Uit 1 kg steenkool ongeveer 30 MJ. Wat merk je daarvan bij een kerncentrale?', 'Er is maar heel weinig brandstof nodig.', ['Er is juist veel meer brandstof nodig.', 'De centrale heeft geen turbine nodig.'], 'Hoge energiedichtheid betekent: veel energie in weinig stof.', {scene: 'keten', id: 'kern'}]], r);
    return {tag: 'uitleggen', prompt: v, beeld, samen: punt(goed), stappen: [keuze('Kies de beste uitleg.', goed, fout, r, {hint})]};
  },
  opslag(nv, r) {
    const id = kies(Object.keys(OPSLAG), r), S = OPSLAG[id], Ein = kies([5, 10, 20, 40], r), t = r();
    if (t < .4) return {tag: S.naam, prompt: `Je slaat ${Ein} kWh op met ${S.naam === 'waterstof' ? 'waterstof' : `een ${S.naam}`}. Het rendement van opslaan en weer terughalen is ${Math.round(S.eta * 100)} %. Hoeveel krijg je terug?`, beeld: {scene: 'opslag', id, geheim: true}, samen: `${k(S.eta)} · ${Ein} = ${k(S.eta * Ein)} kWh. De andere ${k(Ein - S.eta * Ein)} kWh is warmte geworden.`, stappen: [
      getal('Bereken de energie die je terugkrijgt.', S.eta * Ein, 'kWh', `Neem ${Math.round(S.eta * 100)} % van ${Ein} kWh.`, {geheim: false}, [[Ein * (1 - S.eta), 'Dat is het deel dat je kwijt bent.'], [Ein / S.eta, 'Je krijgt nooit meer terug dan je erin stopt.']]), getal('Hoeveel is er warmte geworden?', Ein * (1 - S.eta), 'kWh', 'Trek af van wat je erin stopte.', {})]};
    if (t < .7) { const a = kies([70, 75, 80], r), b = kies([50, 60], r), uit = Ein * a * b / 1e4; return {tag: 'twee stappen', prompt: `Met ${Ein} kWh stroom maak je waterstof. Het rendement van de elektrolyse is ${a} %. Later maakt een brandstofcel er weer stroom van, met een rendement van ${b} %. Hoeveel stroom krijg je terug?`, beeld: {scene: 'opslag', id: 'waterstof', geheim: true}, samen: `${Ein} · ${k(a / 100)} · ${k(b / 100)} = ${k(uit)} kWh. Dat is ${k(a * b / 100)} % van het begin.`, stappen: [
      getal('Hoeveel energie zit er in de waterstof?', Ein * a / 100, 'kWh', `Neem ${a} % van ${Ein} kWh.`, {}, [[Ein * (100 - a) / 100, 'Dat is het verlies.']]), getal('Hoeveel stroom komt er uit de brandstofcel?', uit, 'kWh', `Neem ${b} % van wat er in de waterstof zit.`, {}, [[Ein * b / 100, 'Reken verder met de energie in de waterstof.'], [Ein * (a + b - 100) / 100, 'Je mag de procenten niet aftrekken. Reken stap voor stap.']])]}; }
    const [v, goed, fout, hint, beeld] = kies([
      ['Waarom is opslag nodig bij veel zonnepanelen?', '’s Nachts is er geen zon, maar wel verbruik.', ['Zonnepanelen werken alleen met een accu.', 'Stroom uit zon is te zwak.'], 'Vergelijk de gele en de donkere lijn.', {scene: 'dag', piek: 3, cap: 0}],
      ['Je wilt zonnestroom van de zomer bewaren voor de winter. Wat past het best?', 'waterstof', ['een thuisaccu', 'een powerbank'], 'Je hebt heel veel opslag nodig, voor maanden.', {scene: 'opslag', id: 'waterstof'}],
      ['Wat gebeurt er bij elektrolyse van water?', 'Stroom splitst water in waterstof en zuurstof.', ['Waterstof en zuurstof worden samen water.', 'Water wordt verwarmd tot stoom.'], 'Lyse betekent losmaken.', {scene: 'opslag', id: 'waterstof'}]], r);
    return {tag: 'opslaan', prompt: v, beeld, samen: punt(goed), stappen: [keuze('Kies het beste antwoord.', goed, fout, r, {hint})]};
  },
  milieu(nv, r) {
    if (r() < .5) { const [T, q] = kies([[12, 200], [18, 60], [20, 150], [24, 50], [26, 80], [27, 100], [22, 300], [15, 45]], r), na = +(T + opwarming(q)).toFixed(1), d = +(na - T).toFixed(1), mis = teWarm(q, T); return {tag: 'temperatuur', prompt: `Voor de centrale is de rivier ${k(T)} °C. Na de centrale is de rivier ${k(na)} °C. De regel is: hoogstens 3 °C warmer en nooit boven 28 °C.`, beeld: {scene: 'koelwater', q, T, geheim: true}, samen: `${k(na)} − ${k(T)} = ${k(d)} °C warmer. ${mis ? `Dat mag niet: ${d > 3 ? 'het is meer dan 3 °C' : 'de rivier komt boven 28 °C'}.` : 'Dat blijft binnen de regel.'}`, stappen: [
      getal('Hoeveel graden wordt de rivier warmer?', d, '°C', 'Trek de twee temperaturen van elkaar af.', {}, [[na + T, 'Trek af, tel niet op.']]), keuze('Mag de centrale zo doorgaan?', mis ? 'nee, minder stroom maken of anders koelen' : 'ja, dit blijft binnen de regel', ['ja, dit blijft binnen de regel', 'nee, minder stroom maken of anders koelen'], r, {hint: 'Kijk naar allebei de grenzen: 3 °C erbij en 28 °C als hoogste temperatuur.', toon: {geheim: false}})]}; }
    const [v, goed, fout, hint, samen] = kies([
      ['Wat is thermische verontreiniging?', 'Water wordt te warm door koelwater dat terugkomt.', ['Er komt giftige stof in het water.', 'Er komt rook uit de schoorsteen.'], 'Thermisch heeft met temperatuur te maken.', 'Het water zelf is schoon, maar te warm. Ook dat is schadelijk voor de natuur.'],
      ['Waarom is warm water slecht voor vissen?', 'In warm water zit minder zuurstof.', ['In warm water zit geen zout.', 'Warm water is zwaarder dan koud water.'], 'Vissen halen iets uit het water dat jij uit de lucht haalt.', 'Hoe warmer het water, hoe minder zuurstof erin kan oplossen.'],
      ['Waarom heeft een gascentrale koelwater nodig?', 'De stoom moet weer water worden.', ['Het vuur moet worden geblust.', 'De generator werkt op rivierwater.'], 'Wat komt er uit de turbine en moet terug naar de ketel?', 'Na de turbine koelt de stoom af tot water. Dat gaat terug naar de ketel.'],
      ['Wat helpt om de rivier minder op te warmen?', 'een koeltoren gebruiken', ['een hogere schoorsteen bouwen', 'meer steenkool verbranden'], 'De warmte moet dan ergens anders heen dan naar de rivier.', 'Een koeltoren geeft de warmte vooral aan de lucht.'],
      ['In een warme, droge zomer moet een centrale soms minder stroom maken. Hoe komt dat?', 'De rivier is al warm en er stroomt weinig water.', ['De brandstof is dan te droog.', 'Er is dan te veel wind.'], 'Dezelfde warmte komt dan in minder water terecht.', 'Weinig water wordt sneller warm. Dan komt de rivier boven de grens.'],
      ['Welke bron geeft géén warm koelwater?', 'wind', ['kernenergie', 'steenkool'], 'Zoek de bron zonder stoom.', 'Een windturbine heeft geen stoom en dus geen koelwater.']], r);
    return {tag: 'koelwater', prompt: v, beeld: {scene: 'koelwater', q: 80, T: 22, geheim: true}, samen, stappen: [keuze('Kies het beste antwoord.', goed, fout, r, {hint, toon: {geheim: false}})]};
  },
  kiezen(nv, r) {
    if (r() < .4) { const [a, b] = hussel(ECHT, r).sort((p, q) => BRON[p].co2 - BRON[q].co2).filter((x, i) => i === 0 || i > 3).slice(0, 2), x = BRON[a], y = BRON[b], v = y.co2 / x.co2, B = {scene: 'staven', wat: 'co2'}; return {tag: 'CO₂ vergelijken', prompt: `Een huis gebruikt 2000 kWh per jaar. Vergelijk stroom uit een ${y.naam} (${y.co2} g CO₂ per kWh) met stroom uit een ${x.naam} (${x.co2} g per kWh).`, beeld: B, samen: `${n0(y.co2 * 2)} kg tegen ${n0(x.co2 * 2)} kg. De ${y.naam} geeft ${k(v)} keer zoveel CO₂.`, stappen: [
      getal(`Hoeveel kg CO₂ per jaar hoort bij de ${y.naam}?`, y.co2 * 2, 'kg', `${y.co2} g · 2000. Deel daarna door 1000.`, {wijs: b}, [[y.co2 * 2000, 'Dat is in gram.']]), getal(`En bij de ${x.naam}?`, x.co2 * 2, 'kg', 'Reken op dezelfde manier.', {wijs: a}, [[x.co2 * 2000, 'Dat is in gram.']])]}; }
    const [v, goed, fout, hint, samen, beeld] = kies([
      ['Een ziekenhuis wil noodstroom, ook als het netwerk uitvalt en het windstil is. Wat past het best?', 'een generator op diesel of een grote accu', ['alleen zonnepanelen', 'alleen een windturbine'], 'Noodstroom moet er op elk moment zijn.', 'Zon en wind leveren niet op elk moment.'],
      ['Een land heeft hoge bergen en veel regen. Welke bron ligt voor de hand?', 'waterkracht', ['wind op zee', 'aardgas'], 'Water dat hoog ligt, heeft zwaarte-energie.', 'Noorwegen haalt bijna al zijn stroom uit waterkracht.'],
      ['Een land wil weinig CO₂ en stroom op elk moment, maar heeft geen bergen. Welk nadeel hoort bij een kerncentrale?', 'Er ontstaat radioactief afval.', ['Hij werkt alleen overdag.', 'Er komt veel CO₂ vrij bij het splijten.'], 'Kijk in de tabel.', 'Weinig CO₂ en altijd stroom, maar wel radioactief afval.'],
      ['Je hangt een meetkastje op in een weiland zonder stopcontact. Het moet jaren werken. Wat kies je?', 'een zonnepaneeltje met een accu', ['een benzinegenerator', 'alleen een zonnepaneeltje'], 'Ook in het donker moet het kastje meten.', 'Het paneel laadt de accu. De accu levert stroom in het donker.'],
      ['Op een windstille winteravond is er veel stroom nodig. Welke twee bronnen leveren dan weinig?', 'zon en wind', ['gas en kernenergie', 'waterkracht en gas'], 'Het is donker en het waait niet.', 'Daarom heb je dan opslag of een andere centrale nodig.', {scene: 'dag', piek: 1, cap: 0}]], r);
    return {tag: 'wat past?', prompt: v, beeld: beeld || {scene: 'tabel'}, samen, stappen: [keuze('Kies het beste antwoord.', goed, fout, r, {hint})]};
  },
  meer(nv, r) {
    const ton = kies([500, 2000, 5000, 20000], r), h = kies([50, 120, 300], r), E = meerKWh(ton, h), eta = kies([75, 80, 85], r);
    if (r() < .5) return {tag: 'energie in het meer', prompt: `In een hoog meer ligt ${n0(ton)} ton water. Het ligt ${h} m boven de turbine. Bereken de zwaarte-energie in kWh.`, beeld: {scene: 'stuwmeer', ton, h, geheim: true}, samen: `E = m·g·h = ${k(E * 3.6 / 1000)}·10⁹ J = ${n0(E)} kWh.`, stappen: [
      getal('Bereken de energie in megajoule.', E * 3.6, 'MJ', 'E = m · g · h met m in kg. 1 ton = 1000 kg. Deel de joules door een miljoen.', {}, [[E * 3.6 / 1000, 'Reken ton om naar kg.'], [E * 3.6e6, 'Dat is in joule.'], [E * 3.6 / 9.81, 'Vermenigvuldig ook met g.']]), {...getal('Reken om naar kWh.', E, 'kWh', '1 kWh = 3,6 MJ.', {geheim: false}, [[E * 3.6 * 3.6, 'Deel door 3,6.']]), kort: 'Bereken de zwaarte-energie in kWh.'}]};
    return {tag: 'stroom terug', prompt: `Een stuwmeer geeft ${n0(ton)} ton water dat ${h} m omlaag valt. De turbine en generator hebben samen een rendement van ${eta} %. Hoeveel elektrische energie levert dat?`, beeld: {scene: 'stuwmeer', ton, h, geheim: true}, samen: `${k(eta / 100)} · ${n0(E)} = ${n0(E * eta / 100)} kWh.`, stappen: [
      getal('Bereken de zwaarte-energie in kWh.', E, 'kWh', 'E = m · g · h in joule. Deel door 3,6 miljoen.', {geheim: false}, [[E * 3.6, 'Dat is in megajoule.'], [E / 1000, 'Reken ton om naar kg.']]), getal('Bereken de elektrische energie.', E * eta / 100, 'kWh', `Neem ${eta} %.`, {}, [[E * 100 / eta, 'Er komt nooit meer uit dan erin gaat.']])]};
  }
};
export const maakVraag = (level, nv, r = Math.random) => MAKERS[level](nv, r);
