/* Buffers — hulpteksten bij de uitlegstappen (uitrol #2275, regels in LABSTIJL.md §7a).
   Sleutel = de vaste stap-ID uit STAPPEN in uitleg-ui.mjs. `snap` = Ik snap het nog niet, `meer` = Leg me meer uit,
   `geen` = waarom een stap geen knop heeft. De knoppen komen uit gedeeld/uitleghulp.js. */
import {sponsAnimatie} from './spons.mjs';

/* Animaties (issue #2266). Dezelfde getallen als in de hulpteksten hieronder. */
const MIEREN={base:20,zuur:20,erbij:5,namen:{base:'HCOO⁻',zuur:'HCOOH'}};
sponsAnimatie('spons-zuur',{...MIEREN,deeltje:'H₃O⁺'});
sponsAnimatie('spons-base',{...MIEREN,deeltje:'OH⁻'});
sponsAnimatie('spons-op',{base:8,zuur:8,erbij:11,deeltje:'H₃O⁺',namen:{base:'Z⁻',zuur:'HZ'},volume:100});

export const HULP={
  'bu-paar': {
    snap: `<p>Leg de twee formules naast elkaar en zoek het verschil. Een voorbeeld met mierenzuur:</p>
<p class="uh-som">HCOOH en HCOO⁻</p>
<ul><li>Eén H minder.</li><li>De lading is één lager: van 0 naar 1−.</li></ul>
<p>Klopt dat allebei, dan is het een zuur met zijn geconjugeerde base. Het deeltje met de <b>meeste H</b> is het zuur.</p>
<p>Niet elk paar geeft een buffer. HCl en Cl⁻ verschillen ook één H⁺. Maar HCl is een sterk zuur: in water is er geen HCl meer over. Je hebt een <b>zwak</b> zuur nodig, dat als heel molecuul blijft bestaan.</p>`,
    meer: `<p>In een oplossing van alleen een zwak zuur zit toch ook wat base? Ja, maar heel weinig. Van mierenzuur met 0,1 mol/L is maar ongeveer 4% gesplitst. Zo'n oplossing kan OH⁻ goed opvangen, maar H₃O⁺ nauwelijks: de base is meteen op.</p>
<p>Daarom voeg je de base apart toe, als zout. Voor een mierenzuurbuffer gebruik je natriummethanoaat. Het lost op in Na⁺ en HCOO⁻. Na⁺ doet verder niets.</p>
<p>Je kunt ook de helft van het zuur laten reageren met natronloog. Dan maak je de base in het bekerglas zelf.</p>`,
    voorkennis: [{ naar: '../zuren-basen/index.html', tekst: 'Zuren en basen', waarom: 'Daar staat het verschil tussen een sterk en een zwak zuur.' }]
  },
  'bu-zuur': {
    snap: `<p>Zie de base als een spons voor H⁺. Er komt H₃O⁺ bij, en de spons zuigt het op. Tel mee met een andere buffer: 20 mmol HCOOH en 20 mmol HCOO⁻. Je voegt 5 mmol H₃O⁺ toe.</p>
<ol><li>Alle 5 mmol H₃O⁺ reageert met HCOO⁻.</li><li>HCOO⁻ gaat van 20 naar 15 mmol.</li><li>HCOOH gaat van 20 naar 25 mmol.</li></ol>
<div data-uh-anim="spons-zuur"></div>
<p>Wat er bij de ene af gaat, komt er bij de andere bij. Samen blijft het 40 mmol.</p>
<p>Het toegevoegde zuur is dus niet weg. Het zit nu in HCOOH, een zwak zuur dat zijn H⁺ grotendeels vasthoudt.</p>`,
    meer: `<p>Waarom verandert de pH dan toch een beetje? De verhouding is veranderd. In het voorbeeld was er evenveel zuur als base. Nu is er 25 tegen 15. Het evenwicht past zich daaraan aan en er komt iets meer H₃O⁺ vrij. In de volgende stappen reken je dat uit.</p>
<p>Een buffer remt dus de verandering, hij houdt de pH niet precies vast. Hoe meer mol zuur en base er in zit, hoe minder dezelfde toevoeging uitmaakt. Die hoeveelheid heet de buffercapaciteit.</p>`
  },
  'bu-base': {
    snap: `<p>OH⁻ zoekt een H⁺ om water te worden. In de buffer is er een deeltje dat er een kan missen: het zuur.</p>
<p>Een voorbeeld: 20 mmol HCOOH en 20 mmol HCOO⁻. Je voegt 5 mmol OH⁻ toe.</p>
<p class="uh-som">HCOOH + OH⁻ → HCOO⁻ + H₂O</p>
<p>Het zuur gaat naar 15 mmol, de base naar 25 mmol. Het is het spiegelbeeld van de vorige stap. De spons geeft nu H⁺ af.</p>
<div data-uh-anim="spons-base"></div>
<p>Een ezelsbruggetje: tegenpolen reageren. Komt er zuur bij, dan werkt de base. Komt er base bij, dan werkt het zuur. Daarom heb je ze allebei nodig.</p>`,
    meer: `<p>Een zwak zuur staat aan water bijna geen H⁺ af. Waarom aan OH⁻ dan wel? OH⁻ is een veel sterkere base dan water. Dat zie je aan de evenwichtsconstante. Voor HCOOH met OH⁻ is</p>
<p class="uh-som">K = Kz / Kw = 1,8 × 10⁻⁴ / 1,0 × 10⁻¹⁴ = 1,8 × 10¹⁰</p>
<p>Bij zo'n groot getal ligt het evenwicht bijna helemaal rechts. Daarom schrijf je één pijl en mag je rekenen alsof alle OH⁻ reageert.</p>
<p>Zwak betekent dus niet dat het zuur weinig base aankan. Het zegt alleen iets over de reactie met water.</p>`,
    voorkennis: [{ stap: 'bu-zuur', tekst: 'Stap: Er komt zuur bij', waarom: 'Daar staat dezelfde boekhouding voor het toevoegen van zuur.' }]
  },
  'bu-zonder': {
    snap: `<p>De pH-schaal werkt met machten van tien. Eén pH-stap is een factor 10. Van pH 7 naar pH 2 zijn vijf stappen. Dat is dus 10 × 10 × 10 × 10 × 10 = 100 000 keer zoveel H₃O⁺.</p>
<p>Reken het na met 1 mmol HCl in 100 mL water:</p>
<ol><li>[H₃O⁺] = 1 mmol / 100 mL = 0,010 mol/L.</li><li>pH = −log(0,010) = 2,0.</li></ol>
<p>In zuiver water is er maar 0,0000001 mol/L H₃O⁺. Een klein beetje zuur is daarbij vergeleken al enorm veel. Niets vangt het op.</p>`,
    meer: `<p>In de natuur zie je hetzelfde verschil. Zure regen valt op twee meren. Ligt het ene meer op kalkgrond, dan zit er veel HCO₃⁻ in het water. Dat vangt H₃O⁺ op en de pH verandert weinig. Ligt het andere meer op graniet, dan zit er bijna geen HCO₃⁻ in. Dat meer verzuurt snel. In Scandinavië verdween daardoor in de vorige eeuw de vis uit duizenden meren. Men strooide kalk in het water om de pH te herstellen.</p>`,
    voorkennis: [{ naar: '../zuren-basen/index.html', tekst: 'Zuren en basen', waarom: 'Daar staat hoe je van concentratie naar pH rekent.' }]
  },
  'bu-verhouding': {
    snap: `<p>Eerst het omschrijven. Kz staat gelijk aan een breuk. Vermenigvuldig beide kanten met [HZ] en deel door [Z⁻]. Dan staat [H₃O⁺] alleen.</p>
<p>Kijk daarna wat de breuk [HZ] / [Z⁻] doet:</p>
<div class="tabelvak"><table><thead><tr><th>mengsel</th><th>[H₃O⁺]</th></tr></thead><tbody>
<tr><td>evenveel zuur als base</td><td>1 × Kz</td></tr><tr><td>3 keer zoveel zuur</td><td>3 × Kz</td></tr><tr><td>3 keer zoveel base</td><td>⅓ × Kz</td></tr></tbody></table></div>
<p>Meer zuur geeft meer H₃O⁺, dus een lagere pH. Kz ligt vast. De verhouding is de enige knop waaraan je kunt draaien.</p>`,
    meer: `<p>Zo kies je ook een buffer. Je wilt van beide deeltjes genoeg hebben. Is de verhouding 10 : 1 of 1 : 10, dan is van een van de twee nog maar weinig over. Een factor 10 is precies één pH-eenheid. Een buffer werkt dus goed tussen pKz − 1 en pKz + 1.</p>
<p>Zoek je een buffer voor pH 4, dan neem je een zuur met een pKz in de buurt van 4, zoals mierenzuur (pKz 3,74). Met de verhouding stel je de pH daarna precies in. Voor pH 9 is dat zuur onbruikbaar.</p>`,
    voorkennis: [{ naar: '../evenwicht/index.html', tekst: 'Chemisch evenwicht', waarom: 'Daar staat hoe je een evenwichtsvoorwaarde opstelt.' }]
  },
  'bu-reken': {
    snap: `<p>Werk altijd in drie stappen. Een voorbeeld met een mierenzuurbuffer, Kz = 1,8 × 10⁻⁴.</p>
<ol><li><b>Eerst reageren.</b> Na het toevoegen is er 25 mmol HCOOH en 15 mmol HCOO⁻.</li><li><b>Dan invullen.</b> [H₃O⁺] = 1,8 × 10⁻⁴ × 25 / 15 = 3,0 × 10⁻⁴ mol/L.</li><li><b>Dan de pH.</b> −log(3,0 × 10⁻⁴) = 3,52.</li></ol>
<p>Controleer met pKz = 3,74. Er is meer zuur dan base, dus de pH moet <b>onder</b> de pKz liggen. Dat klopt. Kom je erboven uit, dan stond de breuk op zijn kop.</p>`,
    meer: `<p>Waarom valt het volume weg? Je deelt [HZ] door [Z⁻]. Dat is n(HZ)/V gedeeld door n(Z⁻)/V. Boven en onder staat dezelfde V.</p>
<p>Je gebruikt nog een vereenvoudiging. Een heel klein deel van het zuur splitst nog in ionen. In het voorbeeld is dat 3,0 × 10⁻⁴ mol/L, terwijl er veel meer zuur en base is. Dat verschil mag je verwaarlozen.</p>
<p>Neem je aan beide kanten de logaritme, dan krijg je een kortere vorm die je op veel sites ziet:</p>
<p class="uh-som">pH = pKz + log([Z⁻] / [HZ])</p>`,
    voorkennis: [{ stap: 'bu-verhouding', tekst: 'Stap: De verhouding bepaalt de pH', waarom: 'Daar komt de formule vandaan.' }]
  },
  'bu-op': {
    snap: `<p>Vergelijk altijd eerst de aantallen. Kan de base al het toegevoegde zuur aan?</p>
<p>Een voorbeeld: 100 mL buffer met 8 mmol Z⁻. Je voegt 11 mmol H₃O⁺ toe.</p>
<ol><li>8 mmol H₃O⁺ reageert. Dan is Z⁻ op.</li><li>Er blijft 11 − 8 = 3 mmol H₃O⁺ over.</li><li>[H₃O⁺] = 3 mmol / 100 mL = 0,03 mol/L.</li><li>pH = −log(0,03) = 1,5.</li></ol>
<div data-uh-anim="spons-op"></div>
<p>Waarom mag de bufferformule niet meer? Vul je n(Z⁻) = 0 in, dan deel je door nul. Je rekent nu gewoon met het zuur dat over is, zoals bij een sterk zuur in water.</p>`,
    meer: `<p>Er is nu ook veel HZ. Moet je het H₃O⁺ daarvan niet meetellen? Nee. Het overgebleven sterke zuur geeft al veel H₃O⁺. Dat duwt het evenwicht van HZ naar links. Van het zwakke zuur splitst dan bijna niets meer.</p>
<p>De overgang gaat snel. Zolang er een paar procent Z⁻ over is, daalt de pH nog geleidelijk. Is de laatste base weg, dan maakt een kleine toevoeging opeens een groot verschil. In een titratiecurve zie je dat als een steil stuk.</p>`,
    voorkennis: [{ stap: 'bu-zonder', tekst: 'Stap: Zonder buffer', waarom: 'Daar reken je met H₃O⁺ dat niet wordt opgevangen.' }]
  },

  vervolg: [
    { naar: './titreren.html', tekst: 'Bufferpracticum: titreren', waarom: 'Daar zie je in een grafiek hoe een buffer opraakt.' },
    { naar: './bloed.html', tekst: 'Buffer in je bloed', waarom: 'Daar zie je een buffer die je zelf altijd bij je hebt.' },
    { naar: '../amfolyten/index.html', tekst: 'Amfolyten', waarom: 'Daar zijn deeltjes tegelijk zuur en base.' }
  ]
};
