/* =====================================================================
   Materialen (havo/vwo) – het model
   Materiaalklassen, structuur en eigenschappen, een materiaalkaart
   (dichtheid tegen elasticiteitsmodulus) en composieten met de mengregel.
   Waarden zijn typische waarden bij kamertemperatuur, afgerond; echte
   materialen variëren per soort en bewerking.
   ===================================================================== */

export const kies = a => a[Math.floor(Math.random() * a.length)];
export const hussel = a => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
export const tussen = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
export const rond = (x, d) => Math.round(x * 10 ** d) / 10 ** d;
export const komma = (x, d = 1) => rond(x, d).toFixed(d).replace('.', ',');

/* Klassen: structuur en waarom de eigenschappen zo zijn */
export const KLASSEN = {
  metaal: {naam: 'metaal', kleur: '#475569', bouw: 'metaalrooster: positieve atoomresten in een zee van vrije elektronen',
    eig: ['geleidt stroom en warmte', 'vervormbaar (de lagen atoomresten kunnen langs elkaar schuiven)', 'meestal hoge dichtheid'],
    waarom: {geleiding: 'vrije elektronen kunnen bewegen', vervormbaar: 'de metaalbinding werkt in alle richtingen; lagen schuiven zonder te breken'}},
  keramiek: {naam: 'keramiek', kleur: '#b45309', bouw: 'ionrooster of atoomrooster (covalent netwerk), vaak oxiden, carbiden of silicaten',
    eig: ['heel hoog smeltpunt', 'hard en stijf', 'bros: breekt in plaats van te buigen', 'isoleert'],
    waarom: {bros: 'bij verschuiven komen gelijke ladingen naast elkaar, of moeten sterke atoombindingen breken: het materiaal scheurt', smeltpunt: 'veel sterke ion- of atoombindingen in het hele rooster'}},
  thermoplast: {naam: 'thermoplast', kleur: '#2563eb', bouw: 'lange ketenmoleculen zonder dwarsverbindingen',
    eig: ['wordt zacht bij verwarmen', 'lichte stof', 'opnieuw te vormen en te recyclen'],
    waarom: {zacht: 'tussen de ketens werken alleen vanderwaalskrachten of waterstofbruggen'}},
  thermoharder: {naam: 'thermoharder', kleur: '#7c3aed', bouw: 'netwerkpolymeer met veel dwarsverbindingen',
    eig: ['wordt niet zacht bij verwarmen, ontleedt', 'hard en stijf', 'niet om te smelten of te recyclen'],
    waarom: {nietzacht: 'de ketens zijn met atoombindingen aan elkaar vastgemaakt'}},
  elastomeer: {naam: 'elastomeer', kleur: '#16a34a', bouw: 'ketens met een paar dwarsverbindingen',
    eig: ['heel rekbaar en veert terug', 'lage stijfheid'],
    waarom: {rek: 'de ketens strekken zich bij trekken; de dwarsverbindingen trekken ze terug'}},
  composiet: {naam: 'composiet', kleur: '#be185d', bouw: 'twee materialen samen: sterke vezels (of staven) in een bindmiddel (matrix)',
    eig: ['combineert eigenschappen: stijf én licht', 'eigenschappen hangen af van de richting van de vezels', 'lastig te recyclen'],
    waarom: {combinatie: 'de vezels dragen de kracht, de matrix houdt de vezels op hun plek en verdeelt de kracht'}},
};

/* Materialen. rho = dichtheid (g/cm³), E = elasticiteitsmodulus (GPa), T = smelt- of gebruikstemperatuur (°C),
   geleidt = elektrische stroom, bros = breekt zonder te vervormen */
export const MATERIALEN = [
  {id: 'staal', naam: 'staal', klasse: 'metaal', rho: 7.8, E: 210, T: 1500, geleidt: true, bros: false, toepassing: 'bruggen, gereedschap'},
  {id: 'aluminium', naam: 'aluminium', klasse: 'metaal', rho: 2.7, E: 70, T: 660, geleidt: true, bros: false, toepassing: 'blikjes, fietsframes'},
  {id: 'koper', naam: 'koper', klasse: 'metaal', rho: 8.96, E: 120, T: 1085, geleidt: true, bros: false, toepassing: 'elektriciteitsdraad'},
  {id: 'titaan', naam: 'titaan', klasse: 'metaal', rho: 4.5, E: 116, T: 1668, geleidt: true, bros: false, toepassing: 'implantaten, vliegtuigen'},
  {id: 'glas', naam: 'glas', klasse: 'keramiek', rho: 2.5, E: 70, T: 600, geleidt: false, bros: true, toepassing: 'ruiten, flessen', noot: 'verweekt rond 600 °C'},
  {id: 'porselein', naam: 'porselein', klasse: 'keramiek', rho: 2.4, E: 70, T: 1300, geleidt: false, bros: true, toepassing: 'servies, isolatoren'},
  {id: 'aluminiumoxide', naam: 'aluminiumoxide', klasse: 'keramiek', rho: 3.95, E: 380, T: 2072, geleidt: false, bros: true, toepassing: 'slijpmiddel, bougies'},
  {id: 'siliciumcarbide', naam: 'siliciumcarbide', klasse: 'keramiek', rho: 3.2, E: 410, T: 2700, geleidt: false, bros: true, toepassing: 'remschijven, kogelwerende platen', noot: 'ontleedt rond 2700 °C'},
  {id: 'beton', naam: 'beton', klasse: 'keramiek', rho: 2.4, E: 30, T: 1000, geleidt: false, bros: true, toepassing: 'funderingen', noot: 'sterk bij druk, zwak bij trek'},
  {id: 'pe', naam: 'polyetheen (PE)', klasse: 'thermoplast', rho: 0.95, E: 1, T: 130, geleidt: false, bros: false, toepassing: 'tasjes, flessen'},
  {id: 'pvc', naam: 'pvc', klasse: 'thermoplast', rho: 1.4, E: 3, T: 80, geleidt: false, bros: false, toepassing: 'buizen, kabelmantels', noot: 'wordt zacht rond 80 °C'},
  {id: 'nylon', naam: 'nylon', klasse: 'thermoplast', rho: 1.14, E: 3, T: 220, geleidt: false, bros: false, toepassing: 'touw, tandwielen'},
  {id: 'bakeliet', naam: 'bakeliet', klasse: 'thermoharder', rho: 1.3, E: 6, T: 300, geleidt: false, bros: true, toepassing: 'oude stopcontacten, pannengrepen', noot: 'ontleedt, smelt niet'},
  {id: 'epoxy', naam: 'epoxyhars', klasse: 'thermoharder', rho: 1.2, E: 3, T: 150, geleidt: false, bros: true, toepassing: 'lijm, matrix van composieten'},
  {id: 'rubber', naam: 'rubber', klasse: 'elastomeer', rho: 0.92, E: 0.01, T: 120, geleidt: false, bros: false, toepassing: 'banden, elastiek'},
  {id: 'gvk', naam: 'glasvezelversterkt polyester', klasse: 'composiet', rho: 1.9, E: 20, T: 150, geleidt: false, bros: false, toepassing: 'boten, windmolenwieken'},
  {id: 'cfrp', naam: 'koolstofvezel-epoxy', klasse: 'composiet', rho: 1.6, E: 70, T: 150, geleidt: false, bros: false, toepassing: 'racefietsen, vliegtuigen', noot: 'E langs de vezels nog veel hoger'},
  {id: 'gewapend', naam: 'gewapend beton', klasse: 'composiet', rho: 2.45, E: 32, T: 1000, geleidt: false, bros: false, toepassing: 'balken, vloeren', noot: 'staal neemt de trek op'},
  {id: 'hout', naam: 'hout (langs de draad)', klasse: 'composiet', rho: 0.6, E: 11, T: 250, geleidt: false, bros: false, toepassing: 'balken, meubels', noot: 'natuurlijk composiet: cellulosevezels in lignine'},
];
export const mat = id => MATERIALEN.find(m => m.id === id);
/* specifieke stijfheid E/ρ in GPa per (g/cm³) */
export const specifiek = m => m.E / m.rho;

/* ---------------------------------------------------------------------
   Composiet: mengregel langs de vezels (Voigt).
   E_c = f·E_v + (1 − f)·E_m ;  ρ_c = f·ρ_v + (1 − f)·ρ_m   (f = volumefractie vezel)
   Dwars op de vezels (Reuss): 1/E_c = f/E_v + (1 − f)/E_m
   --------------------------------------------------------------------- */
export const VEZELS = [
  {id: 'glas', naam: 'glasvezel', E: 72, rho: 2.55},
  {id: 'koolstof', naam: 'koolstofvezel', E: 230, rho: 1.80},
  {id: 'aramide', naam: 'aramidevezel', E: 125, rho: 1.44},
];
export const MATRIX = [
  {id: 'epoxy', naam: 'epoxyhars', E: 3.0, rho: 1.20},
  {id: 'polyester', naam: 'polyesterhars', E: 3.5, rho: 1.25},
];
export const vezel = id => VEZELS.find(v => v.id === id);
export const matrix = id => MATRIX.find(m => m.id === id);
export const Elangs = (v, m, f) => f * v.E + (1 - f) * m.E;
export const Edwars = (v, m, f) => 1 / (f / v.E + (1 - f) / m.E);
export const rhoC = (v, m, f) => f * v.rho + (1 - f) * m.rho;
/* welke vezelfractie geeft een gewenste E langs de vezels */
export const fVoor = (v, m, E) => (E - m.E) / (v.E - m.E);

/* ---------------------------------------------------------------------
   Toepassingen met eisen, voor "kies een materiaal"
   --------------------------------------------------------------------- */
export const TOEPASSINGEN = [
  {t: 'de binnenkant van een oven (moet tegen 1200 °C kunnen)', eis: m => m.T >= 1200 && m.klasse !== 'metaal', uitleg: 'Keramiek blijft vast bij hoge temperatuur en geleidt geen warmte goed.', fout: m => m.T < 700},
  {t: 'een elektriciteitsdraad', eis: m => m.geleidt && m.id === 'koper', uitleg: 'Een metaal geleidt door de vrije elektronen; koper geleidt heel goed.', fout: m => !m.geleidt},
  {t: 'een fietsframe dat stijf én licht moet zijn', eis: m => m.id === 'cfrp', uitleg: 'Koolstofvezel-epoxy heeft de hoogste stijfheid per kilogram.', fout: m => ['thermoplast', 'elastomeer', 'keramiek'].includes(m.klasse)},
  {t: 'een pannengreep die niet mag smelten', eis: m => m.klasse === 'thermoharder' && m.id === 'bakeliet', uitleg: 'Een thermoharder wordt niet zacht bij verwarmen: de ketens zitten vast met dwarsverbindingen.', fout: m => ['thermoplast', 'metaal', 'elastomeer'].includes(m.klasse)},
  {t: 'een plastic fles die je wilt recyclen', eis: m => m.klasse === 'thermoplast' && m.id === 'pe', uitleg: 'Een thermoplast kun je smelten en opnieuw vormen.', fout: m => ['thermoharder', 'composiet', 'elastomeer'].includes(m.klasse)},
  {t: 'een elastiekje', eis: m => m.klasse === 'elastomeer', uitleg: 'Een elastomeer rekt ver uit en veert terug door de weinige dwarsverbindingen.', fout: m => ['keramiek', 'metaal', 'thermoharder'].includes(m.klasse)},
  {t: 'een isolator in een hoogspanningsmast', eis: m => m.id === 'porselein', uitleg: 'Keramiek isoleert en is bestand tegen weer en wind.', fout: m => m.geleidt},
  {t: 'een balk die zowel druk als trek moet opvangen', eis: m => m.id === 'gewapend', uitleg: 'Beton vangt de druk op, het staal de trek: samen een composiet.', fout: m => ['keramiek', 'thermoplast', 'elastomeer'].includes(m.klasse)},
];
