/* Verlichting en Franse Revolutie – feiten, rekenregels en opgaven. Geen DOM; getest in bronnen/tests/geschiedenis-verlichting.test.mjs. */
import {kies, hussel, keuze, getal} from '../../gedeeld/vraagbouw.js';
import {uitRijen, v} from '../labbouw.js';
export {leesGetal} from '../../gedeeld/nakijken.js';
export {kloptStap} from '../../gedeeld/vraagbouw.js';
export const komma = x => String(x);
export const NIVEAUS = [
  {id: 'vmbo', naam: 'vmbo'},
  {id: 'hv', naam: 'havo/vwo', extra: 'directe en indirecte oorzaken, een stelling onderzoeken met bronnen en de Verlichting als manier van denken'}
];
export const vanaf = (niv, min) => NIVEAUS.findIndex(n => n.id === niv) >= NIVEAUS.findIndex(n => n.id === min);

/* ---------- de drie standen ---------- */
export const STAND = [
  {nr: 'Eerste', naam: 'de geestelijkheid', kort: 'geestelijkheid', kleur: '#7d4b94', licht: '#f0e6f4'},
  {nr: 'Tweede', naam: 'de adel', kort: 'adel', kleur: '#2f6db0', licht: '#e4eef8'},
  {nr: 'Derde', naam: 'alle anderen', kort: 'derde stand', kleur: '#b0703c', licht: '#f8ebdd'}
];
export const WIE = {
  bisschop: {naam: 'bisschop', stand: 0, tekst: 'Hij komt meestal uit een adellijke familie. De kerk is rijk en betaalt de koning alleen af en toe een gift.', ik: 'Ik ben de baas over alle kerken in mijn streek en woon in een paleis.'},
  pastoor: {naam: 'dorpspastoor', stand: 0, tekst: 'Hij hoort bij de eerste stand, maar is vaak bijna even arm als de mensen in zijn dorp.', ik: 'Ik preek in een klein dorp. Ik ben zelf bijna even arm als de boeren.'},
  edelman: {naam: 'edelman', stand: 1, tekst: 'Hij heeft voorrechten sinds zijn geboorte. Hij krijgt geld van zijn boeren en betaalt zelf bijna geen belasting.', ik: 'Ik heb een kasteel geërfd. Mijn boeren betalen mij. Zelf betaal ik bijna niets.'},
  edelvrouw: {naam: 'edelvrouw', stand: 1, tekst: 'Zij woont een deel van het jaar bij het hof in Versailles. Daar hoopt haar familie op een mooie baan van de koning.', ik: 'Ik woon vaak bij het hof in Versailles. Mijn man hoopt op een baan bij de koning.'},
  koopman: {naam: 'rijke koopman', stand: 2, tekst: 'Hij is soms rijker dan een edelman. Toch heeft hij minder rechten, want hij is niet van adel.', ik: 'Ik verdien veel geld met handel. Toch gaat elke edelman voor.'},
  ambachtsman: {naam: 'ambachtsman', stand: 2, tekst: 'Hij werkt in de stad in een werkplaats. Als het brood duurder wordt, merkt hij dat meteen.', ik: 'Ik heb een kleine werkplaats in Parijs. Ik maak meubels.'},
  boer: {naam: 'boer', stand: 2, tekst: 'De meeste Fransen zijn boer. Hij betaalt belasting aan de koning, een deel van zijn oogst aan de kerk en ook nog geld aan zijn heer.', ik: 'Ik betaal aan de koning, aan de kerk én aan mijn heer.'},
  dagloner: {naam: 'dagloner', stand: 2, tekst: 'Hij heeft geen eigen land. Elke dag zoekt hij werk. Is er geen werk, dan is er geen brood.', ik: 'Ik heb geen land en geen vast werk. Elke dag zoek ik een nieuwe baas.'}
};

/* ---------- broodprijs ---------- */
/** Dagloon in sous, geschat gemiddelde per dag. Een brood van vier pond kostte gewoonlijk ongeveer 9 sous en op 14 juli 1789 ongeveer 14,5. */
export const LOON = 18;

/* ---------- stemmen in de Staten-Generaal ---------- */
export const STEM = {
  leden: [303, 282, 578], som: 303 + 282 + 578,
  /** mee = aantal geestelijken dat met de derde stand meestemt. De adel stemt in dit model tegen. */
  tel(mee) { const voor = [mee, 0, 578], stand = voor.map((x, i) => x > STEM.leden[i] / 2); return {voor, stand, standen: stand.filter(Boolean).length, totaal: voor.reduce((a, b) => a + b)}; }
};

/* ---------- denkers; de uitspraken zijn in eigen woorden ---------- */
export const DENKER = {
  montesquieu: {x: 48, naam: 'Montesquieu (1689–1755)', kort: 'Montesquieu', zegt: 'Geef nooit alle macht aan één persoon. Verdeel haar in drieën.', nu: 'De regering, het parlement en de rechter hebben elk een eigen taak.', idee: 'macht verdelen'},
  voltaire: {x: 144, naam: 'Voltaire (1694–1778)', kort: 'Voltaire', zegt: 'Laat iedereen zeggen en geloven wat hij wil. Straf niemand voor zijn mening.', nu: 'Je mag kritiek geven op de regering.', idee: 'vrijheid van mening en geloof'},
  emilie: {x: 240, naam: 'Émilie du Châtelet (1706–1749)', kort: 'Du Châtelet', zegt: 'Geloof een beroemd man niet zomaar. Doe zelf een proef en reken het na.', nu: 'Onderzoekers controleren elkaars proeven.', idee: 'zelf onderzoeken'},
  rousseau: {x: 336, naam: 'Rousseau (1712–1778)', kort: 'Rousseau', zegt: 'De macht hoort bij het volk. Een koning is er voor het volk, niet andersom.', nu: 'Burgers kiezen wie er in de Tweede Kamer komt.', idee: 'het volk is de baas'},
  diderot: {x: 432, naam: 'Diderot (1713–1784)', kort: 'Diderot', zegt: 'Zet alle kennis bij elkaar in boeken. Dan kan iedereen ervan leren.', nu: 'Op internet kan iedereen in een encyclopedie zoeken.', idee: 'kennis voor iedereen'}
};

/* ---------- machten verdelen ---------- */
export const MACHTEN = {wet: {naam: 'wetten maken', kleur: '#a9c8ea'}, uit: {naam: 'wetten uitvoeren', kleur: '#f0c48a'}, recht: {naam: 'rechtspreken', kleur: '#b9d0a4'}};
export const GEVAL = {
  spot: {naam: 'Een schrijver spot met de koning.', vraag: 'De koning wil hem opsluiten. Wat gebeurt er?'},
  geld: {naam: 'De koning wil geld voor een nieuw paleis.', vraag: 'Moeten de mensen meer belasting betalen?'},
  dief: {naam: 'Iemand uit het bestuur steelt geld van het land.', vraag: 'Krijgt de dief straf?'}
};
const HEET = {koning: 'de koning', parlement: 'het parlement', rechter: 'de rechter'}, Hf = t => t[0].toUpperCase() + t.slice(1);
/** Uitslag van een geval bij een verdeling {wet, uit, recht}. ok = de burger is beschermd. */
export function uitslag(V, g) {
  const {wet, uit, recht} = V;
  if (g === 'spot') return recht === 'koning' ? {ok: false, tekst: 'De koning is zelf rechter. De schrijver gaat de gevangenis in, zonder eerlijk proces.'}
    : wet === 'koning' ? {ok: false, tekst: 'De koning maakt snel een nieuwe wet: spotten is verboden. De rechtspraak moet die wet volgen.'}
    : wet === recht ? {ok: false, tekst: `${Hf(HEET[wet])} maakt de wet en oordeelt er ook over. Niemand kan een oneerlijk vonnis tegenhouden.`}
    : {ok: true, tekst: 'Spotten is niet verboden in de wet. De schrijver gaat vrijuit, ook al is de koning boos.'};
  if (g === 'geld') return wet === 'parlement' ? {ok: true, tekst: 'Het gekozen parlement moet eerst ja zeggen. Het zegt: nee, dit paleis is te duur.'}
    : {ok: false, tekst: wet === 'koning' ? 'De koning beslist alleen. De belasting gaat omhoog en niemand mag nee zeggen.' : 'Rechters zijn niet gekozen. De mensen hebben dus niets te zeggen over hun eigen geld.'};
  return recht === uit ? {ok: false, tekst: `${Hf(HEET[uit])} bestuurt én oordeelt. De dief hoort bij de eigen groep en komt ermee weg.`}
    : {ok: true, tekst: `Het bestuur is van ${HEET[uit]}, maar iemand anders oordeelt: ${HEET[recht]}. De dief krijgt straf.`};
}
export const gescheiden = V => new Set(Object.values(V)).size === 3;

/* ---------- tien momenten ---------- */
export const MOMENT = [
  ['staten', 'de Staten-Generaal komt bijeen', 'mei', 1789, ['Staten-', 'Generaal'], 'zaal', 'De koning heeft geld nodig. Hij roept afgevaardigden van de drie standen naar Versailles.'],
  ['bastille', 'de bestorming van de Bastille', 'juli', 1789, ['Bastille', 'bestormd'], 'burcht', 'Mensen uit Parijs zoeken wapens en kruit. Ze veroveren de Bastille, een oude gevangenis van de koning.'],
  ['rechten', 'de Verklaring van de rechten van de mens', 'augustus', 1789, ['rechten van', 'de mens'], 'rechten', 'Hierin staat dat mensen vrij en met gelijke rechten geboren worden.'],
  ['grondwet', 'de eerste Franse grondwet', 'september', 1791, ['eerste', 'grondwet'], 'grondwet', 'De koning blijft, maar hij moet zich aan de wet houden.'],
  ['republiek', 'Frankrijk wordt een republiek', 'september', 1792, ['Frankrijk', 'republiek'], 'vlag', 'De koning wordt afgezet. Frankrijk heeft geen koning meer.'],
  ['koning', 'de koning wordt onthoofd', 'januari', 1793, ['koning', 'onthoofd'], 'kroonweg', 'Lodewijk XVI wordt veroordeeld als verrader.'],
  ['robespierre', 'Robespierre valt', 'juli', 1794, ['Robespierre', 'valt'], 'schaduw', 'Robespierre krijgt zelf de doodstraf. Daarmee eindigt het Schrikbewind.'],
  ['greep', 'Napoleon grijpt de macht', 'november', 1799, ['Napoleon', 'grijpt macht'], 'hoed', 'Generaal Napoleon jaagt met soldaten het parlement weg.'],
  ['keizer', 'Napoleon wordt keizer', 'december', 1804, ['Napoleon', 'keizer'], 'kroon', 'Vijftien jaar na het begin van de revolutie heeft één man weer bijna alle macht.'],
  ['waterloo', 'de slag bij Waterloo', 'juni', 1815, ['slag bij', 'Waterloo'], 'kanon', 'Napoleon verliest voorgoed. Frankrijk heeft weer een koning, maar niet alles wordt zoals vroeger.']
].map(([id, naam, maand, jaar, kort, ic, tekst], i) => ({n: i + 1, id, naam, maand, jaar, kort, ic, tekst}));

/* ---------- wie regeert? ---------- */
const REG = [
  [1788, 'koning', 'de koning beslist alles', 'Lodewijk XVI heeft in naam alle macht. Er is geen gekozen parlement.', 'de koning', 'bijna niemand'],
  [1790, 'grondwet', 'de koning raakt macht kwijt', 'Een Nationale Vergadering maakt wetten en werkt aan een grondwet. De koning blijft nog.', 'vergadering en koning', 'een deel van de mannen'],
  [1791, 'grondwet', 'koning met een grondwet', 'De koning moet zich aan de grondwet houden. Alleen mannen die genoeg belasting betalen, mogen kiezen.', 'vergadering en koning', 'mannen met geld'],
  [1792, 'republiek', 'Frankrijk wordt een republiek', 'De koning wordt afgezet. Bijna alle mannen mogen stemmen voor een nieuwe vergadering, de Conventie.', 'de Conventie', 'bijna alle mannen'],
  [1794, 'schrik', 'het Schrikbewind', 'Een kleine groep rond Robespierre heeft de macht. Wie verdacht is, kan de doodstraf krijgen.', 'een klein comité', 'er zijn geen verkiezingen'],
  [1798, 'vijf', 'vijf directeuren', 'Vijf mannen besturen samen het land. Dat gaat slecht. Generaals worden steeds belangrijker.', 'vijf directeuren', 'mannen met geld'],
  [1803, 'consul', 'Napoleon als eerste consul', 'Generaal Napoleon heeft in 1799 de macht gegrepen. Hij noemt zich eerste consul.', 'Napoleon', 'mannen, maar het telt nauwelijks'],
  [1813, 'keizer', 'keizer Napoleon', 'Napoleon is keizer. Kranten mogen weinig. Wel gelden overal dezelfde wetten.', 'Napoleon', 'mannen, maar het telt nauwelijks'],
  [1815, 'terug', 'er is weer een koning', 'Lodewijk XVIII wordt koning. Hij moet rekening houden met een grondwet. Napoleon komt in 1815 nog honderd dagen terug.', 'koning en parlement', 'alleen rijke mannen']
].map(([tot, id, naam, tekst, baas, kiezers]) => ({tot, id, naam, tekst, baas, kiezers}));
export const regering = j => REG.find(r => j <= r.tot);

/* ---------- voor wie geldt het? 0 = niet, 1 = een deel, 2 = gelijke rechten ---------- */
export const JAREN = [1788, 1791, 1794, 1804];
export const GROEP = {edelman: 'edelman', koopman: 'rijke koopman', dagloner: 'arme dagloner', boer: 'boer', vrouw: 'vrouw uit de stad', joods: 'joodse winkelier', slaaf: 'tot slaaf gemaakte man'};
export const RECHT = {
  edelman: [[1, 'Hij heeft juist méér rechten dan de anderen. Dat noem je voorrechten.'], [2, 'Hij is zijn voorrechten kwijt. Nu heeft hij dezelfde rechten als een rijke koopman.'], [1, 'Hij is verdacht omdat hij van adel is. Hij kan zomaar worden opgepakt.'], [2, 'Hij is gelijk voor de wet. Napoleon deelt later ook weer titels uit.']],
  koopman: [[0, 'Hij betaalt belasting, maar mag niet meebeslissen.'], [2, 'Hij betaalt genoeg belasting en mag dus kiezen. Hij kan zelf ook gekozen worden.'], [1, 'Hij is burger, maar er zijn geen verkiezingen. Kritiek is gevaarlijk.'], [1, 'Hij is gelijk voor de wet, maar Napoleon beslist.']],
  dagloner: [[0, 'Hij heeft niets te zeggen.'], [1, 'Hij is vrij en gelijk voor de rechter. Hij mag niet kiezen, want hij betaalt te weinig belasting.'], [1, 'In 1792 mocht hij stemmen. Nu zijn er geen verkiezingen.'], [1, 'Hij is gelijk voor de wet, maar hij heeft weinig te zeggen.']],
  boer: [[0, 'Hij betaalt aan de koning, de kerk en zijn heer.'], [1, 'Zijn heer mag niet meer over hem rechtspreken. Hij mag alleen kiezen als hij genoeg belasting betaalt.'], [1, 'Hij hoeft zijn heer niets meer te betalen. Maar zijn zoon moet het leger in.'], [1, 'Hij is vrij van zijn heer. Napoleon wil wel veel soldaten.']],
  vrouw: [[0, 'Zij mag niet meebeslissen en hangt af van haar vader of man.'], [1, 'Zij mag even veel erven als haar broer. Kiezen mag zij niet.'], [1, 'Zij mag scheiden. Maar vrouwenclubs zijn verboden en kiezen mag zij niet.'], [0, 'In het wetboek van Napoleon staat dat een vrouw haar man moet gehoorzamen.']],
  joods: [[0, 'Op veel plekken mag hij niet wonen of werken. Dat komt door zijn geloof.'], [2, 'Sinds september 1791 is hij burger, met dezelfde rechten als anderen.'], [1, 'Hij is burger. Maar synagogen en kerken zijn in deze tijd vaak dicht.'], [2, 'Hij is burger. Zijn geloof maakt voor de wet niet uit. In 1808 maakt Napoleon toch weer aparte regels.']],
  slaaf: [[0, 'Hij werkt gedwongen op een suikerplantage in Saint-Domingue, een Franse kolonie. De wet noemt hem bezit.'], [0, 'Hij is nog steeds niet vrij. In augustus 1791 begint een grote opstand.'], [2, 'In februari 1794 schaft Frankrijk de slavernij af. Dat komt vooral door de opstand.'], [1, 'Saint-Domingue is vrij en heet nu Haïti. Op andere eilanden voerde Napoleon de slavernij in 1802 opnieuw in.']]
};

/* ---------- tocht naar Moskou, naar de kaart van Minard (1869); n in duizenden ---------- */
export const TOCHT = [
  [24, 54.95, 422, 'juni 1812', 'Kowno', 'Een leger zo groot als Europa nog nooit zag, steekt de grens met Rusland over. Er zijn ook ongeveer 15.000 Nederlanders bij.'],
  [25.3, 54.7, 400, 'juli 1812', 'Wilna', 'Het is heet. Er is te weinig eten en water voor zoveel mensen en paarden.'],
  [30.2, 55.3, 175, 'eind juli 1812', 'Witebsk', 'Soldaten worden ziek, vluchten of blijven achter om steden te bewaken. De Russen trekken zich steeds terug.'],
  [32, 54.8, 145, 'augustus 1812', 'Smolensk', 'De Russen verbranden wat ze achterlaten. Napoleon vindt weinig voedsel.'],
  [37.6, 55.8, 100, 'september 1812', 'Moskou', 'Moskou is bijna leeg. Kort na zijn aankomst staat de stad in brand. De Russen geven zich niet over.'],
  [36.5, 55, 96, 'oktober 1812', 'ten zuiden van Moskou', 'Na vijf weken wachten keert Napoleon om. De winter komt eraan.'],
  [34.3, 55.2, 55, 'begin november 1812', 'Wjazma', 'Er is honger. Russische soldaten vallen het leger steeds aan.'],
  [32, 54.6, 24, 'half november 1812', 'Smolensk', 'Het vriest hard. Veel soldaten hebben geen warme kleren.', 'tot 26 graden vorst'],
  [28.5, 54.3, 28, 'eind november 1812', 'de rivier de Berezina', 'Er kwamen 30.000 soldaten van een ander legerdeel bij. Maar bij de bruggen over de rivier sterven weer duizenden mensen.', '25 graden vorst'],
  [24.1, 54.45, 10, 'december 1812', 'Kowno', 'Van elke 42 soldaten op deze kaart is er nog één over.', 'meer dan 30 graden vorst']
].map(([l, b, n, maand, plek, tekst, min]) => ({l, b, n, maand, plek, tekst, min}));

/* ---------- Nederland ---------- */
export const NL = [
  {id: 'stadhouder', naam: 'Republiek met een stadhouder', van: 1766, tot: 1795, pop: 'edelman', kleur: '#f8ebdd', kort: ['Republiek', 'met', 'stadhouder'], kern: 'Regenten en stadhouder Willem V besturen. Patriotten willen meer inspraak.'},
  {id: 'bataafs', naam: 'Bataafse Republiek', van: 1795, tot: 1806, pop: 'parlement', kleur: '#e4efdb', kort: ['Bataafse', 'Republiek'], kern: 'Franse soldaten helpen de patriotten. In 1798 krijgt Nederland zijn eerste grondwet.'},
  {id: 'holland', naam: 'Koninkrijk Holland', van: 1806, tot: 1810, pop: 'koning', kleur: '#f0e6f4', kort: ['Koninkrijk', 'Holland'], kern: 'Napoleon maakt zijn broer Lodewijk Napoleon hier koning.'},
  {id: 'frans', naam: 'deel van Frankrijk', van: 1810, tot: 1813, pop: 'napoleon', kleur: '#e4eef8', kort: ['deel van', 'Frankrijk'], kern: 'Napoleon neemt het land zelf over. Jonge mannen moeten in zijn leger.'},
  {id: 'willem', naam: 'koninkrijk van Willem I', van: 1813, tot: 1840, pop: 'koning', kleur: '#fde9d2', kort: ['Koninkrijk', 'van', 'Willem I'], kern: 'De zoon van de laatste stadhouder komt terug. In 1815 noemt hij zich koning.'}
];

/* ================= opgaven ================= */
const H = {min: 'hv'}, foto = (f, x = {}) => ({scene: 'foto', f, ...x});
const S = (x = {}) => ({scene: 'standen', ...x}), SAL = (x = {}) => ({scene: 'salon', ...x}), LIJST = (x = {}) => ({scene: 'lijst', ...x}), VU = (n = 3) => ({scene: 'vuur', n});
const klik = (vraag, goed, namen, hint, toon = {}, extra = {}) => ({soort: 'klik', vraag, goed, namen, hint, toon: {kies: goed, ...toon}, ...extra});
const bakken = (vraag, B, items, hint, toon) => ({soort: 'sorteer', vraag, bakken: B, items, hint, ...(toon ? {toon} : {})});
const sorteer = (tag, prompt, vraag, B, pool, per, hint, beeld, samen, r) => ({tag, prompt, beeld, samen, stappen: [bakken(vraag, B, hussel(pool.flatMap((l, i) => hussel(l, r).slice(0, per).map(t => [t, i])), r), hint)]});
const tussen = (r, a, b) => a + Math.floor(r() * (b - a + 1));

/* 1 standen en geld */
const STANDNAAM = STAND.map(s => `${s.nr.toLowerCase()} stand: ${s.naam}`);
function vraagStanden(niv, r) {
  const soort = Math.floor(r() * 4);
  if (soort < 2) { const [k, w] = kies(Object.entries(WIE), r); return {tag: 'wie is dit?', prompt: `‘${w.ik}’`, beeld: S(), samen: `De ${w.naam} hoort bij de ${STANDNAAM[w.stand]}.`,
    stappen: [klik('Wie zegt dit? Klik de goede persoon aan.', k, Object.fromEntries(Object.entries(WIE).map(([a, b]) => [a, b.naam])), 'Let op het werk, het geld en de plek waar deze persoon woont.'), keuze('Bij welke stand hoort deze persoon?', STANDNAAM[w.stand], STANDNAAM.filter((_, i) => i !== w.stand), r, {hint: 'Kijk in welk vak de persoon staat.'})]}; }
  if (soort === 2) { const n = tussen(r, 9, 15); return {tag: 'brood', prompt: `Een brood kost ${n} sous. Een dagloner verdient ongeveer ${LOON} sous per dag. Hij koopt elke dag één brood.`, beeld: {scene: 'brood', prijs: n, geheim: true}, samen: `${LOON} − ${n} = ${LOON - n} sous blijven over voor huur, hout en kleren.`,
    stappen: [getal('Hoeveel sous houdt hij over?', LOON - n, 'sous', 'Haal de prijs van het brood van het loon af.', {geheim: false}, [[n, 'Dat is de prijs van het brood. Hoeveel is er daarna nog over?'], [LOON + n, 'Je hebt opgeteld. Haal het brood juist van het loon af.']], {tol: 0}), n >= 13 ? keuze('Wat gebeurt er in de stad als dit weken duurt?', 'Mensen worden boos en gaan de straat op.', ['Mensen gaan meer kleren kopen.', 'Niemand merkt er iets van.'], r, {hint: 'Bijna al het geld gaat naar brood.'}) : keuze('Wat gebeurt er als het brood nog duurder wordt?', 'Er blijft minder geld over voor andere dingen.', ['Het loon gaat vanzelf omhoog.', 'Mensen eten dan geen brood meer.'], r, {hint: 'Brood was het belangrijkste eten. Zonder kon niet.'})]}; }
  const hoofd = r() < .5, mee = kies(hoofd ? [100, 150, 200, 250] : [50, 100, 125, 150], r), U = STEM.tel(mee), ja = hoofd ? U.totaal > STEM.som / 2 : U.standen > 1;
  return {tag: 'stemmen', prompt: `Moeten de adel en de kerk ook belasting betalen? De hele derde stand stemt voor. Van de 303 geestelijken stemmen er ${mee} voor. De adel stemt tegen. Er wordt gestemd per ${hoofd ? 'hoofd' : 'stand'}.`, beeld: {scene: 'stem', mee, wijze: hoofd ? 'hoofd' : 'stand', geheim: true}, samen: hoofd ? `${U.totaal} van de ${STEM.som} mensen stemmen voor. Dat is meer dan de helft.` : 'De geestelijkheid en de adel stemmen tegen. Met 2 tegen 1 verliest de derde stand.',
    stappen: [keuze(hoofd ? 'Per hoofd: elke persoon telt. Wat is de uitslag?' : 'Per stand: elke stand heeft één stem. Wat is de uitslag?', ja ? 'Het voorstel gaat door.' : 'Het voorstel gaat niet door.', [ja ? 'Het voorstel gaat niet door.' : 'Het voorstel gaat door.', 'Het is precies gelijk.'], r, {hint: hoofd ? `Tel de voorstemmers op: 578 + ${mee}. De helft van ${STEM.som} is ongeveer 582.` : `Is ${mee} meer dan de helft van 303? Zo niet, dan stemt de eerste stand tegen.`, toon: {geheim: false}}),
      keuze('Welke manier van stemmen wilde de derde stand?', 'per hoofd', ['per stand', 'alleen de koning beslist'], r, {hint: 'De derde stand had de meeste afgevaardigden.'})]};
}

/* 2 denkers */
const DN = Object.fromEntries(Object.entries(DENKER).map(([k, d]) => [k, d.kort]));
const IDEE = [
  ['Een boek mag kritiek geven op de koning.', 'Alle mensen hebben vanaf hun geboorte rechten.', 'Een wet geldt voor iedereen, ook voor de adel.', 'Doe eerst een proef, geloof het dan pas.', 'Iedereen mag zelf kiezen wat hij gelooft.', 'Het volk moet kunnen meebeslissen.'],
  ['God heeft de koning aangewezen, dus niemand mag klagen.', 'De adel hoeft geen belasting te betalen, want zo was het altijd.', 'Wie iets anders gelooft, moet weg uit het land.', 'Een kind van een boer moet altijd boer blijven.', 'De koning mag iemand opsluiten zonder reden.', 'Alleen de kerk mag bepalen wat waar is.']
];
function vraagDenker(niv, r) {
  if (r() < .3) { const p = hussel(IDEE.flatMap((l, i) => hussel(l, r).slice(0, 3).map(t => [t, i])), r); return {tag: 'verlicht of niet?', prompt: 'Welke uitspraken passen bij de Verlichting?', beeld: SAL(), samen: 'Verlichte denkers vroegen steeds: is dit eerlijk en kun je het bewijzen? ‘Zo was het altijd’ vonden ze geen goede reden.', stappen: [bakken('Leg elk kaartje in het goede vak.', ['past bij de Verlichting', 'past bij de oude ideeën'], p, 'Oude ideeën leunen op gewoonte, geloof of afkomst. Verlichte ideeën leunen op het verstand.')]}; }
  const [k, d] = kies(Object.entries(DENKER), r), an = Object.entries(DENKER).filter(q => q[0] !== k);
  if (r() < .5) return {tag: 'wie zou dit zeggen?', prompt: `‘${d.zegt}’`, beeld: SAL(), samen: `Dit past bij ${d.kort}. Zijn of haar idee: ${d.idee}.`, stappen: [klik('Klik de goede denker aan.', k, DN, `Het gaat over: ${d.idee}.`), keuze('Wat zie je hier nu nog van terug?', d.nu, hussel(an, r).slice(0, 2).map(q => q[1].nu), r, {hint: `Zoek iets wat past bij: ${d.idee}.`})]};
  return {tag: 'idee van toen, regel van nu', prompt: d.nu, beeld: SAL(), samen: `Dit past bij het idee van ${d.kort}: ${d.idee}.`, stappen: [keuze('Welk idee uit de Verlichting zit hierachter?', d.idee, hussel(an, r).slice(0, 2).map(q => q[1].idee), r, {hint: 'Wat wordt hier beschermd of mogelijk gemaakt?'}), klik('Welke denker hoort bij dat idee?', k, DN, `Hij of zij zei ongeveer: ‘${d.zegt}’`)]};
}

/* 3 machten verdelen */
const PNAAM = {koning: 'de koning', parlement: 'het parlement', rechter: 'de rechter'};
const VOORB = [['De Tweede Kamer stemt over een nieuwe wet.', 'wet'], ['Een rechter geeft een dief een taakstraf.', 'recht'], ['De politie schrijft een bekeuring uit.', 'uit'], ['Een ministerie laat een snelweg aanleggen.', 'uit'], ['De Eerste Kamer keurt een wet goed.', 'wet'], ['Een rechter bepaalt dat iemand onschuldig is.', 'recht'], ['De Belastingdienst int de belasting.', 'uit'], ['De Tweede Kamer verandert een regel over roken.', 'wet'], ['Een rechter zegt dat een gemeente zich niet aan de wet hield.', 'recht']];
function vraagMacht(niv, r) {
  if (r() < .35) { const M = ['wet', 'uit', 'recht'], p = hussel(M.flatMap((m, i) => hussel(VOORB.filter(x => x[1] === m), r).slice(0, 2).map(x => [x[0], i])), r); return {tag: 'machten in Nederland', prompt: 'Zo is de macht nu in Nederland verdeeld. Welke macht is hier bezig?', beeld: SAL({kies: 'montesquieu'}), samen: 'De Eerste en Tweede Kamer keuren wetten goed, samen met de regering. De regering voert ze uit. De rechter oordeelt.', stappen: [bakken('Leg elk kaartje bij de goede macht.', M.map(m => MACHTEN[m].naam), p, 'Wie beslist over de regel? Wie doet het werk? Wie oordeelt?')]}; }
  let teveel, rest, V, mag;
  do { teveel = kies(Object.keys(PNAAM), r); rest = kies(Object.keys(PNAAM).filter(x => x !== teveel), r); V = {...Object.fromEntries(Object.keys(MACHTEN).map(m => [m, teveel])), [kies(Object.keys(MACHTEN), r)]: rest}; mag = Object.keys(GEVAL).filter(g => !uitslag(V, g).ok); } while (!mag.length);   // alleen verdelingen waarbij iets misgaat
  const g = kies(mag, r), U = uitslag(V, g);
  const leeg = Object.keys(PNAAM).find(x => x !== teveel && x !== rest);
  return {tag: 'wie heeft te veel macht?', prompt: 'Bekijk de verdeling. Eén van de drie heeft te veel macht.', beeld: {scene: 'macht', ...V, geval: g, geheim: true}, samen: `${Hf(PNAAM[teveel])} heeft twee machten. Pas als elke groep één macht heeft, kunnen ze elkaar controleren.`,
    stappen: [klik('Klik aan wie te veel macht heeft.', teveel, PNAAM, 'Tel de kaartjes boven elk hoofd.'), keuze(GEVAL[g].naam + ' ' + GEVAL[g].vraag, U.tekst, hussel([true, false], r).map(ok => ok ? 'De drie groepen controleren elkaar goed, dus het loopt eerlijk af.' : 'Er gebeurt niets, want niemand is de baas.'), r, {hint: `Kijk wie ${g === 'geld' ? 'de wetten maakt' : 'rechtspreekt'}.`, toon: {geheim: false}}),
      keuze('Hoe maak je deze verdeling eerlijker?', `Geef één macht van ${PNAAM[teveel]} aan ${PNAAM[leeg]}.`, [`Geef ${PNAAM[teveel]} ook de derde macht.`, `Geef alle machten aan ${PNAAM[rest]}.`], r, {hint: 'Montesquieu wilde drie groepen met elk één macht.', toon: {kies: null}})]};
}

/* 4 oorzaak, aanleiding, gevolg */
const OORZAAK = {
  lang: ['De derde stand betaalt bijna alle belasting.', 'Verlichte ideeën over gelijke rechten verspreiden zich.', 'De standen hebben niet dezelfde rechten.', 'Rijke burgers mogen niet meebeslissen.'],
  kort: ['De oogst van 1788 mislukt en brood wordt duur.', 'De schatkist is leeg door oorlogen.', 'De stemming per stand maakt de derde stand boos.', 'Bijna al het loon gaat op aan brood.'],
  aanl: ['Er komen steeds meer soldaten van de koning rond Parijs.', 'De koning ontslaat een populaire minister.'],
  gevolg: ['De voorrechten van de adel verdwijnen.', 'De koning verliest zijn macht.', 'Er komt een grondwet.', 'Frankrijk wordt een republiek.', 'Napoleon kan de macht grijpen.', 'Er komt een Verklaring van de rechten van de mens.']
};
function vraagOorzaak(niv, r) {
  if (r() < .5) { const O = OORZAAK; return niv === 'hv'
    ? sorteer('oorzaken ordenen', 'Zet de kaartjes op hun plek rond de bestorming van de Bastille.', 'Speelde het al lang, of pas kort voor 1789?', ['indirecte oorzaak (al lang)', 'directe oorzaak of aanleiding', 'gevolg'], [O.lang, [...O.kort, ...O.aanl], O.gevolg], 2, 'Indirect: het speelde al tientallen jaren. Direct: het gebeurde vlak voor juli 1789.', VU(3), 'Lang bestaande ongelijkheid maakte mensen ontevreden. Duur brood, geldnood en soldaten rond Parijs maakten het verschil in 1789.', r)
    : sorteer('oorzaak of gevolg?', 'Zet de kaartjes op hun plek rond de bestorming van de Bastille.', 'Kwam het ervoor, vlak ervoor of erna?', ['oorzaak', 'aanleiding', 'gevolg'], [[...O.lang, ...O.kort], O.aanl, O.gevolg], 2, 'De aanleiding is de vonk: iets wat er vlak voor gebeurde.', VU(3), 'Oorzaken maken een gebeurtenis mogelijk. De aanleiding is het laatste zetje. Gevolgen komen erna.', r); }
  return uitRijen('oorzaak en gevolg', RIJEN.oorzaak, r, magOp(niv));
}

/* 5 volgorde */
function vraagOrde(niv, r) {
  if (r() < .5) { const s = hussel(MOMENT, r).slice(0, 4).sort((a, b) => a.n - b.n); return {tag: 'volgorde', prompt: 'Zet deze gebeurtenissen in de goede volgorde.', beeld: LIJST({kaal: true}), samen: s.map(m => `${m.maand} ${m.jaar}: ${m.naam}`).join('; ') + '.', stappen: [{soort: 'volgorde', vraag: 'Wat het eerst gebeurde, staat bovenaan.', items: s.map(m => m.naam), hint: 'Denk na: kan het ene gebeuren zonder het andere? Een koning wordt bijvoorbeeld eerst afgezet.', toon: {kaal: false}}]}; }
  if (r() < .5) { const m = kies(MOMENT, r); return {tag: 'plek op de tijdlijn', prompt: 'Wanneer gebeurde dit?', groot: Hf(m.naam), beeld: LIJST({kaal: true}), samen: `${Hf(m.naam)}: ${m.maand} ${m.jaar}. ${m.tekst}`, stappen: [klik('Klik het goede moment aan.', m.id, Object.fromEntries(MOMENT.map(q => [q.id, `${q.maand} ${q.jaar}`])), m.n < 4 ? 'Het was in het eerste jaar van de revolutie.' : m.n < 8 ? 'Het was na de eerste drie gebeurtenissen, en vóór Napoleon.' : 'Het hoort bij Napoleon.', {kaal: false})]}; }
  const j = kies([1780, 1791, 1793, 1797, 1801, 1808, 1814], r), R = regering(j), an = hussel(REG.filter(x => x.id !== R.id && !(R.id === 'schrik' && x.id === 'republiek')), r).slice(0, 2); return {tag: 'wie is de baas?', prompt: `Wie regeert Frankrijk in ${j}?`, beeld: {scene: 'jaar', jaar: j, geheim: true}, samen: `${j}: ${R.naam}. ${R.tekst}`, stappen: [keuze('Kijk naar het beeld en naar het jaar.', Hf(R.naam) + '.', an.map(x => Hf(x.naam) + '.'), r, {hint: 'Zie je een koning, een vergadering of een generaal?', toon: {geheim: false}})]};
}

/* 6 voor wie geldt het? */
const ZEGT = [
  [1791, 'slaaf', 'In Parijs praten ze over vrijheid. Ik moet hier nog steeds gedwongen suikerriet kappen.'], [1791, 'dagloner', 'Ik ben vrij, zeggen ze. Maar ik betaal te weinig belasting om te mogen kiezen.'], [1791, 'edelman', 'Mijn voorrechten ben ik kwijt. Ik betaal nu belasting, net als mijn buurman.'], [1791, 'joods', 'Pas sinds deze maand ben ik burger. Mijn geloof maakt voor de wet niet meer uit.'],
  [1791, 'koopman', 'Eindelijk telt mijn stem. Ik betaal genoeg belasting en ik mag kiezen.'], [1794, 'slaaf', 'Wij kwamen in opstand. Nu heeft Frankrijk ons vrij verklaard.'], [1794, 'edelman', 'Alleen door mijn afkomst vinden ze mij verdacht. Ik slaap met mijn koffer naast mijn bed.'], [1804, 'vrouw', 'In het nieuwe wetboek staat dat ik mijn man moet gehoorzamen.'], [1788, 'boer', 'Ik betaal de koning, de kerk en mijn heer. Zelf houd ik weinig over.'], [1788, 'joods', 'Door mijn geloof mag ik in veel steden niet eens wonen.']
];
function vraagGelijk(niv, r) {
  if (r() < .35) return uitRijen('gelijke rechten', RIJEN.gelijk, r, magOp(niv));
  const [j, k, t] = kies(ZEGT, r), [s, u] = RECHT[k][JAREN.indexOf(j)], W = ['nee, hij of zij heeft geen gelijke rechten', 'voor een deel', 'ja, voor de wet gelijk aan andere burgers'];
  return {tag: `het jaar ${j}`, prompt: `‘${t}’`, beeld: {scene: 'gelijk', jaar: j, geheim: true}, samen: `${Hf(GROEP[k])} in ${j}: ${u}`, stappen: [klik('Wie zegt dit? Klik de goede persoon aan.', k, GROEP, `Het is ${j}. Let op wat deze persoon doet of mist.`), keuze('Heeft deze persoon nu gelijke rechten?', W[s], W.filter((_, i) => i !== s), r, {hint: u, toon: {geheim: false}})]};
}

/* 7 Napoleon en Nederland */
const NLB = [
  ['Stadhouder Willem V vlucht naar Engeland.', 'Patriotten komen op tegen de stadhouder.', 'Rijke regenten verdelen de banen onder elkaar.'],
  ['Iedereen moet een vaste achternaam laten opschrijven.', 'Nederland krijgt zijn eerste grondwet.', 'Lodewijk Napoleon wordt hier koning.', 'Jonge mannen moeten in het leger van Napoleon.', 'Er komt één wetboek voor het hele land.'],
  ['Willem I wordt koning.', 'Nederland en België worden samen één land.', 'Bij Waterloo vechten Nederlandse soldaten tegen Napoleon.']
];
function vraagNl(niv, r) {
  const x = r();
  if (x < .3) return sorteer('Nederland', 'Wat gebeurde er wanneer in Nederland?', 'Leg elk kaartje bij de goede tijd.', ['tot en met begin 1795', 'Franse tijd (1795–1813)', 'na 1813'], NLB, 2, 'In januari 1795 kwamen de Fransen. Eind 1813 gingen ze weg.', {scene: 'nederland'}, 'In de Franse tijd werd Nederland één land met één grondwet. Na 1813 werd het een koninkrijk.', r);
  if (x < .55) { const n = kies(NL, r); return {tag: 'wie bestuurt?', prompt: n.kern, beeld: {scene: 'nederland'}, samen: `Dit is de tijd van ${n.van} tot ${n.tot}: ${n.naam}.`, stappen: [klik('Bij welk vak hoort dit? Klik het aan.', n.id, Object.fromEntries(NL.map(q => [q.id, q.naam])), 'Zoek de naam of de persoon die erbij past.')]}; }
  if (x < .75) { const heen = r() < .5, a = TOCHT[heen ? 0 : 4], bi = heen ? 4 : 9, b = TOCHT[bi], w = a.n - b.n; return {tag: 'kaart lezen', prompt: `In ${a.maand} had Napoleon ${a.n}.000 soldaten bij ${a.plek}. In ${b.maand} waren het er bij ${b.plek} nog ${b.n}.000.`, beeld: {scene: 'tocht', stap: bi}, samen: `${a.n} − ${b.n} = ${w}. Er waren ongeveer ${w}.000 soldaten minder.`,
    stappen: [getal('Hoeveel duizend soldaten waren er minder?', w, 'duizend', `Reken uit: ${a.n} min ${b.n}.`, {}, [[a.n + b.n, 'Je hebt opgeteld. Trek de getallen van elkaar af.']], {tol: 0}), keuze('Waardoor raakte Napoleon de meeste soldaten kwijt?', 'door honger, ziekte, kou en vluchten', ['door één grote zeeslag', 'doordat ze in Moskou bleven wonen'], r, {hint: 'De lijn wordt ook dunner op plekken zonder grote veldslag.'})]}; }
  return uitRijen('Napoleon', RIJEN.napoleon, r, magOp(niv));
}

/* 8 echte bronnen: [foto, wat zie je, fout, hint, vraag, goed, fout, hint, uitleg, min] */
export const BRON = [
  ['wakker', 'Een man ligt op de grond en maakt zich los van zijn kettingen.', ['Drie mannen spelen samen een spel.', 'Een koning krijgt zijn kroon.'], 'Kijk rechts onder.', 'De twee staande mannen schrikken. Wie zijn zij?', 'een edelman en een geestelijke', ['twee boeren', 'twee rechters'], 'De een draagt een degen, de ander een lang zwart kleed.', 'De liggende man is de derde stand. Hij wordt wakker. De adel en de geestelijkheid zijn bang. Op de achtergrond breken mensen de Bastille af.'],
  ['bastille', 'Mensen vechten met kanonnen bij een groot kasteel.', ['Mensen vieren feest op een plein.', 'Mensen luisteren in een zaal.'], 'Let op de rook en de torens.', 'De prent is een paar jaar later gemaakt. Wat betekent dat voor jou?', 'De maker kan het mooier of heftiger hebben gemaakt.', ['De gebeurtenis is dus verzonnen.', 'De prent is dus een foto.'], 'De maker wilde de prent ook verkopen.', 'De Bastille werd echt bestormd. Hoe het er precies uitzag, weet je door deze prent niet zeker.'],
  ['statengeneraal', 'Honderden mannen zitten in vakken in een grote zaal.', ['Soldaten slapen in een kerk.', 'Boeren werken op het land.'], 'Kijk hoe de mensen zitten: in groepen.', 'Wat laat de plek van de koning zien?', 'Hij zit hoog, onder een troonhemel. Hij wil laten zien dat hij de baas is.', ['Hij zit tussen de boeren, want iedereen is gelijk.', 'Hij is er niet, want hij is gevlucht.'], 'Kijk helemaal achter in de zaal.', 'Dit is de opening van de Staten-Generaal in Versailles, op 5 mei 1789.'],
  ['lodewijk14', 'Een man met een grote pruik en een harnas.', ['Een man in werkkleren.', 'Een man met een baard en een boerenhoed.'], 'Kijk naar zijn haar en zijn schouder.', 'Waarom liet hij zich zo tekenen?', 'Hij wilde machtig lijken.', ['Hij wilde arm lijken.', 'Hij wilde grappig lijken.'], 'Een harnas past bij een leider die oorlogen wint.', 'Lodewijk XIV regeerde als absolute koning. Zulke prenten lieten overal zien wie de baas was.'],
  ['salon', 'Mannen en vrouwen luisteren in een kamer naar iemand die voorleest.', ['Mannen en vrouwen dansen in een zaal.', 'Kinderen krijgen les op school.'], 'Kijk naar de man aan de tafel.', 'De bijeenkomst was rond 1755, de prent is uit 1821. Waarvoor is de prent bruikbaar?', 'om te zien hoe mensen zich later een salon voorstelden', ['om precies te weten wie er die avond waren', 'om te weten hoe laat het was'], 'De maker was er zelf niet bij.', 'In een salon praatten mensen over boeken en nieuwe ideeën. De gastvrouw was hier madame Geoffrin.'],
  ['verklaring', 'Twee grote tafels met tekst, met beelden erboven.', ['Een kaart van Frankrijk.', 'Een krant met foto’s.'], 'Kijk naar de vorm van de twee tekstvakken.', 'De tafels lijken op die van de tien geboden. Waarom deed de maker dat?', 'Zo lijken de rechten heilig en voor altijd.', ['Zo weet je dat de kerk ze schreef.', 'Zo kon je ze sneller lezen.'], 'De tien geboden vonden veel mensen heel belangrijk.', 'Dit is de versie van 1793 van de Verklaring van de rechten van de mens en de burger. De eerste is uit 1789.'],
  ['guillotine', 'Een man in een wit hemd staat tussen soldaten en een geestelijke.', ['Een man krijgt een kroon op zijn hoofd.', 'Een man houdt een toespraak in een kerk.'], 'Zoek de man met het lichte hemd in het midden.', 'De maker tekent de koning rustig en waardig. Wat denkt de maker misschien?', 'Hij heeft medelijden met de koning.', ['Hij vindt de koning een lafaard.', 'Hij weet niet wie de koning is.'], 'Hoe zou een tegenstander de koning tekenen?', 'Lodewijk XVI bij de trap naar de guillotine, op 21 januari 1793. Ook in Nederland waren zulke prenten te koop.'],
  ['napoleon', 'Een man met een gouden krans, een staf en een mantel van bont.', ['Een man in het uniform van een gewone soldaat.', 'Een man met een pruik en een boek.'], 'Kijk naar zijn hoofd en zijn kleren.', 'De krans lijkt op die van een Romeinse keizer. Wat wil Napoleon laten zien?', 'Hij is even groot als de keizers van Rome.', ['Hij komt zelf uit Rome.', 'Hij wil geen macht hebben.'], 'Denk aan Caesar en Augustus.', 'Napoleon in de kleren van zijn kroning. Van dit portret zijn veel kopieën gemaakt.'],
  ['toussaint', 'Een man in een uniform met een hoed vol veren.', ['Een man met een kroon op.', 'Een man met een hamer.'], 'Kijk naar zijn hoed en zijn jas.', 'Wat zegt het uniform over hem?', 'Hij was generaal.', ['Hij was koning van Frankrijk.', 'Hij was een Nederlandse regent.'], 'De naam onder de prent is Toussaint Louverture.', 'Toussaint Louverture was zelf als slaaf geboren. Hij werd leider van de opstand op Saint-Domingue, het latere Haïti.'],
  ['rotterdam', 'Een plein vol mensen met een hoge paal of boom in het midden.', ['Een plein met een stoomtrein.', 'Een plein waarop een kasteel wordt bestormd.'], 'Kijk naar het midden.', 'Wat vieren de mensen in Rotterdam in 1795?', 'de vrijheid, nu de stadhouder weg is', ['de verjaardag van de stadhouder', 'de overwinning op Napoleon'], 'Zo’n boom heet een vrijheidsboom.', 'Een vrijheidsboom in Rotterdam in 1795. Het idee kwam uit Frankrijk.'],
  ['robespierre', 'Een eenvoudige tekening van een man van opzij.', ['Een kleurig schilderij van een koning.', 'Een foto van een generaal.'], 'Let op: er zijn alleen lijnen.', 'De prent is ruim tien jaar na zijn dood gemaakt. Is hij bruikbaar om te weten wat Robespierre dacht?', 'Nee, daarvoor heb je zijn toespraken of brieven nodig.', ['Ja, dat zie je aan zijn neus.', 'Ja, want de naam staat eronder.'], 'Bruikbaar hangt af van je vraag.', 'Robespierre had veel macht tijdens het Schrikbewind. Deze prent toont hoe hij eruitzag, niet wat hij dacht.', 'hv']
];
function vraagBron(niv, r) {
  const [f, g, ff, h, v2, g2, f2, h2, u] = kies(BRON.filter(b => !b[9] || vanaf(niv, b[9])), r);
  return {tag: 'echte bron', prompt: `Bekijk de bron. ${v2}`, beeld: foto(f, {geheim: true}), samen: u, stappen: [keuze('Wat zie je?', g, ff, r, {hint: h, toon: {geheim: false}}), keuze(v2, g2, f2, r, {hint: h2})]};
}

/* 9 stelling onderzoeken (havo/vwo) */
export const STELLING = [
  ['De revolutie bracht gelijkheid voor iedereen.', [['De adel verloor in 1789 haar voorrechten.', 'Joden kregen in 1791 dezelfde burgerrechten als anderen.', 'In 1794 schafte Frankrijk de slavernij af.'], ['Vrouwen mochten in 1791 niet kiezen.', 'Napoleon voerde de slavernij in 1802 opnieuw in.', 'Wie weinig belasting betaalde, mocht in 1791 niet kiezen.'], ['De Bastille had acht torens.', 'De oogst van 1788 was slecht.', 'Napoleon werd geboren op Corsica.']], 'Voor sommige groepen kwam er meer gelijkheid, voor andere niet of maar even.', {scene: 'gelijk', jaar: 1791}],
  ['Napoleon maakte een einde aan de idealen van de revolutie.', [['Hij kroonde zichzelf tot keizer.', 'Kranten werden streng gecontroleerd.', 'Een vrouw moest volgens zijn wetboek haar man gehoorzamen.'], ['Zijn wetboek gold voor rijke en arme mannen.', 'De voorrechten van de adel van vóór 1789 kwamen niet terug.', 'Mensen konden hogerop komen door hun talent.'], ['Hij stierf in 1821 op Sint-Helena.', 'Zijn broer Lodewijk werd koning van Holland.', 'Moskou stond in 1812 in brand.']], 'Napoleon hield de gelijkheid voor de wet, maar nam veel vrijheid weg.', foto('napoleon')],
  ['Honger was de belangrijkste oorzaak van de revolutie.', [['In juli 1789 was het brood heel duur.', 'In oktober 1789 liepen vrouwen naar Versailles om brood te eisen.', 'De oogst van 1788 was mislukt.'], ['Rijke burgers zonder honger eisten ook inspraak.', 'De derde stand wilde al vóór juli stemmen per hoofd.', 'Verlichte denkers hadden al jaren kritiek op de standen.'], ['Voltaire stierf in 1778.', 'De revolutie eindigde met Napoleon.', 'Er zaten zeven gevangenen in de Bastille.']], 'Honger bracht mensen de straat op. Maar zonder ideeën over gelijke rechten was er misschien alleen een broodoproer geweest.', {scene: 'brood', prijs: 14}],
  ['Vóór 1789 had de koning alle macht in Frankrijk.', [['De koning maakte wetten zonder gekozen parlement.', 'De koning kon mensen zonder rechter laten opsluiten.', 'De Staten-Generaal kwam na 1614 heel lang niet bijeen.'], ['De koning moest in 1789 om nieuwe belastingen vragen.', 'De adel hield plannen voor belasting tegen.', 'Hoge rechters konden een wet vertragen.'], ['De Verlichting begon niet alleen in Frankrijk.', 'Napoleon werd geboren op Corsica.', 'Een brood kostte normaal ongeveer 9 sous.']], 'Op papier had de koning alle macht. In het echt had hij de adel en de rechters nodig.', foto('lodewijk16')],
  ['De Fransen brachten Nederland vooral vrijheid.', [['In 1796 kregen Joden in Nederland dezelfde burgerrechten.', 'In 1798 kwam er een grondwet.', 'De voorrechten van de regenten verdwenen.'], ['Nederland moest Frankrijk heel veel geld betalen.', 'Napoleon maakte zijn broer koning van Holland.', 'Nederlandse jongens moesten mee in het leger van Napoleon.'], ['Willem V vluchtte in 1795 naar Engeland.', 'De winter van 1795 was koud.', 'Lodewijk Napoleon woonde een tijd in Amsterdam.']], 'Nederland kreeg nieuwe rechten, maar verloor ook zijn zelfstandigheid.', {scene: 'nederland'}],
  ['Het Schrikbewind was nodig om de revolutie te redden.', [['Frankrijk was in 1793 in oorlog met veel landen.', 'In delen van Frankrijk was opstand tegen de regering.', 'Andere koningen wilden de revolutie stoppen.'], ['Ook veel onschuldige mensen werden gedood.', 'Verdachten kregen vaak geen eerlijk proces.', 'De terreur ging door toen het leger al won.'], ['Robespierre was advocaat.', 'De Bastille werd na 1789 afgebroken.', 'Napoleon werd in 1804 keizer.']], 'De dreiging was echt. Maar veel slachtoffers waren geen gevaar voor de revolutie.', foto('robespierre')]
];
function vraagStelling(niv, r) {
  const [t, P, u, B] = kies(STELLING, r); const q = sorteer('stelling onderzoeken', `Stelling: ‘${t}’`, 'Wat doet elk feit met de stelling?', ['steunt de stelling', 'spreekt de stelling tegen', 'zegt er niets over'], P, 2, 'Vraag bij elk kaartje: wordt de stelling hierdoor sterker, zwakker, of maakt het niet uit?', B, u, r);
  q.stappen.push(keuze('Welk oordeel past het best bij deze feiten?', u, ['De stelling klopt helemaal. Er is niets tegen in te brengen.', 'De stelling is onzin. Geen enkel feit steunt haar.'], r, {hint: 'Er zijn feiten vóór en feiten tegen.'})); return q;
}

export const RIJEN = {
  oorzaak: [
    v('Hoe kwam het dat de Franse schatkist leeg was?', 'door dure oorlogen en door hoge schulden', ['doordat de boeren te veel oogstten', 'doordat de koning geen belasting vroeg'], 'Frankrijk hielp ook de opstand in Amerika.', foto('lodewijk16'), 'Frankrijk had veel geld geleend, onder meer voor de oorlog in Amerika. De rente slokte de helft van het geld op.'),
    v('Wat is een aanleiding?', 'de gebeurtenis die vlak ervoor kwam, de vonk', ['het belangrijkste gevolg', 'een oorzaak van honderd jaar eerder'], 'Denk aan hout, een lucifer en vuur.', VU(2), 'De oorzaken lagen klaar als droog hout. De aanleiding was de vonk.'),
    v('Waarom bestormden mensen de Bastille?', 'Ze zochten kruit voor hun wapens.', ['Ze zochten brood.', 'Ze wilden de koning bevrijden.'], 'Ze waren bang voor de soldaten rond Parijs.', foto('bastille'), 'In de Bastille lag kruit. Er zaten maar zeven gevangenen. Toch werd de val een symbool: de macht van de koning was niet onaantastbaar.'),
    v('Hoe hielpen verlichte ideeën mee aan de revolutie?', 'Mensen vonden de standen niet meer vanzelfsprekend.', ['Mensen kregen er meer brood door.', 'De koning schreef de ideeën zelf.'], 'Wat gebeurt er als veel mensen vragen: waarom eigenlijk?', {scene: 'salon'}, 'Een boek bestormt geen gevangenis. Maar ideeën gaven woorden aan de boosheid.'),
    v('Wat gebeurde er als het brood in Parijs heel duur werd?', 'Er kwam onrust op straat.', ['Mensen gingen meer sparen.', 'De adel ging bakken.'], 'Een dagloner gaf bijna al zijn geld uit aan brood.', {scene: 'brood', prijs: 14}, 'Op 14 juli 1789 was het brood heel duur. Bijna al het loon ging eraan op.'),
    v('Waarom riep de koning in 1789 de Staten-Generaal bijeen?', 'Hij wilde nieuwe belastingen, want hij had geld nodig.', ['Hij wilde graag een republiek.', 'Hij wilde aftreden.'], 'De Staten-Generaal was sinds 1614 niet bijeen geweest.', foto('statengeneraal'), 'De koning wilde geld. De derde stand wilde inspraak. Zo liep het anders dan hij dacht.'),
    v('Frankrijk hielp de Amerikaanse opstand tegen Engeland. Welk onbedoeld gevolg had dat?', 'meer schulden, en soldaten die vrijheidsideeën meenamen', ['Amerika werd een deel van Frankrijk', 'de adel ging meer belasting betalen'], 'Onbedoeld: de koning wilde dit niet.', foto('lodewijk16'), 'De koning wilde Engeland dwarszitten. Maar de oorlog kostte veel geld en liet zien dat een volk zonder koning kon.', H),
    v('Was de revolutie er ook gekomen met een goede oogst in 1788? Welk antwoord is het sterkst?', 'Dat weet je niet zeker, want er waren meer oorzaken tegelijk.', ['Nee, honger was de enige oorzaak.', 'Ja, een oogst heeft nooit invloed.'], 'Tel hoeveel blokken hout er liggen.', VU(1), 'Een oorzaak kan belangrijk zijn zonder de enige te zijn.', H)
  ],
  gelijk: [
    v('Olympe de Gouges schreef in 1791 een verklaring over de rechten van de vrouw. Waarom?', 'In de verklaring van 1789 waren vrouwen niet gelijk aan mannen.', ['Vrouwen hadden al meer rechten dan mannen.', 'De koning gaf haar de opdracht.'], 'Mochten vrouwen kiezen?', {scene: 'gelijk', jaar: 1791}, 'De Gouges vond: wie de doodstraf kan krijgen, moet ook mogen spreken in het parlement. In 1793 werd zij onthoofd.'),
    v('Waardoor schafte Frankrijk in 1794 de slavernij af?', 'vooral door de opstand van de tot slaaf gemaakte mensen zelf', ['doordat Napoleon dat wilde', 'doordat er geen suiker meer nodig was'], 'In augustus 1791 begon iets groots op Saint-Domingue.', foto('toussaint'), 'De mensen op Saint-Domingue bevrijdden zichzelf. Daarna besloot Parijs tot afschaffing in alle kolonies.'),
    v('Wat gebeurde er op Saint-Domingue in 1804?', 'Het werd een onafhankelijk land: Haïti.', ['Het werd een deel van Nederland.', 'Napoleon werd er koning.'], 'De bewoners versloegen het leger van Napoleon.', {scene: 'gelijk', jaar: 1804}, 'Haïti werd het eerste land dat gesticht werd door mensen die zichzelf uit slavernij hadden bevrijd.'),
    v('Wie mochten in 1791 kiezen?', 'mannen van 25 jaar of ouder die genoeg belasting betaalden', ['alle mannen en vrouwen', 'alleen de adel'], 'Niet elke man mocht het.', {scene: 'gelijk', jaar: 1791}, 'Een arme man was wel burger, maar mocht niet kiezen.'),
    v('In 1789 stond er: ‘Mensen worden vrij en met gelijke rechten geboren.’ Wat klopt?', 'In het begin gold dat niet voor iedereen.', ['Het gold meteen voor iedereen.', 'Het gold alleen voor de koning.'], 'Kijk naar de vrouw en de tot slaaf gemaakte man.', {scene: 'gelijk', jaar: 1791}, 'Mooie woorden zijn nog geen echte rechten. Wel konden groepen zich later op die woorden beroepen.'),
    v('Wanneer kregen vrouwen in Frankrijk kiesrecht?', 'in 1944', ['in 1791', 'in 1804'], 'Het duurde veel langer dan je denkt.', {scene: 'gelijk', jaar: 1804}, 'Vrouwen in Frankrijk stemden in 1945 voor het eerst. In Nederland kregen vrouwen in 1919 kiesrecht.')
  ],
  napoleon: [
    v('Welke wet van Napoleon had veel invloed in Europa?', 'één wetboek voor het hele land', ['een wet die iedereen kiesrecht gaf', 'een wet die de meter verbood'], 'Eerst had elke streek eigen regels.', {scene: 'jaar', jaar: 1806}, 'Door het wetboek van Napoleon golden overal dezelfde regels. Ook ons eigen wetboek is erop gebaseerd.'),
    v('Hoe kwam Napoleon in 1799 aan de macht?', 'Hij gebruikte soldaten om het parlement weg te jagen.', ['Hij erfde de troon van zijn vader.', 'Hij won eerlijke verkiezingen.'], 'Hij was een generaal.', {scene: 'jaar', jaar: 1800}, 'Zo’n greep naar de macht met soldaten heet een staatsgreep.'),
    v('Veel mensen waren eerst blij met Napoleon. Waarom?', 'Hij bracht rust en orde na jaren van onrust.', ['Hij schafte het leger af.', 'Hij gaf vrouwen kiesrecht.'], 'Denk aan de tijd van het Schrikbewind en de vijf directeuren.', {scene: 'jaar', jaar: 1802}, 'Mensen waren moe van het geweld. Voor rust wilden velen vrijheid inleveren.'),
    v('Waarom moest iedereen in Nederland vanaf 1811 een vaste achternaam laten opschrijven?', 'Het bestuur wilde weten wie belasting moest betalen en soldaat kon worden.', ['Napoleon verzamelde grappige namen.', 'Niemand had toen een voornaam.'], 'Een lijst met namen is handig voor een regering.', {scene: 'nederland', kies: 'frans'}, 'De meeste mensen hadden al een achternaam. Nu kwam die in een register: de burgerlijke stand. Die bestaat nog steeds.'),
    v('Welke verandering uit de Franse tijd bleef in Nederland?', 'één land met één grondwet', ['een Franse keizer', 'een leger dat voor Frankrijk vecht'], 'Vóór 1795 waren de gewesten bijna aparte landjes.', {scene: 'nederland'}, 'Nederland bleef één land. Ook de burgerlijke stand bleef.'),
    v('Napoleon noemde zich de zoon van de revolutie. Een tegenstander noemde hem een tiran. Hoe kan dat?', 'Ze kijken naar andere dingen: zijn wetten of zijn macht.', ['Een van de twee kende Napoleon niet.', 'Ze bedoelen twee verschillende mensen.'], 'Ieder oordeelt vanuit zijn eigen plek.', foto('napoleon'), 'Wie iets schrijft, heeft een eigen standpunt. Dat heet standplaatsgebondenheid.', H)
  ]
};

export const LEVELS = [
  {id: 'standen', titel: 'Drie standen en duur brood', ex: 'wie betaalt de belasting?', desc: 'Klik aan wie spreekt, reken met broodprijzen en stem mee.'},
  {id: 'denker', titel: 'Denkers van de Verlichting', ex: 'wie zou dit zeggen?', desc: 'Koppel een idee aan een denker en aan nu.'},
  {id: 'macht', titel: 'Macht verdelen', ex: 'wie heeft te veel macht?', desc: 'Bekijk een verdeling en zeg wat er misgaat.'},
  {id: 'oorzaak', titel: 'Oorzaak, aanleiding, gevolg', ex: 'hout, vonk en vuur', desc: 'Sorteer wat voor en na de bestorming kwam.'},
  {id: 'orde', titel: 'Van koning naar keizer', ex: '1789 → 1815', desc: 'Zet gebeurtenissen op volgorde en zeg wie regeert.'},
  {id: 'gelijk', titel: 'Vrijheid, maar voor wie?', ex: 'mocht zij kiezen in 1791?', desc: 'Onderzoek voor wie de nieuwe rechten golden.'},
  {id: 'nl', titel: 'Napoleon en Nederland', ex: '422.000 soldaten naar Moskou', desc: 'Wat veranderde er bij ons, en wat bleef?'},
  {id: 'bron', titel: 'Echte bronnen', ex: 'waarom schrikt de edelman?', desc: 'Bekijk prenten en schilderijen uit die tijd.'},
  {id: 'stelling', titel: 'Klopt de stelling?', ex: 'bracht de revolutie gelijkheid?', desc: 'Leg feiten bij steunt, spreekt tegen of zegt niets.', min: 'hv'},
  {id: 'mix', titel: 'Alles door elkaar', ex: 'van alles wat', desc: 'Vragen uit alle onderdelen.'}
];
export const levelsVoor = niv => LEVELS.filter(l => !l.min || vanaf(niv, l.min));
export const magOp = niv => q => !q.min || vanaf(niv, q.min);
const MAKERS = {standen: vraagStanden, denker: vraagDenker, macht: vraagMacht, oorzaak: vraagOorzaak, orde: vraagOrde, gelijk: vraagGelijk, nl: vraagNl, bron: vraagBron, stelling: vraagStelling};
export function maakVraag(level, niv, r = Math.random) {
  if (level === 'mix') level = kies(levelsVoor(niv).filter(l => l.id !== 'mix'), r).id;
  return MAKERS[level](niv, r);
}
