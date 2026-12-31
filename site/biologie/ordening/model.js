/* Leven en ordening – gegevens en regels (geen DOM). */
/** De levenskenmerken. De eerste drie horen samen bij de stofwisseling. */
export const KENMERK = [
  { id: 'voeden', n: 'voeden' }, { id: 'ademen', n: 'ademhalen' }, { id: 'uitscheiden', n: 'uitscheiden' }, { id: 'groeien', n: 'groeien' },
  { id: 'voortplanten', n: 'voortplanten' }, { id: 'reageren', n: 'reageren op prikkels' }, { id: 'bewegen', n: 'bewegen' }
];
/** Wat je kunt onderzoeken. `ja`: kenmerken die het echt heeft. `lijkt`: het lijkt erop, maar het is iets anders. */
const ALLES = KENMERK.map(k => k.id);
export const DING = {
  hond: { n: 'hond', stand: 'levend', ja: ALLES, zin: 'Een hond heeft alle levenskenmerken.' },
  boom: { n: 'eik', stand: 'levend', ja: ALLES, zin: 'Een boom beweegt langzaam: bladeren draaien naar het licht en wortels groeien naar water.' },
  bacterie: { n: 'bacterie', stand: 'levend', ja: ALLES, zin: 'Een bacterie is maar één cel. Toch heeft hij alle levenskenmerken.' },
  zwam: { n: 'paddenstoel', stand: 'levend', ja: ALLES, zin: 'Een schimmel groeit, voedt zich en maakt sporen. Bewegen gaat door te groeien.' },
  vuur: { n: 'vuur', stand: 'levenloos', ja: [], lijkt: ['voeden', 'ademen', 'uitscheiden', 'groeien', 'bewegen'], zin: 'Vuur lijkt te eten en te groeien. Maar het heeft geen cellen en het reageert niet zelf op prikkels.' },
  robot: { n: 'robotstofzuiger', stand: 'levenloos', ja: [], lijkt: ['voeden', 'reageren', 'bewegen'], zin: 'Een robot beweegt en reageert op een muur. Maar hij groeit niet en krijgt geen jongen.' },
  steen: { n: 'steen', stand: 'levenloos', ja: [], zin: 'Een steen heeft nooit geleefd. Hij is levenloos.' },
  plank: { n: 'houten plank', stand: 'dood', ja: [], zin: 'Een plank komt van een boom. Die boom leefde. Het hout is nu dood.' },
  schelp: { n: 'lege schelp', stand: 'dood', ja: [], zin: 'De schelp is gemaakt door een levend dier. Dat dier is er niet meer.' }
};
export const STAND = { levend: 'levend', dood: 'dood', levenloos: 'levenloos' };

/** De vier rijken en de cel. */
export const RIJK = {
  bacterie: { n: 'bacteriën', kern: false, wand: true, groen: false, sil: 'bacterie', cellen: 'altijd één cel', eet: 'nemen meestal voedingsstoffen op uit hun omgeving' },
  schimmel: { n: 'schimmels', kern: true, wand: true, groen: false, sil: 'zwam', cellen: 'één cel (gist) of lange draden van cellen', eet: 'verteren dode resten of een ander organisme' },
  plant: { n: 'planten', kern: true, wand: true, groen: true, sil: 'zonnebloem', cellen: 'veel cellen', eet: 'maken zelf suiker met licht' },
  dier: { n: 'dieren', kern: true, wand: false, groen: false, sil: 'kat', cellen: 'bijna altijd veel cellen', eet: 'eten andere organismen' }
};
/** Welk rijk past bij deze cel? undefined als de combinatie niet voorkomt. */
export const rijkVan = c => Object.keys(RIJK).find(k => ['kern', 'wand', 'groen'].every(q => RIJK[k][q] === !!c[q]));

/** Groepen dieren. */
export const GROEP = {
  zoogdier: { n: 'zoogdieren', een: 'zoogdier', wervel: true, huid: 'haren', adem: 'longen', jong: 'levend geboren, drinkt melk', temp: 'altijd ongeveer gelijk' },
  vogel: { n: 'vogels', een: 'vogel', wervel: true, huid: 'veren', adem: 'longen', jong: 'ei met harde schaal', temp: 'altijd ongeveer gelijk' },
  reptiel: { n: 'reptielen', een: 'reptiel', wervel: true, huid: 'droge schubben', adem: 'longen', jong: 'ei met leerachtige schaal', temp: 'verandert mee met de omgeving' },
  amfibie: { n: 'amfibieën', een: 'amfibie', wervel: true, huid: 'dun en vochtig', adem: 'eerst kieuwen, later longen en huid', jong: 'eieren zonder schaal, in water', temp: 'verandert mee met de omgeving' },
  vis: { n: 'vissen', een: 'vis', wervel: true, huid: 'schubben met slijm', adem: 'kieuwen', jong: 'eieren zonder schaal, in water', temp: 'verandert mee met de omgeving' },
  geleed: { n: 'geleedpotigen', een: 'geleedpotige', wervel: false, huid: 'hard pantser, poten met gewrichten' },
  week: { n: 'weekdieren', een: 'weekdier', wervel: false, huid: 'zacht lijf, vaak met een schelp of huisje' },
  worm: { n: 'ringwormen', een: 'ringworm', wervel: false, huid: 'zacht lijf dat uit ringen bestaat' },
  stekel: { n: 'stekelhuidigen', een: 'stekelhuidige', wervel: false, huid: 'stekels of knobbels, vaak vijf gelijke delen' },
  netel: { n: 'neteldieren', een: 'neteldier', wervel: false, huid: 'zacht lijf, tentakels met netelcellen' }
};
export const DIER = {
  kat: { n: 'kat', g: 'zoogdier' }, dolfijn: { n: 'dolfijn', g: 'zoogdier', eigen: { huid: 'bijna kaal, pasgeboren met enkele haren' }, let: 'Een dolfijn leeft in zee, maar ademt met longen en geeft melk.' }, vleermuis: { n: 'vleermuis', g: 'zoogdier', let: 'Een vleermuis vliegt, maar heeft haren en geeft melk.' },
  merel: { n: 'merel', g: 'vogel' }, pinguin: { n: 'pinguïn', g: 'vogel', let: 'Een pinguïn kan niet vliegen, maar heeft wel veren.' },
  hagedis: { n: 'hagedis', g: 'reptiel' }, slang: { n: 'slang', g: 'reptiel', let: 'Een slang heeft geen poten, maar wel een wervelkolom.' }, schildpad: { n: 'schildpad', g: 'reptiel', eigen: { huid: 'droge schubben en een schild' } },
  kikker: { n: 'kikker', g: 'amfibie' }, salamander: { n: 'salamander', g: 'amfibie', let: 'Een salamander lijkt op een hagedis, maar heeft een vochtige huid zonder schubben.' },
  baars: { n: 'baars', g: 'vis' }, haai: { n: 'haai', g: 'vis', eigen: { huid: 'ruw, met heel kleine schubben', jong: 'ei met taai omhulsel of levend geboren' }, let: 'Een haai heeft een skelet van kraakbeen. Ook dat heeft een wervelkolom.' },
  vlinder: { n: 'vlinder', g: 'geleed', poten: 6 }, bij: { n: 'bij', g: 'geleed', poten: 6 }, spin: { n: 'spin', g: 'geleed', poten: 8 }, krab: { n: 'krab', g: 'geleed', poten: 10 }, duizendpoot: { n: 'duizendpoot', g: 'geleed', poten: 30 },
  slak: { n: 'slak', g: 'week' }, inktvis: { n: 'octopus', g: 'week', let: 'Een octopus heeft geen schelp, maar hoort toch bij de weekdieren.' }, regenworm: { n: 'regenworm', g: 'worm' },
  zeester: { n: 'zeester', g: 'stekel' }, zeeegel: { n: 'zee-egel', g: 'stekel' }, kwal: { n: 'kwal', g: 'netel' }
};
/** Kenmerken van een dier: die van zijn groep, met wat bij dit dier anders is. */
export const kenm = id => ({ ...GROEP[DIER[id].g], ...DIER[id].eigen });
/** Groep van een geleedpotige naar het aantal looppoten. */
export const POTEN = [[6, 'insect'], [8, 'spinachtige'], [10, 'kreeftachtige'], [999, 'duizendpoot of miljoenpoot']];
export const geleed = p => POTEN.find(([n]) => p <= n)[1];

/** Zoekkaart: steeds een vraag met ja of nee. */
export const KAART = {
  a: { v: 'Heeft het dier een wervelkolom?', ja: 'b', nee: 'f', is: d => GROEP[d.g].wervel },
  b: { v: 'Drinken de jongen melk bij hun moeder?', ja: '=zoogdier', nee: 'c', is: d => d.g === 'zoogdier' },
  c: { v: 'Heeft het dier veren?', ja: '=vogel', nee: 'd', is: d => d.g === 'vogel' },
  d: { v: 'Ademt het zijn hele leven met kieuwen?', ja: '=vis', nee: 'e', is: d => d.g === 'vis' },
  e: { v: 'Is de huid droog en met schubben?', ja: '=reptiel', nee: '=amfibie', is: d => d.g === 'reptiel' },
  f: { v: 'Heeft het dier poten met gewrichten?', ja: '=geleed', nee: 'g', is: d => d.g === 'geleed' },
  g: { v: 'Bestaat het lijf uit ringen?', ja: '=worm', nee: 'h', is: d => d.g === 'worm' },
  h: { v: 'Heeft het stekels of vijf gelijke delen?', ja: '=stekel', nee: 'i', is: d => d.g === 'stekel' },
  i: { v: 'Heeft het tentakels met netelcellen?', ja: '=netel', nee: '=week', is: d => d.g === 'netel' }
};
/** De hele weg van een dier door de zoekkaart: [[vraag, ja of nee], …] en de groep. */
export function zoekweg(id) { const d = DIER[id], weg = []; let k = 'a'; while (k[0] !== '=') { const ja = KAART[k].is(d); weg.push([k, ja]); k = KAART[k][ja ? 'ja' : 'nee']; } return { weg, groep: k.slice(1) }; }
/** Waar sta je na een aantal goede antwoorden? */
export const plekNa = (id, n) => { const z = zoekweg(id); return n >= z.weg.length ? '=' + z.groep : z.weg[n][0]; };

/** Rangen, van groot naar klein. */
export const RANG = ['rijk', 'stam', 'klasse', 'orde', 'familie', 'geslacht', 'soort'];
const zd = ['dieren', 'chordadieren', 'zoogdieren'];
export const NAAM = {
  wolf: { n: 'wolf', r: [...zd, 'roofdieren', 'hondachtigen', 'Canis', 'Canis lupus'] },
  kat: { n: 'wilde kat', r: [...zd, 'roofdieren', 'katachtigen', 'Felis', 'Felis silvestris'] },
  leeuw: { n: 'leeuw', r: [...zd, 'roofdieren', 'katachtigen', 'Panthera', 'Panthera leo'] },
  paard: { n: 'paard', r: [...zd, 'onevenhoevigen', 'paardachtigen', 'Equus', 'Equus caballus'] },
  ezel: { n: 'ezel', r: [...zd, 'onevenhoevigen', 'paardachtigen', 'Equus', 'Equus asinus'] },
  mens: { n: 'mens', r: [...zd, 'primaten', 'mensapen', 'Homo', 'Homo sapiens'] },
  chimp: { n: 'chimpansee', r: [...zd, 'primaten', 'mensapen', 'Pan', 'Pan troglodytes'] },
  merel: { n: 'merel', r: ['dieren', 'chordadieren', 'vogels', 'zangvogels', 'lijsters', 'Turdus', 'Turdus merula'] },
  bij: { n: 'honingbij', r: ['dieren', 'geleedpotigen', 'insecten', 'vliesvleugeligen', 'bijen', 'Apis', 'Apis mellifera'] }
};
/** Hoeveel rangen hebben a en b gelijk? 0 = niets, 7 = dezelfde soort. */
export const gelijk = (a, b) => { const A = NAAM[a].r, B = NAAM[b].r; let i = 0; while (i < 7 && A[i] === B[i]) i++; return i; };

/** Kruisingen: horen ze bij dezelfde soort? */
export const PAAR = {
  hond: { a: 'hond', b: 'hond2', na: 'gladharige hond', nb: 'langharige hond', kind: 'pup', jong: true, vrucht: true, zin: 'De pups kunnen later zelf jongen krijgen. Alle honden horen bij <b>één soort</b>.' },
  paard: { a: 'paard', b: 'ezel', na: 'paard', nb: 'ezel', kind: 'muildier', jong: true, vrucht: false, zin: 'Een muildier kan bijna nooit zelf jongen krijgen. Paard en ezel zijn <b>twee soorten</b>.' },
  kat: { a: 'kat2', b: 'konijn', na: 'kat', nb: 'konijn', kind: '', jong: false, vrucht: false, zin: 'Ze krijgen samen geen jongen. Het zijn <b>twee soorten</b>.' },
  kip: { a: 'haan', b: 'kip', na: 'haan', nb: 'hen', kind: 'kuiken', jong: true, vrucht: true, zin: 'Man en vrouw zien er anders uit, maar ze horen bij <b>één soort</b>.' }
};
export const zelfdeSoort = p => PAAR[p].jong && PAAR[p].vrucht;

/** Lichaamstemperatuur (°C) bij een buitentemperatuur: gelijk bij zoogdier en vogel, meeveranderend bij de rest. */
export const lijf = (g, buiten) => g === 'zoogdier' ? 38 : g === 'vogel' ? 41 : buiten;
