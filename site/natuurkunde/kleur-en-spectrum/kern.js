/* Kleur en spectrum – rekenmodel en opgaven. Geen DOM; getest in bronnen/tests/kleur-en-spectrum.test.mjs.
   Licht is hier een drietal [rood, groen, blauw], elk van 0 tot 1. Golflengtes in m, tenzij de naam nm zegt. */
import {komma, kies, keuze, getal} from '../../gedeeld/vraagbouw.js';
export {leesGetal, puntAanwijzing} from '../../gedeeld/nakijken.js';
export {komma, kloptStap} from '../../gedeeld/vraagbouw.js';
export const NIVEAUS = [{id: 'vmbo', naam: 'vmbo'}, {id: 'hv', naam: 'havo/vwo', extra: 'rekenen met golflengte en frequentie'}];
export const vanaf = (nv, min) => nv === 'hv' || min !== 'hv';
const k = komma;

/* ---------- kleuren ---------- */
export const NAAM = {'000': 'zwart', '100': 'rood', '010': 'groen', '001': 'blauw', '110': 'geel', '101': 'magenta', '011': 'cyaan', '111': 'wit'};
export const RGB = Object.fromEntries(Object.entries(NAAM).map(([c, n]) => [n, [...c].map(Number)]));
export const naam = c => NAAM[c.map(x => x > .5 ? 1 : 0).join('')];
/** Licht dat overblijft na een filter of na terugkaatsing: per kleur vermenigvuldigen. */
export const door = (licht, stof) => licht.map((x, i) => x * stof[i]);
/** Licht van twee lampen samen. */
export const samen = (a, b) => a.map((x, i) => Math.min(1, x + b[i]));
/** Schermkleur bij een drietal; volle kleuren iets gedempt, zodat ze niet schreeuwen. */
export const css = c => `rgb(${c.map(x => Math.round(24 + 226 * Math.max(0, Math.min(1, x)))).join(',')})`;
const EN = l => l.length > 1 ? l.slice(0, -1).join(', ') + ' en ' + l.at(-1) : l[0] || 'niets', DRIE = ['rood', 'groen', 'blauw'];
export const delen = c => EN(DRIE.filter((_, i) => c[i] > .5));

/* ---------- spectrum ---------- */
export const C = 2.998e8;
/** Soorten straling met grenzen in m. De grenzen zijn afspraken en lopen in het echt in elkaar over. */
export const SOORT = [
  {id: 'gamma', naam: 'gammastraling', van: 1e-13, tot: 1e-11, app: 'kanker bestralen in het ziekenhuis'},
  {id: 'rontgen', naam: 'röntgenstraling', van: 1e-11, tot: 1e-8, app: 'een foto van je botten maken'},
  {id: 'uv', naam: 'ultraviolet', van: 1e-8, tot: 3.8e-7, app: 'je huid wordt bruin of verbrandt'},
  {id: 'licht', naam: 'zichtbaar licht', van: 3.8e-7, tot: 7.8e-7, app: 'zien'},
  {id: 'ir', naam: 'infrarood', van: 7.8e-7, tot: 1e-3, app: 'een warmtecamera en een afstandsbediening'},
  {id: 'micro', naam: 'microgolven', van: 1e-3, tot: 1, app: 'een magnetron, wifi en je telefoon'},
  {id: 'radio', naam: 'radiogolven', van: 1, tot: 1e4, app: 'een radiozender'}
];
export const soort = lam => SOORT.find(s => lam < s.tot) || SOORT.at(-1);
export const freq = lam => C / lam;
/** Getal met een macht van tien, voor de tekst. */
export const macht = x => { const e = Math.floor(Math.log10(Math.abs(x)) + 1e-9), m = x / 10 ** e; return e >= -2 && e <= 3 ? k(x) : `${(+m.toFixed(2)).toString().replace('.', ',')}·10${String(e).replace(/./g, q => '⁰¹²³⁴⁵⁶⁷⁸⁹'[q] || '⁻')}`; };
/** Lengte met een passende eenheid. */
export const lengte = m => { for (const [u, n] of [['km', 1e3], ['m', 1], ['cm', 1e-2], ['mm', 1e-3], ['µm', 1e-6], ['nm', 1e-9], ['pm', 1e-12]]) if (m >= n * .9995) return `${k(m / n)} ${u}`; return `${k(m / 1e-12)} pm`; };
/** Kleur van zichtbaar licht bij een golflengte in nm, ongeveer; daarbuiten donkergrijs. */
export function lichtkleur(nm) {
  if (nm < 380 || nm > 780) return [.2, .2, .2];
  const P = [[380, .35, 0, .5], [430, .3, 0, 1], [470, 0, .3, 1], [495, 0, .85, .9], [520, 0, .85, .1], [560, .6, .9, 0], [580, 1, .9, 0], [605, 1, .55, 0], [640, 1, .1, 0], [700, .85, 0, 0], [780, .45, 0, 0]];
  const i = P.findIndex(p => nm <= p[0]), a = P[Math.max(0, i - 1)], b = P[i], u = b === a ? 0 : (nm - a[0]) / (b[0] - a[0]); return [1, 2, 3].map(j => a[j] + (b[j] - a[j]) * u);
}
/** Sterkte van gloeiend licht bij temperatuur T (planck), zonder schaal. */
export const planck = (nm, T) => (500 / nm) ** 5 / (Math.exp(1.4388e7 / nm / T) - 1);
const bult = (nm, m, b) => Math.exp(-(((nm - m) / b) ** 2));
/** Spectrum van een lamp: sterkte bij nm, hoogste punt tussen 380 en 780 nm is 1. LED en natriumlamp zijn een schets. */
export const LAMP = {
  zon: {naam: 'zon', fn: nm => planck(nm, 5800) / planck(500, 5800), zin: 'alle kleuren, ongeveer even sterk'},
  gloei: {naam: 'gloeilamp', fn: nm => planck(nm, 2700) / planck(780, 2700), zin: 'alle kleuren, maar vooral rood en infrarood'},
  led: {naam: 'witte led', fn: nm => .95 * bult(nm, 450, 13) + .8 * bult(nm, 560, 68), zin: 'een smalle piek blauw en een brede bult geel'},
  natrium: {naam: 'natriumlamp', fn: nm => bult(nm, 589, 4), zin: 'bijna alleen geel'},
  laser: {naam: 'rode laser', fn: nm => bult(nm, 650, 3), zin: 'één golflengte'}
};

/* ---------- leerpad ---------- */
/* Tussenstappen die bij Zelfstandig vervallen; zie gedeeld/oefensteun.js. */
export const TUSSEN = [/\|Hoeveel meter is de golflengte/];
export const LEVELS = [
  {id: 'mengen', titel: 'Kleuren licht mengen', ex: 'rood + groen = geel', desc: 'Voorspel de kleur van twee of drie lampen samen.'},
  {id: 'voorwerp', titel: 'Welke kleur heeft een voorwerp?', ex: 'wat kaatst het terug?', desc: 'Kijk ook wat er in gekleurd licht gebeurt.'},
  {id: 'filter', titel: 'Kleurfilters', ex: 'doorlaten of tegenhouden', desc: 'Welk licht komt er door het filter?'},
  {id: 'inkt', titel: 'Inkt mengen', ex: 'geel + cyaan = groen', desc: 'Elke inkt houdt één kleur licht tegen.'},
  {id: 'lampen', titel: 'Het spectrum van een lamp', ex: 'welke kleuren zitten erin?', desc: 'Herken een lamp aan zijn spectrum.'},
  {id: 'soorten', titel: 'Licht dat je niet ziet', ex: 'van gamma tot radio', desc: 'Kies de goede soort straling.'},
  {id: 'golf', titel: 'Golflengte en frequentie', ex: 'c = f · λ', desc: 'Reken met de lichtsnelheid.', min: 'hv'}
];
export const levelsVoor = nv => LEVELS.filter(l => vanaf(nv, l.min));
const ALLE = Object.values(NAAM), anders = (goed, r, n = 3, uit = ALLE) => { const L = uit.filter(x => x !== goed), o = []; while (o.length < n && L.length) o.push(L.splice(Math.floor(r() * L.length), 1)[0]); return o; };
const DINGEN = [['een tomaat', 'De tomaat', 'rood', 'tomaat'], ['een blad', 'Het blad', 'groen', 'blad'], ['een blauwe bal', 'De bal', 'blauw', 'bal'], ['een citroen', 'De citroen', 'geel', 'citroen'], ['een witte bal', 'De bal', 'wit', 'bal']];
const TINT = {rood: 'rode', groen: 'groene', blauw: 'blauwe', geel: 'gele', cyaan: 'cyaan', magenta: 'magenta', wit: 'witte'}, tint = n => TINT[n];
const MAKERS = {
  mengen(nv, r) {
    const t = r();
    if (t < .6) { const g = kies(['110', '101', '011', '111'], r), c = [...g].map(Number); return {tag: 'lampen samen', prompt: `Je schijnt met ${EN(DRIE.filter((_, i) => c[i]).map(tint))} lampen op dezelfde plek van een wit scherm. Welke kleur zie je?`, beeld: {scene: 'mengen', c, stil: true, geheim: true}, samen: `${delen(c)} samen geven ${NAAM[g]}.`.replace(/^./, q => q.toUpperCase()), stappen: [
      keuze('Welke kleur zie je waar al het licht samenkomt?', NAAM[g], anders(NAAM[g], r), r, {hint: g === '111' ? 'Alle drie de hoofdkleuren doen mee.' : 'Twee hoofdkleuren licht geven samen geel, magenta of cyaan. De mengkleur is lichter dan elke lamp apart.', toon: {geheim: false}})]}; }
    const doel = kies(['geel', 'magenta', 'cyaan', 'wit'], r), c = RGB[doel]; return {tag: 'beeldscherm', prompt: `Een beeldscherm heeft rode, groene en blauwe lampjes. Welke lampjes staan aan bij een ${tint(doel)} vlak?`, beeld: {scene: 'scherm', c, geheim: true}, samen: `Voor ${doel} staan ${delen(c)} aan.`, stappen: [
      keuze('Welke lampjes staan aan?', delen(c), ['rood en groen', 'rood en blauw', 'groen en blauw', 'rood, groen en blauw'], r, {hint: 'Rood + groen = geel. Rood + blauw = magenta. Groen + blauw = cyaan. Alles samen = wit.', toon: {geheim: false}})]};
  },
  voorwerp(nv, r) {
    const [een, De, kl, vorm] = kies(DINGEN, r), stof = RGB[kl], lampen = kl === 'wit' ? ['rood', 'groen', 'blauw', 'geel'] : ['wit', 'rood', 'groen', 'blauw'], l = kies(lampen, r), licht = RGB[l], uit = door(licht, stof), z = naam(uit);
    return {tag: `${l} licht`, prompt: `Op ${een} valt ${l} licht. Welke kleur zie je?`, beeld: {scene: 'voorwerp', licht, stof, vorm, geheim: true}, samen: z === 'zwart' ? `${De} neemt al het ${l === 'wit' ? 'witte' : l === 'rood' ? 'rode' : l === 'groen' ? 'groene' : 'blauwe'} licht op. Er komt geen licht in je oog. Je ziet zwart.` : `${De} kaatst ${delen(uit)} terug. Dat zie je als ${z}.`, stappen: [
      keuze('Welk licht kan dit voorwerp terugkaatsen?', delen(stof), ['rood', 'groen', 'blauw', 'rood en groen', 'rood, groen en blauw'], r, {hint: kl === 'geel' ? 'In wit licht zie je geel. Geel is rood en groen samen.' : kl === 'wit' ? 'Een wit voorwerp kaatst alles terug.' : 'Kijk welke kleur het in gewoon wit licht heeft.'}),
      keuze('Welke kleur zie je nu?', z, ['zwart', 'rood', 'groen', 'blauw', 'geel', 'wit'].filter(q => q !== z).slice(0, 4), r, {hint: `Op het voorwerp valt alleen ${delen(licht)}. Wat kaatst het daarvan terug? Komt er niets terug, dan zie je zwart.`, toon: {geheim: false}})]};
  },
  filter(nv, r) {
    const f = kies(['rood', 'groen', 'blauw', 'geel', 'cyaan', 'magenta'], r), l = r() < .5 ? 'wit' : kies(['rood', 'groen', 'blauw'], r), twee = r() < .25 && l === 'wit', f2 = twee ? kies(['rood', 'groen', 'blauw'].filter(q => q !== f), r) : null;
    const na = door(RGB[l], RGB[f]), uit = twee ? door(na, RGB[f2]) : na, z = naam(uit);
    return {tag: twee ? 'twee filters' : 'filter', prompt: twee ? `Wit licht gaat eerst door een ${f} filter en daarna door een ${f2} filter. Wat zie je op het scherm?` : `Er valt ${l} licht op een ${f} filter. Wat zie je op het scherm?`, beeld: {scene: 'filter', licht: RGB[l], f: RGB[f], ...(twee ? {f2: RGB[f2]} : {}), geheim: true}, samen: z === 'zwart' ? 'Er komt geen licht door. Het scherm blijft zwart.' : `Door het filter komt ${delen(uit)}. Het scherm is ${z}.`, stappen: [
      keuze(`Welk licht laat een ${f} filter door?`, delen(RGB[f]), ['rood', 'groen', 'blauw', 'rood en groen', 'rood en blauw', 'groen en blauw'].filter(q => q !== delen(RGB[f])).slice(0, 3), r, {hint: 'Een filter laat zijn eigen kleur door. Geel is rood en groen samen, cyaan is groen en blauw, magenta is rood en blauw.'}),
      keuze('Wat zie je op het scherm?', z, ['zwart', 'wit', 'rood', 'groen', 'blauw'].filter(q => q !== z).slice(0, 3), r, {hint: 'Een filter maakt geen kleur bij. Het houdt alleen licht tegen.', toon: {geheim: false}})]};
  },
  inkt(nv, r) {
    const INK = ['cyaan', 'magenta', 'geel'], weg = {cyaan: 'rood', magenta: 'groen', geel: 'blauw'}, a = kies(INK, r), b = kies(INK.filter(q => q !== a), r), uit = door(RGB[a], RGB[b]), aan = RGB.wit.map((_, i) => [a, b].includes(INK[i]) ? 1 : 0);
    if (r() < .35) return {tag: 'één inkt', prompt: `Op wit papier zit ${a === 'geel' ? 'gele inkt' : a + ' inkt'}. Welk licht neemt deze inkt op?`, beeld: {scene: 'inkt', aan: RGB.wit.map((_, i) => INK[i] === a ? 1 : 0)}, samen: `${a.replace(/^./, q => q.toUpperCase())} neemt ${weg[a]} licht op. ${delen(RGB[a]).replace(/^./, q => q.toUpperCase())} kaatsen terug. Samen zie je dat als ${a}.`, stappen: [
      keuze('Welk licht neemt de inkt op?', weg[a], DRIE, r, {hint: `${a.replace(/^./, q => q.toUpperCase())} bestaat uit ${delen(RGB[a])}. Welke hoofdkleur mist er?`})]};
    return {tag: 'printer', prompt: `Een printer drukt ${a} en ${b} over elkaar op wit papier. Welke kleur zie je?`, beeld: {scene: 'inkt', aan, geheim: true}, samen: `${a.replace(/^./, q => q.toUpperCase())} houdt ${weg[a]} tegen en ${b} houdt ${weg[b]} tegen. Alleen ${naam(uit)} kaatst nog terug.`, stappen: [
      keuze(`Welke hoofdkleur houdt ${a} tegen?`, weg[a], DRIE, r, {hint: `${a.replace(/^./, q => q.toUpperCase())} is ${delen(RGB[a])}. Welke mist er?`}), keuze(`Welke hoofdkleur houdt ${b} tegen?`, weg[b], DRIE, r, {hint: `${b.replace(/^./, q => q.toUpperCase())} is ${delen(RGB[b])}. Welke mist er?`}),
      keuze('Welke kleur blijft over?', naam(uit), ['rood', 'groen', 'blauw', 'wit'].filter(q => q !== naam(uit)), r, {hint: 'Van wit licht zijn twee hoofdkleuren weg. Welke is er nog?', toon: {geheim: false}})]};
  },
  lampen(nv, r) {
    const id = kies(Object.keys(LAMP), r), L = LAMP[id];
    if (r() < .5) return {tag: 'spectrum lezen', prompt: 'Dit is het spectrum van een lichtbron. Van welke bron is het?', beeld: {scene: 'lampen', lamp: id, naamloos: true}, samen: `Dit is het spectrum van een ${L.naam}: ${L.zin}.`.replace('van een zon', 'van de zon'), stappen: [
      keuze('Zijn alle kleuren aanwezig?', ['natrium', 'laser'].includes(id) ? 'nee, maar een heel klein stukje' : 'ja, van violet tot rood', ['ja, van violet tot rood', 'nee, maar een heel klein stukje'], r, {hint: 'Kijk of de lijn overal hoger is dan nul.'}),
      keuze('Welke lichtbron is dit?', L.naam, Object.values(LAMP).map(q => q.naam), r, {hint: 'Een gloeilamp geeft vooral rood. De zon geeft alles ongeveer even sterk. Een witte led heeft een blauwe piek. Een laser en een natriumlamp geven bijna één kleur.', toon: {naamloos: false}})]};
    const [vraag, goed, fout, hint, lamp] = kies([
      ['Waarom kun je onder een natriumlamp geen kleuren herkennen?', 'Er zit alleen geel licht in, dus alles kaatst geel of niets terug.', ['De lamp geeft te weinig licht.', 'Voorwerpen verliezen in het donker hun kleur.'], 'Een blauw voorwerp heeft blauw licht nodig om blauw te lijken.', 'natrium'],
      ['Waarom wordt een gloeilamp zo heet voor zo weinig licht?', 'Het meeste is infrarood. Dat zie je niet, maar het verwarmt wel.', ['Rood licht is altijd warm.', 'Er zit te veel blauw in.'], 'Kijk waar de lijn het hoogst is. Hij loopt rechts nog verder omhoog.', 'gloei'],
      ['Een witte led bestaat uit een blauw lampje met een gele laag erop. Waar zie je dat aan?', 'aan de smalle blauwe piek en de brede bult in het geel', ['aan de rode kleur', 'aan de lijn die overal even hoog is'], 'Zoek twee bulten.', 'led']], r);
    return {tag: LAMP[lamp].naam, prompt: vraag, beeld: {scene: 'lampen', lamp}, samen: goed.replace(/^./, q => q.toUpperCase()).replace(/\.?$/, '.'), stappen: [keuze('Kies de beste uitleg.', goed, fout, r, {hint})]};
  },
  soorten(nv, r) {
    const t = r();
    if (t < .45) { const s = kies(SOORT, r), lam = Math.sqrt(s.van * s.tot); return {tag: 'toepassing', prompt: `Waar hoort dit bij: ${s.app}?`, beeld: {scene: 'em', lam, geheim: true}, samen: `Hier hoort ${s.naam} bij.`, stappen: [keuze('Welke soort straling is dit?', s.naam, anders(s.naam, r, 3, SOORT.map(q => q.naam)), r, {hint: 'Van korte naar lange golven: gamma, röntgen, ultraviolet, zichtbaar licht, infrarood, microgolven, radiogolven.', toon: {geheim: false}})]}; }
    const i = Math.floor(r() * 7), j = (i + 1 + Math.floor(r() * 5)) % 7, [a, b] = [SOORT[i], SOORT[j]], lang = t < .72, g = lang ? SOORT[Math.max(i, j)] : SOORT[Math.min(i, j)];
    return {tag: lang ? 'golflengte' : 'energie', prompt: lang ? `Wat heeft de langste golven: ${a.naam} of ${b.naam}?` : `Welke straling heeft per lichtdeeltje de meeste energie: ${a.naam} of ${b.naam}?`, beeld: {scene: 'em', lam: Math.sqrt(g.van * g.tot), geheim: true}, samen: lang ? `${g.naam} heeft de langste golven van deze twee.`.replace(/^./, q => q.toUpperCase()) : `${g.naam} heeft kortere golven en dus meer energie per deeltje.`.replace(/^./, q => q.toUpperCase()), stappen: [
      keuze(lang ? 'Welke heeft de langste golven?' : 'Welke heeft de meeste energie per deeltje?', g.naam, [a.naam, b.naam], r, {hint: lang ? 'Radiogolven zijn het langst, gammastraling het kortst.' : 'Hoe korter de golven, hoe meer energie per lichtdeeltje.', toon: {geheim: false}})]};
  },
  golf(nv, r) {
    const [wat, lam] = kies([['Een groene laser', 5.32e-7], ['Een rode laser', 6.5e-7], ['Geel natriumlicht', 5.89e-7], ['Een blauwe led', 4.5e-7], ['Een afstandsbediening', 9.4e-7], ['Een warmtecamera', 1e-5], ['Een röntgenbuis', 5e-11], ['Een radiozender', 3]], r), f = freq(lam), e = Math.floor(Math.log10(f)), fm = f / 10 ** e, sup = String(e).replace(/./g, q => '⁰¹²³⁴⁵⁶⁷⁸⁹'[q]);
    if (r() < .5) return {tag: 'frequentie', prompt: `${wat} werkt met een golflengte van ${lengte(lam)}. Bereken de frequentie. De lichtsnelheid is 3,00·10⁸ m/s.`, beeld: {scene: 'em', lam, getallen: false}, samen: `f = c/λ = 3,00·10⁸/${macht(lam)} = ${macht(f)} Hz.`, stappen: [
      keuze('Hoeveel meter is de golflengte?', `${macht(lam)} m`, [`${macht(lam * 1e3)} m`, `${macht(lam / 1e3)} m`, `${macht(lam * 10)} m`], r, {hint: '1 nm = 10⁻⁹ m, 1 µm = 10⁻⁶ m, 1 pm = 10⁻¹² m.'}),
      getal(`Bereken de frequentie. Schrijf je antwoord als … · 10${sup} Hz en vul het eerste getal in.`, fm, `·10${sup} Hz`, 'c = f·λ, dus f = c/λ.', {getallen: true}, [[1 / fm, 'Je hebt omgekeerd gedeeld.']])]};
    const nm = Math.round(lam * 1e9), klein = lam < 2e-6 && lam > 1e-8; if (!klein) return MAKERS.golf(nv, r);
    const f3 = +fm.toFixed(2), a = C / (f3 * 10 ** e) * 1e9; return {tag: 'golflengte', prompt: `${wat} heeft een frequentie van ${k(f3)}·10${sup} Hz. Bereken de golflengte in nm. De lichtsnelheid is 3,00·10⁸ m/s.`, beeld: {scene: 'em', lam, getallen: false, geheim: true}, samen: `λ = c/f = 3,00·10⁸/${k(f3)}·10${sup} = ${macht(a * 1e-9)} m = ${Math.round(a)} nm.`, stappen: [
      getal('Bereken de golflengte.', a, 'nm', 'λ = c/f. Je vindt eerst meters. 1 m = 10⁹ nm.', {getallen: true, geheim: false}, [[a / 1000, 'Dat is in µm. Reken om naar nm.'], [a * 1e-9, 'Dat is in m. Reken om naar nm.']]),
      keuze('Kun je dit licht zien?', nm >= 380 && nm <= 780 ? 'ja' : 'nee, het is infrarood', ['ja', 'nee, het is infrarood', 'nee, het is ultraviolet'], r, {hint: 'Zichtbaar licht ligt tussen ongeveer 380 en 780 nm.'})]};
  }
};
export const maakVraag = (level, nv, r = Math.random) => MAKERS[level](nv, r);
