/* Hormonen en regelkringen, havo – een keuze uit de vwo-inhoud, met eenvoudiger woorden en eigen stappen waar dat nodig is. */
import { kiesStappen, kiesProeven, kiesVragen, kiesHulp, variant } from '../niveaukeuze.js';
import { PROCES, stappen, orgaan, hormoon } from '../processen.js';
import { knoppen, koppelKnoppen } from '../labschil.js';
import { mc, vr, kies } from '../labkern.js';
import { meng, vlak, ovaal, label } from '../tekenhulp.js';
import { SCENES as VS, kring } from './beeld.js';
import { SCENES as VMBO } from './vmbo-beeld.js';
import { SITUATIES as VMBOSIT, STAND as VMBOSTAND, beschrijf as vmboZin, LEGENDA as VMBOLEG } from './vmbo-inhoud.js';
import { KLIER } from './vmbo-model.js';
import { SITUATIES as SIT, REEKSEN as RKS, STAND as VSTAND, LEGENDA as VL, beschrijf as vwoZin } from './inhoud.js';
import { LEVELS as VWO } from './vragen.js';
import { HULP as VH } from './uitleghulp.js';

/* Op havo heet het hormoon oestrogeen (vwo: oestradiol). Zo hoeft geen tekst dubbel te worden bijgehouden. */
const zeg = s => s.replace(/oestradiol/g, 'oestrogeen').replace(/Oestradiol/g, 'Oestrogeen').replace(/bètacellen/g, 'cellen die insuline maken');
const om = x => anders(x, {});

/** Losse teksten in bestaande vragen vervangen. */
const anders = (x, w) => typeof x === 'string' ? zeg(w[x] ?? x) : Array.isArray(x) ? x.map(y => anders(y, w)) : x && Object.getPrototypeOf(x) === Object.prototype ? Object.fromEntries(Object.entries(x).map(([k, v]) => [k, anders(v, w)])) : x;

Object.assign(PROCES, {
  h_merg: variant(PROCES.stMerg, [[0, 'Een zenuw eindigt op een cel van de bijnier.'], [2.2, 'Uit het uiteinde komt een neurotransmitter vrij. Die bindt aan receptoren op de cel.'], [5.2, 'De cel krijgt daardoor een signaal.'], [7.6, 'Blaasjes met adrenaline versmelten met het celmembraan.'], [11, 'Adrenaline zit nu in het bloed. Dit duurt maar een paar seconden.']], { acetylcholine: 'neurotransmitter', 'Ca²⁺': '' }, 'cel in de bijnier')
});
/* ---------- eigen beeld: klierbuis en eilandje naast elkaar in de alvleesklier ---------- */
function klieren2(g, S) {
  const t = S.stil ? 3 : g.t; g.kader(460, 404, () => {
    vlak(g, '#f6f3ee'); g.vak(8, 60, 214, 270, 12, '#fdf6e8', g.K.line, 2); g.vak(238, 60, 214, 270, 12, '#fdeef2', g.K.line, 2); orgaan(g, 'alvleesklier', 172, 2, 116, 56);
    /* links: cellen rond een afvoerbuis die naar de darm gaat */
    g.vak(99, 76, 32, 150, 6, '#e6f1fb', '#8a99b5', 2); for (let i = 0; i < 9; i++) { const a = Math.PI * (.16 + i / 9 * 1.0) - Math.PI * .08, x = 115 + Math.cos(a) * 62, y = 218 + Math.sin(a) * 58; ovaal(g, x, y, 25, 22, '#f3cf9a', '#a9772e', 2); g.bol(x + Math.cos(a) * 7, y + Math.sin(a) * 6, 6.5, '#8e6bb8', null); } ovaal(g, 115, 222, 32, 28, '#e6f1fb', null); g.vak(101, 180, 28, 40, 0, '#e6f1fb', null);
    if (!S.vraag) for (let i = 0; i < 8; i++) { const f = (t * .16 + i / 8) % 1; g.bol(115 + Math.sin(i * 2.3) * 8 * (f < .3 ? 2 : 1), meng(240, 82, f), 5, '#3f9d5a', '#fff', 1.2); }
    /* rechts: een eilandje met een haarvat ernaast */
    g.vak(396, 66, 40, 258, 10, '#fde3df', '#c8564a', 3); for (let i = 0; i < 4; i++) ovaal(g, 416, 66 + ((i * 66 + t * 26) % 250) + 6, 11, 7, '#d9493f', '#8e2b25', 1.4); [[290, 150], [334, 138], [276, 194], [322, 184], [364, 172], [296, 236], [342, 228], [372, 214], [324, 268]].forEach(([x, y]) => { ovaal(g, x, y, 24, 21, '#f7c3d2', '#a8577e', 2); g.bol(x, y, 6.5, '#8e6bb8', null); });
    if (!S.vraag) for (let i = 0; i < 7; i++) { const f = (t * .15 + i / 7) % 1, y0 = 150 + (i * 37) % 110; hormoon(g, f < .4 ? meng(346, 414, f / .4) : 414 + (i % 2 ? 6 : -6), f < .4 ? y0 : meng(y0, 318, (f - .4) / .6), 'insuline', .85); }
    g.tekst(S.vraag ? 'P' : 'exocrien', 115, 318, { uitlijn: 'center', grootte: 17, kleur: g.K.vak }); g.tekst(S.vraag ? 'Q' : 'endocrien', 312, 318, { uitlijn: 'center', grootte: 17, kleur: g.K.vak });
    label(g, 'afvoerbuis', 52, 104, 104, 112, { grootte: 13 }); label(g, 'haarvat', 346, 92, 398, 100, { grootte: 13 });
    if (!S.vraag) { g.tekst('Links: enzymen gaan door een buis naar de darm.', 10, 358, { grootte: 14, vet: false }); g.tekst('Rechts: insuline gaat rechtstreeks het bloed in.', 10, 382, { grootte: 14, vet: false }); }
  });
}
const metWoord = fn => (g, S) => { const G = Object.create(g); G.tekst = (w, ...r) => g.tekst(typeof w === 'string' ? zeg(w) : w, ...r); G.kader = (w, h, f) => g.kader(w, h, () => { G.W = g.W; G.H = g.H; f(); }); return fn(G, S); };
export const SCENES = { ...VS, cyclus: metWoord(VS.cyclus), klieren: VMBO.klieren, klieren2 };

const P = (id, x = {}) => ({ type: 'proces', id, ...x }), K = (id, r, x = {}) => ({ type: 'kring', kring: id, r, ...x }), R = n => RKS.find(r => r.n === n), L = deel => ({ type: 'klieren', deel });
export const REEKSEN = om(kiesStappen(RKS, [
  { n: 'Hormonen en klieren', legUit: ['Het beeld toont een cel met een receptor in het membraan.', 'Roze stip in het lichaam: een hormoonklier.'], ids: [
    'h-boodschapper',
    { id: 'h-exo', t: 'Exocrien en endocrien', p: 'Een <b>exocriene</b> klier geeft zijn stof af via een <b>afvoerbuis</b>, zoals een zweetklier. Een <b>endocriene</b> klier geeft hormonen af aan het <b>bloed</b>. De alvleesklier doet beide.', sc: { type: 'klieren2' } },
    { id: 'h-klieren', t: 'De hormoonklieren', p: 'De <b>hypothalamus</b> en de <b>hypofyse</b> liggen in je hoofd. Zij sturen veel andere klieren aan, zoals de schildklier, de eierstokken en de teelballen.', sc: { type: 'klieren' } },
    { id: 'h-concentratie', t: 'De concentratie telt', p: 'De <b>hormoonconcentratie</b> bepaalt hoe sterk een doelwitorgaan reageert. De lever breekt hormonen steeds af. Zo kan de concentratie ook weer dalen.', sc: { type: 'terug', soort: 'negatief' } }] },
  { ...R('De regelkring'), ids: ['r-kring', 'r-effector', 'r-negatief', 'r-positief'] },
  { ...R('Hypothalamus en hypofyse'), ids: [
    ['y-as', { p: 'De <b>hypothalamus</b> hoort bij de hersenen. Hij geeft het hormoon TRH af. Dat zet de <b>hypofyse</b> aan. De hypofyse maakt dan TSH, en dat zet de <b>schildklier</b> aan.' }],
    ['y-schildklier', { p: '<b>Schildklierhormoon</b> (T₃ en T₄) zorgt voor meer verbranding en dus meer warmte. In de kou stijgt de afgifte. Is er genoeg, dan remt het hormoon de hypothalamus en de hypofyse.' }], 'y-storing'] },
  { n: 'Adrenaline', legUit: ['Roze: adrenaline.', 'Alle stappen zijn vertraagd en niet op schaal.'], ids: [
    { id: 's-bijnier', t: 'De bijnieren', p: 'Op elke nier ligt een <b>bijnier</b>. Bij schrik, spanning of inspanning geeft die <b>adrenaline</b> af.', sc: L('bijnier') },
    { id: 's-seintje', t: 'Een zenuw geeft het sein', p: 'De bijnier krijgt zijn opdracht van een <b>zenuw</b>. Daardoor is adrenaline er veel sneller dan de meeste hormonen.', sc: P('h_merg') }, 's-organen'] },
  { ...R('De cyclus als regelkring'), ids: [['m-start', { p: 'De hypothalamus zet de hypofyse aan. De hypofyse maakt dan <b>FSH</b> en <b>LH</b>. FSH laat in de eierstok een <b>follikel</b> rijpen. Dat is een blaasje met een eicel. Het maakt steeds meer <b>oestrogeen</b>.' }], 'm-foto', 'm-rem', ['m-plus', { p: 'Is er ongeveer twee dagen lang veel oestrogeen, dan slaat de remming om. Oestrogeen <b>stimuleert</b> nu de afgifte van LH. Dit is <b>positieve terugkoppeling</b>. De piek van LH zorgt voor de <b>eisprong</b>.' }], 'm-geel', 'm-eind', 'm-pil'] },
  { ...R('Glucose en diabetes'), ids: [['g-insuline', { p: 'Na een maaltijd geven de <b>eilandjes van Langerhans</b> <b>insuline</b> af. Spier- en vetcellen nemen glucose op. De lever slaat glucose op als <b>glycogeen</b>.' }], 'g-eilandje', 'g-werking', 'g-glucagon', ['g-type1', { p: 'Het eigen afweersysteem heeft de cellen vernietigd die insuline maken. De patiënt moet insuline toedienen.' }], 'g-type2'] },
  { n: 'Zuurstof en water', legUit: ['Elke stap toont een andere regelkring.'], ids: ['c-epo', { id: 'c-water', t: 'Water vasthouden', p: 'Zweet je veel, dan stijgt de osmotische waarde van je bloed. De hypofyse geeft meer <b>ADH</b> af. De <b>nieren</b> halen dan meer water terug. Je plast weinig en je urine is donker.', sc: K('water', 1) }] }
]));

const S = n => SIT.find(s => s.n === n), kn = (naam, k) => (V, r) => koppelKnoppen(naam, v => { V[k] = v; r(); });
const HK = [['glucose', 'glucose'], ['water', 'water'], ['zuurstof', 'zuurstof'], ['bevalling', 'bevalling']], keten = S('De keten: hypothalamus, hypofyse, klier'), vijf = S('Vijf regelkringen'), cyc = S('De cyclus als regelkring');
const opnieuw = sel => { document.querySelector('#vkies').dispatchEvent(new Event('change')); document.querySelector(sel)?.focus({ preventScroll: true }); };
const alle = id => stappen(id).map((s, i) => `${i + 1}. ${s[1]}`).join('<br>');
export const SITUATIES = kiesProeven(SIT, [
  'Glucose na een maaltijd',
  { ...VMBOSIT[0], legUit: ['Welke klieren stuurt de hypofyse aan?', 'Welke klier krijgt zijn opdracht van een zenuw?', 'Welke klier regelt zijn eigen hormoon, zonder hypofyse?'] },
  ['De keten: hypothalamus, hypofyse, klier', { n: 'De keten naar de schildklier', intro: 'Kies een verandering. De staven tonen de hoeveelheid van elk hormoon.', bij: 'Schematisch, met voorbeeldwaarden.', bediening: V => knoppen('st', 'Verandering', Object.entries({ geen: 1, klier: 1, hypofyse: 1, tablet: 1, kou: 1 }).map(([k]) => [k, { geen: 'geen', klier: 'schildklier werkt slecht', hypofyse: 'hypofyse werkt slecht', tablet: 'tablet met schildklierhormoon', kou: 'kou' }[k]]), V.stoornis), koppel: kn('st', 'stoornis'), beeld: V => ({ type: 'as', as: 'schild', stoornis: V.stoornis }), meld: V => keten.meld({ ...V, as: 'schild', asin: '' }) }],
  ['Vijf regelkringen', { n: 'Vier regelkringen', intro: 'Kies een regelkring en volg de pijlen. Zet daarna een schakel uit.', legUit: ['Volg de pijlen vanaf de gele waarde.', 'Zet een schakel uit en bedenk eerst zelf wat er met de waarde gebeurt.'],
    bediening: V => `${knoppen('kr', 'Regelkring', HK, V.kring)}${V.kring === 'bevalling' ? '' : knoppen('ri', 'Waarde', [['1', 'te hoog'], ['-1', 'te laag']], V.r)}${knoppen('stk', 'Wat werkt niet?', [['', 'alles werkt'], ['receptor', 'receptor'], ['centrum', 'regelcentrum'], ['signaal', 'signaal'], ['effector', 'effector']], V.stuk)}`,
    koppel(V, r) { koppelKnoppen('kr', v => { V.kring = v; if (v === 'bevalling') V.r = '1'; opnieuw(`[data-kr="${v}"]`); }); kn('ri', 'r')(V, r); kn('stk', 'stuk')(V, r); },
    beeld: V => ({ type: 'kring', kring: V.kring, r: +V.r, stuk: V.stuk || null }), meld: V => { const k = kring(V.kring, +V.r); return V.stuk || V.kring === 'bevalling' ? vijf.meld({ ...V, in: '' }) : `Signaal: <b>${k.signaal}</b>. Effector: ${k.effector}. Gevolg: ${k.gevolg}.`; } }],
  'Insuline en de glucosepoortjes',
  { n: 'Wat adrenaline doet', intro: 'Je schrikt. Bekijk de bijnier en daarna vier organen.', bij: 'Schematisch en vertraagd.', bediening: V => `${knoppen('ad', 'Bekijk', [['stOrganen', 'vier organen'], ['h_merg', 'de bijnier']], V.adr)}${knoppen('stap', 'Stap', [['0', '▶ alles'], ...stappen(V.adr).map((_, i) => [String(i + 1), String(i + 1)])], V.stap)}`, koppel(V, r) { koppelKnoppen('ad', v => { V.adr = v; V.stap = '0'; opnieuw(`[data-ad="${v}"]`); }); kn('stap', 'stap')(V, r); }, beeld: V => P(V.adr, { stap: +V.stap }), meld: V => alle(V.adr), legUit: ['Waarom gaat de darm juist minder hard werken?', 'Welk ander hormoon laat de lever ook glucose afgeven?'] },
  ['De cyclus als regelkring', { bediening: V => cyc.bediening({ ...V, cyin: '' }).replace(/^[\s\S]*?<\/fieldset>/, ''), beeld: V => cyc.beeld({ ...V, cyin: '' }), meld: V => zeg(cyc.meld({ ...V, cyin: '' })) }]
]);
export const STAND = { ...VSTAND, kl: VMBOSTAND.kl, adr: 'stOrganen' };

const V = { vraag: true, stil: true }, Lv = id => VWO.find(l => l.id === id), pak = (id, gens) => om(kiesVragen(Lv(id).vragen, gens));
const q = (gen, tag, ask, big, voor, na, goed, fout, hint, res) => vr(gen, tag, ask, big, voor, na, [mc('Kies het antwoord', goed, fout, hint)], res), lc = s => s.charAt(0).toLowerCase() + s.slice(1);
const FOUT = { hypofyse: ['schildklier', 'bijnier'], schildklier: ['hypofyse', 'bijnier'], bijnier: ['eilandje', 'eierstok'], eilandje: ['bijnier', 'schildklier'], eierstok: ['bijnier', 'teelbal'], teelbal: ['eierstok', 'eilandje'] };
const exo = (x = {}) => ({ type: 'klieren2', ...x });
export const LEVELS = [
  { ...Lv(1), nr: 1, title: 'Hormoon en doelwit', desc: 'Klieren, receptoren en concentratie', vragen: [...pak(1, ['doelwit', 'zenuw-hormoon', 'afbraak']),
    q('endo', 'soorten klieren', 'Je ziet twee delen van de alvleesklier. Deel P heeft een afvoerbuis. Deel Q ligt bij een haarvat.', 'Welk deel is endocrien?', exo(V), exo(), 'Q', [['P', 'Een klier met een afvoerbuis is exocrien.'], ['P en Q', 'Eén van de twee geeft zijn stof niet aan het bloed.']], 'Endocrien betekent: afgeven aan het bloed.', 'Q is een eilandje van Langerhans. Het geeft insuline en glucagon aan het bloed.'),
    q('exo', 'soorten klieren', 'Een speekselklier geeft speeksel af in je mond.', 'Wat voor klier is dit?', exo(V), exo(), 'exocrien, want er is een afvoerbuis', [['endocrien, want er is een afvoerbuis', 'Een endocriene klier heeft juist geen afvoerbuis.'], ['endocrien, want speeksel is een hormoon', 'Speeksel gaat niet door het bloed naar een doelwitorgaan.']], 'Hoe komt het speeksel in je mond?', 'Speeksel-, zweet- en traanklieren zijn exocrien.'),
    () => { const k = kies(Object.keys(KLIER)), x = KLIER[k]; return q(`wijs-${k}`, 'hormoonklieren', 'Je ziet een lichaam met één gemarkeerde plek.', 'Welke hormoonklier is dit?', { ...L(k), ...V }, L(k), x.n, FOUT[k].map(f => [KLIER[f].n, `Die ligt ergens anders. ${KLIER[f].doet}`]), `Deze klier maakt: ${x.h}.`, `Dit zijn of is: ${x.n}. Hormoon: ${lc(x.h)}.`); },
    q('conc', 'hormoonconcentratie', 'Een arts meet dat de concentratie adrenaline in iemands bloed snel daalt. De hartslag daalt ook.', 'Welke uitleg past?', { type: 'terug', soort: 'negatief', ...V }, { type: 'terug', soort: 'negatief' }, 'Er zijn minder receptoren bezet, dus het hart reageert minder.', [['Het hart heeft geen receptoren voor adrenaline.', 'Dan zou de hartslag nooit door adrenaline stijgen.'], ['Er zijn meer receptoren bezet, dus het hart wordt moe.', 'Bij een lagere concentratie zijn er juist minder bezet.']], 'Wat betekent minder hormoon voor de receptoren?', 'De hormoonconcentratie bepaalt hoe sterk het effect is.')] },
  { ...Lv(2), nr: 2, vragen: anders(Lv(2).vragen, { 'second messengers': 'doelwitorganen', 'Dat zijn boodschappers in de cel.': 'Dat zijn organen die op een hormoon reageren.' }) },
  { ...Lv(3), nr: 3, title: 'Hypofyse, schildklier en bijnier', desc: 'De keten naar de schildklier, en adrenaline', vragen: [...pak(3, ['keten', 'schild-traag', 'hypofyse-traag', 'jood']),
    q('merg', 'adrenaline', 'Je schrikt. Binnen een paar seconden zit er extra adrenaline in je bloed.', 'Hoe krijgt de bijnier zo snel het bevel?', P('h_merg', V), P('h_merg'), 'via een zenuw', [['via TSH uit de hypofyse', 'TSH stuurt de schildklier aan. Een hormoon is ook trager.'], ['via glucagon uit de alvleesklier', 'Glucagon werkt op de lever.']], 'Wat is sneller: een impuls of een hormoon?', 'Een zenuw stuurt de bijnier rechtstreeks aan.'),
    q('adr-lever', 'adrenaline', 'Een sprinter staat klaar voor de start. De hoeveelheid glucose in het bloed stijgt, zonder dat er gegeten is.', 'Hoe komt dat?', P('stOrganen', V), P('stOrganen', { stap: 4 }), 'Adrenaline laat de lever glycogeen afbreken.', [['Adrenaline laat de spieren glucose afgeven.', 'Spieren gebruiken hun glucose zelf.'], ['Insuline laat de lever glycogeen afbreken.', 'Insuline zorgt juist voor de opbouw van glycogeen.']], 'Welk orgaan geeft glucose aan het bloed?', 'Adrenaline en glucagon verhogen allebei de glucoseconcentratie.'),
    q('adr-darm', 'adrenaline', 'Iemand rent weg voor gevaar.', 'Welke combinatie van effecten hoort bij adrenaline?', P('stOrganen', V), P('stOrganen'), 'luchtwegen wijder, darm minder actief', [['luchtwegen wijder, darm actiever', 'Verteren kan wachten bij gevaar.'], ['luchtwegen nauwer, darm minder actief', 'De spieren hebben juist extra zuurstof nodig.']], 'Wat helpt om nu te vluchten?', 'Alles wat helpt bij actie gaat harder. De rest gaat zachter.')] },
  { ...Lv(5), nr: 4, vragen: pak(5, ['na-eten', 'sport', 'type1', 'type2', 'plassen', 'hypo']) },
  { ...Lv(6), nr: 5, title: 'Zuurstof, water en de cyclus', desc: 'Epo, ADH en geslachtshormonen', ex: 'wanneer slaat remming om?', vragen: [...pak(6, ['hoogte', 'dorst']), ...pak(9, ['cy-lijnen', 'cy-plus', 'cy-pil', 'cy-zwanger'])] },
  { ...Lv(7), nr: 6, vragen: pak(7, ['ex-labwaarden', 'ex-epo', 'ex-nier', 'ex-dorstproef', 'ex-type2']) },
  { ...Lv(8), nr: 7 }
];
LEVELS[5].vragen.push(q('ex-kring', 'toepassen: medicijn', 'Een patiënt slikt tabletten met schildklierhormoon. Na een maand is zijn TSH veel lager dan eerst.', 'Welke uitleg past?', { type: 'as', as: 'schild', stoornis: 'geen', ...V }, { type: 'as', as: 'schild', stoornis: 'tablet' }, 'Het hormoon uit de tablet remt de hypofyse.', [['Het hormoon uit de tablet stimuleert de hypofyse.', 'Dan zou TSH juist stijgen.'], ['TSH wordt verbruikt om de tablet te verteren.', 'TSH is een signaalstof en doet niet mee bij de vertering.']], 'Wat doet veel schildklierhormoon met het begin van de keten?', 'Dit is negatieve terugkoppeling. Het maakt niet uit waar het hormoon vandaan komt.'));

export const HULP = om(kiesHulp(VH, REEKSEN, {
  'h-exo': { snap: '<ul><li><b>Exo</b> = buiten. De stof gaat door een buis naar buiten of naar een holte, zoals je mond of darm.</li><li><b>Endo</b> = binnen. De stof blijft in je lichaam en gaat het bloed in.</li></ul><p>In de alvleesklier maken de meeste cellen verteringsenzymen: exocrien. De eilandjes van Langerhans maken hormonen: endocrien.</p>', meer: '<p>De holte van je darm hoort eigenlijk bij de buitenwereld. Je darm is een buis die dwars door je lichaam loopt. Daarom heet afgifte aan de darm ook exocrien.</p>' },
  'h-klieren': { snap: '<p>Zet klier en hormoon bij elkaar:</p><ul><li>schildklier: schildklierhormoon</li><li>bijnier: adrenaline</li><li>eilandjes van Langerhans: insuline en glucagon</li><li>nieren: epo</li><li>eierstokken: oestrogeen en progesteron</li><li>teelballen: testosteron</li></ul>' },
  'h-concentratie': { snap: '<p>Een doelwitcel heeft veel receptoren. Bij weinig hormoon is maar een klein deel bezet. Het effect is dan klein. Bij meer hormoon zijn er meer receptoren bezet en reageert de cel sterker.</p>', meer: '<p>Zijn alle receptoren bezet, dan helpt extra hormoon niet meer. De cel kan ook zelf minder of meer receptoren maken. Zo wordt hij minder of juist meer gevoelig.</p>' },
  'r-effector': { meer: null },
  'r-positief': { meer: '<p>Positieve terugkoppeling is zeldzaam. Je vindt het bij processen die snel en helemaal moeten aflopen.</p><ul><li><b>Bloedstolling:</b> bloedplaatjes die aan een wond plakken, trekken nog meer bloedplaatjes aan.</li><li><b>Eisprong:</b> veel oestrogeen geeft meer LH.</li></ul><p>Voor het gelijk houden van een waarde gebruikt je lichaam negatieve terugkoppeling.</p>' },
  'y-as': { meer: '<p>Waarom drie stappen en niet één?</p><ul><li>Een heel klein beetje TRH geeft veel meer schildklierhormoon.</li><li>De hersenen kunnen de klier bijsturen, bijvoorbeeld bij kou.</li></ul><p>De hypofyse stuurt op dezelfde manier de eierstokken en de teelballen aan.</p>' },
  's-bijnier': { snap: '<p>De bijnier ligt als een mutsje op de nier. Hij helpt niet mee met het maken van urine. Het is een eigen, endocriene klier.</p>' },
  's-seintje': { snap: '<ol><li>Je ziet gevaar.</li><li>Je hersenen sturen impulsen door een zenuw naar de bijnier.</li><li>Blaasjes met adrenaline liggen al klaar en gaan open.</li><li>Het bloed brengt adrenaline naar alle organen.</li></ol>', meer: '<p>Een zenuw bereikt alleen het orgaan waar hij naartoe loopt. Adrenaline komt met het bloed overal. Ook blijft het een paar minuten werken, terwijl een impuls meteen voorbij is.</p>', voorkennis: [{ naar: '../zenuwstelsel/index.html', tekst: 'Zenuwstelsel en reflexen', waarom: 'Daar zie je hoe zenuwen organen aansturen bij rust en actie.' }] },
  's-organen': { meer: '<p>Hoe kan één hormoon het hart aanzetten en de darm afremmen? De receptoren verschillen per orgaan.</p><p>Artsen gebruiken dat. Een <b>bètablokker</b> bezet de receptoren op het hart. Adrenaline kan daar dan niet binden en de hartslag blijft rustiger.</p>' },
  'm-start': { meer: '<p>FSH en LH bestaan ook bij jongens en mannen. In de teelballen zorgt LH voor de aanmaak van testosteron. FSH helpt bij het maken van zaadcellen.</p>' },
  'm-rem': { meer: '<p>Bij een vruchtbaarheidsbehandeling krijgt iemand extra FSH. De natuurlijke daling valt dan weg. Daardoor kunnen meer follikels tegelijk rijpen.</p>' },
  'g-insuline': { snap: VH['g-insuline'].snap.replace('De bètacellen meten', 'De eilandjes meten') },
  'g-eilandje': { meer: '<p>Hoe kleur je alleen insuline? Onderzoekers gebruiken een <b>antistof</b> die precies op insuline past. Aan die antistof zit een kleurstof vast. Wat kleurt, zijn dus de cellen met insuline.</p>' },
  'g-glucagon': { snap: VH['g-glucagon'].snap.replace(/<tr><td>gemaakt door<\/td>.*?<\/tr>\n?/, '') },
  'g-type1': { snap: VH['g-type1'].snap.replace('Er zijn geen bètacellen meer', 'De cellen die insuline maken zijn er niet meer') },
  'g-type2': { snap: VH['g-type2'].snap.replace('bètacellen vernietigd', 'cellen die insuline maken zijn vernietigd').replace('raken de bètacellen uitgeput', 'raken de cellen in de eilandjes uitgeput') },
  'c-water': { snap: '<p>Vul de regelkring in:</p><ul><li>gemeten: osmotische waarde van het bloed</li><li>receptor en regelcentrum: hypothalamus</li><li>hormoon: ADH, afgegeven door de hypofyse</li><li>effector: nieren</li></ul><p>Drink je juist veel, dan komt er minder ADH. Je plast dan veel en je urine is licht.</p>', meer: '<p>Alcohol remt de afgifte van ADH. Je plast dan meer water uit dan je drinkt. Daardoor heb je de volgende dag dorst en hoofdpijn.</p>', voorkennis: [{ naar: '../nieren/index.html', tekst: 'Nieren', waarom: 'Daar zie je hoe de nier water terughaalt.' }] }
}));
export const NASLAG = `<section class="card uitleg"><h2>Hormonen op een rij</h2><div class="tabelvak"><table class="telling"><thead><tr><th>Hormoon</th><th>Komt uit</th><th>Effect</th></tr></thead><tbody>${[['TRH', 'hypothalamus', 'zet de hypofyse aan'], ['TSH', 'hypofyse', 'zet de schildklier aan'], ['groeihormoon', 'hypofyse', 'groei en herstel'], ['FSH', 'hypofyse', 'laat een follikel rijpen'], ['LH', 'hypofyse', 'eisprong en geel lichaam'], ['ADH', 'hypofyse', 'nieren houden water vast'], ['schildklierhormoon (T₃ en T₄)', 'schildklier', 'meer verbranding'], ['adrenaline', 'bijnier', 'snelle actie, meer glucose'], ['insuline', 'eilandjes van Langerhans', 'glucose omlaag'], ['glucagon', 'eilandjes van Langerhans', 'glucose omhoog'], ['epo', 'nieren', 'meer rode bloedcellen'], ['oestrogeen', 'follikel en geel lichaam in de eierstok', 'opbouw van het baarmoederslijmvlies'], ['progesteron', 'geel lichaam in de eierstok', 'houdt het baarmoederslijmvlies in stand'], ['testosteron', 'teelballen', 'aanmaak van zaadcellen, baardgroei, spieren']].map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div></section>
<section class="card uitleg"><h2>Zoek het op in Binas</h2><p>Havo/vwo, 7e editie. Op het examen mag je Binas gebruiken. Oefen daarom met opzoeken.</p><div class="tabelvak"><table class="telling"><thead><tr><th>Tabel</th><th>Wat vind je er</th></tr></thead><tbody><tr><td>88L</td><td>autonoom zenuwstelsel: effect op organen</td></tr><tr><td>89A</td><td>hormonen: herkomst en werking</td></tr><tr><td>89C</td><td>hypothalamus, hypofyse en terugkoppeling</td></tr><tr><td>85D</td><td>regeling van water en bloeddruk</td></tr></tbody></table></div></section>`;
export const LEGENDA = { ...VL, klieren: VMBOLEG.klieren, klieren2: [['#3f9d5a', 'verteringsenzym'], ['#4aa8dc', 'insuline']], cel: S => [['#4aa8dc', 'hormoon'], ['#a9da8e', 'receptor'], ['#f3df7a', 'bezette receptor']], cyclus: S => om(VL.cyclus(S)), proces: S => S?.id === 'h_merg' ? [['#5b7fd6', 'neurotransmitter'], ['#d6336c', 'adrenaline']] : S?.id === 'stOrganen' ? [['#d6336c', 'adrenaline'], ['#f3d23a', 'glucose']] : S?.id === 'spier' ? [['#f3d23a', 'glucose'], ['#4aa8dc', 'insuline']] : [] };
export const beschrijf = S => S.type === 'klieren' ? vmboZin(S) : S.type === 'klieren2' ? (S.vraag ? 'Twee delen van een klier. Deel P heeft een afvoerbuis, deel Q ligt naast een haarvat.' : 'De alvleesklier. Links cellen rond een afvoerbuis: enzymen gaan naar de darm. Rechts een eilandje naast een haarvat: insuline gaat het bloed in.') : zeg(vwoZin(S) || '');
