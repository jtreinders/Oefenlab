/* Inhoud van het lab Kernsplijting en kernfusie. */
import { NUCLIDEN } from '../../gedeeld/kernhulp.js';
import { M_N, MEV, bindingPerDeeltje } from './platen.js';

const komma = x => String(x).replace('.', ',');
const m = k => NUCLIDEN[k].m;
/* massa's van kernen die niet in de vervaltabel staan (AME2020) */
export const EXTRA = { 'Kr-92': 91.926173, 'Xe-140': 139.921646, 'Sr-94': 93.915356, 'Ba-141': 140.914404 };
const mm = k => NUCLIDEN[k]?.m ?? EXTRA[k];

export const REACTIES = {
  splijtBaKr: { titel: 'Splijting: uraan-235 + neutron → barium-141 + krypton-92 + 3 neutronen', links: [['U-235', mm('U-235')], ['neutron', M_N]], rechts: [['Ba-141', mm('Ba-141')], ['Kr-92', mm('Kr-92')], ['neutron', M_N, 3]] },
  splijtXeSr: { titel: 'Splijting: uraan-235 + neutron → xenon-140 + strontium-94 + 2 neutronen', links: [['U-235', mm('U-235')], ['neutron', M_N]], rechts: [['Xe-140', mm('Xe-140')], ['Sr-94', mm('Sr-94')], ['neutron', M_N, 2]] },
  dt: { titel: 'Fusie: deuterium + tritium → helium-4 + neutron', links: [['H-2', m('H-2')], ['H-3', m('H-3')]], rechts: [['He-4', m('He-4')], ['neutron', M_N]] },
  dd: { titel: 'Fusie: deuterium + deuterium → helium-3 + neutron', links: [['H-2', m('H-2'), 2]], rechts: [['He-3', m('He-3')], ['neutron', M_N]] },
  zon: { titel: 'Fusie in de zon (netto): 4 waterstof → helium-4', links: [['H-1', m('H-1'), 4]], rechts: [['He-4', m('He-4')]] }
};
export const energie = r => { const s = l => l.reduce((t, [, x, n = 1]) => t + x * n, 0); return (s(r.links) - s(r.rechts)) * MEV; };

const ALLE = ['vmbo', 'havo', 'vwo'], HV = ['havo', 'vwo'];
export const STAPPEN = [
  { id: 'kf-energie', t: 'Energie uit de kern', p: 'In een atoomkern zit heel veel energie opgeslagen. Je kunt die op twee manieren vrijmaken: door een zware kern te <b>splijten</b> in twee kleinere, of door twee lichte kernen te laten <b>samensmelten</b> (fusie). Kerncentrales splijten uraan; de zon doet aan fusie.', beeld: { kern: 'U-235' }, niv: ALLE },
  { id: 'kf-splijting', t: 'Kernsplijting', p: 'Een langzaam neutron botst op een kern uraan-235. De kern wordt onstabiel en splijt in twee middelgrote kernen, bijvoorbeeld barium en krypton. Er komen ook 2 of 3 nieuwe neutronen vrij, en veel energie. Kies <b>Laat splijten</b>.', beeld: { kern: 'U-235', splijt: true }, niv: ALLE },
  { id: 'kf-ketting', t: 'Kettingreactie', p: 'De nieuwe neutronen kunnen weer andere uraankernen splijten. Zo ontstaat een <b>kettingreactie</b>. Doet er per splijting gemiddeld precies één neutron mee, dan is de reactie <b>kritisch</b>: dat wil je in een kerncentrale. Probeer het in Vrij proberen.', beeld: { plaat: 'keten' }, niv: ALLE },
  { id: 'kf-centrale', t: 'De kerncentrale', p: '<b>Regelstaven</b> vangen neutronen weg; zo regel je de kettingreactie. Water remt de neutronen af (de <b>moderator</b>) en voert de warmte af. Met die warmte maak je stoom voor een turbine en een generator. Kerncentrale Borssele werkt zo. Regel zelf een reactorkern in Vrij proberen.', beeld: { plaat: 'centrale' }, niv: ALLE },
  { id: 'kf-afval', t: 'Kernafval', p: 'De brokstukken van splijting zijn radioactief, zoals cesium-137 en strontium-90 (halveringstijd ongeveer 30 jaar). Ook ontstaat plutonium. Dit afval moet lang veilig worden opgeslagen. In Nederland doet de COVRA in Zeeland dat.', beeld: { kern: 'Cs-137' }, niv: ALLE },
  { id: 'kf-zon', t: 'Fusie in de zon', p: 'In de kern van de zon is het ongeveer 15 miljoen °C. Waterstofkernen botsen zo hard dat ze samensmelten tot helium. Per heliumkern komt 26,7 MeV vrij. Daar leven wij van.', beeld: { plaat: 'fusieZon' }, niv: ALLE },
  { id: 'kf-binding', t: 'Bindingsenergie', p: 'Om een kern uit elkaar te trekken heb je energie nodig: de <b>bindingsenergie</b>. Per kerndeeltje is die het grootst rond ijzer. Lichte kernen kunnen dus energie winnen door te fuseren, zware door te splijten: allebei schuiven ze naar de top van de grafiek.', beeld: { plaat: 'bindingsKromme', pijlen: true }, niv: HV },
  { id: 'kf-behoud', t: 'Behoud bij splijting', p: 'Ook bij splijting blijven het massagetal en de lading behouden. ²³⁵₉₂U + ¹₀n → ¹⁴¹₅₆Ba + ⁹²₃₆Kr + 3 ¹₀n. Massagetallen: 235 + 1 = 141 + 92 + 3. Ladingen: 92 = 56 + 36.', beeld: { kern: 'U-235' }, niv: HV },
  { id: 'kf-massa', t: 'Massa wordt energie', p: 'Na de splijting is de massa samen een beetje kleiner. Dat massaverschil is omgezet in energie: E = Δm · c², of 931,5 MeV per u. Bij één splijting komt ongeveer 170–200 MeV vrij: tientallen miljoenen keren meer dan bij het verbranden van één molecuul.', beeld: { plaat: 'reactie', ...REACTIES.splijtBaKr }, niv: ['vwo'] },
  { id: 'kf-aarde', t: 'Fusie op aarde', p: 'Onderzoekers proberen deuterium en tritium te laten fuseren, onder meer in ITER in Frankrijk. Het plasma moet zo\'n 150 miljoen °C heet zijn en wordt met sterke magneten vastgehouden. Een fusiecentrale die stroom levert, is er nog niet.', beeld: { plaat: 'fusieAarde' }, niv: HV }
];

/* ---------------- oefenvragen ---------------- */
const kies = a => a[Math.floor(Math.random() * a.length)];
const schud = a => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
function keuze(vraag, opties, { hint = '', uitleg = '' } = {}) {
  const s = schud(opties.map((t, i) => ({ t, goed: i === 0 })));
  return { soort: 'keuze', vraag, opties: s.map(x => x.t), goed: s.findIndex(x => x.goed), hint, uitleg };
}
const getalStap = (vraag, goed, { marge = 0, rel = 0, eenheid = '', hint = '', uitleg = '' } = {}) => ({ soort: 'getal', vraag, goed, marge, rel, eenheid, hint, uitleg });

const SPLIJT = [['Ba', 56, 141, 'Kr', 36, 92, 3], ['Xe', 54, 140, 'Sr', 38, 94, 2], ['Cs', 55, 137, 'Rb', 37, 96, 3], ['Te', 52, 134, 'Zr', 40, 100, 2], ['I', 53, 135, 'Y', 39, 98, 3]];
const NAAM = { Ba: 'barium', Kr: 'krypton', Xe: 'xenon', Sr: 'strontium', Cs: 'cesium', Rb: 'rubidium', Te: 'telluur', Zr: 'zirkonium', I: 'jood', Y: 'yttrium' };

export const LEVELS = [
  { id: 1, niv: ALLE, titel: 'Splijting of fusie?', ex: 'groot → klein · klein → groot', desc: 'Herken splijting en fusie.', maak: [
    () => { const [t, g] = kies([['Een uraankern valt na het opnemen van een neutron uiteen in twee kleinere kernen.', 'splijting'], ['Twee waterstofkernen smelten samen tot een heliumkern.', 'fusie'], ['In de zon ontstaat helium uit waterstof.', 'fusie'], ['In een kerncentrale ontstaan barium en krypton uit uraan.', 'splijting']]);
      return { vraag: t, beeld: { plaat: 'keten' }, stappen: [keuze('Is dit kernsplijting of kernfusie?', g === 'fusie' ? ['kernfusie', 'kernsplijting'] : ['kernsplijting', 'kernfusie'], {})] }; },
    () => ({ vraag: 'Welk deeltje start de splijting van uraan-235 in een kerncentrale?', beeld: { kern: 'U-235' }, stappen: [keuze('Kies.', ['een neutron', 'een proton', 'een elektron', 'een foton'], { uitleg: 'Een neutron heeft geen lading en wordt dus niet door de kern afgestoten.' })] }),
    () => ({ vraag: 'Waar komt de energie van de zon vandaan?', beeld: { plaat: 'fusieZon' }, stappen: [keuze('Kies.', ['kernfusie van waterstof tot helium', 'kernsplijting van uraan', 'verbranding van gas', 'radioactief verval van radium'], {})] })
  ] },
  { id: 2, niv: HV, titel: 'Behoud bij splijting', ex: '235 + 1 = 141 + 92 + 3', desc: 'Massagetal en lading kloppen.', maak: [
    () => { const [a, za, Aa, b, zb, Ab, n] = kies(SPLIJT);
      return { vraag: `²³⁵U (92 protonen) vangt een neutron en splijt in ${NAAM[a]}-${Aa} (${za} protonen) en ${NAAM[b]}-${Ab}. Er komen ook neutronen vrij.`, beeld: { kern: 'U-235' }, stappen: [
        getalStap(`Stap 1. Hoeveel protonen heeft ${NAAM[b]}?`, zb, { hint: `92 = ${za} + ?` }),
        getalStap('Stap 2. Hoeveel neutronen komen er vrij?', n, { hint: `235 + 1 = ${Aa} + ${Ab} + ?`, uitleg: `236 − ${Aa} − ${Ab} = ${n}.` })] }; },
    () => { const [a, za, Aa, b, zb, Ab, n] = kies(SPLIJT);
      return { vraag: `²³⁵U + ¹n → ${NAAM[a]}-${Aa} + ? + ${n} ¹n. Het onbekende brokstuk heeft ${zb} protonen.`, beeld: { kern: 'U-235' }, stappen: [
        getalStap('Wat is het massagetal van het onbekende brokstuk?', Ab, { hint: `236 − ${Aa} − ${n}` })] }; }
  ] },
  { id: 3, niv: ALLE, titel: 'Kettingreactie en kerncentrale', ex: 'regelstaven · moderator', desc: 'Hoe je een kettingreactie regelt.', maak: [
    () => ({ vraag: 'De regelstaven in een kerncentrale worden verder naar binnen geschoven.', beeld: { plaat: 'centrale' }, stappen: [keuze('Wat gebeurt er?', ['Er worden meer neutronen weggevangen: de reactie wordt trager', 'De reactie wordt sneller', 'Er ontstaan meer neutronen', 'Er verandert niets'], {})] }),
    () => ({ vraag: 'Per splijting doet gemiddeld precies één neutron mee aan een nieuwe splijting.', beeld: { plaat: 'keten' }, stappen: [keuze('Hoe heet die toestand?', ['kritisch', 'onderkritisch', 'superkritisch', 'stabiel'], {})] }),
    () => ({ vraag: 'Wat doet het water in de reactor van Borssele?', beeld: { plaat: 'centrale' }, stappen: [keuze('Kies het beste antwoord.', ['Het remt neutronen af en voert de warmte af', 'Het splijt het uraan', 'Het houdt alle straling tegen, verder niets', 'Het levert de brandstof'], {})] }),
    () => ({ vraag: 'Zet de energieomzettingen in een kerncentrale op volgorde.', beeld: { plaat: 'centrale' }, stappen: [keuze('Kies de goede volgorde.', ['kernenergie → warmte → bewegingsenergie → elektrische energie', 'warmte → kernenergie → elektrische energie → bewegingsenergie', 'kernenergie → elektrische energie → warmte → bewegingsenergie', 'bewegingsenergie → kernenergie → warmte → elektrische energie'], {})] })
  ] },
  { id: 4, niv: HV, titel: 'Bindingsenergie', ex: 'top bij ijzer', desc: 'Waarom splijting én fusie energie geven.', maak: [
    () => ({ vraag: 'Bij welke kernen is de bindingsenergie per kerndeeltje het grootst?', beeld: { plaat: 'bindingsKromme' }, stappen: [keuze('Kies.', ['rond ijzer en nikkel', 'bij waterstof', 'bij uraan', 'bij helium-3'], {})] }),
    () => ({ vraag: 'Waarom geven zowel splijting van uraan als fusie van waterstof energie?', beeld: { plaat: 'bindingsKromme', pijlen: true }, stappen: [keuze('Kies.', ['In beide gevallen ontstaan kernen die steviger gebonden zijn', 'Omdat er altijd neutronen vrijkomen', 'Omdat de massa toeneemt', 'Dat is toeval'], {})] }),
    () => { const k = kies(['He-4', 'Fe-56', 'U-235', 'C-12', 'O-16']); const b = bindingPerDeeltje(k);
      return { vraag: `Lees uit de grafiek de bindingsenergie per kerndeeltje van ${k.replace('-', '‑')} af.`, beeld: { plaat: 'bindingsKromme', licht: [k] }, stappen: [getalStap('MeV per kerndeeltje', Math.round(b * 10) / 10, { marge: 0.3, eenheid: 'MeV', hint: 'Zoek het blauwe punt en lees de hoogte af.' })] }; }
  ] },
  { id: 5, niv: ['vwo'], titel: 'Energie uit massa (vwo)', ex: 'E = Δm · c²', desc: 'Energie bij splijting en fusie uit atoommassa\'s.', maak: [
    () => { const r = REACTIES[kies(['splijtBaKr', 'splijtXeSr', 'dt', 'dd', 'zon'])], E = energie(r), dm = E / MEV;
      return { vraag: r.titel + '. Gebruik de massa\'s in het beeld.', beeld: { plaat: 'reactie', ...r, verborgen: true }, stappen: [
        getalStap('Stap 1. Massaverschil Δm (u)', dm, { rel: 0.01, eenheid: 'u', hint: 'massa vóór − massa na' }),
        getalStap('Stap 2. Vrijgekomen energie (MeV)', E, { rel: 0.01, eenheid: 'MeV', hint: '× 931,5 MeV per u', uitleg: `≈ ${komma(E.toFixed(1))} MeV.` })] }; }
  ] },
  { id: 6, niv: ALLE, titel: 'Vermogen en rendement', ex: 'P_elek = η · P_warmte', desc: 'Rekenen aan een kerncentrale.', maak: [
    () => { const Pw = kies([1350, 1500, 3000, 3600]), eta = kies([0.33, 0.35, 0.36]), Pe = Pw * eta;
      return { vraag: `Een reactor levert ${Pw} MW warmte. Het rendement van de centrale is ${komma(Math.round(eta * 100))} %.`, beeld: { plaat: 'centrale' }, stappen: [
        getalStap('Hoeveel MW elektrisch vermogen levert de centrale?', Pe, { rel: 0.01, eenheid: 'MW', hint: 'elektrisch vermogen = rendement × warmte', uitleg: `${komma(eta)} × ${Pw} = ${komma(Math.round(Pe))} MW.` })] }; },
    () => { const Pe = kies([485, 1000, 1200]), eta = 0.33, Pw = Pe / eta;
      return { vraag: `Een kerncentrale levert ${Pe} MW elektrisch vermogen bij een rendement van 33 %.`, beeld: { plaat: 'centrale' }, stappen: [
        getalStap('Hoeveel MW warmte maakt de reactor?', Pw, { rel: 0.02, eenheid: 'MW', hint: 'warmte = elektrisch vermogen / rendement' })] }; }
  ] }
];
