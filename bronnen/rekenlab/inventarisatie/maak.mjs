// Actuele codekoppelingen; de ontwerpcatalogus blijft ongewijzigd en niet actief.
import fs from 'node:fs';import path from 'node:path';import {fileURLToPath} from 'node:url';import {execFileSync} from 'node:child_process';
import {skills} from '../../../site/wiskunde/rekenlab/skills.mjs';import {generatorVersion} from '../../../site/wiskunde/rekenlab/versions.mjs';
import {heeftVakuitleg} from '../../../site/wiskunde/rekenlab/uitleg/index.mjs';
import {hergebruik} from './hergebruik.mjs';

// De actieve oefening raakt het doel. De bestaande opmerking beschrijft
// aanvullend strategie-, taal- of representatiebewijs en blijft bij evidence staan.
const oefenrouteGereed = new Set([
 'rk.g.002','rk.g.005','rk.g.008','rk.g.012','rk.g.013','rk.g.022','rk.g.023',
 'rk.g.026','rk.g.033','rk.g.034','rk.g.039','rk.g.042','rk.g.044','rk.g.045','rk.g.046',
 'rk.v.001','rk.v.005','rk.v.025',
]);

const verdiepteDoelen = {
 'rk.m.028':'Relaties tussen resthoeken bij driehoeken, een rechte lijn en een volle draai. Op de rechte lijn telt vanaf tier 4 een bekende hoek mee en op tier 5 ook een decimaal verschil.',
 'rk.m.038':'Drie verhoudingen herkennen en uit lengtes berekenen. Op tier 5 kan combineren van mm en cm nodig zijn. Zijden en hoeken terugrekenen hebben eigen vormen.',
 'rk.v.022':'Schaal een recept of gebruik een deel-deelverhouding. Bij mengen komt op tier 4 de totale hoeveelheid in liters en volgt op tier 5 het geheel uit één ingrediënt.',
 'rk.g.028':'De corrector toetst de waarde, de volledig vereenvoudigde vorm en de gemeenschappelijke deler van een voorstel. Op de hoogste tier toetst hij ook de keuze van een gelijkwaardig voorstel.',
 'rk.m.029':'Herkennen en berekenen van straal en diameter, twee cirkels vergelijken in dezelfde eenheid en het verschil tussen de diameters bepalen.',
};
const kwaliteitstest = 'bronnen/rekenlab/tests/kwaliteitsronde.test.mjs';

const round4sPr = 700;
const round4uPr = 762;
const round4vPr = 778;
const root=fileURLToPath(new URL('../../../',import.meta.url));
const catalog=JSON.parse(fs.readFileSync(path.join(root,'overdracht/rekenlab-vaardighedenbank-ontwerp/vaardigheden.json'))).skills;
const files=execFileSync('rg',['--files','bronnen/rekenlab','site/wiskunde/rekenlab'],{cwd:root,encoding:'utf8'}).trim().split('\n').sort();
const legacyGaps={
 'rk.g.010':'Tafel/contextuitkomst bewijst geen vertaling van rechthoekige ordening.',
 'rk.g.011':'Correctheid van tafelantwoord meet geen memoriseren of automatiseringssnelheid.',
 'rk.g.012':'a.mul beperkt zich tot tafelnetwerk; producten buiten tafelgebied ontbreken.',
 'rk.g.013':'a.divide toetst quotiënt, niet beide betekenissen verdelen/groeperen afzonderlijk.',
 'rk.g.014':'a.divide bevat geen brede deelprocedure buiten tafelgebied.',
 'rk.g.015':'Beide factorposities beschikbaar; geen strategie- of procedurebewijs.',
 'rk.g.016':'Exact q/r-contract beschikbaar voor positieve gehele delers; geen brede contextclaim.',
 'rk.g.017':'Contexten rest/capaciteit beschikbaar; volledige variatie van restbetekenissen niet bewezen.',
 'rk.g.019':'Begrensde product-/haakjesstructuren; geen volledige catalogusdekking.',
 'rk.g.020':'Numerieke contextuitkomst maakt zelfstandige modelkeuze niet apart observeerbaar.',
 'rk.g.021':'Enkelvoudige a.context-uitkomst bewijst geen zelfgekozen meerstappenplan.',
 'rk.g.024':'Strookmodel geeft gelijke delen vooraf; kiezen van het geheel is beperkt.',
 'rk.g.026':'b.recognize herkent waarden boven één; beide omzettingsrichtingen niet zelfstandig bevraagd.',
 'rk.g.027':'Componenten en voorgeschreven noemer beschikbaar, zonder volledige curriculumclaim.',
 'rk.g.028':'Waarde en irreducibele notatie gecontroleerd; geen waargenomen factorstrategie.',
 'rk.g.029':'Vier vergelijkingsstructuren; geen strategieclaim uit eindantwoord.',
 'rk.g.030':'Ordening beschikbaar; expliciete gelijke-waardencontracten vragen aanvulling.',
 'rk.g.031':'Optellen/aftrekken beschikbaar met niet-negatieve uitkomsten; geen waargenomen eenheidsbegrip.',
 'rk.g.032':'Begrensde positieve breukbewerkingen; geen algemene getekende breukalgebra.',
 'rk.v.006':'b.quantity berekent een deel; discrete/continue betekenis niet volledig apart getoetst.',
 'rk.b.001':'Begrensde tabellen; onregelmatige meetdatasets en eenheidsinterpretatie niet volledig getoetst.',
 'rk.b.002':'Verschil/extremum beschikbaar; conclusiebereik vraagt aanvullende vormen.',
 'rk.b.004':'Lineaire regelmatige tabellen; regelrechtvaardiging niet zelfstandig geobserveerd.',
 'rk.b.005':'Assen worden aangeboden/gevalideerd bij grafiek; schaalinterpreteren niet altijd primair.',
 'rk.b.007':'Punten plaatsen beschikbaar; grafiekbewijs wordt niet naar dit ID overgedragen.',
 'rk.b.008':'Alleen lineaire formules; catalogus beschrijft ruimer gegeven formules.',
 'rk.b.009':'c.fill vult tabel aan maar vraagt geen zelfstandige formuleproductie.',
 'rk.b.010':'Lineaire grafiekcomponenten beschikbaar; geen automatische centrale-ID-credit.',
 'rk.b.011':'Alleen lineaire grafiek; extrema bij niet-lineaire vormen ontbreken.',
 'rk.b.012':'Alleen lineair; periodiek gedrag ontbreekt (eerder fase38 F02).',
 'rk.b.013':'Lineaire waarde/verandering; geen volledige algemene intervalinterpretatie.'
};
const activeGaps={
 'rk.g.002':'Getalnaam kiezen is geen vrije spellingproductie.',
 'rk.g.005':'Aflezen en ontbrekend label; niet iedere vorm vraagt zelfstandig plaatsen.',
 'rk.g.008':'Eindantwoord observeert geen gekozen optelstrategie.',
 'rk.g.039':'Exacte som/verschil; uitlijnen van plaatswaarden niet waarneembaar uit eindantwoord.',
 'rk.g.040':'Exact product; orde-van-groottecontrole niet altijd zelfstandig bevraagd.',
 'rk.g.042':'Schalen numeriek getoetst; zelf plaatswaarde-effect verklaren niet automatisch beoordeeld.',
 'rk.v.001':'Begrensde verhoudingsinterpretatie; vrije toelichting vraagt docent.',
 'rk.v.005':'Getalscriteria; vrije contextrechtvaardiging niet automatisch beoordeeld.',
 'rk.v.025':'Prijs/tariefvormen; overige samengestelde grootheden niet uitputtend.'
};
const candidates={
 'rk.g.018':['bronnen/rekenlab/optellen-aftrekken/rk-g-008-optellen.mjs','Voorgeschreven compensatie/herordening in g008-handig en g039-handig; herbruikbare overlap, geen zelfstandig eigenschappenbewijs of centrale credit.'],
 'rk.g.050':['bronnen/rekenlab/bouwronde2b/rk-g-040.mjs','Herbruikbare grootte-/afrondhulp; estimate rondt het exacte product af en bewijst geen schatting vóór exacte uitvoering.'],
 'rk.m.001':['bronnen/rekenlab/bouwronde4g/index.mjs','4G T1–T3 en 4I T4/T5. Vrijgave vraagt zelfstandig leerlingbewijs voor de keuze van grootheid en eenheid en gekoppelde docentbeoordeling van het open meetplan. Zie #584.'],
 'rk.m.002':['bronnen/rekenlab/schatten-prototype/tasks.mjs','Open schattingen vereisen docentbeoordeling; geen automatische schattingsbeheersing.'],
 'rk.m.008':['bronnen/rekenlab/bouwronde4h/meetprecisie.mjs','T1-overlap uit .010; afzonderlijke .008-generator ontbreekt, geen dubbele credit.'],
 'rk.m.010':['bronnen/rekenlab/bouwronde4h/index.mjs','Bron-GO ontwerp-4h-2; productie-integratie en G2/G3-bewijsbeleid ontbreken.']
};
const fourL={
 'rk.g.012':'Plaatswaardedelen en product; zelfstandig kiezen en verantwoorden van een strategie ontbreekt.',
 'rk.g.014':'Exacte deeluitkomst bij gegeven structuur; geen zelfstandige keuze van deelprocedure.',
 'rk.g.022':'Delers en veelvouden binnen afgebakende vormen; geen vrije redenering over deelbaarheid.',
 'rk.g.023':'Ggd en kgv, ook bij onderling prieme getallen; geen bewijs voor de gebruikte methode.',
 'rk.g.026':'Breuk en gemengd getal in beide richtingen, met vereiste notatie; geen vrije modeltoelichting.',
 'rk.g.033':'Breuk maal geheel als herhaald nemen; geen zelfstandig gekozen herhaalmodel of schaalfactor.',
 'rk.g.034':'Exact breukproduct en expliciet gevraagde onderdelen; geen vrije uitleg van de vermenigvuldiging.',
 'rk.g.035':'Exact breukquotiënt en omkeerfactor; geen zelfstandig gekozen model voor breukdeling.'
};
const fourM={
 'rk.g.010':'Rechthoeken lezen en uit factoren of totalen reconstrueren; uitsluitend de bevraagde velden, zonder vrije constructie of strategiebewijs.',
 'rk.g.013':'Groepsgrootte en aantal groepen afzonderlijk, steeds met uitkomst én betekenis; geen bewijs voor vrije modelkeuze of delen met rest.',
 'rk.g.044':'Positie, ordening, tegengetal en afstand; tekstalternatief bewijst tellen vanaf een ijkpunt maar geen visueel aflezen.',
 'rk.g.045':'Getekende sommen, temperatuurverandering en ontbrekend getal; een uitkomst toont geen gekozen strategie.',
 'rk.g.046':'Exacte producten en quotiënten met tekens en nul; geen afzonderlijk bewijs voor een gekozen tekenredenering.'
};
const selected=[];
const round4v={
 'rk.g.010':['a','Rechthoek of gelijke groepen die reageren op leerlinginvoer','Twee gekozen bouwmaten plus product en soms uitbreiding','De eerdere leesvormen blijven werken. De leerling bouwt ook zelf de rechthoek en gelijke groepen.'],
 'rk.v.023':['a','Aanbiedingentabel met kenmerken en aantalsvoorwaarde','Twee eenheidsprijzen en vergelijking, met voorwaarde waar die geldt','De prijzen staan op gelijke hoeveelheid en zijn exact.'],
 'rk.m.023':['a','Bon in euro en cent met aangekondigde afrondingsregel','Betaling uitsplitsen of wisselgeld en eventuele afronding berekenen','De corrector beoordeelt de gevraagde centen en de afronding apart.'],
 'rk.b.028':['a','Ongeordende waarnemingen in een tabel','Bepalende middelste waarden en mediaan of alle modi','Ook twee modi en geen modus komen afzonderlijk aan bod.'],
 'rk.g.014':['b','Deeltal en deler uit de 4J-maker','Gekozen splitsing of passend veelvoud met deelstappen en einduitkomst','De eerdere deelvormen blijven werken. Een juist quotiënt zonder de gevraagde deelstappen is onvoldoende.'],
 'rk.v.020':['b','Gedraaide of gespiegelde driehoeken met gemarkeerde zijden','Overeenkomstige zijde, schaalfactor of ontbrekende lengte','De terugrekening en de juiste koppeling leveren eigen bewijs.'],
 'rk.m.033':['b','Kaart met route, plaatsen en een draaiende noordpijl','Bestemming en afstand of kortste geldige route en afstand','De route volgt de kaartoriëntatie en moet de bestemming bereiken.'],
 'rk.b.006':['b','Assen met streepjes en punten P en Q','Geordende paren of aparte x- en y-waarden','De corrector toetst volgorde en tekens ook bij halve waarden.'],
};
const round4u={
 'rk.g.019':['a','Twee uitdrukkingen met of zonder haakjes','Eerste bewerking of vergelijking plus tussen- en einduitkomsten','De gekozen eerste stap en de tussenuitkomst tellen apart mee.'],
 'rk.g.020':['a','Kort verhaal en afzonderlijke keuze uit passende modellen','Bewerking of verhaal, getal en eenheid','Som, verschil, product, verdelen en groeperen krijgen eigen signalen.'],
 'rk.v.022':['a','Recepttabel en deel-deeltabel','Factor of aantal delen plus beide hoeveelheden','Beide ingrediënten worden apart beoordeeld.'],
 'rk.b.001':['a','Niet-regelmatige metingen met rij- en kolomkoppen','Afgelezen waarde of tijdstip en eenheid','Tabelpositie en eenheid moeten beide kloppen.'],
 'rk.m.032':['b','Kubusnetten en blokkenbeeld bij een bouwplan','Keuze van een kubusnet of door de leerling gebouwde stapelhoogten','Rotatie, spiegeling en volgorde van opties tellen niet als nieuwe inhoud.'],
 'rk.b.032':['b','Draai- en uitbetalingstabellen','Verwacht aantal of gewogen bijdragen en opbrengst','De leerling onderscheidt ook een verwachting van een garantie.'],
 'rk.b.039':['b','Tabel met getelde antwoorden en beschreven groep','Getelde groep, aantal, of passende begrensde conclusie','Het bewijs geldt voor de beschreven groep en de getelde antwoorden.'],
};
const round4t={
 'rk.g.001': ['a','Telrooster met vormafleiders en bediende verzamelingen','Open aantal of actief vastgelegde verzameling','Tellen en een verzameling samenstellen. Nul moet expliciet worden gegeven.'],
 'rk.g.018': ['a','Twee uitdrukkingen naast elkaar','Ontbrekend getal en regel of verwisselingsbesluit','Verwisselen, groeperen en verdelen worden afzonderlijk gevraagd.'],
 'rk.g.050': ['a','Getoonde bewerking en keuze uit ronde berekeningen','Twee benaderingen en schatting of orde van grootte','De benaderingen en de bijbehorende grootte worden gecontroleerd zonder eerst een exact product te vragen.'],
 'rk.v.006': ['a','Breukstrook met gelijke delen voor losse en doorlopende hoeveelheden','Eén deel, gewenste deelhoeveelheid en eenheid','Eenheidsbreuk en meerdere delen worden in discrete en continue contexten gevraagd.'],
 'rk.m.018': ['b','3D-projectie, dwarsdoorsnede en twee blokmodellen','Doorsnede, inhoud, voorwaarde of twee deelinhouden en bewerking','Doorsnede maal loodrechte lengte, met aparte bewijsvelden voor formulevoorwaarde, optellen en aftrekken.'],
 'rk.m.031': ['b','Bouwplan, voorbeeldprojecties en gemarkeerde kijkkolom','Aanzicht of eerste zichtbare rij en verborgen blokjes','Voor-, zij- en bovenaanzicht en de aangeduide kijklijn hebben afzonderlijk bewijs.'],
 'rk.b.005': ['b','Meetgrafiek op twee schalen en een assenstelsel met instelbare schaal','Asgrootheden, eenheden, asstappen, tussenwaarden en schaalkeuze','De corrector toetst grootheden en eenheden per as, aflezen tussen streepjes en het effect van een tweede schaal (#585). De schaalkeuze toetst ook of het gekozen bereik volstaat.'],
 'rk.b.031': ['b','Uitkomstenlijst en tabel van twee worpen','Gunstige en alle uitkomsten, exacte breuk en verantwoording','Gelijke kansen per uitkomst, met een eerlijke dobbelsteen of een gelijkkansig kaartmodel.'],
};
const round4s={
 'rk.m.020': ['a','Analoge SVG-klok met gekoppelde wijzers en een tekstalternatief','Open uu:mm-invoer en bediende wijzerstand','Aflezen en instellen hebben eigen bewijs; een beschrijving van de te lezen wijzers telt als hulp.'],
 'rk.m.022': ['a','Kalenders en dienstregelingen met tabelkoppen','Datumonderdelen, weekdag, rit en indien van toepassing wachttijd','Kalenderlezen, rit kiezen en wachttijd bepalen; geen wachttijdbewijs als geen rit past.'],
 'rk.m.013': ['a','Schaalvast SVG met grondlijn, haakse markering en loodrechte lijn','Hoogtekeuze, exacte oppervlakte, vierkante eenheid en vanaf tier 3 de hoogtemaat','Hoogte herkennen en apart oppervlakte berekenen voor driehoek en parallellogram, ook bij een hoogte buiten de driehoek.'],
 'rk.m.014': ['a','Schaalvast rooster met interactieve keuze van deelvlakken','Indeling, twee deeloppervlakten, totaal en eenheid','Twee geldige ontledingen en aanvullen met een uitsparing, elk met afzonderlijke deeloppervlakten.'],
 'rk.m.017': ['b','Isometrische stapeling, lagenbediening en beschrijving per rij','Drie afmetingen, inhoud, kubieke eenheid, omzetting of ontbrekende maat','Blokjes tellen, inhoud berekenen, omzetten en een maat terugrekenen hebben eigen bewijs.'],
 'rk.v.019': ['b','Kaartfragment met schaalbalk en meetpunten','Exacte afstand, eenheid en keuze van de oppervlaktefactor','Beide richtingen, schaalbalk gebruiken en de factor voor oppervlakte onderscheiden.'],
 'rk.m.030': ['b','Draaibare SVG-projecties met gestreepte verborgen ribben en teksthulp','Figuurnaam, aantallen eigenschappen en hiërarchische categorieën','Herkennen, eigenschappen en inclusief classificeren leveren eigen bewijs. Een beschrijving met de eigenschappen telt als hulp.'],
 'rk.b.030': ['b','Gelijkkansige fiches, toegankelijke lijst en kanslijn','Kanswoord, breuk, kommagetal, percentage en gelijkwaardige notatie','Duiden, kans als breuk en de gevraagde exacte notaties; de vergelijkvraag gebruikt een andere kans.'],
};
const round4q={
 'rk.b.003':[null,'Turven, categorieën, frequenties en totalen controleren. Ingevoerde turven geven bewijs voor de telling.'],
 'rk.b.020':[null,'Pictogrammen tellen, legenda toepassen en aantallen vergelijken, inclusief precies gedefinieerde halve symbolen.'],
 'rk.b.021':[null,'Aflezen, nulbasis en schaallabels beoordelen en alle staven op een gegeven raster plaatsen. Zelf assen tekenen en een vrije schaal maken vallen buiten het broncontract.'],
 'rk.b.026':[null,'Exact gemiddelde en gevraagde tussenresultaten; wegen, een ontbrekende waarde bepalen en betekenis uit gegeven opties kiezen.']
};
for(const id of Object.keys(round4q))candidates[id]=[
 `bronnen/rekenlab/bouwronde4q/${id.replaceAll('.','-')}.mjs`,
 'Zelfstandige bronmaker voor 4Q. Productie-integratie en beoordeling volgen afzonderlijk.'
];
const meetkundePakketten = {
 a:['rk.m.009','rk.m.015','rk.m.016','rk.m.019','rk.m.024'],
 b:['rk.m.027','rk.m.028','rk.m.029','rk.m.039'],
};
const ruimtePakketten = {
 a:['rk.m.034','rk.m.035','rk.m.036','rk.m.042'],
 b:['rk.m.037','rk.m.038','rk.m.040','rk.m.041'],
};
const dataPakketten = {
 a:['rk.b.014','rk.b.015','rk.b.016','rk.b.017','rk.b.018','rk.b.019'],
 b:['rk.b.022','rk.b.023','rk.b.024','rk.b.025','rk.b.027','rk.b.029'],
};
const algebraPakketten = {
 a:['rk.b.033','rk.b.034','rk.b.035','rk.b.036'],
 b:['rk.b.037','rk.b.038','rk.b.040'],
};
const manifest={
 ...Object.fromEntries([
  ['rk.m.001','Grootheid en passende eenheid kiezen. Vrije meetplannen krijgen uitsluitend docentfeedback (#584).'],
  ['rk.m.002','Referentiekeuze en grootteorde. Vrije schattingen en toelichting krijgen uitsluitend docentfeedback (#1021).'],
  ['rk.m.008','Aflezing, schaalstap en startwaarde. Geen krediet voor meetprecisie op rk.m.010.']
 ].map(([id,grens])=>[id,[id==='rk.m.008'?'bronnen/rekenlab/bouwronde5d-a/index.mjs':'bronnen/rekenlab/integratie5d/runtime.mjs','bronnen/rekenlab/integratie5d/integration.test.mjs',null,grens]])),
 ...Object.fromEntries(Object.entries(algebraPakketten).flatMap(([pakket,ids])=>ids.map(id=>[
  id,[`bronnen/rekenlab/bouwronde5c-${pakket}/index.mjs`,'bronnen/rekenlab/integratie5c/integration.test.mjs',null,
   'De gevraagde getallen, tussenstap, keuze of modelcomponenten worden gecontroleerd. De toets beoordeelt geen vrije uitwerking.']
 ]))),
 ...Object.fromEntries(Object.entries(dataPakketten).flatMap(([pakket,ids])=>ids.map(id=>[
  id,[`bronnen/rekenlab/bouwronde5b-${pakket}/index.mjs`,'bronnen/rekenlab/integratie5b/integration.test.mjs',null,
   'Aflezen, rekenen en conclusies uit aangeboden opties kiezen. De resultaten gelden voor de getoonde gegevens en het opgegeven domein.']
 ]))),
 ...Object.fromEntries(Object.entries(ruimtePakketten).flatMap(([pakket,ids])=>ids.map(id=>[
  id,[`bronnen/rekenlab/bouwronde5a-${pakket}/index.mjs`,'bronnen/rekenlab/integratie5a/integration.test.mjs',null,
   'Automatische controle van de gevraagde coördinaten, uitkomst of keuze. Vrije redeneringen worden niet beoordeeld.']
 ]))),
 ...Object.fromEntries(Object.entries(meetkundePakketten).flatMap(([pakket,ids])=>ids.map(id=>[
  id,[`bronnen/rekenlab/bouwronde4z-${pakket}/index.mjs`,'bronnen/rekenlab/integratie4z/integration.test.mjs',null,
   'De afgebakende opgavevormen en gevraagde antwoorden zijn automatisch te controleren. Vrije redeneringen worden niet beoordeeld.']
 ]))),
 ...Object.fromEntries(Object.entries(round4u).map(([id,[pakket,,,bewijs]])=>[
  id,[`bronnen/rekenlab/bouwronde4u-${pakket}/${id.replaceAll('.','-')}.mjs`,'bronnen/rekenlab/integratie4u/integration.test.mjs',null,bewijs]
 ])),
 ...Object.fromEntries(Object.entries(round4t).map(([id,[pakket,,,bewijs]])=>[
  id,[`bronnen/rekenlab/bouwronde4t-${pakket}/${id.replaceAll('.','-')}.mjs`,'bronnen/rekenlab/integratie4t/integration.test.mjs',null,bewijs]
 ])),
 ...Object.fromEntries(Object.entries(round4s).map(([id,[pakket,,,bewijs]])=>[
  id,[`bronnen/rekenlab/bouwronde4s-${pakket}/${id.replaceAll('.','-')}.mjs`,'bronnen/rekenlab/integratie4s/integration.test.mjs',null,bewijs]
 ])),
 ...Object.fromEntries(Object.entries(round4q).map(([id,[gap,boundary]])=>[
  id,[candidates[id][0],'bronnen/rekenlab/integratie4q/integration.test.mjs',gap,boundary]
 ])),
 'rk.m.011':['bronnen/rekenlab/bouwronde4p/rk-m-011.mjs','bronnen/rekenlab/integratie4p/integration.test.mjs',null,
  'Buitenrand selecteren en berekenen, met ontbrekende zijden en binnenlijnen. Een juist eindgetal geeft geen selectiebewijs.'],
 'rk.m.012':['bronnen/rekenlab/bouwronde4p/rk-m-012.mjs','bronnen/rekenlab/integratie4p/integration.test.mjs',null,
  'Eenheidsvierkanten, lengte maal breedte en onderscheid tussen rand en vlak. Redenen worden gekozen uit opties.'],
 'rk.m.025':['bronnen/rekenlab/bouwronde4p/rk-m-025.mjs','bronnen/rekenlab/integratie4p/classificatie.test.mjs',null,
  'Herkennen, eigenschappen, classificeren en meerdere passende categorieën leveren afzonderlijk bewijs. De tekst met meetgegevens telt als hulp. Een trapezium heeft minstens één paar evenwijdige overstaande zijden.'],
 'rk.m.026':['bronnen/rekenlab/bouwronde4p/rk-m-026.mjs','bronnen/rekenlab/integratie4p/integration.test.mjs',null,
  'Lijnrelaties en hoektypes in verschillende oriëntaties. De tekst met extra meetgegevens telt als hulp. Hoeken meten of tekenen geeft deze vaardigheid geen bewijs.'],
 'rk.g.025':['bronnen/rekenlab/integratie4o/rk-g-025.mjs','bronnen/rekenlab/integratie4o/integration.test.mjs',null,
  'Zelfstandig een punt plaatsen. De ijkvorm vraagt ook de stap en vanaf tier 3 een gelijkwaardige waarde. Herkennen van een vooraf gemarkeerd punt blijft bij b.recognize en geeft hier geen bewijs.'],
 'rk.v.008':['bronnen/rekenlab/bouwronde4b/rk-v-008.mjs','bronnen/rekenlab/integratie4o/integration.test.mjs',null,
  'Een factor toepassen, zelfstandig bepalen en omkeren leveren eigen bewijs. Deel-van-antwoorden uit b.quantity leveren hier geen bewijs.'],
 'rk.g.024':['bronnen/rekenlab/bouwronde4n/rk-g-024.mjs','bronnen/rekenlab/integratie4n/integration.test.mjs',null],
 'rk.g.054':['bronnen/rekenlab/bouwronde4n/rk-g-054.mjs','bronnen/rekenlab/integratie4n/integration.test.mjs',null],
 'rk.g.043':['bronnen/rekenlab/bouwronde2b/rk-g-043.mjs','bronnen/rekenlab/integratie4n/integration.test.mjs',null],
 'rk.v.010':['bronnen/rekenlab/bouwronde4c/rk-v-010.mjs','bronnen/rekenlab/integratie4n/integration.test.mjs',null],
 'rk.m.010':['site/wiskunde/rekenlab/meetprecisie/runtime.mjs','bronnen/rekenlab/meetprecisie-integratie/integration.test.mjs',
 'Instrumentprecisie en afrondintervallen in de vrijgegeven schaalvormen; open schattingen en vrije rechtvaardiging blijven buiten het bewijs.'],
 ...Object.fromEntries(Object.entries(fourL).map(([id,gap])=>[id,['site/wiskunde/rekenlab/rekenen4j/runtime.mjs','bronnen/rekenlab/integratie4l/integration.test.mjs',gap]])),
 ...Object.fromEntries(Object.entries(fourM).map(([id,gap])=>[id,['site/wiskunde/rekenlab/rekenen4m/runtime.mjs','bronnen/rekenlab/integratie4m/integration.test.mjs',gap]])),
 ...Object.fromEntries(Object.entries(round4v).map(([id,[pakket,,,bewijs]])=>[
  id,[`bronnen/rekenlab/bouwronde4v-${pakket}/${id.replaceAll('.','-')}.mjs`,'bronnen/rekenlab/integratie4v/integration.test.mjs',null,bewijs]
 ])),
};
for(const id of Object.keys(fourM))candidates[id]=['bronnen/rekenlab/bouwronde4m/index.mjs','4M-bronvormen. Zelfstandige runtimevrijgave ontbreekt.'];
const sourceFor=id=>{const stem=id.replaceAll('.','-');return files.find(p=>p.endsWith('/'+stem+'.mjs')&&!p.includes('/browser/'))??files.find(p=>p.includes('/'+stem+'-')&&p.endsWith('.mjs')&&!p.includes('/browser/'))??'site/wiskunde/rekenlab/generators-v2.mjs';};
const testsFor=source=>{if(source==='bronnen/rekenlab/bouwronde4m/index.mjs')return ['bronnen/rekenlab/bouwronde4m/bron.test.mjs'];const folder=source.slice(0,source.lastIndexOf('/'));const own=files.filter(p=>p.startsWith(folder+'/tests/')&&p.endsWith('.test.mjs'));return own.length?own:source.includes('generators-v2')?['bronnen/rekenlab/tests/g2-regressions.test.mjs']:['bronnen/rekenlab/tests/model.test.mjs'];};
const dependents=id=>catalog.filter(s=>s.prerequisites.some(p=>p.skillId===id&&p.kind==='necessary')).length;
const rows=catalog.map(s=>{
 const active=Object.hasOwn(skills,s.id),legacy=s.legacySkillIds.filter(id=>Object.hasOwn(skills,id)),candidate=candidates[s.id],binding=manifest[s.id];
 const source=active?(binding?.[0]??sourceFor(s.id)):legacy.length?'site/wiskunde/rekenlab/generators-v2.mjs':candidate?.[0]??null;
 const gap=active?(binding?.[2]??activeGaps[s.id]??null):legacyGaps[s.id]??candidate?.[1]??'Geen zelfstandige generator voor dit ontwerpdoel aangetroffen.';
 const reuse=hergebruik[s.id];
 if(reuse?.ids.some(id=>!Object.hasOwn(skills,id)))throw Error('Onbekende oefenroute voor '+s.id);
 const activeRuntimeIds=active?[s.id]:reuse?.ids??legacy;
 // Elke actieve route gebruikt de gedeelde hint, antwoordfeedback,
 // Vrij proberen en reeksen met munten. Houd een inhoudelijk tekort apart.
 const verdieping=verdiepteDoelen[s.id];
 const practiceReady=Boolean(reuse)||(active&&(!gap||oefenrouteGereed.has(s.id)));
 const explained=activeRuntimeIds.filter(heeftVakuitleg);
 const vakuitleg={
  aanwezig:activeRuntimeIds.length>0&&explained.length===activeRuntimeIds.length,
  runtimeIds:explained
 };
 const fullGoalCovered=practiceReady&&vakuitleg.aanwezig;
 const missing=practiceReady?(vakuitleg.aanwezig?null:'Vakuitleg met voorbeeld ontbreekt.'):gap;
 const status=fullGoalCovered?'af':practiceReady?'wacht_op_uitleg':active?'gedeeltelijk_actief':
  candidate?'bronprototype':legacy.length?'gedeeltelijke_runtimeoverlap':'ontbreekt';
 const teacher=/motiveer|maak een plan|ontwerp|construe|verklaar|onderbouw|beoordeel|redeneer|conclusie|kies hoofdrekenen/i.test(s.description)||['rk.m.001','rk.m.002','rk.g.021','rk.g.051','rk.b.039'].includes(s.id);
 const release=round4v[s.id]??round4u[s.id]??round4t[s.id]??round4s[s.id];
 const ronde=round4v[s.id]?'4v':round4u[s.id]?'4u':round4t[s.id]?'4t':'4s';
 const integrationPr=round4v[s.id]?round4vPr:round4u[s.id]?round4uPr:round4t[s.id]?706:round4sPr;
 const sourcePr=release?{ '4s':{a:696,b:697}, '4t':{a:701,b:702}, '4u':{a:704,b:705}, '4v':{a:708,b:709} }[ronde][release[0]]:null;
 const visual=s.answerKinds.some(x=>['graph','coordinates'].includes(x))||/getallenlijn|diagram|aanzicht|uitslag|spiegel|hoek|figuur|graaf|grafiek|klok/i.test(s.label);
 const score=(s.domain==='Getallen'?30:s.domain==='Verhoudingen'?24:12)+Math.min(dependents(s.id),8)*4+(active?0:20)+(legacy.length?12:0)-(teacher?12:0)-(visual?8:0);
 return {id:s.id,label:s.label,domain:s.domain,learningGoal:s.description,schoolPlacement:{profile:s.placementProfile,status:s.placementStatus},status,workingGenerator:active||legacy.length>0||['rk.m.001','rk.m.002','rk.m.010',...Object.keys(fourM),...Object.keys(round4q)].includes(s.id),practiceReady,vakuitleg,fullGoalCovered,activeRuntimeIds,sourcePrototype:active?null:candidate?.[0]??null,evidence:source?[{source,tests:[...(active&&binding?[binding[1]]:testsFor(source)),...(verdieping?[kwaliteitstest]:[])],boundary:verdieping??reuse?.grens??gap??binding?.[3]??'Vijf tiers en varianten volgens runtimecontract; geen volledige curriculumvalidatie.'},...(!active&&candidate&&candidate[0]!==source?[{source:candidate[0],tests:testsFor(candidate[0]),boundary:candidate[1]}]:[])]:[],missing,answerForm:{catalog:s.answerKinds,implementation:release?.[2]??null},visualisation:{description:release?.[1]??null,needed:!!release||visual},development:{status,pr:release?integrationPr:null,sourcePr,contentAcceptance:release?`bronnen/rekenlab/bouwronde${ronde}-${release[0]}/acceptatiematrix.md`:null,technicalAcceptance:release?`bronnen/rekenlab/integratie${ronde}/acceptatie.md`:null},requiredTaskTypes:s.taskTypes,prerequisites:s.prerequisites,teacherReview:{requiredForStrategyClaim:teacher,automaticBoundary:'Alleen expliciet bevraagde eindantwoorden; geen strategie/proces/memorisatiebewijs.'},referenceLevels:{validatedClaims:[],status:'Geen referentieniveaucertificering uit generatorcode afgeleid; bronankers zijn voorlopige gedeeltelijke relaties.',sourceLinks:s.sourceLinks},dependencies:{technical:visual?['bestaande corrector','passende toegankelijke representatie beoordelen']:['bestaande exacte rekenkern','bestaande antwoordcontrole'],didactic:missing?[missing]:[],candidateFamilies:s.proposedFamilyIds},priority:{score,prerequisiteDependents:dependents(s.id),poVmboRelevance:s.placementProfile,reuse:active?'actieve maker':legacy.length?'gedeeltelijke bestaande maker':'nieuwe maker nodig',newPresentation:visual,riskOfOverclaim:teacher?'hoog':legacy.length?'middel':'afzonderlijk inhoudelijk beoordelen'},selectedForNextRound:selected.includes(s.id)};
});
const {baseline}=JSON.parse(fs.readFileSync(new URL('../historie/v219-baseline.json',import.meta.url)));
const matrix={schemaVersion:2,baseline,generatorVersion,activeSkillCount:Object.keys(skills).length,catalogCount:rows.length,practiceReadyGoalCount:rows.filter(r=>r.practiceReady).length,completedGoalCount:rows.filter(r=>r.fullGoalCovered).length,scope:'Rekenen; ontwerpcatalogus is geen gevalideerde volledige curriculumdekking; legacy-overlap geeft geen ID- of bewijsomzetting.',rows};
const backlog={schemaVersion:2,selection:selected,selectionReason:'Zie #892 voor inhoudelijke pakketten en #887 voor de ontbrekende vakuitleg.',items:rows.filter(r=>!r.fullGoalCovered).sort((a,b)=>b.priority.score-a.priority.score||a.id.localeCompare(b.id)).map(r=>({id:r.id,status:r.status,...r.priority,practiceReady:r.practiceReady,vakuitleg:r.vakuitleg,selectedForNextRound:r.selectedForNextRound,needed:r.missing,dependencies:r.prerequisites.map(p=>p.skillId)}))};
for(const [name,data]of [['dekking.json',matrix],['backlog.json',backlog]]){const target=new URL(name,import.meta.url),text=JSON.stringify(data,null,2)+'\n';if(process.argv.includes('--check')){if(fs.readFileSync(target,'utf8')!==text)throw Error(name+' verouderd');}else fs.writeFileSync(target,text);}
const statuses=Object.fromEntries([...new Set(rows.map(r=>r.status))].map(k=>[k,rows.filter(r=>r.status===k).length]));
const domains=[...new Set(rows.map(r=>r.domain))].map(domain=>{
 const goals=rows.filter(r=>r.domain===domain);
 return `| ${domain} | ${goals.length} | ${goals.filter(r=>r.practiceReady).length} | ${goals.filter(r=>r.vakuitleg.aanwezig).length} | ${goals.filter(r=>r.fullGoalCovered).length} |`;
});
const readme=`# Actuele dekking van Rekenlab

Rekenlab telt **${matrix.activeSkillCount} actieve vaardigheden** bij generator **${generatorVersion}**.
Van de **${rows.length} ontwerpdoelen** hebben er **${matrix.practiceReadyGoalCount}** een oefenroute die aan de huidige criteria voldoet. Er zijn **${matrix.completedGoalCount} doelen af**.
De routekolom telt ontwerpdoelen. Eén doel kan verschillende bestaande routes gebruiken of een route delen met een ander doel.

| Domein | Ontwerpdoelen | Oefenroute gereed | Vakuitleg | Af |
| --- | ---: | ---: | ---: | ---: |
${domains.join('\n')}

| Status per ontwerp-ID | Aantal |
| --- | ---: |
${Object.entries(statuses).map(([status,count])=>`| ${status.replaceAll('_',' ')} | ${count} |`).join('\n')}

Een doel is af als de leerling de vaardigheid kan oefenen met variatie, een hint en foutgerichte feedback,
haar kan gebruiken in Vrij proberen en munten kan verdienen met een reeks. Er is ook vakuitleg met een voorbeeld.
De kwaliteitsronde beoordeelt of hogere tiers een passende extra handeling vragen.
Strategie-bewijs is geen voorwaarde voor deze telling. De bestaande bewijsgrenzen staan per doel in dekking.json.
Overlap levert geen automatische beheersing op een ander ID op.

Zie [de nulmeting en voorbeelden](kwaliteit-oefenen.md), de [generatorfamilies per vaardigheid en tier](generatorfamilies.tsv)
en de [resterende routes per leerjaar](leerjaren.tsv).

Backlog.json houdt de resterende ontwerpdoelen bij. Zie [#886](https://github.com/jtreinders/Oefenlab/issues/886),
[#887](https://github.com/jtreinders/Oefenlab/issues/887) en [#892](https://github.com/jtreinders/Oefenlab/issues/892).
Draai \`node bronnen/rekenlab/inventarisatie/maak.mjs --check\`
voor de reproduceerbaarheidscontrole van de matrix, backlog en deze samenvatting.
`;
const summary=new URL('LEESMIJ.md',import.meta.url);
if(process.argv.includes('--check')){
 if(fs.readFileSync(summary,'utf8')!==readme)throw Error('LEESMIJ.md verouderd');
}else fs.writeFileSync(summary,readme);
console.log(JSON.stringify({catalog:rows.length,active:matrix.activeSkillCount,oefenrouteGereed:matrix.practiceReadyGoalCount,af:matrix.completedGoalCount,statuses,selected}));
