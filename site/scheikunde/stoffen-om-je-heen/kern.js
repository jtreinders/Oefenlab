/* Stoffen om je heen – gegevens, rekenmodel en opgaven. Geen DOM; getest in bronnen/tests/stoffen-om-je-heen.test.mjs. */
import {komma, kies, hussel, keuze, getal} from '../../gedeeld/vraagbouw.js';
export {leesGetal, puntAanwijzing} from '../../gedeeld/nakijken.js';
export {komma, kloptStap} from '../../gedeeld/vraagbouw.js';
export const NIVEAUS = [{id: 'vmbo', naam: 'vmbo'}], vanaf = () => true;
const k = komma;

/* ---------- etiketten en E-nummers ---------- */
/** Groepen E-nummers: [van, tot, naam, wat de stof doet]. */
export const GROEP = [
  [100, 199, 'kleurstof', 'geeft een kleur'], [200, 299, 'conserveermiddel', 'remt schimmels en bacteriën'], [300, 399, 'antioxidant of voedingszuur', 'beschermt tegen zuurstof of maakt zuur'],
  [400, 499, 'verdikkingsmiddel', 'maakt dik of houdt stoffen gemengd'], [950, 969, 'zoetstof', 'maakt zoet zonder suiker']
];
export const groep = e => { const n = parseInt(String(e).slice(1), 10); return GROEP.find(g => n >= g[0] && n <= g[1]); };
/** Verzonnen producten. Een ingrediënt is tekst of [E-nummer, functie, naam]. Hoofdletters = allergeen. */
export const PROD = {
  fris: {naam: 'sinaasappelfris', ing: ['water', 'suiker', 'sinaasappelsap', ['E330', 'voedingszuur', 'citroenzuur'], ['E211', 'conserveermiddel', 'natriumbenzoaat'], ['E160a', 'kleurstof', 'caroteen']]},
  worst: {naam: 'rookworst', ing: ['varkensvlees', 'water', 'zout', 'specerijen', ['E301', 'antioxidant', 'natriumascorbaat'], ['E250', 'conserveermiddel', 'natriumnitriet']]},
  kauwgom: {naam: 'suikervrije kauwgom', ing: [['E967', 'zoetstof', 'xylitol'], 'gombasis', 'aroma', ['E414', 'verdikkingsmiddel', 'arabische gom'], ['E100', 'kleurstof', 'curcumine']]},
  pudding: {naam: 'vanillepudding', ing: ['MELK', 'suiker', 'zetmeel', ['E407', 'verdikkingsmiddel', 'carrageen'], 'aroma', ['E101', 'kleurstof', 'riboflavine']]}
};
export const enummers = p => PROD[p].ing.filter(Array.isArray), ingNaam = q => Array.isArray(q) ? `${q[1]} (${q[0]})` : q;

/* ---------- reacties in huis ---------- */
export const HAAR = {
  verf: ['Gewoon haar', 'De verf trekt in', 'De stoffen reageren', 'Uitspoelen'],
  perm: ['Steil haar', 'Haar op de roller', 'De eerste vloeistof', 'De tweede vloeistof']
};
export const HAARTEKST = {
  verf: ['De schubben aan de buitenkant liggen dicht op elkaar.', 'De verf maakt de schubben open. Kleine stoffen zonder kleur gaan naar binnen.', 'De kleine stoffen reageren met waterstofperoxide. Er ontstaan grote deeltjes met kleur.', 'De grote deeltjes kunnen niet meer naar buiten. De kleur blijft.'],
  perm: ['Bruggen houden de ketens in het haar op hun plek.', 'Het haar is gebogen. De oude bruggen trekken het weer recht.', 'De vloeistof verbreekt de bruggen. De ketens schuiven langs elkaar.', 'Er ontstaan nieuwe bruggen. Die houden de krul vast.']
};
/** Deel van het cement dat gereageerd heeft, vergeleken met dag 28 (NIST IR 6505, water-cementfactor 0,45, 25 °C). */
const HYD = [[0, 0], [1, .5], [3, .7], [7, .86], [14, .95], [28, 1]];
export const gereageerd = d => { d = Math.max(0, Math.min(28, d)); const i = Math.max(1, HYD.findIndex(q => q[0] >= d)), [a, b] = [HYD[i - 1], HYD[i]]; return a[1] + (b[1] - a[1]) * (d - a[0]) / (b[0] - a[0]); };
/** droog = het water is na één dag verdampt: de reactie stopt (vereenvoudigd). */
export const cement = (d, droog) => gereageerd(droog ? Math.min(d, 1) : d);
/** Carbidlamp: v druppels van 0,05 mL per minuut. Per deeltje gas zijn twee deeltjes water nodig; 24 L gas per mol. */
export const ethyn = v => v * .05 / 18 / 2 * 24000;

/* ---------- afval ---------- */
export const BAK = {
  gft: {naam: 'gft', kleur: '#3f8f4f', wordt: 'compost en biogas'}, papier: {naam: 'papier', kleur: '#3d7cc9', wordt: 'nieuw papier en karton'}, glas: {naam: 'glas', kleur: '#d9a514', wordt: 'nieuw glas'},
  pmd: {naam: 'pmd', kleur: '#e8792b', wordt: 'nieuw plastic en metaal'}, textiel: {naam: 'textiel', kleur: '#9d6bb5', wordt: 'tweedehands kleding of poetsdoeken'}, kca: {naam: 'klein chemisch afval', kort: 'kca', kleur: '#c9463d', wordt: 'metaal voor nieuwe spullen'},
  elek: {naam: 'elektrische apparaten', kort: 'apparaten', kleur: '#5f7488', wordt: 'koper, goud en andere metalen'}, rest: {naam: 'restafval', kort: 'rest', kleur: '#6b7280', wordt: 'warmte en stroom in een verbrandingsoven'}
};
export const ITEM = {
  banaan: {naam: 'bananenschil', de: 'Een bananenschil', bak: 'gft', w: 'Resten van planten en eten kunnen verteren.'}, krant: {naam: 'krant', de: 'Een krant', bak: 'papier', w: 'Droog en schoon papier wordt weer papier.'},
  jampot: {naam: 'jampot', de: 'Een lege jampot', bak: 'glas', w: 'Glas kun je steeds opnieuw smelten.'}, melkpak: {naam: 'melkpak', de: 'Een leeg melkpak', bak: 'pmd', w: 'Pmd is plastic verpakkingen, metaal en drankkartons.'},
  shampoo: {naam: 'shampoofles', de: 'Een lege shampoofles', bak: 'pmd', w: 'Een plastic verpakking hoort bij het pmd.'}, batterij: {naam: 'batterij', de: 'Een lege batterij', bak: 'kca', w: 'In een batterij zitten metalen en stoffen die slecht zijn voor het milieu.'},
  kopje: {naam: 'gebroken kopje', de: 'Een gebroken kopje', bak: 'rest', w: 'Aardewerk smelt niet in een glasoven. Het mag niet bij het glas.'}, luier: {naam: 'luier', de: 'Een vieze luier', bak: 'rest', w: 'In een luier zit ook plastic. Hij mag dus niet bij het gft.'},
  pizza: {naam: 'vette pizzadoos', de: 'Een vette pizzadoos', bak: 'rest', w: 'Papier met vet eraan is niet te gebruiken voor nieuw papier.'}, shirt: {naam: 'oud T-shirt', de: 'Een oud T-shirt', bak: 'textiel', w: 'Schone kleren gaan in de textielbak, ook als ze stuk zijn.'},
  telefoon: {naam: 'kapotte telefoon', de: 'Een kapotte telefoon', bak: 'elek', w: 'In een telefoon zitten zeldzame metalen.'}
};
export const WEG = {
  composteren: {naam: 'composteren', erin: ['gft', 'zuurstof'], doet: 'schimmels en bacteriën', eruit: ['compost', 'CO₂', 'warmte'], tekst: 'Schimmels en bacteriën breken plantenresten af. Ze hebben daar zuurstof voor nodig.', plus: 'Compost maakt de grond vruchtbaar.', min: 'De energie gaat verloren als warmte.'},
  vergisten: {naam: 'vergisten', erin: ['gft', 'geen zuurstof'], doet: 'bacteriën', eruit: ['biogas', 'rest voor compost'], tekst: 'In een dichte tank zonder zuurstof maken bacteriën biogas. Daar zit vooral methaan in.', plus: 'Biogas is brandstof. Van de rest maak je compost.', min: 'Er is een dichte, warme tank voor nodig.'},
  verbranden: {naam: 'verbranden', erin: ['restafval', 'zuurstof'], doet: 'vuur', eruit: ['stroom en warmte', 'rookgas met CO₂', 'as en metaal'], tekst: 'Een afvalenergiecentrale verbrandt restafval. Van de warmte maakt hij stoom en stroom.', plus: 'Het levert energie. Metaal haal je uit de as.', min: 'Er ontstaat CO₂ en de grondstoffen zijn weg.'},
  storten: {naam: 'storten', erin: ['afval'], doet: 'bacteriën in de berg', eruit: ['methaan', 'vies water'], tekst: 'Op een stortplaats ligt afval onder een laag grond. In Nederland gebeurt dat bijna niet meer.', plus: 'Het kan met afval dat niet brandt.', min: 'Er komt methaan vrij, een sterk broeikasgas. Het kost veel ruimte.'},
  recyclen: {naam: 'recyclen', erin: ['glas, papier, metaal'], doet: 'sorteren en smelten', eruit: ['nieuwe grondstof'], tekst: 'Je maakt van oud materiaal weer nieuw materiaal. Het afval moet dan goed gescheiden zijn.', plus: 'Je hebt minder nieuwe grondstoffen nodig.', min: 'Vies of gemengd afval is lastig te recyclen.'}
};
/** Voorraad voor 100 jaar bij het gebruik van nu. Deel r wordt gerecycled; de rest komt nieuw uit de grond. */
export const jaren = r => 100 / (1 - r);

/* ---------- leerpad ---------- */
/* Tussenstappen die bij Zelfstandig vervallen; zie gedeeld/oefensteun.js. */
export const TUSSEN = [/\|Hoeveel kg is gescheiden/, /\|Hoeveel ton moet er/];
export const LEVELS = [
  {id: 'etiket', titel: 'Een etiket lezen', ex: 'wat staat vooraan?', desc: 'Volgorde, stoffen en allergenen.'},
  {id: 'enummer', titel: 'E-nummers', ex: 'E200 tot E299', desc: 'Welke groep hoort bij het nummer?'},
  {id: 'haar', titel: 'Haar verven en permanenten', ex: 'een reactie in je haar', desc: 'Wat gebeurt er bij elke stap?'},
  {id: 'cement', titel: 'Cement wordt hard', ex: 'drogen of reageren?', desc: 'Waarom heeft cement water nodig?'},
  {id: 'carbid', titel: 'Carbid en water', ex: 'CaC₂ + 2 H₂O → …', desc: 'Welk gas ontstaat er en hoeveel?'},
  {id: 'scheiden', titel: 'Afval scheiden', ex: 'gft, pmd of rest?', desc: 'Kies de goede bak en reken met procenten.'},
  {id: 'verwerken', titel: 'Wat gebeurt er met afval?', ex: 'composteren, verbranden, storten', desc: 'Vergelijk de manieren.'},
  {id: 'voorraad', titel: 'Grondstoffen raken op', ex: 'hoeveel jaar nog?', desc: 'Reken uit wat recyclen oplevert.'}
];
export const levelsVoor = () => LEVELS;
const andere = (lijst, goed, n, r) => hussel(lijst.filter(q => q !== goed), r).slice(0, n);
const MAKERS = {
  etiket(nv, r) {
    const p = kies(Object.keys(PROD), r), P = PROD[p], n = P.ing.map(ingNaam), soort = kies(['meest', 'minst', 'volgorde', ...(p === 'pudding' ? ['allergeen', 'allergeen'] : [])], r), beeld = {scene: 'etiket', p}, tag = P.naam;
    if (soort === 'allergeen') return {tag, prompt: 'Iemand is allergisch voor melk. Hoe zie je op dit etiket snel dat er melk in zit?', beeld, samen: 'Allergenen vallen op, bijvoorbeeld door hoofdletters of vette letters.', stappen: [keuze('Wat valt er op?', 'Melk staat in hoofdletters.', ['Melk heeft een E-nummer.', 'Melk staat achteraan.'], r, {hint: 'Kijk hoe de woorden zijn geschreven.', toon: {mark: 0}})]};
    if (soort === 'volgorde') { const i = Math.floor(r() * 2), j = i + 1 + Math.floor(r() * (n.length - i - 1)); return {tag, prompt: `Waarvan zit er het meest in deze ${P.naam}: ${n[i]} of ${n[j]}?`, beeld, samen: 'Op een etiket staat het ingrediënt waarvan het meest in het product zit vooraan.', stappen: [keuze('Wat staat er het eerst op de lijst?', n[i], [n[j]], r, {hint: 'Lees de lijst van boven naar beneden.', toon: {mark: i}}), keuze('Waarvan zit er dus het meest in?', n[i], [n[j], 'dat kun je niet weten'], r, {hint: 'De volgorde op het etiket is niet toevallig.'})]}; }
    const goed = soort === 'meest' ? n[0] : n.at(-1);
    return {tag, prompt: `Lees het etiket van de ${P.naam}. Van welk ingrediënt zit er het ${soort} in?`, beeld, samen: 'De lijst loopt van veel naar weinig.', stappen: [keuze(`Waarvan zit er het ${soort} in?`, goed, andere(n, goed, 3, r), r, {hint: 'De lijst begint met wat er het meest in zit.', toon: {mark: n.indexOf(goed)}})]};
  },
  enummer(nv, r) {
    const p = kies(Object.keys(PROD), r), q = kies(enummers(p), r), g = groep(q[0]), beeld = {scene: 'etiket', p, e: q[0], geheim: true}, namen = GROEP.map(x => x[2]);
    if (r() < .25) return {tag: 'veilig?', prompt: 'Iemand zegt: “Er zit een E-nummer in, dus het is ongezond.” Klopt dat?', beeld, samen: 'Een E-nummer betekent juist dat de stof in Europa is onderzocht en toegelaten.', stappen: [keuze('Wat betekent een E-nummer?', 'De stof is onderzocht en toegelaten.', ['De stof is altijd gemaakt in een fabriek.', 'De stof is giftig.'], r, {hint: 'De E komt van Europa. Vitamine C heeft ook een E-nummer: E300.'})]};
    return {tag: q[0], prompt: `Op het etiket staat ${q[0]}. Wat voor stof is dat?`, beeld, samen: `${q[0]} is ${q[2]}. Het hoort bij E${g[0]} tot E${g[1]}: ${g[2]}.`, stappen: [
      keuze('Bij welke groep hoort dit nummer?', g[2], andere(namen, g[2], 3, r), r, {hint: 'E100: kleur. E200: houdbaar. E300: tegen zuurstof of zuur. E400: dik. E950: zoet.', toon: {geheim: false}}),
      keuze('Wat doet zo’n stof?', g[3], andere(GROEP.map(x => x[3]), g[3], 2, r), r, {hint: 'Denk aan de naam van de groep.'})]};
  },
  haar(nv, r) {
    const V = [
      ['verf', 1, 'Je verft je haar. Waarom kunnen de stoffen uit de verf het haar in?', 'Het zijn kleine deeltjes.', ['Het zijn grote deeltjes.', 'Het haar smelt.'], 'Kijk naar de grootte van de deeltjes.'],
      ['verf', 2, 'Hoe ontstaat de kleur bij haar verven?', 'Kleine stoffen reageren tot grote deeltjes met kleur.', ['De kleur verdampt in het haar.', 'De kleur plakt alleen aan de buitenkant.'], 'Kijk wat er met de kleine deeltjes gebeurt.'],
      ['verf', 3, 'Waarom spoelt de kleur er niet uit?', 'De deeltjes met kleur zijn te groot om naar buiten te gaan.', ['Water kan niet bij het haar komen.', 'De kleurstof is weer verdwenen.'], 'Vergelijk de deeltjes voor en na de reactie.'],
      ['perm', 2, 'Wat doet de eerste vloeistof bij een permanent?', 'Hij verbreekt de bruggen tussen de ketens.', ['Hij maakt nieuwe bruggen.', 'Hij kleurt het haar.'], 'Kijk naar de streepjes tussen de ketens.'],
      ['perm', 3, 'Wat doet de tweede vloeistof bij een permanent?', 'Hij maakt nieuwe bruggen.', ['Hij verbreekt de bruggen.', 'Hij spoelt de ketens weg.'], 'De krul moet blijven zitten.'],
      ['perm', 1, 'Je draait steil haar op een roller, zonder vloeistof. Waarom gaat de krul er snel weer uit?', 'De oude bruggen trekken het haar terug.', ['Er zijn nieuwe bruggen gemaakt.', 'Het haar heeft geen ketens meer.'], 'Zijn de bruggen veranderd?']
    ], [soort, s, vraag, goed, fout, hint] = kies(V, r), chem = r() < .5;
    return {tag: soort === 'verf' ? 'haar verven' : 'permanenten', prompt: vraag, beeld: {scene: 'haar', soort, s}, samen: HAARTEKST[soort][s], stappen: [keuze('Kies de beste uitleg.', goed, fout, r, {hint}), ...(chem ? [keuze(`Is ${soort === 'verf' ? 'haar verven met blijvende verf' : 'permanenten'} een chemische reactie?`, 'ja, er ontstaan andere stoffen', ['nee, het is alleen mengen', 'nee, het is alleen drogen'], r, {hint: 'Een chemische reactie herken je aan nieuwe stoffen.'})] : [])]};
  },
  cement(nv, r) {
    const V = [
      ['Een brugpijler wordt onder water gestort. Wordt het beton daar hard?', 'ja, cement reageert met water', ['nee, het kan daar niet drogen', 'nee, water lost beton op'], {d: 7, droog: false}, 'Is hard worden hetzelfde als drogen?', 'Cement wordt hard door een reactie met water. Dat lukt dus ook onder water.'],
      ['Een metselaar houdt nieuw beton op een warme dag nat. Waarom?', 'Zonder water stopt de reactie.', ['Anders wordt het beton te snel te hard.', 'Water maakt het beton lichter.'], {d: 7, droog: true}, 'Wat is er nodig voor de reactie?', 'Als het water verdampt, stopt de reactie. Het beton blijft dan zwakker.'],
      ['Vers beton wordt vanzelf warm. Wat betekent dat?', 'Bij de reactie komt warmte vrij.', ['Het beton neemt warmte op uit de grond.', 'Het water kookt.'], {d: 1, droog: false}, 'Er brandt geen vuur. Waar komt de warmte dan vandaan?', 'De reactie van cement met water is exotherm: er komt warmte vrij.'],
      ['Je laat een hard blok beton een nacht in water liggen. Wordt het weer zacht?', 'nee, er zijn nieuwe stoffen ontstaan', ['ja, het cement lost weer op', 'ja, net als klei'], {d: 28, droog: false}, 'Klei droogt alleen. Doet cement dat ook?', 'De nieuwe kristallen lossen niet op in water. Gedroogde klei wordt wel weer zacht.']
    ];
    if (r() < .35) { const d = kies([1, 3, 7, 14], r), p = Math.round(100 * gereageerd(d)); return {tag: `dag ${d}`, prompt: `Lees de grafiek af. Hoeveel procent van het cement heeft op dag ${d} gereageerd, vergeleken met dag 28?`, beeld: {scene: 'cement', d, droog: false, geheim: true}, samen: `Op dag ${d} is het ${p} %. In het begin gaat de reactie het snelst.`, stappen: [getal('Hoeveel procent is dat?', p, '%', 'Ga vanaf de stip recht naar links.', {geheim: false}, [], {tol: 4 / p})]}; }
    const [prompt, goed, fout, b, hint, samen] = kies(V, r); return {tag: 'cement', prompt, beeld: {scene: 'cement', ...b}, samen, stappen: [keuze('Wat klopt?', goed, fout, r, {hint})]};
  },
  carbid(nv, r) {
    const beeld = {scene: 'carbid', v: 6};
    if (r() < .5) { const n = 2 + Math.floor(r() * 7); return {tag: 'deeltjes tellen', prompt: `Er reageren ${n} deeltjes carbid (CaC₂) met water. Hoeveel deeltjes water zijn daarvoor nodig? En hoeveel deeltjes ethyn (C₂H₂) ontstaan er?`, groot: 'CaC₂ + 2 H₂O → C₂H₂ + Ca(OH)₂', beeld, samen: `Bij elk deeltje carbid horen 2 deeltjes water. Er ontstaat 1 deeltje ethyn per deeltje carbid.`, stappen: [
      getal('Hoeveel deeltjes water?', 2 * n, '', 'Kijk naar het getal voor H₂O.', null, [[n, 'Voor H₂O staat een 2. Je hebt er dus twee per deeltje carbid nodig.']], {tol: .001}), getal('Hoeveel deeltjes ethyn?', n, '', 'Voor C₂H₂ staat geen getal. Dat betekent 1.', null, [[2 * n, 'De 2 staat voor water en niet voor ethyn.']], {tol: .001})]}; }
    const [prompt, vraag, goed, fout, hint, samen] = kies([
      ['Je druppelt water op carbid. Het gaat bruisen. Welk gas ontstaat er?', 'Welk gas is dat?', 'ethyn (acetyleen)', ['zuurstof', 'koolstofdioxide'], 'Kijk naar de reactievergelijking: C₂H₂.', 'Er ontstaat ethyn, een zeer brandbaar gas.'],
      ['In een carbidlamp draai je de kraan met water verder open. Wat gebeurt er met de vlam?', 'Wat zie je?', 'De vlam wordt groter.', ['De vlam gaat uit door het water.', 'De vlam blijft gelijk.'], 'Meer water geeft meer gas.', 'Er vallen meer druppels op het carbid. Er ontstaat meer ethyn per minuut.'],
      ['Waarom moet je carbid droog bewaren?', 'Wat kan er gebeuren?', 'Met vocht ontstaat een brandbaar gas.', ['Carbid lost op en verdwijnt.', 'Carbid gaat schimmelen.'], 'Carbid reageert met water.', 'Ook vocht uit de lucht reageert met carbid. Het gas kan ontploffen als er een vonk is.'],
      ['Wat is de beginstof naast water in een carbidlamp?', 'Welke stof is dat?', 'calciumcarbide (CaC₂)', ['ethyn (C₂H₂)', 'calciumhydroxide (Ca(OH)₂)'], 'Beginstoffen staan links van de pijl.', 'Carbid is calciumcarbide. Ethyn en calciumhydroxide zijn de reactieproducten.']
    ], r);
    return {tag: 'carbid', prompt, groot: 'CaC₂ + 2 H₂O → C₂H₂ + Ca(OH)₂', beeld, samen, stappen: [keuze(vraag, goed, fout, r, {hint})]};
  },
  scheiden(nv, r) {
    if (r() < .25) { const m = kies([300, 400, 450, 500, 600], r), p = kies([40, 50, 60, 70, 80], r), a = m * p / 100; return {tag: 'rekenen', prompt: `Een gezin heeft ${m} kg afval in een jaar. Daarvan scheidt het gezin ${p} %. Hoeveel kg restafval blijft er over?`, beeld: {scene: 'afval', id: 'krant'}, samen: `Gescheiden is ${p} % van ${m} kg = ${a} kg. Over blijft ${m} − ${a} = ${m - a} kg.`, stappen: [
      getal('Hoeveel kg is gescheiden?', a, 'kg', `Deel ${m} door 100 en doe het keer ${p}.`, null), getal('Hoeveel kg restafval blijft er over?', m - a, 'kg', 'Trek het gescheiden afval van het totaal af.', null, [[a, 'Dit is het deel dat wel gescheiden is.']])]}; }
    const id = kies(Object.keys(ITEM), r), I = ITEM[id], naam = b => BAK[b].naam, val = {kopje: ['glas'], luier: ['gft', 'pmd'], pizza: ['papier'], batterij: ['rest'], telefoon: ['rest'], jampot: ['pmd']}[id] || [];
    return {tag: I.naam, prompt: `${I.de}: in welke bak hoort dit?`, beeld: {scene: 'afval', id, geheim: true}, samen: `${I.w} Bak: ${naam(I.bak)}.`, stappen: [keuze('Kies de bak.', naam(I.bak), [...new Set([...val, ...andere(Object.keys(BAK), I.bak, 6, r)])].slice(0, 3).map(naam), r, {hint: 'Van welke stof is het gemaakt? En is het schoon genoeg om opnieuw te gebruiken?', toon: {geheim: false}})]};
  },
  verwerken(nv, r) {
    const V = [
      ['composteren', 'Waarom moet je een composthoop af en toe omscheppen?', 'Schimmels en bacteriën hebben zuurstof nodig.', ['Anders bevriest de hoop.', 'Anders ontstaat er geen as.'], 'Wat zit er in lucht?'],
      ['vergisten', 'Wat is het verschil tussen vergisten en composteren?', 'Vergisten gaat zonder zuurstof en geeft biogas.', ['Vergisten gaat met vuur en geeft as.', 'Vergisten gaat met veel zuurstof en geeft glas.'], 'Kijk wat er de tank in gaat en wat eruit komt.'],
      ['verbranden', 'Wat levert een afvalenergiecentrale op?', 'stroom en warmte', ['compost en biogas', 'nieuw plastic'], 'Het afval verbrandt.'],
      ['verbranden', 'Wat is een nadeel van afval verbranden?', 'Er ontstaat CO₂ en de grondstoffen zijn weg.', ['Er is geen zuurstof voor nodig.', 'Het afval wordt zwaarder dan eerst.'], 'Kun je van as weer een krant maken?'],
      ['storten', 'Waarom is afval storten slecht voor het klimaat?', 'Er komt methaan vrij, een sterk broeikasgas.', ['Er komt zuurstof vrij.', 'De berg koelt de aarde af.'], 'In de berg is bijna geen zuurstof. Welk gas maken bacteriën dan?'],
      ['recyclen', 'Waarom moet je glas, papier en metaal apart inzamelen?', 'Gemengd of vies afval is lastig te recyclen.', ['Dan weegt het afval minder.', 'Dan ontstaat er meer methaan.'], 'Denk aan een krant met jam eraan.']
    ];
    if (r() < .3) { const id = kies(Object.keys(WEG).filter(q => q !== 'recyclen'), r), W = WEG[id]; return {tag: 'welke manier?', prompt: `Afval verwerken. Dit komt eruit: ${W.eruit.join(', ')}. Welke manier is dit?`, beeld: {scene: 'weg', id, geheim: true}, samen: W.tekst, stappen: [keuze('Welke manier is dit?', W.naam, andere(Object.keys(WEG), id, 3, r), r, {hint: `Dit gaat erin: ${W.erin.join(' en ')}.`, toon: {geheim: false}})]}; }
    const [id, prompt, goed, fout, hint] = kies(V, r); return {tag: WEG[id].naam, prompt, beeld: {scene: 'weg', id}, samen: goed.replace(/^./, q => q.toUpperCase()).replace(/\.?$/, '.'), stappen: [keuze('Kies het beste antwoord.', goed, fout, r, {hint})]};
  },
  voorraad(nv, r) {
    const g = kies([100, 200, 400, 500], r), p = kies([20, 50, 60, 75, 80], r), n = g * (1 - p / 100), j = kies([40, 50, 100, 120], r), M = Math.round(n * j), stof = kies(['koper', 'tin', 'zink'], r);
    return {tag: stof, prompt: `In de grond zit nog ${M.toLocaleString('nl-NL').replace('.', ' ')} ton ${stof}. Er is ${g} ton per jaar nodig. Daarvan komt ${p} % uit recycling. Hoeveel jaar is er nog?`, beeld: {scene: 'voorraad', r: p / 100, geheim: true}, samen: `Nieuw uit de grond: ${k(n)} ton per jaar. ${M} : ${k(n)} = ${j} jaar. Zonder recycling was het ${k(M / g)} jaar.`, stappen: [
      getal('Hoeveel ton moet er elk jaar nieuw uit de grond komen?', n, 'ton', `Uit de grond komt ${100 - p} % van ${g} ton.`, null, [[g * p / 100, 'Dit is het deel uit recycling. Je zoekt de rest.']]),
      getal('Hoeveel jaar is er dan nog?', j, 'jaar', 'Deel de voorraad door wat er elk jaar uit de grond komt.', {geheim: false}, [[M / g, 'Je deelde door het hele gebruik. Een deel komt uit recycling.']])]};
  }
};
export const maakVraag = (level, nv = 'vmbo', r = Math.random) => ({level, ...MAKERS[level](nv, r)});
