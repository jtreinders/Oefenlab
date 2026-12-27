/* Amfolyten — hulpteksten bij de uitlegstappen (uitrol #2275, regels in LABSTIJL.md §7a).
   Sleutel = de vaste stap-ID uit uitlegStappen() in uitleg.mjs. Elke amfolyt heeft dezelfde zeven stappen, dus ook
   dezelfde hulp. De voorbeelden gebruiken een verzonnen zuur H₂X met pKz₁ = 4,00 en pKz₂ = 9,00: dat staat in geen
   enkele oefenvraag. De knoppen komen uit gedeeld/uitleghulp.js. */
import {ladderAnimatie} from './vinger.mjs';

/* Animaties (issue #2266). Hetzelfde verzonnen zuur H₂X als in de hulpteksten hieronder. */
ladderAnimatie('vinger-kz',{rol:'zuur'});
ladderAnimatie('vinger-kb',{rol:'base'});

export const HULP={
  'am-herken': {
    snap: `<p>Stel twee vragen over het deeltje. Neem een verzonnen zuur H₂X, dat twee H⁺ kan afstaan.</p>
<div class="tabelvak"><table><thead><tr><th>deeltje</th><th>H⁺ eraf?</th><th>H⁺ erbij?</th></tr></thead><tbody>
<tr><td>H₂X</td><td>ja</td><td>nee, al vol</td></tr><tr><td>HX⁻</td><td>ja</td><td>ja</td></tr><tr><td>X²⁻</td><td>nee, geen H</td><td>ja</td></tr></tbody></table></div>
<p>Alleen HX⁻ krijgt twee keer ja. Het is het deeltje in het <b>midden</b> van de rij.</p>
<p>Let op de lading. Gaat er een H⁺ af, dan wordt de lading één lager. Komt er een bij, dan wordt hij één hoger.</p>`,
    meer: `<p>Het woord komt van het Griekse <i>ampho</i>, dat beide betekent. Je kent het van amfibie: een dier dat in het water en op het land leeft.</p>
<p>Hoe weet het deeltje wat het moet doen? Dat hangt af van de omgeving. Doe je er een sterk zuur bij, dan is er veel H₃O⁺ en neemt de amfolyt H⁺ op. Doe je er een sterke base bij, dan staat hij H⁺ af. In zuiver water verlopen beide reacties tegelijk, allebei een klein beetje. Daarover gaan de volgende stappen.</p>`,
    voorkennis: [{ naar: '../zuren-basen/index.html', tekst: 'Zuren en basen', waarom: 'Daar staat wat een zuur en een base met H⁺ doen.' }]
  },
  'am-zuur': {
    snap: `<p>Maak de vergelijking in vaste stappen. Een voorbeeld met het verzonnen ion HX⁻.</p>
<ol><li>Schrijf links HX⁻ + H₂O.</li><li>Haal bij HX⁻ een H⁺ weg. Er staat X²⁻.</li><li>Geef die H⁺ aan water. Er staat H₃O⁺.</li></ol>
<p class="uh-som">HX⁻ + H₂O ⇌ X²⁻ + H₃O⁺</p>
<p>Controleer de lading. Links 1−. Rechts 2− en 1+, samen ook 1−.</p>
<p>Zie je rechts OH⁻ staan, dan heb je de reactie als base geschreven. Een zuur geeft altijd H₃O⁺.</p>`,
    meer: `<p>Water is niet de enige die een H⁺ kan aannemen. Er zijn ook andere HX⁻-ionen, en die zijn een veel betere base dan water. In een oplossing van de amfolyt gebeurt daarom vooral dit:</p>
<p class="uh-som">2 HX⁻ ⇌ H₂X + X²⁻</p>
<p>Het ene ion is zuur, het andere base. Er ontstaat evenveel H₂X als X²⁻. Dat verklaart iets opvallends: de pH van zo'n oplossing hangt nauwelijks af van de concentratie. Los je twee keer zoveel zout op, dan verandert de pH bijna niet.</p>`
  },
  'am-base': {
    snap: `<p>Waar komt OH⁻ opeens vandaan? Uit het water. Water geeft een H⁺ weg en houdt OH⁻ over.</p>
<ol><li>Schrijf links HX⁻ + H₂O.</li><li>Haal een H⁺ weg bij water. Er staat OH⁻.</li><li>Geef die H⁺ aan HX⁻. Er staat H₂X.</li></ol>
<p class="uh-som">HX⁻ + H₂O ⇌ H₂X + OH⁻</p>
<p>Lading links 1−. Rechts 0 en 1−, dus ook 1−.</p>
<p>Vergelijk het met de vorige stap. Links staat precies hetzelfde. Alleen de richting van de H⁺ verschilt.</p>`,
    meer: `<p>Water is hier zelf ook een amfolyt. In de vorige stap nam het een H⁺ op, nu staat het er een af.</p>
<p>Waarom staat een zuur zijn tweede H⁺ moeilijker af dan de eerste? Na de eerste stap is het deeltje negatief. Een negatief ion houdt een positieve H⁺ steviger vast. Elke volgende H⁺ kost dus meer moeite. Daarom wordt pKz bij elke stap groter: bij H₂X eerst 4,00 en daarna 9,00.</p>
<p>Andersom neemt een deeltje met veel minlading makkelijker een H⁺ op. X²⁻ is een sterkere base dan HX⁻.</p>`,
    voorkennis: [{ stap: 'am-zuur', tekst: 'Stap: Als zuur', waarom: 'Daar maak je de vergelijking de andere kant op.' }]
  },
  'am-kz': {
    snap: `<p>Teken de vormen op een rij, met de pKz op de pijl ertussen. Voor het verzonnen zuur H₂X:</p>
<p class="uh-som">H₂X —(4,00)→ HX⁻ —(9,00)→ X²⁻</p>
<ol><li>Zet je vinger op HX⁻.</li><li>Als zuur staat het een H⁺ af. Dan ga je naar rechts.</li><li>Op die pijl staat 9,00. Dat is de pKz die je nodig hebt.</li><li>Kz = 10⁻⁹·⁰⁰ = 1,0 × 10⁻⁹.</li></ol>
<div data-uh-anim="vinger-kz"></div>
<p>De pKz links van HX⁻ hoort bij een ander zuur, namelijk H₂X. Die heb je voor deze stap niet nodig.</p>`,
    meer: `<p>Wat zegt zo'n getal? Hoe kleiner Kz, hoe minder H⁺ er wordt afgestaan. Bij Kz = 1,0 × 10⁻⁹ en een oplossing van 0,10 mol/L staat in water maar ongeveer één op de tienduizend ionen een H⁺ af, als alleen deze reactie zou verlopen.</p>
<p>Tel de pKz-stap altijd vanaf het deeltje met de meeste H. Een zuur met drie H-atomen heeft drie waarden en twee amfolyten ertussen. De volgende stap van de ene amfolyt is dan de vorige stap van de andere.</p>`,
    voorkennis: [{ stap: 'am-zuur', tekst: 'Stap: Als zuur', waarom: 'Daar staat de reactie waar deze Kz bij hoort.' }]
  },
  'am-kb': {
    snap: `<p>Gebruik dezelfde rij. Nu neemt HX⁻ een H⁺ op. Je gaat dus naar <b>links</b>.</p>
<p class="uh-som">H₂X —(4,00)→ HX⁻ —(9,00)→ X²⁻</p>
<ol><li>Links van HX⁻ staat 4,00.</li><li>Dat is een pKz, geen pKb. Hij hoort bij het zuur H₂X.</li><li>Reken om: Kb = 10⁻¹⁴ / 10⁻⁴·⁰⁰ = 1,0 × 10⁻¹⁰.</li></ol>
<div data-uh-anim="vinger-kb"></div>
<p>De valkuil is de pKz van de stap erna gebruiken. Dan krijg je de Kb van X²⁻. Zuur en base in Kz × Kb = Kw moeten altijd een paar zijn dat één H⁺ verschilt.</p>`,
    meer: `<p>Waar komt Kz × Kb = Kw vandaan? Schrijf beide voorwaarden op voor het paar H₂X en HX⁻.</p>
<p class="uh-som">Kz₁ = [HX⁻] × [H₃O⁺] / [H₂X]<br>Kb = [H₂X] × [OH⁻] / [HX⁻]</p>
<p>Vermenigvuldig ze. [HX⁻] en [H₂X] staan allebei een keer boven en een keer onder de streep en vallen weg. Er blijft [H₃O⁺] × [OH⁻] over, en dat is Kw.</p>
<p>Dit laat ook zien: hoe sterker een zuur is, hoe zwakker zijn geconjugeerde base. Hun product ligt vast.</p>`,
    voorkennis: [{ stap: 'am-base', tekst: 'Stap: Als base', waarom: 'Daar staat de reactie waar deze Kb bij hoort.' }]
  },
  'am-vergelijk': {
    snap: `<p>Bij HX⁻ vonden we Kz = 1,0 × 10⁻⁹ en Kb = 1,0 × 10⁻¹⁰. Welke is groter?</p>
<p>Schrijf ze uit als je twijfelt:</p>
<p class="uh-som">Kz = 0,0000000010<br>Kb = 0,00000000010</p>
<p>Kz is tien keer zo groot. Een exponent van −9 is dus <b>groter</b> dan −10. Er wordt meer H⁺ afgestaan dan opgenomen, en de oplossing is zuur.</p>
<p>De benadering geeft ½ × (4,00 + 9,00) = 6,50. Dat is onder 7. Het klopt met de conclusie.</p>`,
    meer: `<p>Er is een snelle controle. Tel de twee pKz-waarden op. Is de som kleiner dan 14, dan is de oplossing zuur. Is hij groter, dan is ze basisch. Bij HX⁻ is de som 13.</p>
<p>Waar komt ½(pKz₁ + pKz₂) vandaan? Vermenigvuldig de twee zuurconstanten:</p>
<p class="uh-som">Kz₁ × Kz₂ = [H₃O⁺]² × [X²⁻] / [H₂X]</p>
<p>De amfolyt reageert vooral met zichzelf, dus [X²⁻] en [H₂X] zijn bijna gelijk. Dan blijft [H₃O⁺]² over. Neem de wortel en daarna −log, en je hebt het gemiddelde van de pKz-waarden.</p>`,
    voorkennis: [{ stap: 'am-kb', tekst: 'Stap: Bereken Kb', waarom: 'Daar staat hoe je aan de tweede constante komt.' }]
  },
  'am-verdeling': {
    snap: `<p>Elke lijn hoort bij één vorm van het deeltje. De hoogte is het percentage van die vorm. Bij elke pH zijn alle lijnen samen 100%.</p>
<ol><li>Zoek de pH op de horizontale as.</li><li>Ga recht omhoog tot je een lijn raakt.</li><li>Lees links het percentage af.</li><li>Doe dat voor elke lijn.</li></ol>
<p>Een voorbeeld met een verzonnen zuur. Je leest af: H₂X 20% en HX⁻ 78%. Dan blijft er 2% over voor X²⁻. De vorm met de hoogste lijn is er het meest.</p>
<p>Ga je naar rechts, dan stijgt de pH. De vormen met minder H⁺ nemen het dan over.</p>`,
    meer: `<p>Waarom is pH = pKz op zo'n kruispunt? Neem H₂X en HX⁻. Die verschillen één H⁺.</p>
<p class="uh-som">Kz₁ = [H₃O⁺] × [HX⁻] / [H₂X]</p>
<p>Op het kruispunt zijn [HX⁻] en [H₂X] gelijk. De breuk is dan 1, dus [H₃O⁺] = Kz₁ en pH = pKz₁.</p>
<p>Ook de lijnen van H₂X en X²⁻ kruisen elkaar. Die vormen verschillen <b>twee</b> H⁺. Dan geldt [H₃O⁺]² = Kz₁ × Kz₂. De pH is daar het gemiddelde van pKz₁ en pKz₂. Dat punt is dus geen pKz. Meestal ligt het zo laag dat je het niet ziet. Liggen de pKz-waarden dicht bij elkaar, dan zie je het wel.</p>`,
    voorkennis: [{ stap: 'am-kb', tekst: 'Stap: Bereken Kb', waarom: 'Daar staat hoe Kz en Kb van twee vormen samenhangen.' }]
  },

  vervolg: [
    { naar: '../buffers/index.html', tekst: 'Buffers', waarom: 'Daar zie je wat er gebeurt met een mengsel van twee vormen.' },
    { naar: '../verdieping/index.html?proef=amfolyten', tekst: 'Aminozuren en hun lading', waarom: 'Daar zie je amfolyten die in je lichaam zitten.' }
  ]
};
