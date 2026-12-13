// Opstellingskaarten voor de Uitleg. Alle tekst is eigen formulering (zie Voor de docent voor de bronnen).
// bord: A en B = opstellingen; zones = overtal/ondertal tonen; linies/driehoeken; pijlen in fracties van het veld
// (eigen doel van A links) of vanaf een speler ('A9'). soort: loop, pass, druk of schuif.
// drill: een oefenvorm als schets (fracties van het oefenveld). Teams: a = aanval, v = verdediging, n = neutraal/kaatser, k = keeper.

const L = (...items) => `<ul>${items.map(item => `<li>${item}</li>`).join('')}</ul>`;
const oefen = ({opzet, regels, doel, letop, variatie}) => `<dl class="tactiek-oefen">
  <dt>Opzet</dt><dd>${opzet}</dd><dt>Regels</dt><dd>${regels}</dd><dt>Teamfunctie</dt><dd>${doel}</dd>
  <dt>Let op</dt><dd>${letop}</dd><dt>Makkelijker / moeilijker</dt><dd>${variatie}</dd></dl>`;

const drills = {
  blok: {naam:'Blok schuiven', w:40, h:30, bal:[.04,.2], spelers:[
    ['v',.4,.15,'7'],['v',.4,.38,'6'],['v',.4,.62,'8'],['v',.4,.85,'11'],['v',.62,.15,'2'],['v',.62,.38,'3'],['v',.62,.62,'4'],['v',.62,.85,'5'],
    ['a',.04,.2],['a',.04,.8],['a',.5,.03],['a',.5,.97],['a',.96,.3],['a',.96,.7]],
    pijlen:[{van:[.04,.2],naar:[.5,.05],soort:'pass'},{van:[.4,.38],naar:[.4,.2],soort:'schuif'},{van:[.62,.62],naar:[.62,.45],soort:'schuif'}]},
  spitsen: {naam:'Eén komt, één gaat', w:40, h:35, doelen:[[.98,.5,1.4,7.3]], bal:[.06,.5], spelers:[
    ['n',.04,.5,'A'],['a',.55,.4,'10'],['a',.6,.62,'9'],['v',.68,.38],['v',.72,.62],['k',.95,.5]],
    pijlen:[{van:[.55,.4],naar:[.42,.42],soort:'loop'},{van:[.6,.62],naar:[.86,.55],soort:'loop'},{van:[.06,.5],naar:[.42,.44],soort:'pass'}]},
  rondo: {naam:'Rondo 5 tegen 2', w:12, h:12, bal:[.08,.5], spelers:[
    ['a',.05,.5],['a',.35,.05],['a',.85,.12],['a',.92,.7],['a',.4,.95],['v',.4,.45],['v',.58,.6]],
    pijlen:[{van:[.05,.5],naar:[.35,.08],soort:'pass'},{van:[.4,.95],naar:[.15,.8],soort:'loop'}]},
  positiespel: {naam:'Positiespel 3 tegen 3 + 2 kaatsers', w:30, h:20, bal:[.25,.3], spelers:[
    ['a',.25,.3],['a',.7,.25],['a',.55,.75],['v',.45,.4],['v',.35,.65],['v',.7,.5],['n',.02,.5,'K'],['n',.98,.5,'K']],
    pijlen:[{van:[.25,.3],naar:[.02,.5],soort:'pass'},{van:[.55,.75],naar:[.85,.8],soort:'loop'}]},
  opbouw: {naam:'Opbouw 3 + keeper tegen 2', w:50, h:40, doelen:[[.02,.5,1.4,7.3]], bal:[.06,.5], spelers:[
    ['k',.04,.5],['a',.22,.25,'4'],['a',.18,.5,'3'],['a',.22,.75,'2'],['v',.36,.38],['v',.36,.62],['n',.75,.5,'6']],
    pijlen:[{van:[.04,.5],naar:[.22,.25],soort:'pass'},{van:[.22,.25],naar:[.5,.22],soort:'loop'},{van:[.36,.38],naar:[.26,.3],soort:'druk'}]},
  vleugel: {naam:'Vleugel 2 tegen 1', w:30, h:20, doelen:[[.98,.5,1.2,6]], bal:[.15,.75], spelers:[
    ['a',.15,.75,'8'],['a',.25,.92,'7'],['v',.45,.8],['k',.95,.5]],
    pijlen:[{van:[.25,.92],naar:[.8,.92],soort:'loop'},{van:[.15,.75],naar:[.7,.9],soort:'pass'}]},
  passsnij: {naam:'3 tegen 3: pass en snijd', w:15, h:14, doelen:[[.92,.5,.5,1.8]], bal:[.3,.5], spelers:[
    ['a',.3,.5],['a',.55,.12],['a',.55,.88],['v',.42,.5],['v',.62,.2],['v',.62,.8]],
    pijlen:[{van:[.3,.5],naar:[.55,.15],soort:'pass'},{van:[.3,.5],naar:[.8,.45],soort:'loop'}]},
  zoneaanval: {naam:'5 tegen 5 halfveld tegen een zone', w:15, h:14, doelen:[[.92,.5,.5,1.8]], bal:[.3,.5], spelers:[
    ['a',.3,.5],['a',.5,.08],['a',.5,.92],['a',.85,.06],['a',.85,.94],['v',.55,.38],['v',.55,.62],['v',.78,.25],['v',.78,.75],['v',.85,.5]],
    pijlen:[{van:[.3,.5],naar:[.5,.1],soort:'pass'},{van:[.5,.1],naar:[.85,.08],soort:'pass'}]},
  screen: {naam:'2 tegen 2 met screen', w:15, h:14, doelen:[[.92,.5,.5,1.8]], bal:[.35,.4], spelers:[
    ['a',.35,.4,'1'],['a',.48,.48,'5'],['v',.42,.42],['v',.62,.6]],
    pijlen:[{van:[.35,.4],naar:[.62,.32],soort:'loop'},{van:[.48,.48],naar:[.78,.55],soort:'loop'}]},
  volley3: {naam:'3 tegen 3: tweede bal naar midvoor', w:12, h:6, spelers:[
    ['a',.2,.5],['a',.42,.5,'SV'],['a',.42,.15],['v',.58,.25],['v',.58,.75],['v',.8,.5]], bal:[.2,.55],
    pijlen:[{van:[.2,.5],naar:[.42,.5],soort:'pass'},{van:[.42,.5],naar:[.42,.18],soort:'pass'}]},
  volley42: {naam:'Pass, set-up en aanval in drietallen', w:9, h:9, spelers:[
    ['a',.3,.5,'1'],['a',.9,.62,'SV'],['a',.85,.15,'4']], bal:[.3,.52],
    pijlen:[{van:[.3,.5],naar:[.88,.6],soort:'pass'},{van:[.88,.6],naar:[.86,.2],soort:'pass'}]},
  verleggen: {naam:'Rondo 4 tegen 2 met verleggen', w:20, h:20, bal:[.06,.3], spelers:[
    ['a',.06,.3],['a',.5,.06],['a',.94,.6],['a',.5,.94],['v',.42,.42],['v',.6,.55]],
    pijlen:[{van:[.06,.3],naar:[.5,.94],soort:'pass'},{van:[.5,.94],naar:[.94,.62],soort:'pass'}]},
  hockey44: {naam:'Positiespel 4 tegen 4 + 2 kaatsers', w:40, h:30, bal:[.3,.3], spelers:[
    ['a',.3,.3],['a',.6,.2],['a',.65,.75],['a',.3,.7],['v',.45,.35],['v',.5,.6],['v',.75,.45],['v',.25,.5],['n',.02,.5,'K'],['n',.98,.5,'K']],
    pijlen:[{van:[.3,.3],naar:[.02,.5],soort:'pass'},{van:[.02,.5],naar:[.3,.7],soort:'pass'}]},
  uitverdedigen: {naam:'Uitverdedigen 3 tegen 2', w:45, h:40, doelen:[[.02,.5,1.2,3.66]], bal:[.06,.5], spelers:[
    ['k',.03,.5],['a',.2,.2,'2'],['a',.15,.5,'3'],['a',.2,.8,'4'],['v',.32,.4],['v',.32,.62]],
    pijlen:[{van:[.15,.5],naar:[.2,.2],soort:'pass'},{van:[.2,.2],naar:[.6,.15],soort:'loop'}]},
  overnemen: {naam:'Overgeven en overnemen', w:20, h:20, doelen:[[.98,.5,1,3]], bal:[.35,.4], spelers:[
    ['a',.35,.4],['a',.35,.62],['v',.68,.4],['v',.68,.6],['k',.97,.5]],
    pijlen:[{van:[.35,.4],naar:[.55,.6],soort:'loop'},{van:[.35,.62],naar:[.55,.38],soort:'loop'}]},
  handbal32: {naam:'3 tegen 2 voor de 9 meter', w:20, h:20, doelen:[[.98,.5,1,3]], bal:[.3,.5], spelers:[
    ['a',.3,.2],['a',.3,.5],['a',.3,.8],['v',.62,.4],['v',.62,.6],['k',.97,.5]],
    pijlen:[{van:[.3,.5],naar:[.3,.2],soort:'pass'},{van:[.3,.2],naar:[.6,.15],soort:'loop'}]},
  eentegeneen: {naam:'1 tegen 1 verdedigen', w:20, h:20, doelen:[[.98,.5,1,3]], bal:[.35,.5], spelers:[
    ['a',.35,.5],['v',.55,.5],['k',.97,.5]],
    pijlen:[{van:[.35,.5],naar:[.6,.3],soort:'loop'},{van:[.55,.5],naar:[.58,.38],soort:'schuif'}]}
};

export const legenda = 'Blauw = team A, oranje = team B. Doorgetrokken pijl = looproute, stippelpijl = pass, rode pijl = druk zetten, groene pijl = schuiven.';

export const kaarten = {
  voetbal: [
    {id:'basis', naam:'Basis: een opstelling lezen', stappen:[
      {titel:'Zo lees je een opstelling', tekst:'<p>Een opstelling laat zien hoe je team over het veld staat. Je telt van achter naar voren.</p><p><strong>4-4-2</strong> betekent: 4 verdedigers, 4 middenvelders en 2 aanvallers. De keeper tel je niet mee. De KNVB zet de keeper er wel voor en schrijft <strong class="nw">1-4-4-2</strong>.</p>',
        bord:{A:'4-4-2', linies:true}},
      {titel:'Linies', tekst:'<p>Een <strong>linie</strong> is een rij spelers die ongeveer naast elkaar staan. In 4-4-2 heb je drie linies: verdediging, middenveld en aanval.</p><p>Staan de linies dicht bij elkaar? Dan speel je <strong>compact</strong>: er is weinig ruimte tussen je spelers.</p>',
        bord:{A:'4-4-2', linies:true, pijlen:[{van:[.21,.08],naar:[.44,.08],soort:'schuif',label:'afstand tussen linies'}]}},
      {titel:'Overtal en ondertal', tekst:'<p>Verdeel het veld in negen vakken: drie stroken in de lengte en drie in de breedte. Tel in elk vak de spelers. De keepers tellen niet mee.</p><p>Heeft jouw team meer spelers in een vak? Dan heb je <strong>overtal</strong>. Er is dan altijd iemand vrij. Heb je er minder? Dan heb je <strong>ondertal</strong>.</p><p>Op het bord betekent 2–3 −1: A heeft 2 spelers, B heeft 3. A heeft dus één speler te weinig.</p>',
        bord:{A:'4-4-2', B:'4-3-3', zones:true}},
      {titel:'Drie teamfuncties', tekst:'<p>De KNVB deelt voetbal op in drie teamfuncties.</p>' + L('<strong>Aanvallen</strong>: je team heeft de bal. Je wilt opbouwen en scoren.', '<strong>Verdedigen</strong>: de tegenstander heeft de bal. Je wilt storen, de bal veroveren en een doelpunt voorkomen.', '<strong>Omschakelen</strong>: het moment waarop de bal van ploeg wisselt. Iedereen moet dan snel een nieuwe taak kiezen.') + '<p>Bij elke opstelling kijk je naar alle drie.</p>',
        bord:{A:'4-4-2', B:'4-3-3', pijlen:[{van:'A4',naar:'A8',soort:'pass',label:'aanvallen'},{van:'A9',naar:[.79,.45],soort:'druk',label:'verdedigen'}]}},
      {titel:'Een opstelling is een startpunt', tekst:'<p>Onderzoekers volgden 20 wedstrijden in de Engelse Premier League. Teams in 4-4-2, 4-3-3 en 4-5-1 hadden ongeveer evenveel balbezit. Wel liepen de aanvallers in 4-3-3 ongeveer 30 procent meer op hoge snelheid.</p><p>Een opstelling geeft dus geen garantie. De <strong>afspraken</strong> bepalen meer: wie zet druk, wie schuift mee en wie dekt de ruimte?</p>',
        bord:{A:'4-3-3', B:'4-4-2', linies:true}}
    ]},
    {id:'4-4-2', naam:'4-4-2', stappen:[
      {titel:'Waarom kies je 4-4-2?', tekst:'<p>Je kiest 4-4-2 als je <strong>eenvoudig en compact</strong> wilt spelen. Je team staat in twee rijen van vier. Iedereen heeft een duidelijke strook van het veld.</p><p>Voorin staan twee spitsen. Zij zijn altijd aanspeelbaar.</p><p><strong>De gedachte:</strong> samen schuiven als één blok, en na balwinst snel de spitsen zoeken.</p>',
        bord:{A:'4-4-2', linies:true, nadruk:['A9','A10']}},
      {titel:'Sterke kanten', tekst:L('Twee rijen van vier dekken samen de hele breedte. Een back staat bijna nooit alleen.', 'Twee spitsen houden de twee centrale verdedigers van de tegenstander bezig.', 'Speelt de tegenstander met één spits? Dan heb je achterin overtal: 2 tegen 1.', 'De buitenspelers op het middenveld staan vaak vrij (bekijk de vakken links en rechts).'),
        bord:{A:'4-4-2', B:'4-3-3', zones:true}},
      {titel:'Zwakke kanten', tekst:L('Tegen een middenveld van drie heb je centraal <strong>ondertal</strong>: 2 tegen 3.', 'Je linies staan vlak. Eén pass tussen de linies passeert zo vier spelers tegelijk.', 'Er zijn weinig schuine passlijnen. Opbouwen met korte passes is daardoor lastiger.'),
        bord:{A:'4-4-2', B:'4-3-3', zones:true, pijlen:[{van:'B8',naar:[.33,.47],soort:'pass',label:'tussen de linies'}]}},
      {titel:'Tactiek bij aanvallen', tekst:'<p><strong>Eén komt, één gaat.</strong> Spits 10 komt naar de bal en kaatst. Spits 9 sprint tegelijk de diepte in.</p><p><strong>Overlap.</strong> Back 2 loopt buitenom langs middenvelder 7. Zo maak je op de vleugel 2 tegen 1.</p>',
        bord:{A:'4-4-2', B:'4-3-3', pijlen:[{van:'A10',naar:[.6,.6],soort:'loop'},{van:'A9',naar:[.88,.36],soort:'loop'},{van:'A2',naar:[.72,.93],soort:'loop',label:'overlap'},{van:'A6',naar:[.6,.6],soort:'pass'}]}},
      {titel:'Tactiek bij verdedigen', tekst:'<p>Zonder bal sta je in een <strong>blok</strong>: twee rijen van vier, dicht bij elkaar.</p><p>De spitsen sturen de opbouw naar één kant. Daarna schuift het hele blok mee naar de bal. De verste speler aan de andere kant knijpt naar binnen.</p>',
        bord:{A:'4-4-2', B:'4-3-3', linies:true, pijlen:[{van:'A9',naar:[.76,.3],soort:'druk',label:'sturen'},{van:'A8',naar:[.45,.28],soort:'schuif'},{van:'A4',naar:[.2,.26],soort:'schuif'},{van:'A7',naar:[.47,.7],soort:'schuif',label:'knijpen'}]}},
      {titel:'Omschakelen', tekst:'<p><strong>Na balverlies:</strong> de dichtstbijzijnde speler zet meteen druk. De rest loopt terug naar het blok.</p><p><strong>Na balwinst:</strong> zoek zo snel mogelijk een spits. Een lange bal kan werken. Zorg dan dat er spelers dichtbij zijn voor de tweede bal: de bal die terugkaatst of wordt weggekopt.</p>',
        bord:{A:'4-4-2', B:'4-3-3', pijlen:[{van:'A3',naar:'A9',soort:'pass',label:'lange bal'},{van:'A6',naar:[.6,.5],soort:'loop',label:'tweede bal'}]}},
      {titel:'Train het: blok schuiven', tekst:oefen({opzet:'Veld van 40 bij 30 meter. Acht spelers staan in twee rijen van vier. Zes spelers staan aan de rand.', regels:'De randspelers spelen de bal rond. Lukt een pass dwars door het blok naar de overkant? Dan scoort de rand een punt.', doel:'Verdedigen: storen en de ruimte klein maken.', letop:'Schuif met het hele blok mee naar de bal. Houd de twee rijen dicht bij elkaar.', variatie:'Makkelijker: de rand mag maar één keer per drie tellen spelen. Moeilijker: de rand speelt in één keer.'}),
        drill:'blok'},
      {titel:'Train het: één komt, één gaat', tekst:oefen({opzet:'Een derde van het veld met een groot doel en een keeper. Twee spitsen tegen twee verdedigers. Een aangever staat bij de middenlijn.', regels:'De aangever speelt de komende spits aan. Die kaatst of draait. De andere spits sprint de diepte in. Na een doelpoging begint het volgende duo.', doel:'Aanvallen: dieptespel in de opbouw en scoren.', letop:'Kom niet allebei naar de bal. Spreek af wie komt en wie gaat.', variatie:'Makkelijker: één verdediger. Moeilijker: een derde verdediger mag na drie tellen meedoen.'}),
        drill:'spitsen'}
    ]},
    {id:'4-3-3', naam:'4-3-3', stappen:[
      {titel:'Waarom kies je 4-3-3?', tekst:'<p>Je kiest 4-3-3 als je <strong>de bal wilt hebben</strong> en veel aanspeelpunten wilt.</p><p>Spelers staan in <strong>driehoeken</strong> over het hele veld. De speler met de bal heeft daardoor bijna altijd twee kanten om te passen. Twee buitenspelers houden het veld breed.</p><p><strong>De gedachte:</strong> breedte, driehoeken en een voorste linie van drie die meteen druk kan zetten.</p>',
        bord:{A:'4-3-3', driehoeken:true}},
      {titel:'Sterke kanten', tekst:L('Drie centrale middenvelders: tegen 4-4-2 heb je centraal <strong>overtal</strong>, 3 tegen 2.', 'Drie aanvallers houden vier verdedigers bezig.', 'Veel passlijnen. Je kunt de bal lang in de ploeg houden.'),
        bord:{A:'4-3-3', B:'4-4-2', zones:true}},
      {titel:'Zwakke kanten', tekst:L('Op de vleugels van het middenveld staat niemand van jou. Daar heeft de tegenstander overtal.', 'Komen je buitenspelers niet terug? Dan staat je back alleen tegen twee.', 'De middenvelders moeten veel lopen. Wordt de voorste linie overgespeeld, dan komt het middenveld snel onder druk.'),
        bord:{A:'4-3-3', B:'4-4-2', zones:true, pijlen:[{van:'B7',naar:[.38,.1],soort:'loop',label:'vrije ruimte'}]}},
      {titel:'Tactiek bij aanvallen', tekst:'<p><strong>Opbouwen van achteruit.</strong> Controleur 6 zakt tussen de centrale verdedigers. Tegen twee spitsen heb je achterin dan 3 tegen 2.</p><p><strong>Vleugelspel.</strong> Back en buitenspeler maken samen 2 tegen 1 op de vleugel.</p>',
        bord:{A:'4-3-3', B:'4-4-2', pijlen:[{van:'A6',naar:[.2,.5],soort:'loop',label:'inzakken'},{van:'A5',naar:[.6,.06],soort:'loop'},{van:'A10',naar:'A11',soort:'pass'}]}},
      {titel:'Tactiek bij verdedigen', tekst:'<p>De voorste drie vormen de <strong>eerste druklijn</strong>. De spits sluit de pass tussen de centrale verdedigers af. De buitenspelers zetten druk op de backs.</p><p>De middenvelders schuiven door naar hun tegenstander. Zo staat iedereen kort op een man.</p>',
        bord:{A:'4-3-3', B:'4-4-2', pijlen:[{van:'A9',naar:[.8,.5],soort:'druk',label:'pass afsluiten'},{van:'A11',naar:[.76,.18],soort:'druk'},{van:'A7',naar:[.76,.82],soort:'druk'},{van:'A10',naar:[.56,.45],soort:'schuif'}]}},
      {titel:'Omschakelen', tekst:'<p><strong>Na balwinst:</strong> je drie aanvallers staan al hoog en breed. Eén snelle pass kan genoeg zijn voor een counter.</p><p><strong>Na balverlies:</strong> de dichtstbijzijnde spelers zetten meteen druk. Zo wint je team de bal vaak hoog op het veld terug.</p>',
        bord:{A:'4-3-3', B:'4-4-2', pijlen:[{van:'A10',naar:'A7',soort:'pass',label:'counter'},{van:'A7',naar:[.9,.75],soort:'loop'}]}},
      {titel:'Train het: rondo', tekst:oefen({opzet:'Vierkant van ongeveer 12 bij 12 meter. Vijf spelers aan de rand, twee in het midden.', regels:'De rand houdt de bal rond in één of twee keer raken. Wie de bal verliest, gaat het midden in.', doel:'Aanvallen: positiespel. Je leert steeds een driehoek aanbieden.', letop:'Sta zo dat je twee passlijnen hebt. Kijk om je heen vóór je de bal krijgt.', variatie:'Makkelijker: groter vak of 5 tegen 1. Moeilijker: kleiner vak of alleen één keer raken.'}),
        drill:'rondo'},
      {titel:'Train het: positiespel', tekst:oefen({opzet:'Veld van 30 bij 20 meter. Twee drietallen en twee kaatsers aan de korte kanten.', regels:'De kaatsers spelen mee met de ploeg die de bal heeft. Het is dan 5 tegen 3. Acht passes achter elkaar is een punt.', doel:'Aanvallen: positiespel. Verdedigen: storen en de bal veroveren.', letop:'Maak het veld groot als je de bal hebt. Maak het klein als je hem kwijt bent.', variatie:'Makkelijker: groter veld. Moeilijker: één kaatser of maximaal twee keer raken.'}),
        drill:'positiespel'}
    ]},
    {id:'3-5-2', naam:'3-5-2', stappen:[
      {titel:'Waarom kies je 3-5-2?', tekst:'<p>Je kiest 3-5-2 als je achterin <strong>rust</strong> wilt én een vol middenveld.</p><p>Drie centrale verdedigers bouwen op. Twee <strong>wingbacks</strong> (verdedigers die vooral langs de zijlijn naar voren gaan) maken het veld breed. Drie middenvelders en twee spitsen zorgen voor veel spelers in het centrum.</p><p><strong>De gedachte:</strong> overtal in de opbouw en in het centrum.</p>',
        bord:{A:'3-5-2', linies:true, nadruk:['A5','A7']}},
      {titel:'Sterke kanten', tekst:L('Tegen twee spitsen heb je achterin 3 tegen 2. Er is in de opbouw altijd één verdediger vrij.', 'Centraal op het middenveld heb je overtal.', 'Zonder bal zakken de wingbacks terug. Dan verdedig je met vijf: 5-3-2.'),
        bord:{A:'3-5-2', B:'4-4-2', zones:true}},
      {titel:'Zwakke kanten', tekst:L('Achter een hoge wingback ligt veel ruimte.', 'Tegen drie aanvallers heb je op de vleugels in je eigen derde ondertal.', 'Wingbacks moeten heel veel lopen. Komen ze na balverlies te laat terug, dan ligt de vleugel open.'),
        bord:{A:'3-5-2', B:'4-3-3', zones:true, pijlen:[{van:'B7',naar:[.12,.12],soort:'loop',label:'ruimte achter de wingback'}]}},
      {titel:'Tactiek bij aanvallen', tekst:'<p>De drie verdedigers spelen de bal rond tegen twee spitsen. De vrije verdediger dribbelt naar voren of speelt een middenvelder aan.</p><p>Een wingback gaat hoog langs de lijn. Samen met een middenvelder maakt hij op de vleugel 2 tegen 1.</p>',
        bord:{A:'3-5-2', B:'4-4-2', pijlen:[{van:'A4',naar:[.36,.3],soort:'loop',label:'indribbelen'},{van:'A5',naar:[.75,.07],soort:'loop'},{van:'A10',naar:[.72,.12],soort:'pass'}]}},
      {titel:'Tactiek bij verdedigen', tekst:'<p>Bij balbezit van de tegenstander zakken de wingbacks naast de drie verdedigers. Je staat dan 5-3-2.</p><p>De vijf verdedigers dekken de hele breedte. De drie middenvelders sluiten het centrum af.</p>',
        bord:{A:'3-5-2', B:'4-3-3', pijlen:[{van:'A5',naar:[.22,.12],soort:'schuif',label:'terugzakken'},{van:'A7',naar:[.22,.88],soort:'schuif',label:'terugzakken'}]}},
      {titel:'Omschakelen', tekst:'<p><strong>Na balwinst:</strong> de wingbacks sprinten naar voren. De spitsen bieden zich aan.</p><p><strong>Na balverlies:</strong> de wingback aan de balkant zakt meteen terug. Een middenvelder dekt zijn ruimte tot hij terug is.</p>',
        bord:{A:'3-5-2', B:'4-3-3', pijlen:[{van:'A7',naar:[.24,.86],soort:'schuif'},{van:'A8',naar:[.4,.8],soort:'loop',label:'ruimte dekken'}]}},
      {titel:'Train het: opbouw in overtal', tekst:oefen({opzet:'Half veld met een groot doel. Drie verdedigers en een keeper tegen twee spitsen. Een kaatser staat op het middenveld.', regels:'De verdedigers proberen de kaatser aan te spelen of over een lijn te dribbelen. Winnen de spitsen de bal? Dan mogen ze meteen op doel.', doel:'Aanvallen: positiespel in de opbouw. Je zoekt de vrije man.', letop:'Speel de bal snel rond, zodat de spitsen moeten lopen. De vrije speler dribbelt in.', variatie:'Makkelijker: 4 tegen 2. Moeilijker: een derde aanvaller mag na vijf tellen meedoen.'}),
        drill:'opbouw'},
      {titel:'Train het: vleugel 2 tegen 1', tekst:oefen({opzet:'Strook langs de zijlijn van ongeveer 30 bij 20 meter, met een doel en keeper.', regels:'Wingback en middenvelder spelen samen tegen één verdediger. Ze proberen de achterlijn te halen en voor te geven of te scoren.', doel:'Aanvallen: kansen maken als je de achterlijn haalt. Verdedigen: de 1-tegen-1.', letop:'De speler zonder bal kiest: buitenom (overlap) of binnendoor.', variatie:'Makkelijker: de verdediger start verder weg. Moeilijker: een tweede verdediger mag na drie tellen helpen.'}),
        drill:'vleugel'}
    ]}
  ],
  basketbal: [
    {id:'basis', naam:'Basis: aanval en verdediging', stappen:[
      {titel:'Twee soorten opstellingen', tekst:'<p>In basketbal kies je een opstelling voor de aanval én een voor de verdediging.</p><p>Bij <strong>mandekking</strong> volgt elke verdediger één vaste aanvaller. Bij <strong>zoneverdediging</strong> verdedigt elke speler een gebied.</p>',
        bord:{A:'5 buiten', B:'Mandekking'}},
      {titel:'Spacing', tekst:'<p><strong>Spacing</strong> is de ruimte tussen aanvallers. Staan aanvallers ver uit elkaar, dan moeten verdedigers ver lopen om te helpen. Er ontstaat dan ruimte om naar de basket te gaan.</p><p>Het bord telt vier gebieden: links, midden, rechts en bij de basket.</p>',
        bord:{A:'5 buiten', B:'Mandekking', zones:true}}
    ]},
    {id:'5 buiten', naam:'5 buiten', stappen:[
      {titel:'Gedachte en kern', tekst:'<p>Alle vijf aanvallers staan buiten de driepuntslijn. Het vak onder de basket is leeg.</p>' + L('<strong>Kernidee:</strong> veel ruimte om naar de basket te dribbelen of te snijden.', 'Sterk tegen een zone: in de hoeken en op de vleugels heb je overtal.', 'Zwak: niemand staat dichtbij voor de rebound (de bal die terugkaatst na een gemiste worp).'),
        bord:{A:'5 buiten', B:'2-3 zone', zones:true, pijlen:[{van:'A1',naar:'A3',soort:'pass'},{van:'A3',naar:'A5',soort:'pass'}]}},
      {titel:'Train het: pass en snijd', tekst:oefen({opzet:'Halfveld, 3 tegen 3.', regels:'Na elke pass snijdt de passer naar de basket. Een medespeler vult de lege plek op.', doel:'Aanvallen: ruimte maken en benutten.', letop:'Na het snijden loop je door naar een lege hoek als je de bal niet krijgt.', variatie:'Makkelijker: verdedigers mogen niet onderscheppen. Moeilijker: maximaal twee keer dribbelen.'}),
        drill:'passsnij'}
    ]},
    {id:'4 buiten, 1 binnen', naam:'4 buiten, 1 binnen', stappen:[
      {titel:'Gedachte en kern', tekst:'<p>Vier spelers staan buiten. Eén speler, vaak de langste, speelt dicht bij de basket.</p>' + L('<strong>Kernidee:</strong> een vast aanspeelpunt bij de basket, ook voor de rebound.', 'Zwak: tegen een 2-3 zone staat de binnenspeler in het sterkste deel van de zone (1 tegen 3).'),
        bord:{A:'4 buiten, 1 binnen', B:'2-3 zone', zones:true, nadruk:['A5']}},
      {titel:'Train het: screen', tekst:oefen({opzet:'Halfveld, 2 tegen 2.', regels:'De binnenspeler zet een screen: hij gaat stilstaan naast de verdediger van de balbezitter. De balbezitter dribbelt langs het screen. De screener draait naar de basket.', doel:'Aanvallen: een medespeler vrijmaken.', letop:'Een screen is stilstaan, niet duwen.', variatie:'Makkelijker: verdedigers wisselen niet. Moeilijker: verdedigers mogen wisselen.'}),
        drill:'screen'}
    ]},
    {id:'Mandekking', naam:'Mandekking', stappen:[
      {titel:'Gedachte en kern', tekst:'<p>Iedere verdediger heeft een eigen aanvaller. Hij staat tussen die aanvaller en de basket.</p>' + L('<strong>Kernidee:</strong> overal gelijk aantal (1 tegen 1). Iedereen weet wie hij moet tegenhouden.', 'Zwak: een screen of een snelle snijbeweging kan één aanvaller vrijmaken.'),
        bord:{A:'4 buiten, 1 binnen', B:'Mandekking', zones:true}},
      {titel:'Train het: 1 tegen 1', tekst:oefen({opzet:'Vanaf de vleugel, 1 tegen 1 op één basket.', regels:'De aanvaller probeert te scoren. De verdediger blijft tussen aanvaller en basket.', doel:'Verdedigen: de 1-tegen-1.', letop:'Lage houding, kleine snelle stapjes, niet kruisen met je benen.', variatie:'Makkelijker: aanvaller mag maar twee keer dribbelen. Moeilijker: aanvaller start met de bal al in beweging.'}),
        drill:'eentegeneen'}
    ]},
    {id:'2-3 zone', naam:'2-3 zone', stappen:[
      {titel:'Gedachte en kern', tekst:'<p>Twee verdedigers staan voor, drie achter. Samen beschermen ze het vak onder de basket.</p>' + L('<strong>Kernidee:</strong> sterk bij de basket (overtal), dus weinig makkelijke punten van dichtbij.', 'Zwak: in de hoeken en op de vleugels staat de aanval in overtal. Goede afstandsschutters krijgen ruimte.'),
        bord:{A:'5 buiten', B:'2-3 zone', zones:true}},
      {titel:'Train het: bal snel rond', tekst:oefen({opzet:'Halfveld, 5 tegen 5. De verdediging speelt een 2-3 zone.', regels:'De aanval moet de bal drie keer van kant laten wisselen voordat er geschoten mag worden.', doel:'Aanvallen tegen een zone: de zone laten schuiven en de vrije man vinden.', letop:'Snel passen is sneller dan dribbelen. Kijk naar de hoeken.', variatie:'Makkelijker: twee keer wisselen. Moeilijker: de verdediging mag op de bal verdubbelen.'}),
        drill:'zoneaanval'}
    ]}
  ],
  volleybal: [
    {id:'basis', naam:'Basis: posities en regels', stappen:[
      {titel:'Posities 1 tot en met 6', tekst:'<p>Aan het net staan posities 4, 3 en 2. Achterin staan 5, 6 en 1. Je kijkt vanaf je eigen achterlijn. Positie 1 is rechtsachter: daar sla je op.</p><p>Wint jouw team de opslag terug? Dan schuift iedereen één plek door met de klok mee.</p>',
        bord:{A:'5-1', B:'5-1', rollen:true}},
      {titel:'Wie mag aanvallen?', tekst:'<p>Alleen de drie spelers voor aan het net mogen blokkeren. Een achterspeler mag ook niet vanaf vlak bij het net boven de netrand aanvallen.</p><p>Daarom tel je aan het net: hoeveel <strong>aanvallers</strong> heeft A tegen hoeveel <strong>blokkers</strong> van B? De spelverdeler (SV) legt de bal klaar en valt meestal niet aan.</p>',
        bord:{A:'5-1', B:'5-1', zones:true, rollen:true}}
    ]},
    {id:'5-1', naam:'5-1', stappen:[
      {titel:'Gedachte en kern', tekst:'<p>Eén spelverdeler (SV) en vijf aanvallers. De spelverdeler legt elke tweede bal klaar, waar hij ook staat.</p>' + L('<strong>Kernidee:</strong> staat de spelverdeler achter, dan heb je drie aanvallers aan het net.', 'Zwak: staat de spelverdeler voor, dan heb je er maar twee (druk op Roteer in Vrij proberen).'),
        bord:{A:'5-1', B:'5-1', zones:true, rollen:true, pijlen:[{van:'A1',naar:[.45,.62],soort:'loop',label:'naar het net'}]}},
      {titel:'Train het: tweede bal naar midvoor', tekst:oefen({opzet:'Smal veld, 3 tegen 3.', regels:'De tweede aanraking moet naar de speler midvoor. Die legt de bal klaar voor een aanval.', doel:'Aanvallen: pass, set-up, aanval.', letop:'Speel de eerste bal hoog en naar het midden van het net.', variatie:'Makkelijker: eerst gooien en vangen. Moeilijker: de spelverdeler moet eerst vanaf achteren naar voren lopen.'}),
        drill:'volley3'}
    ]},
    {id:'4-2', naam:'4-2', stappen:[
      {titel:'Gedachte en kern', tekst:'<p>Twee spelverdelers staan diagonaal tegenover elkaar. De spelverdeler die voor staat, legt de bal klaar.</p>' + L('<strong>Kernidee:</strong> eenvoudig. Er staat altijd een spelverdeler voor; hij hoeft niet ver te lopen.', 'Zwak: je hebt altijd maar twee aanvallers aan het net.'),
        bord:{A:'4-2', B:'5-1', zones:true, rollen:true}},
      {titel:'Train het: in drietallen', tekst:oefen({opzet:'Halve baan, drie spelers.', regels:'Speler 1 speelt de bal naar de spelverdeler. De spelverdeler speelt naar de aanvaller op positie 4. Daarna wisselen ze van plek.', doel:'Aanvallen: de vaste route pass, set-up, aanval.', letop:'De spelverdeler staat al klaar rechts van het midden, vlak bij het net.', variatie:'Makkelijker: de aanvaller vangt de bal. Moeilijker: er komt een blokker bij.'}),
        drill:'volley42'}
    ]}
  ],
  hockey: [
    {id:'basis', naam:'Basis: linies en verleggen', stappen:[
      {titel:'Linies en vakken', tekst:'<p>Hockeyopstellingen lees je net als bij voetbal: van achter naar voren, zonder keeper. Ook hier tel je per vak wie overtal heeft.</p>',
        bord:{A:'4-3-3', B:'4-4-2', zones:true}},
      {titel:'Verleggen', tekst:'<p>Zet de tegenstander druk aan één kant? Speel dan terug naar een <strong>steunspeler</strong> (een medespeler schuin achter je). Die speelt de bal naar de andere kant. Dat heet <strong>verleggen</strong>.</p>',
        bord:{A:'4-3-3', B:'4-4-2', pijlen:[{van:'A2',naar:'A3',soort:'pass'},{van:'A3',naar:'A5',soort:'pass',label:'verleggen'}]}}
    ]},
    {id:'4-3-3', naam:'4-3-3', stappen:[
      {titel:'Gedachte en kern', tekst:'<p>Drie aanvallers voorin, waarvan twee breed. Driehoeken over het veld.</p>' + L('<strong>Kernidee:</strong> veel breedte en drie spelers die voorin druk zetten.', 'Sterk: centraal overtal tegen 4-4-2. Zwak: de vleugels van het middenveld zijn leeg.'),
        bord:{A:'4-3-3', B:'4-4-2', zones:true, driehoeken:true}},
      {titel:'Train het: rondo met verleggen', tekst:oefen({opzet:'Vak van 20 bij 20 meter. Vier spelers aan de rand, twee in het midden.', regels:'Een punt telt pas als de bal via een tussenpass naar de overkant gaat.', doel:'Aanvallen: positiespel en verleggen.', letop:'Bied je schuin aan, niet op één lijn met de verdediger.', variatie:'Makkelijker: 4 tegen 1. Moeilijker: kleiner vak.'}),
        drill:'verleggen'}
    ]},
    {id:'4-4-2', naam:'4-4-2', stappen:[
      {titel:'Gedachte en kern', tekst:'<p>Twee rijen van vier en twee spitsen.</p>' + L('<strong>Kernidee:</strong> compact verdedigen en via de spitsen snel counteren.', 'Zwak: tegen een middenveld van drie of vier heb je centraal geen overtal.'),
        bord:{A:'4-4-2', B:'3-4-3', zones:true, linies:true}},
      {titel:'Train het: positiespel', tekst:oefen({opzet:'Veld van 40 bij 30 meter, 4 tegen 4 met twee kaatsers aan de korte kanten.', regels:'Van kaatser naar kaatser spelen is een punt.', doel:'Aanvallen: positiespel. Verdedigen: compact storen.', letop:'Na balverlies samen terugschuiven naar je blok.', variatie:'Makkelijker: groter veld. Moeilijker: kaatsers mogen alleen in één keer terugspelen.'}),
        drill:'hockey44'}
    ]},
    {id:'3-4-3', naam:'3-4-3', stappen:[
      {titel:'Gedachte en kern', tekst:'<p>Drie verdedigers, vier middenvelders en drie aanvallers.</p>' + L('<strong>Kernidee:</strong> aanvallend: veel spelers voorin en op het middenveld.', 'Zwak: tegen drie aanvallers staan je verdedigers op de vleugels in ondertal.'),
        bord:{A:'3-4-3', B:'4-3-3', zones:true}},
      {titel:'Train het: uitverdedigen', tekst:oefen({opzet:'Eigen helft, drie verdedigers en een keeper tegen twee aanvallers.', regels:'De verdedigers spelen de bal over de 23-meterlijn. Wint de aanval de bal, dan mag die meteen scoren.', doel:'Aanvallen: opbouwen in overtal.', letop:'Zoek de vrije verdediger en speel hem snel aan.', variatie:'Makkelijker: 4 tegen 2. Moeilijker: 3 tegen 3.'}),
        drill:'uitverdedigen'}
    ]}
  ],
  handbal: [
    {id:'basis', naam:'Basis: verdediging en aanval', stappen:[
      {titel:'Zo lees je een verdediging', tekst:'<p>Bij handbal tel je de verdedigers vanaf het eigen doel. <strong>6-0</strong>: zes verdedigers op een rij vlak voor het doelgebied, nul ervoor. <strong>5-1</strong>: vijf achter en één ervoor.</p>',
        bord:{A:'3-3 aanval', B:'6-0 verdediging'}},
      {titel:'Opbouw, hoeken en cirkel', tekst:'<p>In een 3-3 aanval staan drie <strong>opbouwers</strong> op afstand, twee <strong>hoekspelers</strong> langs de zijlijn en één <strong>cirkelspeler</strong> tussen de verdedigers.</p><p>Het bord telt zes gebieden: op afstand (verder dan 9 meter) en bij de cirkel (binnen 9 meter), links, midden en rechts.</p>',
        bord:{A:'3-3 aanval', B:'6-0 verdediging', zones:true}}
    ]},
    {id:'6-0 verdediging', naam:'6-0 verdediging', stappen:[
      {titel:'Gedachte en kern', tekst:L('<strong>Kernidee:</strong> zes verdedigers dicht bij het doel. Ze blokkeren samen en de cirkelspeler krijgt weinig ruimte.', 'Zwak: op afstand heeft de aanval overtal. Afstandsschutters krijgen ruimte.'),
        bord:{A:'3-3 aanval', B:'6-0 verdediging', zones:true}},
      {titel:'Train het: overgeven en overnemen', tekst:oefen({opzet:'Twee opbouwers tegen twee verdedigers voor het doel.', regels:'De opbouwers kruisen langs elkaar. De verdedigers geven elkaar een aanvaller door en nemen de ander over.', doel:'Verdedigen: samenwerken bij kruisen.', letop:'Praat met elkaar: roep wie je overneemt.', variatie:'Makkelijker: aanvallers lopen langzaam. Moeilijker: er komt een cirkelspeler bij.'}),
        drill:'overnemen'}
    ]},
    {id:'5-1 verdediging', naam:'5-1 verdediging', stappen:[
      {titel:'Gedachte en kern', tekst:L('<strong>Kernidee:</strong> één voorste verdediger stoort de middenopbouwer.', 'Zwak: achter die voorste speler is meer ruimte voor de cirkelspeler.'),
        bord:{A:'3-3 aanval', B:'5-1 verdediging', zones:true, nadruk:['B7']}},
      {titel:'Train het: 3 tegen 2', tekst:oefen({opzet:'Drie aanvallers tegen twee verdedigers, voor de 9 meter.', regels:'De aanval probeert met overtal een vrije schutter te vinden.', doel:'Aanvallen: overtal uitspelen.', letop:'Speel de bal pas als een verdediger op je afstapt.', variatie:'Makkelijker: verdedigers blijven op de lijn. Moeilijker: 3 tegen 3.'}),
        drill:'handbal32'}
    ]},
    {id:'3-2-1 verdediging', naam:'3-2-1 verdediging', stappen:[
      {titel:'Gedachte en kern', tekst:L('<strong>Kernidee:</strong> aanvallend verdedigen: verdedigers staan verder van het doel en storen de opbouw. Dat levert onderscheppingen en snelle tegenaanvallen op.', 'Zwak: overal 1 tegen 1. Eén fout en er ligt een gat bij de cirkel.'),
        bord:{A:'3-3 aanval', B:'3-2-1 verdediging', zones:true}},
      {titel:'Train het: 1 tegen 1', tekst:oefen({opzet:'Eén aanvaller tegen één verdediger, voor het doel.', regels:'De aanvaller probeert langs de verdediger te komen. De verdediger stapt uit en houdt hem tegen.', doel:'Verdedigen: de 1-tegen-1.', letop:'Stap uit naar de werparm en blijf tussen aanvaller en doel.', variatie:'Makkelijker: minder ruimte. Moeilijker: de aanvaller mag passen naar een kaatser.'}),
        drill:'eentegeneen'}
    ]},
    {id:'3-3 aanval', naam:'3-3 aanval', stappen:[
      {titel:'Gedachte en kern', tekst:'<p>Drie opbouwers op afstand, twee hoekspelers en één cirkelspeler.</p>' + L('<strong>Kernidee:</strong> de aanval is breed. De opbouwers kunnen schieten op afstand of de bal doorspelen naar hoek of cirkel.', 'Kruisen: twee opbouwers lopen langs elkaar. Dan moeten de verdedigers spelers aan elkaar overgeven.'),
        bord:{A:'3-3 aanval', B:'6-0 verdediging', zones:true, pijlen:[{van:'A3',naar:[.76,.46],soort:'loop'},{van:'A4',naar:[.76,.3],soort:'loop',label:'kruisen'}]}},
      {titel:'Train het: kruisen', tekst:oefen({opzet:'Drie opbouwers en een cirkelspeler tegen drie verdedigers, op een half veld.', regels:'Twee opbouwers kruisen. Daarna kiezen ze: zelf schieten, doorspelen naar de derde opbouwer of naar de cirkel.', doel:'Aanvallen: ruimte maken met kruisen.', letop:'Loop met snelheid in, pas op het laatste moment beslissen.', variatie:'Makkelijker: verdedigers blijven op de 6-meterlijn. Moeilijker: een vierde verdediger mag uitstappen.'}),
        drill:'handbal32'}
    ]},
    {id:'2-4 aanval', naam:'2-4 aanval', stappen:[
      {titel:'Gedachte en kern', tekst:'<p>Twee opbouwers, twee hoeken en twee cirkelspelers.</p>' + L('<strong>Kernidee:</strong> meer spelers bij de cirkel. Tegen 5-1 heb je daar overtal.', 'Zwak: minder schutters op afstand.'),
        bord:{A:'2-4 aanval', B:'5-1 verdediging', zones:true}},
      {titel:'Train het: 3 tegen 2', tekst:oefen({opzet:'Twee cirkelspelers en een opbouwer tegen twee verdedigers, vlak voor het doelgebied.', regels:'De opbouwer speelt een cirkelspeler aan zodra die vrij staat. De cirkelspelers blokkeren voor elkaar.', doel:'Aanvallen: overtal bij de cirkel benutten.', letop:'Speel de bal pas als een verdediger een keuze heeft gemaakt.', variatie:'Makkelijker: één verdediger. Moeilijker: drie verdedigers.'}),
        drill:'handbal32'}
    ]}
  ]
};

export {drills};
