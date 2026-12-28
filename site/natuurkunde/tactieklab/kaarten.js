// Opstellingskaarten voor de Uitleg. Alle tekst is eigen formulering (zie Voor de docent voor de bronnen).
// bord: A en B = opstellingen; zones = overtal/ondertal tonen; linies/driehoeken; pijlen in fracties van het veld
// (eigen doel van A links) of vanaf een speler ('A9'). soort: loop, pass, druk of schuif.
// drill: een oefenvorm als schets (fracties van het oefenveld). Teams: a = aanval, v = verdediging, n = neutraal/kaatser, k = keeper.

const L = (...items) => `<ul>${items.map(item => `<li>${item}</li>`).join('')}</ul>`;
const oefen = ({opzet, regels, doel, letop, variatie}) => `<dl class="tactiek-oefen">
  <dt>Opzet</dt><dd>${opzet}</dd><dt>Regels</dt><dd>${regels}</dd><dt>Teamfunctie</dt><dd>${doel}</dd>
  <dt>Let op</dt><dd>${letop}</dd><dt>Makkelijker / moeilijker</dt><dd>${variatie}</dd></dl>`;

// Vaste standen voor borden (fracties van het veld, vanuit team A gezien).
// hulpStand: basketbal, bal bij speler 2 op de rechtervleugel; verdedigers naar afstand van de bal en de helplijn.
export const hulpStand = {bal:[.8,.83], B2:[.82,.79], B4:[.92,.86], B1:[.74,.6], B3:[.82,.44], B5:[.9,.47]};
// verdedigStand: volleybal, B valt aan via zijn positie 4; A blokt met twee en verdedigt in zones.
export const verdedigStand = {A2:[.47,.8], A3:[.47,.69], A4:[.32,.2], A1:[.18,.92], A5:[.17,.16], A6:[.08,.5], B4:[.53,.82], bal:[.545,.85]};
// gameLine: hockey, bal bij de rechtsachter; de middelste verdediger staat naast en achter de spits van B.
export const gameLine = {A3:[.17,.42], bal:[.225,.77]};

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
  dubbel: {naam:'Dubbele verdediging: 1 tegen 2', w:30, h:25, doelen:[[.02,.5,1,3.66]], bal:[.82,.56], spelers:[
    ['a',.8,.5],['v',.55,.42,'1'],['v',.4,.66,'2'],['k',.03,.5]],
    pijlen:[{van:[.55,.42],naar:[.68,.5],soort:'druk'},{van:[.8,.5],naar:[.5,.78],soort:'loop'},{van:[.4,.66],naar:[.45,.74],soort:'schuif'}]},
  hockeyspitsen: {naam:'Twee spitsen tegen twee verdedigers', w:45, h:40, doelen:[[.98,.5,1,3.66]], bal:[.06,.5], spelers:[
    ['n',.04,.5,'A'],['a',.5,.36,'10'],['a',.55,.64,'11'],['v',.66,.38],['v',.7,.62],['k',.96,.5]],
    pijlen:[{van:[.5,.36],naar:[.36,.4],soort:'loop'},{van:[.55,.64],naar:[.84,.56],soort:'loop'},{van:[.06,.5],naar:[.36,.42],soort:'pass'}]},
  drukfh: {naam:'Druk naar de forehand: 3 tegen 2', w:45, h:45, doelen:[[.02,.5,1,3.66],[.98,.25,1,2],[.98,.75,1,2]], bal:[.2,.33], spelers:[
    ['k',.03,.5],['a',.18,.3,'A'],['a',.22,.72,'B'],['v',.44,.2,'R'],['v',.46,.5,'Q'],['v',.48,.82,'P']],
    pijlen:[{van:[.44,.2],naar:[.24,.26],soort:'druk'},{van:[.46,.5],naar:[.3,.48],soort:'schuif'},{van:[.48,.82],naar:[.3,.76],soort:'schuif'},{van:[.18,.3],naar:[.22,.72],soort:'pass'}]},
  drukpartij: {naam:'Partij: druk zetten met drie doeltjes', w:55, h:50, doelen:[[.02,.5,1,3.66],[.98,.2,1,2],[.98,.5,1,2],[.98,.8,1,2]], bal:[.16,.48], spelers:[
    ['k',.03,.5],['a',.16,.5],['a',.2,.2],['a',.2,.8],['a',.4,.35],['a',.4,.65],
    ['v',.3,.4],['v',.3,.68],['v',.34,.18],['v',.55,.5],['v',.55,.82]],
    pijlen:[{van:[.3,.4],naar:[.2,.46],soort:'druk'},{van:[.34,.18],naar:[.26,.3],soort:'schuif'}]},
  gameline: {naam:'Game line in viertallen', w:40, h:30, bal:[.28,.86], spelers:[
    ['a',.27,.15,'L'],['a',.2,.42,'C'],['a',.27,.85,'R'],['v',.42,.5,'S']],
    pijlen:[{van:[.27,.85],naar:[.2,.44],soort:'pass'},{van:[.2,.42],naar:[.27,.17],soort:'pass'}]},
  opbouwpartij: {naam:'Opbouwen tegen druk: 7 tegen 6', w:55, h:50, doelen:[[.02,.5,1,3.66],[.98,.2,1,2],[.98,.5,1,2],[.98,.8,1,2]], bal:[.16,.5], spelers:[
    ['k',.03,.5],['a',.15,.5],['a',.19,.16],['a',.19,.84],['a',.42,.3],['a',.42,.7],['a',.6,.5],
    ['v',.3,.5],['v',.32,.2],['v',.32,.8],['v',.52,.36],['v',.52,.64],['v',.7,.5]],
    pijlen:[{van:[.15,.5],naar:[.19,.18],soort:'pass'},{van:[.19,.16],naar:[.42,.3],soort:'pass'}]},
  penetratie: {naam:'Spelverdeler loopt in vanaf positie 1', w:9, h:9, bal:[.32,.28], spelers:[
    ['a',.2,.82,'SV'],['a',.3,.25,'5'],['a',.88,.14,'4'],['n',.6,.03,'T']],
    pijlen:[{van:[.2,.82],naar:[.86,.62],soort:'loop'},{van:[.3,.25],naar:[.84,.6],soort:'pass'},{van:[.86,.62],naar:[.86,.18],soort:'pass'}]},
  rotatiespel: {naam:'6 tegen 6: wie draait als eerste rond?', w:18, h:9, bal:[.05,.85], spelers:[
    ['a',.07,.81,'1'],['a',.2,.81,'2'],['a',.2,.5,'3'],['a',.2,.19,'4'],['a',.07,.19,'5'],['a',.07,.5,'6'],
    ['v',.8,.19],['v',.8,.5],['v',.8,.81],['v',.93,.81],['v',.93,.5],['v',.93,.19]],
    pijlen:[{van:[.2,.81],naar:[.09,.83],soort:'loop'},{van:[.07,.81],naar:[.07,.55],soort:'loop'}]},
  verdediging4: {naam:'4 tegen 4 met één blokker', w:18, h:9, bal:[.6,.84], spelers:[
    ['a',.58,.82,'4'],['a',.7,.5],['n',.64,.98,'T'],
    ['v',.47,.8,'B'],['v',.18,.92,'L'],['v',.16,.16,'D'],['v',.08,.5,'6']],
    pijlen:[{van:[.58,.82],naar:[.18,.2],soort:'pass'},{van:[.18,.92],naar:[.26,.86],soort:'schuif'}]},
  spots20: {naam:'Vijf plekken en twintig passes', w:15, h:14, doelen:[[.92,.5,.5,1.8]], bal:[.3,.52], spelers:[
    ['a',.3,.5,'1'],['a',.48,.88,'2'],['a',.48,.12,'3'],['a',.86,.96,'4'],['a',.86,.04,'5']],
    pijlen:[{van:[.3,.5],naar:[.47,.85],soort:'pass'},{van:[.3,.5],naar:[.82,.5],soort:'loop'},{van:[.48,.12],naar:[.32,.46],soort:'loop'},{van:[.86,.04],naar:[.5,.12],soort:'loop'}]},
  fluitje: {naam:'Fluitje: dribbelen en uitspelen', w:15, h:14, doelen:[[.92,.5,.5,1.8]], bal:[.5,.86], spelers:[
    ['a',.3,.5,'1'],['a',.48,.88,'2'],['a',.48,.12,'3'],['a',.86,.96,'4'],['a',.86,.04,'5'],
    ['v',.36,.52],['v',.55,.8],['v',.55,.2],['v',.8,.88],['v',.8,.14]],
    pijlen:[{van:[.48,.88],naar:[.78,.62],soort:'loop'},{van:[.86,.04],naar:[.8,.42],soort:'loop'},{van:[.3,.5],naar:[.26,.66],soort:'loop'},{van:[.78,.62],naar:[.86,.94],soort:'pass'}]},
  shell: {naam:'Vier tegen vier: verschuiven bij elke pass', w:15, h:14, doelen:[[.92,.5,.5,1.8]], bal:[.6,.9], spelers:[
    ['a',.36,.32],['a',.36,.68],['a',.6,.08],['a',.6,.92],
    ['v',.64,.84],['v',.44,.62],['v',.5,.44],['v',.72,.5]],
    pijlen:[{van:[.6,.92],naar:[.36,.7],soort:'pass'},{van:[.72,.5],naar:[.66,.2],soort:'schuif'},{van:[.5,.44],naar:[.44,.36],soort:'schuif'}]},
  eentegeneen: {naam:'1 tegen 1 verdedigen', w:20, h:20, doelen:[[.98,.5,1,3]], bal:[.35,.5], spelers:[
    ['a',.35,.5],['v',.55,.5],['k',.97,.5]],
    pijlen:[{van:[.35,.5],naar:[.6,.3],soort:'loop'},{van:[.55,.5],naar:[.58,.38],soort:'schuif'}]}
};

export const legenda = 'Blauw = team A, oranje = team B. Doorgetrokken pijl = looproute, stippelpijl = pass, rode pijl = druk zetten, groene pijl = schuiven.';

export const kaarten = {
  voetbal: [
    {id:'basis', naam:'Basis: een opstelling lezen', stappen:[
      {id:'vt-basis-zo-lees-je-een', titel:'Zo lees je een opstelling', tekst:'<p>Een opstelling laat zien hoe je team over het veld staat. Je telt van achter naar voren.</p><p><strong>4-4-2</strong> betekent: 4 verdedigers, 4 middenvelders en 2 aanvallers. De keeper tel je niet mee. De KNVB zet de keeper er wel voor en schrijft <strong class="nw">1-4-4-2</strong>.</p>',
        bord:{A:'4-4-2', linies:true}},
      {id:'vt-basis-linies', titel:'Linies', tekst:'<p>Een <strong>linie</strong> is een rij spelers die ongeveer naast elkaar staan. In 4-4-2 heb je drie linies: verdediging, middenveld en aanval.</p><p>Staan de linies dicht bij elkaar? Dan speel je <strong>compact</strong>: er is weinig ruimte tussen je spelers.</p>',
        bord:{A:'4-4-2', linies:true, pijlen:[{van:[.21,.08],naar:[.44,.08],soort:'schuif',label:'afstand tussen linies'}]}},
      {id:'vt-basis-overtal-en-ondertal', titel:'Overtal en ondertal', tekst:'<p>Verdeel het veld in negen vakken: drie stroken in de lengte en drie in de breedte. Tel in elk vak de spelers. De keepers tellen niet mee.</p><p>Heeft jouw team meer spelers in een vak? Dan heb je <strong>overtal</strong>. Er is dan altijd iemand vrij. Heb je er minder? Dan heb je <strong>ondertal</strong>.</p><p>Op het bord betekent 2–3 −1: A heeft 2 spelers, B heeft 3. A heeft dus één speler te weinig.</p>',
        bord:{A:'4-4-2', B:'4-3-3', zones:true}},
      {id:'vt-basis-drie-teamfuncties', titel:'Drie teamfuncties', tekst:'<p>De KNVB deelt voetbal op in drie teamfuncties.</p>' + L('<strong>Aanvallen</strong>: je team heeft de bal. Je wilt opbouwen en scoren.', '<strong>Verdedigen</strong>: de tegenstander heeft de bal. Je wilt storen, de bal veroveren en een doelpunt voorkomen.', '<strong>Omschakelen</strong>: het moment waarop de bal van ploeg wisselt. Iedereen moet dan snel een nieuwe taak kiezen.') + '<p>Bij elke opstelling kijk je naar alle drie.</p>',
        bord:{A:'4-4-2', B:'4-3-3', pijlen:[{van:'A4',naar:'A8',soort:'pass',label:'aanvallen'},{van:'A9',naar:[.79,.45],soort:'druk',label:'verdedigen'}]}},
      {id:'vt-basis-een-opstelling-is-een', titel:'Een opstelling is een startpunt', tekst:'<p>Onderzoekers volgden 20 wedstrijden in de Engelse Premier League. Teams in 4-4-2, 4-3-3 en 4-5-1 hadden ongeveer evenveel balbezit. Wel liepen de aanvallers in 4-3-3 ongeveer 30 procent meer op hoge snelheid.</p><p>Een opstelling geeft dus geen garantie. De <strong>afspraken</strong> bepalen meer: wie zet druk, wie schuift mee en wie dekt de ruimte?</p>',
        bord:{A:'4-3-3', B:'4-4-2', linies:true}}
    ]},
    {id:'4-4-2', naam:'4-4-2', stappen:[
      {id:'vt-4-4-2-waarom', titel:'Waarom kies je 4-4-2?', tekst:'<p>Je kiest 4-4-2 als je <strong>eenvoudig en compact</strong> wilt spelen. Je team staat in twee rijen van vier. Iedereen heeft een duidelijke strook van het veld.</p><p>Voorin staan twee spitsen. Zij zijn altijd aanspeelbaar.</p><p><strong>De gedachte:</strong> samen schuiven als één blok, en na balwinst snel de spitsen zoeken.</p>',
        bord:{A:'4-4-2', linies:true, nadruk:['A9','A10']}},
      {id:'vt-4-4-2-sterk', titel:'Sterke kanten', tekst:L('Twee rijen van vier dekken samen de hele breedte. Een back staat bijna nooit alleen.', 'Twee spitsen houden de twee centrale verdedigers van de tegenstander bezig.', 'Speelt de tegenstander met één spits? Dan heb je achterin overtal: 2 tegen 1.', 'De buitenspelers op het middenveld staan vaak vrij (bekijk de vakken links en rechts).'),
        bord:{A:'4-4-2', B:'4-3-3', zones:true}},
      {id:'vt-4-4-2-zwak', titel:'Zwakke kanten', tekst:L('Tegen een middenveld van drie heb je centraal <strong>ondertal</strong>: 2 tegen 3.', 'Je linies staan vlak. Eén pass tussen de linies passeert zo vier spelers tegelijk.', 'Er zijn weinig schuine passlijnen. Opbouwen met korte passes is daardoor lastiger.'),
        bord:{A:'4-4-2', B:'4-3-3', zones:true, pijlen:[{van:'B8',naar:[.33,.47],soort:'pass',label:'tussen de linies'}]}},
      {id:'vt-4-4-2-aanvallen', titel:'Tactiek bij aanvallen', tekst:'<p><strong>Eén komt, één gaat.</strong> Spits 10 komt naar de bal en kaatst. Spits 9 sprint tegelijk de diepte in.</p><p><strong>Overlap.</strong> Back 2 loopt buitenom langs middenvelder 7. Zo maak je op de vleugel 2 tegen 1.</p>',
        bord:{A:'4-4-2', B:'4-3-3', pijlen:[{van:'A10',naar:[.6,.6],soort:'loop'},{van:'A9',naar:[.88,.36],soort:'loop'},{van:'A2',naar:[.72,.93],soort:'loop',label:'overlap'},{van:'A6',naar:[.6,.6],soort:'pass'}]}},
      {id:'vt-4-4-2-verdedigen', titel:'Tactiek bij verdedigen', tekst:'<p>Zonder bal sta je in een <strong>blok</strong>: twee rijen van vier, dicht bij elkaar.</p><p>De spitsen sturen de opbouw naar één kant. Daarna schuift het hele blok mee naar de bal. De verste speler aan de andere kant knijpt naar binnen.</p>',
        bord:{A:'4-4-2', B:'4-3-3', linies:true, pijlen:[{van:'A9',naar:[.76,.3],soort:'druk',label:'sturen'},{van:'A8',naar:[.45,.28],soort:'schuif'},{van:'A4',naar:[.2,.26],soort:'schuif'},{van:'A7',naar:[.47,.7],soort:'schuif',label:'knijpen'}]}},
      {id:'vt-4-4-2-omschakelen', titel:'Omschakelen', tekst:'<p><strong>Na balverlies:</strong> de dichtstbijzijnde speler zet meteen druk. De rest loopt terug naar het blok.</p><p><strong>Na balwinst:</strong> zoek zo snel mogelijk een spits. Een lange bal kan werken. Zorg dan dat er spelers dichtbij zijn voor de tweede bal: de bal die terugkaatst of wordt weggekopt.</p>',
        bord:{A:'4-4-2', B:'4-3-3', pijlen:[{van:'A3',naar:'A9',soort:'pass',label:'lange bal'},{van:'A6',naar:[.6,.5],soort:'loop',label:'tweede bal'}]}},
      {id:'vt-4-4-2-train-blok-schuiven', titel:'Train het: blok schuiven', tekst:oefen({opzet:'Veld van 40 bij 30 meter. Acht spelers staan in twee rijen van vier. Zes spelers staan aan de rand.', regels:'De randspelers spelen de bal rond. Lukt een pass dwars door het blok naar de overkant? Dan scoort de rand een punt.', doel:'Verdedigen: storen en de ruimte klein maken.', letop:'Schuif met het hele blok mee naar de bal. Houd de twee rijen dicht bij elkaar.', variatie:'Makkelijker: de rand mag maar één keer per drie tellen spelen. Moeilijker: de rand speelt in één keer.'}),
        drill:'blok'},
      {id:'vt-4-4-2-train-een-komt-een', titel:'Train het: één komt, één gaat', tekst:oefen({opzet:'Een derde van het veld met een groot doel en een keeper. Twee spitsen tegen twee verdedigers. Een aangever staat bij de middenlijn.', regels:'De aangever speelt de komende spits aan. Die kaatst of draait. De andere spits sprint de diepte in. Na een doelpoging begint het volgende duo.', doel:'Aanvallen: dieptespel in de opbouw en scoren.', letop:'Kom niet allebei naar de bal. Spreek af wie komt en wie gaat.', variatie:'Makkelijker: één verdediger. Moeilijker: een derde verdediger mag na drie tellen meedoen.'}),
        drill:'spitsen'}
    ]},
    {id:'4-3-3', naam:'4-3-3', stappen:[
      {id:'vt-4-3-3-waarom', titel:'Waarom kies je 4-3-3?', tekst:'<p>Je kiest 4-3-3 als je <strong>de bal wilt hebben</strong> en veel aanspeelpunten wilt.</p><p>Spelers staan in <strong>driehoeken</strong> over het hele veld. De speler met de bal heeft daardoor bijna altijd twee kanten om te passen. Twee buitenspelers houden het veld breed.</p><p><strong>De gedachte:</strong> breedte, driehoeken en een voorste linie van drie die meteen druk kan zetten.</p>',
        bord:{A:'4-3-3', driehoeken:true}},
      {id:'vt-4-3-3-sterk', titel:'Sterke kanten', tekst:L('Drie centrale middenvelders: tegen 4-4-2 heb je centraal <strong>overtal</strong>, 3 tegen 2.', 'Drie aanvallers houden vier verdedigers bezig.', 'Veel passlijnen. Je kunt de bal lang in de ploeg houden.'),
        bord:{A:'4-3-3', B:'4-4-2', zones:true}},
      {id:'vt-4-3-3-zwak', titel:'Zwakke kanten', tekst:L('Op de vleugels van het middenveld staat niemand van jou. Daar heeft de tegenstander overtal.', 'Komen je buitenspelers niet terug? Dan staat je back alleen tegen twee.', 'De middenvelders moeten veel lopen. Wordt de voorste linie overgespeeld, dan komt het middenveld snel onder druk.'),
        bord:{A:'4-3-3', B:'4-4-2', zones:true, pijlen:[{van:'B7',naar:[.38,.1],soort:'loop',label:'vrije ruimte'}]}},
      {id:'vt-4-3-3-aanvallen', titel:'Tactiek bij aanvallen', tekst:'<p><strong>Opbouwen van achteruit.</strong> Controleur 6 zakt tussen de centrale verdedigers. Tegen twee spitsen heb je achterin dan 3 tegen 2.</p><p><strong>Vleugelspel.</strong> Back en buitenspeler maken samen 2 tegen 1 op de vleugel.</p>',
        bord:{A:'4-3-3', B:'4-4-2', pijlen:[{van:'A6',naar:[.2,.5],soort:'loop',label:'inzakken'},{van:'A5',naar:[.6,.06],soort:'loop'},{van:'A10',naar:'A11',soort:'pass'}]}},
      {id:'vt-4-3-3-verdedigen', titel:'Tactiek bij verdedigen', tekst:'<p>De voorste drie vormen de <strong>eerste druklijn</strong>. De spits sluit de pass tussen de centrale verdedigers af. De buitenspelers zetten druk op de backs.</p><p>De middenvelders schuiven door naar hun tegenstander. Zo staat iedereen kort op een man.</p>',
        bord:{A:'4-3-3', B:'4-4-2', pijlen:[{van:'A9',naar:[.8,.5],soort:'druk',label:'pass afsluiten'},{van:'A11',naar:[.76,.18],soort:'druk'},{van:'A7',naar:[.76,.82],soort:'druk'},{van:'A10',naar:[.56,.45],soort:'schuif'}]}},
      {id:'vt-4-3-3-omschakelen', titel:'Omschakelen', tekst:'<p><strong>Na balwinst:</strong> je drie aanvallers staan al hoog en breed. Eén snelle pass kan genoeg zijn voor een counter.</p><p><strong>Na balverlies:</strong> de dichtstbijzijnde spelers zetten meteen druk. Zo wint je team de bal vaak hoog op het veld terug.</p>',
        bord:{A:'4-3-3', B:'4-4-2', pijlen:[{van:'A10',naar:'A7',soort:'pass',label:'counter'},{van:'A7',naar:[.9,.75],soort:'loop'}]}},
      {id:'vt-4-3-3-train-rondo', titel:'Train het: rondo', tekst:oefen({opzet:'Vierkant van ongeveer 12 bij 12 meter. Vijf spelers aan de rand, twee in het midden.', regels:'De rand houdt de bal rond in één of twee keer raken. Wie de bal verliest, gaat het midden in.', doel:'Aanvallen: positiespel. Je leert steeds een driehoek aanbieden.', letop:'Sta zo dat je twee passlijnen hebt. Kijk om je heen vóór je de bal krijgt.', variatie:'Makkelijker: groter vak of 5 tegen 1. Moeilijker: kleiner vak of alleen één keer raken.'}),
        drill:'rondo'},
      {id:'vt-4-3-3-train-positiespel', titel:'Train het: positiespel', tekst:oefen({opzet:'Veld van 30 bij 20 meter. Twee drietallen en twee kaatsers aan de korte kanten.', regels:'De kaatsers spelen mee met de ploeg die de bal heeft. Het is dan 5 tegen 3. Acht passes achter elkaar is een punt.', doel:'Aanvallen: positiespel. Verdedigen: storen en de bal veroveren.', letop:'Maak het veld groot als je de bal hebt. Maak het klein als je hem kwijt bent.', variatie:'Makkelijker: groter veld. Moeilijker: één kaatser of maximaal twee keer raken.'}),
        drill:'positiespel'}
    ]},
    {id:'3-5-2', naam:'3-5-2', stappen:[
      {id:'vt-3-5-2-waarom', titel:'Waarom kies je 3-5-2?', tekst:'<p>Je kiest 3-5-2 als je achterin <strong>rust</strong> wilt én een vol middenveld.</p><p>Drie centrale verdedigers bouwen op. Twee <strong>wingbacks</strong> (verdedigers die vooral langs de zijlijn naar voren gaan) maken het veld breed. Drie middenvelders en twee spitsen zorgen voor veel spelers in het centrum.</p><p><strong>De gedachte:</strong> overtal in de opbouw en in het centrum.</p>',
        bord:{A:'3-5-2', linies:true, nadruk:['A5','A7']}},
      {id:'vt-3-5-2-sterk', titel:'Sterke kanten', tekst:L('Tegen twee spitsen heb je achterin 3 tegen 2. Er is in de opbouw altijd één verdediger vrij.', 'Centraal op het middenveld heb je overtal.', 'Zonder bal zakken de wingbacks terug. Dan verdedig je met vijf: 5-3-2.'),
        bord:{A:'3-5-2', B:'4-4-2', zones:true}},
      {id:'vt-3-5-2-zwak', titel:'Zwakke kanten', tekst:L('Achter een hoge wingback ligt veel ruimte.', 'Tegen drie aanvallers heb je op de vleugels in je eigen derde ondertal.', 'Wingbacks moeten heel veel lopen. Komen ze na balverlies te laat terug, dan ligt de vleugel open.'),
        bord:{A:'3-5-2', B:'4-3-3', zones:true, pijlen:[{van:'B7',naar:[.12,.12],soort:'loop',label:'ruimte achter de wingback'}]}},
      {id:'vt-3-5-2-aanvallen', titel:'Tactiek bij aanvallen', tekst:'<p>De drie verdedigers spelen de bal rond tegen twee spitsen. De vrije verdediger dribbelt naar voren of speelt een middenvelder aan.</p><p>Een wingback gaat hoog langs de lijn. Samen met een middenvelder maakt hij op de vleugel 2 tegen 1.</p>',
        bord:{A:'3-5-2', B:'4-4-2', pijlen:[{van:'A4',naar:[.36,.3],soort:'loop',label:'indribbelen'},{van:'A5',naar:[.75,.07],soort:'loop'},{van:'A10',naar:[.72,.12],soort:'pass'}]}},
      {id:'vt-3-5-2-verdedigen', titel:'Tactiek bij verdedigen', tekst:'<p>Bij balbezit van de tegenstander zakken de wingbacks naast de drie verdedigers. Je staat dan 5-3-2.</p><p>De vijf verdedigers dekken de hele breedte. De drie middenvelders sluiten het centrum af.</p>',
        bord:{A:'3-5-2', B:'4-3-3', pijlen:[{van:'A5',naar:[.22,.12],soort:'schuif',label:'terugzakken'},{van:'A7',naar:[.22,.88],soort:'schuif',label:'terugzakken'}]}},
      {id:'vt-3-5-2-omschakelen', titel:'Omschakelen', tekst:'<p><strong>Na balwinst:</strong> de wingbacks sprinten naar voren. De spitsen bieden zich aan.</p><p><strong>Na balverlies:</strong> de wingback aan de balkant zakt meteen terug. Een middenvelder dekt zijn ruimte tot hij terug is.</p>',
        bord:{A:'3-5-2', B:'4-3-3', pijlen:[{van:'A7',naar:[.24,.86],soort:'schuif'},{van:'A8',naar:[.4,.8],soort:'loop',label:'ruimte dekken'}]}},
      {id:'vt-3-5-2-train-opbouw-in-overtal', titel:'Train het: opbouw in overtal', tekst:oefen({opzet:'Half veld met een groot doel. Drie verdedigers en een keeper tegen twee spitsen. Een kaatser staat op het middenveld.', regels:'De verdedigers proberen de kaatser aan te spelen of over een lijn te dribbelen. Winnen de spitsen de bal? Dan mogen ze meteen op doel.', doel:'Aanvallen: positiespel in de opbouw. Je zoekt de vrije man.', letop:'Speel de bal snel rond, zodat de spitsen moeten lopen. De vrije speler dribbelt in.', variatie:'Makkelijker: 4 tegen 2. Moeilijker: een derde aanvaller mag na vijf tellen meedoen.'}),
        drill:'opbouw'},
      {id:'vt-3-5-2-train-vleugel-2-tegen', titel:'Train het: vleugel 2 tegen 1', tekst:oefen({opzet:'Strook langs de zijlijn van ongeveer 30 bij 20 meter, met een doel en keeper.', regels:'Wingback en middenvelder spelen samen tegen één verdediger. Ze proberen de achterlijn te halen en voor te geven of te scoren.', doel:'Aanvallen: kansen maken als je de achterlijn haalt. Verdedigen: de 1-tegen-1.', letop:'De speler zonder bal kiest: buitenom (overlap) of binnendoor.', variatie:'Makkelijker: de verdediger start verder weg. Moeilijker: een tweede verdediger mag na drie tellen helpen.'}),
        drill:'vleugel'}
    ]}
  ],
  basketbal: [
    {id:'basis', naam:'Basis: aanval en verdediging', stappen:[
      {id:'bk-basis-twee-soorten-opstellingen', titel:'Twee soorten opstellingen', tekst:'<p>In basketbal kies je een opstelling voor de aanval én een voor de verdediging.</p><p>Bij <strong>mandekking</strong> volgt elke verdediger één vaste aanvaller. Bij <strong>zoneverdediging</strong> verdedigt elke speler een gebied.</p>',
        bord:{A:'5 buiten', B:'Mandekking'}},
      {id:'bk-basis-spacing', titel:'Spacing', tekst:'<p><strong>Spacing</strong> is de ruimte tussen aanvallers. Staan aanvallers ver uit elkaar, dan moeten verdedigers ver lopen om te helpen. Er ontstaat dan ruimte om naar de basket te gaan.</p><p>Het bord telt vier gebieden: links, midden, rechts en bij de basket.</p>',
        bord:{A:'5 buiten', B:'Mandekking', zones:true}},
      {id:'bk-basis-passes-van-de-bal', titel:'Passes van de bal', tekst:'<p>Hoe ver staat een aanvaller van de bal? Tel het aantal <strong>korte passes</strong> dat nodig is.</p>' + L('Speler 2 heeft de bal.', 'Speler 1 en 4 staan één pass van de bal.', 'Speler 3 staat twee passes van de bal, speler 5 drie.') + '<p>Hoe verder een aanvaller van de bal staat, hoe verder zijn verdediger van hem af mag staan.</p>',
        bord:{A:'5 buiten', B:'Mandekking', zet:hulpStand, pijlen:[{van:'A2',naar:'A1',soort:'pass',label:'1 pass'},{van:'A1',naar:'A3',soort:'pass',label:'2'},{van:'A3',naar:'A5',soort:'pass',label:'3'}]}},
      {id:'bk-basis-de-helplijn', titel:'De helplijn', tekst:'<p>Trek in gedachten een lijn van basket naar basket, door het midden van het veld. Dat is de <strong>helplijn</strong>.</p><p>Staat de bal aan één kant? Dan staan de verdedigers aan de andere kant op of bij die lijn. Van daaruit kunnen ze snel helpen.</p>',
        bord:{A:'5 buiten', B:'Mandekking', zet:hulpStand, lijnen:[{y:.5, label:'helplijn'}], nadruk:['B3','B5']}}
    ]},
    {id:'5 buiten', naam:'5 buiten (5-out)', stappen:[
      {id:'bk-5-b-waarom', titel:'Waarom kies je 5 buiten?', tekst:'<p>Alle vijf aanvallers staan op een vaste plek buiten de driepuntslijn: de <strong>top</strong>, twee <strong>vleugels</strong> en twee <strong>hoeken</strong>. Het vak onder de basket blijft leeg.</p><p><strong>De gedachte:</strong> veel ruimte om te snijden en te dribbelen. De verdediging moet steeds bewegen tot er een fout ontstaat.</p>',
        bord:{A:'5 buiten', B:'Mandekking', nadruk:['A1','A2','A3','A4','A5']}},
      {id:'bk-5-b-sterk', titel:'Sterke kanten', tekst:L('Het vak onder de basket is leeg. Elke snijbeweging en elke dribbel naar binnen heeft ruimte.', 'Helpt een verdediger, dan laat hij een schutter vrij.', 'Tegen een zone heb je op de vleugels en in de hoeken overtal.'),
        bord:{A:'5 buiten', B:'2-3 zone', zones:true}},
      {id:'bk-5-b-zwak', titel:'Zwakke kanten', tekst:L('Niemand staat vast dicht bij de basket. Je moet de rebound goed regelen.', 'Iedereen moet kunnen vangen, passen, snijden en schieten.', 'Veel dribbelen op de plaats maakt de aanval stil. De verdediging krijgt dan tijd om te herstellen.'),
        bord:{A:'5 buiten', B:'Mandekking', zones:true}},
      {id:'bk-5-b-aanvallen-pass-en-snijd', titel:'Tactiek bij aanvallen: pass en snijd', tekst:'<p>Wie passt, snijdt meteen naar de basket. Dat heet <strong>give-and-go</strong>. Krijg je de bal niet terug? Loop dan door naar een lege plek, weg van de bal.</p><p>De anderen schuiven één plek op. Zo blijven alle vijf plekken gevuld. Dat heet <strong>de plek vullen</strong>.</p>',
        bord:{A:'5 buiten', B:'Mandekking', pijlen:[{van:'A1',naar:'A2',soort:'pass'},{van:'A1',naar:[.9,.52],soort:'loop',label:'snijden'},{van:'A3',naar:[.69,.44],soort:'loop',label:'plek vullen'},{van:'A5',naar:[.8,.17],soort:'loop'}]}},
      {id:'bk-5-b-aanvallen-backdoor-en-dribbel', titel:'Tactiek bij aanvallen: backdoor en dribbel', tekst:'<p>Staat je verdediger in de passlijn? Snijd dan achter hem langs naar de basket. Dat is een <strong>backdoor</strong>.</p><p>Dribbel pas naar binnen als de verdediging uit positie is. Bijvoorbeeld als je verdediger op je af komt rennen, of na vijf passes. Bij zo’n dribbel snijdt één speler mee. De andere drie <strong>spotten op</strong>: ze staan klaar om te schieten achter de driepuntslijn.</p>',
        bord:{A:'5 buiten', B:'Mandekking', zet:{B3:[.78,.2]}, pijlen:[{van:'A3',naar:[.92,.4],soort:'loop',label:'backdoor'},{van:'A1',naar:[.9,.42],soort:'pass'}]}},
      {id:'bk-5-b-verdedigen-rebound-en-safety', titel:'Tactiek bij verdedigen: rebound en safety', tekst:'<p>Ook in de aanval denk je aan verdedigen. Bij een schot gaan drie spelers het vak onder de basket in. Ze vormen een <strong>reboundriehoek</strong>.</p><p>De speler op de top loopt terug tot de middencirkel. Hij is de <strong>safety</strong>: hij houdt een snelle tegenaanval tegen.</p>',
        bord:{A:'5 buiten', B:'Mandekking', pijlen:[{van:'A3',naar:[.88,.36],soort:'loop'},{van:'A5',naar:[.93,.32],soort:'loop'},{van:'A4',naar:[.9,.7],soort:'loop'},{van:'A1',naar:[.53,.5],soort:'schuif',label:'safety'}]}},
      {id:'bk-5-b-omschakelen', titel:'Omschakelen', tekst:'<p><strong>Na balverlies:</strong> de safety staat al terug. De anderen sprinten ook terug en zoeken hun eigen aanvaller.</p><p><strong>Na balwinst:</strong> is er overtal, scoor dan snel. Is dat er niet? Loop dan naar de vijf plekken en begin opnieuw.</p>',
        bord:{A:'5 buiten', B:'Mandekking', pijlen:[{van:'A1',naar:[.55,.5],soort:'schuif',label:'terug'}]}},
      {id:'bk-5-b-train-vijf-plekken-twintig', titel:'Train het: vijf plekken, twintig passes', tekst:oefen({opzet:'Halfveld met vijf kruisjes op de vloer: top, twee vleugels en twee hoeken. Vijf aanvallers, nog zonder verdedigers.', regels:'Speel twintig passes. Na elke pass snijdt de passer naar de basket en loopt door naar een lege plek. De anderen vullen de plekken op. Wie de twintigste pass krijgt, schiet.', doel:'Aanvallen: spacing en timing van pass en snijd.', letop:'Vang de bal klaar om te schieten, te passen of te dribbelen. Ga pas naar de bal als de speler vóór jou hem krijgt.', variatie:'Makkelijker: tien passes. Moeilijker: verdedigers erbij en de backdoor toestaan.'}),
        drill:'spots20'},
      {id:'bk-5-b-train-fluitje', titel:'Train het: fluitje', tekst:oefen({opzet:'Halfveld, 5 tegen 5. De aanval staat op de vijf plekken.', regels:'Speel de bal rond. Op het fluitje dribbelt de speler met de bal naar de basket. Eén speler snijdt mee, de andere drie spotten op. Speel de vrije speler aan.', doel:'Aanvallen: dribbelen en uitspelen. Verdedigen: helpen en herstellen.', letop:'Spot op in de richting waar je verdediger níét staat. Zo maak je een vrije passlijn.', variatie:'Makkelijker: verdedigers blijven passief. Moeilijker: na de eerste pass naar buiten moet de bal nog één keer door.'}),
        drill:'fluitje'}
    ]},
    {id:'4 buiten, 1 binnen', naam:'4 buiten, 1 binnen', stappen:[
      {id:'bk-4-b-1-binnen-waarom', titel:'Waarom kies je 4 buiten, 1 binnen?', tekst:'<p>Vier spelers staan buiten. Eén speler, vaak de langste, speelt dicht bij de basket.</p><p><strong>De gedachte:</strong> een vast aanspeelpunt bij de basket, ook voor de rebound.</p>',
        bord:{A:'4 buiten, 1 binnen', B:'Mandekking', nadruk:['A5']}},
      {id:'bk-4-b-1-binnen-sterk', titel:'Sterke kanten', tekst:L('De binnenspeler kan scoren vlak bij de basket.', 'Hij staat al klaar voor de rebound.', 'Helpt een verdediger bij de binnenspeler, dan komt er buiten iemand vrij.'),
        bord:{A:'4 buiten, 1 binnen', B:'Mandekking', zones:true}},
      {id:'bk-4-b-1-binnen-zwak', titel:'Zwakke kanten', tekst:L('Het vak onder de basket is minder leeg. Er is minder ruimte om te snijden.', 'Tegen een 2-3 zone staat de binnenspeler in het sterkste deel van de zone: 1 tegen 3.'),
        bord:{A:'4 buiten, 1 binnen', B:'2-3 zone', zones:true, nadruk:['A5']}},
      {id:'bk-4-b-1-binnen-aanvallen', titel:'Tactiek bij aanvallen', tekst:'<p>Speel de binnenspeler aan als hij zijn verdediger op zijn rug heeft. Hij kan dan draaien en scoren.</p><p>Komt er hulp? Dan speelt hij de bal terug naar buiten, naar de speler wiens verdediger kwam helpen.</p>',
        bord:{A:'4 buiten, 1 binnen', B:'Mandekking', pijlen:[{van:'A2',naar:'A5',soort:'pass'},{van:'A5',naar:'A4',soort:'pass',label:'terug naar buiten'}]}},
      {id:'bk-4-b-1-binnen-verdedigen', titel:'Tactiek bij verdedigen', tekst:'<p>Na een schot gaat de binnenspeler altijd voor de rebound. Eén guard loopt terug als safety.</p>',
        bord:{A:'4 buiten, 1 binnen', B:'Mandekking', pijlen:[{van:'A1',naar:[.53,.4],soort:'schuif',label:'safety'}]}},
      {id:'bk-4-b-1-binnen-omschakelen', titel:'Omschakelen', tekst:'<p><strong>Na balwinst:</strong> de guards dribbelen of passen snel naar voren. De binnenspeler loopt mee naar het vak.</p><p><strong>Na balverlies:</strong> de binnenspeler is het langzaamst terug. De safety houdt de bal op tot hij er is.</p>',
        bord:{A:'4 buiten, 1 binnen', B:'Mandekking'}},
      {id:'bk-4-b-1-binnen-train-screen', titel:'Train het: screen', tekst:oefen({opzet:'Halfveld, 2 tegen 2.', regels:'De binnenspeler zet een screen: hij gaat stilstaan naast de verdediger van de balbezitter. De balbezitter dribbelt langs het screen. De screener draait naar de basket.', doel:'Aanvallen: een medespeler vrijmaken.', letop:'Een screen is stilstaan, niet duwen.', variatie:'Makkelijker: verdedigers wisselen niet. Moeilijker: verdedigers mogen wisselen.'}),
        drill:'screen'}
    ]},
    {id:'Mandekking', naam:'Mandekking', stappen:[
      {id:'bk-mandekking-waarom', titel:'Waarom kies je mandekking?', tekst:'<p>Iedere verdediger heeft één eigen aanvaller. Hij staat tussen die aanvaller en de basket.</p><p><strong>De gedachte:</strong> iedereen weet wie hij moet tegenhouden. En samen helpen ze elkaar. Voor jonge spelers is dit de basis van verdedigen.</p>',
        bord:{A:'5 buiten', B:'Mandekking'}},
      {id:'bk-mandekking-sterk', titel:'Sterke kanten', tekst:L('Overal 1 tegen 1: iedereen heeft een duidelijke taak.', 'Je kunt druk zetten op de bal.', 'Je leert helpen en herstellen. Dat heb je bij elke verdediging nodig.'),
        bord:{A:'4 buiten, 1 binnen', B:'Mandekking', zones:true}},
      {id:'bk-mandekking-zwak', titel:'Zwakke kanten', tekst:L('Een screen of een snelle snijbeweging kan een aanvaller vrijmaken.', 'Is één verdediger te traag, dan moet het hele team helpen.', 'Het kost veel energie.'),
        bord:{A:'5 buiten', B:'Mandekking', zet:{B3:[.78,.2]}, pijlen:[{van:'A3',naar:[.92,.4],soort:'loop',label:'backdoor'}]}},
      {id:'bk-mandekking-verdedigen-afstand-en-houding', titel:'Tactiek bij verdedigen: afstand en houding', tekst:'<p>Bij de bal sta je zo dicht dat je de bal kunt aanraken.</p>' + L('<strong>Eén pass van de bal:</strong> je ontzegt de pass. Je arm staat in de passlijn.', '<strong>Verder van de bal:</strong> je staat open, met je rug naar de achterlijn. Je ziet de bal én je man.', 'Denk aan een driehoek: bal, jij en je man. Je moet beide kunnen zien.'),
        bord:{A:'5 buiten', B:'Mandekking', zet:hulpStand}},
      {id:'bk-mandekking-verdedigen-bewegen-bij-de', titel:'Tactiek bij verdedigen: bewegen bij de pass', tekst:'<p>Elke keer dat de bal beweegt, beweeg jij ook. Doe dat al terwijl de bal onderweg is.</p><p>Spring een stap richting de bal. Dan kan je man niet tussen jou en de bal door snijden.</p>',
        bord:{A:'5 buiten', B:'Mandekking', zet:hulpStand, pijlen:[{van:'A2',naar:'A1',soort:'pass'},{van:'B2',naar:[.8,.7],soort:'schuif',label:'naar de bal'}]}},
      {id:'bk-mandekking-aanvallen-snel-na-balwinst', titel:'Tactiek bij aanvallen: snel na balwinst', tekst:'<p>Mandekking zet druk op de bal. Win je de bal, dan staat iedereen dicht bij een aanvaller van de ander. Sprint meteen naar voren.</p><p>Zijn er meer aanvallers dan verdedigers? Maak dan snel een makkelijke score.</p>',
        bord:{A:'5 buiten', B:'Mandekking', pijlen:[{van:'B1',naar:[.4,.5],soort:'loop',label:'snel naar voren'}]}},
      {id:'bk-mandekking-omschakelen', titel:'Omschakelen', tekst:'<p>Na een score of balverlies zoekt iedere speler eerst zijn eigen aanvaller. Roep zijn nummer.</p><p>Wie het dichtst bij de bal is, stopt eerst de dribbel. Daarna wissel je terug naar je eigen man.</p>',
        bord:{A:'5 buiten', B:'Mandekking'}},
      {id:'bk-mandekking-train-1-tegen-1', titel:'Train het: 1 tegen 1', tekst:oefen({opzet:'Vanaf de vleugel, 1 tegen 1 op één basket.', regels:'De aanvaller probeert te scoren. De verdediger blijft tussen aanvaller en basket.', doel:'Verdedigen: de 1-tegen-1.', letop:'Lage houding, kleine snelle stapjes, niet kruisen met je benen.', variatie:'Makkelijker: aanvaller mag maar twee keer dribbelen. Moeilijker: aanvaller start met de bal al in beweging.'}),
        drill:'eentegeneen'},
      {id:'bk-mandekking-train-vier-tegen-vier', titel:'Train het: vier tegen vier', tekst:oefen({opzet:'Halfveld, 4 tegen 4. De aanvallers staan op vier plekken rond de driepuntslijn.', regels:'De aanval speelt de bal rond zonder te dribbelen. Bij elke pass schuiven alle verdedigers naar hun nieuwe plek. Na vijf keer van kant wisselen mag de aanval scoren.', doel:'Verdedigen: helplijn, afstand en bewegen bij de pass.', letop:'Sta op je nieuwe plek als de bal gevangen wordt, niet pas daarna.', variatie:'Makkelijker: aanvallers staan stil. Moeilijker: aanvallers mogen snijden en dribbelen.'}),
        drill:'shell'}
    ]},
    {id:'2-3 zone', naam:'2-3 zone', stappen:[
      {id:'bk-2-3-zone-waarom', titel:'Waarom kies je de 2-3 zone?', tekst:'<p>Twee verdedigers staan voor, drie achter. Iedereen verdedigt een gebied.</p><p><strong>De gedachte:</strong> het vak onder de basket dicht. De tegenstander moet van ver schieten.</p>',
        bord:{A:'5 buiten', B:'2-3 zone'}},
      {id:'bk-2-3-zone-sterk', titel:'Sterke kanten', tekst:L('Bij de basket heb je overtal. Weinig makkelijke punten van dichtbij.', 'Goed tegen een team met een sterke binnenspeler of zwakke schutters.', 'Na een schot staan drie spelers al dicht bij de basket voor de rebound.'),
        bord:{A:'4 buiten, 1 binnen', B:'2-3 zone', zones:true}},
      {id:'bk-2-3-zone-zwak', titel:'Zwakke kanten', tekst:L('In de hoeken en op de vleugels heeft de aanval overtal. Goede schutters krijgen ruimte.', 'Een pass naar het midden van de zone, bij de vrije-worplijn, is gevaarlijk.', 'Bij jonge spelers raden bonden een zone vaak af: aanvallers en verdedigers leren dan minder.'),
        bord:{A:'5 buiten', B:'2-3 zone', zones:true}},
      {id:'bk-2-3-zone-verdedigen-schuiven', titel:'Tactiek bij verdedigen: schuiven', tekst:'<p>Schuif bij elke pass mee. De verdediger bij de bal stapt uit. De anderen schuiven naar de balkant.</p><p>Gaat de bal naar de hoek? Dan stapt de achterste speler aan die kant uit. De center schuift mee naar die kant.</p>',
        bord:{A:'5 buiten', B:'2-3 zone', pijlen:[{van:'A3',naar:'A5',soort:'pass'},{van:'B3',naar:[.9,.1],soort:'schuif',label:'uitstappen'},{van:'B5',naar:[.92,.38],soort:'schuif'}]}},
      {id:'bk-2-3-zone-aanvallen-na-de-rebound', titel:'Tactiek bij aanvallen: na de rebound', tekst:'<p>Na een gemist schot staan drie spelers dicht bij de basket. Een van hen pakt de rebound en speelt de bal snel naar een voorste speler. Die staat al verder naar voren.</p>',
        bord:{A:'5 buiten', B:'2-3 zone', pijlen:[{van:'B5',naar:'B1',soort:'pass',label:'snel naar voren'}]}},
      {id:'bk-2-3-zone-omschakelen', titel:'Omschakelen', tekst:'<p>Na balverlies sprint je terug naar je eigen gebied. Eerst het midden dicht, dan pas naar buiten.</p>',
        bord:{A:'5 buiten', B:'2-3 zone'}},
      {id:'bk-2-3-zone-train-bal-snel-rond', titel:'Train het: bal snel rond', tekst:oefen({opzet:'Halfveld, 5 tegen 5. De verdediging speelt een 2-3 zone.', regels:'De aanval moet de bal drie keer van kant laten wisselen voordat er geschoten mag worden.', doel:'Aanvallen tegen een zone: de zone laten schuiven en de vrije man vinden. Verdedigen: samen schuiven.', letop:'Snel passen is sneller dan dribbelen. Kijk naar de hoeken.', variatie:'Makkelijker: twee keer wisselen. Moeilijker: de verdediging mag op de bal verdubbelen.'}),
        drill:'zoneaanval'}
    ]},
    {id:'help', naam:'Helpverdediging', stappen:[
      {id:'bk-help-waarom-helpen', titel:'Waarom helpen?', tekst:'<p>Soms is een aanvaller sneller dan zijn verdediger. Dan moet een medespeler helpen. Daarom staan verdedigers ver van de bal niet vlak bij hun man, maar bij de helplijn.</p>',
        bord:{A:'5 buiten', B:'Mandekking', zet:hulpStand, lijnen:[{y:.5, label:'helplijn'}]}},
      {id:'bk-help-helpen-en-herstellen', titel:'Helpen en herstellen', tekst:'<p>Dribbelt een aanvaller langs zijn verdediger? Dan stap jij met <strong>beide voeten</strong> naar hem toe. Zo stop je de dribbel. Houd je eigen man wel in het oog.</p><p>Ga terug naar je eigen man als de dribbelaar stopt, terugdribbelt of als zijn eigen verdediger weer bij hem is. Dat heet <strong>herstellen</strong>.</p>',
        bord:{A:'5 buiten', B:'Mandekking', zet:{...hulpStand, A2:[.86,.66], B2:[.8,.78], bal:[.87,.64]}, pijlen:[{van:'B5',naar:[.88,.6],soort:'druk',label:'helpen'}]}},
      {id:'bk-help-help-van-onder-de', titel:'Help van onder de bal', tekst:'<p>Help werkt het best als je tussen de bal en de basket staat. Je komt dan van onder de lijn van de bal.</p><p>Een verdediger die boven de bal staat, komt van de zijkant. Hij is meestal te laat.</p>',
        bord:{A:'5 buiten', B:'Mandekking', zet:{...hulpStand, A2:[.86,.66], B2:[.8,.78], bal:[.87,.64]}, nadruk:['B5','B1']}},
      {id:'bk-help-de-helper-helpen', titel:'De helper helpen', tekst:'<p>Als speler 5 helpt, staat zijn eigen man vrij. Een andere verdediger neemt die man even over, tot de helper terug is. Dat heet <strong>de helper helpen</strong>.</p><p>Praat met elkaar: roep "help!" en "ik heb hem".</p>',
        bord:{A:'5 buiten', B:'Mandekking', zet:{...hulpStand, A2:[.86,.66], B2:[.8,.78], B5:[.88,.6], bal:[.87,.64]}, pijlen:[{van:'B3',naar:[.9,.2],soort:'schuif',label:'overnemen'}]}},
      {id:'bk-help-train-vier-tegen-vier', titel:'Train het: vier tegen vier', tekst:oefen({opzet:'Halfveld, 4 tegen 4.', regels:'Op het fluitje dribbelt de balbezitter naar de basket. De verdediging helpt en herstelt. Daarna wordt de bal naar buiten gespeeld en begint het opnieuw.', doel:'Verdedigen: helpen, herstellen en de helper helpen.', letop:'Help met beide voeten en houd balans. Grijp niet naar de bal.', variatie:'Makkelijker: de dribbelaar stopt na twee stappen. Moeilijker: de aanval mag na de pass naar buiten meteen schieten.'}),
        drill:'shell'}
    ]}
  ],
  volleybal: [
    {id:'basis', naam:'Basis: posities, rotatie en regels', stappen:[
      {id:'vl-basis-posities-1-tot-en', titel:'Posities 1 tot en met 6', tekst:'<p>Aan het net staan posities 4, 3 en 2. Achterin staan 5, 6 en 1. Je kijkt vanaf je eigen achterlijn. Positie 1 is rechtsachter: daar sla je op.</p>',
        bord:{A:'5-1', B:'5-1', rollen:true}},
      {id:'vl-basis-rotatie', titel:'Rotatie', tekst:'<p>Win je de opslag van de tegenstander terug? Dan draait je team één plek door, met de klok mee: 2 gaat naar 1, 1 naar 6, 6 naar 5, enzovoort.</p><p>De spelers houden hun rol. Alleen hun plek verandert. Druk in Vrij proberen op <strong>Roteer team A</strong>.</p>',
        bord:{A:'5-1', B:'5-1', rotA:1, rollen:true, pijlen:[{van:[.41,.81],naar:[.16,.81],soort:'loop',label:'2 → 1'}]}},
      {id:'vl-basis-wie-mag-aanvallen', titel:'Wie mag aanvallen?', tekst:'<p>Alleen de drie spelers voor aan het net mogen blokkeren. Een achterspeler mag niet vanaf vlak bij het net boven de netrand aanvallen. Hij springt dan af achter de 3-meterlijn.</p><p>Daarom tel je aan het net: hoeveel <strong>aanvallers</strong> heeft A tegen hoeveel <strong>blokkers</strong> van B? De spelverdeler (SV) legt de bal klaar en valt meestal niet aan.</p>',
        bord:{A:'5-1', B:'5-1', zones:true, rollen:true}},
      {id:'vl-basis-opstellingsfout', titel:'Opstellingsfout', tekst:'<p>Slaat de tegenstander op? Dan moet jouw team op dat moment in de goede volgorde staan:</p>' + L('Elke voorspeler staat dichter bij het net dan de achterspeler achter hem: 4 vóór 5, 3 vóór 6 en 2 vóór 1.', 'In elke rij staat links ook echt links: 4 links van 3 en 3 links van 2. Achter: 5 links van 6 en 6 links van 1.', 'Alleen spelers die naast of achter elkaar staan, tellen.', 'Het team dat zelf opslaat, mag overal in het eigen veld staan.') + '<p>Op het bord slaat team B op. Speler 3 van team A staat achter speler 6. Dat is een <strong>opstellingsfout</strong>: de tegenstander krijgt een punt. Na de opslag mag iedereen wel vrij lopen.</p>',
        bord:{A:'5-1', B:'5-1', rollen:true, fouten:true, zet:{A3:[.11,.42]}}},
      {id:'vl-basis-drie-systemen', titel:'Drie systemen', tekst:L('<strong>5-1:</strong> één spelverdeler en vijf aanvallers.', '<strong>6-2:</strong> twee spelverdelers. Wie achter staat, legt klaar. Wie voor staat, valt aan.', '<strong>4-2:</strong> twee spelverdelers. Wie voor staat, legt klaar. Je hebt dan vier aanvallers.') + '<p>Een spelverdeler en zijn diagonaal staan altijd tegenover elkaar: als de een voor staat, staat de ander achter.</p>',
        bord:{A:'6-2', B:'4-2', rollen:true}}
    ]},
    {id:'5-1', naam:'5-1', stappen:[
      {id:'vl-5-1-waarom', titel:'Waarom kies je 5-1?', tekst:'<p>Eén spelverdeler (SV) legt elke tweede bal klaar, waar hij ook staat. Tegenover hem staat de <strong>diagonaal</strong> (D): een aanvaller.</p><p><strong>De gedachte:</strong> één vaste spelverdeler geeft rust. Elke aanvaller weet hoe de bal komt.</p>',
        bord:{A:'5-1', rollen:true, nadruk:['A1']}},
      {id:'vl-5-1-sterk', titel:'Sterke kanten', tekst:L('Staat de spelverdeler achter, dan heb je drie aanvallers aan het net.', 'De diagonaal kan voor én achter aanvallen. Achter springt hij af achter de 3-meterlijn.', 'Vaste afspraken: de spelverdeler kent elke aanvaller goed.'),
        bord:{A:'5-1', B:'5-1', zones:true, rollen:true}},
      {id:'vl-5-1-zwak', titel:'Zwakke kanten', tekst:L('In drie van de zes rotaties staat de spelverdeler voor. Dan heb je maar twee aanvallers aan het net.', 'Staat hij achter, dan moet hij na de opslag naar het net lopen. Een slechte pass maakt dat lastig.', 'Slaat de tegenstander op, dan moet hij vóór de opslag goed opletten: geen opstellingsfout.'),
        bord:{A:'5-1', B:'5-1', rotA:3, zones:true, rollen:true}},
      {id:'vl-5-1-aanvallen', titel:'Tactiek bij aanvallen', tekst:'<p>Na de opslag van de tegenstander loopt de spelverdeler naar zijn plek aan het net: rechts van het midden, tussen positie 2 en 3. Dat heet <strong>penetreren</strong>.</p><p>Hij kiest: hoog naar buiten, snel en kort naar de middenaanvaller, of naar de diagonaal.</p>',
        bord:{A:'5-1', B:'5-1', rollen:true, pijlen:[{van:'A1',naar:[.45,.64],soort:'loop',label:'penetreren'},{van:[.45,.64],naar:'A4',soort:'pass'}]}},
      {id:'vl-5-1-verdedigen', titel:'Tactiek bij verdedigen', tekst:'<p>Na de opslag gaat iedereen naar zijn vaste plek. Spelverdeler en diagonaal naar rechts, de middens naar het midden, de passer-lopers naar links.</p><p>Zo blokt en verdedigt iedereen steeds op dezelfde plek. Slaat de tegenstander op, dan mag dat vóór de opslag nog niet: kijk naar de foutmelding.</p>',
        bord:{A:'5-1', B:'5-1', rollen:true, vast:true, fouten:true}},
      {id:'vl-5-1-omschakelen', titel:'Omschakelen', tekst:'<p>Na een goede verdediging wordt het een <strong>tegenaanval</strong>. Speelde de spelverdeler zelf de eerste bal? Dan legt een andere speler hoog klaar, naar buiten.</p><p>Na een aanval van jezelf ga je meteen terug naar je verdedigingsplek.</p>',
        bord:{A:'5-1', B:'5-1', rollen:true, vast:true}},
      {id:'vl-5-1-train-inlopen-vanaf-positie', titel:'Train het: inlopen vanaf positie 1', tekst:oefen({opzet:'Halve baan. Een spelverdeler op positie 1, een passer op positie 5 en een aanvaller op positie 4. De trainer gooit de bal in.', regels:'Zodra de trainer gooit, loopt de spelverdeler naar zijn plek aan het net. De passer speelt de bal naar die plek. De spelverdeler legt klaar voor positie 4. Daarna schuif je door.', doel:'Aanvallen: penetreren, pass, set-up, aanval.', letop:'Start op het moment dat de bal gegooid wordt. Sta stil voordat je de bal speelt.', variatie:'Makkelijker: de aanvaller vangt de bal. Moeilijker: de spelverdeler start op positie 5 of 6.'}),
        drill:'penetratie'},
      {id:'vl-5-1-train-tweede-bal-naar', titel:'Train het: tweede bal naar midvoor', tekst:oefen({opzet:'Smal veld, 3 tegen 3.', regels:'De tweede aanraking moet naar de speler midvoor. Die legt de bal klaar voor een aanval.', doel:'Aanvallen: pass, set-up, aanval.', letop:'Speel de eerste bal hoog en naar het midden van het net.', variatie:'Makkelijker: eerst gooien en vangen. Moeilijker: de spelverdeler moet eerst vanaf achteren naar voren lopen.'}),
        drill:'volley3'}
    ]},
    {id:'6-2', naam:'6-2', stappen:[
      {id:'vl-6-2-waarom', titel:'Waarom kies je 6-2?', tekst:'<p>Je hebt twee spelverdelers die ook aanvallen (S/D). Ze staan diagonaal tegenover elkaar. Wie achter staat, legt klaar. Wie voor staat, valt aan.</p><p><strong>De gedachte:</strong> altijd drie aanvallers aan het net.</p>',
        bord:{A:'6-2', B:'5-1', zones:true, rollen:true}},
      {id:'vl-6-2-sterk', titel:'Sterke kanten', tekst:L('In elke rotatie drie aanvallers aan het net.', 'De blokkers van de tegenstander moeten op drie aanvallers letten.', 'Elke spelverdeler legt maar de helft van de tijd klaar.'),
        bord:{A:'6-2', B:'4-2', zones:true, rollen:true}},
      {id:'vl-6-2-zwak', titel:'Zwakke kanten', tekst:L('Je hebt twee spelers nodig die goed kunnen klaarleggen én aanvallen.', 'De spelverdeler moet in elke rotatie van achteren naar het net lopen.', 'Aanvallers krijgen ballen van twee verschillende spelers.'),
        bord:{A:'6-2', B:'5-1', rotA:2, rollen:true}},
      {id:'vl-6-2-aanvallen', titel:'Tactiek bij aanvallen', tekst:'<p>Met drie aanvallers kun je kiezen:</p>' + L('<strong>Spreiding:</strong> speel naar de kant waar de minste blokkers staan. Het blok moet dan ver lopen.', '<strong>Overload:</strong> twee aanvallers komen dicht bij elkaar. De blokkers moeten kiezen wie ze nemen.') + '<p>De spelverdeler kiest ook het tempo: hoog (ongeveer 1,6 seconde), half (1,2 seconde) of een snelle eerste tempo-bal (een halve seconde).</p>',
        bord:{A:'6-2', B:'5-1', rollen:true, zones:true, pijlen:[{van:'A1',naar:[.45,.64],soort:'loop'},{van:[.45,.64],naar:'A3',soort:'pass',label:'snel'},{van:[.45,.64],naar:'A4',soort:'pass',label:'hoog'}]}},
      {id:'vl-6-2-verdedigen', titel:'Tactiek bij verdedigen', tekst:'<p>De voorste spelverdeler blokt mee als diagonaal, rechts aan het net. Achterin verdedigt de andere spelverdeler eerst zijn zone. Pas als de bal onderweg is naar jouw team, loopt hij naar het net.</p>',
        bord:{A:'6-2', B:'5-1', rollen:true, vast:true}},
      {id:'vl-6-2-omschakelen', titel:'Omschakelen', tekst:'<p>Na een verdediging loopt de achterste spelverdeler naar het net. Speelde hij zelf de eerste bal? Dan legt de voorste spelverdeler klaar.</p>',
        bord:{A:'6-2', B:'5-1', rollen:true, vast:true}},
      {id:'vl-6-2-train-rotaties-doordraaien', titel:'Train het: rotaties doordraaien', tekst:oefen({opzet:'Hele baan, 6 tegen 6, met vaste rollen.', regels:'In elke rotatie spelen de teams vier ballen: twee opslagen en twee vrije ballen. Wie de meeste wint, draait door en slaat op. Welk team is als eerste de zes rotaties rond?', doel:'Aanvallen en verdedigen in alle zes rotaties, zonder opstellingsfout.', letop:'Ontvang je? Controleer dan vóór de opslag de volgorde en ga pas na de opslag naar je vaste plek.', variatie:'Makkelijker: 5 tegen 5 zonder positie 3. Moeilijker: één bal per rotatie.'}),
        drill:'rotatiespel'}
    ]},
    {id:'4-2', naam:'4-2', stappen:[
      {id:'vl-4-2-waarom', titel:'Waarom kies je 4-2?', tekst:'<p>Twee spelverdelers staan diagonaal tegenover elkaar. De spelverdeler die voor staat, legt de bal klaar.</p><p><strong>De gedachte:</strong> eenvoudig. Er staat altijd een spelverdeler aan het net. Hij hoeft niet te lopen.</p>',
        bord:{A:'4-2', B:'5-1', zones:true, rollen:true}},
      {id:'vl-4-2-sterk', titel:'Sterke kanten', tekst:L('Eenvoudige afspraken: geschikt voor beginners.', 'De spelverdeler staat al aan het net. Een minder goede pass is minder erg.', 'De achterste spelverdeler kan passen en verdedigen.'),
        bord:{A:'4-2', rollen:true}},
      {id:'vl-4-2-zwak', titel:'Zwakke kanten', tekst:L('Je hebt altijd maar twee aanvallers aan het net.', 'De blokkers van de tegenstander hoeven maar op twee aanvallers te letten.'),
        bord:{A:'4-2', B:'5-1', zones:true, rollen:true}},
      {id:'vl-4-2-aanvallen', titel:'Tactiek bij aanvallen', tekst:'<p>De spelverdeler staat aan het net, rechts van het midden. Hij speelt hoog naar positie 4 of kort naar de middenaanvaller.</p>',
        bord:{A:'4-2', B:'5-1', rollen:true, vast:true, pijlen:[{van:'A4',naar:'A2',soort:'pass'}]}},
      {id:'vl-4-2-verdedigen', titel:'Tactiek bij verdedigen', tekst:'<p>Aan het net blokken de twee aanvallers en de spelverdeler. De achterste spelverdeler verdedigt rechtsachter.</p>',
        bord:{A:'4-2', B:'5-1', rollen:true, vast:true}},
      {id:'vl-4-2-omschakelen', titel:'Omschakelen', tekst:'<p>Na een verdediging speel je de bal hoog naar de spelverdeler aan het net. Daarna kiest hij de aanvaller.</p>',
        bord:{A:'4-2', B:'5-1', rollen:true, vast:true}},
      {id:'vl-4-2-train-in-drietallen', titel:'Train het: in drietallen', tekst:oefen({opzet:'Halve baan, drie spelers.', regels:'Speler 1 speelt de bal naar de spelverdeler. De spelverdeler speelt naar de aanvaller op positie 4. Daarna wisselen ze van plek.', doel:'Aanvallen: de vaste route pass, set-up, aanval.', letop:'De spelverdeler staat al klaar rechts van het midden, vlak bij het net.', variatie:'Makkelijker: de aanvaller vangt de bal. Moeilijker: er komt een blokker bij.'}),
        drill:'volley42'}
    ]},
    {id:'verdediging', naam:'Verdedigen: zones', stappen:[
      {id:'vl-verdediging-blok-en-verdediging', titel:'Blok en verdediging', tekst:'<p>Valt de tegenstander aan, dan blokken twee voorspelers. De anderen verdedigen het veld achter het blok. Elke verdediger heeft een eigen <strong>zone</strong>.</p><p>Op het bord valt B aan via zijn positie 4: onder in beeld, aan het net.</p>',
        bord:{A:'5-1', B:'5-1', zet:verdedigStand, pijlen:[{van:'B4',naar:[.2,.25],soort:'pass',label:'aanval'}]}},
      {id:'vl-verdediging-wie-dekt-wat', titel:'Wie dekt wat?', tekst:L('<strong>Lijnverdediger</strong> (rechtsachter): langs de zijlijn, ongeveer 6 meter van het net.', '<strong>Diagonaalverdediger</strong> (linksachter): de lange schuine bal.', '<strong>Positie 6:</strong> diep in het midden, 7 à 8 meter van het net.', '<strong>Vrije blokker:</strong> de netspeler die niet blokt. Hij zakt naar de 3-meterlijn voor de korte schuine bal.'),
        bord:{A:'5-1', B:'5-1', zet:verdedigStand, nadruk:['A1','A5','A6','A4']}},
      {id:'vl-verdediging-tipballen', titel:'Tipballen', tekst:'<p>Een <strong>tipbal</strong> is een zacht balletje net over of naast het blok. Spreek vooraf af wie hem neemt: de lijnverdediger of de vrije blokker.</p>',
        bord:{A:'5-1', B:'5-1', zet:verdedigStand, pijlen:[{van:'B4',naar:[.4,.88],soort:'pass',label:'tip'},{van:'A1',naar:[.34,.86],soort:'loop'}]}},
      {id:'vl-verdediging-blokoptie', titel:'Blokoptie', tekst:'<p>De buitenste blokker geeft vooraf een teken: blokken we de lijn of de schuine bal?</p>' + L('Sluit het blok de lijn af? Dan kan de lijnverdediger kort komen voor tipballen.', 'Sluit het blok de schuine bal af? Dan zakt de lijnverdediger terug voor een harde bal langs de lijn.') + '<p>Zo staan blok en verdediging nooit in dezelfde zone.</p>',
        bord:{A:'5-1', B:'5-1', zet:verdedigStand, nadruk:['A2','A3']}},
      {id:'vl-verdediging-train-vier-tegen-vier', titel:'Train het: vier tegen vier', tekst:oefen({opzet:'Hele baan. Aan één kant een aanvaller op een verhoging of met een gooi-aanval. Aan de andere kant één blokker en drie verdedigers.', regels:'De trainer kiest de aanval: hard, tip of plaatsbal. De verdediging speelt de bal hoog naar het midden. Lukt dat, dan scoort de verdediging een punt.', doel:'Verdedigen: zones verdelen en afspraken maken over tipballen.', letop:'Sta stil en laag als de aanvaller slaat. Kijk naar zijn arm en schouder.', variatie:'Makkelijker: alleen gooien. Moeilijker: twee blokkers en de aanvaller kiest zelf.'}),
        drill:'verdediging4'}
    ]}
  ],
  hockey: [
    {id:'basis', naam:'Basis: linies, taken en begrippen', stappen:[
      {id:'hk-basis-zo-lees-je-een', titel:'Zo lees je een hockeyopstelling', tekst:'<p>Bij hockey zet je de keeper er vaak voor: <strong>K</strong>. Daarna tel je van achter naar voren.</p><p><strong>K-1-3-3-3</strong> betekent: keeper, één vrije verdediger, drie verdedigers, drie middenvelders en drie aanvallers.</p><p>Hockey heeft geen buitenspel. Daarom kan een vrije verdediger achter óf vóór de andere verdedigers spelen.</p>',
        bord:{A:'K-1-3-3-3', linies:true, nadruk:['A2']}},
      {id:'hk-basis-linies-en-vakken', titel:'Linies en vakken', tekst:'<p>Een team heeft drie linies: de achterlijn, het middenveld en de aanvalslinie. Een opstelling verdeelt de taken over de elf spelers.</p><p>Verdeel het veld in negen vakken en tel per vak wie <strong>overtal</strong> heeft. De keepers tellen niet mee.</p>',
        bord:{A:'K-1-3-3-3', B:'K-3-4-3', zones:true}},
      {id:'hk-basis-vormen-op-het-middenveld', titel:'Vormen op het middenveld', tekst:'<p>Met drie middenvelders maak je een rechte lijn, een schuine lijn of een driehoek. Een driehoek met de punt naar voren is aanvallend. Met de punt naar achteren is hij verdedigend.</p><p>Met vier middenvelders kies je een rij, een <strong>ruit</strong> (één voor, twee opzij, één achter) of een <strong>trog</strong> (twee voor, twee achter).</p>',
        bord:{A:'K-3-4-3', driehoeken:true}},
      {id:'hk-basis-begrippen-bij-verdedigen', titel:'Begrippen bij verdedigen', tekst:L('<strong>Mandekking:</strong> je blijft dicht bij één tegenstander, waar hij ook gaat.', '<strong>Zonedekking:</strong> je verdedigt een gebied en pakt iedereen op die erin komt.', '<strong>Dekking geven:</strong> je staat schuin achter de medespeler die de bal aanvalt.', '<strong>Dubbele verdediging:</strong> de eerste verdediger stuurt de aanvaller naar de forehandkant van de tweede verdediger. Samen pakken ze de bal.'),
        bord:{A:'K-1-3-3-3', B:'K-3-4-3', pijlen:[{van:'A5',naar:[.3,.84],soort:'druk',label:'sturen'},{van:'A2',naar:[.15,.66],soort:'schuif',label:'dekking'}]}},
      {id:'hk-basis-taken-met-en-zonder', titel:'Taken met en zonder bal', tekst:L('<strong>Zonder bal:</strong> kom zo snel mogelijk achter de bal. Stuur je tegenstander naar de zijkant en maak zijn ruimte klein.', '<strong>Met bal:</strong> maak het veld breed, bied je aan in driehoeken en loop vrij op het goede moment.', 'Aanvallers zetten als eerste druk. Verdedigers zorgen voor breedte en de eerste pass naar voren.'),
        bord:{A:'K-1-3-3-3', B:'K-3-4-3', pijlen:[{van:'A5',naar:[.42,.95],soort:'loop',label:'breedte'},{van:'A10',naar:[.8,.44],soort:'druk',label:'druk'}]}}
    ]},
    {id:'K-1-3-3-3', naam:'K-1-3-3-3', stappen:[
      {id:'hk-k-1-3-3-3-waarom', titel:'Waarom kies je K-1-3-3-3?', tekst:'<p>Je kiest deze opstelling als je achterin <strong>zekerheid</strong> wilt. Achter de drie verdedigers staat een vrije verdediger: de <strong>laatste man</strong>.</p><p><strong>De gedachte:</strong> elke verdediger mag zijn tegenstander aanvallen, want er staat altijd iemand achter hem.</p>',
        bord:{A:'K-1-3-3-3', linies:true, nadruk:['A2']}},
      {id:'hk-k-1-3-3-3-sterk', titel:'Sterke kanten', tekst:L('De verdedigers hebben altijd dekking. Breekt een aanvaller door, dan pakt de laatste man hem op.', 'De tegenstander heeft weinig ruimte om achter je verdediging te lopen.', 'In het centrum van je eigen derde heb je een extra man.'),
        bord:{A:'K-1-3-3-3', B:'K-3-4-3', zones:true}},
      {id:'hk-k-1-3-3-3-zwak', titel:'Zwakke kanten', tekst:L('Je hebt geen extra middenvelder. Tegen een ruit kom je centraal op het middenveld een speler tekort.', 'De laatste man staat ver van de bal. Blijft hij achter, dan doet hij weinig mee in de opbouw.'),
        bord:{A:'K-1-3-3-3', B:'K-3-4-3', zones:true}},
      {id:'hk-k-1-3-3-3-aanvallen', titel:'Tactiek bij aanvallen', tekst:'<p>De buitenste verdedigers geven breedte langs de zijlijn. De laatste man schuift door naar het middenveld en maakt daar een extra man.</p><p>De middenvelders blijven binnen de buitenspelers. Zo houd je driehoeken.</p>',
        bord:{A:'K-1-3-3-3', B:'K-3-4-3', driehoeken:true, pijlen:[{van:'A2',naar:[.32,.5],soort:'loop',label:'doorschuiven'},{van:'A3',naar:[.4,.06],soort:'loop',label:'breedte'},{van:'A6',naar:'A9',soort:'pass'}]}},
      {id:'hk-k-1-3-3-3-verdedigen', titel:'Tactiek bij verdedigen', tekst:'<p>Dicht bij de bal dek je kort: je staat vlak bij je tegenstander en kunt onderscheppen. Aan de andere kant zak je in, aan de doelkant van je man.</p><p>De laatste man geeft dekking. Samen met een verdediger maakt hij een dubbele verdediging.</p>',
        bord:{A:'K-1-3-3-3', B:'K-3-4-3', pijlen:[{van:'A5',naar:[.27,.86],soort:'druk',label:'kort dekken'},{van:'A3',naar:[.18,.32],soort:'schuif',label:'inzakken'},{van:'A2',naar:[.16,.64],soort:'schuif',label:'dekking'}]}},
      {id:'hk-k-1-3-3-3-omschakelen', titel:'Omschakelen', tekst:'<p><strong>Na balverlies:</strong> de middenvelders komen meteen achter de bal. De aanvallers sturen de tegenstander naar de zijkant.</p><p><strong>Na balwinst:</strong> speel snel breed naar een buitenspeler, voordat de tegenstander terug is.</p>',
        bord:{A:'K-1-3-3-3', B:'K-3-4-3', pijlen:[{van:'A6',naar:[.3,.24],soort:'schuif',label:'achter de bal'},{van:'A5',naar:'A11',soort:'pass',label:'snel breed'}]}},
      {id:'hk-k-1-3-3-3-train-dubbele-verdediging', titel:'Train het: dubbele verdediging', tekst:oefen({opzet:'Vak van 30 bij 25 meter met een doel en een keeper. Eén aanvaller met bal tegen twee verdedigers.', regels:'De eerste verdediger valt aan en stuurt de aanvaller naar de forehandkant van de tweede verdediger. De tweede verdediger geeft dekking en pakt de bal af. Na balwinst spelen de verdedigers de bal over de achterlijn van het vak.', doel:'Verdedigen: sturen, dekking geven en samen de bal veroveren.', letop:'De eerste verdediger duikt niet in. Hij stuurt, de tweede pakt.', variatie:'Makkelijker: de aanvaller mag alleen dribbelen. Moeilijker: 2 tegen 2, zodat de tweede verdediger ook een eigen man heeft.'}),
        drill:'dubbel'}
    ]},
    {id:'K-3-1-3-3', naam:'K-3-1-3-3', stappen:[
      {id:'hk-k-3-1-3-3-waarom', titel:'Waarom kies je K-3-1-3-3?', tekst:'<p>De vrije verdediger speelt hier <strong>vóór</strong> de drie verdedigers. Hij is een extra man achter het middenveld.</p><p><strong>De gedachte:</strong> meer spelers rond de bal bij opbouwen, en hoger op het veld verdedigen.</p>',
        bord:{A:'K-3-1-3-3', linies:true, nadruk:['A5']}},
      {id:'hk-k-3-1-3-3-sterk', titel:'Sterke kanten', tekst:L('Achter het middenveld staat een vrije man. Hij helpt bij balbezit en opbouwen.', 'Zonder bal staat er een extra verdediger vóór de achterlijn. Je kunt verder naar voren verdedigen.', 'In het centrum van je eigen derde heb je overtal.'),
        bord:{A:'K-3-1-3-3', B:'K-1-3-3-3', zones:true}},
      {id:'hk-k-3-1-3-3-zwak', titel:'Zwakke kanten', tekst:L('Achterin speel je 1 tegen 1. Er staat niemand achter de verdedigers.', 'Wordt één verdediger gepasseerd, dan ligt de weg naar de cirkel open.'),
        bord:{A:'K-3-1-3-3', B:'K-1-3-3-3', pijlen:[{van:'B9',naar:[.08,.72],soort:'loop',label:'doorbraak'}]}},
      {id:'hk-k-3-1-3-3-aanvallen', titel:'Tactiek bij aanvallen', tekst:'<p>De verdedigers spelen de vrije man (5) aan. Hij draait open en speelt door naar voren, of hij verlegt naar de andere kant.</p>',
        bord:{A:'K-3-1-3-3', B:'K-1-3-3-3', pijlen:[{van:'A3',naar:'A5',soort:'pass'},{van:'A5',naar:'A8',soort:'pass'},{van:'A4',naar:[.34,.94],soort:'loop',label:'breedte'}]}},
      {id:'hk-k-3-1-3-3-verdedigen', titel:'Tactiek bij verdedigen', tekst:'<p>De vrije man stoort de middenvelder van de tegenstander. Achterin heeft elke verdediger een eigen aanvaller. Stuur je man naar de zijlijn en houd hem aan je forehandkant.</p>',
        bord:{A:'K-3-1-3-3', B:'K-1-3-3-3', pijlen:[{van:'A5',naar:[.38,.5],soort:'druk',label:'storen'},{van:'A4',naar:[.26,.86],soort:'druk'}]}},
      {id:'hk-k-3-1-3-3-omschakelen', titel:'Omschakelen', tekst:'<p><strong>Na balverlies:</strong> de vrije man zakt meteen terug tussen de verdedigers. Zo heb je toch dekking.</p><p><strong>Na balwinst:</strong> hij is het eerste aanspeelpunt.</p>',
        bord:{A:'K-3-1-3-3', B:'K-1-3-3-3', pijlen:[{van:'A5',naar:[.22,.5],soort:'schuif',label:'terugzakken'}]}},
      {id:'hk-k-3-1-3-3-train-rondo-met-verleggen', titel:'Train het: rondo met verleggen', tekst:oefen({opzet:'Vak van 20 bij 20 meter. Vier spelers aan de rand, twee in het midden.', regels:'Een punt telt pas als de bal via een tussenpass naar de overkant gaat.', doel:'Aanvallen: positiespel en verleggen, zoals de vrije man doet.', letop:'Bied je schuin aan, niet op één lijn met een verdediger.', variatie:'Makkelijker: 4 tegen 1. Moeilijker: kleiner vak.'}),
        drill:'verleggen'}
    ]},
    {id:'K-3-4-3', naam:'K-3-4-3', stappen:[
      {id:'hk-k-3-4-3-waarom', titel:'Waarom kies je K-3-4-3?', tekst:'<p>Drie verdedigers, vier middenvelders en drie aanvallers. Het middenveld staat vaak in een <strong>ruit</strong>: één verdedigende, twee buiten en één aanvallende middenvelder.</p><p><strong>De gedachte:</strong> veel spelers rond de bal en baas zijn op het middenveld.</p>',
        bord:{A:'K-3-4-3', driehoeken:true, nadruk:['A5','A7']}},
      {id:'hk-k-3-4-3-sterk', titel:'Sterke kanten', tekst:L('Centraal op het middenveld heb je overtal.', 'Drie aanvallers kunnen hoog druk zetten.', 'Veel driehoeken: de speler met de bal kan vaak twee kanten op passen.'),
        bord:{A:'K-3-4-3', B:'K-1-3-3-3', zones:true}},
      {id:'hk-k-3-4-3-zwak', titel:'Zwakke kanten', tekst:L('Achterin speel je 1 tegen 1 zonder dekking.', 'Een lange bal over het middenveld heen brengt je verdedigers meteen in de problemen.'),
        bord:{A:'K-3-4-3', B:'K-1-3-3-3', pijlen:[{van:'B4',naar:'B10',soort:'pass',label:'lange bal'}]}},
      {id:'hk-k-3-4-3-aanvallen', titel:'Tactiek bij aanvallen', tekst:'<p>De verdedigende middenvelder (5) is het aanspeelpunt voor de verdedigers. De aanvallende middenvelder (7) zoekt de ruimte tussen de linies van de tegenstander.</p>',
        bord:{A:'K-3-4-3', B:'K-1-3-3-3', pijlen:[{van:'A3',naar:'A5',soort:'pass'},{van:'A5',naar:'A7',soort:'pass'},{van:'A7',naar:[.66,.44],soort:'loop',label:'tussen de linies'}]}},
      {id:'hk-k-3-4-3-verdedigen', titel:'Tactiek bij verdedigen', tekst:'<p>De drie aanvallers zetten vroeg druk. De vier middenvelders schuiven mee naar de bal. Zo win je de bal hoog op het veld.</p>',
        bord:{A:'K-3-4-3', B:'K-1-3-3-3', druk:'driekwart'}},
      {id:'hk-k-3-4-3-omschakelen', titel:'Omschakelen', tekst:'<p><strong>Na balwinst:</strong> je hebt veel spelers dicht bij de bal. Speel snel vooruit.</p><p><strong>Na balverlies:</strong> de verdedigende middenvelder zakt tussen de verdedigers. Dan sta je achterin met vier.</p>',
        bord:{A:'K-3-4-3', B:'K-1-3-3-3', pijlen:[{van:'A5',naar:[.2,.62],soort:'schuif',label:'terugzakken'}]}},
      {id:'hk-k-3-4-3-train-positiespel', titel:'Train het: positiespel', tekst:oefen({opzet:'Veld van 40 bij 30 meter, 4 tegen 4 met twee kaatsers aan de korte kanten.', regels:'Van kaatser naar kaatser spelen is een punt.', doel:'Aanvallen: positiespel in driehoeken. Verdedigen: compact storen.', letop:'Na balverlies meteen samen terugschuiven.', variatie:'Makkelijker: groter veld. Moeilijker: kaatsers mogen alleen in één keer terugspelen.'}),
        drill:'hockey44'}
    ]},
    {id:'K-1-3-4-2', naam:'K-1-3-4-2', stappen:[
      {id:'hk-k-1-3-4-2-waarom', titel:'Waarom kies je K-1-3-4-2?', tekst:'<p>Een laatste man achter drie verdedigers, vier middenvelders en twee spitsen.</p><p><strong>De gedachte:</strong> dekking achterin én een extra man op het middenveld.</p>',
        bord:{A:'K-1-3-4-2', linies:true, nadruk:['A2','A6']}},
      {id:'hk-k-1-3-4-2-sterk', titel:'Sterke kanten', tekst:L('De verdedigers hebben dekking van de laatste man.', 'Op het middenveld heb je centraal een extra speler.', 'Je staat compact. De tegenstander vindt weinig ruimte.'),
        bord:{A:'K-1-3-4-2', B:'K-1-3-3-3', zones:true}},
      {id:'hk-k-1-3-4-2-zwak', titel:'Zwakke kanten', tekst:L('Voorin heb je maar twee spitsen. Aanvallen is lastiger.', 'Op de vleugels in het laatste derde staat niemand van jou.'),
        bord:{A:'K-1-3-4-2', B:'K-1-3-3-3', zones:true}},
      {id:'hk-k-1-3-4-2-aanvallen', titel:'Tactiek bij aanvallen', tekst:'<p>De middenvelders sluiten aan bij de twee spitsen. De buitenste middenvelders lopen door naar de vleugel. Zo maak je toch breedte voorin.</p>',
        bord:{A:'K-1-3-4-2', B:'K-1-3-3-3', pijlen:[{van:'A7',naar:[.72,.08],soort:'loop'},{van:'A9',naar:'A7',soort:'pass'},{van:'A10',naar:[.84,.42],soort:'loop'}]}},
      {id:'hk-k-1-3-4-2-verdedigen', titel:'Tactiek bij verdedigen', tekst:'<p>De twee spitsen sturen de opbouw naar de forehandkant. Het middenveld schuift mee. Achterin dekt de laatste man.</p>',
        bord:{A:'K-1-3-4-2', B:'K-1-3-3-3', druk:'half'}},
      {id:'hk-k-1-3-4-2-omschakelen', titel:'Omschakelen', tekst:'<p><strong>Na balwinst:</strong> zoek snel een spits. Een middenvelder sluit meteen aan.</p><p><strong>Na balverlies:</strong> de spitsen zetten direct druk, de rest staat al compact.</p>',
        bord:{A:'K-1-3-4-2', B:'K-1-3-3-3', pijlen:[{van:'A6',naar:'A10',soort:'pass'},{van:'A9',naar:[.66,.5],soort:'loop',label:'aansluiten'}]}},
      {id:'hk-k-1-3-4-2-train-twee-spitsen', titel:'Train het: twee spitsen', tekst:oefen({opzet:'Een derde van het veld met doel en keeper. Twee spitsen tegen twee verdedigers. Een aangever staat bij de middenlijn.', regels:'De aangever speelt een spits aan. Die kaatst of draait. De andere spits loopt diep. Na een doelpoging begint het volgende duo.', doel:'Aanvallen: samenspel van twee spitsen en scoren.', letop:'Kom niet allebei naar de bal. Spreek af wie komt en wie gaat.', variatie:'Makkelijker: één verdediger. Moeilijker: een middenvelder van de verdediging mag na drie tellen helpen.'}),
        drill:'hockeyspitsen'}
    ]},
    {id:'druk', naam:'Druk zetten naar de forehand', stappen:[
      {id:'hk-druk-waar-begint-de-druk', titel:'Waar begint de druk?', tekst:L('<strong>Volle druk:</strong> je zet al druk in het 23-metergebied van de tegenstander.', '<strong>¾-druk:</strong> je wacht halverwege de 23-meterlijn en de middenlijn.', '<strong>Halve druk:</strong> je begint bij de middenlijn.') + '<p>De stippellijn op het bord is de grens waar de druk begint. In Vrij proberen kies je zelf de druk.</p>',
        bord:{A:'K-1-3-3-3', B:'K-3-4-3', druk:'vol'}},
      {id:'hk-druk-het-point', titel:'Het point', tekst:'<p>De eerste speler die druk zet op de bal heet het <strong>point</strong>. Alle andere spelers kiezen hun plek vanuit het point.</p><p>Het point komt van de kant van het midden en loopt in een bocht. Zo kan de tegenstander niet terug of naar het midden spelen.</p>',
        bord:{A:'K-1-3-3-3', B:'K-3-4-3', druk:'vol', toonPoint:true}},
      {id:'hk-druk-passlijnen-dichtzetten', titel:'Passlijnen dichtzetten', tekst:'<p>Een <strong>passlijn</strong> is de rechte lijn tussen de bal en een medespeler. Sta jij op die lijn, dan is hij dicht.</p><p>Twee spelers zetten de lijnen naar het midden dicht. Eén lijn blijft bewust open: naar de forehandkant. Daar staat jouw team al klaar om de bal te onderscheppen.</p>',
        bord:{A:'K-1-3-3-3', B:'K-3-4-3', druk:'vol', toonPoint:true, pijlen:[{van:'B3',naar:'B2',soort:'pass',label:'bewust open'}]}},
      {id:'hk-druk-waarom-naar-de-forehand', titel:'Waarom naar de forehand?', tekst:'<p>Voor team A (blauw) ligt de forehandkant rechts: onder in beeld. Daar kunnen de verdedigers de bal met hun forehand afpakken.</p><p>De zijlijn helpt ook: de tegenstander kan daar maar één kant op. Daarom stuur je de bal daarheen en maak je daar <strong>overtal</strong>.</p>',
        bord:{A:'K-1-3-3-3', B:'K-3-4-3', druk:'vol', zones:true}},
      {id:'hk-druk-druk-en-halve-druk', titel:'¾-druk en halve druk', tekst:'<p>Bij ¾-druk en halve druk laat je de tegenstander eerst komen. De bal moet door een vol gebied. Win je hem daar, dan ligt er ruimte achter de tegenstander voor een counter.</p><p>Het risico: de tegenstander komt dichter bij jouw cirkel. En hockey heeft geen buitenspel: lopers kunnen je blok uit elkaar trekken. Kies op basis van de stand, de tijd en hoe goed de tegenstander onder druk speelt.</p>',
        bord:{A:'K-1-3-3-3', B:'K-3-4-3', druk:'half', toonPoint:true}},
      {id:'hk-druk-train-druk-naar-de', titel:'Train het: druk naar de forehand', tekst:oefen({opzet:'Half veld met een groot doel en keeper. Op de middenlijn staan twee kleine doeltjes. Twee opbouwers met de bal bij het grote doel. Drie drukzetters.', regels:'De opbouwers proberen in een klein doeltje te scoren. Winnen de drukzetters de bal, dan scoren ze meteen op het grote doel.', doel:'Verdedigen: storen en de bal veroveren. Omschakelen: na balwinst direct scoren.', letop:'Het point loopt in een bocht, zodat de pass terug dicht is. De tweede speler zet de pass naar het midden dicht, de derde die langs de zijlijn. Niemand duikt in.', variatie:'Makkelijker: de opbouwers mogen maar één keer passen. Moeilijker: een derde opbouwer erbij, zodat de drukzetters precies tegelijk moeten schuiven.'}),
        drill:'drukfh'},
      {id:'hk-druk-train-druk-in-een', titel:'Train het: druk in een partij', tekst:oefen({opzet:'Half veld, 6 tegen 5 plus keeper. Aan de kant van de middenlijn staan drie kleine doeltjes.', regels:'Het opbouwteam scoort in een doeltje; het middelste doeltje telt dubbel. Het drukteam probeert de bal naar de forehandkant te sturen en daar te winnen. Wissel na vijf minuten.', doel:'Verdedigen als team: point, passlijnen dicht en samen schuiven.', letop:'De trainer mag het spel stilzetten. Kijk dan: staat iedereen goed ten opzichte van het point?', variatie:'Makkelijker: even aantallen. Moeilijker: het opbouwteam krijgt een extra speler.'}),
        drill:'drukpartij'}
    ]},
    {id:'uitverdedigen', naam:'Uitverdedigen met drie', stappen:[
      {id:'hk-uitverdedigen-het-doel', titel:'Het doel', tekst:'<p>Uitverdedigen is de bal van achteruit naar het middenveld spelen. De tegenstander zet vaak druk met drie aanvallers.</p><p>Met drie verdedigers en de keeper kun je overtal maken. Speel de bal snel en met een goede hoek.</p>',
        bord:{A:'K-3-4-3', B:'K-1-3-3-3', pijlen:[{van:'A4',naar:'A3',soort:'pass'},{van:'A3',naar:'A2',soort:'pass'}]}},
      {id:'hk-uitverdedigen-de-game-line', titel:'De game line', tekst:'<p>De middelste verdediger kiest zijn plek ten opzichte van de spits van de tegenstander.</p>' + L('<strong>Breedte:</strong> sta net naast de spits, aan de kant waar de bal straks naartoe gaat.', '<strong>Diepte:</strong> sta zo ver achter de spits dat hij de pass niet kan onderscheppen.') + '<p>Die twee lijnen samen heten de <strong>game line</strong>. Zo kan de spits je niet naar één kant drukken.</p>',
        bord:{A:'K-3-4-3', B:'K-1-3-3-3', zet:gameLine, pijlen:[{van:'A4',naar:'A3',soort:'pass'},{van:'A3',naar:'A2',soort:'pass'}], nadruk:['A3','B10']}},
      {id:'hk-uitverdedigen-als-de-bal-van', titel:'Als de bal van kant wisselt', tekst:'<p>Gaat de bal van rechts naar links? Dan schuif je mee. Je blijft net naast de schouder van de spits, aan de kant waar de bal heen gaat.</p><p>Is de spits snel? Ga dan wat dieper staan.</p>',
        bord:{A:'K-3-4-3', B:'K-1-3-3-3', zet:gameLine, pijlen:[{van:'A3',naar:[.18,.6],soort:'schuif',label:'meeschuiven'}]}},
      {id:'hk-uitverdedigen-weinig-druk', titel:'Weinig druk', tekst:'<p>Zet de tegenstander weinig druk? Speel dan snel breed en loop zelf door naar het middenveld. Zo maak je daar een extra man.</p>',
        bord:{A:'K-3-4-3', B:'K-1-3-3-3', pijlen:[{van:'A3',naar:'A4',soort:'pass'},{van:'A3',naar:[.36,.56],soort:'loop',label:'doorlopen'}]}},
      {id:'hk-uitverdedigen-veel-druk-vier-routes', titel:'Veel druk: vier routes', tekst:L('<strong>Om de druk heen:</strong> terug naar de diepste verdediger of de laatste man. Die verlegt naar de andere kant.', '<strong>Door de druk heen:</strong> een harde, vlakke pass tussen twee tegenstanders door.', '<strong>Over de druk heen:</strong> een luchtbal, alleen als dat veilig kan.', '<strong>In de druk en eruit:</strong> speel een sterke middenvelder aan. Hij trekt tegenstanders naar zich toe en verlegt snel.') + '<p>Neem vrije slagen snel en houd risicovolle passes beperkt.</p>',
        bord:{A:'K-3-4-3', B:'K-1-3-3-3', zet:{...gameLine, A3:[.13,.5]}, pijlen:[{van:'B9',naar:[.25,.74],soort:'druk'},{van:'A4',naar:'A3',soort:'pass',label:'om de druk heen'},{van:'A3',naar:'A2',soort:'pass'}]}},
      {id:'hk-uitverdedigen-train-game-line-in', titel:'Train het: game line in viertallen', tekst:oefen({opzet:'Drie verdedigers (links, midden, rechts) en één spits van de tegenstander, op een kwart veld.', regels:'De verdedigers spelen de bal van rechts naar links en weer terug. De spits probeert te onderscheppen. De middelste verdediger zoekt steeds de game line.', doel:'Aanvallen: opbouwen en verleggen zonder balverlies.', letop:'Kijk eerst waar de spits staat. Sta naast zijn schouder aan de kant waar de bal heen gaat, en diep genoeg.', variatie:'Makkelijker: rollen of gooien in plaats van slaan. Moeilijker: een tweede spits erbij.'}),
        drill:'gameline'},
      {id:'hk-uitverdedigen-train-opbouwen-tegen-druk', titel:'Train het: opbouwen tegen druk', tekst:oefen({opzet:'Half veld met keeper en groot doel. Aan de kant van de middenlijn drie kleine doeltjes. Zeven opbouwers tegen zes drukzetters.', regels:'Het opbouwteam scoort in een klein doeltje. Het drukteam kiest per ronde een vorm: druk op de vleugel, mandekking, zonedekking of een mengvorm. Het opbouwteam mag een paar keer "stop" roepen om de plekken te bespreken.', doel:'Aanvallen: uitverdedigen tegen verschillende vormen van druk.', letop:'Zoek de vrije speler. Gebruik de game line en verleg als één kant dicht zit.', variatie:'Makkelijker: langer veld. Moeilijker: 7 tegen 7 of een smaller veld.'}),
        drill:'opbouwpartij'}
    ]}
  ],
  handbal: [
    {id:'basis', naam:'Basis: verdediging en aanval', stappen:[
      {id:'hb-basis-zo-lees-je-een', titel:'Zo lees je een verdediging', tekst:'<p>Bij handbal tel je de verdedigers vanaf het eigen doel. <strong>6-0</strong>: zes verdedigers op een rij vlak voor het doelgebied, nul ervoor. <strong>5-1</strong>: vijf achter en één ervoor.</p>',
        bord:{A:'3-3 aanval', B:'6-0 verdediging'}},
      {id:'hb-basis-opbouw-hoeken-en-cirkel', titel:'Opbouw, hoeken en cirkel', tekst:'<p>In een 3-3 aanval staan drie <strong>opbouwers</strong> op afstand, twee <strong>hoekspelers</strong> langs de zijlijn en één <strong>cirkelspeler</strong> tussen de verdedigers.</p><p>Het bord telt zes gebieden: op afstand (verder dan 9 meter) en bij de cirkel (binnen 9 meter), links, midden en rechts.</p>',
        bord:{A:'3-3 aanval', B:'6-0 verdediging', zones:true}}
    ]},
    {id:'6-0 verdediging', naam:'6-0 verdediging', stappen:[
      {id:'hb-6-0-gedachte-en-kern', titel:'Gedachte en kern', tekst:L('<strong>Kernidee:</strong> zes verdedigers dicht bij het doel. Ze blokkeren samen en de cirkelspeler krijgt weinig ruimte.', 'Zwak: op afstand heeft de aanval overtal. Afstandsschutters krijgen ruimte.'),
        bord:{A:'3-3 aanval', B:'6-0 verdediging', zones:true}},
      {id:'hb-6-0-train-overgeven-en-overnemen', titel:'Train het: overgeven en overnemen', tekst:oefen({opzet:'Twee opbouwers tegen twee verdedigers voor het doel.', regels:'De opbouwers kruisen langs elkaar. De verdedigers geven elkaar een aanvaller door en nemen de ander over.', doel:'Verdedigen: samenwerken bij kruisen.', letop:'Praat met elkaar: roep wie je overneemt.', variatie:'Makkelijker: aanvallers lopen langzaam. Moeilijker: er komt een cirkelspeler bij.'}),
        drill:'overnemen'}
    ]},
    {id:'5-1 verdediging', naam:'5-1 verdediging', stappen:[
      {id:'hb-5-1-gedachte-en-kern', titel:'Gedachte en kern', tekst:L('<strong>Kernidee:</strong> één voorste verdediger stoort de middenopbouwer.', 'Zwak: achter die voorste speler is meer ruimte voor de cirkelspeler.'),
        bord:{A:'3-3 aanval', B:'5-1 verdediging', zones:true, nadruk:['B7']}},
      {id:'hb-5-1-train-3-tegen-2', titel:'Train het: 3 tegen 2', tekst:oefen({opzet:'Drie aanvallers tegen twee verdedigers, voor de 9 meter.', regels:'De aanval probeert met overtal een vrije schutter te vinden.', doel:'Aanvallen: overtal uitspelen.', letop:'Speel de bal pas als een verdediger op je afstapt.', variatie:'Makkelijker: verdedigers blijven op de lijn. Moeilijker: 3 tegen 3.'}),
        drill:'handbal32'}
    ]},
    {id:'3-2-1 verdediging', naam:'3-2-1 verdediging', stappen:[
      {id:'hb-3-2-1-gedachte-en-kern', titel:'Gedachte en kern', tekst:L('<strong>Kernidee:</strong> aanvallend verdedigen: verdedigers staan verder van het doel en storen de opbouw. Dat levert onderscheppingen en snelle tegenaanvallen op.', 'Zwak: overal 1 tegen 1. Eén fout en er ligt een gat bij de cirkel.'),
        bord:{A:'3-3 aanval', B:'3-2-1 verdediging', zones:true}},
      {id:'hb-3-2-1-train-1-tegen-1', titel:'Train het: 1 tegen 1', tekst:oefen({opzet:'Eén aanvaller tegen één verdediger, voor het doel.', regels:'De aanvaller probeert langs de verdediger te komen. De verdediger stapt uit en houdt hem tegen.', doel:'Verdedigen: de 1-tegen-1.', letop:'Stap uit naar de werparm en blijf tussen aanvaller en doel.', variatie:'Makkelijker: minder ruimte. Moeilijker: de aanvaller mag passen naar een kaatser.'}),
        drill:'eentegeneen'}
    ]},
    {id:'3-3 aanval', naam:'3-3 aanval', stappen:[
      {id:'hb-3-3-gedachte-en-kern', titel:'Gedachte en kern', tekst:'<p>Drie opbouwers op afstand, twee hoekspelers en één cirkelspeler.</p>' + L('<strong>Kernidee:</strong> de aanval is breed. De opbouwers kunnen schieten op afstand of de bal doorspelen naar hoek of cirkel.', 'Kruisen: twee opbouwers lopen langs elkaar. Dan moeten de verdedigers spelers aan elkaar overgeven.'),
        bord:{A:'3-3 aanval', B:'6-0 verdediging', zones:true, pijlen:[{van:'A3',naar:[.76,.46],soort:'loop'},{van:'A4',naar:[.76,.3],soort:'loop',label:'kruisen'}]}},
      {id:'hb-3-3-train-kruisen', titel:'Train het: kruisen', tekst:oefen({opzet:'Drie opbouwers en een cirkelspeler tegen drie verdedigers, op een half veld.', regels:'Twee opbouwers kruisen. Daarna kiezen ze: zelf schieten, doorspelen naar de derde opbouwer of naar de cirkel.', doel:'Aanvallen: ruimte maken met kruisen.', letop:'Loop met snelheid in, pas op het laatste moment beslissen.', variatie:'Makkelijker: verdedigers blijven op de 6-meterlijn. Moeilijker: een vierde verdediger mag uitstappen.'}),
        drill:'handbal32'}
    ]},
    {id:'2-4 aanval', naam:'2-4 aanval', stappen:[
      {id:'hb-2-4-gedachte-en-kern', titel:'Gedachte en kern', tekst:'<p>Twee opbouwers, twee hoeken en twee cirkelspelers.</p>' + L('<strong>Kernidee:</strong> meer spelers bij de cirkel. Tegen 5-1 heb je daar overtal.', 'Zwak: minder schutters op afstand.'),
        bord:{A:'2-4 aanval', B:'5-1 verdediging', zones:true}},
      {id:'hb-2-4-train-3-tegen-2', titel:'Train het: 3 tegen 2', tekst:oefen({opzet:'Twee cirkelspelers en een opbouwer tegen twee verdedigers, vlak voor het doelgebied.', regels:'De opbouwer speelt een cirkelspeler aan zodra die vrij staat. De cirkelspelers blokkeren voor elkaar.', doel:'Aanvallen: overtal bij de cirkel benutten.', letop:'Speel de bal pas als een verdediger een keuze heeft gemaakt.', variatie:'Makkelijker: één verdediger. Moeilijker: drie verdedigers.'}),
        drill:'handbal32'}
    ]}
  ]
};

export {drills};
