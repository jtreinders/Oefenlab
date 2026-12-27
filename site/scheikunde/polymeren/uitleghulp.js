/* Polymeren — hulpteksten bij de uitlegstappen (uitrol #2275, regels in LABSTIJL.md §7a).
   Sleutel = de vaste stap-ID uit WALK in app.js. `snap` = Ik snap het nog niet, `meer` = Leg me meer uit,
   `geen` = waarom een stap geen knop heeft. De knoppen komen uit gedeeld/uitleghulp.js. */
import { klapAnimatie } from './openklappen.js';
import { spaghettiAnimatie } from './spaghetti.js';

/* Animaties (issue #2266). Hetzelfde monomeer en dezelfde vergelijking als in de hulpteksten hieronder. */
klapAnimatie('openklappen', { naam: 'but-1-een', groep: 'C₂H₅', koolstof: 4 });
spaghettiAnimatie('spaghetti-visnet');

export const HULP = {
  'p-verestering': {
    snap: `<p>Twee moleculen geven allebei een stukje op. Die stukjes vormen samen water. Op de open plekken koppelen de moleculen.</p>
<p>Een voorbeeld: hexaanzuur en pentaan-1-ol.</p>
<p class="uh-som">C₅H₁₁–CO–<b>OH</b> + <b>H</b>–O–C₅H₁₁ → C₅H₁₁–CO–O–C₅H₁₁ + H₂O</p>
<p>Controleer het door te tellen. Links staan 11 C, 24 H en 3 O. Rechts heeft de ester C₁₁H₂₂O₂. Met H₂O erbij kom je weer op 24 H en 3 O.</p>
<p>Vergeet je het water, dan klopt de telling niet. Dat is een snelle controle bij elke condensatie.</p>`,
    meer: `<p>De reactie loopt niet af. Het is een evenwicht. Begin je met 3 mol ethaanzuur en 3 mol ethanol, dan houd je ongeveer 2 mol ester over. Van beide beginstoffen blijft dan 1 mol achter.</p>
<p>Wil je meer ester? Dan zijn er twee manieren:</p>
<ul><li>Neem een overmaat van de goedkoopste beginstof.</li><li>Haal een product weg, bijvoorbeeld door de ester af te destilleren of het water te binden.</li></ul>
<p>Een katalysator helpt hier niet bij. Die zorgt alleen dat het evenwicht sneller is bereikt.</p>`,
    voorkennis: [{ naar: '../organische-reacties/index.html', tekst: 'Organische reacties', waarom: 'Daar zie je condensatie naast de andere reactietypen.' }]
  },
  'p-naam': {
    snap: `<p>Het gaat vaak mis bij de vraag: welk stuk hoort bij het zuur? Zoek de <b>C met de dubbel gebonden O</b>. Dat is altijd de kant van het zuur.</p>
<p class="uh-som">CH₃–(CH₂)₄–CO | O–(CH₂)₄–CH₃</p>
<ol><li>Knip tussen de C=O en de O.</li><li>Tel links, mét de C van C=O: 6 C-atomen. Dat is hexaanzuur, dus <b>hexanoaat</b>.</li><li>Tel rechts: 5 C-atomen. Dat is <b>pentyl</b>.</li><li>Zet het alkanoldeel vooraan: pentylhexanoaat.</li></ol>
<p>Vergeet je de C van de C=O, dan is de naam van het zuurdeel één C te kort.</p>`,
    meer: `<p>Verwissel je de twee aantallen, dan krijg je een andere stof. Pentylhexanoaat en hexylpentanoaat hebben allebei de formule C₁₁H₂₂O₂. Het zijn isomeren met een andere structuur.</p>
<p>Kleine esters ruiken sterk. Dat komt door hun bouw. Een ester heeft geen OH-groep meer. De moleculen kunnen onderling dus geen waterstofbruggen vormen. Ze laten elkaar makkelijk los en verdampen snel. Het zuur waar de ester van komt, houdt zijn moleculen veel beter vast en heeft een hoger kookpunt.</p>`,
    voorkennis: [{ naar: '../naamgeving/index.html', tekst: 'Organische naamgeving', waarom: 'Daar oefen je de stamnamen en uitgangen.' }]
  },
  'p-hydrolyse': {
    snap: `<p>Water splitst in twee stukken: <b>H</b> en <b>OH</b>. Elk deel van de ester krijgt er één. Een voorbeeld: propylbutanoaat.</p>
<p class="uh-som">C₃H₇–CO–O–C₃H₇ + H–OH → C₃H₇–CO–OH + H–O–C₃H₇</p>
<ol><li>Zoek de C met de dubbel gebonden O.</li><li>Knip tussen die C en de O ernaast.</li><li>Zet OH aan de C=O. Dat is het zuur: butaanzuur.</li><li>Zet H aan de losse O. Dat is het alkanol: propaan-1-ol.</li></ol>
<p>Knip je aan de andere kant van de O, dan klopt de C=O-kant niet meer met de naam van het zuur.</p>`,
    meer: `<p>Een katalysator krijg je aan het eind terug. Kijk of dat zo is:</p>
<div class="tabelvak"><table><thead><tr><th></th><th>met H⁺</th><th>met OH⁻</th></tr></thead><tbody>
<tr><td>wat ontstaat er?</td><td>zuur + alkanol</td><td>zuurrestion + alkanol</td></tr>
<tr><td>krijg je het terug?</td><td>ja</td><td>nee</td></tr>
<tr><td>afloop</td><td>evenwicht</td><td>loopt af</td></tr></tbody></table></div>
<p class="uh-som">C₃H₇COOC₃H₇ + OH⁻ → C₃H₇COO⁻ + C₃H₇OH</p>
<p>OH⁻ is een sterke base en neemt de H⁺ van het zuur over. Het zuurrestion dat overblijft, reageert niet terug met het alkanol. Daarom loopt de reactie met base helemaal af. Zo maakt men zeep uit vet.</p>`,
    voorkennis: [{ stap: 'p-naam', tekst: 'Stap: De naam van een ester', waarom: 'Daar zoek je de plek waar je knipt.' }]
  },
  'p-polymeren': {
    snap: `<p>Denk aan een kralenketting. Eén kraal is het <b>monomeer</b>. De ketting is het <b>polymeer</b>. De <b>herhalingseenheid</b> is het stukje dat je steeds opnieuw ziet.</p>
<p>Niemand tekent duizenden kralen. Je tekent er één, tussen haken, met een n. Die n betekent: dit stuk komt n keer achter elkaar.</p>
<p>De streepjes door de haken zijn bindingen naar de buren links en rechts. Laat je ze weg, dan staat er een los stukje in plaats van een keten.</p>
<p>Rekenen kan ook. Weegt één eenheid 56 u en is n 2000, dan weegt de keten ongeveer 112 000 u.</p>`,
    meer: `<p>In een stuk plastic zijn niet alle ketens even lang. De ene stopt na 800 eenheden met groeien, de andere na 5000. Een polymeer is dus eigenlijk een mengsel. Daarom heeft het geen scherp smeltpunt: het wordt over een heel temperatuurgebied steeds zachter.</p>
<p>De gemiddelde lengte bepaalt veel. Lange ketens raken meer in elkaar verward en trekken elkaar op meer plekken aan. Het materiaal is dan sterker, maar in gesmolten vorm ook stroperiger en lastiger te gieten. Een fabriek kiest de lengte daarom met zorg.</p>`
  },
  'p-additie': {
    snap: `<p>Teken het monomeer eerst om. Zet de twee C-atomen van de C=C <b>naast elkaar</b>. Alles wat eraan vastzit, teken je erboven en eronder. Bij but-1-een:</p>
<ol><li>De twee C-atomen van de C=C: CH₂ en CH.</li><li>De rest, C₂H₅, hangt aan de tweede C. Teken hem naar beneden.</li><li>Maak van de dubbele binding een enkele.</li><li>Elke C heeft nu één binding over. Die steekt naar buiten.</li></ol>
<p class="uh-som">–CH₂–CH(C₂H₅)–</p>
<div data-uh-anim="openklappen"></div>
<p>De ruggengraat groeit per monomeer dus met precies twee C-atomen, ook als het monomeer er vier heeft. Tel na afloop: elke C heeft vier bindingen.</p>`,
    meer: `<p>De reactie begint niet vanzelf. Er is een starter nodig: een deeltje met een ongepaard elektron, een radicaal. Dat valt een C=C aan en bindt aan één C-atoom. Het ongepaarde elektron zit daarna op de andere C. Die valt het volgende monomeer aan, en zo verder. In een paar seconden is een keten duizenden eenheden lang.</p>
<p>Soms pakt het groeiende uiteinde een H-atoom uit het midden van een andere keten. Daar groeit dan een zijtak. Polyetheen met veel zijtakken stapelt slecht en is soepel (folie). Zonder zijtakken is het stijf (kratten).</p>`,
    voorkennis: [{ naar: '../reactiemechanismen/index.html', tekst: 'Reactiemechanismen', waarom: 'Daar zie je hoe een radicaal een keten van reacties op gang houdt.' }]
  },
  'p-terug': {
    snap: `<p>Knip de keten in stukjes van <b>twee</b> C-atomen. Een voorbeeld:</p>
<p class="uh-som">–CH₂–CCl₂–CH₂–CCl₂–CH₂–CCl₂–</p>
<ol><li>Eén stukje is –CH₂–CCl₂–.</li><li>De losse bindingen links en rechts klappen naar binnen.</li><li>Zo ontstaat CH₂=CCl₂: 1,1-dichlooretheen.</li></ol>
<p>Maakt het uit waar je begint? Nee. Begin je één C later, dan krijg je CCl₂=CH₂. Dat is hetzelfde molecuul, andersom getekend.</p>
<p>Tel alleen de C-atomen in de hoofdketen. Een C in een zijgroep telt niet mee bij de twee.</p>`,
    meer: `<p>Soms lukt het niet met één monomeer. Zie je in de keten stukjes van twee C-atomen met verschillende zijgroepen, dan zijn er twee monomeren gebruikt. Dat heet een copolymeer. Zo maakt men rubberachtig plastic uit etheen en propeen samen.</p>
<p>Kan het ook echt, van polymeer terug naar monomeer? Bij sterk verhitten zonder zuurstof breken de ketens. Bij plexiglas valt de keten netjes in monomeren uiteen. Bij de meeste andere additiepolymeren breekt hij op willekeurige plekken. Je krijgt dan een mengsel, dat je nog moet scheiden.</p>`,
    voorkennis: [{ stap: 'p-additie', tekst: 'Stap: Additiepolymerisatie', waarom: 'Daar zie je dezelfde reactie de andere kant op.' }]
  },
  'p-polyester': {
    snap: `<p>Waarom moeten het <b>twee</b> groepen zijn? Denk aan mensen die elkaar een hand geven. Met één hand kun je één ander vasthouden. Dan ben je klaar. Met twee handen vorm je een rij.</p>
<p>Een voorbeeld: pentaan-1,5-diol en octaandizuur.</p>
<ol><li>Eén OH reageert met één COOH. Er is een esterbinding en één H₂O.</li><li>Het nieuwe molecuul heeft aan de ene kant nog een OH en aan de andere kant nog een COOH.</li><li>Beide uiteinden kunnen dus weer verder.</li></ol>
<p>In de keten wisselen de monomeren elkaar af: diol, dizuur, diol, dizuur. Een diol kan niet met een diol koppelen.</p>`,
    meer: `<p>De verhouding luistert nauw. Doe je 100 diolmoleculen bij 90 dizuurmoleculen, dan raken de COOH-groepen op. Alle ketens hebben dan aan beide kanten een OH. Die kunnen niet met elkaar reageren, dus de groei stopt. De ketens blijven kort en het plastic is bros. Voor lange ketens moet de verhouding bijna precies 1 : 1 zijn.</p>
<p>Polyesters zitten niet alleen in flessen. Gesmolten PET kun je door kleine gaatjes persen tot draden. Daarvan maakt men kleding en fleece. Een deel daarvan komt uit gebruikte flessen.</p>`,
    voorkennis: [{ stap: 'p-verestering', tekst: 'Stap: Verestering', waarom: 'Een polyester is die reactie, steeds herhaald.' }]
  },
  'p-polyamide': {
    snap: `<p>Dit is dezelfde reactie als bij een polyester. Alleen staat er een NH₂-groep in plaats van een OH-groep.</p>
<p class="uh-som">–CO–<b>OH</b> + <b>H</b>–NH– → –CO–NH– + H₂O</p>
<p>Let op de N. In NH₂ zitten twee H-atomen. Er gaat er maar <b>één</b> weg. De andere blijft, dus in de keten staat NH.</p>
<p>Een voorbeeld: butaan-1,4-diamine en decaandizuur. De keten wordt</p>
<p class="uh-som">–NH–(CH₂)₄–NH–CO–(CH₂)₈–CO–</p>
<p>Van de 10 C-atomen van het dizuur zitten er 2 in de C=O-groepen. Tussen die groepen blijven er dus 8 over.</p>`,
    meer: `<p>De naam van een nylon vertelt uit welke monomeren het komt. Het eerste getal is het aantal C-atomen van het diamine, het tweede dat van het dizuur. Uit het voorbeeld hierboven komt dus nylon-4,10.</p>
<p>Nylon is sterker dan veel andere kunststoffen. De N–H van de ene keten vormt waterstofbruggen met de C=O van de keten ernaast. Dat gebeurt op duizenden plekken. Daardoor smelt het pas boven 200 °C en is de draad heel sterk.</p>
<p>Er is ook een nadeel. Water vormt met dezelfde groepen waterstofbruggen. Nylon neemt daarom wat vocht op en wordt dan soepeler.</p>`,
    voorkennis: [{ naar: '../bindingen/index.html', tekst: 'Bindingen en roosters', waarom: 'Daar staat wanneer moleculen waterstofbruggen vormen.' }]
  },
  'p-een': {
    snap: `<p>Denk aan een treinwagon. Aan de voorkant zit een haak, aan de achterkant een oog. Twee gelijke wagons passen altijd aan elkaar.</p>
<p>Een voorbeeld: 4-hydroxybutaanzuur.</p>
<p class="uh-som"><b>HO</b>–CH₂–CH₂–CH₂–<b>COOH</b></p>
<ol><li>De OH van het ene molecuul koppelt met de COOH van het volgende.</li><li>Er komt één H₂O vrij.</li><li>De herhalingseenheid is –O–CH₂–CH₂–CH₂–CO–.</li></ol>
<p>Zoek dus altijd eerst de twee groepen. De O blijft in de keten staan. De andere O zit in de C=O.</p>`,
    meer: `<p>Afbreekbaar betekent niet dat PLA in de berm verdwijnt. De hydrolyse gaat pas vlot bij ongeveer 60 °C en met veel vocht. Dat lukt in een industriële composteerinstallatie. In koude grond of in zee duurt het jaren.</p>
<p>In het lichaam is het warm en nat genoeg voor een langzame afbraak. Hechtdraad van zo'n polyester verliest in weken tot maanden zijn sterkte. Dan is de wond al dicht. De draad hoeft er niet uit.</p>
<p>Sommige bacteriën maken zelf polyesters, als voorraad voor slechte tijden.</p>`,
    voorkennis: [{ stap: 'p-polyester', tekst: 'Stap: Polyesters', waarom: 'Daar zitten de twee groepen op twee verschillende monomeren.' }]
  },
  'p-thermo': {
    snap: `<p>Tel per monomeer hoeveel groepen kunnen reageren.</p>
<ul><li><b>Twee groepen:</b> een rij. De ketens liggen als gekookte spaghetti los door elkaar. Maak je het warm, dan glijden ze langs elkaar.</li><li><b>Drie of meer:</b> een visnet. Alles zit met atoombindingen aan elkaar vast. Er kan niets glijden.</li></ul>
<div data-uh-anim="spaghetti-visnet"></div>
<p>Eén monomeer met drie groepen is genoeg, ook als het andere er maar twee heeft. Op elke plek met een derde groep begint een nieuwe tak.</p>
<p>Waarom ontleedt een netwerk in plaats van te smelten? Om het vloeibaar te maken moet je atoombindingen breken. Dan is het de stof niet meer.</p>`,
    meer: `<p>Tussen de twee uitersten zit rubber. Natuurrubber bestaat uit losse, sterk gekrulde ketens. Het is plakkerig en rekt blijvend uit. Verhit je het met een beetje zwavel, dan komen er hier en daar dwarsverbindingen. De ketens kunnen nog strekken, maar worden teruggetrokken. Zo ontstaat elastisch rubber voor banden. Met heel veel zwavel wordt het keihard.</p>
<p>Voor recycling maakt het veel uit. Een thermoplast kun je omsmelten. Een thermoharder kun je hooguit vermalen en als vulstof gebruiken.</p>`,
    voorkennis: [{ naar: '../materialen/index.html', tekst: 'Materialen', waarom: 'Daar zie je hoe de bouw van een kunststof de eigenschappen bepaalt.' }]
  },
  'p-eiwitten': {
    snap: `<p>Zes mensen staan op een rij en geven elkaar een hand. Er zijn dan vijf plekken waar handen elkaar vasthouden. Aan de twee uiteinden is een hand vrij. Zo werkt het ook met aminozuren.</p>
<p>In de keten vind je steeds hetzelfde patroon:</p>
<p class="uh-som">–NH–CHR–CO–NH–CHR–CO–</p>
<p>Alleen de R verschilt. Bij leucine is R –CH₂–CH(CH₃)₂. Bij fenylalanine is R –CH₂–C₆H₅. De R doet niet mee aan de peptidebinding. Hij hangt aan de keten.</p>
<p>Links is een NH₂ over, rechts een COOH.</p>`,
    meer: `<p>Je lichaam gebruikt twintig soorten aminozuren. Voor een keten van 100 aminozuren kun je op elke plek uit twintig kiezen. Dat geeft 20¹⁰⁰ mogelijke volgordes, een getal met 131 cijfers. Daarvan komt maar een heel klein deel in de natuur voor.</p>
<p>De peptidebinding is een beetje stijf. De C=O en de N–H liggen in één plat vlak en kunnen niet vrij draaien. De keten kan alleen draaien bij de C met de zijgroep. Dat beperkt hoe een eiwit zich kan vouwen. Daardoor ontstaan vaste vormen, zoals de spiraal.</p>`,
    voorkennis: [{ stap: 'p-polyamide', tekst: 'Stap: Polyamiden', waarom: 'De peptidebinding is dezelfde amidebinding.' }]
  },
  'p-afbreken': {
    snap: `<p>Hydrolyse is koppelen, maar dan achteruit. Bij het koppelen ging er water uit. Nu moet er water in.</p>
<p>Knip het water in H en OH. Een voorbeeld met leucine en fenylalanine:</p>
<ol><li>Zoek –CO–NH–.</li><li>Knip tussen de C en de N.</li><li>De C=O krijgt de <b>OH</b>: daar staat weer COOH.</li><li>De N krijgt de <b>H</b>: daar staat weer NH₂.</li></ol>
<p>Per binding die je knipt, is één H₂O nodig.</p>
<p>Waarom lukt dat niet bij polyetheen? In die hoofdketen zitten alleen C–C-bindingen. Er is geen groep waar water kan aangrijpen.</p>`,
    meer: `<p>Ook PET heeft esterbindingen, en toch ligt een petfles jaren in zee. De ketens liggen dicht op elkaar en bevatten stijve benzeenringen. Water komt er nauwelijks tussen. Dat een binding gehydrolyseerd <i>kan</i> worden, zegt dus nog niet hoe snel het gaat.</p>
<p>In 2016 beschreven Japanse onderzoekers een bacterie die op PET groeit. Ze vonden hem bij een bedrijf dat flessen recyclet. De bacterie maakt enzymen die de esterbindingen knippen. Verbeterde versies van zulke enzymen maken uit oude flessen weer monomeren. Daarmee kun je nieuw PET maken van dezelfde kwaliteit.</p>`,
    voorkennis: [{ stap: 'p-eiwitten', tekst: 'Stap: Eiwitten', waarom: 'Daar zie je de binding die hier wordt geknipt.' }]
  },

  vervolg: [
    { naar: '../biochemie/index.html', tekst: 'Chemie van het leven', waarom: 'Daar zie je dezelfde reacties bij vetten, suikers en eiwitten.' },
    { naar: '../materialen/index.html', tekst: 'Materialen', waarom: 'Daar kijk je naar de eigenschappen van kunststoffen.' },
    { naar: '../enzymen/index.html', tekst: 'Enzymen', waarom: 'Daar leer je hoe een enzym een binding knipt.' }
  ]
};
