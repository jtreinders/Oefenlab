/* Orbitalen en elektronenconfiguratie — hulpteksten bij de uitlegstappen (uitrol #2275, regels in LABSTIJL.md §7a).
   Sleutel = de vaste stap-ID uit WALK in index.html. `snap` = Ik snap het nog niet, `meer` = Leg me meer uit.
   De knoppen komen uit gedeeld/uitleghulp.js.
   Configuraties van atomen en ionen komen alleen uit de uitleg zelf (Na, Ca, N, Cl, Fe, Cr, Cu, Fe²⁺, Cl⁻) of van
   deeltjes die Oefenen niet vraagt (W, Nb, Pd, P³⁻, Ti⁴⁺): zo verklapt de hulp geen antwoord. */
import { hokjesAnimatie } from './hokjes-vullen.js';

/* Animatie bij de regel van Hund. De bezetting komt uit kern.js van het lab; vastgelegd in bronnen/tests/hokjes-vullen.test.mjs. */
hokjesAnimatie('hokjes-vullen');

export const HULP = {
  'ob-schillen': {
    snap: `<p>Reken de formule 2n² een keer na:</p>
<div class="tabelvak"><table><thead><tr><th>Schil n</th><th>2n²</th></tr></thead><tbody>
<tr><td>1</td><td>2 × 1 = 2</td></tr><tr><td>2</td><td>2 × 4 = 8</td></tr><tr><td>3</td><td>2 × 9 = 18</td></tr><tr><td>4</td><td>2 × 16 = 32</td></tr></tbody></table></div>
<p>Natrium heeft 11 elektronen. Schil 1 neemt er 2, schil 2 neemt er 8, en de laatste komt in schil 3: 2, 8, 1. Dat zie je in het beeld.</p>
<p>Let op het woord <b>maximaal</b>. Schil 3 kan 18 elektronen bevatten, maar is bij veel atomen niet vol voordat schil 4 begint. Waarom dat zo is, zie je pas bij de stap over de vulvolgorde. Het schillenbeeld alleen kan dat niet verklaren.</p>`,
    meer: `<p><b>Waar komt 2n² vandaan?</b> Schil n heeft n² orbitalen, en in elke orbitaal passen twee elektronen. Dat volgt uit de volgende stappen: de kwantumgetallen l en mₗ tellen de orbitalen, de spin geeft de factor twee.</p>
<p><b>Waarom "een tendens"?</b> In een waterstofatoom, met één elektron, hangt de energie alleen van n af: 2s en 2p liggen precies even hoog. Zodra er meer elektronen zijn, stoten die elkaar af en schermen ze de kern voor elkaar af. Dan hangt de energie ook van l af, en kan een subniveau van schil 4 lager liggen dan een subniveau van schil 3.</p>`
  },
  'ob-subniveaus': {
    snap: `<p>Schrijf het voor elke schil uit. l begint altijd bij 0 en stopt bij n − 1. Een schil heeft dus precies n subniveaus.</p>
<div class="tabelvak"><table><thead><tr><th>n</th><th>l kan zijn</th><th>Subniveaus</th></tr></thead><tbody>
<tr><td>1</td><td>0</td><td>1s</td></tr>
<tr><td>2</td><td>0, 1</td><td>2s, 2p</td></tr>
<tr><td>3</td><td>0, 1, 2</td><td>3s, 3p, 3d</td></tr>
<tr><td>4</td><td>0, 1, 2, 3</td><td>4s, 4p, 4d, 4f</td></tr></tbody></table></div>
<p>De naam van een subniveau is het getal n met de letter van l erachter. 3d betekent: n = 3 en l = 2.</p>
<p>Zo zie je ook wat niet bestaat. Voor een p-subniveau is l = 1 nodig, en dat kan pas vanaf n = 2. Een d-subniveau (l = 2) kan pas vanaf n = 3.</p>`,
    meer: `<p><b>Waar komen de letters vandaan?</b> Uit de tijd dat scheikundigen spectraallijnen een naam gaven naar hoe ze eruitzagen: <i>sharp</i>, <i>principal</i>, <i>diffuse</i> en <i>fundamental</i>. Na f gaat het gewoon alfabetisch verder: g, h. In atomen in de grondtoestand zijn die niet bezet.</p>
<p><b>Wat zegt l natuurkundig?</b> l geeft aan hoeveel draai-impuls het elektron om de kern heeft. Bij l = 0 is die nul. Hoe groter l, hoe meer hoekknopen de orbitaal heeft: precies l. Daarom heeft een s-orbitaal geen hoekknoop, een p-orbitaal één (een vlak door de kern) en een d-orbitaal twee.</p>`
  },
  'ob-orbitalen': {
    snap: `<p>Tel de waarden van mₗ gewoon uit. Voor een p-subniveau is l = 1:</p>
<p class="uh-som">mₗ = −1, 0, +1 → drie waarden → drie orbitalen</p>
<p>Voor elke l zijn dat 2l + 1 waarden. In elke orbitaal passen twee elektronen:</p>
<div class="tabelvak"><table><thead><tr><th>Subniveau</th><th>Orbitalen</th><th>Elektronen</th></tr></thead><tbody>
<tr><td>s</td><td>1</td><td>2</td></tr><tr><td>p</td><td>3</td><td>6</td></tr><tr><td>d</td><td>5</td><td>10</td></tr><tr><td>f</td><td>7</td><td>14</td></tr></tbody></table></div>
<p>Controleer het met schil 3. Die heeft 3s, 3p en 3d: 1 + 3 + 5 = 9 orbitalen, dus 18 elektronen. Dat is precies 2n².</p>
<p>Een orbitaal is dus het kleinste vakje: schil → subniveau → orbitaal.</p>`,
    meer: `<p><b>Waarom heet mₗ "magnetisch"?</b> Zonder magneetveld hebben de orbitalen van één subniveau dezelfde energie. Je kunt ze dan niet uit elkaar houden. Zet je het atoom in een magneetveld, dan krijgt elke waarde van mₗ een net iets andere energie.</p>
<p>Dat is te meten. Een spectraallijn die zonder veld één lijn is, splitst in een magneetveld in meerdere lijnen. Dit heet het <b>Zeeman-effect</b>, naar de Nederlandse natuurkundige Pieter Zeeman. Hij kreeg er in 1902 de Nobelprijs voor, samen met Lorentz.</p>
<p>mₗ zegt dus iets over de richting van de orbitaal ten opzichte van een veld.</p>`
  },
  'ob-vormen-sp': {
    snap: `<p>Een orbitaal is geen baan en geen bakje. Het is een <b>kansverdeling</b>: op welke plekken vind je het elektron vaak, en op welke bijna nooit?</p>
<ul><li>Het getekende oppervlak omsluit het gebied waar je het elektron het grootste deel van de tijd vindt. Daarbuiten is de kans klein, maar niet nul.</li>
<li>Een <b>s-orbitaal</b> is in alle richtingen gelijk. De kans hangt alleen af van de afstand tot de kern.</li>
<li>Een <b>p-orbitaal</b> heeft een voorkeursrichting. Tussen de twee lobben, in een vlak door de kern, is de kans nul.</li></ul>
<p>De twee kleuren zijn geen plus- en minlading. Het elektron is overal negatief. De kleur geeft het teken van de golffunctie. Dat teken wordt pas belangrijk als twee orbitalen overlappen: gelijk teken versterkt elkaar, ongelijk teken dooft elkaar uit.</p>`,
    meer: `<p><b>Waarom zijn pₓ en p<sub>y</sub> combinaties?</b> De orbitalen met mₗ = +1 en mₗ = −1 horen bij een elektron dat linksom of rechtsom om de z-as loopt. Hun kansverdeling is een ring rond die as. Zulke orbitalen zijn lastig te tekenen en lastig te gebruiken voor bindingen.</p>
<p>Tel je de twee bij elkaar op, of trek je ze van elkaar af, dan krijg je twee nieuwe orbitalen met lobben langs de x-as en de y-as. Die zijn net zo goed als de oorspronkelijke: dezelfde energie, dezelfde n en l. Scheikundigen werken bijna altijd met deze vorm.</p>
<p><b>Grootte.</b> Een 3p-orbitaal heeft dezelfde vorm als 2p, maar is groter en heeft een extra knoop. Bekijk dat bij de volgende stap.</p>`
  },
  'ob-knopen': {
    snap: `<p>Een knoop is een plek waar de golffunctie door nul gaat: van plus naar min. Precies daar is de kans om het elektron te vinden nul.</p>
<p>Je kunt het aantal knopen altijd uitrekenen:</p>
<p class="uh-som">totaal aantal knopen = n − 1<br>hoekknopen = l<br>radiale knopen = n − l − 1</p>
<p>Voorbeeld: een 4p-orbitaal. n = 4 en l = 1.</p>
<ul><li>Totaal: 4 − 1 = 3 knopen.</li>
<li>Hoekknopen: 1. Dat is het vlak door de kern tussen de twee lobben.</li>
<li>Radiale knopen: 4 − 1 − 1 = 2. Dat zijn twee bolschillen om de kern.</li></ul>
<p>In de doorsnede zie je een bolschil als een lege <b>ring</b> en een knoopvlak als een lege <b>lijn</b>. Kies in Vrij proberen een orbitaal, zet <i>Wolk</i> en <i>Doorsnede</i> aan en tel de knopen na.</p>`,
    meer: `<p><b>Hoe kan het elektron aan beide kanten van een knoop zijn, als het er nooit ís?</b> De vraag gaat uit van een bolletje dat ergens heen reist. Een elektron in een atoom gedraagt zich als een staande golf. Een staande golf heeft plekken die altijd stilstaan, terwijl de golf er aan beide kanten is.</p>
<p><b>Knopen kosten energie.</b> Hoe meer knopen, hoe sterker de golf gekromd is en hoe hoger de energie. Daarom stijgt de energie met n.</p>
<p><b>Waarom ligt 2s lager dan 2p?</b> Een 2s-orbitaal heeft een radiale knoop met daarbinnen een klein stukje kans vlak bij de kern. Daar voelt het elektron de volle kernlading. Een 2p-elektron komt daar niet. In een atoom met meer elektronen ligt 2s daardoor iets lager dan 2p.</p>`,
    voorkennis: [{ naar: '../../natuurkunde/quantummechanicalab.html', tekst: 'Quantummechanica', waarom: 'Daar zie je staande golven van een opgesloten deeltje: meer knopen betekent meer energie.' }]
  },
  'ob-vormen-d': {
    snap: `<p>Je hoeft de vijf vormen niet uit je hoofd te tekenen. Twee dingen zijn genoeg.</p>
<p><b>1. De naam zegt waar de lobben liggen.</b></p>
<ul><li>d<sub>xy</sub>, d<sub>xz</sub>, d<sub>yz</sub>: de lobben liggen <b>tussen</b> de twee assen uit de naam.</li>
<li>d<sub>x²−y²</sub>: de lobben liggen <b>op</b> de x-as en de y-as.</li>
<li>d<sub>z²</sub>: twee lobben op de z-as, met een ring eromheen.</li></ul>
<p><b>2. Voor het tellen zijn het gewoon vijf hokjes.</b> IJzer heeft 3d⁶. De eerste vijf elektronen nemen elk een eigen hokje. Het zesde moet een paar vormen. Er blijven vier hokjes met één elektron: vier ongepaarde elektronen.</p>
<p>Welk hokje bij welke vorm hoort, maakt voor de configuratie niet uit. In een los atoom hebben ze alle vijf dezelfde energie.</p>`,
    meer: `<p>In een los atoom zijn de vijf d-orbitalen gelijk. In een <b>verbinding</b> niet meer, en dan doet de vorm er wel toe.</p>
<p>Rond een metaalion zitten vaak zes buren: op de x-, de y- en de z-as, aan beide kanten. De elektronen van die buren stoten de d-elektronen af. Orbitalen met lobben <b>op</b> de assen (d<sub>x²−y²</sub> en d<sub>z²</sub>) hebben daar het meest last van en krijgen een hogere energie dan de drie met lobben <b>tussen</b> de assen.</p>
<p>Het energieverschil is ongeveer zo groot als de energie van zichtbaar licht. Een elektron kan licht opnemen en naar de hogere groep springen. Daarom zijn veel verbindingen van overgangsmetalen gekleurd.</p>`,
    voorkennis: [{ stap: 'ob-hund', tekst: 'Regel van Hund', waarom: 'Daar zie je waarom elektronen eerst elk een eigen hokje nemen.' }]
  },
  'ob-spin': {
    snap: `<p>Volg de redenering in drie stappen.</p>
<ol><li>Een orbitaal legt drie kwantumgetallen vast: n, l en mₗ. Voor de 1s-orbitaal is dat (1, 0, 0).</li>
<li>Voor het vierde getal, mₛ, zijn er maar twee waarden: +½ en −½.</li>
<li>Geen twee elektronen mogen dezelfde vier getallen hebben. In één orbitaal kunnen ze alleen in mₛ verschillen. Dat kan maar op twee manieren.</li></ol>
<p>Helium in het beeld: het ene elektron is (1, 0, 0, +½), het andere (1, 0, 0, −½). Een derde elektron zou één van die twee rijtjes moeten herhalen. Dat mag niet. Het moet dus naar een andere orbitaal.</p>
<p>De pijltjes ↑ en ↓ in een hokje zijn niets anders dan mₛ = +½ en −½.</p>`,
    meer: `<p><b>Spin is geen echt draaien.</b> De naam komt van het beeld van een tolletje, maar een elektron is geen bolletje dat ronddraait. Spin is een eigenschap die het elektron gewoon heeft, net als lading. Het elektron gedraagt zich daardoor als een heel klein magneetje.</p>
<p><b>Het bewijs.</b> Stern en Gerlach schoten in 1922 zilveratomen door een ongelijkmatig magneetveld. De bundel waaierde niet uit, maar splitste in precies <b>twee</b> bundels. Er zijn dus maar twee standen.</p>
<p><b>Paren en magnetisme.</b> Twee elektronen in één orbitaal hebben tegengestelde spin: hun magneetjes heffen elkaar op. Alleen ongepaarde elektronen maken een stof magnetisch.</p>
<p>Ook atoomkernen hebben spin. Daar maakt NMR gebruik van.</p>`
  },
  'ob-vulvolgorde': {
    snap: `<p>Reken n + l uit voor elk subniveau dat je wilt vergelijken. s telt als 0, p als 1, d als 2, f als 3.</p>
<div class="tabelvak"><table><thead><tr><th>Subniveau</th><th>n + l</th></tr></thead><tbody>
<tr><td>2p</td><td>2 + 1 = 3</td></tr><tr><td>3s</td><td>3 + 0 = 3</td></tr><tr><td>3p</td><td>3 + 1 = 4</td></tr><tr><td>4s</td><td>4 + 0 = 4</td></tr><tr><td>3d</td><td>3 + 2 = 5</td></tr></tbody></table></div>
<ul><li>2p en 3s hebben allebei 3. Dan wint de laagste n: eerst 2p, dan 3s.</li>
<li>3p en 4s hebben allebei 4: eerst 3p, dan 4s.</li>
<li>3d heeft 5 en komt dus ná 4s.</li></ul>
<p>Calcium heeft 20 elektronen. Na 3p⁶ zijn er 18 geplaatst. De laatste twee gaan volgens de regel naar 4s, niet naar 3d.</p>
<p>De hele volgorde staat onder de uitleg, bij <i>Vulvolgorde</i>.</p>`,
    meer: `<p><b>Waarom ligt 4s lager dan 3d?</b> Een 4s-orbitaal heeft radiale knopen, met daarbinnen kleine stukjes kans dicht bij de kern. Een 4s-elektron dringt dus af en toe door de binnenste elektronen heen en voelt daar bijna de volle kernlading. Een 3d-elektron komt nooit zo dicht bij de kern. De binnenste elektronen schermen de kern voor 3d bijna helemaal af.</p>
<p><b>Het blijft niet zo.</b> Zodra er elektronen in 3d zitten, verandert de volgorde. Vanaf scandium ligt 3d lager dan 4s. Dat verklaart iets wat anders vreemd lijkt: bij het maken van een positief ion gaan de 4s-elektronen er als eerste af.</p>
<p>De n + l-regel is dus een hulpmiddel om configuraties op te schrijven. Het is geen natuurwet.</p>`,
    voorkennis: [{ stap: 'ob-subniveaus', tekst: 'Subniveaus: l', waarom: 'Daar staat welk getal l bij de letters s, p, d en f hoort.' }]
  },
  'ob-hund': {
    snap: `<p>Elektronen stoten elkaar af. Twee elektronen in hetzelfde hokje zitten dicht op elkaar. Dat kost energie. Zolang er een leeg hokje met dezelfde energie is, nemen ze dat.</p>
<div data-uh-anim="hokjes-vullen"></div>
<p>Zo pas je de regel toe:</p>
<ol><li>Zet in elk hokje van het subniveau één pijl omhoog, van links naar rechts.</li>
<li>Zijn alle hokjes bezet en heb je nog elektronen over? Ga dan opnieuw van links naar rechts en zet er een pijl omlaag bij.</li>
<li>Tel de hokjes met maar één pijl. Dat zijn de ongepaarde elektronen.</li></ol>
<p>Stikstof heeft 2p³: drie hokjes, drie elektronen, in elk hokje één. Er is nog geen enkel paar.</p>`,
    meer: `<p><b>Waarom dezelfde spin?</b> Dat volgt niet uit afstoting alleen. Twee elektronen met dezelfde spin kunnen volgens Pauli nooit op dezelfde plek zijn. Ze blijven daardoor vanzelf wat verder uit elkaar dan twee elektronen met tegengestelde spin. Minder afstoting betekent een lagere energie. Dit heet de <b>uitwisselingsenergie</b>.</p>
<p><b>Wat merk je ervan?</b> Ongepaarde elektronen maken een atoom een klein magneetje. Een stof met ongepaarde elektronen wordt een magneetveld in getrokken: ze is <b>paramagnetisch</b>. Zijn alle elektronen gepaard, dan wordt de stof heel zwak afgestoten: <b>diamagnetisch</b>.</p>
<p>Met een gevoelige weegschaal en een magneet kun je zo meten hoeveel ongepaarde elektronen een deeltje heeft. Zulke metingen kloppen met wat de regel van Hund voorspelt.</p>`,
    voorkennis: [{ stap: 'ob-spin', tekst: 'Spin en Pauli', waarom: 'Daar staat waarom er hoogstens twee elektronen in één hokje passen.' }]
  },
  'ob-edelgas': {
    snap: `<p>Zo maak je de korte notatie:</p>
<ol><li>Zoek het element op in het periodiek systeem.</li>
<li>Ga terug naar het edelgas aan het eind van de <b>vorige</b> rij. Zet dat tussen vierkante haken.</li>
<li>Schrijf alleen op wat er daarna nog bij komt.</li></ol>
<p>Natrium (11 elektronen): het vorige edelgas is neon, met 10 elektronen. Er blijft één elektron over. Dat komt in 3s: <b>[Ne] 3s¹</b>.</p>
<p>Chloor (17 elektronen): ook neon. Er blijven er zeven over: <b>[Ne] 3s² 3p⁵</b>.</p>
<p>Controleer altijd met een telling: 10 + 2 + 5 = 17. Klopt.</p>
<p>Wat na de haken staat, zijn bij deze twee elementen de valentie-elektronen: natrium heeft er één, chloor zeven.</p>`,
    meer: `<p>Waarom doen de binnenste elektronen niet mee met bindingen? Omdat ze veel te vast zitten. Dat kun je meten met de <b>ionisatie-energie</b>: de energie die nodig is om een elektron weg te halen.</p>
<p class="uh-som">natrium, eerste elektron (uit 3s): 496 kJ per mol<br>natrium, tweede elektron (uit 2p): 4562 kJ per mol</p>
<p>Het tweede elektron kost ruim negen keer zo veel. Het zit in een schil dichter bij de kern en wordt door minder elektronen afgeschermd.</p>
<p>Zo’n sprong in de ionisatie-energie vind je bij elk element, precies op de grens tussen de valentie-elektronen en de edelgaskern. Daarom vormt natrium Na⁺ en nooit Na²⁺.</p>`
  },
  'ob-blokken': {
    snap: `<p>Je kunt een configuratie van het periodiek systeem aflezen. Loop vanaf waterstof rij voor rij naar je element. Elk vakje is één elektron erbij.</p>
<ul><li>In het <b>s-blok</b> en het <b>p-blok</b> is n gelijk aan het nummer van de rij.</li>
<li>In het <b>d-blok</b> is n één lager dan de rij: in rij 4 vult 3d.</li>
<li>In het <b>f-blok</b> is n twee lager: in rij 6 vult 4f.</li></ul>
<p>De breedte van een blok is het aantal elektronen dat past: s 2, p 6, d 10, f 14.</p>
<p>IJzer in het beeld: rij 4. Eerst twee vakjes s-blok (4s²), dan het zesde vakje van het d-blok (3d⁶). Met argon ervoor: [Ar] 4s² 3d⁶.</p>
<p>Eén vakje staat op een vreemde plek: helium (1s²) hoort bij het s-blok, maar staat boven de edelgassen in groep 18.</p>`,
    meer: `<p>De blokken verklaren waarom de rijen van het periodiek systeem zo ongelijk van lengte zijn. Tel per rij op wat er vult:</p>
<div class="tabelvak"><table><thead><tr><th>Rij</th><th>Wat vult er</th><th>Elementen</th></tr></thead><tbody>
<tr><td>1</td><td>1s</td><td>2</td></tr>
<tr><td>2 en 3</td><td>s en p</td><td>2 + 6 = 8</td></tr>
<tr><td>4 en 5</td><td>s, d en p</td><td>2 + 10 + 6 = 18</td></tr>
<tr><td>6 en 7</td><td>s, f, d en p</td><td>2 + 14 + 10 + 6 = 32</td></tr></tbody></table></div>
<p>Mendelejev kende deze verklaring niet. Hij ordende de elementen op hun eigenschappen. Pas met de kwantummechanica bleek dat zijn kolommen elementen bij elkaar zetten met dezelfde buitenste elektronen.</p>`,
    voorkennis: [{ naar: '../../scheikunde/periodiek-systeem/index.html', tekst: 'Periodiek systeem: ontstaan en grenzen', waarom: 'Daar zie je hoe het systeem is ontstaan, lang voordat iemand van orbitalen wist.' }]
  },
  'ob-uitzonderingen': {
    snap: `<p>4s en 3d liggen in energie heel dicht bij elkaar. Eén elektron verplaatsen van 4s naar 3d kost dus weinig. Bij chroom en koper levert het meer op dan het kost.</p>
<p><b>Chroom.</b> Volgens de regel: 4s² 3d⁴, met een paar in 4s. In het echt: 4s¹ 3d⁵. Nu zit elk van de zes elektronen alleen in een hokje, met dezelfde spin. Geen enkel paar: zes ongepaarde elektronen.</p>
<p><b>Koper.</b> Volgens de regel: 4s² 3d⁹. In het echt: 4s¹ 3d¹⁰, met 3d helemaal vol.</p>
<p>In beide gevallen verhuist er precies <b>één</b> elektron van 4s naar 3d. Het totaal blijft gelijk: tel het na.</p>
<p>Deze twee moet je gewoon kennen. Het lab laat bij een element zien of het een uitzondering is.</p>`,
    meer: `<p>"Half vol en vol zijn extra stabiel" is een geheugensteun, geen wet. Je ziet dat zodra je verder kijkt dan rij 4.</p>
<ul><li><b>Wolfraam</b> staat onder chroom, maar is [Xe] 6s² 4f¹⁴ 5d⁴. Het volgt dus gewoon de regel, zonder half vol d-subniveau.</li>
<li><b>Niobium</b> is [Kr] 5s¹ 4d⁴: een uitzondering die geen half vol of vol subniveau oplevert.</li>
<li><b>Palladium</b> is [Kr] 4d¹⁰: beide 5s-elektronen zijn naar 4d gegaan.</li></ul>
<p>Wat er echt gebeurt, is een afweging tussen drie dingen: het kleine energieverschil tussen s en d, de afstoting tussen twee elektronen in één orbitaal, en de winst van elektronen met dezelfde spin. Die afweging valt bij elk element net anders uit. Daarom worden zulke configuraties gemeten en niet voorspeld.</p>`,
    voorkennis: [{ stap: 'ob-hund', tekst: 'Regel van Hund', waarom: 'Daar staat waarom elektronen met dezelfde spin in aparte hokjes gunstig zijn.' }]
  },
  'ob-ionen': {
    snap: `<p>De fout die het vaakst gemaakt wordt: de elektronen weghalen die er het laatst bij kwamen. Vullen en leeghalen gaan <b>niet</b> in dezelfde volgorde.</p>
<p>Doe het zo, voor Fe²⁺:</p>
<ol><li>Schrijf eerst het neutrale atoom op: [Ar] 4s² 3d⁶.</li>
<li>Zoek de hoogste n. Dat is 4, dus 4s.</li>
<li>Haal daar de elektronen weg: twee stuks. Er blijft [Ar] 3d⁶ over.</li></ol>
<p>Voor een negatief ion is het eenvoudiger. De extra elektronen komen gewoon op de volgende vrije plek. Chloor is [Ne] 3s² 3p⁵. Met één elektron erbij is 3p vol: [Ne] 3s² 3p⁶. Dat is dezelfde configuratie als argon, dus je schrijft [Ar].</p>
<p>Controleer het aantal: Fe²⁺ heeft 26 − 2 = 24 elektronen, en [Ar] 3d⁶ is 18 + 6 = 24.</p>`,
    meer: `<p><b>Waarom eerst 4s?</b> In een atoom met elektronen in 3d ligt 3d lager dan 4s. De 4s-elektronen zitten bovendien gemiddeld het verst van de kern. Ze zijn het makkelijkst weg te halen.</p>
<p><b>Iso-elektronisch.</b> Deeltjes met evenveel elektronen hebben dezelfde configuratie. Cl⁻, argon, P³⁻ en Ti⁴⁺ hebben er alle vier 18: [Ar]. Toch zijn ze niet even groot. Hoe meer protonen de kern heeft, hoe harder hij aan dezelfde 18 elektronen trekt. Ti⁴⁺ (22 protonen) is veel kleiner dan P³⁻ (15 protonen).</p>
<p><b>Magnetisme.</b> Fe²⁺ heeft met 3d⁶ vier ongepaarde elektronen. Daardoor zijn veel ijzerverbindingen paramagnetisch.</p>`,
    voorkennis: [{ stap: 'ob-vulvolgorde', tekst: 'De vulvolgorde', waarom: 'Onder Leg me meer uit staat daar waarom 3d onder 4s zakt zodra het gevuld wordt.' }]
  },
  vervolg: [
    { naar: '../../scheikunde/periodiek-systeem/index.html', tekst: 'Periodiek systeem: ontstaan en grenzen', waarom: 'Hoe het systeem is ontstaan en waarom het ergens ophoudt.' },
    { naar: '../../scheikunde/bindingen/index.html', tekst: 'Bindingen en roosters', waarom: 'Wat valentie-elektronen doen als atomen een binding vormen.' },
    { naar: '../../natuurkunde/quantummechanicalab.html', tekst: 'Quantummechanica', waarom: 'Waar golffuncties, knopen en vaste energieniveaus vandaan komen.' }
  ]
};
