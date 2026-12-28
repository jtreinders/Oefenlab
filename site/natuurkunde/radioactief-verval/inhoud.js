/* Inhoud van het lab Radioactief verval: uitleg en oefenvragen (havo en vwo). */
import { NUCLIDEN, BIJ_Z, BIJ_SYM, hoofdVerval, getal, macht } from '../../gedeeld/kernhulp.js';

export const MEV_PER_U = 931.494, ME = 0.000548580, C = 2.998e8, U_KG = 1.66054e-27;

/* vwo: alleen bij niveau vwo */
export const STAPPEN = [
  { id: 'rv-wat', t: 'Wat is radioactief?', p: 'Alle stoffen bestaan uit atomen. In het midden van een atoom zit de <b>kern</b>, met protonen en neutronen. Sommige kernen zijn niet stabiel. Ze veranderen vanzelf en zenden dan <b>straling</b> uit. Zo\'n stof heet <b>radioactief</b>. De straling kan atomen in je lichaam beschadigen: het is <b>ioniserende straling</b>.', beeld: { kern: 'U-238' }, niv: ['vmbo'] },
  { id: 'rv-isotopen', t: 'Isotopen', p: 'Alle koolstofatomen hebben 6 protonen. Maar het aantal neutronen kan verschillen: koolstof-12 heeft er 6, koolstof-14 heeft er 8. Zulke atomen heten <b>isotopen</b>. Het getal achter de naam is het <b>massagetal</b>: protonen + neutronen. Koolstof-12 is stabiel, koolstof-14 is radioactief. In Binas (vmbo-kgt) staan isotopen in tabel 32.', beeld: { kern: 'C-14' }, niv: ['vmbo'] },
  { id: 'rv-soorten', t: 'Drie soorten straling', p: '<b>Alfastraling (α)</b>: een klein stukje kern (2 protonen en 2 neutronen). <b>Bètastraling (β)</b>: een snel elektron uit de kern. <b>Gammastraling (γ)</b>: een soort heel sterk licht dat je niet kunt zien. Kies <b>Laat vervallen</b> om α te zien.', beeld: { kern: 'U-238', verval: true }, niv: ['vmbo'] },
  { id: 'rv-ver', t: 'Hoe ver komt straling?', p: 'α-straling komt maar een paar centimeter door de lucht en wordt door een vel papier tegengehouden. β-straling gaat door papier, maar niet door een paar millimeter aluminium. γ-straling gaat zelfs door lood en beton, al wordt ze wel zwakker. Dit heet het <b>doordringend vermogen</b> (Binas vmbo-kgt tabel 22).', beeld: { plaat: 'doordringend' }, niv: ['vmbo'] },
  { id: 'rv-halveren', t: 'Halveringstijd', p: 'Een radioactieve stof wordt steeds minder radioactief. De <b>halveringstijd</b> is de tijd waarin de helft van de kernen vervalt. Na één halveringstijd is de helft over, na twee een kwart, na drie een achtste. Je kunt het uitrekenen door steeds te halveren.', beeld: { plaat: 'grafiek', th: 8, eenheid: 'dagen', N0: 800 }, niv: ['vmbo'] },
  { id: 'rv-activiteit', t: 'Activiteit', p: 'De <b>activiteit</b> zegt hoeveel kernen er per seconde vervallen. De eenheid is <b>becquerel (Bq)</b>: 1 Bq is 1 verval per seconde. Ook de activiteit halveert na elke halveringstijd.', beeld: { plaat: 'grafiek', th: 30, eenheid: 'jaar', N0: 800, label: 'A (Bq)' }, niv: ['vmbo'] },
  { id: 'rv-straling', t: 'Wat is straling?', p: 'Een instabiele kern verandert vanzelf in een andere kern. Dat heet <b>radioactief verval</b>. Daarbij komt <b>ioniserende straling</b> vrij: straling die elektronen uit atomen kan slaan. Er zijn drie hoofdsoorten: α, β en γ.', beeld: { plaat: 'soorten' } },
  { id: 'rv-alfaverval', t: 'Alfaverval', p: 'Bij <b>alfaverval</b> schiet de kern een heliumkern weg: 2 protonen en 2 neutronen. Het atoomnummer daalt met 2, het massagetal met 4. Uraan-238 wordt zo thorium-234. Kies <b>Laat vervallen</b>.', beeld: { kern: 'U-238', verval: true } },
  { id: 'rv-betaverval', t: 'Bètaverval', p: 'Bij <b>bèta-min-verval</b> verandert in de kern een neutron in een proton. Er schiet een elektron uit de kern (en een antineutrino). Het atoomnummer gaat 1 omhoog; het massagetal blijft gelijk. Koolstof-14 wordt zo stikstof-14.', beeld: { kern: 'C-14', verval: true } },
  { id: 'rv-betaplus', t: 'Bèta-plus en elektronvangst', p: 'Bij <b>bèta-plus-verval</b> wordt een proton een neutron en schiet er een positron uit. Bij <b>elektronvangst</b> pakt de kern een elektron uit de binnenste schil. In beide gevallen daalt het atoomnummer met 1. Fluor-18 (gebruikt in PET-scans) vervalt door β⁺.', beeld: { kern: 'F-18', verval: true }, vwo: true },
  { id: 'rv-gammaverval', t: 'Gammastraling', p: 'Na α- of β-verval zit de nieuwe kern vaak nog vol energie. Die geeft hij af als <b>gammastraling</b>: een foton, net als licht maar met veel meer energie. Massagetal en atoomnummer veranderen niet. Technetium-99m, gebruikt in ziekenhuizen, zendt alleen γ uit.', beeld: { kern: 'Tc-99m', verval: true } },
  { id: 'rv-vergelijking', t: 'Een vervalvergelijking opstellen', p: 'Links staat de kern die vervalt, rechts de nieuwe kern en het deeltje. <b>Massagetallen</b> (boven) zijn links en rechts samen even groot. <b>Ladingen</b> (onder) ook. Voorbeeld: ²³⁸₉₂U → ²³⁴₉₀Th + ⁴₂He: 238 = 234 + 4 en 92 = 90 + 2. Welke soort verval een kern doet, zoek je op in de nuclidentabel van Binas.', beeld: { kern: 'U-238' } },
  { id: 'rv-reeks', t: 'Een vervalreeks', p: 'Thorium-234 is ook instabiel. Zo gaat het verder: α, β, α … tot er een stabiele kern ontstaat. Uraan-238 eindigt na 14 stappen als lood-206. Kijk naar de pijlen: α gaat schuin omlaag, β⁻ één vakje schuin omhoog.', beeld: { plaat: 'reeksKaart', start: 'U-238' } },
  { id: 'rv-doordringend', t: 'Doordringend vermogen', p: 'α-straling ioniseert sterk en is na een paar centimeter lucht of een vel papier op. β-straling komt verder: je hebt een paar millimeter aluminium nodig. γ-straling wordt nooit helemaal tegengehouden, alleen zwakker. Dik lood of beton helpt.', beeld: { plaat: 'doordringend' } },
  { id: 'rv-halfwaarde', t: 'Halveringstijd', p: 'Je kunt niet voorspellen wanneer één kern vervalt. Bij heel veel kernen wel hoeveel er overblijven. Na één <b>halveringstijd</b> t½ is de helft over, na twee een kwart. Formule (Binas): N = N₀ · (½)ⁿ met n = t / t½.', beeld: { plaat: 'grafiek', th: 8, eenheid: 'dagen', N0: 400 } },
  { id: 'rv-bq', t: 'Activiteit', p: 'De <b>activiteit</b> A is het aantal kernen dat per seconde vervalt, in becquerel (Bq). 1 Bq = 1 verval per seconde. De activiteit halveert mee: A = A₀ · (½)ⁿ.', beeld: { plaat: 'grafiek', th: 30, eenheid: 'jaar', N0: 800, label: 'A (Bq)' } },
  { id: 'rv-lambda', t: 'Activiteit en aantal kernen', p: 'Hoe meer kernen en hoe korter de halveringstijd, hoe hoger de activiteit: A = (ln 2 / t½) · N, met t½ in seconden. Zo reken je van een aantal kernen naar becquerel.', beeld: { kern: 'I-131' }, vwo: true },
  { id: 'rv-dikte', t: 'Halveringsdikte', p: 'Gammastraling wordt per laag materiaal zwakker. De <b>halveringsdikte</b> d½ is de dikte die de helft doorlaat. Na twee halveringsdiktes komt een kwart door: I = I₀ · (½)ⁿ met n = d / d½.', beeld: { plaat: 'afscherming', d: 2, dh: 1 } },
  { id: 'rv-dosisstap', t: 'Dosis', p: 'Straling die in je lichaam blijft steken, geeft energie af. De <b>geabsorbeerde dosis</b> D = E / m in gray (Gy). Hoe schadelijk dat is, hangt af van de soort straling: de <b>equivalente dosis</b> H = w_R · D in sievert (Sv). Voor α is w_R = 20, voor β en γ is w_R = 1.', beeld: { plaat: 'dosis' } },
  { id: 'rv-massa', t: 'Massa wordt energie', p: 'Na een verval is de massa samen iets kleiner dan ervoor. Dat massaverschil Δm is omgezet in energie: E = Δm · c². Met atoommassa\'s in u is het handig: 1 u komt overeen met 931,5 MeV.', beeld: { plaat: 'massadefect' }, vwo: true },
  { id: 'rv-besmet', t: 'Bestraling en besmetting', p: 'Bij <b>bestraling</b> komt straling van buitenaf. Ga je weg bij de bron, dan stopt het. Bij <b>besmetting</b> zit de radioactieve stof óp of ín je lichaam, bijvoorbeeld als stof of in eten. Dan word je bestraald tot de stof weg is. Een bestraald voorwerp wordt zelf niet radioactief.', beeld: { plaat: 'besmetting' }, niv: ['vmbo', 'havo', 'vwo'] },
  { id: 'rv-bescherm', t: 'Jezelf beschermen', p: 'Er zijn drie manieren: <b>afstand</b> houden, de <b>tijd</b> kort houden en <b>afscherming</b> gebruiken (lood, beton, water). Tegen besmetting helpen handschoenen, een stofmasker en goed schoonmaken.', beeld: { plaat: 'bescherming' }, niv: ['vmbo', 'havo', 'vwo'] },
  { id: 'rv-rondom', t: 'Straling om je heen', p: 'Je krijgt elke dag straling: uit de ruimte, uit de bodem en uit bouwmaterialen (radon) en zelfs uit je eigen lichaam (kalium-40). Daar komt medische straling bij, zoals röntgenfoto’s en CT-scans. Samen is dat in Nederland gemiddeld ongeveer 2,8 mSv per jaar (RIVM). Een longfoto geeft ongeveer 0,04 mSv. Wie met straling werkt, mag maximaal 20 mSv per jaar krijgen.', beeld: { plaat: 'achtergrond' }, niv: ['vmbo', 'havo', 'vwo'] },
  { id: 'rv-ziekenhuis', t: 'Straling in het ziekenhuis', p: 'Voor een scan krijg je een stof die <b>γ-straling</b> uitzendt: die komt je lichaam uit, zodat een camera haar ziet. De halveringstijd is kort, zoals technetium-99m (6 uur): na een dag is bijna alles weg. Voor een behandeling kiest de arts juist β-straling, zoals jood-131 in de schildklier: die blijft in het weefsel en doodt de zieke cellen.', beeld: { plaat: 'toepassingen' }, niv: ['vmbo', 'havo', 'vwo'] },
  { id: 'rv-ouderdom', t: 'Ouderdom bepalen met koolstof-14', p: 'Levende planten en dieren nemen koolstof-14 op. Na de dood komt er niets meer bij en vervalt het met een halveringstijd van ongeveer 5700 jaar. Meet je nog een kwart van de koolstof-14, dan zijn er twee halveringstijden voorbij: het bot is ongeveer 11 400 jaar oud.', beeld: { kern: 'C-14', verval: true }, niv: ['vmbo', 'havo', 'vwo'] },
  { id: 'rv-rookmelder', t: 'De rookmelder', p: 'In veel rookmelders zit een heel klein beetje americium-241. Dat zendt α-straling uit. De straling maakt lucht geleidend, zodat er een klein stroompje loopt. Komt er rook tussen, dan valt de stroom weg en gaat het alarm af. α komt niet door het kastje heen.', beeld: { kern: 'Am-241', verval: true }, niv: ['vmbo', 'havo', 'vwo'] },
  { id: 'rv-gmteller', t: 'Meten met een GM-teller', p: 'Een <b>Geiger-Müllerteller</b> telt hoeveel straling er binnenkomt. Ook zonder bron telt hij iets: de <b>achtergrondstraling</b>. Trek die eerst af. Omdat verval toeval is, verschilt elke meting een beetje. Probeer het zelf in Vrij proberen.', beeld: { plaat: 'gmMeting', punten: [[0, 4, 0], [10, 3, 0], [20, 5, 0], [40, 92, 1], [190, 50, 1], [340, 26, 1], [490, 15, 1]], achter: 4, buis: 'bron' }, niv: ['vmbo', 'havo', 'vwo'] }
];

/* ---------------- oefenvragen ---------------- */
const kies = a => a[Math.floor(Math.random() * a.length)];
const schud = a => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
function keuze(vraag, opties, { hint = '', uitleg = '' } = {}) {
  const s = schud(opties.map((t, i) => ({ t, goed: i === 0 })));
  return { soort: 'keuze', vraag, opties: s.map(x => x.t), goed: s.findIndex(x => x.goed), hint, uitleg };
}
const getalStap = (vraag, goed, { marge = 0, rel = 0, eenheid = '', hint = '', uitleg = '' } = {}) => ({ soort: 'getal', vraag, goed, marge, rel, eenheid, hint, uitleg });
const nm = sym => BIJ_SYM[sym].naam;
const kernNaam = k => { const [s, A] = k.split('-'); return `${nm(s)}-${A}`; };
const komma = x => String(x).replace('.', ',');
export const VOLGORDE = [1, 9, 2, 3, 4, 5, 6, 7, 10, 11, 8];

const HAVO_KERNEN = { a: ['U-238', 'U-235', 'Ra-226', 'Rn-222', 'Po-210', 'Pu-239', 'Am-241', 'Th-232', 'Po-218', 'Th-230'], 'b-': ['C-14', 'H-3', 'Sr-90', 'Cs-137', 'I-131', 'Co-60', 'K-40', 'P-32', 'Th-234', 'Pb-214', 'Bi-214'] };
const VWO_KERNEN = { 'b+': ['F-18', 'Na-22', 'C-11', 'O-15', 'N-13'], ec: ['Fe-55', 'Be-7', 'Ga-67', 'I-125'] };
const DEELTJE = { a: '⁴₂He (α)', 'b-': '⁰₋₁e (β⁻)', 'b+': '⁰₊₁e (β⁺)', ec: 'geen: de kern vangt een elektron' };
const WIJZE_NAAM = { a: 'alfaverval (α)', 'b-': 'bèta-min-verval (β⁻)', 'b+': 'bèta-plus-verval (β⁺)', ec: 'elektronvangst', it: 'gammaverval (γ)' };

function vervalKern(vwo) {
  const pool = { ...HAVO_KERNEN, ...(vwo ? VWO_KERNEN : {}) };
  const w = kies(Object.keys(pool)), k = kies(pool[w]);
  const v = hoofdVerval(k);
  return { k, w: v ? v[0] : w, d: v ? v[1] : null };
}
function opties3(Z2, A2, x, w) {
  const Z3 = Z2 + dz(w) >= 1 && Z2 + dz(w) <= 118 ? Z2 + dz(w) : Z2 - 2 * dz(w);
  const A3 = w === 'a' ? x.A : A2 + 1;
  return [`${BIJ_Z[Z2].naam}-${A2}`, `${BIJ_Z[x.Z].naam}-${A2 === x.A ? A2 + 1 : A2}`, `${BIJ_Z[Z3].naam}-${A2}`, `${BIJ_Z[Z2].naam}-${A3}`];
}
function dz(w) { return { a: -2, 'b-': 1, 'b+': -1, ec: -1, it: 0 }[w]; }
function dA(w) { return w === 'a' ? -4 : 0; }

export const LEVELS = [
  { id: 1, niv: ['vmbo', 'havo', 'vwo'], titel: 'Soorten straling', ex: 'α · β · γ', desc: 'Herken de straling en wat haar tegenhoudt.', maak: [
    () => { const [s, f] = kies([['α', 'een heliumkern: 2 protonen en 2 neutronen'], ['β⁻', 'een snel elektron uit de kern'], ['γ', 'een foton: elektromagnetische straling']]);
      return { vraag: `Welke straling is ${f}?`, beeld: { plaat: 'soorten' }, stappen: [keuze('Kies.', [s, ...['α', 'β⁻', 'γ', 'röntgen'].filter(x => x !== s).slice(0, 3)], { hint: 'Kijk naar lading en massa.' })] }; },
    () => { const [s, d] = kies([['α', 'een vel papier'], ['β⁻', 'een paar millimeter aluminium'], ['γ', 'een dikke laag lood (en zelfs dan niet helemaal)']]);
      return { vraag: `Welke straling wordt tegengehouden door ${d}?`, beeld: { plaat: 'doordringend' }, stappen: [keuze('Kies.', [s, ...['α', 'β⁻', 'γ'].filter(x => x !== s)], {})] }; },
    () => ({ vraag: 'Welke straling ioniseert het sterkst?', beeld: { plaat: 'soorten' }, stappen: [keuze('Kies.', ['α', 'β⁻', 'γ'], { uitleg: 'α ioniseert het sterkst en is daardoor ook het snelst zijn energie kwijt.' })] }),
    () => ({ vraag: 'Bij gammaverval verandert het atoomnummer niet. Waarom niet?', beeld: { kern: 'Tc-99m' }, stappen: [keuze('Kies.', ['Een foton heeft geen lading en geen massagetal', 'De kern neemt een proton op', 'Er gaan precies evenveel protonen weg als erbij komen', 'Gammastraling komt uit de elektronenwolk'], {})] }),
    () => ({ vraag: 'Een bron zit in een doos van 3 mm aluminium. Buiten de doos meet je nog straling.', beeld: { plaat: 'doordringend' }, stappen: [keuze('Welke straling meet je buiten de doos?', ['γ', 'α', 'β⁻', 'geen enkele'], { uitleg: 'α en β worden door 3 mm aluminium tegengehouden; γ alleen een beetje.' })] })
  ] },
  { id: 2, niv: ['havo', 'vwo'], titel: 'Vervalvergelijkingen', ex: '²³⁸₉₂U → ²³⁴₉₀Th + ⁴₂He', desc: 'Massagetal en lading blijven behouden.', maak: [
    (vwo) => { const { k, w } = vervalKern(vwo); const x = NUCLIDEN[k], Z2 = x.Z + dz(w), A2 = x.A + dA(w);
      return { vraag: `${kernNaam(k)} vervalt door ${WIJZE_NAAM[w]}. Stel de vervalvergelijking op.`, beeld: { kern: k }, stappen: [
        getalStap('Stap 1. Wat is het massagetal van de nieuwe kern?', A2, { hint: w === 'a' ? 'Een α-deeltje heeft massagetal 4.' : 'Een elektron of positron heeft massagetal 0.' }),
        getalStap('Stap 2. Wat is het atoomnummer van de nieuwe kern?', Z2, { hint: `${kernNaam(k)} heeft atoomnummer ${x.Z}. ${w === 'a' ? 'Een α-deeltje heeft lading +2.' : w === 'b-' ? 'Een elektron heeft lading −1: links ' + x.Z + ' = rechts ? + (−1).' : 'De kern verliest één positieve lading.'}` }),
        keuze('Stap 3. Welke nieuwe kern is dat?', opties3(Z2, A2, x, w), { hint: `Zoek atoomnummer ${Z2} op.`, uitleg: `${kernNaam(k)} → ${BIJ_Z[Z2].naam}-${A2} + ${DEELTJE[w]}.` })] }; },
    (vwo) => { const { k, w } = vervalKern(vwo); const x = NUCLIDEN[k];
      return { vraag: `Welk deeltje hoort in de vergelijking bij ${WIJZE_NAAM[w]} van ${kernNaam(k)}?`, beeld: { kern: k }, stappen: [keuze('Kies.', [DEELTJE[w], ...Object.values(DEELTJE).filter(d => d !== DEELTJE[w]).slice(0, 3)], {})] }; },
    () => { const k = kies(['U-238', 'Ra-226', 'Po-210', 'Am-241']); const x = NUCLIDEN[k];
      return { vraag: `Controleer de behoudswetten. ${kernNaam(k)} (Z = ${x.Z}) zendt een α-deeltje uit.`, beeld: { kern: k }, stappen: [
        getalStap('Massagetal links min massagetal van het α-deeltje = ?', x.A - 4, {}),
        getalStap('Lading links min lading van het α-deeltje = ?', x.Z - 2, { uitleg: `Nieuwe kern: ${BIJ_Z[x.Z - 2].naam}-${x.A - 4}.` })] }; }
  ] },
  { id: 3, niv: ['havo', 'vwo'], titel: 'Soort verval herkennen', ex: 'Z en A vergelijken', desc: 'Uit de vergelijking afleiden welk verval het is.', maak: [
    (vwo) => { const { k, w, d } = vervalKern(vwo); const x = NUCLIDEN[k], y = NUCLIDEN[d];
      const opties = vwo ? ['alfaverval (α)', 'bèta-min-verval (β⁻)', 'bèta-plus-verval (β⁺) of elektronvangst', 'gammaverval (γ)'] : ['alfaverval (α)', 'bèta-min-verval (β⁻)', 'gammaverval (γ)'];
      const goed = w === 'a' ? opties[0] : w === 'b-' ? opties[1] : opties[2];
      return { vraag: `${kernNaam(k)} (Z = ${x.Z}) vervalt tot ${kernNaam(d)} (Z = ${y.Z}).`, beeld: { kern: k }, stappen: [keuze('Welk verval is dit?', [goed, ...opties.filter(o => o !== goed)], { hint: 'Kijk hoe het atoomnummer en het massagetal veranderen.', uitleg: `Z: ${x.Z} → ${y.Z}, A: ${x.A} → ${y.A}.` })] }; },
    () => ({ vraag: 'Bij een verval blijft het massagetal gelijk en gaat het atoomnummer 1 omhoog.', beeld: { kern: 'C-14' }, stappen: [keuze('Welk verval is dit?', ['β⁻', 'α', 'γ', 'β⁺'], { uitleg: 'Een neutron wordt een proton.' })] }),
    () => ({ vraag: 'Bij een verval daalt het massagetal met 4 en het atoomnummer met 2.', beeld: { kern: 'Ra-226' }, stappen: [keuze('Welk verval is dit?', ['α', 'β⁻', 'γ', 'β⁺'], {})] })
  ] },
  { id: 4, niv: ['vmbo', 'havo', 'vwo'], titel: 'Halveringstijd', ex: 'N = N₀ · (½)ⁿ', desc: 'Rekenen met halveringstijden.', maak: [
    () => { const k = kies(['I-131', 'Co-60', 'Cs-137', 'P-32', 'Rn-222', 'Tc-99m']); const [th, e] = tijdIn(k), n = kies([1, 2, 3, 4, 5]), N0 = kies([800, 1600, 3200, 6400, 1000]);
      return { vraag: `${kernNaam(k)} heeft een halveringstijd van ${komma(th)} ${e}. Je begint met ${N0} kernen. Hoeveel zijn er na ${komma(getal(n * th, 3))} ${e} nog over?`, beeld: { plaat: 'grafiek', th, eenheid: e, N0, verborgen: true }, stappen: [
        getalStap('Stap 1. Hoeveel halveringstijden zijn verstreken (n)?', n, { hint: 'n = t / t½' }),
        getalStap('Stap 2. Hoeveel kernen zijn er nog over?', N0 / 2 ** n, { rel: 0.01, hint: 'N = N₀ · (½)ⁿ', uitleg: `${N0} · (½)${'⁰¹²³⁴⁵'[n]} = ${komma(N0 / 2 ** n)}.` })] }; },
    () => { const k = kies(['I-131', 'Co-60', 'Sr-90', 'C-14']); const [th, e] = tijdIn(k), n = kies([2, 3, 4]), frac = { 2: 'een kwart', 3: 'een achtste', 4: 'een zestiende' }[n];
      return { vraag: `Na hoeveel ${e} is er van ${kernNaam(k)} nog ${frac} over? (t½ = ${komma(th)} ${e})`, beeld: { plaat: 'grafiek', th, eenheid: e, verborgen: true }, stappen: [
        getalStap('Stap 1. Hoeveel halveringstijden zijn dat?', n, { hint: '½ → ¼ → ⅛ → …' }),
        getalStap(`Stap 2. Hoeveel ${e}?`, n * th, { rel: 0.01, hint: 't = n · t½', uitleg: `${n} × ${komma(th)} = ${komma(getal(n * th, 4))} ${e}.` })] }; },
    () => { const th = kies([5, 6, 8, 12, 20]), n = kies([2, 3, 4]), N0 = 2000;
      return { vraag: `Van een monster is na ${th * n} uur nog ${N0 / 2 ** n} van de ${N0} kernen over. Wat is de halveringstijd?`, beeld: { plaat: 'grafiek', th, eenheid: 'uur', N0, verborgen: true }, stappen: [
        getalStap('Stap 1. Hoe vaak is gehalveerd (n)?', n, { hint: `${N0} → ${N0 / 2} → …` }),
        getalStap('Stap 2. Halveringstijd in uur', th, { rel: 0.01, hint: 't½ = t / n' })] }; },
    () => { const p = kies([[1, 50], [2, 25], [3, 12.5], [4, 6.25]]);
      return { vraag: `Hoeveel procent van de kernen is er na ${p[0]} halveringstijd${p[0] > 1 ? 'en' : ''} nog over?`, beeld: { plaat: 'grafiek', th: 1, eenheid: 'halveringstijden', verborgen: true }, stappen: [getalStap('Percentage', p[1], { marge: 0.01, eenheid: '%' })] }; }
  ] },
  { id: 5, niv: ['vmbo', 'havo', 'vwo'], titel: 'Activiteit', ex: 'A in Bq', desc: 'Becquerel en de afname van de activiteit.', maak: [
    (vwo, niv) => { const k = kies(['I-131', 'Co-60', 'Cs-137', 'Tc-99m']); const [th, e] = tijdIn(k), n = kies([1, 2, 3, 4]), A0 = niv === 'vmbo' ? kies([1600, 3200, 800, 6400]) : kies([1.6e6, 4.0e5, 8.0e4, 3.2e7]);
      return { vraag: `Een bron met ${kernNaam(k)} heeft een activiteit van ${A0 < 1e5 ? A0 : macht(A0, 2)} Bq. t½ = ${komma(th)} ${e}. Wat is de activiteit na ${komma(getal(n * th, 3))} ${e}?`, beeld: { plaat: 'grafiek', th, eenheid: e, N0: A0, label: 'A (Bq)', verborgen: true }, stappen: [
        getalStap('Activiteit (Bq)', A0 / 2 ** n, { rel: 0.02, eenheid: 'Bq', hint: niv === 'vmbo' ? 'Halveer de activiteit één keer per halveringstijd.' : 'A = A₀ · (½)ⁿ; je mag schrijven als 1,2e5', uitleg: `${macht(A0, 2)} · (½)${'⁰¹²³⁴'[n]} = ${macht(A0 / 2 ** n, 3)} Bq.` })] }; },
    () => ({ vraag: 'Wat betekent een activiteit van 500 Bq?', beeld: { plaat: 'grafiek', th: 1, eenheid: 'halveringstijden', N0: 500, label: 'A (Bq)', verborgen: true }, stappen: [keuze('Kies.', ['Er vervallen 500 kernen per seconde', 'Er zijn 500 kernen', 'De straling komt 500 m ver', 'Het monster weegt 500 g'], {})] }),
    (vwo) => { if (!vwo) return null; const k = kies(['I-131', 'Co-60', 'Cs-137', 'Tc-99m']); const t = NUCLIDEN[k].t, N = kies([1e12, 5e13, 2e10, 8e14]), A = Math.LN2 / t * N;
      return { vraag: `Een bron bevat ${macht(N, 2)} kernen ${kernNaam(k)}. t½ = ${macht(t, 3)} s. Bereken de activiteit.`, beeld: { kern: k }, stappen: [
        getalStap('Activiteit (Bq)', A, { rel: 0.02, eenheid: 'Bq', hint: 'A = (ln 2 / t½) · N, met t½ in seconden', uitleg: `A = 0,693 / ${macht(t, 3)} × ${macht(N, 2)} = ${macht(A, 3)} Bq.` })] }; }
  ] },
  { id: 6, niv: ['havo', 'vwo'], titel: 'Afschermen', ex: 'I = I₀ · (½)ⁿ', desc: 'Rekenen met halveringsdikte.', maak: [
    () => { const dh = kies([0.5, 1.0, 1.2, 2.0]), n = kies([1, 2, 3, 4]), I0 = 100;
      return { vraag: `De halveringsdikte van lood voor deze gammastraling is ${komma(dh)} cm. Hoeveel procent komt er door ${komma(getal(n * dh, 3))} cm lood?`, beeld: { plaat: 'afscherming', d: 0, dh }, stappen: [
        getalStap('Stap 1. Hoeveel halveringsdiktes (n)?', n, { hint: 'n = d / d½' }),
        getalStap('Stap 2. Percentage dat doorkomt', I0 / 2 ** n, { marge: 0.01, eenheid: '%', hint: 'I = I₀ · (½)ⁿ' })] }; },
    () => { const dh = kies([0.8, 1.0, 1.5]), n = kies([2, 3, 4]), pct = 100 / 2 ** n;
      return { vraag: `Je wilt dat er nog maar ${komma(pct)} % van de gammastraling doorkomt. De halveringsdikte is ${komma(dh)} cm. Hoe dik moet het scherm zijn?`, beeld: { plaat: 'afscherming', d: 0, dh }, stappen: [
        getalStap('Dikte (cm)', n * dh, { rel: 0.01, eenheid: 'cm', hint: `Hoe vaak moet je halveren om van 100 % op ${komma(pct)} % te komen?` })] }; }
  ] },
  { id: 7, niv: ['havo', 'vwo'], titel: 'Dosis', ex: 'D = E / m · H = w_R · D', desc: 'Geabsorbeerde en equivalente dosis.', maak: [
    () => { const m = kies([60, 70, 75, 0.5, 2.0]), E = kies([0.012, 0.0035, 0.21, 1.4e-4]), D = E / m;
      return { vraag: `Een ${m >= 10 ? 'persoon' : 'orgaan'} van ${komma(m)} kg neemt ${komma(getal(E, 3))} J stralingsenergie op. Bereken de geabsorbeerde dosis.`, beeld: { plaat: 'dosis' }, stappen: [
        getalStap('D (Gy)', D, { rel: 0.02, eenheid: 'Gy', hint: 'D = E / m; je mag schrijven als 2,0e-4', uitleg: `${komma(getal(E, 3))} / ${komma(m)} = ${macht(D, 3)} Gy.` })] }; },
    () => { const [s, w] = kies([['α', 20], ['β', 1], ['γ', 1]]), D = kies([0.002, 0.0005, 0.01, 0.0001]);
      return { vraag: `Iemand krijgt een geabsorbeerde dosis van ${komma(D)} Gy aan ${s}-straling. Bereken de equivalente dosis.`, beeld: { plaat: 'dosis' }, stappen: [
        getalStap('Stap 1. Wat is de weegfactor w_R?', w, { hint: 'α: 20; β en γ: 1 (Binas).' }),
        getalStap('Stap 2. H (Sv)', w * D, { rel: 0.02, eenheid: 'Sv', hint: 'H = w_R · D' })] }; },
    () => ({ vraag: 'Een α-bron buiten het lichaam is vrij onschuldig, maar binnen het lichaam (ingeademd) gevaarlijk.', beeld: { plaat: 'dosis' }, stappen: [keuze('Waarom?', ['α komt niet door de huid, maar binnenin geeft het al zijn energie af aan weefsel en w_R = 20', 'α wordt binnenin γ-straling', 'Binnen het lichaam is de halveringstijd korter', 'Buiten het lichaam vervalt α niet'], {})] })
  ] },
  { id: 9, niv: ['vmbo'], titel: 'Isotopen en de kern', ex: 'C-12 · C-14', desc: 'Protonen, neutronen en massagetal.', maak: [
    () => { const k = kies(['C-14', 'C-12', 'H-3', 'H-2', 'U-235', 'U-238', 'Co-60', 'I-131', 'K-40', 'Cs-137']); const x = NUCLIDEN[k];
      return { vraag: `Een atoom ${kernNaam(k)}.`, beeld: { kern: k }, stappen: [
        getalStap(`Stap 1. Hoeveel protonen heeft ${nm(k.split('-')[0])}?`, x.Z, { hint: 'Het atoomnummer = het aantal protonen. Zoek het op in Binas (tabel 32 of 34).' }),
        getalStap('Stap 2. Hoeveel neutronen zijn er?', x.A - x.Z, { hint: `Het massagetal ${x.A} = protonen + neutronen.`, uitleg: `${x.A} − ${x.Z} = ${x.A - x.Z} neutronen.` })] }; },
    () => { const [a, b] = kies([['C-12', 'C-14'], ['U-235', 'U-238'], ['H-1', 'H-3'], ['K-39', 'K-40']]);
      return { vraag: `${kernNaam(a)} en ${kernNaam(b)} zijn isotopen.`, beeld: { kern: b }, stappen: [keuze('Wat is het verschil?', ['Het aantal neutronen', 'Het aantal protonen', 'Het aantal elektronen', 'Het is een ander element'], { uitleg: 'Isotopen van één element hebben evenveel protonen, maar een ander aantal neutronen.' })] }; },
    () => ({ vraag: 'Wat gebeurt er met een kern als hij straling uitzendt?', beeld: { kern: 'U-238', verval: true }, stappen: [keuze('Kies.', ['De kern verandert; vaak ontstaat er een ander element', 'Er verandert niets', 'De kern wordt groter', 'De elektronen verdwijnen'], {})] })
  ] },
  { id: 10, niv: ['vmbo', 'havo', 'vwo'], titel: 'Veilig werken en toepassingen', ex: 'afstand · tijd · afscherming', desc: 'Bestraling, besmetting, beschermen en toepassingen.', maak: [
    () => { const [sit, goed] = kies([['Je staat naast een bron die γ-straling uitzendt.', 'bestraling'], ['Je ademt stof in met radon.', 'besmetting'], ['Er zit radioactief stof op je handen.', 'besmetting'], ['Je krijgt een röntgenfoto.', 'bestraling']]);
      return { vraag: sit, beeld: { plaat: 'besmetting' }, stappen: [keuze('Is dit bestraling of besmetting?', goed === 'bestraling' ? ['bestraling', 'besmetting'] : ['besmetting', 'bestraling'], { uitleg: goed === 'besmetting' ? 'De stof zit op of in je lichaam.' : 'De straling komt van buitenaf.' })] }; },
    () => { const [sit, goed] = kies([['Een laborant gebruikt een lange tang om een bron vast te pakken.', 'afstand'], ['Een tandarts gaat de kamer uit tijdens de foto.', 'afstand'], ['De bron staat in een loden kast.', 'afscherming'], ['Je blijft zo kort mogelijk bij de bron.', 'tijd']]);
      return { vraag: sit, beeld: { plaat: 'bescherming' }, stappen: [keuze('Welke manier van beschermen is dit?', [goed, ...['afstand', 'tijd', 'afscherming'].filter(x => x !== goed)], {})] }; },
    () => ({ vraag: 'Voor een scan krijgt een patiënt een radioactieve stof ingespoten.', beeld: { plaat: 'toepassingen' }, stappen: [keuze('Welke stof is daarvoor het best?', ['Een γ-straler met een halveringstijd van een paar uur', 'Een α-straler met een halveringstijd van duizend jaar', 'Een β-straler met een halveringstijd van 30 jaar', 'Een stof die geen straling uitzendt'], { uitleg: 'γ komt het lichaam uit, zodat de camera het ziet. Een korte halveringstijd houdt de dosis klein.' })] }),
    () => ({ vraag: 'Een appel is bestraald met γ-straling om bacteriën te doden.', beeld: { plaat: 'besmetting' }, stappen: [keuze('Is de appel nu radioactief?', ['Nee: bestraling maakt iets niet radioactief', 'Ja, een paar dagen', 'Ja, voor altijd', 'Alleen de schil'], {})] }),
    (vwo, niv) => { const n = kies([1, 2, 3]), pct = 100 / 2 ** n;
      return { vraag: `In een oud bot zit nog ${komma(pct)} % van de koolstof-14 die er in een levend dier zit. De halveringstijd is 5700 jaar.`, beeld: { kern: 'C-14' }, stappen: [
        getalStap('Stap 1. Hoeveel halveringstijden zijn voorbij?', n, { hint: '100 % → 50 % → 25 % → 12,5 %' }),
        getalStap('Stap 2. Hoe oud is het bot (in jaar)?', n * 5700, { rel: 0.01, eenheid: 'jaar', hint: 'leeftijd = aantal halveringstijden × 5700 jaar', uitleg: `${n} × 5700 = ${n * 5700} jaar.` })] }; },
    () => ({ vraag: 'Hoeveel straling krijgt iemand in Nederland gemiddeld per jaar (RIVM)?', beeld: { plaat: 'achtergrond' }, stappen: [keuze('Kies.', ['ongeveer 2,8 mSv', 'ongeveer 0,04 mSv', 'ongeveer 20 mSv', 'ongeveer 1000 mSv'], {})] })
  ] },
  { id: 11, niv: ['vmbo', 'havo', 'vwo'], titel: 'Meten met een GM-teller', ex: 'achtergrond aftrekken', desc: 'Tellingen corrigeren en de halveringstijd bepalen.', maak: [
    () => { const a = kies([3, 4, 5, 6]), n = kies([80, 120, 160, 240]);
      return { vraag: `Zonder bron telt de GM-teller ${a} tikken per 10 s. Met de bron telt hij ${n + a} tikken per 10 s.`, beeld: { plaat: 'gmMeting', punten: [[0, a, 0], [10, a, 0], [30, n + a, 1]], achter: a }, stappen: [
        getalStap('Hoeveel tikken per 10 s komen van de bron?', n, { hint: 'Trek de achtergrond af.' })] }; },
    () => { const th = kies([60, 120, 150, 180]), a = 4, n0 = kies([160, 200, 240]);
      const rij = [0, 1, 2, 3].map(i => [i * th, Math.round(n0 / 2 ** i) + a, 1]);
      return { vraag: `Metingen (tikken per 10 s, inclusief ${a} achtergrond): ${rij.map(([t, n]) => `t = ${t} s: ${n}`).join(' · ')}.`, beeld: { plaat: 'gmMeting', punten: rij, achter: a }, stappen: [
        getalStap('Stap 1. Hoeveel tikken van de bron op t = 0?', n0, { hint: 'Trek de achtergrond af.' }),
        getalStap('Stap 2. Wat is de halveringstijd (in s)?', th, { rel: 0.02, eenheid: 's', hint: 'Zoek wanneer de telling van de bron gehalveerd is.' })] }; },
    () => ({ vraag: 'Je meet drie keer 10 s met dezelfde bron: 98, 105 en 101 tikken.', beeld: { plaat: 'gmMeting', punten: [[0, 98, 1], [10, 105, 1], [20, 101, 1]] }, stappen: [keuze('Waarom verschillen de metingen?', ['Radioactief verval is toeval', 'De teller is kapot', 'De bron wordt sterker', 'Je hebt fout afgelezen'], { uitleg: 'Je weet nooit precies wanneer een kern vervalt. Meet daarom langer of vaker en neem het gemiddelde.' })] })
  ] },
  { id: 8, niv: ['vwo'], titel: 'Energie bij verval (vwo)', ex: 'E = Δm · c²', desc: 'Massaverschil en energie in MeV.', vwo: true, maak: [
    () => { const k = kies(['Po-210', 'U-238', 'Ra-226', 'Am-241', 'Rn-222']); const v = hoofdVerval(k), x = NUCLIDEN[k], y = NUCLIDEN[v[1]], he = NUCLIDEN['He-4'];
      const dm = x.m - y.m - he.m, E = dm * MEV_PER_U;
      return { vraag: `${kernNaam(k)} (${komma(x.m)} u) vervalt door α tot ${kernNaam(v[1])} (${komma(y.m)} u) en helium-4 (${komma(he.m)} u). Dit zijn atoommassa's.`, beeld: { plaat: 'massadefect', voor: [[k, x.m]], na: [[v[1], y.m], ['He-4', he.m]], verborgen: true }, stappen: [
        getalStap('Stap 1. Bereken het massaverschil Δm (in u)', dm, { rel: 0.01, eenheid: 'u', hint: 'Δm = massa vóór − massa na' }),
        getalStap('Stap 2. Hoeveel energie komt vrij (in MeV)?', E, { rel: 0.01, eenheid: 'MeV', hint: '1 u komt overeen met 931,5 MeV', uitleg: `${komma(dm.toFixed(6))} × 931,5 = ${komma(E.toFixed(2))} MeV.` })] }; },
    () => { const dm = kies([0.005, 0.0042, 0.0061, 0.0009]), E = dm * U_KG * C * C;
      return { vraag: `Bij een verval is het massaverschil ${komma(dm)} u. Bereken de vrijgekomen energie in joule. (1 u = 1,66054·10⁻²⁷ kg, c = 2,998·10⁸ m/s)`, beeld: { plaat: 'massadefect', verborgen: true }, stappen: [
        getalStap('Stap 1. Δm in kg', dm * U_KG, { rel: 0.02, eenheid: 'kg', hint: 'vermenigvuldig met 1,66054·10⁻²⁷' }),
        getalStap('Stap 2. E in J', E, { rel: 0.02, eenheid: 'J', hint: 'E = m · c²' })] }; }
  ] }
];

/* halveringstijd in een handige eenheid */
export function tijdIn(k) {
  const t = NUCLIDEN[k].t, J = 365.25 * 86400;
  if (t < 2 * 86400) return [Number((t / 3600).toPrecision(2)), 'uur'];
  if (t < J) return [Number((t / 86400).toPrecision(2)), 'dagen'];
  return [Number((t / J).toPrecision(2)), 'jaar'];
}
