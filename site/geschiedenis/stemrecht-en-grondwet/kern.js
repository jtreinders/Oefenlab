/* Stemrecht en grondwet – regels, gegevens en vragen. Geen DOM; getest in bronnen/tests/stemrecht-en-grondwet.test.mjs.
   Percentages en leeftijden: Parlement.com, Historische ontwikkeling kiesstelsels en kiesrecht (nagekeken 31-12-2026). */
import {leesGetal, getalGoed, puntAanwijzing} from '../../gedeeld/nakijken.js';
import {kies, hussel, keuze} from '../../gedeeld/vraagbouw.js';
export {leesGetal, puntAanwijzing};
export const NIVEAUS = [{id: 'basis', naam: 'basis'},
  {id: 'kader', naam: 'kader', extra: 'hoe de Eerste Kamer wordt gekozen, en districten vergelijken met evenredige vertegenwoordiging'},
  {id: 'gt', naam: 'gl/tl', extra: 'hoe de Eerste Kamer wordt gekozen, districten vergelijken met evenredige vertegenwoordiging, en de grondwet van 1887'}];
const volg = NIVEAUS.map(n => n.id);
export const vanaf = (nv, min) => volg.indexOf(nv) >= volg.indexOf(min);
export const komma = x => String(x).replace('.', ',');
export const kloptStap = (st, x) => getalGoed({antwoord: st.antwoord, tol: 0, streng: true}, x);

/* ---------- wie mocht stemmen? ---------- */
/** Verzonnen mensen. belasting = directe belasting per jaar in gulden; teken = kenmerk van welstand of geschiktheid (Kieswet 1896). */
export const STAND = [
  {id: 0, naam: 'dagloner', uit: 'geen vast werk en geen eigen woning', belasting: 0, teken: false},
  {id: 1, naam: 'arbeider met vast werk', uit: 'huurt een huis, betaalt 5 gulden belasting', belasting: 5, teken: true},
  {id: 2, naam: 'winkelier', uit: 'betaalt 40 gulden belasting', belasting: 40, teken: true},
  {id: 3, naam: 'rijke koopman', uit: 'betaalt 250 gulden belasting', belasting: 250, teken: true}
];
/** Voor een vrouw heet het anders; de regels zijn gelijk. */
export const BEROEP = {m: STAND.map(s => s.naam), v: ['dagloonster', 'arbeidster met vast werk', 'winkelierster', 'rijke koopvrouw']};
/** De grens verschilde per gemeente, van 20 tot 160 gulden. Dit zijn twee voorbeelden. */
export const PLAATS = {dorp: {naam: 'dorp', census: 20}, stad: {naam: 'grote stad', census: 100}};
export const JAREN = [
  {jaar: 1850, leeftijd: 23, vrouw: false, geld: 'census', kiesbaar: 30, vrouwKiesbaar: false, regel: 'Je bent man, 23 jaar of ouder en betaalt genoeg belasting.'},
  {jaar: 1900, leeftijd: 25, vrouw: false, geld: 'teken', kiesbaar: 30, vrouwKiesbaar: false, regel: 'Je bent man, 25 jaar of ouder en hebt bijvoorbeeld vast loon, een huurhuis of een diploma.'},
  {jaar: 1918, leeftijd: 25, vrouw: false, geld: null, kiesbaar: 30, vrouwKiesbaar: true, regel: 'Je bent man en 25 jaar of ouder.'},
  {jaar: 1922, leeftijd: 25, vrouw: true, geld: null, kiesbaar: 30, vrouwKiesbaar: true, regel: 'Je bent 25 jaar of ouder.'},
  {jaar: 1946, leeftijd: 23, vrouw: true, geld: null, kiesbaar: 30, vrouwKiesbaar: true, regel: 'Je bent 23 jaar of ouder.'},
  {jaar: 1967, leeftijd: 21, vrouw: true, geld: null, kiesbaar: 25, vrouwKiesbaar: true, regel: 'Je bent 21 jaar of ouder.'},
  {jaar: 'nu', leeftijd: 18, vrouw: true, geld: null, kiesbaar: 18, vrouwKiesbaar: true, regel: 'Je bent 18 jaar of ouder.'}
];
export const regelVan = jaar => JAREN.find(j => j.jaar === jaar);
/** p: {sexe: 'm'|'v', leeftijd, stand, plaats}. Geeft per eis of de persoon eraan voldoet. */
export function mag(p, jaar) {
  const r = regelVan(jaar), s = STAND[p.stand], grens = PLAATS[p.plaats || 'dorp'].census, eisen = [];
  if (!r.vrouw) eisen.push({id: 'man', t: 'man', ok: p.sexe === 'm'});
  eisen.push({id: 'leeftijd', t: `${r.leeftijd} jaar of ouder`, ok: p.leeftijd >= r.leeftijd});
  if (r.geld === 'census') eisen.push({id: 'geld', t: `${grens} gulden belasting`, ok: s.belasting >= grens});
  if (r.geld === 'teken') eisen.push({id: 'geld', t: 'vast loon, huurhuis of diploma', ok: s.teken});
  return {eisen, stem: eisen.every(e => e.ok), kiesbaar: p.leeftijd >= r.kiesbaar && (p.sexe === 'm' || r.vrouwKiesbaar)};
}

/** Vrij proberen, 'Jij zit bij de stembus': zes verzonnen mensen uit een dorp. */
export const RIJ = [['koopman', 'm', 45, 3], ['winkelier', 'm', 30, 2], ['arbeider', 'm', 30, 1], ['dagloner', 'm', 28, 0], ['koopvrouw', 'v', 40, 3], ['arbeidster', 'v', 20, 1]].map(([naam, sexe, leeftijd, stand]) => ({naam, sexe, leeftijd, stand, plaats: 'dorp'}));
/** Wat telt in dat jaar: belasting (1850) of een kenmerk (1900), in twee korte regels. */
export const kenmerk = (p, jaar) => jaar === 1850 ? [String(STAND[p.stand].belasting), 'gulden'] : jaar === 1900 ? [['geen vast', 'loon'], ['heeft', 'vast loon'], ['huurt', 'een huis'], ['heeft', 'diploma']][p.stand] : [];
export const RIJJAREN = [1850, 1900, 1918, 1922, 'nu'];
export const waaromNiet = (p, jaar) => ({man: 'vrouwen mochten toen niet stemmen', leeftijd: `te jong, de grens was ${regelVan(jaar).leeftijd} jaar`, geld: jaar === 1850 ? 'betaalt te weinig belasting' : 'geen vast loon, huurhuis of diploma'})[mag(p, jaar).eisen.find(e => !e.ok)?.id] || '';

/** Kiezers per 50 volwassen mannen en 50 volwassen vrouwen. pct = percentage van de volwassen mannen met stemrecht. */
export const TELLING = [
  {jaar: 1850, pct: 10.8, v: 0, t: 'Alleen mannen die genoeg belasting betalen.'},
  {jaar: 1870, pct: 11.1, v: 0, t: 'In twintig jaar verandert er bijna niets.'},
  {jaar: 1890, pct: 14, v: 0, t: 'Na de grondwet van 1887 komen er een paar kiezers bij.'},
  {jaar: 1900, pct: 49, v: 0, t: 'Door de Kieswet van 1896 mogen veel meer mannen stemmen.'},
  {jaar: 1913, pct: 65, v: 0, t: 'Steeds meer arbeiders verdienen genoeg om te mogen stemmen.'},
  {jaar: 1918, pct: 100, v: 0, t: 'Algemeen kiesrecht voor mannen. Vrouwen mogen wel gekozen worden.'},
  {jaar: 1922, pct: 100, v: 50, t: 'Voor het eerst stemmen ook vrouwen voor de Tweede Kamer.'}
];
export const kiezers = T => ({m: Math.round(T.pct / 2), v: T.v});

/* ---------- districten of evenredig? ---------- */
/** Tien districten van vijf kiezers. n stemmen voor partij A; verdeeld: 'gelijk' of 'bijelkaar'. */
export function zetels(n, verdeeld) {
  const d = Array(10).fill(0);
  if (verdeeld === 'bijelkaar') { let r = n; for (let i = 0; i < 10; i++) { d[i] = Math.min(5, r); r -= d[i]; } }
  else for (let i = 0; i < n; i++) d[i % 10]++;
  return {d, district: d.filter(x => x > 2).length, evenredig: Math.round(n / 5)};
}

/* ---------- grondrechten ---------- */
export const RECHTEN = [
  {id: 'godsdienst', naam: 'vrijheid van godsdienst', soort: 'klassiek', kaart: 'geloof', art: 6, vb: 'Een familie viert het Suikerfeest in de moskee.', uitleg: 'Je kiest zelf of en wat je gelooft. De overheid bemoeit zich daar niet mee.'},
  {id: 'mening', naam: 'vrijheid van meningsuiting', soort: 'klassiek', kaart: 'mening', art: 7, vb: 'Een leerling schrijft online dat het plan van de minister slecht is.', uitleg: 'Je mag zeggen en schrijven wat je vindt. Je blijft wel verantwoordelijk voor de wet: bedreigen of aanzetten tot haat mag niet.'},
  {id: 'drukpers', naam: 'vrijheid van drukpers', soort: 'klassiek', kaart: 'krant', art: 7, vb: 'Een krant drukt een kritisch verhaal zonder dat iemand het eerst goedkeurt.', uitleg: 'De overheid mag een krant niet vooraf keuren. Dat keuren heet censuur.'},
  {id: 'vereniging', naam: 'vrijheid van vereniging', soort: 'klassiek', kaart: 'club', art: 8, sinds: 1848, vb: 'Arbeiders richten samen een vakbond op.', uitleg: 'Je mag een club, vakbond of partij oprichten.'},
  {id: 'vergadering', naam: 'vrijheid van vergadering en betoging', soort: 'klassiek', kaart: 'betoging', art: 9, sinds: 1848, vb: 'Boeren demonstreren op het Malieveld in Den Haag.', uitleg: 'Je mag bij elkaar komen en demonstreren. Vergadering staat er sinds 1848 in, betoging apart sinds 1983.'},
  {id: 'eigenschool', naam: 'vrijheid van onderwijs', soort: 'klassiek', kaart: 'eigen school', art: 23, sinds: 1848, vb: 'Ouders stichten een eigen school op basis van hun geloof.', uitleg: 'Je mag zelf een school stichten. Sinds 1917 betaalt de overheid openbare en bijzondere scholen gelijk.'},
  {id: 'werk', naam: 'recht op werk', soort: 'sociaal', kaart: 'werk', art: 19, vb: 'De regering maakt plannen om meer mensen aan een baan te helpen.', uitleg: 'De overheid moet zorgen voor genoeg werk. Je kunt niet bij de rechter een baan eisen.'},
  {id: 'bestaan', naam: 'recht op bestaanszekerheid', soort: 'sociaal', kaart: 'uitkering', art: 20, vb: 'Iemand zonder werk en spaargeld krijgt een bijstandsuitkering.', uitleg: 'Wie niet voor zichzelf kan zorgen, krijgt hulp van de overheid.'},
  {id: 'land', naam: 'recht op bewoonbaarheid van het land', soort: 'sociaal', kaart: 'dijk', art: 21, min: 'gt', vb: 'De overheid maakt de dijken langs de Waal hoger.', uitleg: 'De overheid zorgt dat je veilig en gezond kunt wonen, ook door het milieu te beschermen.'},
  {id: 'zorg', naam: 'recht op gezondheidszorg', soort: 'sociaal', kaart: 'ziekenhuis', art: 22, vb: 'De overheid regelt dat iedereen een basisverzekering kan krijgen.', uitleg: 'De overheid moet de volksgezondheid bevorderen.'},
  {id: 'wonen', naam: 'recht op woongelegenheid', soort: 'sociaal', kaart: 'huis', art: 22, vb: 'De overheid geeft geld om sociale huurwoningen te laten bouwen.', uitleg: 'De overheid moet zorgen voor genoeg woningen. Je kunt niet bij de rechter een huis eisen.'},
  {id: 'school', naam: 'recht op onderwijs', soort: 'sociaal', kaart: 'school', art: 23, vb: 'De overheid zorgt dat er voor elk kind een plek op school is.', uitleg: 'De overheid zorgt dat er genoeg goede scholen zijn.'},
  {id: 'bijstand', naam: 'recht op rechtsbijstand', soort: 'sociaal', kaart: 'advocaat', art: 18, vb: 'Iemand met weinig geld krijgt een advocaat die de overheid grotendeels betaalt.', uitleg: 'Ook met weinig geld kun je hulp krijgen bij een rechtszaak.'}
];
export const rechtenVoor = nv => RECHTEN.filter(r => !r.min || vanaf(nv, r.min));
export const BOTSING = [
  {id: 'grap', a: 'vrijheid van meningsuiting', b: 'verbod op discriminatie', vb: 'Een komiek maakt een harde grap over mensen met een bepaalde afkomst.', na: 'De een mag veel zeggen. De ander mag niet gediscrimineerd worden.'},
  {id: 'school', a: 'vrijheid van onderwijs', b: 'verbod op discriminatie', vb: 'Een school op basis van een geloof wil een leraar niet aannemen omdat hij met een man getrouwd is.', na: 'Een school mag een eigen richting kiezen. Maar een leraar mag niet om zijn seksuele gerichtheid geweigerd worden.'},
  {id: 'betoging', a: 'vrijheid van betoging', b: 'vrijheid van godsdienst', vb: 'Een groep demonstreert met luidsprekers voor de deur van een kerk, precies tijdens de dienst.', na: 'De groep mag demonstreren. De kerkgangers mogen hun dienst houden.'},
  {id: 'krant', a: 'vrijheid van drukpers', b: 'recht op privacy', vb: 'Een krant wil foto’s plaatsen van een bekende Nederlander in het ziekenhuis.', na: 'De krant mag nieuws brengen. Maar ook bekende mensen hebben een privéleven.'}
];

/** Argumenten om zelf op de weegschaal te leggen: drie voor recht a en drie voor recht b. */
export const ARGUMENT = {
  grap: {a: ['Een komiek moet grenzen kunnen opzoeken.', 'Wie het niet leuk vindt, hoeft niet te kijken.', 'In een vrij land mag je grappen maken over alles.'], b: ['De grap raakt mensen om hun afkomst.', 'Iedereen heeft recht op gelijke behandeling.', 'Zo’n grap kan anderen aanzetten tot haat.']},
  school: {a: ['Ouders mogen een school kiezen die past bij hun geloof.', 'De school legde haar regels vooraf uit.', 'De overheid mag niet bepalen wat een school gelooft.'], b: ['De leraar kan net zo goed lesgeven als anderen.', 'Met wie je trouwt, is privé.', 'De wet verbiedt om iemand hierom te weigeren.']},
  betoging: {a: ['Demonstreren heeft alleen zin als mensen je horen.', 'De groep gebruikt geen geweld.', 'Ook een mening die anderen vervelend vinden, mag.'], b: ['De dienst is door het lawaai niet te volgen.', 'De groep kan ook een straat verder staan.', 'Mensen moeten zonder angst naar hun kerk kunnen.']},
  krant: {a: ['Een krant moet vrij kunnen schrijven.', 'De bekende persoon zoekt zelf vaak de media op.', 'Veel lezers willen dit weten.'], b: ['Ziek zijn is privé.', 'Voor het nieuws is een foto niet nodig.', 'Ook de familie heeft er last van.']}
};

/* ---------- drie machten ---------- */
export const MACHT = {wet: ['wetgevende macht', 'maakt de wetten', 'regering, Tweede Kamer en Eerste Kamer'], doe: ['uitvoerende macht', 'voert de wetten uit', 'regering, met ambtenaren en politie'], recht: ['rechterlijke macht', 'oordeelt of iemand de wet overtreedt', 'onafhankelijke rechters']};
export const ZAKEN = [
  {id: 'vuurwerk', n: 'Verboden vuurwerk', st: ['De Kamers en de regering maken een wet: dit vuurwerk is verboden.', 'De politie vindt verboden vuurwerk bij een man en schrijft een verslag.', 'De rechter luistert naar beide kanten en geeft een straf.'],
    een: ['Eén leider bedenkt zelf de regel.', 'Zijn eigen politie pakt mensen op.', 'Dezelfde leider beslist over de straf. Niemand controleert hem.']},
  {id: 'krant', n: 'Een kritische krant', st: ['In de grondwet staat: kranten hebben geen toestemming vooraf nodig.', 'Een minister wil een kritisch artikel tegenhouden.', 'De krant gaat naar de rechter. Die let alleen op de wet: het artikel mag verschijnen.'],
    een: ['De leider maakt een wet: kritiek is verboden.', 'Zijn politie sluit de krant.', 'De rechter moet doen wat de leider zegt. De krant blijft dicht.']},
  {id: 'uitkering', n: 'De overheid maakt een fout', st: ['In de wet staat wie recht heeft op een uitkering.', 'Een ambtenaar stopt de uitkering van een vrouw. Dat is niet terecht.', 'De vrouw gaat naar de rechter. De overheid verliest en moet betalen.'],
    een: ['De leider bepaalt wie geld krijgt.', 'Zijn ambtenaren stoppen de uitkering.', 'De vrouw kan alleen klagen bij de leider zelf. Zij krijgt niets.']}
];

/* ---------- prenten en foto's ---------- */
export const FOTO = {
  thorbecke: {src: 'thorbecke', b: 640, h: 515, alt: 'Geschilderd portret van Thorbecke: een man van middelbare leeftijd in een zwarte jas, zittend in een rode stoel.', van: 'Johan Heinrich Neuman, 1852, Rijksmuseum'},
  willem: {src: 'willem-ii', b: 640, h: 449, alt: 'Geschilderd portret van koning Willem II in een donker uniform met gouden schouderstukken, zijn armen over elkaar.', van: 'Jan Adam Kruseman, 1839, Rijksmuseum'},
  stembureau: {src: 'stembureau-1852', b: 816, h: 486, alt: 'Prent van een stembureau in 1852. Tientallen mannen met hoge hoeden staan rond een stembus. Er zijn alleen mannen in nette kleren.', van: 'Elias Spanier, 1852, Rijksmuseum'},
  werkman: {src: 'werkman-1894', b: 1000, h: 645, alt: 'Prent uit 1894. Naast een deur staat: stembureau voor censuskiezers. Politieagenten duwen arbeiders met petten weg bij de deur. Rechts staan twee mannen toe te kijken.', van: 'Johan Braakensiek, De stembus voor den werkman gesloten, 1894, Rijksmuseum'},
  optocht: {src: 'optocht-1910', b: 864, h: 578, alt: 'Foto uit 1910. Vrouwen in lange donkere jurken duwen karren met grote aanplakbiljetten door Amsterdam. Op de biljetten staat: openbare vergadering.', van: 'Foto De Veer, optocht van de Vereeniging voor Vrouwenkiesrecht, 1910, Rijksmuseum'},
  apen: {src: 'apen-1911', b: 1000, h: 584, alt: 'Prent uit 1911 met drie apen op een rij. De eerste houdt zijn oren dicht, de tweede zijn mond en de derde zijn ogen.', van: 'Johan Braakensiek, Regeering en volksbeweging voor algemeen kiesrecht, 1911, Rijksmuseum'},
  griet: {src: 'griet-en-jaap-1916', b: 760, h: 974, alt: 'Prent uit 1916. Een lachende vrouw met een witte kap, haar handen in haar zij, staat naast een man met klompen en een sigaar.', van: 'Willy Sluiter, Algemeen mannen-kiesrecht in aantocht, 1916, Rijksmuseum'}
};
/** Aan te klikken punten bij vier bronnen: [x, y, naam, tekst]; x en y zijn delen van het beeld. */
export const PUNT = {
  stembureau: {samen: 'De tekenaar laat zien wie er in 1852 mee mocht doen: alleen mannen met geld.', punten: [
    [.27, .46, 'Hoge hoeden', 'Een hoge hoed en een nette jas waren duur. Je ziet dus vooral rijke mannen.'],
    [.56, .72, 'De stembus', 'Hier gaan de stembriefjes in. In 1852 kozen de kiezers rechtstreeks de Tweede Kamer. Dat kon pas sinds 1848.'],
    [.56, .38, 'Het bestuur', 'Achter de tafel zitten mannen die opletten of alles eerlijk gaat.'],
    [.88, .45, 'Wie zie je niet?', 'Er zijn geen vrouwen en geen arbeiders in werkkleding. Zij mochten niet stemmen.']]},
  werkman: {samen: 'De tekenaar kiest partij voor de arbeiders. Een prent laat zien wat de maker vindt, niet precies wat er gebeurde.', punten: [
    [.21, .08, 'Het bord', 'Er staat: stembureau voor censuskiezers. Alleen wie genoeg belasting betaalt, mag naar binnen.'],
    [.42, .14, 'De agent', 'Hij houdt de arbeiders tegen. Volgens de tekenaar helpt de overheid de rijken.'],
    [.07, .23, 'Arbeiders met petten', 'Aan de pet en de kleren herken je de arbeider.'],
    [.87, .17, 'Twee mannen', 'Zij kijken toe vanaf de kant. Vergelijk hun hoeden en jassen met de kleren van de arbeider.']]},
  optocht: {samen: 'Deze vrouwen mochten niet stemmen. Ze gebruikten wel andere rechten: een vereniging oprichten, vergaderen en actievoeren.', punten: [
    [.46, .46, 'Het aanplakbiljet', 'Er staat: openbare vergadering. Iedereen mag komen luisteren.'],
    [.60, .78, 'Vrouwen in lange jurken', 'Zij horen bij de Vereeniging voor Vrouwenkiesrecht.'],
    [.42, .83, 'De kar', 'Met karren trekken ze door Amsterdam. Zo ziet de hele stad de boodschap. Radio en televisie waren er nog niet.'],
    [.82, .86, 'Een jongen loopt mee', 'Zo’n optocht trok veel bekijks op straat.']]},
  apen: {samen: 'In 1911 demonstreerden duizenden mensen voor algemeen kiesrecht. Volgens de tekenaar deed de regering alsof er niets aan de hand was.', punten: [
    [.17, .22, 'Oren dicht', 'De eerste aap hoort niets. De regering luistert niet naar het protest.'],
    [.48, .10, 'Mond dicht', 'De tweede aap zegt niets. De regering geeft geen antwoord.'],
    [.86, .18, 'Ogen dicht', 'De derde aap ziet niets. De regering kijkt niet naar de demonstraties op straat.']]}
};
/** Vragen bij een bron: [foto, bronzin, vraag, goed, fout, hint, waarom]. Per bron staan er twee vragen. */
export const BRONNEN = [
  ['stembureau', null, 'Welke mensen zie je op deze prent uit 1852 vooral?', 'rijke mannen in nette kleren', ['mannen en vrouwen door elkaar', 'arbeiders in werkkleding'], 'Kijk naar de hoeden en de jassen.', 'De mannen dragen hoge hoeden. Alleen mannen die genoeg belasting betaalden, mochten stemmen.'],
  ['stembureau', null, 'Bij welk soort kiesrecht past deze prent uit 1852?', 'censuskiesrecht', ['algemeen mannenkiesrecht', 'algemeen kiesrecht'], 'In 1852 moest je belasting betalen om te mogen stemmen.', 'Bij censuskiesrecht hangt je stemrecht af van de belasting die je betaalt.'],
  ['werkman', 'Agenten: „Gaat nu goedschiks heen, mannen, je kunt hier niet terecht.”', 'Waarom mogen de arbeiders op deze prent uit 1894 niet naar binnen?', 'zij betalen te weinig belasting om te mogen stemmen', ['zij zijn te laat gekomen', 'het stembureau is alleen voor vrouwen'], 'Lees het bord naast de deur: stembureau voor censuskiezers.', 'Er staat ‘censuskiezers’ op het bord. Arbeiders betaalden meestal te weinig belasting.'],
  ['werkman', 'Titel van de prent: „De stembus voor den werkman gesloten.”', 'Wat wil de tekenaar in 1894 laten zien?', 'arbeiders worden buitengesloten bij verkiezingen', ['arbeiders willen niet stemmen', 'de politie helpt arbeiders bij het stemmen'], 'Kijk wat de agenten doen. Lees ook de titel.', 'De agenten duwen de arbeiders weg. De stembus blijft voor hen gesloten.'],
  ['optocht', 'Op de karren staat: „Openbare vergadering.”', 'Waarvoor voeren deze vrouwen in 1910 actie?', 'voor stemrecht voor vrouwen', ['voor hogere lonen in de fabriek', 'tegen de Eerste Wereldoorlog'], 'De foto is van de Vereeniging voor Vrouwenkiesrecht.', 'De vrouwen maken reclame voor een vergadering over vrouwenkiesrecht.'],
  ['optocht', 'De vrouwen lopen door Amsterdam en nodigen mensen uit voor een vergadering.', 'Welke grondrechten uit 1848 gebruiken deze vrouwen?', 'vrijheid van vereniging en vergadering', ['recht op werk en recht op wonen', 'actief en passief kiesrecht'], 'Zij hebben samen een vereniging opgericht en houden een bijeenkomst.', 'Vrouwen mochten in 1910 niet stemmen. Zij mochten wel een vereniging oprichten en vergaderen.'],
  ['apen', 'Onderschrift: „Niet hooren, niet spreken, niet zien.”', 'Wie stellen de drie apen voor op deze prent uit 1911?', 'de regering', ['de arbeiders', 'de vrouwen'], 'De prent heet: Regeering en volksbeweging voor algemeen kiesrecht. Wie doet alsof er niets aan de hand is?', 'De tekenaar vindt dat de regering doet alsof zij de demonstraties voor kiesrecht niet hoort of ziet.'],
  ['apen', 'In september 1911 demonstreerden duizenden mensen in Den Haag voor algemeen kiesrecht.', 'Wat vindt de tekenaar van de regering?', 'de regering doet alsof zij het protest niet merkt', ['de regering luistert goed naar het volk', 'de regering heeft het kiesrecht al ingevoerd'], 'Kijk naar de handen van de apen.', 'Oren, mond en ogen zijn dicht. Dat is kritiek op de regering.'],
  ['griet', 'Griet: „Wat mot je dan kieze, Jaapie? Mansvolk?” Jaap: „Ja, Griet, dat denk ik, meid.” Griet: „Verrek, dat verstaan vrouwlui toch beter!”', 'Wat bedoelt Griet op deze prent uit 1916?', 'vrouwen hebben meer verstand van kiezen dan mannen', ['mannen mogen niet meer stemmen', 'vrouwen willen niets met politiek te maken hebben'], 'Mansvolk betekent mannen. Vrouwlui betekent vrouwen.', 'Griet maakt een grap: mannen mogen straks kiezen, maar vrouwen kunnen dat volgens haar beter.'],
  ['griet', 'Titel van de prent uit 1916: „Algemeen mannen-kiesrecht in aantocht.”', 'Welke verandering komt er kort na deze prent?', 'alle mannen vanaf 25 jaar mogen stemmen', ['alleen rijke mannen mogen stemmen', 'mannen en vrouwen mogen vanaf 18 jaar stemmen'], 'In aantocht betekent: het komt eraan. Denk aan 1917.', 'In 1917 kwam het algemeen mannenkiesrecht in de grondwet.'],
  ['thorbecke', null, 'Waarom is deze politicus belangrijk voor Nederland?', 'hij leidde de commissie voor de grondwet van 1848', ['hij was de eerste koning van Nederland', 'hij voerde in 1919 het vrouwenkiesrecht in'], 'Dit is Thorbecke, een liberaal.', 'Thorbecke was voorzitter van de commissie die de nieuwe grondwet voorbereidde.'],
  ['willem', null, 'Deze koning gaf in 1848 een deel van zijn macht weg. Waarom deed hij dat?', 'hij was bang voor een revolutie zoals in andere landen', ['hij had een oorlog verloren', 'hij wilde zelf in de Tweede Kamer zitten'], 'In 1848 kwamen mensen in Parijs en andere steden in opstand.', 'Willem II zag de opstanden in Europa. Hij koos liever zelf voor verandering dan dat hij werd gedwongen.']
];

/* ---------- 1848 ---------- */
const V48 = [ // [vraag, goed, fout, hint, waarom, kies (pijl in het beeld), min]
  ['Wie had er vóór 1848 de meeste macht in Nederland?', 'de koning', ['de Tweede Kamer', 'de kiezers'], 'Kijk wie er in de oude situatie benoemt.', 'De koning benoemde de ministers en de leden van de Eerste Kamer. De ministers luisterden naar hem.', 'voor'],
  ['Wie kiest vanaf 1848 de leden van de Tweede Kamer?', 'de kiezers, rechtstreeks', ['de koning', 'de ministers'], 'Rechtstreeks betekent: er zit niemand tussen.', 'De kiezers kiezen de Tweede Kamer rechtstreeks. In 1848 waren dat nog weinig mensen.', 'kiezersTK'],
  ['Wat betekent ministeriële verantwoordelijkheid?', 'ministers moeten aan het parlement uitleggen wat de regering doet', ['de koning moet aan de ministers uitleggen wat hij doet', 'ministers mogen doen wat zij willen'], 'Wie moet er antwoord geven als de Kamer vragen stelt?', 'De ministers leggen verantwoording af aan het parlement. Zij zijn verantwoordelijk, niet de koning.', 'verantwoording'],
  ['Wat is het recht van amendement?', 'de Tweede Kamer mag een wetsvoorstel veranderen', ['de Tweede Kamer mag een onderzoek doen', 'de koning mag de Kamer naar huis sturen'], 'Een amendement is een wijziging.', 'Met een amendement verandert de Tweede Kamer een wetsvoorstel. Dat mag sinds 1848.', 'TK'],
  ['Wat is het recht van enquête?', 'de Kamer mag zelf een onderzoek doen en getuigen verhoren', ['de Kamer mag een wetsvoorstel veranderen', 'de Kamer mag kiezers vragen wat zij vinden'], 'Dit recht gaat over uitzoeken wat er gebeurd is. Het is geen vragenlijst voor kiezers.', 'Bij een parlementaire enquête onderzoekt de Kamer wat er misging. In 1848 kreeg de Tweede Kamer dit recht.', 'TK'],
  ['Waarom stemde koning Willem II in 1848 in met een nieuwe grondwet?', 'hij was bang voor een revolutie zoals in andere landen', ['hij had een oorlog verloren van Duitsland', 'hij wilde alle mannen laten stemmen'], 'In Parijs en andere steden kwamen mensen in opstand.', 'Er waren opstanden in veel landen. Willem II koos liever voor een vreedzame verandering.', 'na'],
  ['Wat wilden de liberalen in 1848?', 'minder macht voor de koning en meer vrijheid voor burgers', ['meer macht voor de koning', 'een land zonder grondwet'], 'Liberaal komt van een woord voor vrij.', 'Liberalen zoals Thorbecke wilden vrijheid voor burgers en meer macht voor het parlement.', 'na'],
  ['Welk grondrecht kwam in 1848 in de grondwet?', 'vrijheid van vereniging en vergadering', ['recht op werk', 'stemrecht voor vrouwen'], 'De sociale grondrechten kwamen pas in 1983.', 'Sinds 1848 mag je een vereniging oprichten en vergaderen. Ook vrijheid van onderwijs kwam erin.', 'na'],
  ['Mocht na 1848 iedereen stemmen?', 'nee, alleen mannen die genoeg belasting betaalden', ['ja, alle volwassenen', 'ja, maar alleen alle mannen'], 'Denk aan het woord census.', 'Ongeveer 11 van de 100 volwassen mannen mochten stemmen. Dat heet censuskiesrecht.', 'kiezersTK'],
  ['Wat is een parlementaire democratie?', 'een land waar gekozen mensen in het parlement de regering controleren', ['een land waar de koning alleen beslist', 'een land zonder verkiezingen'], 'Het parlement is de Tweede en Eerste Kamer samen.', 'De kiezers kiezen het parlement. Het parlement controleert de regering en beslist mee over wetten.', 'na'],
  ['Wie kiezen vanaf 1848 de leden van de Eerste Kamer?', 'de Provinciale Staten', ['de koning', 'de kiezers, rechtstreeks'], 'Volg de pijl naar de Eerste Kamer.', 'De kiezers kiezen de Provinciale Staten. Die kiezen daarna de Eerste Kamer. Dat heet indirect of getrapt kiezen.', 'PSEK', 'kader'],
  ['Wat betekent: de koning is onschendbaar?', 'de ministers zijn verantwoordelijk voor wat de koning zegt en doet', ['de koning mag zelf wetten maken zonder de Kamer', 'niemand mag een tekening van de koning maken'], 'De Kamer roept niet de koning ter verantwoording, maar iemand anders.', 'De Kamer kan de koning niet wegsturen. Zij spreekt de minister aan.', 'verantwoording', 'gt']
];
const VRECHT = [ // welke macht?
  ['De Tweede Kamer stemt over een nieuwe wet.', 'wet'], ['Een agent geeft een boete aan een automobilist die te hard rijdt.', 'doe'], ['Een rechter geeft een inbreker een taakstraf.', 'recht'],
  ['De Belastingdienst int belasting volgens de wet.', 'doe'], ['De Eerste Kamer verwerpt een wetsvoorstel.', 'wet'], ['Een rechter beslist dat de gemeente een vergunning ten onrechte weigerde.', 'recht'],
  ['Een Kamerlid maakt een wetsvoorstel over schooltijden.', 'wet'], ['Ambtenaren van het ministerie voeren een nieuwe wet over schoolboeken in.', 'doe'], ['Een rechter spreekt een verdachte vrij omdat er te weinig bewijs is.', 'recht'],
  ['De inspectie controleert of een fabriek zich aan de wet houdt.', 'doe']
];
const VMACHT = [
  ['Waarom zijn de drie machten gescheiden?', 'zo krijgt niemand te veel macht', ['zo gaan wetten sneller', 'zo is de overheid goedkoper'], 'Wat kan er misgaan als één persoon alles beslist?', 'De machten controleren elkaar. Zo kan één persoon of groep niet alles bepalen.'],
  ['Een minister wil dat een rechter iemand zwaarder straft. Mag de minister dat opdragen?', 'nee, de rechter is onafhankelijk', ['ja, de minister is de baas van de rechter', 'ja, maar alleen bij zware misdrijven'], 'Onafhankelijk betekent: niemand zegt wat je moet beslissen.', 'De rechter let alleen op de wet. Geen minister mag zich met een uitspraak bemoeien.'],
  ['Wat is een rechtsstaat?', 'een land waar ook de overheid zich aan de wet moet houden', ['een land waar de rechters de wetten maken', 'een land waar de politie altijd gelijk heeft'], 'Voor wie gelden de wetten?', 'In een rechtsstaat geldt de wet voor iedereen, ook voor de regering en de politie.'],
  ['In een land maakt de leider alle wetten en benoemt hij rechters die naar hem luisteren. Hoe heet zo’n land?', 'een dictatuur', ['een democratie', 'een rechtsstaat'], 'Alle macht ligt bij één persoon.', 'In een dictatuur ligt de macht bij één persoon of groep. Er is geen onafhankelijke rechter.']
];

/* ---------- volgorde ---------- */
export const LIJN = [
  {jaar: 1848, kort: 'nieuwe grondwet', t: 'De grondwet van Thorbecke geeft het parlement meer macht'},
  {jaar: 1874, kort: 'Kinderwetje', t: 'Het Kinderwetje van Van Houten verbiedt fabriekswerk voor kinderen onder 12'},
  {jaar: 1883, kort: 'Aletta Jacobs', t: 'Aletta Jacobs vraagt of zij mag stemmen en krijgt nee'},
  {jaar: 1896, kort: 'Kieswet', t: 'Door een nieuwe Kieswet mag ongeveer de helft van de mannen stemmen'},
  {jaar: 1911, kort: 'Rode Dinsdag', t: 'Duizenden mensen demonstreren op Rode Dinsdag voor algemeen kiesrecht'},
  {jaar: 1917, kort: 'alle mannen', t: 'Alle mannen vanaf 25 jaar krijgen stemrecht'},
  {jaar: 1919, kort: 'ook vrouwen', t: 'Ook vrouwen krijgen stemrecht'},
  {jaar: 1983, kort: 'sociale rechten', t: 'De meeste sociale grondrechten komen in de grondwet'}
];

/* ---------- leerpad ---------- */
export const LEVELS = [
  {id: 'g1848', titel: 'De grondwet van 1848', ex: 'Wie is de baas: koning of parlement?', desc: 'Leg uit wat er door Thorbecke veranderde.', min: 'basis'},
  {id: 'stem', titel: 'Wie mocht stemmen?', ex: 'een winkelier in 1850', desc: 'Kijk of iemand in een bepaald jaar mocht stemmen, en waarom.', min: 'basis'},
  {id: 'tijd', titel: 'Zet op volgorde', ex: '1848 → 1917 → 1919', desc: 'Zet gebeurtenissen in de goede volgorde.', min: 'basis'},
  {id: 'bron', titel: 'Bronnen lezen', ex: 'prenten en foto’s van toen', desc: 'Ontdek wat de maker van een prent wil vertellen.', min: 'basis'},
  {id: 'recht', titel: 'Klassiek of sociaal?', ex: 'vrijheid van drukpers', desc: 'Herken een grondrecht en zeg wat de overheid moet doen of laten.', min: 'basis'},
  {id: 'macht', titel: 'De drie machten', ex: 'wetgevend, uitvoerend, rechterlijk', desc: 'Kies welke macht aan het werk is.', min: 'basis'},
  {id: 'stelsel', titel: 'Districten of evenredig?', ex: '20 van de 50 stemmen', desc: 'Vergelijk de zetels in twee kiesstelsels.', min: 'kader'},
  {id: 'mix', titel: 'Alles door elkaar', ex: 'van 1848 tot nu', desc: 'Vragen uit alle onderdelen.', min: 'basis'}
];
export const levelsVoor = nv => LEVELS.filter(l => vanaf(nv, l.min));
const hoofd = t => t[0].toUpperCase() + t.slice(1);
const persoon = r => ({sexe: r() < .62 ? 'm' : 'v', leeftijd: kies([19, 22, 24, 27, 31, 36, 42, 55], r), stand: kies([0, 1, 1, 2, 2, 3], r), plaats: kies(['dorp', 'stad'], r)});
export const noemPersoon = (p, jaar) => { const s = STAND[p.stand], oud = jaar === 1850 || jaar === 1900;
  return `${p.sexe === 'm' ? 'Een man' : 'Een vrouw'} van ${p.leeftijd} jaar${oud ? `, ${BEROEP[p.sexe][p.stand]}: ${s.uit}` : ''}`; };
/** Pakt de eis die de persoon tegenhoudt. */
const REDEN = {man: 'vrouwen mochten toen nog niet stemmen', leeftijd: 'deze persoon is te jong', geld: 'deze persoon voldoet niet aan de eis voor geld of bezit'};
const losse = (a, r, tag, beeld) => { const [vraag, goed, fout, hint, waarom] = a; return {tag, prompt: vraag, beeld, samen: waarom, stappen: [keuze('Kies het goede antwoord.', goed, fout, r, {hint, goedtekst: waarom, foutbij: {}})]}; };
const VN = {koning: 'de koning', ministers: 'de ministers', TK: 'de Tweede Kamer', EK: 'de Eerste Kamer', PS: 'de Provinciale Staten', kiezers: 'de kiezers'};
const KLIK48 = [ // [vraag, goed, vanaf 1848?, hint, waarom, pijl na het antwoord]
  ['Vóór 1848. Klik aan wie de ministers benoemt.', 'koning', false, 'Volg de pijl naar de ministers terug.', 'De koning benoemde de ministers. Zij deden wat hij wilde.', 'KM'],
  ['Vanaf 1848. Klik aan wie de Tweede Kamer rechtstreeks kiest.', 'kiezers', true, 'Rechtstreeks betekent: zonder tussenstap.', 'Vanaf 1848 kiezen de kiezers de Tweede Kamer rechtstreeks.', 'kiezersTK'],
  ['Vanaf 1848. Klik aan wie aan de Kamer moet uitleggen wat de regering doet.', 'ministers', true, 'Denk aan ministeriële verantwoordelijkheid.', 'De ministers zijn verantwoordelijk. Zij leggen uitleg af aan het parlement.', 'verantwoording'],
  ['Vanaf 1848. Klik aan wie de Eerste Kamer kiest.', 'PS', true, 'De kiezers kiezen eerst een andere groep.', 'De Provinciale Staten kiezen de Eerste Kamer.', 'PSEK', 'kader']
];
const sorteer = (bakken, items, r, hint) => ({soort: 'sorteer', vraag: 'Leg elk kaartje in het goede vak.', bakken, items: hussel(items, r), hint});
const G = {
  g1848(nv, r) {
    if (r() < .3) { const [v, goed, na, hint, waarom, pijl] = kies(KLIK48.filter(x => !x[6] || vanaf(nv, x[6])), r); return {tag: '1848', prompt: v, beeld: {s: 'bestuur', scene: 'k48', na}, samen: waarom, stappen: [{soort: 'klik', vraag: 'Klik het goede vak aan in het schema.', goed, namen: VN, hint, toon: {kies: pijl}}]}; } const a = kies(V48.filter(x => !x[6] || vanaf(nv, x[6])), r), Q = losse(a, r, '1848', {s: 'bestuur', na: a[5] !== 'voor', scene: 'v48', kies: null}); Q.stappen[0].toon = {kies: ['voor', 'na'].includes(a[5]) ? null : a[5]}; return Q; },
  stem(nv, r) {
    if (r() < .25) { const jaar = kies([1850, 1900, 1918, 1922], r); return {tag: String(jaar), prompt: `Wie van deze zes mensen uit een dorp mocht in ${jaar} stemmen?`, beeld: {s: 'rij', scene: 'vrij6', jaar, mee: []}, samen: `De regel in ${jaar}: ${regelVan(jaar).regel}`,
      stappen: [{...sorteer(['mocht stemmen', 'mocht niet stemmen'], RIJ.map(p => [`${p.naam}, ${p.sexe === 'm' ? 'man' : 'vrouw'}, ${p.leeftijd} jaar${jaar === 1850 ? `, betaalt ${STAND[p.stand].belasting} gulden` : jaar === 1900 ? `, ${kenmerk(p, jaar).join(' ')}` : ''}`, mag(p, jaar).stem ? 0 : 1]), r, regelVan(jaar).regel + (jaar === 1850 ? ' In dit dorp is dat 20 gulden.' : '')), toon: {mee: RIJ.map((p, i) => mag(p, jaar).stem ? i : -1).filter(i => i >= 0), klaar: true}}]}; }
    /* Kies eerst de uitkomst: ongeveer de helft mag stemmen, en hoogstens één eis klopt niet. Dan is er maar één goede reden. */
    const wil = r() < .45; let p, jaar, M;
    do { p = persoon(r); jaar = kies([1850, 1850, 1900, 1900, 1918, 1918, 1922, 'nu'], r); M = mag(p, jaar); } while (M.stem !== wil || M.eisen.filter(e => !e.ok).length > 1);
    const R = regelVan(jaar), wanneer = jaar === 'nu' ? 'nu' : `in ${jaar}`, fout = M.eisen.find(e => !e.ok), plek = jaar === 1850 ? ` De persoon woont in een ${PLAATS[p.plaats].naam}. Daar moet je ${PLAATS[p.plaats].census} gulden belasting betalen.` : '';
    const goed = fout ? REDEN[fout.id] : 'deze persoon voldoet aan alle regels';
    return {tag: jaar === 'nu' ? 'nu' : String(jaar), prompt: `${noemPersoon(p, jaar)}.${plek} Mag deze persoon ${wanneer} stemmen voor de Tweede Kamer?`, beeld: {s: 'persoon', scene: 'vstem', p, jaar}, samen: `${M.stem ? 'Ja' : 'Nee'}, want ${goed}. De regel: ${R.regel}`, stappen: [
      keuze(`Mag deze persoon ${wanneer} stemmen?`, M.stem ? 'ja' : 'nee', [M.stem ? 'nee' : 'ja'], r, {hint: R.regel}),
      keuze('Waarom?', goed, [...Object.values(REDEN), 'deze persoon voldoet aan alle regels'], r, {hint: 'Loop de regels één voor één na.'})]};
  },
  tijd(nv, r) {
    const n = kies([4, 4, 5], r), items = hussel(LIJN, r).slice(0, n).sort((a, b) => a.jaar - b.jaar);
    return {tag: 'tijd', prompt: `Wat gebeurde eerst? Zet op volgorde: ${items.map(x => x.kort).sort((a, b) => a.localeCompare(b)).join(', ')}.`, beeld: {s: 'lijn', scene: 'vlijn', punten: []}, samen: items.map(x => `${x.jaar}: ${x.kort}`).join(', ') + '.', stappen: [
      {soort: 'volgorde', vraag: 'Zet de vroegste gebeurtenis bovenaan.', items: items.map(x => x.t), boven: 'Bovenaan staat wat het eerst gebeurde.', hint: 'Mannen kregen eerder stemrecht dan vrouwen. De sociale grondrechten kwamen het laatst.', toon: {punten: items.map(x => x.jaar)}}]};
  },
  bron(nv, r) { const [f, zin, vraag, goed, fout, hint, waarom] = kies(BRONNEN, r); return {tag: 'bron', prompt: vraag, ...(zin ? {bron: {tekst: zin, van: FOTO[f].van}} : {}), beeld: {s: 'foto', scene: 'vfoto-' + f, foto: f}, samen: waarom, stappen: [keuze('Bekijk de bron en kies.', goed, fout, r, {hint})]}; },
  recht(nv, r) {
    if (r() < .3) { const L = hussel(rechtenVoor(nv), r), k = L.filter(x => x.soort === 'klassiek').slice(0, 3), s = L.filter(x => x.soort === 'sociaal').slice(0, 3); return {tag: 'grondrechten', prompt: 'Klassiek of sociaal? Verdeel de grondrechten.', beeld: {s: 'recht', scene: 'vrecht', id: k[0].id, open: true}, samen: `Klassiek: ${k.map(x => x.naam).join(', ')}. Sociaal: ${s.map(x => x.naam).join(', ')}.`, stappen: [{...sorteer(['klassiek: overheid op afstand', 'sociaal: overheid zorgt'], [...k.map(x => [x.naam, 0]), ...s.map(x => [x.naam, 1])], r, 'Een vrijheid is klassiek. Een recht op iets is sociaal.'), toon: {klaar: true}}]}; }
    const L = rechtenVoor(nv), a = kies(L, r), andere = hussel(L.filter(x => x.id !== a.id && !(['vereniging', 'vergadering'].includes(x.id) && ['vereniging', 'vergadering'].includes(a.id)) && !(['mening', 'drukpers'].includes(x.id) && ['mening', 'drukpers'].includes(a.id)) && !(['school', 'eigenschool'].includes(x.id) && ['school', 'eigenschool'].includes(a.id))), r).slice(0, 3), kl = a.soort === 'klassiek';
    return {tag: 'grondrecht', prompt: a.vb, beeld: {s: 'recht', scene: 'vrecht', id: a.id, open: true}, samen: `${hoofd(a.naam)} is een ${a.soort} grondrecht. ${a.uitleg}`, stappen: [
      keuze('Welk grondrecht hoort hierbij?', a.naam, andere.map(x => x.naam), r, {hint: 'Zoek het woord dat bij het voorbeeld past.'}),
      keuze('Wat vraagt dit recht van de overheid?', kl ? 'de overheid moet je met rust laten' : 'de overheid moet iets voor je doen', [kl ? 'de overheid moet iets voor je doen' : 'de overheid moet je met rust laten'], r, {hint: 'Een vrijheid beschermt je tegen de overheid. Bij een recht op iets moet de overheid voor je zorgen.'}),
      keuze('Is dit een klassiek of een sociaal grondrecht?', a.soort === 'klassiek' ? 'klassiek' : 'sociaal', [kl ? 'sociaal' : 'klassiek'], r, {hint: 'Klassiek: de overheid blijft op afstand. Sociaal: de overheid zorgt.', toon: {klaar: true}})]};
  },
  macht(nv, r) {
    if (r() < .25) return {tag: 'machten', prompt: 'Welke macht is aan het werk? Verdeel de kaartjes.', beeld: {s: 'trias', scene: 'vtrias', apart: true}, samen: 'De wetgevende macht maakt wetten, de uitvoerende macht voert ze uit en de rechterlijke macht oordeelt.', stappen: [sorteer(['wetgevend', 'uitvoerend', 'rechterlijk'], ['wet', 'doe', 'recht'].flatMap((m, i) => hussel(VRECHT.filter(x => x[1] === m), r).slice(0, 2).map(x => [x[0], i])), r, 'Gaat het om een wet maken, een wet uitvoeren of een oordeel geven?')]};
    if (r() < .35) return losse(kies(VMACHT, r), r, 'machten', {s: 'trias', scene: 'vtrias', apart: true});
    const [t, m] = kies(VRECHT, r), naam = k => `de ${MACHT[k][0]}`;
    return {tag: 'machten', prompt: t, beeld: {s: 'trias', scene: 'vtrias', apart: true}, samen: `Dit is ${naam(m)}. Die ${MACHT[m][1]}.`, stappen: [
      keuze('Welke macht is hier aan het werk?', naam(m), ['wet', 'doe', 'recht'].filter(k => k !== m).map(naam), r, {hint: 'Gaat het om een wet maken, een wet uitvoeren of een oordeel geven?', toon: {kies: m}})]};
  },
  stelsel(nv, r) {
    const verdeeld = kies(['gelijk', 'bijelkaar'], r), n = kies([10, 15, 20, 30, 35, 40], r), Z = zetels(n, verdeeld);
    return {tag: 'kiesstelsel', prompt: `Er zijn 50 kiezers en 10 zetels. Er zijn twee partijen. Partij A krijgt ${n} stemmen. Die zijn ${verdeeld === 'gelijk' ? 'gelijk over alle tien districten verdeeld' : 'bij elkaar in een paar districten'}.`, beeld: {s: 'stelsel', scene: 'vstelsel', n, verdeeld, dicht: true, evdicht: true},
      samen: `Districten: ${Z.district} ${Z.district === 1 ? 'zetel' : 'zetels'}. Evenredig: ${Z.evenredig} zetels. ${Z.district === Z.evenredig ? 'Hier is de uitslag gelijk.' : 'Het kiesstelsel maakt dus veel uit.'}`, stappen: [
      {soort: 'getal', vraag: 'Hoeveel zetels krijgt partij A in een districtenstelsel?', antwoord: Z.district, eenheid: 'zetels', hint: 'Tel de districten waar partij A 3 of meer van de 5 stemmen heeft.', fouten: Z.evenredig !== Z.district ? [[Z.evenredig, 'Dat hoort bij evenredige vertegenwoordiging. Tel de gewonnen districten.']] : [], toon: {dicht: false}},
      {soort: 'getal', vraag: 'Hoeveel zetels krijgt partij A bij evenredige vertegenwoordiging?', antwoord: Z.evenredig, eenheid: 'zetels', hint: 'Er zijn 50 stemmen voor 10 zetels. Elke 5 stemmen zijn dus 1 zetel.', fouten: [[n, 'Dat is het aantal stemmen. Deel door 5.']], toon: {evdicht: false}},
      keuze('Wat klopt er bij evenredige vertegenwoordiging?', 'het deel van de zetels past bij het deel van de stemmen', ['alleen de grootste partij krijgt zetels', 'elk district kiest één Kamerlid'], r, {hint: 'Evenredig betekent: in dezelfde verhouding.'})]};
  },
  mix(nv, r) { return G[kies(levelsVoor(nv).map(l => l.id).filter(x => x !== 'mix'), r)](nv, r); }
};
export const maakVraag = (level, nv, r = Math.random) => G[level](nv, r);
/** Voor de test: alle vaste vragen. */
export const VAST = {V48, VRECHT, VMACHT};
