// Inhoud van Volleybal: uitleg (kaarten) en oefenvragen per onderdeel.
// Borden in fracties van het veld (18 × 9 m): x = 0 is de achterlijn van blauw, x = 0,5 het net, x = 1 de achterlijn van oranje.
// Blauw (A) staat links. Speler Ai staat bij rotatie 0 op positie i.
// Eigen formulering op basis van de Nevobo-spelregels (FIVB 2025-2028) en Veranderingen spelregels 2025-2026.
import {POS, opstellingsfouten} from './regels.js';

import {rotatieVergelijking} from './rotatie-voorbeeld.js';

const A = Object.fromEntries(Object.entries(POS).map(([i, p]) => ['A' + i, p]));
const B = Object.fromEntries(Object.entries(POS).map(([i, [x, y]]) => ['B' + i, [1 - x, 1 - y]]));
const L = 18, W = 9;
const voorZone = (p, team) => team === 'B' ? p.x >= 9 && p.x <= 12 : p.x >= 6 && p.x <= 9;

export const modules = [
  {id:'spel', name:'1. Het spel', vrij:'bal'},
  {id:'opslag', name:'2. Opslag, punten en rotatie', vrij:'punten'},
  {id:'spelen', name:'3. De bal spelen', vrij:'bal'},
  {id:'net', name:'4. Aan het net', vrij:'opstelling'},
  {id:'samenspelen', name:'5. Samen spelen', vrij:'opstelling'}
];
export const rondes = ['Basis', 'Verder'];
export const TACTIEK = '../../natuurkunde/tactieklab/index.html#volleybal/uitleg';

export const kaarten = {
  spel: [
    {id:'doel-spel', titel:'Het doel van het spel', tekst:'<p>Twee teams van zes spelers staan aan weerszijden van een net. Je probeert de bal in het veld van de tegenstander op de grond te krijgen.</p><p>De tegenstander probeert dat te voorkomen en de bal terug te spelen.</p>',
      bord:{stand:{...A, ...B, bal:[.8,.4]}, pijlen:[{van:'A3', naar:[.8,.4], soort:'pass', label:'op de grond = punt'}]},
      alt:'Zes blauwe en zes oranje spelers aan weerszijden van het net. Blauw speelt de bal in het veld van oranje.'},
    {id:'veld', titel:'Het veld', tekst:'<ul><li>Het veld is <strong>18 bij 9 meter</strong>. Elk team heeft een helft van 9 bij 9.</li><li>In het midden hangt het <strong>net</strong>. Bij de heren is het 2,43 m hoog, bij de dames 2,24 m. Bij de jeugd en op school hangt het vaak lager.</li><li>Op 3 meter van het net ligt de <strong>aanvalslijn</strong>.</li></ul>',
      bord:{stand:{}, labels:[{x:.5,y:.06,t:'net'},{x:.333,y:.94,t:'aanvalslijn (3 m)'},{x:.04,y:.5,t:'achterlijn'},{x:.25,y:.03,t:'zijlijn'}]},
      alt:'Leeg volleybalveld met het net, de aanvalslijnen, de achterlijnen en de zijlijnen.'},
    {id:'zes-posities', titel:'De zes posities', tekst:'<p>Elke speler staat op een vaste <strong>positie</strong>, genummerd van 1 tot 6. Positie 1 is rechtsachter. De nummers lopen tegen de klok in.</p><ul><li>Voor bij het net: 4 (links), 3 (midden), 2 (rechts).</li><li>Achter: 5 (links), 6 (midden), 1 (rechts).</li></ul><p>Links en rechts kijk je vanaf je eigen achterlijn, met je gezicht naar het net.</p>',
      bord:{stand:{...A}, rollen:{A1:'positie 1', A2:'positie 2', A3:'positie 3', A4:'positie 4', A5:'positie 5', A6:'positie 6'}},
      alt:'Blauw op de zes posities. Positie 1 staat rechtsachter, positie 4 linksvoor.'},
    {id:'in-of-uit', titel:'In of uit?', tekst:'<p>Een bal die <strong>op de lijn</strong> valt, is in. De lijnen horen bij het veld.</p><p>Valt de bal buiten het veld, dan is hij uit. Het punt gaat naar het team dat de bal <em>niet</em> als laatste raakte.</p>',
      bord:{stand:{...B, bal:[1,.5]}, labels:[{x:.92,y:.62,t:'op de lijn = in'}]},
      alt:'De bal valt op de achterlijn van oranje.'},
    {id:'punten-tellen', titel:'Punten tellen', tekst:'<p>Elke rally levert een punt op, voor het team dat de rally wint. Dat heet <strong>rally point</strong>.</p><ul><li>Een set gaat tot <strong>25 punten</strong>, met minstens 2 punten verschil. Bij 24–24 speel je dus door tot iemand 2 punten voor staat.</li><li>Wie drie sets wint, wint de wedstrijd. Een beslissende vijfde set gaat tot 15.</li></ul><p>Op school spreek je vaak iets korters af.</p>',
      bord:{stand:{...A, ...B}},
      alt:'Twee teams staan klaar voor een rally.'}
  ],
  opslag: [
    {id:'opslag', titel:'De opslag', tekst:'<p>Elke rally begint met een <strong>opslag</strong>. De speler op positie 1 slaat op, van achter de achterlijn.</p><ul><li>Je mag de achterlijn niet raken tot je de bal hebt geslagen.</li><li>Je gooit de bal één keer op en slaat hem met één hand of arm.</li><li>Na het fluitsignaal heb je 8 seconden.</li><li>De bal mag het net raken, als hij er maar overheen gaat.</li></ul>',
      bord:{stand:{...A, A1:[-.015,.81], bal:[-.02,.78], ...B}, nadruk:['A1'], pijlen:[{van:'A1', naar:[.75,.5], soort:'pass', label:'opslag'}]},
      alt:'Blauw 1 staat achter de achterlijn en slaat op naar het veld van oranje.'},
    {id:'wie-slaat-op', titel:'Wie slaat op?', tekst:'<p>Het team dat de rally wint, krijgt het punt én de opslag.</p><ul><li>Slaat jouw team op en wint het de rally? Dan slaat <strong>dezelfde speler</strong> nog een keer op.</li><li>Wint het andere team de rally? Dan krijgt dat team de opslag. Het moet eerst <strong>doordraaien</strong>.</li></ul>' + rotatieVergelijking(),
      bord:{stand:{...A, ...B, B1:[1.015,.19], bal:[1.02,.22]}, nadruk:['B1']},
      alt:'Oranje slaat op: oranje 1 staat achter de achterlijn van oranje.'},
    {id:'doordraaien', titel:'Doordraaien', tekst:'<p>Wint je team de opslag terug? Dan schuift iedereen één positie op, <strong>met de klok mee</strong>.</p><p>De speler van positie 2 gaat naar positie 1 en slaat op. De speler van positie 1 gaat naar 6, enzovoort.</p><p>Zo komt iedereen een keer voor bij het net en een keer achter.</p>',
      bord:{stand:{...A}, pijlen:[{van:'A2', naar:[.17,.81], soort:'schuif'},{van:'A1', naar:[.14,.53], soort:'schuif'},{van:'A6', naar:[.14,.22], soort:'schuif'},{van:'A5', naar:[.38,.19], soort:'schuif'},{van:'A4', naar:[.41,.47], soort:'schuif'},{van:'A3', naar:[.41,.78], soort:'schuif'}]},
      alt:'Pijlen laten zien hoe blauw met de klok mee draait: van positie 2 naar 1, van 1 naar 6, van 6 naar 5, van 5 naar 4, van 4 naar 3 en van 3 naar 2.'},
    {id:'goed-opstellen-opslag', titel:'Goed opstellen bij de opslag', tekst:'<p>Op het moment van de opslag moet het <strong>ontvangende team</strong> in de goede volgorde staan:</p><ul><li>elke voorspeler staat dichter bij het net dan de achterspeler achter hem (4 voor 5, 3 voor 6, 2 voor 1);</li><li>in elke rij staat de linkerspeler links van de middelste, en de middelste links van de rechter.</li></ul><p>Staat het niet goed, dan is het een <strong>opstellingsfout</strong>: punt voor de tegenstander. Het serverende team mag op dat moment overal in het eigen veld staan (sinds 2025). Na de opslag mag iedereen overal staan.</p>',
      bord:{stand:{...A, ...B, B1:[1.015,.19], bal:[1.02,.22]}, fouten:true},
      alt:'Blauw ontvangt de opslag en staat goed opgesteld.'},
    {id:'opstellingsfout', titel:'Een opstellingsfout', tekst:'<p>Hier staat blauw 6 vóór blauw 3. Maar 3 is een voorspeler en 6 staat achter hem. Dat is een opstellingsfout.</p><p>De rode ringen laten zien welke spelers fout staan.</p>',
      bord:{stand:{...A, A6:[.44,.52], A3:[.3,.5], ...B, B1:[1.015,.19], bal:[1.02,.22]}, fouten:true},
      alt:'Blauw 6 staat dichter bij het net dan blauw 3. Beide hebben een rode ring.'}
  ],
  spelen: [
    {id:'drie-keer-spelen', titel:'Drie keer spelen', tekst:'<p>Je team mag de bal <strong>maximaal drie keer</strong> raken voordat hij over het net moet. Meestal is dat:</p><ol><li>de <strong>pass</strong> (onderhands);</li><li>de <strong>set-up</strong> (bovenhands);</li><li>de <strong>aanval</strong>.</li></ol><p>Een vierde keer raken is een fout.</p>',
      bord:{stand:{A6:[.14,.5], A3:[.41,.5], A4:[.41,.19], ...B, bal:[.12,.52]}, pijlen:[{van:'A6', naar:'A3', soort:'pass', label:'1'},{van:'A3', naar:'A4', soort:'pass', label:'2'},{van:'A4', naar:[.8,.3], soort:'pass', label:'3'}]},
      alt:'Blauw 6 passt naar blauw 3, blauw 3 legt klaar voor blauw 4 en die slaat de bal over het net.'},
    {id:'niet-twee-keer', titel:'Niet twee keer achter elkaar', tekst:'<p>Dezelfde speler mag de bal <strong>niet twee keer achter elkaar</strong> raken. Dat heet een dubbele aanraking.</p><p>Uitzondering: na een blok mag de blokker de bal meteen weer spelen. En bij de eerste bal van je team mag de bal in één beweging twee keer tegen je lichaam komen.</p>',
      bord:{stand:{A3:[.41,.5], bal:[.4,.45]}, nadruk:['A3'], labels:[{x:.41,y:.3,t:'twee keer = fout'}]},
      alt:'Blauw 3 raakt de bal.'},
    {id:'niet-vangen-gooien', titel:'Niet vangen of gooien', tekst:'<p>Je moet de bal <strong>slaan</strong>, niet vangen of gooien. Ligt de bal even stil in je handen, dan is het een fout.</p><p>Je mag de bal met elk deel van je lichaam raken, ook met je voet.</p>',
      bord:{stand:{A2:[.41,.81], bal:[.42,.76]}, nadruk:['A2']},
      alt:'Blauw 2 speelt de bal.'},
    {id:'wat-levert-punt', titel:'Wat levert een punt op?', tekst:'<p>De tegenstander krijgt een punt als jouw team:</p><ul><li>de bal in het eigen veld laat vallen;</li><li>de bal uit slaat;</li><li>de bal vier keer raakt;</li><li>een fout maakt: dubbel raken, vangen, het net raken of een opstellingsfout.</li></ul>',
      bord:{stand:{...A, ...B, bal:[.25,.65]}, labels:[{x:.25,y:.82,t:'bal op de grond'}]},
      alt:'De bal valt in het veld van blauw.'},
    {id:'roepen-ik', titel:'Roepen: "Ik!"', tekst:'<p>Komt de bal tussen twee spelers in? Roep dan hard <strong>"Ik!"</strong> als jij hem neemt. Zo botsen jullie niet en laat niemand de bal vallen.</p>',
      bord:{stand:{A6:[.14,.5], A1:[.14,.81], bal:[.16,.66]}, pijlen:[{van:'A6', naar:[.16,.64], soort:'loop', label:'Ik!'}]},
      alt:'De bal valt tussen blauw 6 en blauw 1. Blauw 6 loopt naar de bal.'}
  ],
  net: [
    {id:'net-raken', titel:'Het net raken', tekst:'<p>Raak je het net (tussen de antennes) terwijl je de bal speelt? Dan is dat een fout.</p><p>De <strong>antennes</strong> staan boven de zijlijnen. Een bal die over het net gaat, moet tussen de antennes door. Raakt de bal een antenne, dan is hij uit.</p>',
      bord:{stand:{A3:[.48,.5], B3:[.52,.5], bal:[.5,.45]}, labels:[{x:.5,y:.04,t:'antenne'},{x:.5,y:.96,t:'antenne'}]},
      alt:'Blauw 3 en oranje 3 staan bij het net.'},
    {id:'middenlijn', titel:'De middenlijn', tekst:'<p>Onder het net ligt de <strong>middenlijn</strong>. Met je voet mag je over die lijn komen, zolang een <strong>deel van die voet</strong> nog op of boven de lijn is.</p><p>Staat je voet helemaal in het veld van de tegenstander? Dan is het een fout.</p>',
      bord:{stand:{A3:[.49,.5], B3:[.53,.5]}, labels:[{x:.5,y:.3,t:'middenlijn'}]},
      alt:'Blauw 3 landt vlak bij de middenlijn.'},
    {id:'aanvallen-net', titel:'Aanvallen bij het net', tekst:'<p>Een <strong>aanval</strong> is elke bal die je naar de tegenstander speelt, behalve de opslag en het blok. Een harde aanval van boven heet een <strong>smash</strong>.</p><p>Je mag met je hand over het net komen nadat je de bal hebt geslagen, maar je moet de bal aan je eigen kant raken.</p>',
      bord:{stand:{A4:[.44,.19], B2:[.6,.25], bal:[.48,.2]}, pijlen:[{van:'A4', naar:[.78,.35], soort:'pass', label:'smash'}]},
      alt:'Blauw 4 slaat de bal hard over het net.'},
    {id:'blok', titel:'Het blok', tekst:'<p>Bij het <strong>blok</strong> springen spelers aan het net met hun handen omhoog om de aanval tegen te houden.</p><ul><li>Alleen <strong>voorspelers</strong> (positie 2, 3 en 4) mogen blokken.</li><li>Een blokaanraking telt <strong>niet</strong> mee voor de drie keer. Na een blok mag je team de bal dus nog drie keer spelen.</li></ul>',
      bord:{stand:{A4:[.44,.19], B2:[.53,.22], B3:[.53,.32], bal:[.49,.22]}, nadruk:['B2','B3'], labels:[{x:.6,y:.05,t:'blok'}]},
      alt:'Oranje 2 en oranje 3 blokken de aanval van blauw 4.'},
    {id:'achterspelers', titel:'Achterspelers', tekst:'<p><strong>Achterspelers</strong> (positie 1, 5 en 6) mogen niet blokken.</p><p>Ze mogen wel aanvallen, maar als de bal boven de netrand is, moeten ze <strong>achter de aanvalslijn</strong> afzetten. Daarna mogen ze over de lijn landen.</p>',
      bord:{stand:{A1:[.3,.78], bal:[.31,.74], ...B}, nadruk:['A1'], labels:[{x:.333,y:.95,t:'aanvalslijn'}], pijlen:[{van:'A1', naar:[.8,.6], soort:'pass', label:'afzet achter de lijn'}]},
      alt:'Blauw 1 is achterspeler en slaat de bal van achter de aanvalslijn.'}
  ],
  samenspelen: [
    {id:'pass-set-up', titel:'Pass, set-up, aanval', tekst:'<p>Een goede aanval begint met een goede <strong>pass</strong>. Speel de eerste bal hoog naar het midden van het net. Daar legt de <strong>spelverdeler</strong> de bal klaar voor een aanvaller.</p>',
      bord:{stand:{...A, A2:[.45,.65], ...B, bal:[.15,.5]}, pijlen:[{van:'A6', naar:'A2', soort:'pass', label:'pass'},{van:'A2', naar:'A4', soort:'pass', label:'set-up'}], rollen:{A2:'spelverdeler'}},
      alt:'Blauw 6 passt naar de spelverdeler, blauw 2. Die legt klaar voor blauw 4.'},
    {id:'ontvangen-halve-cirkel', titel:'Ontvangen in een halve cirkel', tekst:'<p>Bij de opslag van de tegenstander staan de ontvangers vaak in een <strong>halve cirkel</strong> (een W). Zo is het hele veld gedekt.</p><p>Let op: ook dan moet je opstelling kloppen met je posities.</p>',
      bord:{stand:{A1:[.15,.8], A6:[.13,.5], A5:[.15,.2], A4:[.3,.15], A3:[.38,.5], A2:[.44,.72], ...B, B1:[1.015,.19], bal:[1.02,.22]}, fouten:true},
      alt:'Blauw staat in een halve cirkel om de opslag te ontvangen. De opstelling klopt.'},
    {id:'verdedigen', titel:'Verdedigen', tekst:'<p>Verdedig je tegen een aanval? Dan blokken de voorspelers, en de achterspelers verdelen de rest van het veld. Blijf laag staan, met je gewicht op je voorvoeten.</p>',
      bord:{stand:{A3:[.47,.22], A4:[.47,.12], A2:[.38,.8], A1:[.15,.85], A6:[.08,.5], A5:[.2,.15], B2:[.6,.85], bal:[.58,.82]}, rollen:{A3:'blok', A4:'blok'}},
      alt:'Oranje valt aan. Blauw 3 en 4 blokken, de anderen verdelen het veld.'},
    {id:'verder-tactiek', titel:'Verder met tactiek', tekst:`<p>Ken je de regels en kun je samenspelen? Dan kun je verder met <strong>tactiek</strong>: spelsystemen als 5-1 en 4-2, vaste plekken na de opslag en verdedigingszones.</p><p><a class="btn sec" href="${TACTIEK}">Naar Tactiek bij teamsporten →</a></p>`,
      bord:{stand:{...A, ...B}},
      alt:'Twee teams staan opgesteld.'}
  ]
};

const servB = {B1:[1.015,.19], bal:[1.02,.22]};
const foutSpelers = actors => [...new Set(opstellingsfouten(actors, 'A', 0).flatMap(f => f.spelers))];

export const vragen = {
  spel: [
    {ronde:1, type:'kies', vraag:'Hoeveel spelers heeft een volleybalteam in het veld?', bord:{stand:{...A}}, alt:'Blauw staat opgesteld.',
      opties:[['Zes'], ['Vijf','Tel de spelers van blauw op het bord.'], ['Zeven','Dat is bij handbal.']], hint:'Tel de posities.', uitleg:'Een team heeft zes spelers in het veld.'},
    {ronde:1, type:'plek', vraag:'Klik in het veld van oranje.', bord:{stand:{}}, alt:'Leeg volleybalveld.',
      goed:p => p.x > 9, mis:() => 'Oranje staat rechts van het net.', hint:'Oranje staat rechts.', uitleg:'Het veld van oranje ligt rechts van het net.'},
    {ronde:1, type:'speler', vraag:'Klik op de speler van blauw op positie 1.', bord:{stand:{...A}}, alt:'Blauw op de zes posities.',
      goed:['A1'], hint:'Positie 1 is rechtsachter. Blauw kijkt naar rechts, naar het net.', uitleg:'Positie 1 is rechtsachter: bij blauw is dat onder in beeld, bij de achterlijn.'},
    {ronde:1, type:'kies', vraag:'De bal valt precies op de zijlijn. Is hij in of uit?', bord:{stand:{...B, bal:[.75,1]}}, alt:'De bal valt op de zijlijn in het veld van oranje.',
      opties:[['In'], ['Uit','De lijnen horen bij het veld.'], ['Overspelen','Daar is geen reden voor.']], hint:'Horen de lijnen bij het veld?', uitleg:'Een bal op de lijn is in.'},
    {ronde:1, type:'kies', vraag:'Tot hoeveel punten gaat een set?', bord:{stand:{...A, ...B}}, alt:'Twee teams staan klaar.',
      opties:[['25, met minstens 2 punten verschil'], ['21, met minstens 2 punten verschil','Dat is bij badminton.'], ['25, wie het eerst 25 heeft','Bij 24–24 moet je doorspelen.']], hint:'Je moet ook verschil maken.', uitleg:'Een set gaat tot 25, met minstens 2 punten verschil.'},
    {ronde:1, type:'kies', vraag:'Wanneer krijgt een team een punt?', bord:{stand:{...A, ...B, bal:[.25,.6]}}, alt:'De bal valt in het veld van blauw.',
      opties:[['Na elke rally die het wint'], ['Alleen als het zelf opsloeg','Dat was vroeger zo. Nu levert elke rally een punt op.'], ['Alleen na een smash','Elke gewonnen rally telt.']], hint:'Hoe heet de manier van tellen?', uitleg:'Rally point: elke rally levert een punt op.'},
    {ronde:2, type:'kies', vraag:'De stand is 24–24. Wanneer is de set voorbij?', bord:{stand:{...A, ...B}}, alt:'Twee teams staan klaar.',
      opties:[['Als een team 2 punten voor staat'], ['Bij 25 punten','Bij 25–24 is het verschil maar 1.'], ['Bij 30 punten','Er is geen grens; het gaat om het verschil.']], hint:'Hoeveel verschil heb je nodig?', uitleg:'Je speelt door tot een team 2 punten voor staat, bijvoorbeeld 26–24.'},
    {ronde:2, type:'plek', vraag:'Klik in de voorzone van blauw: tussen het net en de aanvalslijn.', bord:{stand:{}}, alt:'Leeg volleybalveld.',
      goed:p => voorZone(p, 'A'), mis:p => voorZone(p, 'B') ? 'Dat is de voorzone van oranje.' : 'De voorzone is het vak van 3 meter vlak bij het net.', hint:'De aanvalslijn ligt 3 meter van het net.', uitleg:'De voorzone ligt tussen het net en de aanvalslijn.'},
    {ronde:2, type:'speler', vraag:'Klik op de speler van blauw op positie 4.', bord:{stand:{...A}}, alt:'Blauw op de zes posities.',
      goed:['A4'], hint:'Positie 4 is linksvoor. Links voor blauw is boven in beeld.', uitleg:'Positie 4 is linksvoor, aan het net.'},
    {ronde:2, type:'kies', vraag:'Hoeveel sets moet je winnen om de wedstrijd te winnen?', bord:{stand:{...A, ...B}}, alt:'Twee teams staan klaar.',
      opties:[['Drie'], ['Twee','Dat is bij beachvolleybal.'], ['Vijf','Er worden er hooguit vijf gespeeld.']], hint:'Er worden hooguit vijf sets gespeeld.', uitleg:'Wie drie sets wint, wint de wedstrijd.'},
    {ronde:2, type:'kies', vraag:'Hoe hoog hangt het net bij de dames?', bord:{stand:{A3:[.48,.5], B3:[.52,.5]}}, alt:'Twee spelers bij het net.',
      opties:[['2,24 meter'], ['2,43 meter','Dat is bij de heren.'], ['2,00 meter','Het is hoger.']], hint:'Bij de heren is het 2,43 m.', uitleg:'Bij de dames 2,24 m, bij de heren 2,43 m.'}
  ],
  opslag: [
    {ronde:1, type:'speler', vraag:'Blauw slaat op. Klik op de speler die opslaat.', bord:{stand:{...A}}, alt:'Blauw op de zes posities.',
      goed:['A1'], hint:'De speler op positie 1 slaat op.', uitleg:'De speler op positie 1, rechtsachter, slaat op.'},
    {ronde:1, type:'kies', vraag:'Blauw slaat op en wint de rally. Wat gebeurt er?', bord:{stand:{...A, A1:[-.015,.81], bal:[-.02,.78], ...B}}, alt:'Blauw 1 slaat op.',
      opties:[['Blauw krijgt een punt en dezelfde speler slaat weer op'], ['Blauw krijgt een punt en draait door','Je draait alleen als je de opslag terugwint.'], ['Oranje mag opslaan','Blauw won de rally.']], hint:'Wie wint de rally, en had dat team al de opslag?', uitleg:'Blauw had de opslag al. Dezelfde speler slaat dus weer op.'},
    {ronde:1, type:'kies', vraag:'Oranje slaat op, maar blauw wint de rally. Wat gebeurt er?', bord:{stand:{...A, ...B, ...servB}}, alt:'Oranje 1 slaat op.',
      opties:[['Blauw krijgt een punt, draait door en slaat op'], ['Blauw krijgt een punt, oranje slaat weer op','Wie de rally wint, krijgt ook de opslag.'], ['Oranje draait door','Het team dat de opslag terugwint, draait.']], hint:'Blauw wint de opslag terug.', uitleg:'Blauw wint de opslag terug, draait door met de klok mee en slaat op.'},
    {ronde:1, type:'kies', vraag:'Welke kant draai je op bij het doordraaien?', bord:{stand:{...A}}, alt:'Blauw op de zes posities.',
      opties:[['Met de klok mee'], ['Tegen de klok in','De positienummers lopen tegen de klok in, maar je draait met de klok mee.'], ['Dat mag je zelf kiezen','De draairichting staat vast.']], hint:'Van positie 2 ga je naar positie 1.', uitleg:'Je draait met de klok mee: van 2 naar 1, van 1 naar 6, enzovoort.'},
    {ronde:1, type:'kies', vraag:'Fluit jij? Bij de opslag raakt de bal het net en valt hij in het veld van oranje.', bord:{stand:{...A, A1:[-.015,.81], ...B, bal:[.62,.5]}, pijlen:[{van:'A1', naar:[.62,.5], soort:'pass'}]}, alt:'De opslag van blauw raakt het net en valt in het veld van oranje.',
      opties:[['Punt voor blauw: de opslag mag het net raken'], ['Overspelen','Een opslag tegen het net mag gewoon.'], ['Punt voor oranje','Alleen als de bal niet over het net gaat.']], hint:'Mag de opslag het net raken?', uitleg:'De opslag mag het net raken. De bal viel in het veld van oranje, dus punt voor blauw.'},
    {ronde:1, type:'sleep', speler:'A1', vraag:'Sleep blauw 1 naar een goede plek om op te slaan.', bord:{stand:{...A, ...B}}, alt:'Blauw 1 staat nog in het veld op positie 1.',
      goed:actors => actors.A1.x < -.05, mis:actors => actors.A1.x <= 0 ? 'Je mag de achterlijn niet raken. Ga er helemaal achter staan.' : 'Je slaat op van achter de achterlijn.', hint:'Achter de achterlijn, links in beeld.', uitleg:'Je slaat op van achter de achterlijn, zonder de lijn te raken.'},
    {ronde:2, type:'kies', vraag:'Blauw wint de opslag terug. Wie slaat nu op?', bord:{stand:{...A}}, alt:'Blauw staat op de zes posities, nog niet doorgedraaid.',
      opties:[['Blauw 2'], ['Blauw 1','Blauw 1 schuift door naar positie 6.'], ['Blauw 6','Blauw 6 gaat naar positie 5.']], hint:'Wie schuift naar positie 1?', uitleg:'De speler van positie 2 schuift naar positie 1 en slaat op.'},
    {ronde:2, type:'speler', vraag:'Oranje slaat op. Blauw ontvangt. Klik op een speler van blauw die een opstellingsfout maakt.',
      bord:{stand:{...A, A6:[.44,.52], A3:[.3,.5], ...B, ...servB}, fouten:true, toonNa:true}, alt:'Blauw ontvangt de opslag. Blauw 3 en blauw 6 staan bijna op dezelfde plek in het midden.',
      goed:foutSpelers, hint:'Elke voorspeler moet dichter bij het net staan dan de speler achter hem.', uitleg:'Blauw 6 staat dichter bij het net dan blauw 3. Dat is een opstellingsfout.'},
    {ronde:2, type:'speler', vraag:'Blauw ontvangt. Klik op een speler die een opstellingsfout maakt.',
      bord:{stand:{...A, A5:[.17,.6], A6:[.15,.35], ...B, ...servB}, fouten:true, toonNa:true}, alt:'Blauw ontvangt. Achterin staan blauw 5 en blauw 6 anders dan normaal.',
      goed:foutSpelers, hint:'In de achterste rij moet 5 links (boven) van 6 staan.', uitleg:'Blauw 5 staat rechts van blauw 6. In de achterste rij moet 5 links staan.'},
    {ronde:2, type:'sleep', speler:'A2', vraag:'Blauw ontvangt. Blauw 2 staat fout. Sleep hem naar een goede plek.',
      bord:{stand:{...A, A2:[.08,.9], ...B, ...servB}, fouten:true, toonNa:true}, alt:'Blauw 2 staat achter blauw 1, helemaal achterin.',
      goed:actors => opstellingsfouten(actors, 'A', 0).length === 0, mis:actors => opstellingsfouten(actors, 'A', 0)[0]?.tekst || 'Er is nog een fout.', hint:'Blauw 2 is rechtsvoor: dichter bij het net dan blauw 1 en rechts van blauw 3.', uitleg:'Blauw 2 staat rechtsvoor, voor blauw 1 en rechts van blauw 3.'},
    {ronde:2, type:'kies', vraag:'Blauw ontvangt de opslag. Blauw 5 staat iets rechts van blauw 6. Is dat goed?', bord:{stand:{...A, A5:[.17,.6], A6:[.15,.35], ...B, ...servB}, fouten:true, toonNa:true}, alt:'Blauw 5 staat rechts van blauw 6.',
      opties:[['Nee, het ontvangende team maakt dan een opstellingsfout'], ['Ja, links en rechts maakt niet uit','Voor het ontvangende team maakt dat wel uit.'], ['Ja, zolang ze achterin staan','In elke rij telt ook links en rechts.']], hint:'Het ontvangende team moet ook links-rechts goed staan.', uitleg:'Bij het ontvangende team telt ook links-rechts. Blauw 5 moet links van blauw 6 staan.'},
    {ronde:2, type:'kies', vraag:'Wanneer mogen de spelers van hun plek af?', bord:{stand:{...A, ...B, ...servB}}, alt:'Oranje slaat op, blauw ontvangt.',
      opties:[['Zodra de opslag is geslagen'], ['Na de eerste aanraking van de ontvangers','Je mag al eerder bewegen.'], ['Pas als de bal over het net is','Het moment van de opslag telt.']], hint:'Op welk moment wordt de opstelling bekeken?', uitleg:'De opstelling telt op het moment van de opslag. Daarna mag iedereen overal staan.'}
  ],
  spelen: [
    {ronde:1, type:'kies', vraag:'Hoe vaak mag je team de bal raken voordat hij over het net moet?', bord:{stand:{A6:[.14,.5], A3:[.41,.5], A4:[.41,.19], bal:[.12,.52]}}, alt:'Drie spelers van blauw.',
      opties:[['Drie keer'], ['Twee keer','Je mag nog een keer.'], ['Zo vaak als je wilt','Er is een maximum.']], hint:'Pass, set-up, aanval.', uitleg:'Maximaal drie keer per team.'},
    {ronde:1, type:'kies', vraag:'Fluit jij? Blauw 3 speelt de bal twee keer achter elkaar.', bord:{stand:{A3:[.41,.5], bal:[.4,.45]}, nadruk:['A3']}, alt:'Blauw 3 speelt de bal.',
      opties:[['Fout: punt voor oranje'], ['Goed, het team raakte hem maar twee keer','Het gaat om dezelfde speler.'], ['Overspelen','Het is een fout.']], hint:'Mag dezelfde speler twee keer achter elkaar?', uitleg:'Dubbel raken is een fout. Oranje krijgt het punt.'},
    {ronde:1, type:'kies', vraag:'Fluit jij? Blauw 2 vangt de bal en gooit hem naar blauw 4.', bord:{stand:{A2:[.41,.81], A4:[.41,.19], bal:[.42,.76]}, pijlen:[{van:'A2', naar:'A4', soort:'pass'}]}, alt:'Blauw 2 gooit de bal naar blauw 4.',
      opties:[['Fout: de bal is gevangen'], ['Goed, het is een set-up','Een set-up moet je spelen, niet gooien.'], ['Goed, het is pas de tweede keer','Het aantal klopt, maar vangen mag nooit.']], hint:'Mag je de bal vasthouden?', uitleg:'Vangen en gooien zijn een fout.'},
    {ronde:1, type:'kies', vraag:'Blauw slaat de bal en hij valt buiten het veld van oranje. Wie krijgt het punt?', bord:{stand:{A4:[.44,.19], ...B, bal:[1.06,.3]}, pijlen:[{van:'A4', naar:[1.06,.3], soort:'pass'}]}, landing:{laatst:'A'}, alt:'De bal van blauw 4 valt achter het veld van oranje.',
      opties:[['Oranje'], ['Blauw','De bal is uit.'], ['Niemand, overspelen','Een bal die uit is, is een punt.']], hint:'Wie raakte de bal het laatst?', uitleg:'Blauw sloeg de bal uit, dus het punt gaat naar oranje.'},
    {ronde:1, type:'kies', vraag:'Met welke lichaamsdelen mag je de bal spelen?', bord:{stand:{A6:[.14,.5], bal:[.15,.5]}}, alt:'Blauw 6 speelt de bal.',
      opties:[['Met elk deel van je lichaam'], ['Alleen met je handen en armen','Je mag ook je voet gebruiken.'], ['Alleen boven je middel','Ook lager mag.']], hint:'Ook je voet telt.', uitleg:'Je mag de bal met elk deel van je lichaam spelen.'},
    {ronde:1, type:'kies', vraag:'De bal komt tussen blauw 6 en blauw 1 in. Wat doe je?', bord:{stand:{A6:[.14,.5], A1:[.14,.81], bal:[.16,.66]}}, alt:'De bal valt tussen blauw 6 en blauw 1.',
      opties:[['Hard "Ik!" roepen en de bal nemen'], ['Wachten tot de ander hem neemt','Dan valt hij vaak tussen jullie in.'], ['Allebei naar de bal springen','Dan botsen jullie.']], hint:'Hoe weet je ploeggenoot wat je doet?', uitleg:'Roep "Ik!" en neem de bal.'},
    {ronde:2, type:'kies', vraag:'Fluit jij? Oranje blokt, en daarna speelt oranje de bal nog drie keer.', bord:{stand:{A4:[.44,.19], B2:[.53,.22], B3:[.53,.32], B6:[.86,.5], bal:[.6,.3]}}, alt:'Oranje blokt de aanval van blauw.',
      opties:[['Goed: het blok telt niet mee'], ['Fout: vier keer geraakt','Het blok telt niet mee voor de drie keer.'], ['Fout: blokkers mogen daarna niet meer spelen','Na een blok mag de blokker meteen weer spelen.']], hint:'Telt het blok mee?', uitleg:'Een blokaanraking telt niet mee. Daarna mag oranje nog drie keer spelen.'},
    {ronde:2, type:'kies', vraag:'Fluit jij? Bij de eerste bal van blauw tikt de bal in één beweging tegen de arm en dan tegen de borst van blauw 6.', bord:{stand:{A6:[.14,.5], bal:[.15,.47]}}, alt:'Blauw 6 ontvangt de opslag.',
      opties:[['Doorspelen: bij de eerste bal mag dat'], ['Dubbel raken: punt voor oranje','Bij de eerste bal van je team mag dat in één beweging.'], ['Overspelen','Er is niets mis.']], hint:'Voor de eerste bal geldt een uitzondering.', uitleg:'Bij de eerste bal van je team mag de bal in één actie meer dan één keer tegen je lichaam komen.'},
    {ronde:2, type:'plek', vraag:'Oranje raakte de bal het laatst. Klik op een plek waar de bal moet vallen zodat blauw het punt krijgt.', bord:{stand:{...A, ...B}}, alt:'Twee teams op het veld.',
      goed:p => p.x > 9 && p.x <= 18, mis:() => 'Als de bal daar valt, krijgt oranje het punt.', hint:'Waar levert de bal een punt op voor blauw?', uitleg:'Valt de bal in het veld van oranje, dan krijgt blauw het punt.'},
    {ronde:2, type:'kies', vraag:'De bal raakt de antenne en valt daarna in het veld van oranje. Wat is de beslissing?', bord:{stand:{A4:[.44,.19], ...B, bal:[.6,.2]}, labels:[{x:.5,y:.04,t:'antenne'}]}, alt:'De bal van blauw 4 raakt de antenne.',
      opties:[['Uit: punt voor oranje'], ['In: punt voor blauw','Raakt de bal de antenne, dan is hij uit.'], ['Overspelen','Het is gewoon uit.']], hint:'Hoort de antenne bij het net?', uitleg:'Een bal die de antenne raakt, is uit.'},
    {ronde:2, type:'kies', vraag:'Blauw raakt de bal vier keer. Wat gebeurt er?', bord:{stand:{A6:[.14,.5], A3:[.41,.5], A4:[.41,.19], A2:[.41,.81], bal:[.4,.3]}}, alt:'Vier spelers van blauw.',
      opties:[['Punt voor oranje'], ['Overspelen','Het is een fout.'], ['Niets, als de vierde een aanval is','Ook dan is het een fout.']], hint:'Hoeveel keer mag het?', uitleg:'Vier keer raken is een fout: punt voor oranje.'}
  ],
  net: [
    {ronde:1, type:'kies', vraag:'Fluit jij? Blauw 3 raakt het net tussen de antennes terwijl hij de bal slaat.', bord:{stand:{A3:[.48,.5], B3:[.53,.5], bal:[.5,.45]}, nadruk:['A3']}, alt:'Blauw 3 bij het net.',
      opties:[['Fout: punt voor oranje'], ['Doorspelen, het net mag je raken','Tijdens het spelen van de bal mag dat niet.'], ['Overspelen','Het is een fout.']], hint:'Mag je het net raken als je de bal speelt?', uitleg:'Het net raken terwijl je de bal speelt, is een fout.'},
    {ronde:1, type:'speler', vraag:'Klik op een speler van blauw die mag blokken.', bord:{stand:{...A}}, alt:'Blauw op de zes posities.',
      goed:['A2','A3','A4'], hint:'Alleen spelers aan het net mogen blokken.', uitleg:'Alleen voorspelers (positie 2, 3 en 4) mogen blokken.'},
    {ronde:1, type:'kies', vraag:'Telt een blok mee als een van de drie keer?', bord:{stand:{B2:[.53,.22], B3:[.53,.32], A4:[.44,.19], bal:[.5,.24]}}, alt:'Oranje blokt.',
      opties:[['Nee'], ['Ja','Het blok telt niet mee.'], ['Alleen als de bal terugkomt','Het blok telt nooit mee.']], hint:'Na een blok heb je nog...', uitleg:'Het blok telt niet mee. Je team mag daarna nog drie keer spelen.'},
    {ronde:1, type:'kies', vraag:'Fluit jij? Blauw 3 landt na een smash met zijn voet half op de middenlijn.', bord:{stand:{A3:[.5,.5], B3:[.54,.45]}, labels:[{x:.5,y:.3,t:'middenlijn'}]}, alt:'Blauw 3 landt op de middenlijn.',
      opties:[['Doorspelen: een deel van de voet is op de lijn'], ['Fout: hij komt over de middenlijn','Een deel van de voet op de lijn mag.'], ['Overspelen','Er is niets mis.']], hint:'Hoeveel van je voet moet op of boven de lijn blijven?', uitleg:'Zolang een deel van de voet op of boven de middenlijn is, mag het.'},
    {ronde:1, type:'kies', vraag:'Wat is een smash?', bord:{stand:{A4:[.44,.19], bal:[.48,.2]}, pijlen:[{van:'A4', naar:[.78,.35], soort:'pass'}]}, alt:'Blauw 4 slaat de bal hard over het net.',
      opties:[['Een harde aanval van boven over het net'], ['Een onderhandse pass','Dat is de bump.'], ['Een bal klaarleggen voor een ploeggenoot','Dat is de set-up.']], hint:'Het is de derde bal.', uitleg:'Een smash is een harde aanval van boven.'},
    {ronde:1, type:'plek', vraag:'Waar moet een achterspeler afzetten als hij de bal boven de netrand aanvalt? Klik op een goede plek op de helft van blauw.', bord:{stand:{}}, alt:'Leeg volleybalveld.',
      goed:p => p.x < 6, mis:p => p.x < 9 ? 'Dat is de voorzone. Daar mag een achterspeler niet afzetten bij zo\'n aanval.' : 'Dat is de helft van oranje.', hint:'Achter de aanvalslijn.', uitleg:'Een achterspeler zet af achter de aanvalslijn.'},
    {ronde:2, type:'kies', vraag:'Fluit jij? Blauw 6 (achterspeler) springt in de voorzone en smasht een bal die boven de netrand is.', bord:{stand:{A6:[.42,.5], bal:[.47,.5], ...B}, nadruk:['A6']}, alt:'Blauw 6 springt dicht bij het net.',
      opties:[['Fout: punt voor oranje'], ['Goed, iedereen mag aanvallen','Een achterspeler moet achter de aanvalslijn afzetten.'], ['Goed, als hij achter de lijn landt','Het gaat om waar hij afzet.']], hint:'Waar moet een achterspeler afzetten?', uitleg:'Een achterspeler mag in de voorzone geen bal boven de netrand aanvallen.'},
    {ronde:2, type:'kies', vraag:'Fluit jij? Blauw 1 (achterspeler) springt aan het net mee in het blok en raakt de bal.', bord:{stand:{A1:[.47,.75], A2:[.47,.85], B4:[.56,.8], bal:[.5,.78]}, nadruk:['A1']}, alt:'Blauw 1 blokt samen met blauw 2.',
      opties:[['Fout: achterspelers mogen niet blokken'], ['Goed, als hij voor de aanvalslijn staat','Ook dan mag het niet.'], ['Goed, het blok telt toch niet mee','Een achterspeler mag niet meedoen aan een blok.']], hint:'Wie mag blokken?', uitleg:'Achterspelers mogen niet blokken.'},
    {ronde:2, type:'kies', vraag:'Fluit jij? Blauw 4 slaat de bal aan zijn eigen kant en komt daarna met zijn hand over het net.', bord:{stand:{A4:[.48,.19], B2:[.56,.25], bal:[.6,.25]}}, alt:'Blauw 4 slaat bij het net en zijn hand gaat over het net.',
      opties:[['Doorspelen: dat mag na de aanval'], ['Fout: je mag niet over het net komen','Na een aanvalsslag mag dat, als je de bal aan je eigen kant raakte.'], ['Overspelen','Er is niets mis.']], hint:'Waar raakte hij de bal?', uitleg:'Na een aanval mag je hand over het net komen, als je de bal aan je eigen kant raakte.'},
    {ronde:2, type:'kies', vraag:'Fluit jij? Blauw 3 staat met zijn hele voet in het veld van oranje.', bord:{stand:{A3:[.53,.5], B3:[.58,.45]}, nadruk:['A3']}, alt:'Blauw 3 staat over de middenlijn.',
      opties:[['Fout: punt voor oranje'], ['Doorspelen','Met je hele voet erover is een fout.'], ['Alleen fout als hij oranje raakt','De hele voet erover is al een fout.']], hint:'Hoeveel van je voet moet op of boven de lijn blijven?', uitleg:'Je voet helemaal in het veld van de tegenstander is een fout.'},
    {ronde:2, type:'kies', vraag:'Fluit jij? Blauw 2 (voorspeler) staat in de voorzone en smasht een bal boven de netrand.', bord:{stand:{A2:[.45,.8], bal:[.48,.78], ...B}}, alt:'Blauw 2 smasht bij het net.',
      opties:[['Doorspelen: een voorspeler mag dat'], ['Fout: niet aanvallen in de voorzone','Die regel geldt alleen voor achterspelers.'], ['Fout: alleen de spelverdeler mag aanvallen','Iedere voorspeler mag aanvallen.']], hint:'Is blauw 2 voor- of achterspeler?', uitleg:'Voorspelers mogen overal aanvallen.'}
  ],
  samenspelen: [
    {ronde:1, type:'kies', vraag:'Wat is de beste volgorde van een aanval?', bord:{stand:{A6:[.14,.5], A3:[.41,.5], A4:[.41,.19], bal:[.15,.5]}}, alt:'Drie spelers van blauw.',
      opties:[['Pass, set-up, aanval'], ['Aanval, pass, set-up','Je begint met de pass.'], ['Set-up, set-up, aanval','De eerste bal is meestal een pass.']], hint:'Waar begint het mee?', uitleg:'Eerst de pass, dan de set-up, dan de aanval.'},
    {ronde:1, type:'plek', vraag:'Blauw 6 passt de opslag. Klik waar de pass het best naartoe kan.', bord:{stand:{A6:[.14,.5], bal:[.15,.5]}}, alt:'Blauw 6 ontvangt de opslag.',
      goed:p => p.x >= 5.5 && p.x < 9 && p.y > 2.5 && p.y < 7.5, mis:() => 'Speel de pass naar het midden van het net, aan je eigen kant.', hint:'Hoog naar het midden van het net.', uitleg:'De pass gaat naar het midden van het net. Daar legt de spelverdeler klaar.'},
    {ronde:1, type:'kies', vraag:'Wie legt de bal meestal klaar voor de aanval?', bord:{stand:{A2:[.45,.65], A4:[.41,.19], bal:[.45,.62]}, rollen:{A2:'spelverdeler'}}, alt:'Blauw 2 legt klaar.',
      opties:[['De spelverdeler'], ['De speler op positie 1','Die slaat op.'], ['De aanvaller zelf','Dan raakt hij de bal twee keer.']], hint:'Kijk naar het bord.', uitleg:'De spelverdeler legt de bal klaar.'},
    {ronde:1, type:'kies', vraag:'Hoe sta je klaar om te verdedigen?', bord:{stand:{A6:[.08,.5]}}, alt:'Blauw 6 staat achterin.',
      opties:[['Laag, met je gewicht op je voorvoeten'], ['Rechtop, met je armen omhoog','Zo kom je te laat bij een lage bal.'], ['Op je hakken','Dan reageer je te traag.']], hint:'Hoe kom je snel in beweging?', uitleg:'Laag staan, gewicht naar voren.'},
    {ronde:1, type:'speler', vraag:'Oranje valt aan bij de bovenkant van het net. Klik op een speler van blauw die gaat blokken.', bord:{stand:{A3:[.47,.22], A4:[.47,.12], A2:[.38,.8], A1:[.15,.85], A6:[.08,.5], A5:[.2,.15], B2:[.6,.15], bal:[.56,.17]}}, alt:'Oranje 2 valt aan. Blauw 3 en blauw 4 staan aan het net.',
      goed:['A3','A4'], hint:'Wie staat aan het net, tegenover de aanval?', uitleg:'Blauw 3 en 4 staan aan het net tegenover de aanval. Zij blokken.'},
    {ronde:2, type:'kies', vraag:'Blauw ontvangt in een halve cirkel. Waarom?', bord:{stand:{A1:[.15,.8], A6:[.13,.5], A5:[.15,.2], A4:[.3,.15], A3:[.38,.5], A2:[.44,.72], ...B, ...servB}}, alt:'Blauw staat in een halve cirkel.',
      opties:[['Zo is het hele veld gedekt'], ['Dat is een spelregel','Het is geen regel, het is slim staan.'], ['Dan hoeft de spelverdeler niet te ontvangen','Dat kan ook zo, maar het gaat om het hele veld.']], hint:'Waar kan de opslag terechtkomen?', uitleg:'In een halve cirkel dek je het hele veld af.'},
    {ronde:2, type:'sleep', speler:'A3', vraag:'Blauw ontvangt in een halve cirkel. Blauw 3 staat fout. Sleep hem naar een goede plek.', bord:{stand:{A1:[.15,.8], A6:[.13,.5], A5:[.15,.2], A4:[.3,.15], A3:[.1,.6], A2:[.44,.72], ...B, ...servB}, fouten:true, toonNa:true}, alt:'Blauw 3 staat achteraan, achter blauw 6.',
      goed:actors => opstellingsfouten(actors, 'A', 0).length === 0, mis:actors => opstellingsfouten(actors, 'A', 0)[0]?.tekst || 'Er is nog een fout.', hint:'Blauw 3 is midvoor: voor blauw 6 en tussen blauw 4 en blauw 2.', uitleg:'Blauw 3 staat voor blauw 6, tussen 4 en 2.'},
    {ronde:2, type:'kies', vraag:'Na de opslag gaat de spelverdeler naar zijn vaste plek aan het net. Mag dat?', bord:{stand:{...A, A1:[.42,.65], ...B}}, alt:'De spelverdeler, blauw 1, is naar het net gelopen.',
      opties:[['Ja, na de opslag mag iedereen overal staan'], ['Nee, hij is achterspeler','Hij mag er staan. Alleen aanvallen boven de netrand en blokken mag hij niet.'], ['Alleen als hij opsloeg','Na de opslag geldt het voor iedereen.']], hint:'Wanneer telt de opstelling?', uitleg:'Na de opslag mag iedereen overal staan. Een achterspeler mag alleen niet blokken of in de voorzone boven de netrand aanvallen.'},
    {ronde:2, type:'kies', vraag:'Waarom speel je de pass hoog naar het net?', bord:{stand:{A6:[.14,.5], A2:[.45,.65], bal:[.15,.5]}, pijlen:[{van:'A6', naar:[.43,.6], soort:'pass'}]}, alt:'Blauw 6 passt hoog naar de spelverdeler.',
      opties:[['Dan heeft de spelverdeler tijd om onder de bal te komen'], ['Dan gaat de bal sneller','Een hoge bal is juist langzamer.'], ['Dan kan oranje er niet bij','De pass blijft aan je eigen kant.']], hint:'Wie moet de pass spelen?', uitleg:'Een hoge pass geeft de spelverdeler tijd.'},
    {ronde:2, type:'kies', vraag:'Blauw 4 wordt geblokt en de bal komt terug. Wat doet blauw?', bord:{stand:{A4:[.47,.19], A3:[.4,.4], A5:[.3,.25], B2:[.53,.22], bal:[.45,.25]}}, alt:'De aanval van blauw 4 wordt geblokt.',
      opties:[['Opnieuw drie keer spelen en weer aanvallen'], ['De bal meteen terugspelen','Je hebt weer drie aanrakingen.'], ['Laten vallen, het punt is voor oranje','Je mag doorspelen.']], hint:'Telt het blok van oranje mee voor blauw?', uitleg:'Na een blok heeft blauw weer drie aanrakingen. Rustig opbouwen en opnieuw aanvallen.'}
  ]
};

export const bronnen = [
  ['Nevobo · Spelregels zaalvolleybal (FIVB 2025-2028)', 'https://www.nevobo.nl/kenniscentrum/spelregels/'],
  ['Nevobo · Veranderingen spelregels 2025-2026', 'https://cdn.nevobo.nl/files/Veranderingen-Spelregels-2025-2026.pdf'],
  ['FIVB · Official Volleyball Rules 2025-2028', 'https://www.fivb.com/volleyball/the-game/official-volleyball-rules/']
];
