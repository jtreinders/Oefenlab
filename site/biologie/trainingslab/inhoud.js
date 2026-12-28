// Onderdelen van "Grafieken onderzoeken" (Vrij proberen). De vragen worden niet meer in Oefenen gebruikt.
export const modules = [
  {
    id:'energiesystemen', name:'Energiesystemen',
    intro:'Vergelijk ATP-CP, anaerobe glycolyse en aerobe energievoorziening tijdens één inspanning. Intensiteit is hier hoe hard je gaat, als percentage van je allerhardste inspanning (100% = alles geven).',
    help:'ATP levert direct energie voor spierarbeid. De drie systemen vullen ATP aan. De grafiek toont relatieve bijdragen die samen 100% zijn.',
    task:'Voorspel welk systeem in de eerste en in de laatste seconde de grootste bijdrage levert. Lees af wanneer aeroob en anaerobe glycolyse elkaar kruisen. Verander de intensiteit en vergelijk.',
    steps:[
      ['Drie systemen werken tegelijk','De spieren gebruiken ATP. Creatinefosfaat (CP) helpt snel om ATP aan te vullen. Ook de andere twee systemen dragen vanaf de eerste seconde bij.',0],
      ['Anaerobe glycolyse groeit','Bij anaerobe glycolyse komt snel energie beschikbaar uit glucose of glycogeen. De koolhydraatafbraak vraagt voor deze stap geen zuurstof.',13],
      ['Aeroob neemt toe','De aerobe energievoorziening gebruikt zuurstof. Naarmate de inspanning duurt, wordt de aerobe bijdrage in dit lesmodel groter.',38],
      ['Lees een aandeel','Een grotere bijdrage in procenten zegt op zichzelf niets over hoeveel joule of watt de spier levert. Kijk ook naar wat de verticale as meet.',100]],
    questions:[
      ['Welk molecuul levert direct energie in spiercellen?', 'ATP', 'Zuurstof', 'Water', 'De drie systemen vullen dit molecuul aan.', 'ATP wordt onder meer gebruikt bij het samentrekken van spieren.'],
      ['Welk systeem gebruikt creatinefosfaat direct?', 'ATP-CP', 'Anaerobe glycolyse', 'Aerobe energievoorziening', 'CP staat voor creatinefosfaat.', 'Creatinefosfaat helpt kort en snel om ATP aan te vullen.'],
      ['Wat gebeurt met de drie systemen in het model?', 'Ze werken tegelijk met wisselende bijdragen', 'Ze wachten elk tot het vorige systeem uitvalt', 'Ze dragen altijd exact evenveel bij', 'Denk aan overlap tijdens dezelfde seconde.', 'De verhoudingen veranderen door de tijd.'],
      ['Wat gebruikt aerobe energievoorziening?', 'Zuurstof', 'Alleen creatinefosfaat', 'Uitsluitend opgeslagen ATP', 'Aeroob betekent met zuurstof.', 'Het systeem kan met zuurstof veel ATP aanvullen.'],
      ['Wat wordt bij glycolyse afgebroken?', 'Glucose of glycogeen dat glucose levert', 'Botweefsel', 'Creatinefosfaat', 'Glyco verwijst naar suiker.', 'Koolhydraten leveren de grondstof voor glycolyse.'],
      ['Wat vertelt een grafiekwaarde van 60% aeroob?', '60% van de gemodelleerde ATP-aanvulling komt uit het aerobe systeem', 'De sporter levert 60 watt', 'De sporter verbruikt 60 joule', 'Lees de eenheid op de verticale as.', 'Een aandeel in procenten heeft geen vaste omzetting naar watt.']]
  },
  {
    id:'hartslag', name:'Hartslag en inspanning',
    intro:'Volg de hartslag van Noor, Milan of Sam tijdens een inspanning en in herstel.',
    help:'Hartslagreserve is het verschil tussen de rusthartslag en de maximale hartslag van het fictieve profiel. Het model stuurt naar een doel als percentage van die reserve.',
    task:'Vergelijk twee fictieve sporters bij dezelfde ingestelde intensiteit. Lees hun hartslag en aandeel van de reserve 30 seconden na afloop af. Leg uit waarom dezelfde bpm geen gelijke relatieve intensiteit betekent.',
    steps:[
      ['Begin bij rust','Het gekozen profiel levert rusthartslag en maximum. Het verschil tussen beide waarden noemen we de hartslagreserve.',0],
      ['Hartslag loopt op','Tijdens het werk nadert de hartslag een doelwaarde. Het profiel bepaalt hoe snel die stijging verloopt.',30],
      ['Stop de inspanning','Bij het eind van het werk begint de herstelperiode. De hartslag daalt geleidelijk richting de rustwaarde.',75],
      ['Vergelijk relatief','Bij twee fictieve profielen kan dezelfde bpm een ander deel van de hartslagreserve beslaan.',105]],
    questions:[
      ['Hoe bereken je de hartslagreserve?', 'Maximum min rusthartslag', 'Maximum plus rusthartslag', 'Rusthartslag gedeeld door maximum', 'Het gaat om een verschil tussen twee bpm-waarden.', 'De reserve is de ruimte tussen rust en maximum.'],
      ['Wat betekent bpm?', 'Slagen per minuut', 'Slagen per meter', 'Bloeddruk per minuut', 'Denk aan het aantal hartslagen in één minuut.', 'Bpm staat voor beats per minute.'],
      ['Waarom bereikt het model het doel pas geleidelijk?', 'De reactie heeft een tijdconstante', 'De grafiek wordt willekeurig getekend', 'Er is geen rusthartslag ingesteld', 'Kijk hoe snel de lijn zijn doel nadert.', 'De hartslag verandert in het model geleidelijk tijdens inspanning.'],
      ['Wat gebeurt direct na het werk in dit model?', 'De hartslag begint te dalen', 'De hartslag springt naar nul', 'Het maximum stijgt meteen', 'Volg de lijn net na de overgang.', 'De herstelcurve nadert de rusthartslag geleidelijk.'],
      ['Rust is 60 en maximum is 200 bpm. Hoeveel is 50% van de reserve boven rust?', '130 bpm', '100 bpm', '70 bpm', 'Tel de helft van 140 op bij 60.', '60 + 0,50 × (200 − 60) = 130 bpm.'],
      ['Twee profielen tonen allebei 140 bpm. Wat kan verschillen?', 'Hun aandeel van de hartslagreserve', 'De betekenis van de tijdas', 'Het aantal gemeten slagen per minuut', 'Vergelijk hun rustwaarde en maximum.', 'Dezelfde bpm kan bij ieder profiel een ander relatief deel voorstellen.']]
  },
  {
    id:'belasting', name:'Trainingsbelasting',
    intro:'Maak een trainingsweek en bekijk sessiebelasting, weekbelasting en resterende belasting.',
    help:'Sessiebelasting = minuten × RPE. RPE is hoe zwaar de training voelt, van 1 (heel licht) tot 10 (maximaal). Dat kun je zelf invullen. De restbelasting neemt tussen sessies geleidelijk af.',
    task:'Houd het weektotaal gelijk en zet sessies eerst bij elkaar, daarna verspreid. Lees bij beide weken de hoogste restbelasting af. Verklaar het verschil.',
    steps:[
      ['Reken één sessie uit','Een sessie van 40 minuten met RPE 6 levert 40 × 6 = 240 belastingspunten op.',0],
      ['Tel een week op','Drie even zware sessies leveren drie keer zoveel belastingspunten op. In de grafiek springt het weektotaal per sessie omhoog.',2],
      ['Volg het herstel','Na elke sessie neemt de restbelasting geleidelijk af. Bij een volgende sessie kan er nog belasting over zijn.',4],
      ['Vergelijk de planning','Een gelijke som kan een ander verloop geven. De piek verandert als de sessies dichter bij elkaar komen.',7]],
    questions:[
      ['Wat is de sessiebelasting van 40 minuten met RPE 6?', '240 punten', '46 punten', '24 punten', 'Vermenigvuldig minuten met RPE.', '40 × 6 = 240 belastingspunten.'],
      ['Wat betekent frequentie in deze week?', 'Aantal sessies', 'Intensiteit per minuut', 'Duur van één herstelperiode', 'Tel hoe vaak er een sessie start.', 'Frequentie telt de sessies in zeven dagen.'],
      ['Wat neemt af tussen sessies?', 'Restbelasting', 'Het al opgetelde weektotaal', 'De duur van een afgelopen sessie', 'Volg het modelspoor zonder nieuwe sessie.', 'De restterm daalt door het vereenvoudigde herstel.'],
      ['Wat verandert bij dezelfde sessies dichter bij elkaar?', 'De restbelasting kan hoger oplopen', 'De duur van alle sessies wordt automatisch korter', 'Het weektotaal verdubbelt altijd', 'Kijk hoeveel restbelasting over is vóór de nieuwe sessie.', 'Een nieuw blok telt op bij wat nog over is.'],
      ['Welke combinatie geeft dezelfde sessiebelasting als 40 minuten met RPE 5?', '25 minuten met RPE 8', '50 minuten met RPE 8', '20 minuten met RPE 5', 'Reken met minuten × RPE.', 'Beide komen uit op 200 punten.'],
      ['Hoe krijg je het weektotaal bij vier gelijke sessies?', 'Vermenigvuldig de sessiebelasting met vier', 'Deel de sessiebelasting door vier', 'Tel bij de intensiteit vier procentpunten op', 'Tel de vier gelijke bijdragen op.', 'Het weektotaal is de som van alle sessiebelastingen.']]
  },
  {
    id:'interval', name:'Intervaltraining',
    intro:'Stel werk- en herstelblokken samen en vergelijk gevraagd vermogen, geleverd vermogen en vermoeidheid.',
    help:'Vermogen in watt is arbeid per seconde. In het voorbeeld daalt het werkvermogen als de gemodelleerde vermoeidheid oploopt.',
    task:'Maak twee reeksen met dezelfde werktijd. Halveer de hersteltijd in de tweede reeks. Vergelijk het geleverde vermogen in het laatste werkblok en noteer in welke fase je meet.',
    steps:[
      ['Begin een werkblok','De fictieve sporter heeft een beperkt vermogen in dit rekenvoorbeeld. In een werkblok stijgt de vermoeidheidsindex.',0],
      ['Herstel tussen blokken','In herstel zakt de index. Actief herstel levert een klein vermogen en heeft hier andere herstelparameters.',36],
      ['Herhaal dezelfde vraag','De gevraagde intensiteit blijft gelijk. Het geleverde vermogen kan in het volgende blok lager beginnen.',75],
      ['Vergelijk het laatste werkblok','Kijk naar het verschil tussen gevraagd en geleverd vermogen en gebruik de vermoeidheidsgrafiek om dit te verklaren.',251]],
    questions:[
      ['Wat meet een waarde in watt?', 'Vermogen', 'Totale arbeid', 'Aantal slagen per minuut', 'Watt is joule per seconde.', 'Vermogen is arbeid per tijdseenheid.'],
      ['Wat kan gebeuren bij korter herstel tussen blokken?', 'Meer vermoeidheid bij de start van het volgende blok', 'Vermoeidheid verdwijnt altijd volledig', 'Het gewerkte vermogen wordt automatisch hoger', 'Kijk hoe lang de aflopende curve kan dalen.', 'De resterende vermoeidheid kan stapelen.'],
      ['Wat is de totale werktijd bij 5 × 30 s?', '150 s', '35 s', '300 s', 'Tel alleen de werkperioden.', 'Vijf maal 30 seconden is 150 seconden.'],
      ['Wat stelt de index vermoeidheid voor?', 'Een dimensieloze waarde in dit model', 'Een bloedwaarde', 'Een gemeten aantal watt', 'Kijk naar de eenheid procent.', 'De index vat in het lesmodel één interne toestand samen.'],
      ['Waarom verschillen gevraagd en geleverd werkvermogen?', 'De vermoeidheidsindex verlaagt hier het geleverde vermogen', 'De tijdas loopt achteruit', 'De sporter wisselt na ieder interval', 'Bekijk het verschil bij hoge en lage vermoeidheid.', 'Het model verlaagt de levering als vermoeidheid stijgt.'],
      ['Hoe onderzoek je het effect van rustduur?', 'Verander alleen de rustduur', 'Verander ook profiel en intensiteit', 'Vergelijk een werkblok met een willekeurig herstelpunt', 'Houd andere variabelen gelijk.', 'Dan kun je het verschil aan de veranderde rustduur toeschrijven.']]
  },
  {
    id:'adaptatie', name:'Trainingsadaptatie',
    intro:'Vergelijk vereenvoudigde herstelcurves voor kracht, snelheid en uithoudingsvermogen. Let op: de tijdas is fictief. Het zijn geen echte dagen. Je kunt hier niet aflezen na hoeveel dagen jij het sterkst bent.',
    help:'Het diagram gebruikt een basisindex van 100. Het model telt een langzame aanpassingsbijdrage op en trekt een sneller afnemende vermoeidheidsbijdrage af.',
    task:'Begin met één prikkel en zoek de eerste kruising van index 100. Voeg daarna twee prikkels toe met korte of lange tussenpozen. Leg uit welke aannames het verschil veroorzaken.',
    steps:[
      ['Geef een prikkel','Vlak na de prikkel groeit in dit voorbeeld de vermoeidheidsbijdrage sterker dan de aanpassingsbijdrage.',0],
      ['Volg twee bijdragen','De vermoeidheidsbijdrage daalt sneller dan de aanpassingsbijdrage. Daardoor kan de netto-index herstellen.',1],
      ['Bekijk supercompensatie','Supercompensatie is in dit model de periode waarin de netto-index boven 100 ligt na herstel. De dagen op de tijdas zijn fictief. Bij echte sporters kan dat moment veel eerder of later komen.',3],
      ['Vergelijk het doel','Kracht, snelheid en duur gebruiken elk andere lesparameters. De uitkomst hangt af van die gekozen aannames.',10]],
    questions:[
      ['Hoe ontstaat de netto-index in dit model?', '100 + aanpassing − vermoeidheid', '100 + aanpassing + vermoeidheid', 'Vermoeidheid gedeeld door aanpassing', 'Vermoeidheid verlaagt de uitkomst.', 'De twee bijdragen hebben tegengestelde tekens.'],
      ['Wat betekent supercompensatie hier?', 'De index komt tijdelijk boven 100', 'De index blijft altijd onder 100', 'Vermoeidheid bereikt zijn hoogste waarde', 'Vergelijk de netto-index met de basislijn.', 'Het lesmodel laat een tijdelijke overschrijding van de basisindex zien.'],
      ['Welke bijdrage daalt sneller in dit model?', 'Vermoeidheid', 'Aanpassing', 'De basisindex', 'Bekijk welke curve als eerste weer dicht bij nul komt.', 'Dat verschil in verval maakt de tijdelijke stijging mogelijk.'],
      ['Wat gebeurt als twee prikkels dicht op elkaar volgen?', 'Bijdragen van beide prikkels kunnen overlappen', 'De eerste prikkel wordt uit de grafiek gewist', 'De basisindex springt altijd naar 200', 'Kijk naar de oude curve op de dag van de tweede prikkel.', 'Het model telt de overgebleven en nieuwe bijdragen op.'],
      ['Waarom verschillen de lijnen bij kracht en snelheid?', 'De gekozen modelparameters verschillen', 'De tijdas gebruikt andere dagen', 'Watt en hartslag worden verwisseld', 'Open de modelaannames.', 'Ieder lesprofiel heeft eigen coëfficiënten en vervaltijden.'],
      ['Wat kun je uit deze grafiek afleiden?', 'Wat de gekozen aannames doen met een fictieve herstelcurve', 'De beste persoonlijke trainingsdag voor een leerling', 'Een medische diagnose', 'Alle invoer en uitkomsten horen bij een lesmodel.', 'De curve is bedoeld om oorzaken binnen het model te onderzoeken.']]
  }
];

/* ---------- Je eigen trainingsschema ---------- */

// Compacte schrijfwijze voor een week: "soort:minuten:rpe" per dag, gescheiden door spaties.
export function maakSchema(doel, niveau, week, verhoog = 'duur') {
  const dagen = week.trim().split(/\s+/).map(code => {
    const [soort, minuten = 0, rpe = 1] = code.split(':');
    return {soort, minuten:+minuten, rpe:+rpe};
  });
  const lijst = verhoog ? verhoog.split(',') : [];
  return {doel, niveau, dagen, verhoog:{duur:lijst.includes('duur'), keer:lijst.includes('keer'), zwaarte:lijst.includes('zwaarte')}};
}

export const UITLEG = [
  {id:'tr-waarom', titel:'Waarom trainen werkt', beeld:'adaptatie',
    tekst:'<p>Een training is een <strong>prikkel</strong>: je vraagt meer van je lichaam dan het gewend is.</p><p>Direct daarna ben je <strong>vermoeid</strong>. Je kunt dan even minder. Daarna volgt <strong>herstel</strong>.</p><p>Je lichaam herstelt niet alleen. Het past zich ook aan en kan daarna net iets meer dan eerst. Dat heet <strong>supercompensatie</strong>.</p><p>Lees eerst de verticale as: dit is de <strong>prestatie-index</strong>. Als de lijn omhooggaat, kun je in dit model meer.</p>',
    bijschrift:'Eén training (lichte band) en het herstel daarna. De tijd is fictief: hoe lang herstel duurt, verschilt per persoon en per training.'},
  {id:'tr-overload', titel:'Overload en progressie', beeld:'progressie',
    tekst:'<p><strong>Overload</strong> betekent: de training is net iets zwaarder dan je gewend bent. Is hij te licht, dan hoeft je lichaam zich niet aan te passen. Is hij veel te zwaar, dan heb je meer kans op een blessure.</p><p>Na een paar weken went je lichaam aan je schema. Dan maak je het weer iets zwaarder. Dat heet <strong>progressie</strong>.</p><p>Verhoog per week één ding: de duur, het aantal keer of de zwaarte. Bij kracht maak je het pas zwaarder als je alle herhalingen goed kunt doen.</p>',
    bijschrift:'Weekbelasting in zes weken. Rustig opbouwen gaat in kleine stapjes. Steeds hetzelfde doen geeft na een tijd geen prikkel meer.'},
  {id:'tr-specificiteit', titel:'Specificiteit', beeld:'energie',
    tekst:'<p><strong>Specificiteit</strong> betekent: je wordt beter in precies wat je traint. Voor conditie beweeg je lang of vaak achter elkaar. Om sterker te worden laat je je spieren werken tegen weerstand.</p><p>Je spieren halen energie uit drie systemen. Welk systeem het meest levert, hangt af van hoe lang en hoe hard je gaat. Hoe hard je gaat, heet de <strong>intensiteit</strong>. In de grafiek is dat een percentage van je allerhardste inspanning (100% = alles geven).</p><ul><li>Sprint van 10 seconden: vooral <strong>ATP-CP</strong> (snel, maar kort).</li><li>400 meter (ongeveer een minuut): veel <strong>anaerobe glycolyse</strong>, zonder zuurstof.</li><li>5 kilometer: vooral <strong>aeroob</strong>, met zuurstof.</li></ul>',
    bijschrift:'Bijdrage van de drie energiesystemen bij alles geven (intensiteit 100%). De lichte band is een sprint van 10 seconden. Het is een vereenvoudigd model.'},
  {id:'tr-herstel', titel:'Herstel', beeld:'herstel',
    tekst:'<p>Je wordt sterker tijdens het <strong>herstel</strong>, niet tijdens de training zelf.</p><p>Na een training is je lichaam <strong>vermoeid</strong>. Die vermoeidheid verdwijnt sneller dan de aanpassing. Daarom kun je na het herstel meer. Train je elke dag zwaar? Dan stapelt de vermoeidheid op. Je presteert slechter en de kans op een blessure wordt groter.</p><p>Plan daarom na twee zware dagen een rustdag of een dag met licht bewegen. Bij krachttraining voor het hele lichaam laat je een dag tussen twee trainingen. Slapen en goed eten helpen bij herstel.</p><p>Let op de verticale as in de grafiek: meer <strong>vermoeidheid</strong> is niet hetzelfde als meer prestatie. Vergelijk ook A en B in de twee kleine grafieken van dezelfde herstelperiode.</p><details><summary>Zelfcheck: de vermoeidheidslijn daalt. Betekent dat dat je prestatie ook daalt?</summary><p>Nee. Je bent in dit model minder vermoeid. Kijk naar de aparte prestatie-index: die stijgt van A naar B.</p></details>',
    bijschrift:'Grote grafiek: vermoeidheid na drie zware trainingen (stippellijn: kort herstel; doorgetrokken: langer herstel). Kleine grafieken: dezelfde periode na één prikkel, twee verschillende y-assen. De tijd en waarden zijn fictief.'},
  {id:'tr-fitt', titel:'FITT', beeld:'fitt',
    tekst:'<p>Met <strong>FITT</strong> beschrijf je een training in vier delen:</p><ul><li><strong>F</strong>requentie: hoe vaak per week.</li><li><strong>I</strong>ntensiteit: hoe zwaar. Bijvoorbeeld met RPE of je hartslag.</li><li><strong>T</strong>ijd: hoe lang.</li><li><strong>T</strong>ype: welke soort training.</li></ul><p><strong>RPE</strong> betekent hoe zwaar een training voelt, van 1 (heel licht) tot 10 (maximaal). Wil je een training zwaarder maken? Verander dan één letter van FITT.</p>',
    bijschrift:'Een voorbeeld van een training met FITT.'},
  {id:'tr-zones', titel:'Hartslag en zones', beeld:'zones',
    tekst:'<p>Je <strong>maximale hartslag</strong> (HFmax) is het hoogste aantal slagen per minuut dat jouw hart haalt.</p><p>Een bekende formule is <strong>220 − leeftijd</strong>. Die formule is onzeker. Bij volwassenen zit hij er vaak 10 slagen of meer naast. Voor jongeren bestaat geen betrouwbare formule. Je mag 220 − leeftijd gebruiken als ruwe schatting, maar bij jou kan de HFmax wel 15 tot 20 slagen hoger of lager zijn. Voorbeeld: 220 − 15 = 205.</p><p>De <strong>hartslagreserve</strong> is max − rust. Met de <strong>Karvonen-formule</strong> reken je een doelhartslag uit: doel = rust + % × (max − rust). Voorbeeld: 60 + 0,50 × (200 − 60) = 130.</p><p>Omdat de getallen onzeker zijn, gebruik je ook <strong>RPE</strong> en de <strong>praattest</strong>: kun je nog praten of zingen?</p>',
    bijschrift:'Hartslagzones bij een rusthartslag van 60 en een maximum van 200. Ernaast: hoe zwaar het voelt (RPE) en de praattest.'},
  {id:'tr-lichaam', titel:'Wat er in je lichaam gebeurt', beeld:'lichaam',
    tekst:'<p>Bij inspanning hebben je spieren meer energie nodig. Daarvoor is meer <strong>zuurstof</strong> nodig.</p><ul><li>Je ademt sneller en dieper. Zie <a href="../ademhaling/ademhalingslab.html">Ademhaling</a>.</li><li>Je hart klopt sneller en pompt per slag meer bloed naar je spieren. Zie <a href="../bloedsomloop/bloedsomlooplab.html">Hart en bloedsomloop</a>.</li><li>Je spieren maken warmte. Je huid wordt rood en je gaat zweten. Zie <a href="../ademhaling/temperatuurregeling.html">Temperatuurregeling</a>.</li></ul><p>Train je regelmatig, dan wordt je hart sterker. Het pompt dan per slag meer bloed. Daardoor wordt je hartslag in rust vaak lager.</p>',
    bijschrift:'Wat er gebeurt als je spieren hard werken: zuurstof gaat via longen, hart en bloed naar de spieren. Warmte gaat via bloed en zweet naar je huid.'},
  {id:'tr-schemas', titel:'Twee voorbeeldschema\'s', beeld:'voorbeelden',
    tekst:'<p>Hier zie je twee schema\'s voor beginners. Het zijn voorbeelden, geen advies voor jou.</p><p><strong>Cardio:</strong> 3 keer per week, niet op dagen na elkaar. Begin met 5 minuten wandelen. Doe dan 6 keer: 2 minuten rustig joggen en 1 minuut wandelen. Eindig met 5 minuten uitlopen. Je moet nog kunnen praten. Komt er elke week één jogblok bij?</p><p><strong>Kracht:</strong> 2 tot 3 keer per week, met een dag rust ertussen, onder toezicht van een volwassene die het kan. Eerst 5 tot 10 minuten warming-up. Leer eerst de techniek met je eigen gewicht. Doe 1 tot 2 series van 10 tot 15 herhalingen: squat, push-up (eventueel op je knieën), lunge, plank en roeien met een elastiek.</p><p>De beweegrichtlijn voor jongeren: elke dag minstens een uur bewegen, en minstens 3 keer per week iets voor spieren en botten.</p>',
    bijschrift:'Twee voorbeeldweken voor beginners. De hoogte van een blok is de belasting: minuten × RPE.'}
];

export const VOORBEELDEN = {
  cardio:{titel:'Voorbeeld cardio (beginner)', schema:maakSchema('conditie','weinig','duur:30:5 licht:30:3 duur:30:5 rust duur:30:5 licht:45:3 rust','duur')},
  kracht:{titel:'Voorbeeld kracht (beginner)', schema:maakSchema('kracht','weinig','kracht:35:6 licht:30:3 kracht:35:6 rust kracht:35:6 licht:40:3 rust','zwaarte')}
};

// Ronde 1 · herkennen. Elke optie: [tekst, goed, feedback bij die keuze].
export const HERKENNEN = [
  {vraag:'Mila loopt elke week 5 minuten langer dan de week ervoor. Welk principe gebruikt ze?', hint:'Ze maakt haar training stap voor stap zwaarder.', beeld:'progressie', opties:[
    ['Progressie', true, 'Ze maakt de training elke week een beetje zwaarder.'],
    ['Specificiteit', false, 'Specificiteit gaat over de soort training die bij je doel past. Mila verandert de duur.'],
    ['Herstel', false, 'Herstel gaat over rust tussen trainingen. Mila verandert de duur van haar training.']]},
  {vraag:'Jay wil een betere 800 meter lopen. Hij traint alleen zijn armen met gewichten. Welk principe vergeet hij?', hint:'Past de soort training bij zijn doel?', beeld:'energie', opties:[
    ['Specificiteit', true, 'Voor de 800 meter moet hij lopen, niet alleen armen trainen.'],
    ['Progressie', false, 'Progressie gaat over steeds iets zwaarder maken. Het probleem is de soort training.'],
    ['Herstel', false, 'Over rust weet je hier niets. Het probleem is de soort training.']]},
  {vraag:'Na een zware training ben je eerst moe. Een paar dagen later kun je net iets meer dan eerst. Hoe heet dat?', hint:'Super betekent "meer dan".', beeld:'adaptatie', opties:[
    ['Supercompensatie', true, 'Na het herstel kan je lichaam tijdelijk iets meer dan eerst.'],
    ['Overload', false, 'Overload is de zware prikkel zelf. De vraag gaat over wat er daarna gebeurt.'],
    ['Specificiteit', false, 'Specificiteit gaat over de soort training. De vraag gaat over wat er na de training gebeurt.']]},
  {vraag:'Noor traint al maanden precies hetzelfde. Ze wordt niet meer beter. Wat is de oorzaak?', hint:'Is de training nog zwaarder dan ze gewend is?', beeld:'progressie', opties:[
    ['De training is geen prikkel meer: haar lichaam is eraan gewend', true, 'Haar lichaam is gewend aan deze training. Ze moet één ding iets zwaarder maken.'],
    ['Ze rust te veel', false, 'Rust is juist nodig. Het probleem is dat de training niet zwaarder wordt.'],
    ['Haar hartslag is te laag in rust', false, 'Een lage rusthartslag is vaak een teken van goede conditie, geen probleem.']]},
  {vraag:'Waar staat de I in FITT voor?', hint:'Het gaat om hoe zwaar je traint.', beeld:'fitt', opties:[
    ['Intensiteit', true, 'Intensiteit is hoe zwaar je traint.'],
    ['Interval', false, 'Interval is een soort training. Dat valt onder Type.'],
    ['Iedere dag', false, 'Hoe vaak je traint is de F van frequentie.']]},
  {vraag:'Sam gaat van joggen naar zwemmen. Hij traint even vaak, even lang en even zwaar. Welke letter van FITT verandert?', hint:'Er zijn twee T\'s in FITT.', beeld:'fitt', opties:[
    ['Type', true, 'De soort training verandert.'],
    ['Tijd', false, 'Hij traint even lang. Tijd blijft gelijk.'],
    ['Frequentie', false, 'Hij traint even vaak. Frequentie blijft gelijk.']]},
  {vraag:'Wat betekent RPE?', hint:'Het gaat om je eigen gevoel.', beeld:'zones', opties:[
    ['Hoe zwaar een training voelt, van 1 tot 10', true, 'RPE kun je zelf invullen, zonder meter.'],
    ['Je hartslag in rust', false, 'Dat is de rusthartslag. RPE gaat over je gevoel.'],
    ['Het aantal trainingen per week', false, 'Dat is de frequentie. RPE gaat over je gevoel.']]},
  {vraag:'Je wilt een uur rustig fietsen voor je basisconditie. Welke zone kies je?', hint:'Je moet het een uur kunnen volhouden.', beeld:'zones', opties:[
    ['Matig: je kunt praten, maar niet zingen', true, 'Matig kun je lang volhouden. Dat is goed voor je basisconditie.'],
    ['Zeer zwaar: praten lukt niet meer', false, 'Dat houd je maar heel kort vol, geen uur.'],
    ['Licht: je kunt makkelijk zingen', false, 'Dat is heel rustig. Goed voor herstel, maar een kleine prikkel voor je conditie.']]},
  {vraag:'Je doet intervaltraining: 6 keer 1 minuut hard lopen. In welke zone zitten de harde minuten?', hint:'Het is kort, maar wel hard.', beeld:'zones', opties:[
    ['Zwaar: je kunt nog maar een paar woorden zeggen', true, 'Intervallen zijn kort en zwaar. Daarna volgt een rustig blok.'],
    ['Licht: je kunt makkelijk zingen', false, 'Dan is het geen harde minuut.'],
    ['Matig: je kunt praten, maar niet zingen', false, 'Dat is het tempo voor lange duurtraining. Intervallen zijn zwaarder.']]},
  {vraag:'De dag na een wedstrijd doe je een hersteltraining. Welke zone kies je?', hint:'Je lichaam moet herstellen.', beeld:'zones', opties:[
    ['Licht', true, 'Licht bewegen helpt bij herstel en geeft weinig nieuwe vermoeidheid.'],
    ['Zwaar', false, 'Dan stapel je vermoeidheid op en herstel je slechter.'],
    ['Zeer zwaar', false, 'Dan stapel je vermoeidheid op en herstel je slechter.']]},
  {vraag:'Tijdens het joggen kun je nog praten, maar niet zingen. Welke RPE past daar het best bij?', hint:'Het is niet licht, maar ook niet zwaar.', beeld:'zones', opties:[
    ['RPE 5–6', true, 'Dat is matig: praten gaat, zingen niet.'],
    ['RPE 1–2', false, 'Bij RPE 1–2 kun je makkelijk zingen.'],
    ['RPE 9–10', false, 'Bij RPE 9–10 lukt praten niet meer.']]},
  {vraag:'Waarom gebruik je bij jongeren liever RPE of de praattest dan 220 − leeftijd?', hint:'Hoe goed klopt de formule voor jongeren?', beeld:'zones', opties:[
    ['Voor jongeren bestaat geen betrouwbare formule voor de maximale hartslag', true, 'Bij jongeren hangt de maximale hartslag nauwelijks af van de leeftijd. De formule kan dus ver naast zitten.'],
    ['Jongeren hebben geen maximale hartslag', false, 'Iedereen heeft een maximale hartslag. Alleen kun je hem niet goed uitrekenen.'],
    ['RPE is precies gelijk aan je hartslag', false, 'RPE is je gevoel. Het hangt samen met je hartslag, maar is niet hetzelfde.']]},
  {vraag:'Welk energiesysteem levert het meest bij een sprint van 10 seconden?', hint:'Het snelste systeem raakt ook het snelst op.', beeld:'energie', opties:[
    ['ATP-CP', true, 'ATP-CP levert heel snel energie, maar maar een paar seconden.'],
    ['Aeroob', false, 'Aeroob komt langzaam op gang. Het levert vooral bij lange inspanning.'],
    ['Anaerobe glycolyse', false, 'Dat systeem levert het meest bij een inspanning van ongeveer een halve tot twee minuten.']]},
  {vraag:'Welk energiesysteem levert het meest bij een hardloopwedstrijd van 5 kilometer?', hint:'Het duurt meer dan een kwartier.', beeld:'energie', opties:[
    ['Aeroob, met zuurstof', true, 'Bij lange inspanning komt bijna alle energie uit het aerobe systeem.'],
    ['ATP-CP', false, 'ATP-CP is na een paar seconden al grotendeels op.'],
    ['Anaerobe glycolyse', false, 'Dat systeem helpt bij een eindsprint, maar levert niet het meest bij 5 km.']]},
  {vraag:'Wat bedoelen we met intensiteit?', hint:'Het is één van de letters van FITT.', beeld:'fitt', opties:[
    ['Hoe zwaar je traint, bijvoorbeeld in RPE of als % van je hartslagreserve', true, 'Intensiteit is hoe zwaar. Hoe lang is de tijd.'],
    ['Hoe lang je traint', false, 'Dat is de tijd (T). Intensiteit is hoe zwaar.'],
    ['Hoe vaak je traint', false, 'Dat is de frequentie (F). Intensiteit is hoe zwaar.']]}
];

// Ronde 3 en 4 · schema's beoordelen en verbeteren.
export const SCHEMA_OPGAVEN = [
  {id:'herstel-drie', wie:'Sam', principe:'herstel', goed:[2],
    schema:maakSchema('conditie','regelmatig','interval:40:8 duur:45:7 duur:40:7 rust duur:50:5 rust rust'),
    hint:'Zoek twee zware dagen (RPE 7 of hoger) na elkaar. Wat komt daarna?',
    waarom:'Maandag en dinsdag zijn allebei zwaar. Woensdag is weer zwaar, terwijl Sam dan moet herstellen.',
    opdracht:'Verander het schema zodat Sam na twee zware dagen kan herstellen.'},
  {id:'specificiteit-kracht', wie:'Sam', principe:'specificiteit', goed:[0,2,4],
    schema:maakSchema('conditie','regelmatig','kracht:45:6 rust kracht:45:6 rust kracht:45:6 duur:20:5 rust'),
    hint:'Wat is het doel van Sam? Welke soort training doet hij het meest?',
    waarom:'Het doel is conditie, maar Sam traint vooral kracht.',
    opdracht:'Het doel van Sam is conditie. Verander het schema zodat het bij dat doel past.'},
  {id:'kracht-na-elkaar', wie:'Sam', principe:'herstel', goed:[0,1],
    schema:maakSchema('kracht','regelmatig','kracht:40:6 kracht:40:6 rust duur:50:5 kracht:40:6 rust rust'),
    hint:'Kijk naar de krachttrainingen. Hoeveel rust zit ertussen?',
    waarom:'Maandag en dinsdag traint Sam allebei het hele lichaam. De spieren krijgen geen dag rust.',
    opdracht:'Verander het schema zodat er tussen twee krachttrainingen een dag zonder kracht zit.'},
  {id:'te-licht', wie:'Sam', principe:'overload', goed:[0,2,4,5],
    schema:maakSchema('conditie','regelmatig','duur:20:3 rust duur:20:3 rust duur:20:3 duur:20:2 rust'),
    hint:'Kijk naar de RPE van alle trainingen. Sam sport nu al 1 tot 3 uur per week.',
    waarom:'Alle trainingen zijn licht en kort. Dat is minder dan Sam nu al doet. Zijn lichaam hoeft zich niet aan te passen.',
    opdracht:'Maak het schema zo dat het een echte prikkel is voor Sam.'},
  {id:'wedstrijd', wie:'Lisa (voetbal)', principe:'herstel', goed:[6],
    schema:maakSchema('sport','regelmatig','rust sport:75:6 rust sport:75:6 sport:60:7 sport:60:9 interval:30:8'),
    hint:'Lisa speelt op zaterdag een wedstrijd. Wat doet ze de dagen eromheen?',
    waarom:'Vrijdag en zaterdag (wedstrijd) zijn zwaar. Op zondag doet Lisa ook nog een zware intervaltraining.',
    opdracht:'Verander het schema zodat Lisa na de wedstrijd kan herstellen.'},
  {id:'alles-tegelijk', wie:'Sam', principe:'progressie', goed:['blok'],
    schema:maakSchema('conditie','regelmatig','duur:45:5 rust interval:35:7 rust duur:50:5 rust rust','duur,keer,zwaarte'),
    hint:'Kijk naar het blok "Volgende week".',
    waarom:'Sam wil volgende week langer, vaker én zwaarder trainen. Dat is te veel tegelijk.',
    opdracht:'Verander het blok "Volgende week" zodat Sam rustig opbouwt.'},
  {id:'niets-erbij', wie:'Sam', principe:'progressie', goed:['blok'], intro:'Sam wil dit schema tien weken precies zo doen.',
    schema:maakSchema('conditie','regelmatig','duur:45:5 rust interval:35:7 rust duur:50:5 rust rust',''),
    hint:'Kijk naar het blok "Volgende week". Wordt het schema ooit zwaarder?',
    waarom:'Sam verhoogt nooit iets. Na een paar weken is het schema geen prikkel meer.',
    opdracht:'Verander het blok "Volgende week" zodat Sam blijft vooruitgaan.'},
  {id:'te-veel', wie:'Noor', principe:'overload', goed:[0,2,4,5], intro:'Noor sport bijna niet. Ze wil sterker worden.',
    schema:maakSchema('kracht','weinig','kracht:60:6 rust kracht:60:6 rust kracht:60:6 duur:30:5 rust','zwaarte'),
    hint:'Noor sport nu bijna niet. Hoeveel minuten staat er in haar schema?',
    waarom:'Noor gaat van bijna niets naar meer dan drie uur per week. Dat is te veel ineens. Overload betekent net iets meer dan je gewend bent.',
    opdracht:'Maak het schema van Noor lichter, zodat het past bij een beginner. Het doel blijft kracht.'}
];

export const PRINCIPE_UITLEG = {
  overload:'Overload: de training is net iets zwaarder dan je gewend bent, niet lichter en niet veel zwaarder.',
  specificiteit:'Specificiteit: de soort training past bij je doel.',
  herstel:'Herstel: na zware trainingen heb je rust nodig.',
  progressie:'Progressie: je maakt het schema elke week een beetje zwaarder, één ding tegelijk.'
};
