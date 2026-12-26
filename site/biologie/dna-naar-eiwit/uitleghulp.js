/* Van DNA naar eiwit — hulpteksten bij de uitlegstappen (uitrol #2275, regels in LABSTIJL.md §7a).
   Sleutel = de vaste stap-ID uit REEKSEN in inhoud.js. `snap` = Ik snap het nog niet, `meer` = Leg me meer uit,
   `geen` = waarom een stap geen knop heeft. De knoppen komen uit gedeeld/uitleghulp.js (via labschil.js). */
import { raamAnimatie } from './leesraam.js';

/* Animatie bij Het begin en Het leesraam verschuift: dezelfde zin in groepjes van drie (zie ./leesraam.js).
   Het verschil is een instelling: je begint één letter te laat, of er valt midden in de zin een letter weg. */
raamAnimatie('leesraam-begin', { soort: 'laat', weg: 0 });
raamAnimatie('leesraam-weg');

export const HULP = {
  /* ---------- Transcriptie ---------- */
  't-gen': {
    snap: `<p>Vergelijk het DNA met een kookboek dat de bibliotheek niet uit mag. De bibliotheek is de celkern.</p>
<ol><li>De cel schrijft één recept over op een los blaadje. Dat blaadje is het RNA. Dit overschrijven heet <b>transcriptie</b>.</li>
<li>Het blaadje gaat naar de keuken: het ribosoom in het grondplasma.</li>
<li>Daar wordt het recept uitgevoerd. Er ontstaat een eiwit. Dat heet <b>translatie</b>.</li></ol>
<p>Let op de woorden. Bij transcriptie blijft de taal gelijk: basen worden basen. Bij translatie verandert de taal: basen worden aminozuren. Daarom heet de tweede stap vertalen.</p>`,
    meer: `<p>De route DNA → RNA → eiwit is de hoofdregel. Er zijn twee kanttekeningen.</p>
<ul><li><b>Niet elk gen levert een eiwit.</b> Van sommige genen is het RNA zelf het eindproduct. Voorbeelden zijn tRNA en rRNA, die je verderop tegenkomt.</li>
<li><b>De richting kan omkeren.</b> Sommige virussen, zoals hiv, hebben erfelijk materiaal van RNA. Ze brengen een enzym mee dat van RNA weer DNA maakt. Dat DNA komt in een chromosoom van de gastheercel terecht.</li></ul>
<p>Van eiwit terug naar RNA of DNA gaat nooit. Een cel kan een eiwit niet aflezen.</p>`,
    voorkennis: [{ naar: '../dna-kopieren/index.html', tekst: 'DNA kopiëren en lezen', waarom: 'Daar zie je hoe DNA is opgebouwd en hoe basen tegenover elkaar passen.' }]
  },
  't-rna': {
    snap: `<p>RNA en DNA lijken veel op elkaar. Beide zijn een keten van nucleotiden. Er zijn drie verschillen.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>DNA</th><th>RNA</th></tr></thead><tbody>
<tr><td>suiker</td><td>deoxyribose</td><td>ribose</td></tr>
<tr><td>basen</td><td>A, T, C, G</td><td>A, U, C, G</td></tr>
<tr><td>vorm</td><td>twee strengen</td><td>meestal één streng</td></tr>
<tr><td>taak</td><td>bewaren</td><td>tijdelijk gebruiken</td></tr></tbody></table></div>
<p>Uracil gedraagt zich bij het paren als thymine. Tegenover een A in het DNA komt in het RNA dus een U.</p>
<p>De regels voor C en G blijven gelijk: die horen altijd bij elkaar.</p>`,
    meer: `<p>Waarom gebruikt DNA thymine en RNA uracil? Dat heeft met beschadiging te maken.</p>
<p>Cytosine kan vanzelf een kleine groep verliezen. Dan is het uracil geworden. In DNA hoort uracil niet thuis. Een herstelenzym herkent het daardoor meteen als fout en haalt het weg.</p>
<p>Zou DNA zelf uracil gebruiken, dan kon de cel een echte U niet onderscheiden van een beschadigde C. Thymine is uracil met een extra groepje eraan, als een merkteken.</p>
<p>RNA bestaat maar kort. Een beschadigd RNA-molecuul wordt gewoon vervangen. Het dure merkteken is daar niet nodig.</p>`
  },
  't-promotor': {
    snap: `<p>Een chromosoom is één lange draad met duizenden genen achter elkaar. Er staan geen spaties of hoofdletters in. Hoe weet het enzym waar een gen begint?</p>
<p>Vlak vóór elk gen ligt een stuk DNA met een herkenbare volgorde: de <b>promotor</b>. Zie het als een landingsplaats.</p>
<ul><li>RNA-polymerase landt op de promotor.</li>
<li>Het DNA gaat daar een klein stukje open.</li>
<li>Het enzym begint vlak na de promotor met overschrijven.</li></ul>
<p>De promotor zelf komt niet in het RNA. Hij hoort wel bij het gen: zonder landingsplaats wordt er niets gelezen.</p>`,
    meer: `<p>In een menselijke cel vindt RNA-polymerase de promotor niet alleen. Eerst binden er hulpeiwitten aan de TATA-box. Pas daarna kan het enzym aanhaken.</p>
<p>Waarom staan er juist veel T’s en A’s? Een basenpaar A-T wordt bijeengehouden door twee waterstofbruggen, een paar C-G door drie. Een stuk met veel A-T gaat dus makkelijker open. Dat is handig op de plek waar de twee strengen uit elkaar moeten.</p>
<p>De promotor bepaalt ook de richting. Hij is niet symmetrisch, dus het enzym kan er maar op één manier op passen.</p>`
  },
  't-strengen': {
    snap: `<p>De twee strengen van DNA lopen tegen elkaar in. De ene loopt van 5' naar 3', de andere van 3' naar 5'. Die getallen zijn de namen van de twee uiteinden van een streng.</p>
<p>RNA-polymerase kan een nieuw nucleotide maar aan één kant vastzetten: aan het 3'-uiteinde van het RNA dat er al is. Het RNA groeit dus altijd in dezelfde richting.</p>
<p>Het RNA en de streng die wordt gelezen, passen als twee helften van een ritssluiting. Ze lopen daarom ook tegen elkaar in. Groeit het RNA de ene kant op, dan wordt de matrijsstreng de andere kant op gelezen.</p>
<p>Matrijs betekent mal: de vorm waartegen het nieuwe wordt gemaakt.</p>`,
    meer: `<p>Welke van de twee strengen de matrijs is, verschilt per gen. Op hetzelfde chromosoom kan gen 1 op de bovenste streng staan en gen 2 op de onderste. De promotor bepaalt welke streng het is.</p>
<p>RNA-polymerase is minder nauwkeurig dan DNA-polymerase. Het maakt ongeveer één fout per honderdduizend basen. Dat is niet erg:</p>
<ul><li>van één gen worden veel afschriften gemaakt, dus één fout exemplaar valt weg tussen de goede;</li>
<li>een afschrift bestaat maar kort.</li></ul>
<p>Een fout in het DNA blijft. Een fout in het RNA verdwijnt vanzelf.</p>`
  },
  't-coderend': {
    snap: `<p>Een voorbeeld met zes basen.</p>
<div class="tabelvak"><table><tbody>
<tr><td>coderende streng</td><td>5' A T G G C A 3'</td></tr>
<tr><td>matrijsstreng</td><td>3' T A C C G T 5'</td></tr>
<tr><td>mRNA</td><td>5' A U G G C A 3'</td></tr></tbody></table></div>
<p>Het mRNA wordt gemaakt tegen de matrijsstreng. De coderende streng past óók op de matrijsstreng. Twee dingen die op dezelfde mal passen, zijn aan elkaar gelijk.</p>
<p>Daarom mag je een stap overslaan. Neem de coderende streng over en zet een U waar een T staat. Controleer wel de richting: beide lopen van 5' naar 3'.</p>`,
    meer: `<p>De naam <i>coderende streng</i> komt hiervandaan: je kunt de codons er zo van aflezen. De cel leest deze streng zelf nooit.</p>
<p>Onderzoekers gebruiken hem wel. In databanken staat van een gen altijd de coderende streng, van 5' naar 3'. Met de tabel van de genetische code zie je dan meteen welk eiwit erbij hoort. Je leest alleen overal T waar in de tabel een U staat.</p>`
  },
  't-echt': { geen: 'Kijkopdracht bij een foto. Er staat geen nieuw begrip in deze stap.' },

  /* ---------- Van pre-mRNA naar mRNA ---------- */
  'r-premrna': {
    snap: `<p>Het pre-mRNA is een ruwe opname. Vergelijk het met een film voordat hij is gemonteerd.</p>
<ul><li><b>Exons</b> zijn de scènes die in de film komen. Ze bevatten de informatie voor het eiwit.</li>
<li><b>Introns</b> liggen daartussen. Ze worden overgeschreven, maar komen niet in het eiwit.</li></ul>
<p>Een ezelsbruggetje: <b>ex</b>ons komen tot <b>ex</b>pressie, <b>in</b>trons zitten er<b>in</b> tussen.</p>
<p>RNA-polymerase maakt geen onderscheid. Het schrijft alles over, van het begin tot het eind van het gen. Het sorteren komt daarna.</p>`,
    meer: `<p>Introns zijn vaak veel langer dan exons. Bij een gemiddeld menselijk gen bestaat meer dan negen tiende van het pre-mRNA uit introns.</p>
<p>Zijn introns dan afval? Niet helemaal.</p>
<ul><li>In introns liggen vaak stukken die regelen hoe sterk het gen wordt afgelezen.</li>
<li>Door introns liggen exons als losse blokken in het DNA. In de loop van de evolutie zijn zulke blokken soms in een ander gen terechtgekomen. Zo ontstonden eiwitten met een nieuwe combinatie van onderdelen.</li></ul>
<p>Bacteriën hebben bijna geen introns. Hun genen zijn veel compacter.</p>`
  },
  'r-cap': {
    snap: `<p>Een los stuk RNA is kwetsbaar. In de cel zitten enzymen die RNA vanaf de uiteinden afbreken. Daarom krijgt elk uiteinde bescherming.</p>
<ul><li><b>Cap</b> (dop): een bijzonder nucleotide aan het begin, het 5'-uiteinde.</li>
<li><b>Poly-A-staart</b>: een rij van honderd of meer A’s aan het eind, het 3'-uiteinde.</li></ul>
<p>Deze A’s staan niet in het gen. Een enzym plakt ze er los aan.</p>
<p>De cap en de staart doen nog meer. Ze zijn een kenmerk: dit RNA is af. Alleen RNA met een cap en een staart mag de kern uit, en het ribosoom herkent het mRNA aan de cap.</p>`,
    meer: `<p>In het grondplasma ligt een mRNA meestal niet als een rechte draad. Eiwitten op de staart houden eiwitten op de cap vast. Het mRNA vormt zo een lus.</p>
<p>Dat heeft twee voordelen.</p>
<ul><li>Een ribosoom dat aan het eind klaar is, zit meteen weer dicht bij het begin. Het kan snel opnieuw starten.</li>
<li>Het is een controle. Alleen een mRNA met een heel begin én een heel eind kan een lus vormen. Een afgebroken stuk wordt zo niet vertaald.</li></ul>`
  },
  'r-splicing': {
    snap: `<p>Splicing is knippen en plakken. Het gaat zo.</p>
<ol><li>Het knipcomplex herkent vaste basen aan het begin en aan het eind van een intron.</li>
<li>Het trekt die twee plekken naar elkaar toe. Het intron vormt een lus.</li>
<li>Het knipt het intron los.</li>
<li>Het zet de twee exons aan elkaar.</li>
<li>De cel breekt het losse intron af.</li></ol>
<p>Dit moet op de base nauwkeurig. Blijft er één base te veel of te weinig over, dan klopt de indeling in groepjes van drie niet meer. Wat dat betekent, zie je bij het onderdeel Genmutaties.</p>`,
    meer: `<p>Het knipcomplex heet een <b>spliceosoom</b>. Het bestaat uit eiwitten en uit kleine stukjes RNA.</p>
<p>Juist dat RNA doet het belangrijkste werk. Het herkent de grenzen van het intron door basenparing, en het helpt bij het knippen zelf. RNA werkt hier dus als een enzym.</p>
<p>Je komt dat vaker tegen. Ook in het ribosoom doet RNA het eigenlijke werk. Veel onderzoekers zien dat als een spoor uit de vroege evolutie: mogelijk deed RNA toen alles zelf, nog voordat er eiwitten en DNA waren.</p>`
  },
  'r-alternatief': {
    snap: `<p>Neem een gen met vier exons: A, B, C en D.</p>
<div class="tabelvak"><table><thead><tr><th>cel</th><th>exons in het mRNA</th><th>eiwit</th></tr></thead><tbody>
<tr><td>spiercel</td><td>A-B-C-D</td><td>lange vorm</td></tr>
<tr><td>zenuwcel</td><td>A-B-D</td><td>korte vorm, zonder het deel van C</td></tr></tbody></table></div>
<p>Het gen is in beide cellen gelijk. Het verschil ontstaat bij het knippen: de zenuwcel behandelt exon C als een stuk intron.</p>
<p>Twee regels blijven gelden. De volgorde verandert nooit: D komt niet vóór A. En het mRNA moet daarna nog in groepjes van drie te lezen zijn.</p>
<p>Probeer het zelf bij <i>Vrij proberen → Kies de exons</i>.</p>`,
    meer: `<p>Alternatieve splicing is geen uitzondering. Van de menselijke genen met meer exons wordt het overgrote deel op meer manieren geknipt.</p>
<p>Twee voorbeelden.</p>
<ul><li><b>Antistoffen.</b> Een afweercel maakt van hetzelfde gen eerst een antistof die vastzit in het celmembraan. Later slaat de cel het stukje voor het anker over. De antistof gaat dan los het bloed in.</li>
<li><b>Fruitvlieg.</b> Eén gen voor de bedrading van het zenuwstelsel kan in theorie ruim 38 000 verschillende eiwitten opleveren. Dat is meer dan het hele aantal genen van de vlieg.</li></ul>`,
    voorkennis: [{ stap: 'r-splicing', tekst: 'Stap: Splicing', waarom: 'Daar staat hoe het knipcomplex een intron verwijdert.' }]
  },
  'r-porie': {
    snap: `<p>Om de kern zit een dubbel membraan. Daar kan een groot molecuul als mRNA niet doorheen. Het moet door een <b>kernporie</b>: een opening die wordt bewaakt door een ring van eiwitten.</p>
<p>De porie werkt als een poort met controle.</p>
<ul><li>Kleine moleculen, zoals water en nucleotiden, gaan vrij heen en weer.</li>
<li>Grote moleculen moeten een pasje hebben. Voor mRNA zijn dat eiwitten die pas binden als het RNA klaar is.</li></ul>
<p>Zo komt er geen half afgewerkt RNA bij de ribosomen. Die zouden de introns gewoon meevertalen.</p>`,
    meer: `<p>Een kern heeft duizenden kernporiën. Het verkeer gaat in twee richtingen.</p>
<div class="tabelvak"><table><thead><tr><th>de kern uit</th><th>de kern in</th></tr></thead><tbody>
<tr><td>mRNA</td><td>RNA-polymerase en DNA-polymerase</td></tr>
<tr><td>tRNA</td><td>eiwitten waar DNA omheen is gewonden</td></tr>
<tr><td>de twee delen van ribosomen</td><td>eiwitten voor ribosomen</td></tr></tbody></table></div>
<p>Alle eiwitten worden buiten de kern gemaakt. Ook de eiwitten die in de kern werken, moeten dus eerst naar binnen. De delen van een ribosoom worden in de kern in elkaar gezet en gaan daarna weer naar buiten.</p>`
  },

  /* ---------- Translatie ---------- */
  'l-codons': {
    snap: `<p>Het ribosoom leest het mRNA in groepjes van drie basen, zonder spaties en zonder overlap. Elk groepje is een codon.</p>
<p>Zo zoek je een codon op in de tabel. Neem CAU.</p>
<ol><li>Eerste base C: kies de juiste rij.</li>
<li>Tweede base A: kies de kolom.</li>
<li>Derde base U: kies de regel in dat vakje.</li></ol>
<p>Je vindt His: histidine.</p>
<p>Let op twee dingen. De tabel gaat over <b>mRNA</b>, dus met U. Heb je DNA, maak er dan eerst mRNA van. En <i>stop</i> is geen aminozuur: het is een teken dat de keten af is.</p>`,
    meer: `<p>De code is niet willekeurig ingedeeld. Codons die op elkaar lijken, horen vaak bij aminozuren die op elkaar lijken.</p>
<p>Kijk in de tabel naar alle codons met een U in het midden. Ze horen bij fenylalanine, leucine, isoleucine, methionine en valine. Dat zijn allemaal aminozuren die water afstoten.</p>
<p>Een leesfout of mutatie geeft daardoor vaak een aminozuur met dezelfde eigenschappen. Het eiwit blijft dan toch werken.</p>
<p>De code is bij bijna alle organismen gelijk. Een kleine uitzondering zit in je eigen cellen: mitochondriën lezen een paar codons anders dan de rest van de cel.</p>`
  },
  'l-trna': {
    snap: `<p>Een aminozuur past niet zelf op een codon. Er is een tussenstuk nodig: het tRNA. Het heeft twee uiteinden met elk een eigen taak.</p>
<ul><li>Aan de ene kant zit het <b>anticodon</b>: drie basen die paren met het codon.</li>
<li>Aan de andere kant hangt het <b>aminozuur</b> dat bij dat codon hoort.</li></ul>
<p>Een voorbeeld. Het codon is 5' GCU 3'. Het anticodon dat erop past is 3' CGA 5'. Aan dit tRNA hangt alanine.</p>
<p>Let op: in de tabel van de genetische code zoek je met het <b>codon</b>, nooit met het anticodon.</p>`,
    meer: `<p>Een tRNA is één streng van ongeveer tachtig nucleotiden. Stukken van die streng paren met elkaar. Zo ontstaan vier korte dubbele stukken met lussen ertussen. Plat getekend lijkt het op een klaverblad.</p>
<p>In het echt vouwt het klaverblad verder op tot een L. Het anticodon zit aan het ene uiteinde van de L, het aminozuur aan het andere. De afstand daartussen past precies in het ribosoom: het ene eind bij het mRNA, het andere bij de groeiende keten.</p>
<p>Een tRNA wordt vaak gebruikt. Na het afgeven van zijn aminozuur verlaat het leeg het ribosoom en krijgt het in het grondplasma een nieuw aminozuur.</p>`
  },
  'l-begin': {
    snap: `<p>Waarom is een vast beginpunt nodig? Kijk naar een zin van woorden met drie letters. Er staan geen spaties in, net als in mRNA.</p>
<div data-uh-anim="leesraam-begin"></div>
<p>Begin je één letter te laat, dan lees je dezelfde letters, maar het is onzin.</p>
<p>Met mRNA is het net zo. Er zijn drie manieren om een rij basen in groepjes van drie te verdelen. Maar één ervan is de goede. Die indeling heet het <b>leesraam</b>.</p>
<p>Het startcodon AUG legt het leesraam vast. Vanaf daar telt het ribosoom steeds drie basen verder.</p>
<p>AUG betekent ook methionine. Elke keten begint dus met dit aminozuur.</p>`,
    meer: `<p>Het mRNA is langer dan het stuk dat wordt vertaald.</p>
<p class="uh-som">cap – aanloop – coderend deel – uitloop – staart</p>
<p>Alleen het coderende deel wordt vertaald. Het loopt van AUG tot het stopcodon.</p>
<p>In de aanloop en de uitloop zitten plekken waar eiwitten kunnen binden. Die bepalen mee hoe vaak het mRNA wordt vertaald en hoe lang het blijft bestaan.</p>
<p>AUG kan ook midden in het coderende deel staan. Daar betekent het gewoon methionine. Het ribosoom begint bij een AUG aan het begin, niet bij elke AUG.</p>
<p>Het eerste methionine wordt bij veel eiwitten later weer afgeknipt.</p>`
  },
  'l-groei': {
    snap: `<p>De keten groeit in een rondje van drie stappen. Dat rondje herhaalt zich voor elk codon.</p>
<ol><li><b>Passen.</b> Bij het volgende codon komt een tRNA binnen. Alleen een tRNA met het juiste anticodon blijft zitten.</li>
<li><b>Koppelen.</b> Het ribosoom maakt een peptidebinding tussen de keten en het nieuwe aminozuur. De keten is één aminozuur langer.</li>
<li><b>Schuiven.</b> Het ribosoom schuift één codon op. Het lege tRNA laat los. Er is weer plaats voor een nieuw tRNA.</li></ol>
<p>Het mRNA verandert hierbij niet. Het wordt alleen gelezen en kan daarna opnieuw worden gebruikt.</p>`,
    meer: `<p>Een keten van aminozuren heeft twee verschillende uiteinden. Het ene eindigt met een aminogroep, het andere met een zuurgroep. De keten groeit altijd aan de kant van de zuurgroep. Het eerste aminozuur, methionine, zit dus aan het amino-uiteinde.</p>
<p>De nieuwe keten verlaat het ribosoom door een nauwe tunnel. Het begin van de keten steekt al naar buiten terwijl het eind nog wordt gemaakt.</p>
<p>Dat begin wacht niet. Het gaat al vouwen voordat de keten af is. Hoe een keten zijn vorm krijgt, zie je in het lab Eiwitten in de cel.</p>`,
    voorkennis: [{ stap: 'l-trna', tekst: 'Stap: tRNA', waarom: 'Daar staat hoe een tRNA een codon aan een aminozuur koppelt.' }]
  },
  'l-stop': {
    snap: `<p>Voor de meeste codons bestaat een tRNA met een passend anticodon. Voor de drie stopcodons niet.</p>
<p>Komt het ribosoom bij een stopcodon, dan blijft de plek voor het tRNA dus leeg. In die lege plek past een eiwit. Dat eiwit maakt de keten los.</p>
<p>Daarna valt alles uit elkaar: de keten, het mRNA en de twee delen van het ribosoom. Niets is verbruikt. De delen van het ribosoom kunnen opnieuw beginnen, op hetzelfde of op een ander mRNA.</p>
<p>Een stopcodon levert dus geen aminozuur. Tel het niet mee als je de lengte van een eiwit bepaalt.</p>`,
    meer: `<p>Wat als het stopcodon ontbreekt, bijvoorbeeld door een mutatie?</p>
<p>Het ribosoom leest dan door, de uitloop in. Ten slotte komt het in de poly-A-staart. AAA is het codon voor lysine. Er komt dus een rij lysines achter aan de keten.</p>
<p>Aan het eind van het mRNA loopt het ribosoom vast. Er is geen codon meer, en ook geen stopcodon. De cel herkent zo’n vastgelopen ribosoom. Ze breekt het mRNA af en ook het eiwit dat eraan hangt.</p>
<p>Zo voorkomt de cel dat een fout mRNA steeds opnieuw een verkeerd eiwit oplevert.</p>`
  },
  'l-polysoom': {
    snap: `<p>Zie het mRNA als één recept en de ribosomen als koks die er achter elkaar langs lopen.</p>
<ul><li>Elke kok begint bij het startcodon en loopt naar het stopcodon.</li>
<li>Elke kok maakt zijn eigen, hele eiwit.</li>
<li>Is de eerste een stukje op weg, dan is het begin weer vrij voor de volgende.</li></ul>
<p>De ribosomen werken dus niet samen aan één eiwit. Ze zitten ook niet op een vaste plek: ze schuiven allemaal dezelfde kant op.</p>
<p>In het beeld zie je het aan de ketens. Een ribosoom dat bijna bij het eind is, heeft een lange keten. Een ribosoom dat net is begonnen, heeft een korte.</p>`
  },
  'l-ribosomen': {
    meer: `<p>Vrije ribosomen en ribosomen op het ER zijn dezelfde ribosomen. Het verschil zit in het eiwit dat ze op dat moment maken.</p>
<div class="tabelvak"><table><thead><tr><th>ribosoom</th><th>het eiwit is bestemd voor</th></tr></thead><tbody>
<tr><td>los in het grondplasma</td><td>het grondplasma, de kern, mitochondriën</td></tr>
<tr><td>op het ER</td><td>het celmembraan, lysosomen, of buiten de cel</td></tr></tbody></table></div>
<p>Elk ribosoom begint los. De eerste aminozuren van de keten bepalen of het naar het ER verhuist. Hoe dat werkt, zie je in het lab Eiwitten in de cel.</p>
<p>Een cel die veel eiwit uitscheidt, zoals een kliercel, heeft daarom veel ER met ribosomen.</p>`
  },

  /* ---------- Genmutaties ---------- */
  'm-punt': {
    snap: `<p>Een gen is een tekst van vier letters. Bij een puntmutatie is er één letter anders.</p>
<p>Het woord <b>basenpaar</b> is hier belangrijk. DNA heeft twee strengen. Stond er eerst C tegenover G, en wordt de C een T, dan staat er na de volgende verdubbeling T tegenover A. De verandering zit dan in beide strengen en gaat mee naar alle dochtercellen.</p>
<p>Wat de mutatie doet, hangt af van het codon waarin ze zit. Er zijn drie uitkomsten:</p>
<ul><li>het aminozuur blijft gelijk;</li>
<li>er komt een ander aminozuur;</li>
<li>er ontstaat een stopcodon.</li></ul>
<p>De volgende stappen laten ze één voor één zien.</p>`,
    meer: `<p>Mutaties zijn heel gewoon. Ieder mens heeft enkele tientallen basen die bij geen van beide ouders zo voorkwamen. Ze zijn ontstaan in de eicel of de zaadcel.</p>
<p>De meeste hebben geen merkbaar gevolg. Maar een klein deel van het DNA bevat de code voor eiwitten. Een mutatie komt dus meestal ergens anders terecht.</p>
<p>Buiten de coderende delen is een mutatie niet altijd onschuldig. Daar liggen ook de stukken die regelen wanneer en hoe sterk een gen wordt afgelezen. Een verandering daar kan de hoeveelheid eiwit veranderen, terwijl het eiwit zelf gelijk blijft.</p>`
  },
  'm-stil': {
    snap: `<p>Bij de meeste aminozuren horen meer codons. Een voorbeeld uit de tabel:</p>
<div class="tabelvak"><table><thead><tr><th></th><th>codon in mRNA</th><th>aminozuur</th></tr></thead><tbody>
<tr><td>voor de mutatie</td><td>CUU</td><td>leucine</td></tr>
<tr><td>na de mutatie</td><td>CUC</td><td>leucine</td></tr></tbody></table></div>
<p>Het DNA is veranderd. Het mRNA is veranderd. Het eiwit niet.</p>
<p>Zo ga je na of een mutatie stil is: schrijf het oude en het nieuwe codon op en zoek ze allebei op. Gok niet op grond van de plek. Alleen de tabel geeft zekerheid.</p>`,
    meer: `<p>Stil betekent: dezelfde volgorde van aminozuren. Het betekent niet altijd: geen enkel gevolg.</p>
<ul><li><b>Snelheid.</b> Voor sommige codons zijn er veel tRNA’s in de cel, voor andere weinig. Bij een zeldzaam codon moet het ribosoom langer wachten. De keten vouwt terwijl hij groeit, dus een andere snelheid kan soms een andere vouwing geven.</li>
<li><b>Knippen.</b> Ook in exons liggen basen waaraan het knipcomplex een exon herkent. Verandert zo’n base, dan kan het exon worden overgeslagen.</li></ul>
<p>Zulke gevallen zijn zeldzaam, maar ze bestaan. Onderzoekers noemen een stille mutatie daarom liever <i>synoniem</i>.</p>`
  },
  'm-stop': {
    snap: `<p>Een voorbeeld met een ander codon dan in het beeld.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>codon in mRNA</th><th>betekenis</th></tr></thead><tbody>
<tr><td>voor de mutatie</td><td>UAC</td><td>tyrosine</td></tr>
<tr><td>na de mutatie</td><td>UAA</td><td>stop</td></tr></tbody></table></div>
<p>Het ribosoom weet niet dat dit stopcodon er niet hoort. Het doet wat het altijd doet: de keten loslaten.</p>
<p>Alles wat na dit codon komt, wordt niet meer vertaald. Het eiwit mist dus zijn hele achterste deel. Een half eiwit kan zijn werk meestal niet doen.</p>
<p>Vergelijk dat met de vorige twee stappen: daar bleef de lengte van het eiwit gelijk.</p>`,
    meer: `<p>Vaak komt het halve eiwit er niet eens. De cel heeft een controle op mRNA.</p>
<p>Bij het splicen blijft op elke las tussen twee exons een groepje eiwitten achter. Het eerste ribosoom dat het mRNA leest, veegt die eiwitten weg. Normaal ligt het stopcodon in het laatste exon. Dan zijn alle lassen schoon als het ribosoom stopt.</p>
<p>Staat er een stopcodon te vroeg, dan stopt het ribosoom terwijl er verderop nog lassen met eiwitten liggen. Dat is het teken: dit mRNA klopt niet. De cel breekt het af.</p>
<p>Het gevolg is dan niet een kort eiwit, maar bijna geen eiwit.</p>`
  },
  'm-raam': {
    snap: `<p>Neem een zin van woorden met drie letters, zonder spaties. Midden in de zin valt één letter weg.</p>
<div data-uh-anim="leesraam-weg"></div>
<p>Het eerste woord klopt nog. Vanaf de plek van de fout is alles onzin. Zet je een letter extra, dan gebeurt hetzelfde.</p>
<p>Het ribosoom leest net zo. Het telt drie basen, weer drie, weer drie. Het weet niet dat er één ontbreekt. Het <b>leesraam</b> is verschoven.</p>
<p>Vergelijk met een substitutie: daar verandert één woord en blijft de rest goed.</p>`,
    meer: `<p>Na een verschuiving van het leesraam volgt meestal snel een stopcodon. Dat is te beredeneren.</p>
<p>In het goede leesraam staat er één stopcodon: aan het eind. In een verschoven leesraam zijn de codons zo goed als willekeurig. Van de 64 codons zijn er 3 een stopcodon. Dat is ongeveer 1 op de 21.</p>
<p>Gemiddeld komt het ribosoom dus na een stuk of twintig verkeerde codons een stopcodon tegen.</p>
<p>Het eiwit is daardoor dubbel fout: de aminozuren na de mutatie kloppen niet, en de keten is te kort.</p>`
  },
  'm-sikkel': {
    snap: `<p>Volg de fout van DNA tot bloedcel.</p>
<div class="tabelvak"><table><thead><tr><th>niveau</th><th>normaal</th><th>sikkelcel</th></tr></thead><tbody>
<tr><td>coderende streng</td><td>GAG</td><td>GTG</td></tr>
<tr><td>mRNA</td><td>GAG</td><td>GUG</td></tr>
<tr><td>aminozuur</td><td>glutaminezuur</td><td>valine</td></tr></tbody></table></div>
<p>Eén base anders geeft één aminozuur anders. De rest van de keten is gelijk.</p>
<p>Toch is het gevolg groot. Heeft het veranderde hemoglobine zijn O₂ afgegeven, dan plakken de moleculen aan elkaar tot lange, stijve draden. Die draden duwen de rode bloedcel in de vorm van een sikkel.</p>
<p>Sikkelcellen zijn stug. Ze lopen vast in haarvaten en gaan snel kapot.</p>`,
    meer: `<p>Sikkelcelziekte was de eerste ziekte waarvan de oorzaak tot op het molecuul werd gevonden.</p>
<ul><li>In 1949 liet Linus Pauling zien dat hemoglobine van patiënten in een elektrisch veld anders beweegt dan gewoon hemoglobine. Het molecuul zelf was dus anders.</li>
<li>In 1956 vond Vernon Ingram het verschil: één aminozuur.</li></ul>
<p>Dat was nieuw. Het bewees dat een gen de volgorde van aminozuren in een eiwit bepaalt, en dat één verandering daarin een ziekte kan geven.</p>
<p>De ziekte is recessief. Iemand wordt ziek als het gen van beide ouders is veranderd.</p>`,
    voorkennis: [{ naar: '../ademhaling/ademhaling-vwo.html', tekst: 'Gaswisseling en hemoglobine', waarom: 'Daar zie je hoe hemoglobine O₂ bindt en weer afgeeft.' }]
  },
  'm-hemo': {
    snap: `<p>Hemoglobine is niet één keten, maar een pakketje van vier.</p>
<ul><li>twee ketens van de soort alfa;</li>
<li>twee ketens van de soort bèta.</li></ul>
<p>Voor elke soort is er een eigen gen. De mutatie van sikkelcelziekte zit in het gen voor de bètaketen. De alfaketens zijn gewoon.</p>
<p>Daarom staat er <i>in twee daarvan</i>. Elk molecuul hemoglobine krijgt twee bètaketens van hetzelfde gen. Is dat gen veranderd, dan zit het verkeerde aminozuur er dus twee keer in.</p>
<p>Zoek in de foto de vier ketens op en kijk waar ze elkaar raken.</p>`
  },
  'm-microscoop': {
    meer: `<p>Waarom komt een schadelijk allel zo veel voor? In delen van Afrika draagt meer dan een op de tien mensen het.</p>
<p>Het antwoord is malaria. De parasiet van malaria groeit in rode bloedcellen. Bij iemand met één veranderd en één normaal allel groeit de parasiet slechter. Zo iemand is geen patiënt en overleeft malaria vaker.</p>
<div class="tabelvak"><table><thead><tr><th>allelen</th><th>sikkelcelziekte</th><th>malaria</th></tr></thead><tbody>
<tr><td>twee normale</td><td>nee</td><td>vatbaar</td></tr>
<tr><td>één van elk</td><td>nee</td><td>deels beschermd</td></tr>
<tr><td>twee veranderde</td><td>ja</td><td></td></tr></tbody></table></div>
<p>In een gebied met malaria krijgen dragers gemiddeld de meeste nakomelingen. Daardoor verdwijnt het allel niet.</p>`
  },

  /* ---------- Grote mutaties, kanker en herstel ---------- */
  'g-chromosoom': {
    snap: `<p>Bij een genmutatie verandert er iets binnen één gen. Bij een chromosoommutatie gaat het om een heel stuk chromosoom, met tientallen tot honderden genen.</p>
<p>Noem de stukken van een chromosoom A tot en met F.</p>
<div class="tabelvak"><table><thead><tr><th>mutatie</th><th>volgorde</th><th>hoeveelheid DNA</th></tr></thead><tbody>
<tr><td>normaal</td><td>A B C D E F</td><td></td></tr>
<tr><td>deletie</td><td>A B E F</td><td>minder</td></tr>
<tr><td>duplicatie</td><td>A B C D C D E F</td><td>meer</td></tr>
<tr><td>inversie</td><td>A B D C E F</td><td>gelijk</td></tr></tbody></table></div>
<p>De genen zelf zijn meestal heel gebleven. Wat verandert, is hoeveel exemplaren de cel ervan heeft, of op welke plek ze liggen.</p>`,
    meer: `<p>Een duplicatie is ook een bron van nieuwe genen.</p>
<p>Na een duplicatie heeft een cel een gen dubbel. Het ene exemplaar doet het oude werk. Het andere is over. Mutaties daarin zijn niet meteen schadelijk. Over veel generaties kan het een iets andere taak krijgen.</p>
<p>Zo zijn hele families van genen ontstaan.</p>
<ul><li>De genen voor de alfa- en de bètaketen van hemoglobine stammen af van één oergen. Ook myoglobine, dat O₂ vasthoudt in spieren, hoort bij die familie.</li>
<li>De genen voor het zien van rood en van groen liggen naast elkaar op het X-chromosoom en lijken sterk op elkaar.</li></ul>`
  },
  'g-translocatie': {
    snap: `<p>Verwar een translocatie niet met crossing-over.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>crossing-over</th><th>translocatie</th></tr></thead><tbody>
<tr><td>tussen</td><td>de twee chromosomen van één paar</td><td>chromosomen van verschillende paren</td></tr>
<tr><td>wat wisselt</td><td>overeenkomstige stukken</td><td>stukken met heel andere genen</td></tr>
<tr><td>is het een mutatie?</td><td>nee, het hoort bij de meiose</td><td>ja</td></tr></tbody></table></div>
<p>Na een translocatie liggen genen op een chromosoom waar ze niet horen. De genen zelf zijn vaak nog heel.</p>
<p>Kijk in de foto bij de pijlen: daar zitten twee chromosomen aan elkaar vast.</p>`,
    meer: `<p>Soms ligt de breuk van een translocatie midden in een gen. Dan kunnen twee halve genen aan elkaar komen te zitten.</p>
<p>Een bekend voorbeeld vind je bij een vorm van leukemie. In één bloedstamcel wisselen chromosoom 9 en chromosoom 22 een stuk uit. Op de las ontstaat een nieuw gen uit twee helften. Het eiwit daarvan geeft de cel voortdurend het signaal om te delen.</p>
<p>Omdat dit eiwit alleen in de kankercellen voorkomt, kon er een medicijn tegen worden gemaakt dat precies dit eiwit blokkeert. Gezonde cellen hebben er weinig last van.</p>`,
    voorkennis: [{ stap: 'g-chromosoom', tekst: 'Stap: Chromosoommutaties', waarom: 'Daar staan de andere mutaties waarbij een stuk chromosoom verandert.' }]
  },
  'g-down': {
    snap: `<p>Volg de chromosomen 14 en 21 bij een ouder met deze translocatie. Eén chromosoom 21 zit vast aan een chromosoom 14. Noem dat het lange chromosoom.</p>
<ol><li>De ouder heeft: één los 14, één los 21 en het lange chromosoom.</li>
<li>Bij de meiose worden die drie verdeeld over de geslachtscellen. Dat kan ongelijk gaan.</li>
<li>Een geslachtscel kan het lange chromosoom krijgen én het losse chromosoom 21.</li>
<li>De andere ouder geeft een gewoon chromosoom 14 en 21.</li>
<li>Tel het DNA van chromosoom 21 in het kind: lang, los, en dat van de andere ouder.</li></ol>
<p>Het kind heeft 46 chromosomen. Kijk dus niet alleen naar het aantal.</p>`,
    meer: `<p>De translocatie is niet de gewone oorzaak van het downsyndroom. Bij ruim negen van de tien kinderen is het anders gegaan.</p>
<p>Tijdens de meiose gaan de twee chromosomen 21 dan niet uit elkaar. Eén geslachtscel krijgt er twee. Na de bevruchting heeft het kind drie losse chromosomen 21 en in totaal 47 chromosomen. Geen van de ouders is drager.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>niet uit elkaar gegaan</th><th>translocatie</th></tr></thead><tbody>
<tr><td>chromosomen bij het kind</td><td>47</td><td>46</td></tr>
<tr><td>ouder is drager</td><td>nee</td><td>kan</td></tr>
<tr><td>kans bij een volgend kind</td><td>klein</td><td>veel groter</td></tr></tbody></table></div>
<p>Daarom onderzoekt men bij een translocatie ook de chromosomen van de ouders.</p>`
  },
  'g-genoom': {
    snap: `<p>Er zijn drie niveaus van mutaties. Ze verschillen in schaal.</p>
<div class="tabelvak"><table><thead><tr><th>soort</th><th>wat verandert</th></tr></thead><tbody>
<tr><td>genmutatie</td><td>een of enkele basen in één gen</td></tr>
<tr><td>chromosoommutatie</td><td>een stuk van een chromosoom</td></tr>
<tr><td>genoommutatie</td><td>het aantal chromosomen</td></tr></tbody></table></div>
<p>Bij een genoommutatie zijn er twee mogelijkheden.</p>
<ul><li>Eén chromosoom te veel of te weinig, zoals drie keer chromosoom 21.</li>
<li>Een hele set erbij: polyploïdie. Een gewone cel heeft twee sets (2n). Een plant met 2n = 14 heeft een set van 7. Een ras met vier sets heeft dan 4 × 7 = 28 chromosomen.</li></ul>`,
    meer: `<p>Veel gewassen zijn polyploïd. De cellen zijn groter, en daardoor vaak ook de bladeren, vruchten en zaden.</p>
<div class="tabelvak"><table><thead><tr><th>gewas</th><th>aantal sets</th></tr></thead><tbody>
<tr><td>banaan uit de winkel</td><td>3</td></tr>
<tr><td>aardappel</td><td>4</td></tr>
<tr><td>broodtarwe</td><td>6</td></tr>
<tr><td>aardbei</td><td>8</td></tr></tbody></table></div>
<p>Een oneven aantal sets geeft problemen bij de meiose. Chromosomen moeten daar paren vormen, en met drie van elk lukt dat niet. Er ontstaan bijna geen goede geslachtscellen. Daarom heeft een banaan geen pitten.</p>
<p>Bij dieren is polyploïdie zeldzaam. Bij de mens is een embryo met een extra set niet levensvatbaar.</p>`
  },
  'g-oorzaken': {
    snap: `<p>Mutaties hebben twee bronnen.</p>
<ul><li><b>Van binnenuit.</b> Bij het kopiëren van DNA zet DNA-polymerase heel af en toe een verkeerde base neer. Dit gebeurt altijd, ook zonder invloed van buiten.</li>
<li><b>Van buitenaf.</b> Straling of stoffen beschadigen het DNA. Alles wat de kans op mutaties vergroot, heet mutageen.</li></ul>
<p>Elke mutagene invloed doet iets anders.</p>
<div class="tabelvak"><table><thead><tr><th>invloed</th><th>schade</th></tr></thead><tbody>
<tr><td>uv-straling</td><td>plakt twee buren in dezelfde streng aan elkaar</td></tr>
<tr><td>röntgenstraling</td><td>breekt een of beide strengen</td></tr>
<tr><td>stoffen in tabaksrook</td><td>hechten zich aan een base</td></tr></tbody></table></div>
<p>Schade is nog geen mutatie. Dat wordt het pas als de fout niet wordt hersteld.</p>`,
    meer: `<p>Hoe weet je of een stof mutageen is? Een veelgebruikte eerste proef werkt met bacteriën.</p>
<ol><li>Neem bacteriën die door een mutatie een bepaald aminozuur niet zelf kunnen maken. Zonder dat aminozuur in de voedingsbodem groeien ze niet.</li>
<li>Zet ze op een bodem zonder dat aminozuur, met en zonder de stof.</li>
<li>Soms herstelt een nieuwe mutatie toevallig de oude fout. Zo’n bacterie groeit wel en vormt een kolonie.</li></ol>
<p>Tel de kolonies. Staan er met de stof veel meer dan zonder, dan veroorzaakt de stof mutaties.</p>
<p>De proef is snel en goedkoop. Een stof die hier opvalt, wordt daarna verder onderzocht.</p>`
  },
  'g-herstel': {
    snap: `<p>Het herstel van schade in één streng gaat in vier stappen.</p>
<ol><li><b>Vinden.</b> Een enzym schuift langs het DNA en voelt een bobbel of een plek die niet past.</li>
<li><b>Knippen.</b> Een enzym knipt aan weerszijden van de schade. Een kort stukje van die ene streng gaat eruit.</li>
<li><b>Vullen.</b> DNA-polymerase vult het gat. Tegenover elke base van de hele streng zet het de passende base.</li>
<li><b>Sluiten.</b> Ligase maakt het laatste gaatje in de streng dicht.</li></ol>
<p>Dit werkt alleen als de schade in één streng zit. De andere streng moet op die plek nog goed zijn.</p>`,
    meer: `<p>Soms breken beide strengen op dezelfde plek. Dan is er geen hele streng meer als voorbeeld. De cel heeft twee manieren om zo’n breuk te maken.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>uiteinden aan elkaar zetten</th><th>herstel met een kopie</th></tr></thead><tbody>
<tr><td>voorbeeld</td><td>geen</td><td>het zusterchromatide</td></tr>
<tr><td>nauwkeurig</td><td>vaak een paar basen weg of erbij</td><td>ja</td></tr>
<tr><td>kan wanneer</td><td>altijd</td><td>na het kopiëren van het DNA</td></tr></tbody></table></div>
<p>De eiwitten voor het nauwkeurige herstel zijn belangrijk. De genen BRCA1 en BRCA2 coderen voor zulke eiwitten. Wie een kapot allel erft, heeft een grotere kans op borstkanker.</p>
<p>Deze twee manieren van herstel kom je weer tegen in het lab DNA veranderen en veredelen.</p>`
  },
  'g-gasrem': {
    snap: `<p>De namen zijn verwarrend. Beide soorten genen zijn gewone, nuttige genen.</p>
<ul><li>Een <b>proto-oncogen</b> codeert voor een eiwit dat de cel aanzet tot delen, bijvoorbeeld bij groei of bij het dichten van een wond. <i>Proto</i> betekent: voorloper. Pas na een mutatie kan het een gen worden dat kanker bevordert.</li>
<li>Een <b>tumorsuppressorgen</b> codeert voor een eiwit dat de deling tegenhoudt, bijvoorbeeld zolang het DNA beschadigd is.</li></ul>
<p>Een gezonde cel deelt alleen als het gas wordt ingedrukt en de rem los is.</p>
<p>Eén mutatie is zelden genoeg voor kanker. Er moeten in dezelfde cel meer veranderingen bij elkaar komen. Kijk bij <i>Vrij proberen → Gas en rem</i> wat elke mutatie doet.</p>`,
    meer: `<p>Het bekendste tumorsuppressorgen codeert voor het eiwit p53. In ongeveer de helft van alle tumoren bij mensen is dit gen veranderd.</p>
<p>p53 komt in actie als het DNA is beschadigd. Het zet andere genen aan. Daardoor gebeurt het volgende.</p>
<ol><li>De celcyclus stopt. De cel kopieert zijn DNA niet.</li>
<li>De herstelenzymen krijgen tijd.</li>
<li>Lukt het herstel niet, dan start de cel zijn eigen afbraak: geprogrammeerde celdood.</li></ol>
<p>Een cel zonder werkend p53 deelt door met beschadigd DNA. In zo’n cel stapelen mutaties zich sneller op.</p>`,
    voorkennis: [{ naar: '../dna-kopieren/index.html', tekst: 'DNA kopiëren en lezen', waarom: 'Daar zie je wanneer in de celcyclus het DNA wordt gekopieerd.' }]
  },

  /* ---------- De ziekte van Duchenne ---------- */
  'd-gen': {
    meer: `<p>Een paar getallen laten zien hoe groot dit gen is.</p>
<div class="tabelvak"><table><tbody>
<tr><td>lengte van het gen</td><td>ruim 2 miljoen basenparen</td></tr>
<tr><td>lengte van het rijpe mRNA</td><td>ongeveer 14 000 basen</td></tr>
<tr><td>deel dat intron is</td><td>meer dan 99%</td></tr>
<tr><td>tijd voor één afschrift</td><td>ongeveer 16 uur</td></tr></tbody></table></div>
<p>Een groot gen is een groot doelwit. De kans dat er ergens iets misgaat, is groter dan bij een klein gen. Bij ongeveer een derde van de jongens met Duchenne is de mutatie nieuw: de moeder is dan geen draagster.</p>`
  },
  'd-schokdemper': {
    snap: `<p>Een spiervezel trekt samen doordat eiwitdraden binnenin langs elkaar schuiven. Die kracht moet naar buiten: naar het bindweefsel om de vezel en zo naar de pees.</p>
<p>Het celmembraan zit daartussen. Het is dun en kwetsbaar. Dystrofine is de verbinding die de kracht doorgeeft:</p>
<p class="uh-som">actine binnenin → dystrofine → eiwitten in het membraan → bindweefsel buiten</p>
<p>Zonder dystrofine hangt het membraan los van het skelet van de cel. Bij elke samentrekking komen er scheurtjes in.</p>
<p>Door de scheurtjes lekt de vezel. Na verloop van tijd sterft hij af. Vet en bindweefsel nemen de plek in. De spier wordt dikker, maar zwakker.</p>`,
    meer: `<p>De lekkende vezels zijn te meten in het bloed. In spiervezels zit veel van het enzym creatinekinase. In het bloed hoort er weinig van te zitten.</p>
<p>Bij een jongen met Duchenne is de hoeveelheid in het bloed tientallen keren zo hoog, al vóór de eerste klachten. Een arts die de ziekte vermoedt, laat dit daarom als eerste meten. DNA-onderzoek geeft daarna zekerheid.</p>
<p>Ook het hart en de ademhalingsspieren bevatten dystrofine. Op latere leeftijd bepalen vooral die spieren hoe het met een patiënt gaat.</p>`,
    voorkennis: [{ naar: '../spieren/index.html', tekst: 'Spieren', waarom: 'Daar zie je hoe actine en myosine een spiervezel laten samentrekken.' }]
  },
  'd-x': {
    snap: `<p>Het gaat om het aantal exemplaren van het gen.</p>
<ul><li>Een jongen heeft XY: één X, dus één gen voor dystrofine. Is dat veranderd, dan is er geen reserve.</li>
<li>Een meisje heeft XX: twee genen. Eén goed gen levert genoeg dystrofine.</li></ul>
<p>Een kruising: de moeder is draagster, de vader is gezond.</p>
<div class="tabelvak"><table><thead><tr><th></th><th>X van vader</th><th>Y van vader</th></tr></thead><tbody>
<tr><td>goed X van moeder</td><td>dochter, geen draagster</td><td>zoon, gezond</td></tr>
<tr><td>veranderd X van moeder</td><td>dochter, draagster</td><td>zoon met Duchenne</td></tr></tbody></table></div>
<p>Een zoon krijgt zijn X altijd van zijn moeder. Een vader geeft de ziekte dus niet door aan zijn zoon.</p>`,
    meer: `<p>Waarom staat er <i>meestal</i>? In elke cel van een vrouw is één van de twee X-chromosomen uitgeschakeld. Welke van de twee, is in het vroege embryo per cel door toeval bepaald.</p>
<p>Een draagster heeft dus twee soorten spiercelkernen: met het goede gen aan, en met het veranderde gen aan. Meestal is de verdeling ongeveer half om half en maakt de spier genoeg dystrofine.</p>
<p>Valt de verdeling toevallig ongunstig uit, dan kan een draagster wel klachten krijgen, bijvoorbeeld aan het hart. Draagsters krijgen daarom het advies hun hart te laten controleren.</p>`,
    voorkennis: [{ naar: '../genen-aan-uit/index.html', tekst: 'Genen aan en uit', waarom: 'Daar zie je hoe een cel een heel X-chromosoom uitschakelt.' }]
  },
  'd-duchenne': {
    snap: `<p>Een exon bevat niet altijd een aantal basen dat deelbaar is door drie. Een codon kan beginnen in het ene exon en eindigen in het volgende. In het beeld zie je dat aan de vorm van de rand: twee exons passen als puzzelstukjes.</p>
<p>Valt er een stuk weg, dan komen twee randen naast elkaar die niet bij elkaar horen. Reken het na met het aantal basen dat ontbreekt.</p>
<p>Stel dat er 200 basen ontbreken.</p>
<p class="uh-som">200 : 3 = 66, rest 2</p>
<p>De rest is niet nul. Na het gat staat het ribosoom dus twee basen verkeerd. Alle codons daarna zijn anders, tot er een stopcodon komt.</p>`,
    meer: `<p>De ontbrekende stukken liggen niet overal in het gen even vaak. De meeste liggen in een gebied rond exon 45 tot en met 55. Het DNA breekt daar kennelijk makkelijker.</p>
<p>Daarom laat dit lab exon 43 tot en met 54 zien. En daarom zijn de eerste RNA-pleisters gemaakt voor exons in dit gebied.</p>
<p>Voor de diagnose telt een laboratorium van elk van de 79 exons hoeveel exemplaren er zijn. Zo is te zien welke exons ontbreken. Daarna kan men uitrekenen of het leesraam nog klopt.</p>`,
    voorkennis: [{ stap: 'm-raam', tekst: 'Stap: Het leesraam verschuift', waarom: 'Daar staat wat er gebeurt als het aantal basen niet meer in groepjes van drie past.' }]
  },
  'd-becker': {
    snap: `<p>Stel dat er 300 basen ontbreken.</p>
<p class="uh-som">300 : 3 = 100, rest 0</p>
<p>Er vallen precies honderd codons weg. Na het gat leest het ribosoom weer goed. Het eiwit mist honderd aminozuren in het midden, maar het begin en het eind kloppen.</p>
<p>Voor dystrofine is dat belangrijk. Het eiwit is een lange staaf met aan elk eind een haak.</p>
<ul><li>De ene haak houdt actine vast.</li>
<li>De andere haak zit aan het membraan.</li>
<li>Het middenstuk is een lang, veerkrachtig touw.</li></ul>
<p>Een korter touw met twee goede haken verbindt nog steeds. Een eiwit zonder de tweede haak verbindt niets.</p>`,
    meer: `<p>De grootte van het gat zegt weinig over de ernst. Er is een patiënt beschreven die bijna de helft van het gen miste. Hij had een lichte vorm van Becker en kon op hoge leeftijd nog lopen. Het leesraam klopte, en beide haken waren er.</p>
<p>Dat bracht onderzoekers op een idee voor gentherapie. Het hele gen past niet in een virus dat als transportmiddel wordt gebruikt. Een sterk ingekorte versie, met alleen de haken en een stukje touw, past wel.</p>
<p>Zo’n mini-gen geneest de ziekte niet. Het doel is van Duchenne een lichtere vorm te maken.</p>`
  },
  'd-pleister': {
    snap: `<p>Een RNA-pleister werkt bij het splicen.</p>
<ol><li>De pleister is een kort, kunstmatig stukje van ongeveer twintig tot dertig basen.</li>
<li>Het past op één exon in het pre-mRNA en blijft daar zitten.</li>
<li>Het knipcomplex herkent dat exon nu niet meer. Het knipt het weg, samen met de introns ernaast.</li>
<li>In het mRNA ontbreekt nu een exon extra.</li></ol>
<p>Dat klinkt als nog meer schade. Reken het na met eigen getallen: er ontbraken 200 basen, het afgeplakte exon heeft er 100.</p>
<p class="uh-som">200 + 100 = 300, en 300 : 3 = 100, rest 0</p>
<p>Het leesraam klopt weer. Het eiwit is korter, maar heeft een goed eind: Duchenne lijkt dan meer op Becker.</p>`,
    meer: `<p>Hoe goed werkt het in de praktijk? Daarover is discussie.</p>
<ul><li>Een pleister past bij één exon. De pleister voor exon 51 is bruikbaar voor ongeveer een op de acht patiënten. Voor andere mutaties zijn andere pleisters nodig.</li>
<li>De pleister komt moeilijk in spiervezels terecht, en nog moeilijker in het hart.</li>
<li>Bij patiënten ontstaat weinig dystrofine: een klein deel van de normale hoeveelheid.</li></ul>
<p>In de Verenigde Staten zijn enkele pleisters toegelaten. In Europa is de eerste afgewezen, omdat niet was aangetoond dat patiënten er merkbaar beter door gaan lopen.</p>
<p>Zo zie je dat een idee dat klopt op papier nog geen bewezen behandeling is.</p>`,
    voorkennis: [{ stap: 'r-splicing', tekst: 'Stap: Splicing', waarom: 'Daar staat hoe het knipcomplex bepaalt wat een exon is.' }]
  },

  vervolg: [
    { naar: '../eiwitten-in-de-cel/index.html', tekst: 'Eiwitten in de cel', waarom: 'Daar zie je hoe de keten vouwt en hoe een eiwit op zijn plek in de cel komt.' },
    { naar: '../genen-aan-uit/index.html', tekst: 'Genen aan en uit', waarom: 'Daar ga je verder met de vraag welke genen een cel afleest en welke niet.' },
    { naar: '../dna-veranderen/index.html', tekst: 'DNA veranderen en veredelen', waarom: 'Daar zie je hoe onderzoekers zelf een gen knippen, plakken en aanpassen.' }
  ]
};
