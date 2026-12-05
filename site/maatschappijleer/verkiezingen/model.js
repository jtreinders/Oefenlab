/* Model van het spel Verkiezingen en coalitie (vmbo-versie, solo).
 * Puur rekenwerk: geen DOM en geen opslag. Alles hangt aan een seed, zodat een spel te herhalen is.
 *
 * Opbouw
 *  - 3 dimensies: economie (−2 links … +2 rechts), cultuur (−2 progressief … +2 conservatief),
 *    vertrouwen (−2 vertrouwen in instituties … +2 anti-establishment).
 *  - 6 thema's; elk thema hoort bij één dimensie. Een partij kiest per thema een standpunt van −2 tot +2.
 *  - 14 kiezersgroepen met een plek op de dimensies, spreiding (een wolk, geen punt), wat ze belangrijk vinden
 *    en soms een binding met een partij.
 *  - Een kiezer kiest met een logitmodel: nabijheid per thema (gewogen naar belang), binding, vertrouwen en bekendheid.
 * Alle partijen zijn verzonnen. Startposities volgen herkenbare stromingen, niet echte partijen.
 */
import { verdeel } from '../zetels-verdelen/zetels.js';

/* ---------- toeval met een seed ---------- */
export function rng(seed) {
  let a = (typeof seed === 'string' ? [...seed].reduce((h, c) => Math.imul(h ^ c.charCodeAt(0), 2654435761) >>> 0, 1779033703) : seed >>> 0) || 1;
  return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const normaal = r => { let u = 0, v = 0; while (u === 0) u = r(); while (v === 0) v = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };

/* ---------- dimensies en thema's ---------- */
export const DIMENSIES = [
  { id: 'econ', naam: 'Economie', links: 'meer overheid, herverdelen', rechts: 'meer markt, minder overheid' },
  { id: 'cult', naam: 'Cultuur', links: 'progressief', rechts: 'conservatief' },
  { id: 'vertr', naam: 'Vertrouwen in de politiek', links: 'vertrouwen in instituties', rechts: 'tegen de gevestigde orde' },
];
export const THEMAS = [
  { id: 'inkomen', naam: 'Belasting en inkomen', dim: 0, standpunten: [
    'Hoge inkomens veel meer belasting, uitkeringen flink omhoog',
    'Hoge inkomens iets meer belasting, uitkeringen iets omhoog',
    'Belasting en uitkeringen blijven zoals ze zijn',
    'Lagere belasting voor werkenden, uitkeringen gelijk',
    'Veel lagere belasting voor iedereen, minder uitkeringen'],
    argumenten: ['Voorstanders van meer herverdelen: zo krijgt iedereen een eerlijke kans en kan niemand in armoede wegzakken.',
                 'Voorstanders van lagere belasting: werken moet lonen, en mensen weten zelf het best wat ze met hun geld doen.'] },
  { id: 'zorg', naam: 'Zorg', dim: 0, standpunten: [
    'Eigen risico afschaffen, de overheid regelt de zorg',
    'Eigen risico omlaag, meer geld voor de zorg',
    'Zorg blijft zoals het is',
    'Meer keuze en concurrentie tussen verzekeraars',
    'Mensen betalen meer zelf, de overheid doet minder'],
    argumenten: ['Voorstanders van meer overheid: zorg is een recht; geld mag nooit een reden zijn om niet naar de dokter te gaan.',
                 'Voorstanders van meer markt: concurrentie houdt de zorg betaalbaar, en wie meer zelf betaalt, kiest bewuster.'] },
  { id: 'wonen', naam: 'Wonen', dim: 0, standpunten: [
    'De overheid bouwt veel sociale huurwoningen en bevriest de huren',
    'Meer sociale huurwoningen en een huurplafond',
    'Een mix van huur en koop, zoals nu',
    'Minder regels, zodat bouwers sneller kunnen bouwen',
    'De markt bepaalt: geen huurregels, wel snel bouwen'],
    argumenten: ['Voorstanders van overheidsbouw: wonen is een eerste levensbehoefte; de markt bouwt te weinig betaalbare huizen.',
                 'Voorstanders van de markt: regels maken bouwen duur en traag; met minder regels komen er sneller huizen bij.'] },
  { id: 'migratie', naam: 'Migratie', dim: 1, standpunten: [
    'Meer vluchtelingen en arbeidsmigranten welkom',
    'Ruimhartig, met goede opvang en inburgering',
    'Ongeveer zoals nu',
    'Strenger: minder asielzoekers, sneller terugsturen',
    'Zo weinig mogelijk migranten, grenzen dicht waar het kan'],
    argumenten: ['Voorstanders van ruimhartig beleid: mensen in nood helpen we, en migranten vullen tekorten op de arbeidsmarkt.',
                 'Voorstanders van strenger beleid: opvang, woningen en scholen raken overvol; een land moet zelf kunnen kiezen wie er komt.'] },
  { id: 'veiligheid', naam: 'Veiligheid', dim: 1, standpunten: [
    'Vooral voorkomen: meer jongerenwerk en hulp, minder straffen',
    'Meer hulp én wat meer wijkagenten',
    'Zoals nu',
    'Meer politie en zwaardere straffen',
    'Veel zwaardere straffen, minimumstraffen invoeren'],
    argumenten: ['Voorstanders van voorkomen: hulp en kansen houden jongeren uit de criminaliteit; zware straffen alleen helpen weinig.',
                 'Voorstanders van zwaarder straffen: daders moeten de gevolgen voelen, en slachtoffers verdienen bescherming.'] },
  { id: 'democratie', naam: 'Hoe beslissen we?', dim: 2, standpunten: [
    'Deskundigen en instituties krijgen meer ruimte',
    'Vertrouw het parlement, met wat meer inspraak',
    'Zoals nu',
    'Vaker een referendum',
    'Het volk beslist vaak zelf; de gevestigde politiek moet op de schop'],
    argumenten: ['Voorstanders van instituties: ingewikkelde keuzes vragen kennis en overleg; een parlement kan afwegen en compromissen sluiten.',
                 'Voorstanders van meer zeggenschap: politici luisteren te weinig; met referenda beslissen burgers zelf over grote vragen.'] },
];

/* ---------- havo/vwo: twee extra dimensies en drie extra thema's ---------- */
export const DIMENSIES_HAVO = [...DIMENSIES,
  { id: 'klimaat', naam: 'Klimaat en natuur', links: 'snel en streng ingrijpen', rechts: 'rustig aan, economie eerst' },
  { id: 'europa', naam: 'Europa', links: 'meer samenwerken in Europa', rechts: 'meer zelf beslissen als land' },
];
export const THEMAS_HAVO = [...THEMAS,
  { id: 'klimaat', naam: 'Klimaat', dim: 3, standpunten: [
    'Zo snel mogelijk klimaatneutraal, ook als het veel kost',
    'Meer doen tegen klimaatverandering, met hulp voor mensen met weinig geld',
    'Doorgaan met de afspraken die er al zijn',
    'Rustiger aan: klimaatregels mogen niet te veel kosten',
    'Geen extra klimaatregels; eerst de economie'],
    argumenten: ['Voorstanders van snel ingrijpen: hoe langer we wachten, hoe groter en duurder de schade voor volgende generaties.',
                 'Voorstanders van rustiger aan: klimaatregels maken energie en producten duur; Nederland alleen lost het probleem niet op.'] },
  { id: 'natuur', naam: 'Landbouw en natuur', dim: 3, standpunten: [
    'Veel minder vee, zodat de natuur kan herstellen',
    'Boeren helpen natuurvriendelijk te werken, met strengere regels',
    'Zoals nu: regels én steun voor boeren',
    'Minder regels voor boeren',
    'Boeren beslissen zelf; natuurregels terugdraaien'],
    argumenten: ['Voorstanders van natuurherstel: stikstof en mest schaden planten, dieren en water; zonder gezonde natuur is er ook geen landbouw.',
                 'Voorstanders van ruimte voor boeren: boeren zorgen voor ons voedsel en hun bedrijven gaan generaties terug; strenge regels maken dat kapot.'] },
  { id: 'europa', naam: 'Europa', dim: 4, standpunten: [
    'Meer macht naar Europa: samen staan we sterker',
    'Meer samenwerken in Europa waar dat helpt',
    'Zoals nu',
    'Minder bemoeienis van Europa',
    'Nederland beslist zoveel mogelijk zelf, desnoods buiten de EU'],
    argumenten: ['Voorstanders van meer Europa: grote problemen zoals klimaat, migratie en veiligheid los je samen op; de EU is goed voor handel en banen.',
                 'Voorstanders van minder Europa: Nederlanders moeten zelf over hun land beslissen; Brussel staat ver van de burger af.'] },
];
/** Thema's en dimensies van een spel (vmbo: 6 en 3, havo/vwo: 9 en 5). */
export const themas = s => (s && s.niv === 'havo' ? THEMAS_HAVO : THEMAS);
export const dimensies = s => (s && s.niv === 'havo' ? DIMENSIES_HAVO : DIMENSIES);
const themasVan = p => (p.prog.length > THEMAS.length ? THEMAS_HAVO : THEMAS);

/* ---------- partijen (fictief) ---------- */
export const PARTIJEN = [
  { id: 'SF', naam: 'Sociaal Front',      lijsttrekker: 'Wilma Doornbos', slogan: 'Eerlijk delen, samen sterk', stroming: 'socialistisch',                   kleur: '#b91c1c', prog: [-2, -2, -2,  0,  0,  1], progH: [-1, -1,  1] },
  { id: 'OL', naam: 'Open Land',          lijsttrekker: 'Glenn Wijngaarde', slogan: 'Een open land voor iedereen', stroming: 'progressief (sociaal-liberaal)',  kleur: '#0e7490', prog: [ 0, -1,  0, -2, -2, -1], progH: [-2, -1, -2] },
  { id: 'GT', naam: 'Groene Toekomst',    lijsttrekker: 'Bram Veenstra', slogan: 'Kies voor morgen', stroming: 'groen',                           kleur: '#4d7c0f', prog: [-1, -2, -1, -2, -1, -1], progH: [-2, -2, -1] },
  { id: 'VK', naam: 'Vrije Keuze',        lijsttrekker: 'Anjali Ramdat', slogan: 'Jij bepaalt', stroming: 'liberaal (rechts-liberaal)',      kleur: '#1d4ed8', prog: [ 2,  1,  2, -1,  0, -1], progH: [ 0,  1,  0] },
  { id: 'TO', naam: 'Traditie en Orde',   lijsttrekker: 'Monique Brugman', slogan: 'Veilig en vertrouwd', stroming: 'conservatief',                    kleur: '#334155', prog: [ 1,  1,  1,  2,  1,  0], progH: [ 1,  1,  1] },
  { id: 'GP', naam: 'Gemeenschapspartij', lijsttrekker: 'Emmanuel Owusu', slogan: 'Samen zorgen voor elkaar', stroming: 'confessioneel',                   kleur: '#7c3aed', prog: [ 0,  0, -1,  1,  2, -1], progH: [-1,  0,  0] },
  { id: 'SV', naam: 'Stem van het Volk',  lijsttrekker: 'Erwin Hulshof', slogan: 'Eindelijk weer luisteren', stroming: 'populistisch (links-conservatief)', kleur: '#b45309', prog: [-1, -1, -1,  2,  1,  2], progH: [ 1,  2,  2] },
  { id: 'ZP', naam: 'Zilveren Partij',    lijsttrekker: 'Gülay Arslan', slogan: 'Zekerheid voor later', stroming: 'doelgroep: ouderen',              kleur: '#64748b', prog: [-1, -2,  0,  1,  0,  1], progH: [ 0,  0,  1], doelgroep: true },
  { id: 'LD', naam: 'Land en Dorp',       lijsttrekker: 'Sjoerd Kingma', slogan: 'Een sterk platteland', stroming: 'doelgroep: platteland en boeren', kleur: '#65a30d', prog: [ 1,  0,  1,  1,  1,  1], progH: [ 1,  2,  1], doelgroep: true },
];

/* ---------- kiezersgroepen (aandeel in %, plek op econ/cult/vertr, belang per thema) ---------- */
export const GROEPEN = [
  { id: 'stud',  naam: 'Studenten',                        aandeel: 6,  pos: [-0.95, -1.75, -0.2], belang: [0.8, 0.6, 2.0, 0.8, 0.5, 0.8], posH: [-1.2, -0.8], belangH: [1.6, 0.8, 0.8], media: 'online' },
  { id: 'jong',  naam: 'Jonge werkenden in de stad',       aandeel: 8,  pos: [ 0.55, -1.25, -0.2], belang: [1.4, 0.6, 1.8, 0.8, 0.7, 0.6], posH: [-0.6, -0.6], belangH: [1.0, 0.6, 0.7], media: 'online' },
  { id: 'zzp',   naam: "Zzp'ers en ondernemers",           aandeel: 8,  pos: [ 1.35, -0.05, -0.1], belang: [1.8, 0.7, 0.9, 0.9, 0.9, 0.7], posH: [0.4, -0.1], belangH: [0.7, 0.7, 0.8], media: 'krant' },
  { id: 'hoog',  naam: 'Hogere inkomens',                  aandeel: 6,  pos: [ 1.25, -0.55, -0.8], belang: [1.7, 0.8, 0.7, 0.8, 0.8, 0.6], posH: [0.2, -0.6], belangH: [0.8, 0.6, 1.0], media: 'krant' },
  { id: 'zorgw', naam: 'Werkenden in zorg en onderwijs',   aandeel: 9,  pos: [-1.05, -0.75, -0.4], belang: [1.0, 1.9, 1.1, 0.8, 0.7, 0.6], posH: [-0.6, -0.4], belangH: [0.9, 0.7, 0.6], media: 'tv' },
  { id: 'logi',  naam: 'Werkenden in logistiek en bouw',   aandeel: 9,  pos: [-0.55,  0.75,  1], belang: [1.4, 0.9, 1.1, 1.5, 1.2, 1.0], posH: [0.6, 0.7], belangH: [0.7, 0.8, 1.0], media: 'online' },
  { id: 'krimp', naam: "Huurders in krimpregio's",         aandeel: 5,  pos: [-1.15,  0.65,  1.4], belang: [1.3, 1.3, 1.3, 1.3, 1.0, 1.3], posH: [0.7, 0.9], belangH: [0.6, 0.8, 1.1], media: 'tv' },
  { id: 'gezin', naam: 'Gezinnen in nieuwbouwwijken',      aandeel: 10, pos: [ 0.25,  0.05,  0.1], belang: [1.4, 1.0, 1.2, 1.0, 1.0, 0.6], posH: [0.2, 0.1], belangH: [0.8, 0.7, 0.7], media: 'tv' },
  { id: 'pens',  naam: 'Gepensioneerden',                  aandeel: 12, pos: [-0.35,  0.55,  0.2], belang: [1.2, 1.8, 0.6, 1.1, 1.2, 0.7], posH: [0.4, 0.5], belangH: [0.6, 0.7, 0.9], media: 'tv', binding: { ZP: 1.2 } },
  { id: 'kerk',  naam: 'Kerkelijke kiezers',               aandeel: 6,  pos: [-0.05,  0.95, -0.6], belang: [0.9, 1.0, 0.9, 1.0, 1.3, 0.8], posH: [0.0, 0.3], belangH: [0.9, 0.9, 0.7], media: 'krant', binding: { GP: 1.0 } },
  { id: 'boer',  naam: 'Boeren en platteland',             aandeel: 5,  pos: [ 0.45,  0.65,  0.9], belang: [1.2, 0.9, 0.7, 1.0, 1.0, 1.2], posH: [1.0, 0.7], belangH: [0.9, 2.0, 0.9], media: 'krant', binding: { LD: 1.6 } },
  { id: 'milieu',naam: 'Milieubewuste stedelingen',        aandeel: 5,  pos: [-1.15, -1.65, -0.6], belang: [0.9, 0.8, 1.0, 1.0, 0.6, 0.8], posH: [-1.7, -1.0], belangH: [2.0, 1.4, 0.8], media: 'online', binding: { GT: 1.6 } },
  { id: 'uitk',  naam: 'Mensen met een uitkering',         aandeel: 5,  pos: [-1.75, -0.05,  1.2], belang: [2.0, 1.4, 1.3, 0.8, 0.8, 1.1], posH: [0.4, 0.6], belangH: [0.5, 0.5, 0.8], media: 'tv' },
  { id: 'kennis',naam: 'Ambtenaren en kenniswerkers',      aandeel: 6,  pos: [-0.35, -1.15, -1], belang: [1.0, 0.9, 1.0, 0.9, 0.8, 1.2], posH: [-0.7, -1.0], belangH: [1.0, 0.8, 1.1], media: 'krant' },
];

/** Plek en belang van een groep, ook voor de extra havo/vwo-dimensies en -thema's. */
export const gPos = (g, d) => (d < 3 ? g.pos[d] : g.posH[d - 3]);
export const gBelang = (g, i) => (i < 6 ? g.belang[i] : g.belangH[i - 6]);

export const MEDIA = { online: 'social media', tv: 'tv', krant: 'krant en radio' };
export const KIEZERS = 10_400_000;   // geldige stemmen (orde van grootte van een Tweede Kamerverkiezing)
const SPREIDING = 0.75, PER_GROEP = 60, K = 0.42, SCHAAL = 1;

/* ---------- campagne-acties en gebeurtenissen ---------- */
export const ACTIES = [
  { id: 'debat',  naam: 'Tv-debat',             uitleg: 'Veel kijkers. Een sterk debat geeft vertrouwen, een uitglijder kost vertrouwen.', bekend: 0.10, risico: true },
  { id: 'social', naam: 'Social media-campagne', uitleg: 'Bereikt vooral kiezers die online nieuws volgen. Een rel verspreidt zich ook snel.', media: 'online', bonus: 0.35, bekend: 0.04, risico: 'klein' },
  { id: 'krant',  naam: 'Interview in krant en radio', uitleg: 'Rustig je verhaal uitleggen. Bereikt vooral krantlezers.', media: 'krant', bonus: 0.3, vertrouwen: 0.05 },
  { id: 'deuren', naam: 'Langs de deuren',       uitleg: 'Kost veel tijd, maar mensen onthouden het. Werkt bij één kiezersgroep die je kiest.', groep: true, bonus: 0.5 },
  { id: 'reclame',naam: 'Tv-reclame',            uitleg: 'Meer mensen kennen je partij. Vertrouwen win je er niet mee.', media: 'tv', bonus: 0.15, bekend: 0.08 },
];
export const GEBEURTENISSEN = [
  { id: 'energie', titel: 'Energieprijzen stijgen', tekst: 'Gas en stroom worden veel duurder. Veel mensen maken zich zorgen over hun inkomen.', belang: { inkomen: 0.5 }, schuif: [-0.1, 0, 0.1] },
  { id: 'wachtlijst', titel: 'Lange wachtlijsten in de zorg', tekst: 'Patiënten wachten maanden op een operatie.', belang: { zorg: 0.6 } },
  { id: 'woningnood', titel: 'Woningnood in het nieuws', tekst: 'Jongeren kunnen geen huis vinden. Huren stijgen hard.', belang: { wonen: 0.6 } },
  { id: 'asiel', titel: 'Veel asielzoekers in korte tijd', tekst: 'Opvangcentra zitten vol. Gemeenten zoeken snel nieuwe plekken.', belang: { migratie: 0.7 }, schuif: [0, 0.15, 0.05] },
  { id: 'geweld', titel: 'Geweld in een grote stad', tekst: 'Na een reeks schietpartijen willen inwoners dat er iets gebeurt.', belang: { veiligheid: 0.6 }, schuif: [0, 0.1, 0] },
  { id: 'krimp', titel: 'De economie krimpt', tekst: 'Bedrijven ontslaan mensen. De werkloosheid stijgt.', belang: { inkomen: 0.4 }, schuif: [-0.1, 0, 0.1] },
  { id: 'meevaller', titel: 'Meevaller voor de schatkist', tekst: 'De overheid houdt geld over. Partijen ruziën over wat ermee moet.', belang: { inkomen: 0.2, zorg: 0.2 }, schuif: [0.05, 0, -0.05] },
  { id: 'oorlog', titel: 'Oorlog buiten de EU', tekst: 'Prijzen stijgen en er komen vluchtelingen op gang.', belang: { inkomen: 0.3, migratie: 0.3 }, schuif: [0, 0.05, -0.1] },
  { id: 'pandemie', titel: 'Een nieuw virus', tekst: 'Ziekenhuizen lopen vol. Er komen maatregelen.', belang: { zorg: 0.6, democratie: 0.2 }, schuif: [-0.05, 0, -0.1] },
  { id: 'schandaal', titel: 'Schandaal', tekst: 'Een kandidaat van {partij} blijkt te hebben gelogen over onkosten.', schandaal: true, belang: { democratie: 0.4 }, schuif: [0, 0, 0.1] },
  { id: 'debatwinst', titel: 'Sterk optreden', tekst: 'De lijsttrekker van {partij} krijgt veel lof na een interview.', winst: true },
  { id: 'rustig', titel: 'Een rustige week', tekst: 'Er gebeurt weinig. Iedereen voert gewoon campagne.' },
];
/* Extra nieuws in havo/vwo (de beelden zijn hergebruikt). */
export const GEBEURTENISSEN_HAVO = [...GEBEURTENISSEN,
  { id: 'hitte', beeld: 'energie', titel: 'Hittegolf en droogte', tekst: 'Rivieren staan laag, boeren mogen niet sproeien. Het klimaat is weer volop in het nieuws.', belang: { klimaat: 0.6, natuur: 0.3 }, schuif: [0, 0, 0, -0.15, 0] },
  { id: 'boerenprotest', beeld: 'krimp', titel: 'Boerenprotest', tekst: 'Boeren rijden met trekkers naar Den Haag. Ze zijn boos over nieuwe natuurregels.', belang: { natuur: 0.7 }, schuif: [0, 0.05, 0.1, 0.1, 0] },
  { id: 'eutop', beeld: 'meevaller', titel: 'Europese top', tekst: 'Regeringsleiders van de EU maken afspraken over geld, grenzen en defensie.', belang: { europa: 0.6, migratie: 0.2 } },
];

/* ---------- een nieuw spel ---------- */
export function nieuwSpel({ seed = String(Date.now() % 1e9), partijSpeler = null, eigenProgramma = null, doelgroep = null, rondes = 4, niv = 'vmbo' } = {}) {
  const havo = niv === 'havo';
  const r = rng(seed);
  const dg = doelgroep || (r() < 0.5 ? 'ZP' : 'LD');
  const partijen = PARTIJEN.filter(p => !p.doelgroep || p.id === dg).map(p => ({
    id: p.id, naam: p.naam, stroming: p.stroming, kleur: p.kleur, prog: havo ? [...p.prog, ...p.progH] : p.prog.slice(), lijsttrekker: p.lijsttrekker, slogan: p.slogan, bekend: p.doelgroep ? 0.55 : 0.8, vertrouwen: 0, bonus: {},
  }));
  if (partijSpeler === 'EIGEN') {
    partijen.push({ id: 'JIJ', naam: 'Jouw partij', stroming: 'eigen partij', kleur: '#86198f', lijsttrekker: 'Jij', slogan: '', prog: (eigenProgramma || new Array(havo ? 9 : 6).fill(0)).slice(0, havo ? 9 : 6), bekend: 0.45, vertrouwen: 0.1, bonus: {} });
  }
  // kiezers: per groep een wolk van PER_GROEP kiezers (vaste trekking uit de seed)
  const kiezers = [];
  GROEPEN.forEach((g, gi) => { for (let i = 0; i < PER_GROEP; i++) kiezers.push({ g: gi, x: (havo ? [...g.pos, ...g.posH] : g.pos).map(v => v + SPREIDING * normaal(r)) }); });
  return {
    seed, niv: havo ? 'havo' : 'vmbo', ronde: 0, rondes, speler: partijSpeler === 'EIGEN' ? 'JIJ' : partijSpeler, partijen, kiezers,
    belang: (havo ? THEMAS_HAVO : THEMAS).map(() => 1), schuif: new Array(havo ? 5 : 3).fill(0), log: [], peilingen: [], fase: 'campagne', rTeller: 0,
  };
}
const rand = s => { const r = rng(s.seed + ':' + (s.rTeller++)); return r(); };

/** Positie van een partij op de dimensies: gemiddelde van haar standpunten per dimensie. */
export function positie(p) {
  const T = themasVan(p), Dm = T === THEMAS ? DIMENSIES : DIMENSIES_HAVO;
  return Dm.map((_, d) => { const t = T.map((th, i) => th.dim === d ? p.prog[i] : null).filter(v => v !== null); return t.reduce((a, b) => a + b, 0) / t.length; });
}

/* ---------- stemmen ---------- */
function nut(s, k, p, gi) {
  const g = GROEPEN[gi];
  let u = 0;
  themas(s).forEach((t, i) => { const x = k.x[t.dim] + s.schuif[t.dim]; const d = x - p.prog[i]; u -= K * gBelang(g, i) * s.belang[i] * d * d; });
  u += (g.binding?.[p.id] || 0);
  u += 1.1 * p.vertrouwen + 0.9 * Math.log(Math.max(0.05, p.bekend));
  u += (p.bonus[g.id] || 0);
  return u * SCHAAL;
}
/** Verwachte stemaandelen per partij, en per groep. */
export function stemmen(s) {
  const P = s.partijen.length, tot = new Array(P).fill(0), perGroep = GROEPEN.map(() => new Array(P).fill(0));
  for (const k of s.kiezers) {
    const u = s.partijen.map(p => nut(s, k, p, k.g)), m = Math.max(...u);
    const e = u.map(v => Math.exp(v - m)), som = e.reduce((a, b) => a + b, 0);
    const w = GROEPEN[k.g].aandeel / PER_GROEP;
    e.forEach((v, i) => { tot[i] += w * v / som; perGroep[k.g][i] += v / som / PER_GROEP; });
  }
  const som = tot.reduce((a, b) => a + b, 0);
  return { aandeel: tot.map(v => v / som), perGroep };
}
/** Uitslag in stemmen en zetels (met de rekenkern van Zetels verdelen). */
export function uitslag(s) {
  const a = stemmen(s).aandeel;
  const st = a.map(v => Math.round(v * KIEZERS));
  const u = verdeel(st);
  return { stemmen: st, ...u };
}
/** Peiling: echte stand plus een steekproeffout (ongeveer 1000 ondervraagden). */
export function peiling(s) {
  const a = stemmen(s).aandeel, n = 1000;
  const p = a.map(v => Math.max(0, v + normaal(() => rand(s)) * Math.sqrt(v * (1 - v) / n)));
  const som = p.reduce((x, y) => x + y, 0);
  const pct = p.map(v => v / som);
  return { pct, zetels: pct.map(v => Math.round(v * 150)), marge: 2 };
}

/* ---------- campagne ---------- */
/** Een actie van partij pi. extra.groep = index kiezersgroep (bij 'deuren'). Geeft een verslag terug. */
export function doeActie(s, pi, actieId, extra = {}) {
  const p = s.partijen[pi], a = ACTIES.find(x => x.id === actieId);
  let tekst = `${p.naam}: ${a.naam.toLowerCase()}.`, toon = 'info';
  if (a.bekend) p.bekend = Math.min(1, p.bekend + a.bekend);
  if (a.vertrouwen) p.vertrouwen += a.vertrouwen;
  if (a.media) GROEPEN.forEach(g => { if (g.media === a.media) p.bonus[g.id] = (p.bonus[g.id] || 0) + a.bonus; });
  if (a.groep) { const g = GROEPEN[extra.groep ?? 0]; p.bonus[g.id] = (p.bonus[g.id] || 0) + a.bonus; tekst = `${p.naam} ging langs de deuren bij: ${g.naam.toLowerCase()}.`; }
  if (a.risico === true && extra.debat) {
    const r = debatEffect(s, pi, extra.debat.thema, extra.debat.keuze); tekst = r.tekst; toon = r.toon;
  } else if (a.risico === true) {
    const x = rand(s);
    if (x < 0.55) { p.vertrouwen += 0.18; tekst = `${p.naam} deed het sterk in het tv-debat.`; toon = 'good'; }
    else if (x < 0.82) { tekst = `${p.naam} deed het gemiddeld in het tv-debat.`; }
    else { p.vertrouwen -= 0.22; tekst = `${p.naam} maakte een uitglijder in het tv-debat.`; toon = 'bad'; }
  } else if (a.risico === 'klein' && rand(s) < 0.12) { p.vertrouwen -= 0.15; tekst = `Een filmpje van ${p.naam} leidt tot een rel op social media.`; toon = 'bad'; }
  return { tekst, toon };
}
/* ---------- debatmoment ---------- */
export const DEBATVRAGEN = [
  'Moeten mensen met een hoog inkomen meer belasting betalen, zodat er meer geld is voor mensen met weinig geld?',
  'De zorg wordt steeds duurder. Moet de overheid meer betalen, of moeten mensen meer zelf betalen?',
  'Jongeren vinden geen huis. Moet de overheid zelf bouwen, of moeten bouwers meer vrijheid krijgen?',
  'Moet Nederland meer of minder mensen toelaten die hier willen wonen?',
  'Wat werkt beter tegen criminaliteit: zwaarder straffen of meer voorkomen?',
  'Moeten burgers vaker zelf beslissen via een referendum?',
  'Moet Nederland sneller en strenger optreden tegen klimaatverandering, ook als dat geld kost?',
  'Moeten er minder koeien en varkens komen om de natuur te beschermen?',
  'Moet Europa meer of minder te zeggen hebben over Nederland?',
];
/** Antwoord in het debat: 'eigen' (je eigen standpunt), 'midden' (een middenweg) of 'ontwijken'.
 *  Eigen: kiezers dicht bij je standpunt waarderen dat, kiezers ver weg haken iets af; je wint wat vertrouwen.
 *  Midden: kiezers in het midden van dat thema waarderen dat; je eigen achterban twijfelt als je standpunt uitgesproken is.
 *  Ontwijken: kost vertrouwen. */
export function debatEffect(s, pi, ti, keuze) {
  const p = s.partijen[pi], t = themas(s)[ti], st = p.prog[ti];
  const bij = (g, v) => { p.bonus[g.id] = (p.bonus[g.id] || 0) + v; };
  if (keuze === 'ontwijken') { p.vertrouwen -= 0.12; return { tekst: `${p.naam} ontweek de vraag over ${t.naam.toLowerCase()} in het tv-debat. Kijkers vonden dat zwak.`, toon: 'bad' }; }
  let plus = 0, min = 0;
  GROEPEN.forEach(g => {
    const x = gPos(g, t.dim) + s.schuif[t.dim], w = gBelang(g, ti);
    if (keuze === 'eigen') { const d = Math.abs(x - st); if (d < 1) { bij(g, 0.3 * w); plus++; } else if (d >= 2) { bij(g, -0.15 * w); min++; } }
    else { if (Math.abs(x) < 0.8) { bij(g, 0.22 * w); plus++; } if (Math.abs(st) === 2 && Math.abs(x - st) < 1) { bij(g, -0.15 * w); min++; } }
  });
  if (keuze === 'eigen') p.vertrouwen += 0.06;
  const tekst = keuze === 'eigen'
    ? `${p.naam} gaf in het tv-debat een duidelijk antwoord over ${t.naam.toLowerCase()}. ${plus} kiezersgroepen vonden dat sterk${min ? `, ${min} groepen haakten af` : ''}.`
    : `${p.naam} koos in het tv-debat een middenweg over ${t.naam.toLowerCase()}. ${plus} groepen in het midden vonden dat verstandig${min ? `, maar ${min} groepen van de eigen achterban twijfelen` : ''}.`;
  return { tekst, toon: plus > min ? 'good' : plus < min ? 'bad' : 'info' };
}

/** Exitpoll: de uitslag plus een afwijking van ongeveer 1 tot 2 zetels per partij. */
export function exitpoll(s, zetels) {
  const z = zetels.map(v => Math.max(0, v + Math.round(normaal(() => rand(s)) * 1.3)));
  let som = z.reduce((a, b) => a + b, 0);
  while (som !== 150) { const i = Math.floor(rand(s) * z.length); if (som > 150 && z[i] > 0) { z[i]--; som--; } else if (som < 150) { z[i]++; som++; } }
  return z;
}

/** Framing: de partij zet een thema op de agenda. Dat thema wordt voor alle kiezers iets belangrijker. */
export function framing(s, pi, themaIndex) { s.belang[themaIndex] = Math.min(2.5, s.belang[themaIndex] + 0.18); }

/** Computerpartij kiest een thema waar haar standpunt veel kiezers aanspreekt, en twee acties. */
export function computerZet(s, pi) {
  const p = s.partijen[pi];
  const t = themas(s).map((_, i) => i).sort((a, b) => Math.abs(p.prog[b]) - Math.abs(p.prog[a]) || rand(s) - 0.5)[0];
  framing(s, pi, t);
  const kies = () => ACTIES[Math.floor(rand(s) * ACTIES.length)].id;
  const a1 = kies(); let a2 = kies(); if (a2 === a1) a2 = 'krant';
  const groep = () => Math.floor(rand(s) * GROEPEN.length);
  return [doeActie(s, pi, a1, { groep: groep() }), doeActie(s, pi, a2, { groep: groep() })];
}

/** Gebeurtenis voor deze ronde. */
export function trekGebeurtenis(s) {
  const L = s.niv === 'havo' ? GEBEURTENISSEN_HAVO : GEBEURTENISSEN;
  const e = L[Math.floor(rand(s) * L.length)];
  let tekst = e.tekst;
  if (e.belang) Object.entries(e.belang).forEach(([id, v]) => { const i = themas(s).findIndex(t => t.id === id); if (i >= 0) s.belang[i] = Math.min(2.5, s.belang[i] + v); });
  if (e.schuif) e.schuif.forEach((v, d) => { if (d < s.schuif.length) s.schuif[d] += v; });
  if (e.schandaal || e.winst) {
    const pi = Math.floor(rand(s) * s.partijen.length), p = s.partijen[pi];
    tekst = tekst.replace('{partij}', p.naam);
    p.vertrouwen += e.schandaal ? -0.4 : 0.2;
    return { ...e, tekst, partij: pi };
  }
  return { ...e, tekst };
}
/** Belang zakt elke ronde iets terug: nieuws raakt oud. */
export function nieuwsVeroudert(s) { s.belang = s.belang.map(b => 1 + (b - 1) * 0.75); }

/** Een hele ronde: gebeurtenis, zetten van alle computerpartijen, peiling. De speler heeft zijn zet al gedaan. */
export function speelRonde(s, spelerIndex = -1) {
  const verslag = [], mens = [].concat(spelerIndex);
  const ev = trekGebeurtenis(s);
  s.partijen.forEach((_, pi) => { if (!mens.includes(pi)) verslag.push(...computerZet(s, pi)); });
  const pl = peiling(s);
  s.peilingen.push(pl.zetels);
  s.ronde++;
  nieuwsVeroudert(s);
  return { gebeurtenis: ev, verslag, peiling: pl };
}

/* ---------- formatie ---------- */
/** Afstand tussen twee partijen per dimensie (absoluut verschil) en in totaal. */
export function afstand(a, b) { const pa = positie(a), pb = positie(b); const per = pa.map((v, d) => Math.abs(v - pb[d])); return { per, totaal: Math.hypot(...per) }; }
/** Wil partij b met partij a praten? Te ver weg = nee. */
export function wilPraten(a, b) { const { per, totaal } = afstand(a, b); return totaal <= 3.2 * Math.sqrt(per.length / 3) && Math.max(...per) < 3; }
/** Breekpunten: thema's waar een partij sterk in gelooft (|standpunt| = 2). */
export const breekpunten = p => p.prog.map((_, i) => i).filter(i => Math.abs(p.prog[i]) === 2);
/** Tevredenheid van een partij met een akkoord: 100% = alles zoals in het eigen programma. */
export function tevredenheid(p, akkoord) {
  const max = p.prog.length * 4;
  const d = p.prog.reduce((a, _, i) => a + Math.abs(p.prog[i] - akkoord[i]) * (Math.abs(p.prog[i]) === 2 ? 1.5 : 1), 0);
  return Math.max(0, Math.round(100 * (1 - d / (max * 1.25))));
}
/** Breekt de partij met dit akkoord? Ja, als een breekpunt 2 of meer stappen wordt weggeschoven, of tevredenheid < 50%. */
export function stapTOp(p, akkoord) {
  const kapot = breekpunten(p).filter(i => Math.abs(p.prog[i] - akkoord[i]) >= 2);
  return { kapot, weg: kapot.length > 0 || tevredenheid(p, akkoord) < 50 };
}
/** Voorstel voor een compromis per thema: gewogen naar zetels, afgerond.
 *  Waar een partij een breekpunt heeft, blijft het voorstel binnen één stap van dat breekpunt (als dat kan). */
export function compromis(partijen, zetels) {
  const tot = zetels.reduce((a, b) => a + b, 0);
  return partijen[0].prog.map((_, i) => {
    let v = Math.round(partijen.reduce((a, p, k) => a + p.prog[i] * zetels[k], 0) / tot);
    let lo = -2, hi = 2;
    partijen.forEach(p => { if (Math.abs(p.prog[i]) === 2) { lo = Math.max(lo, p.prog[i] - 1); hi = Math.min(hi, p.prog[i] + 1); } });
    if (lo <= hi) v = Math.min(hi, Math.max(lo, v));
    return v;
  });
}

/* ---------- blokken (voor de balanstest en de terugblik) ---------- */
export const blok = p => { const [e, c] = positie(p); return e + c > 0.4 ? 'rechts' : e + c < -0.4 ? 'links' : 'midden'; };
