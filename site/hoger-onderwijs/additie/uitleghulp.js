/* Additie aan alkenen — hulpteksten bij de uitlegstappen (uitrol #2275, regels in LABSTIJL.md §7a).
   Sleutel = de vaste stap-ID uit WALK in index.html. `snap` = Ik snap het nog niet, `meer` = Leg me meer uit.
   De knoppen komen uit gedeeld/uitleghulp.js.
   De voorbeelden gebruiken alkenen en reagentia die niet in de lijsten van het lab staan (but-1-een, cyclopenteen, HCl):
   zo verklapt de hulp geen antwoord uit Oefenen. Mechanismen: het beeld van het lab zelf speelt ze af. */
export const HULP = {
  'ad-wat': {
    snap: `<p>Houd de bindingen bij als een boekhouding. Voorbeeld: etheen en HCl worden chloorethaan.</p>
<div class="tabelvak"><table><thead><tr><th>Verbroken</th><th>Gevormd</th></tr></thead><tbody>
<tr><td>de π-binding van C=C</td><td>een C–H-binding</td></tr>
<tr><td>de H–Cl-binding</td><td>een C–Cl-binding</td></tr></tbody></table></div>
<p>De σ-binding tussen de twee C-atomen blijft heel. Van C=C blijft dus C–C over.</p>
<p>Zo herken je een additie: <b>er gaat niets af</b>. Alle atomen van de twee beginstoffen zitten in één product. Bij een substitutie wordt een atoom vervangen en houd je twee producten over.</p>`,
    meer: `<p>Waarom breekt de π-binding en niet de σ-binding? De π-binding is zwakker. Een C–C-binding kost ongeveer 350 kJ per mol, een C=C-binding ongeveer 610 kJ per mol. Voor de π-binding alleen blijft dus ongeveer 260 kJ per mol over.</p>
<p>Bij een additie ruil je één zwakke π-binding en één σ-binding in voor twee σ-bindingen. Dat levert bijna altijd energie op. Addities zijn daarom meestal exotherm.</p>
<p>De omgekeerde reactie bestaat ook: bij een <b>eliminatie</b> gaan twee groepen eraf en ontstaat er een C=C. Welke kant het op gaat, hangt af van de omstandigheden.</p>`,
    voorkennis: [{ naar: '../../scheikunde/organische-reacties/index.html', tekst: 'Organische reacties', waarom: 'Daar staan additie, substitutie en eliminatie naast elkaar, zonder mechanisme.' }]
  },
  'ad-hbr': {
    snap: `<p>Een kromme pijl laat zien waar <b>twee elektronen</b> naartoe gaan. Hij begint waar de elektronen nu zitten (een binding of een vrij elektronenpaar) en eindigt waar ze heen gaan.</p>
<ol><li><b>Pijl 1</b> begint midden op de C=C-binding en wijst naar H. De π-elektronen maken een nieuwe C–H-binding.</li>
<li><b>Pijl 2</b> begint op de H–Br-binding en wijst naar Br. Br neemt beide elektronen mee en wordt Br⁻.</li></ol>
<p>Controleer met de lading. Het andere C-atoom deed mee aan de π-binding, maar krijgt er niets voor terug: het wordt C⁺. Samen met Br⁻ is de totale lading nog steeds nul.</p>
<p>Een pijl begint nooit bij een H⁺ of een andere positieve lading. Daar zitten geen elektronen om te verplaatsen.</p>`,
    meer: `<p>De reactie heeft twee stappen, en dus twee energiebergen met een dal ertussen. In dat dal ligt het carbokation. Het is een echte tussenstof, maar hij leeft heel kort.</p>
<ul><li><b>Stap 1</b> (H erop) heeft de hoogste berg. Er breken twee bindingen en er ontstaan ladingen. Dit is de langzame stap: zij bepaalt de snelheid.</li>
<li><b>Stap 2</b> (Br⁻ erop) gaat heel snel: een plus en een min vinden elkaar.</li></ul>
<p>Dat zie je terug in metingen. De snelheid hangt af van de concentratie van het alkeen én van HBr. Een alkeen dat een stabieler carbokation geeft, reageert sneller.</p>`
  },
  'ad-markovnikov': {
    snap: `<p>Leer de regel niet los. Vergelijk gewoon de twee carbokationen. Voorbeeld: but-1-een, CH₂=CH–CH₂–CH₃, met HCl.</p>
<div class="tabelvak"><table><thead><tr><th>H gaat naar</th><th>Carbokation</th></tr></thead><tbody>
<tr><td>C-1 (heeft 2 H)</td><td>+ op C-2: secundair</td></tr>
<tr><td>C-2 (heeft 1 H)</td><td>+ op C-1: primair</td></tr></tbody></table></div>
<p>Het secundaire carbokation is veel stabieler. Het ontstaat dus veel sneller. Cl⁻ hecht daarna op de plek van de plus: je krijgt 2-chloorbutaan.</p>
<p>Zo werkt het altijd: teken beide carbokationen, kies het stabielste, en zet de tweede groep op de plus.</p>`,
    meer: `<p><b>Waarom stabiliseren alkylgroepen?</b> Het C⁺-atoom heeft een lege p-orbitaal. De elektronen van een C–H-binding op het C-atoom ernaast kunnen daar een beetje in overlappen. Zo wordt de lading over meer atomen verdeeld. Dat heet <b>hyperconjugatie</b>. Meer alkylgroepen betekent meer van zulke bindingen.</p>
<p><b>Waarom ontstaat het stabielste kation ook het snelst?</b> De overgangstoestand van stap 1 lijkt al op het carbokation. Wat het kation stabieler maakt, verlaagt ook die berg.</p>
<p><b>Omlegging.</b> 3-methylbut-1-een geeft met HCl niet alleen 2-chloor-3-methylbutaan, maar ook 2-chloor-2-methylbutaan. In het secundaire kation schuift een H met zijn twee elektronen één plek op. Zo ontstaat een tertiair kation.</p>`
  },
  'ad-hydratatie': {
    snap: `<p>Het lastige is de derde stap. Waarom is die er? Volg de lading. Voorbeeld: but-1-een met water en zuur.</p>
<ol><li><b>H⁺ erop.</b> De π-elektronen pakken een H⁺. De plus komt op C-2 (secundair).</li>
<li><b>Water erop.</b> Een vrij elektronenpaar van O maakt een binding met C⁺. Nu heeft O drie bindingen en een plus.</li>
<li><b>H⁺ eraf.</b> Een O met drie bindingen is niet het eindproduct. Een ander watermolecuul neemt één H⁺ over. Er blijft een gewone OH-groep over: butaan-2-ol.</li></ol>
<p>Tel de H⁺: in stap 1 gaat er één in, in stap 3 komt er één uit. Het zuur is aan het eind dus niet op. Dat bedoelt de tekst met katalysator.</p>`,
    meer: `<p>Elke stap van dit mechanisme kan ook terug. De hele reactie is dus een <b>evenwicht</b>:</p>
<p class="uh-som">alkeen + water ⇌ alcohol</p>
<ul><li>Veel water en een lage temperatuur: het evenwicht ligt bij de alcohol.</li>
<li>Geconcentreerd zuur en verwarmen: de alcohol verliest water en je krijgt het alkeen terug. Dat is een eliminatie (dehydratatie).</li></ul>
<p>De industrie maakt zo ethanol uit etheen en stoom, met fosforzuur als katalysator.</p>
<p>Omdat er een carbokation ontstaat, kan er ook hier een omlegging optreden. Chemici in het lab gebruiken daarom vaak andere methoden om water aan een alkeen te zetten.</p>`,
    voorkennis: [{ stap: 'ad-markovnikov', tekst: 'Carbokation en Markovnikov', waarom: 'Stap 1 is dezelfde als bij HBr: het stabielste carbokation ontstaat.' }]
  },
  'ad-bromonium': {
    snap: `<p>Waarom ontstaat hier geen carbokation? Omdat Br zelf het gat dicht.</p>
<ol><li>De π-elektronen vallen één Br-atoom van Br₂ aan. Het andere Br vertrekt als Br⁻.</li>
<li>Het Br-atoom dat blijft, heeft vrije elektronenparen. Eén paar maakt meteen een binding met het tweede C-atoom. Er is geen moment waarop een C-atoom een open plek heeft.</li>
<li>Je hebt nu een driering: C, C en Br. De plus zit op Br.</li></ol>
<p>Br zit als een brug aan één kant van de twee C-atomen. Die kant is dicht. Br⁻ kan alleen van de <b>achterkant</b> komen, en duwt daarbij één C–Br-binding van de brug open.</p>
<p>Voorbeeld: cyclopenteen met Br₂ geeft alleen trans-1,2-dibroomcyclopentaan. De cis-vorm ontstaat niet.</p>`,
    meer: `<p><b>Hoe weten we dat dit ion bestaat?</b> Een carbokation is vlak. Br⁻ zou het van twee kanten kunnen aanvallen. Bij een ring zou je dan cis én trans krijgen. Je vindt alleen trans. Dat past alleen bij een brug. Later zijn bromoniumionen ook echt gemaakt en gemeten, in een oplosmiddel waarin ze stabiel blijven.</p>
<p><b>Br₂ heeft geen plus- en minkant. Waarom reageert het dan?</b> Als Br₂ dicht bij de π-elektronen komt, duwen die de elektronen van Br–Br weg. Het dichtstbijzijnde Br wordt een beetje positief, het verste een beetje negatief. Het molecuul wordt gepolariseerd op het moment dat het nodig is.</p>
<p>De aanval van Br⁻ van de achterkant lijkt sterk op een S<sub>N</sub>2-reactie.</p>`,
    voorkennis: [{ naar: '../reactiemechanismen/index.html', tekst: 'Substitutie en eliminatie', waarom: 'Bij S<sub>N</sub>2 valt het nucleofiel ook van de achterkant aan.' }]
  },
  'ad-stereo': {
    snap: `<p>Eerst wat de namen betekenen. De twee C-atomen in het product dragen dezelfde vier groepen: H, CH₃, Br en de rest.</p>
<ul><li>(2R,3S) en (2S,3R) zijn daardoor <b>dezelfde</b> stof. Het molecuul heeft een spiegelvlak in het midden: meso.</li>
<li>(2R,3R) en (2S,3S) zijn elkaars spiegelbeeld: twee stoffen.</li></ul>
<p>Dan de reactie. Het eerste Br kan boven of onder op het alkeen komen. Br⁻ kan daarna het linker of het rechter C-atoom aanvallen, altijd van de andere kant. Dat zijn vier routes.</p>
<ul><li>Bij (E)-but-2-een komen alle vier de routes uit op (R,S): één stof.</li>
<li>Bij (Z)-but-2-een geven twee routes (R,R) en twee (S,S): een mengsel van 50 : 50.</li></ul>
<p>Speel beide af in Vrij proberen en volg één route stap voor stap.</p>`,
    meer: `<p>De uitkomst hangt af van twee dingen samen: de vorm van het alkeen en de kant van de additie. Verander je er één, dan draait de uitkomst om.</p>
<div class="tabelvak"><table><thead><tr><th>Alkeen</th><th>anti</th><th>syn</th></tr></thead><tbody>
<tr><td>E (trans)</td><td>meso</td><td>racemisch</td></tr>
<tr><td>Z (cis)</td><td>racemisch</td><td>meso</td></tr></tbody></table></div>
<p>Dit geldt voor een symmetrisch alkeen waar op elk C-atoom dezelfde groep komt. Een syn-additie van twee OH-groepen op (Z)-but-2-een geeft bijvoorbeeld meso-butaan-2,3-diol.</p>
<p>Er ontstaat nooit één enantiomeer alleen. Alkeen en Br₂ zijn niet chiraal. Boven en onder aanvallen is even waarschijnlijk. Uit niet-chirale stoffen krijg je zonder chirale hulp altijd een niet-chiraal product of een racemisch mengsel.</p>`,
    voorkennis: [{ naar: '../stereolab/index.html', tekst: 'Stereochemie', waarom: 'Daar oefen je R en S bepalen en herken je een meso-verbinding.' }]
  },
  'ad-bromohydrine': {
    snap: `<p>Twee vragen, twee antwoorden.</p>
<p><b>Waarom water en niet Br⁻?</b> Water is het oplosmiddel. Rond elk bromoniumion zitten heel veel watermoleculen en bijna geen Br⁻-ionen. Water is er gewoon eerder.</p>
<p><b>Waarom op het meest gesubstitueerde C-atoom?</b> De brug is niet symmetrisch. Het C-atoom met de meeste alkylgroepen kan een plus het best dragen. Daar zit dus het grootste deel van de positieve lading, en de C–Br-binding is er langer en zwakker. Water valt daar aan, van de achterkant.</p>
<p>Voorbeeld: 2-methylbut-1-een met Br₂ en water. OH komt op C-2 (met de twee alkylgroepen), Br op C-1: 1-broom-2-methylbutaan-2-ol.</p>
<p>Net als bij hydratatie gaat er aan het eind nog een H⁺ van het O-atoom af.</p>`,
    meer: `<p><b>In de praktijk.</b> Br₂ is giftig en lastig af te meten. Chemici gebruiken vaak N-broomsuccinimide (NBS), een vaste stof die in water langzaam een beetje Br₂ afgeeft. Het resultaat is hetzelfde.</p>
<p><b>Waar is een bromohydrine goed voor?</b> Met een base maak je er een <b>epoxide</b> van. De base haalt de H van de OH-groep. Het O⁻ valt dan het C-atoom met Br aan, van de achterkant, en Br⁻ vertrekt. Dat kan precies omdat OH en Br anti staan. Je krijgt een driering met zuurstof. Epoxiden zijn belangrijke bouwstenen, bijvoorbeeld voor epoxylijm.</p>`,
    voorkennis: [{ stap: 'ad-bromonium', tekst: 'Br₂: het bromoniumion', waarom: 'De eerste stap is dezelfde: er ontstaat een brug met Br.' }]
  },
  'ad-hydrogenering': {
    snap: `<p>Volg wat er op het metaal gebeurt.</p>
<ol><li>H₂ hecht aan het metaal. De H–H-binding breekt. Er liggen nu losse H-atomen op het oppervlak.</li>
<li>Het alkeen gaat met zijn platte kant op het metaal liggen. De π-elektronen houden het vast.</li>
<li>Eén H-atoom stapt van het metaal over op het ene C-atoom. Daarna het tweede op het andere C-atoom.</li>
<li>Het alkaan heeft geen π-elektronen meer en laat los.</li></ol>
<p>Het alkeen ligt met één kant op het metaal, en daar komen beide H-atomen vandaan. Ze komen dus aan dezelfde kant: syn.</p>
<p>Je ziet dat pas terug als het product stereocentra krijgt. 1,2-Dimethylcyclopenteen geeft cis-1,2-dimethylcyclopentaan: beide H-atomen onder, beide CH₃-groepen boven.</p>`,
    meer: `<p>Het metaal is een <b>heterogene katalysator</b>: een vaste stof in een oplossing. De reactie gebeurt alleen op het oppervlak. Daarom gebruik je heel fijn verdeeld palladium op koolstofpoeder: veel oppervlak met weinig metaal.</p>
<p><b>Kieskeurig.</b> Onder milde omstandigheden reageert alleen C=C. Een C=O, een C≡N en een benzeenring blijven heel. Zo kun je in een groot molecuul één groep veranderen.</p>
<p><b>Toepassing.</b> Plantaardige olie bevat cis-dubbele bindingen en is vloeibaar. Hydrogeneer je een deel daarvan, dan wordt het vet vaster: zo is margarine gemaakt. Op het metaal kan een dubbele binding ook omklappen van cis naar trans zonder te verdwijnen. Zo ontstaan transvetten.</p>`
  },
  'ad-hydroborering': {
    snap: `<p>Splits het in twee losse reacties.</p>
<p><b>Reactie 1: BH₃ erop.</b> B en H komen tegelijk op het alkeen, aan dezelfde kant. B gaat naar het C-atoom met de minste alkylgroepen, H naar het andere. Er is geen carbokation, dus ook geen omlegging.</p>
<p><b>Reactie 2: B wordt OH.</b> Met H₂O₂ en OH⁻ komt er een OH-groep precies op de plek van B, aan dezelfde kant.</p>
<p>Samen: H en OH staan syn, en OH zit op het minst gesubstitueerde C-atoom.</p>
<p>Voorbeeld: 1-methylcyclopenteen geeft <b>trans</b>-2-methylcyclopentanol. Dat lijkt te botsen met syn, maar het klopt. H en OH komen samen aan de onderkant. De H komt op het C-atoom met CH₃ en duwt die CH₃ naar boven. OH (onder) en CH₃ (boven) staan dus trans.</p>`,
    meer: `<p>Op het niveau van elektronen is dit geen uitzondering op Markovnikov. Het gaat om de vraag wat het elektrofiel is.</p>
<ul><li>Boor in BH₃ heeft maar zes elektronen om zich heen en een lege p-orbitaal. <b>B is het elektrofiel</b>, niet H.</li>
<li>Het elektrofiel gaat naar het minst gesubstitueerde C-atoom. Zo komt de gedeeltelijke plus op het C-atoom dat hem het best kan dragen. Bij HBr doet H⁺ precies hetzelfde.</li>
<li>H is elektronegatiever dan B. De H gaat hier mee mét zijn elektronen, naar het C-atoom met de δ+.</li></ul>
<p>Het verschil zit dus alleen in welk atoom je later in het product terugziet. Eén BH₃ kan zo drie alkenen binden, voordat de oxidatie begint.</p>`,
    voorkennis: [{ stap: 'ad-markovnikov', tekst: 'Carbokation en Markovnikov', waarom: 'Daar staat waarom een plus het liefst op het meest gesubstitueerde C-atoom zit.' }]
  },
  'ad-overzicht': {
    snap: `<p>Je hoeft geen zes reacties uit je hoofd te leren. Onthoud drie soorten routes. De kant en de plek volgen daar vanzelf uit.</p>
<ul><li><b>Via een carbokation</b> (zuur erbij). Het kation is vlak: de tweede groep komt van boven of van onder. De plek volgt uit het stabielste kation.</li>
<li><b>Via een brug</b> (Br₂). Eén kant is dicht: de tweede groep komt van de andere kant, anti. Is de tweede groep water, dan komt die op het C-atoom dat een plus het best draagt.</li>
<li><b>Alles tegelijk</b> (een metaal, of BH₃). Beide groepen komen in één beweging van dezelfde kant: syn.</li></ul>
<p>Vraag je bij een nieuw reagens dus eerst af: ontstaat er een losse plus, een brug, of gaat alles tegelijk?</p>`,
    meer: `<p>Met dezelfde drie vragen begrijp je ook addities die niet in dit lab zitten.</p>
<div class="tabelvak"><table><thead><tr><th>Reagens</th><th>Erbij</th><th>Plek en kant</th></tr></thead><tbody>
<tr><td>Hg(OAc)₂ en water, dan NaBH₄</td><td>H en OH</td><td>Markovnikov, zonder omlegging (via een brug met kwik)</td></tr>
<tr><td>een peroxyzuur</td><td>één O</td><td>syn: een epoxide</td></tr>
<tr><td>OsO₄</td><td>twee keer OH</td><td>syn</td></tr>
<tr><td>HBr met peroxiden</td><td>H en Br</td><td>anti-Markovnikov (via radicalen)</td></tr></tbody></table></div>
<p>Zo kies je bij een synthese het reagens dat de groep op de goede plek én aan de goede kant zet.</p>`
  },
  vervolg: [
    { naar: '../reactiemechanismen/index.html', tekst: 'Substitutie en eliminatie', waarom: 'De omgekeerde weg: van een halogeenalkaan naar een alkeen of een andere groep.' },
    { naar: '../aromatische-substitutie/index.html', tekst: 'Aromatische substitutie', waarom: 'Waarom benzeen met dezelfde elektrofielen juist geen additie geeft.' },
    { naar: '../stereolab/index.html', tekst: 'Stereochemie', waarom: 'R, S, meso en racemisch oefenen met de producten van deze reacties.' }
  ]
};
