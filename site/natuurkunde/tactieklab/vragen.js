// Vragenbank voor Oefenen. Drie rondes per sport: 1 herkennen, 2 overtal en ruimte, 3 tactiek kiezen.
// Typen: kies (meerkeuze; de eerste optie is goed), zone (klik een vak), speler (klik een speler),
// sleep (verplaats een speler; het model controleert de nieuwe stand).
import {matchup, zoneCounts, zoneZin, zoneOf, passLane, lijnAfstand} from './opstellingen.js';
import {sports, rotate} from './model.js';

const vakNamen = ['het eigen derde', 'het middenveld', 'het laatste derde'];
// Zoekt een vak met ondertal of overtal voor A, eventueel alleen in één strook (vak) van het veld.
const zoek = (soort, vak) => Object.assign((c, i) => c.oordeel === soort && (vak == null || Math.floor(i / 3) === vak), {soort, vak});
const ondertal = vak => zoek('ondertal', vak);
const overtal = vak => zoek('overtal', vak);
const vrijeLijnen = (van, grens = 3) => actors => Object.keys(actors)
  .filter(id => id !== van && id !== 'bal' && id[0] === van[0] && id.slice(1) !== '1' && passLane(actors, van, id) >= grens);

export const rondes = ['Opstellingen herkennen', 'Overtal en ruimte', 'Tactiek kiezen'];

export const vragen = {
  voetbal: [
    {ronde:1, type:'kies', vraag:'Welke opstelling speelt team A (blauw)?', bord:{A:'4-4-2'},
      opties:[['4-4-2'], ['4-3-3','Tel de middelste rij nog eens. Daar staan vier middenvelders, niet drie.'], ['3-5-2','Tel de achterste rij. Daar staan vier verdedigers.']],
      hint:'Tel per rij, van je eigen doel naar voren. De keeper tel je niet mee.', uitleg:'Vier verdedigers, vier middenvelders en twee spitsen: 4-4-2.'},
    {ronde:1, type:'kies', vraag:'Welke opstelling speelt team A (blauw)?', bord:{A:'3-5-2'},
      opties:[['3-5-2'], ['4-4-2','Tel de verdedigers bij je eigen doel. Het zijn er drie.'], ['5-3-2','Zonder bal kan 3-5-2 er zo uitzien. Maar nu staan de spelers langs de zijlijn op het middenveld.']],
      hint:'Kijk waar de twee spelers langs de zijlijn staan: achterin of op het middenveld?', uitleg:'Drie verdedigers, vijf middenvelders (met twee wingbacks) en twee spitsen.'},
    {ronde:1, type:'speler', vraag:'Team A speelt 4-3-3. Klik op de controleur: de middenvelder die het dichtst bij het eigen doel staat.', bord:{A:'4-3-3'},
      goed:['A6'], fout:{A3:'Dat is een centrale verdediger. Zoek in de middelste rij.', A4:'Dat is een centrale verdediger. Zoek in de middelste rij.', A8:'Die middenvelder staat verder naar voren.', A10:'Die middenvelder staat het verst naar voren.'},
      hint:'De controleur staat in het midden van de middelste rij, net voor de verdedigers.', uitleg:'Speler 6 is de controleur. Hij kan inzakken tussen de verdedigers.'},
    {ronde:1, type:'speler', vraag:'Team A speelt 3-5-2. Klik op een wingback.', bord:{A:'3-5-2'},
      goed:['A5','A7'], fout:{A2:'Dat is een centrale verdediger.', A3:'Dat is een centrale verdediger.', A4:'Dat is een centrale verdediger.'},
      hint:'Een wingback staat op het middenveld, helemaal langs de zijlijn.', uitleg:'Speler 5 en 7 zijn de wingbacks. Zij maken het veld breed.'},
    {ronde:1, type:'kies', vraag:'Wat betekent de 1 in 1-4-3-3?', bord:{A:'4-3-3'},
      opties:[['De keeper'], ['Eén spits','De spits staat vooraan. Je telt van achter naar voren, dus de 1 staat bij je eigen doel.'], ['Eén controleur','De controleur hoort bij de drie middenvelders.']],
      hint:'Je telt van je eigen doel naar voren.', uitleg:'De KNVB zet de keeper voorop: 1-4-3-3.'},
    {ronde:1, type:'kies', vraag:'Wat bedoel je met omschakelen?', bord:{A:'4-4-2', B:'4-3-3'},
      opties:[['Het moment dat de bal van ploeg wisselt'], ['Van opstelling wisselen in de rust','Dat is wisselen van opstelling. Omschakelen gaat over balwinst en balverlies.'], ['Met een lange pass naar de andere vleugel spelen','Dat heet het spel verleggen.']],
      hint:'Denk aan de drie teamfuncties van de KNVB.', uitleg:'Omschakelen is het moment van balwinst of balverlies. Iedereen kiest dan snel een nieuwe taak.'},

    {ronde:2, type:'zone', vraag:'A speelt 4-4-2, B speelt 4-3-3. Klik op het vak op het middenveld waar A ondertal heeft.', bord:{A:'4-4-2', B:'4-3-3'},
      goed:ondertal(1), hint:'Tel in de middelste strook per vak de blauwe en de oranje spelers.', uitleg:'Centraal staat het 2 tegen 3. Drie middenvelders van B tegen twee van A.'},
    {ronde:2, type:'zone', vraag:'A speelt 4-3-3, B speelt 4-4-2. Klik op het vak op het middenveld waar A overtal heeft.', bord:{A:'4-3-3', B:'4-4-2'},
      goed:overtal(1), hint:'Drie centrale middenvelders tegen hoeveel van B?', uitleg:'Centraal staat het 3 tegen 2. Dat is de kracht van 4-3-3 tegen 4-4-2.'},
    {ronde:2, type:'zone', vraag:'A speelt 3-5-2, B speelt 4-4-2. Klik op het vak waar de drie verdedigers van A overtal hebben.', bord:{A:'3-5-2', B:'4-4-2'},
      goed:overtal(0), hint:'Zoek in het eigen derde van A. Hoeveel spitsen heeft B?', uitleg:'Drie verdedigers tegen twee spitsen: 3 tegen 2. Er is altijd één verdediger vrij.'},
    {ronde:2, type:'zone', vraag:'A speelt 3-5-2, B speelt 4-3-3. Klik op een vak in het eigen derde van A waar A ondertal heeft.', bord:{A:'3-5-2', B:'4-3-3'},
      goed:ondertal(0), hint:'Kijk naar de buitenspelers van B. Wie van A staat daar?', uitleg:'Op de vleugels staat het 0 tegen 1. Daarom moeten de wingbacks snel terug.'},
    {ronde:2, type:'sleep', vraag:'A speelt 4-4-2 en heeft centraal op het middenveld ondertal. Sleep spits 10 naar een plek waardoor het daar minstens gelijk staat.', bord:{A:'4-4-2', B:'4-3-3'},
      speler:'A10', vak:4, check:counts => counts[4].verschil >= 0,
      hint:'Laat de spits terugzakken naar het middenveld, in het centrum.', uitleg:'Zakt een spits terug, dan wordt 4-4-2 eigenlijk 4-4-1-1. Centraal staat het dan 3 tegen 3. Voorin heb je wel één spits minder.'},
    {ronde:2, type:'speler', vraag:'B3 heeft de bal. Spits 9 van A loopt zo dat hij passes afsluit. Klik op een speler van B die in de dekkingsschaduw van spits 9 staat: B3 kan hem niet veilig aanspelen omdat spits 9 op de lijn staat.',
      bord:{A:'4-4-2', B:'4-3-3', zet:{B3:[.80,.38], A9:[.70,.47], bal:[.79,.39]}, pijlen:[{van:'A9',naar:[.71,.47],soort:'druk'}]},
      goed:actors => Object.keys(actors).filter(id => id[0] === 'B' && id !== 'B3' && lijnAfstand(actors.A9, actors.B3, actors[id]) < 2.5), team:'B',
      foutTekst:(id, actors) => `Spits 9 staat ${fmt(lijnAfstand(actors.A9, actors.B3, actors[id]))} meter van de lijn van B3 naar ${id}. Hij sluit die pass dus niet af.`,
      hint:'Trek in gedachten lijnen van B3 naar zijn medespelers. Welke lijn loopt vlak langs spits 9?', uitleg:'Spits 9 staat op de lijn. Wie achter hem staat, gezien vanaf de bal, staat in zijn dekkingsschaduw.'},
    {ronde:3, type:'kies', vraag:'Je wilt met twee spitsen voorin spelen én met een middenveld van vier dat makkelijk meeschuift. Welke opstelling past bij dit plan?', bord:{},
      opties:[['4-4-2'], ['3-5-2','Ook twee spitsen, maar met vijf middenvelders en drie verdedigers. Een rij van vier zit er niet in.'], ['4-3-3','Daarin speel je met één spits en twee buitenspelers.']],
      hint:'Zoek een opstelling met een 4 in het midden en een 2 achteraan.', uitleg:'4-4-2: twee rijen van vier en twee spitsen.'},
    {ronde:3, type:'kies', vraag:'Je wilt het veld breed maken met twee buitenspelers voorin. De bal moet lang in de ploeg blijven met driehoeken. Welke opstelling past?', bord:{},
      opties:[['4-3-3'], ['4-4-2','Daar heb je geen buitenspelers voorin, maar twee centrale spitsen.'], ['3-5-2','De breedte komt daar van de wingbacks op het middenveld, niet van buitenspelers voorin.']],
      hint:'Welke opstelling heeft drie aanvallers?', uitleg:'4-3-3 heeft twee buitenspelers voorin en veel driehoeken.'},
    {ronde:3, type:'kies', vraag:'De tegenstander speelt met twee spitsen. Jij wilt in de opbouw altijd een vrije verdediger en veel spelers op het middenveld. Welke opstelling past?', bord:{B:'4-4-2'},
      opties:[['3-5-2'], ['4-4-2','Dan staan je twee centrale verdedigers 2 tegen 2. Er is niemand vrij.'], ['4-3-3','Met vier verdedigers kan het, maar dan moet de controleur inzakken. Je hebt dan minder spelers op het middenveld.']],
      hint:'Tegen twee spitsen heb je drie centrale verdedigers nodig.', uitleg:'3-5-2: drie verdedigers tegen twee spitsen, en vijf middenvelders.'},
    {ronde:3, type:'kies', vraag:'Je speelt 3-5-2 en verliest de bal. Wat doen je wingbacks het best?', bord:{A:'3-5-2', B:'4-3-3', zones:true},
      opties:[['Terugzakken naast de drie verdedigers'], ['Voorin blijven staan voor de counter','Dan heb je achterin maar drie spelers. Op de vleugels heb je dan ondertal.'], ['Druk zetten op de keeper van B','Dat is te ver weg. De vleugel achter je ligt dan open.']],
      hint:'Kijk op het bord: waar heeft A ondertal in het eigen derde?', uitleg:'Door terug te zakken verdedig je met vijf (5-3-2). De vleugels zijn dan gedekt.'},
    {ronde:3, type:'sleep', vraag:'B zet met twee spitsen druk op je centrale verdedigers. Sleep controleur 6 zo dat A in het centrum van het eigen derde overtal krijgt.', bord:{A:'4-3-3', B:'4-4-2'},
      speler:'A6', vak:1, check:counts => counts[1].verschil >= 1,
      hint:'Laat de controleur inzakken tussen de twee centrale verdedigers.', uitleg:'Met de controleur erbij staat het 3 tegen 2. Zo bouw je rustig op van achteruit.'},
    {ronde:3, type:'kies', vraag:'Je team moet beter leren om onder druk een driehoek aan te bieden. Welke oefenvorm past het best?', bord:{},
      opties:[['Rondo 5 tegen 2'], ['Blok schuiven','Dat traint verdedigen als blok, niet aanbieden met de bal.'], ['Op doel schieten zonder tegenstander','Daar is geen druk. Je leert er geen aanspeelplek kiezen.']],
      hint:'Zoek een vorm met de bal, met tegenstanders en met weinig ruimte.', uitleg:'In een rondo moet je steeds zo staan dat je twee passlijnen hebt.'}
  ],
  basketbal: [
    {ronde:1, type:'kies', vraag:'Welke aanvalsopstelling speelt team A?', bord:{A:'5 buiten'},
      opties:[['5 buiten'], ['4 buiten, 1 binnen','Kijk onder de basket: daar staat niemand van A.'], ['2-3 zone','Dat is een verdediging, geen aanval.']],
      hint:'Tel hoeveel spelers van A binnen de driepuntslijn staan.', uitleg:'Alle vijf staan buiten de driepuntslijn.'},
    {ronde:1, type:'kies', vraag:'Hoe verdedigt team B (oranje)?', bord:{A:'5 buiten', B:'2-3 zone'},
      opties:[['2-3 zone'], ['Mandekking','Bij mandekking staat elke verdediger bij één aanvaller. Hier staan ze in twee rijen in gebieden.'], ['5 buiten','Dat is een aanvalsopstelling.']],
      hint:'Staan de verdedigers bij een aanvaller of in een gebied?', uitleg:'Twee verdedigers voor en drie achter: een 2-3 zone.'},
    {ronde:1, type:'kies', vraag:'Wat is spacing?', bord:{A:'5 buiten', B:'Mandekking'},
      opties:[['Ruimte tussen de aanvallers'], ['Dicht bij elkaar staan om te helpen','Dat is juist het omgekeerde. Verdedigers helpen elkaar door dichtbij te staan.'], ['Een worp van achter de driepuntslijn','Dat is een driepunter.']],
      hint:'Het Engelse woord space betekent ruimte.', uitleg:'Met goede spacing moeten verdedigers ver lopen om te helpen.'},
    {ronde:1, type:'speler', vraag:'Team A speelt 4 buiten, 1 binnen. Klik op de binnenspeler.', bord:{A:'4 buiten, 1 binnen'},
      goed:['A5'], hint:'Zoek de speler die het dichtst bij de basket staat.', uitleg:'Speler 5 speelt dicht bij de basket.'},
    {ronde:2, type:'zone', vraag:'A speelt 5 buiten tegen een 2-3 zone. Klik op een gebied waar A overtal heeft.', bord:{A:'5 buiten', B:'2-3 zone'},
      goed:overtal(), hint:'De zone beschermt het midden. Kijk naar de zijkanten.', uitleg:'Links en rechts staat het 2 tegen 0: in de hoeken en op de vleugels is ruimte.'},
    {ronde:2, type:'zone', vraag:'A speelt 5 buiten tegen een 2-3 zone. Klik op het gebied waar B de meeste spelers heeft.', bord:{A:'5 buiten', B:'2-3 zone'},
      goed:(c, i, all) => c.b === Math.max(...all.map(x => x.b)), hint:'Waar staan de drie achterste verdedigers?', uitleg:'Bij de basket staat het 0 tegen 3. Daar is de zone het sterkst.'},
    {ronde:2, type:'kies', vraag:'A speelt 5 buiten, B speelt mandekking. Wat zie je als je per gebied telt?', bord:{A:'5 buiten', B:'Mandekking'},
      opties:[['Overal evenveel aanvallers als verdedigers'], ['Overtal voor A in de hoeken','Dat zou zo zijn tegen een zone. Bij mandekking loopt elke verdediger mee met zijn aanvaller.'], ['Overtal voor B bij de basket','Bij de basket staat niemand: geen aanvaller, dus ook geen verdediger.']],
      hint:'Bij mandekking hoort bij elke aanvaller één verdediger.', uitleg:'Overal 1 tegen 1. Overtal moet je dan zelf maken, bijvoorbeeld met een screen.'},
    {ronde:2, type:'sleep', vraag:'A speelt 4 buiten, 1 binnen tegen een 2-3 zone. Sleep binnenspeler 5 naar een plek waar A niet in ondertal staat.', bord:{A:'4 buiten, 1 binnen', B:'2-3 zone'},
      speler:'A5', check:(counts, actors, zone) => zone >= 0 && counts[zone].verschil >= 0,
      hint:'Bij de basket staan drie verdedigers. Zoek een gebied met minder oranje.', uitleg:'Buiten de zone staat speler 5 niet meer tegen drie verdedigers. Dan moet de zone uitstappen.'},
    {ronde:3, type:'kies', vraag:'De tegenstander verdedigt met een 2-3 zone. Jouw team heeft goede afstandsschutters. Welke aanval past?', bord:{B:'2-3 zone'},
      opties:[['5 buiten'], ['4 buiten, 1 binnen','Minder goed: de binnenspeler staat dan in het sterkste deel van de zone, 1 tegen 3.'], ['Mandekking','Dat is een verdediging.']],
      hint:'Waar is de zone zwak?', uitleg:'Met vijf spelers buiten benut je de ruimte in de hoeken en op de vleugels.'},
    {ronde:3, type:'kies', vraag:'Je verdedigt tegen een team met één heel sterke speler onder de basket. Welke verdediging past?', bord:{},
      opties:[['2-3 zone'], ['Mandekking','Dan staat er maar één verdediger bij die sterke speler.'], ['5 buiten','Dat is een aanval.']],
      hint:'Welke verdediging heeft drie spelers dicht bij de basket?', uitleg:'De 2-3 zone heeft bij de basket overtal.'},
    {ronde:3, type:'kies', vraag:'Bij mandekking zet een aanvaller een screen. Wat is het doel?', bord:{A:'4 buiten, 1 binnen', B:'Mandekking'},
      opties:[['Een medespeler vrijmaken van zijn verdediger'], ['De verdediger wegduwen','Duwen is een fout. Een screen is stilstaan.'], ['Zelf een rebound pakken','Dat kan daarna, maar het doel van het screen is iemand vrijmaken.']],
      hint:'De verdediger moet om de screener heen lopen.', uitleg:'Door het screen raakt de verdediger zijn aanvaller even kwijt. Zo ontstaat overtal.'},
    {ronde:3, type:'kies', vraag:'Welke oefenvorm traint aanvallen tegen een zone?', bord:{},
      opties:[['5 tegen 5: de bal moet drie keer van kant wisselen'], ['1 tegen 1 vanaf de vleugel','Dat traint de 1-tegen-1, niet het laten schuiven van een zone.'], ['Vrije worpen','Daar speelt geen verdediging mee.']],
      hint:'Een zone moet je laten schuiven.', uitleg:'Door de bal snel van kant te wisselen moet de zone steeds mee. Dan ontstaat er een vrije man.'}
  ],
  volleybal: [
    {ronde:1, type:'speler', vraag:'Klik op de speler van team A die op positie 1 staat.', bord:{A:'5-1'},
      goed:['A1'], fout:{A2:'Die staat op positie 2: rechtsvoor.', A5:'Die staat op positie 5: linksachter.', A4:'Die staat op positie 4: linksvoor.'},
      hint:'Positie 1 is rechtsachter, gezien vanaf je eigen achterlijn. Team A kijkt naar rechts.', uitleg:'Positie 1 is rechtsachter. Daar sla je op.'},
    {ronde:1, type:'kies', vraag:'Team A heeft twee keer geroteerd. Op welke positie staat speler 1 nu?', bord:{A:'5-1', rotA:2},
      opties:[['Positie 5'], ['Positie 3','Je draaide de verkeerde kant op. Spelers schuiven met de klok mee.'], ['Positie 6','Dat is na één rotatie.']],
      hint:'Bij rotatie gaat positie 1 naar 6, en 6 naar 5.', uitleg:'1 → 6 → 5. Speler 1 staat nu linksachter.'},
    {ronde:1, type:'kies', vraag:'Hoeveel spelverdelers heeft een 4-2-systeem?', bord:{A:'4-2', rollen:true},
      opties:[['Twee'], ['Vier','De 4 telt de aanvallers.'], ['Eén','Dat is het 5-1-systeem.']],
      hint:'Kijk op het bord naar de spelers met SV.', uitleg:'4-2: vier aanvallers en twee spelverdelers.'},
    {ronde:1, type:'kies', vraag:'Wanneer roteert een team?', bord:{A:'5-1'},
      opties:[['Als het de opslag van de tegenstander terugwint'], ['Na elke rally','Een team dat zelf opslaat en wint, roteert niet.'], ['Na elke set','Rotatie gebeurt tijdens de set.']],
      hint:'Wie slaat er op na de rally?', uitleg:'Win je de rally terwijl de ander opsloeg, dan roteer je en sla je op.'},
    {ronde:2, type:'zone', vraag:'Team A speelt 4-2. Klik op het deel van het net waar A geen aanvaller heeft.', bord:{A:'4-2', B:'5-1', rollen:true},
      goed:ondertal(), hint:'De spelverdeler die voor staat, valt niet aan.', uitleg:'Links aan het net staat de spelverdeler. Daar heeft A geen aanvaller tegen één blokker.'},
    {ronde:2, type:'kies', vraag:'Team A speelt 5-1 en de spelverdeler staat achter. Hoeveel aanvallers heeft A aan het net?', bord:{A:'5-1', B:'5-1', rollen:true},
      opties:[['Drie'], ['Twee','Dat geldt als de spelverdeler voor staat.'], ['Vier','Aan het net staan maar drie spelers.']],
      hint:'Aan het net staan drie spelers. Is een van hen de spelverdeler?', uitleg:'Alle drie de netspelers kunnen aanvallen: 3 tegen 3 blokkers.'},
    {ronde:2, type:'sleep', vraag:'Speler 1 is de spelverdeler en staat achter. Sleep hem naar de plek waar hij de tweede bal klaarlegt: rechts van het midden, vlak bij het net.', bord:{A:'5-1', B:'5-1', rollen:true},
      speler:'A1', check:(counts, actors) => { const {length: L, width: W} = sports.volleybal; const p = actors.A1; return p.x > L * .36 && p.x < L / 2 && p.y > W * .5 && p.y < W * .9; },
      foutTekst:() => 'De spelverdeler staat nog niet goed. Hij hoort vlak bij het net te staan, rechts van het midden: voor team A is dat onderaan in beeld.',
      hint:'Het net is de lijn in het midden. Rechts is voor team A onderaan.', uitleg:'De spelverdeler loopt naar het net, tussen positie 2 en 3. Daar kan hij naar alle aanvallers spelen.'},
    {ronde:2, type:'zone', vraag:'Team A speelt 5-1 en heeft drie keer geroteerd. Klik op het deel van het net waar A nu ondertal heeft.', bord:{A:'5-1', B:'5-1', rotA:3, rollen:true},
      goed:ondertal(), hint:'Zoek waar de spelverdeler nu staat.', uitleg:'De spelverdeler staat nu voor. Dan heb je ook in 5-1 maar twee aanvallers aan het net.'},
    {ronde:3, type:'kies', vraag:'Je team is beginner. Je wilt eenvoudige afspraken: er staat altijd een spelverdeler voor aan het net. Welk systeem past?', bord:{},
      opties:[['4-2'], ['5-1','Daar moet de spelverdeler soms van achteren naar voren lopen. Dat is lastiger.'], ['6-0','Dat systeem bestaat niet in dit lab. Iemand moet de bal klaarleggen.']],
      hint:'In welk systeem heb je twee spelverdelers?', uitleg:'In 4-2 staat altijd een van de twee spelverdelers voor.'},
    {ronde:3, type:'kies', vraag:'Je hebt één heel goede spelverdeler en wilt zo vaak mogelijk drie aanvallers aan het net. Welk systeem past?', bord:{},
      opties:[['5-1'], ['4-2','Dan heb je altijd maar twee aanvallers aan het net.'], ['Allebei even goed','In 4-2 staat er altijd een spelverdeler aan het net, dus maar twee aanvallers.']],
      hint:'Wanneer heb je drie aanvallers aan het net?', uitleg:'In 5-1 heb je drie aanvallers zolang de spelverdeler achter staat.'},
    {ronde:3, type:'kies', vraag:'Waarom moet de tweede bal steeds naar de spelverdeler?', bord:{A:'5-1', rollen:true},
      opties:[['Zo kan één speler de aanval goed klaarleggen'], ['Omdat alleen de spelverdeler de bal mag raken','Iedereen mag de bal raken, maar niet twee keer achter elkaar.'], ['Zo hoeft niemand te blokkeren','Blokkeren gebeurt aan de andere kant van de rally.']],
      hint:'Wat doet de spelverdeler met de tweede bal?', uitleg:'De spelverdeler kiest de aanvaller en legt de bal precies klaar.'},
    {ronde:3, type:'kies', vraag:'Welke oefenvorm traint de route pass, set-up, aanval?', bord:{},
      opties:[['3 tegen 3: de tweede bal moet naar midvoor'], ['Opslaan in tweetallen','Daar oefen je alleen de opslag.'], ['Blokkeren zonder bal','Daar oefen je de verdediging aan het net.']],
      hint:'Zoek een vorm met drie aanrakingen.', uitleg:'In deze vorm moet de tweede bal altijd via de spelverdeler.'}
  ],
  hockey: [
    {ronde:1, type:'kies', vraag:'Welke opstelling speelt team A?', bord:{A:'4-4-2'},
      opties:[['4-4-2'], ['4-3-3','Tel de middelste rij: vier spelers.'], ['3-4-3','Tel de achterste rij: vier spelers.']],
      hint:'Tel per rij van achter naar voren, zonder keeper.', uitleg:'4 verdedigers, 4 middenvelders, 2 spitsen.'},
    {ronde:1, type:'kies', vraag:'Welke opstelling speelt team A?', bord:{A:'3-4-3'},
      opties:[['3-4-3'], ['4-3-3','Tel de achterste rij: drie verdedigers.'], ['4-4-2','Voorin staan drie aanvallers.']],
      hint:'Tel eerst de verdedigers.', uitleg:'3 verdedigers, 4 middenvelders, 3 aanvallers.'},
    {ronde:1, type:'kies', vraag:'Wat is verleggen?', bord:{A:'4-3-3', B:'4-4-2'},
      opties:[['De bal via een steunspeler naar de andere kant spelen'], ['De bal hard naar voren slaan','Dat is een lange bal, geen verleggen.'], ['Een tegenstander passeren met de bal','Dat is een actie, geen verleggen.']],
      hint:'Denk aan de vrije kant van het veld.', uitleg:'Verleggen = de bal snel naar de andere kant spelen, vaak via een steunspeler.'},
    {ronde:1, type:'speler', vraag:'Team A speelt 4-3-3. Klik op een speler die in de aanval de breedte geeft.', bord:{A:'4-3-3'},
      goed:['A9','A11'], fout:{A10:'De midvoor staat in het midden. Breedte krijg je langs de zijlijn.'},
      hint:'Breedte = langs de zijlijn, zo ver mogelijk naar voren.', uitleg:'De buitenspelers 9 en 11 maken het veld breed.'},
    {ronde:2, type:'zone', vraag:'A speelt 4-3-3, B speelt 4-4-2. Klik op het vak op het middenveld waar A overtal heeft.', bord:{A:'4-3-3', B:'4-4-2'},
      goed:overtal(1), hint:'Tel de centrale middenvelders.', uitleg:'Centraal staat het 3 tegen 2.'},
    {ronde:2, type:'zone', vraag:'A speelt 3-4-3, B speelt 4-3-3. Klik op een vak in het eigen derde van A waar A ondertal heeft.', bord:{A:'3-4-3', B:'4-3-3'},
      goed:ondertal(0), hint:'Waar staan de buitenspelers van B?', uitleg:'Op de vleugels in je eigen derde staat het 0 tegen 1. Dat is het risico van 3-4-3.'},
    {ronde:2, type:'sleep', vraag:'A speelt 3-4-3 tegen 4-3-3 en heeft op links in het eigen derde ondertal. Sleep linkermiddenvelder 5 terug zodat het daar gelijk staat.', bord:{A:'3-4-3', B:'4-3-3'},
      speler:'A5', vak:0, check:counts => counts[0].verschil >= 0,
      hint:'Links is boven in beeld. Het eigen derde ligt bij je eigen doel.', uitleg:'Zakt de middenvelder terug, dan verdedig je met vier. Op het middenveld heb je dan wel een speler minder.'},
    {ronde:2, type:'speler', vraag:'A2 heeft de bal langs de zijlijn en krijgt druk. Klik op een medespeler die A2 veilig kan aanspelen.',
      bord:{A:'4-3-3', B:'4-4-2', zet:{A2:[.30,.08], B10:[.36,.10], B7:[.40,.22], bal:[.31,.09]}},
      goed:vrijeLijnen('A2'), team:'A', foutTekst:(id, actors) => `Die pass is niet veilig: een speler van B staat ${fmt(passLane(actors, 'A2', id))} meter van de lijn.`,
      hint:'Een pass is veilig als er geen tegenstander dicht bij de lijn staat. Kijk ook naar achteren.', uitleg:'Een pass terug of breed naar een vrije medespeler is veilig. Daarna kun je verleggen.'},
    {ronde:3, type:'kies', vraag:'Je wilt hoog druk zetten met drie aanvallers. Je neemt achterin wat risico. Welke opstelling past?', bord:{},
      opties:[['3-4-3'], ['4-4-2','Daar heb je maar twee spitsen.'], ['4-3-3','Ook drie aanvallers, maar met vier verdedigers neem je juist weinig risico.']],
      hint:'Zoek drie aanvallers en weinig verdedigers.', uitleg:'3-4-3: drie aanvallers en maar drie verdedigers.'},
    {ronde:3, type:'kies', vraag:'Je wilt compact verdedigen en via twee spitsen counteren. Welke opstelling past?', bord:{},
      opties:[['4-4-2'], ['3-4-3','Dat is aanvallend en minder compact.'], ['4-3-3','Daar speel je met drie aanvallers en breedte.']],
      hint:'Twee rijen van vier.', uitleg:'4-4-2 is compact en heeft twee spitsen.'},
    {ronde:3, type:'kies', vraag:'Waarom speel je na druk langs de zijlijn de bal terug naar een steunspeler?', bord:{A:'4-3-3', B:'4-4-2'},
      opties:[['Om daarna naar de vrije kant te verleggen'], ['Om tijd te rekken','Tijd rekken is niet het doel. Je zoekt ruimte.'], ['Omdat vooruit spelen niet mag','Vooruit spelen mag altijd.']],
      hint:'Waar is ruimte als de tegenstander aan één kant staat?', uitleg:'Via de steunspeler bereik je de vrije kant.'},
    {ronde:3, type:'kies', vraag:'Welke oefenvorm traint verleggen?', bord:{},
      opties:[['Rondo 4 tegen 2 met verleggen'], ['Strafcorners nemen','Dat is een spelhervatting.'], ['Dribbelen om pionnen','Daar is geen medespeler of tegenstander.']],
      hint:'Zoek een vorm met tegenstanders en een tussenpass.', uitleg:'In de rondo telt een punt pas na een pass naar de overkant.'}
  ],
  handbal: [
    {ronde:1, type:'kies', vraag:'Hoe verdedigt team B?', bord:{A:'3-3 aanval', B:'6-0 verdediging'},
      opties:[['6-0'], ['5-1','Kijk of er een verdediger voor de rij staat. Dat is niet zo.'], ['3-2-1','Dan staan de verdedigers in drie rijen.']],
      hint:'Tel de verdedigers vlak voor het doelgebied.', uitleg:'Zes verdedigers op een rij: 6-0.'},
    {ronde:1, type:'kies', vraag:'Hoe verdedigt team B?', bord:{A:'3-3 aanval', B:'3-2-1 verdediging'},
      opties:[['3-2-1'], ['6-0','De verdedigers staan niet op één rij.'], ['5-1','Er staan meer dan één verdediger voor de achterste rij.']],
      hint:'Tel de rijen vanaf het doel.', uitleg:'Drie achter, twee in het midden, één voor: 3-2-1.'},
    {ronde:1, type:'speler', vraag:'Team A speelt een 3-3 aanval. Klik op de cirkelspeler.', bord:{A:'3-3 aanval', B:'6-0 verdediging'},
      goed:['A7'], fout:{A2:'Dat is een hoekspeler.', A6:'Dat is een hoekspeler.', A4:'Dat is de middenopbouwer.'},
      hint:'De cirkelspeler staat tussen de verdedigers.', uitleg:'Speler 7 staat bij de cirkel, tussen de verdedigers in.'},
    {ronde:1, type:'kies', vraag:'Wat betekent de 1 in een 5-1 verdediging?', bord:{A:'3-3 aanval', B:'5-1 verdediging'},
      opties:[['Eén verdediger staat verder naar voren'], ['Eén keeper','De keeper tel je niet mee.'], ['Eén aanvaller','Het gaat om de verdediging.']],
      hint:'Tel vanaf het doel naar voren.', uitleg:'Vijf verdedigers achter, één ervoor.'},
    {ronde:2, type:'zone', vraag:'A speelt 3-3 tegen een 6-0 verdediging. Klik op een gebied waar A overtal heeft.', bord:{A:'3-3 aanval', B:'6-0 verdediging'},
      goed:overtal(), hint:'Waar staan geen verdedigers?', uitleg:'Op afstand staat niemand van B. Daar heb je ruimte voor een afstandsschot.'},
    {ronde:2, type:'zone', vraag:'A speelt 2-4 tegen een 5-1 verdediging. Klik op het gebied bij de cirkel waar A overtal heeft.', bord:{A:'2-4 aanval', B:'5-1 verdediging'},
      goed:(c, i) => c.verschil > 0 && i >= 3, hint:'Tel in het midden bij de cirkel.', uitleg:'Twee cirkelspelers tegen één middenverdediger: 2 tegen 1.'},
    {ronde:2, type:'sleep', vraag:'A speelt 3-3 tegen 3-2-1. Sleep cirkelspeler 7 naar een gebied bij de cirkel waar A overtal krijgt.', bord:{A:'3-3 aanval', B:'3-2-1 verdediging'},
      speler:'A7', check:(counts, actors, zone) => zone >= 3 && counts[zone].verschil > 0,
      hint:'Bij de cirkel staat overal één verdediger. Ga naar een kant waar al een hoekspeler staat.', uitleg:'Naast de hoekspeler maak je 2 tegen 1. De verdediger moet kiezen.'},
    {ronde:2, type:'kies', vraag:'Tegen 6-0 staan alle verdedigers dicht bij hun doel. Waar is ruimte?', bord:{A:'3-3 aanval', B:'6-0 verdediging', zones:true},
      opties:[['Op afstand, rond 9 meter'], ['Bij de cirkel','Daar staan juist de meeste verdedigers.'], ['Achter het doel','Daar mag je niet spelen.']],
      hint:'Kijk op het bord naar de vakken op afstand.', uitleg:'Op afstand heeft A overtal. Dat is de ruimte voor een afstandsschot.'},
    {ronde:3, type:'kies', vraag:'De tegenstander heeft één heel sterke middenopbouwer. Welke verdediging past?', bord:{},
      opties:[['5-1'], ['6-0','Dan krijgt de middenopbouwer alle ruimte om op afstand te schieten.'], ['3-2-1','Kan ook, maar dan verdedig je overal 1 tegen 1. Dat is een groter risico.']],
      hint:'Welke verdediging zet één speler vóór het midden?', uitleg:'De voorste verdediger van 5-1 stoort de middenopbouwer.'},
    {ronde:3, type:'kies', vraag:'Jouw verdedigers zijn lang en blokken goed. De tegenstander heeft een sterke cirkelspeler. Welke verdediging past?', bord:{},
      opties:[['6-0'], ['3-2-1','Dan staan je verdedigers ver weg en krijgt de cirkelspeler ruimte.'], ['5-1','De ruimte achter de voorste verdediger is juist goed voor een cirkelspeler.']],
      hint:'Welke verdediging staat het dichtst bij het doel?', uitleg:'6-0 sluit het gebied bij de cirkel af en kan goed blokken.'},
    {ronde:3, type:'kies', vraag:'Je wilt veel ballen onderscheppen en snel een tegenaanval spelen. Welke verdediging past?', bord:{},
      opties:[['3-2-1'], ['6-0','Daar sta je dicht bij je doel en onderschep je weinig.'], ['5-1','Daar storen alleen de voorste speler en de halfverdedigers.']],
      hint:'Welke verdediging staat het verst naar voren?', uitleg:'3-2-1 stoort de opbouw ver van het doel.'},
    {ronde:3, type:'kies', vraag:'Welke oefenvorm traint de 6-0 verdediging tegen kruisen?', bord:{},
      opties:[['Overgeven en overnemen'], ['1 tegen 1 verdedigen','Daar kruist niemand.'], ['Strafworpen','Daar speelt geen verdediging mee.']],
      hint:'Bij kruisen moeten twee verdedigers samenwerken.', uitleg:'Bij overgeven en overnemen spreken verdedigers af wie welke aanvaller neemt.'}
  ]
};

const fmtNl = new Intl.NumberFormat('nl-NL', {maximumFractionDigits: 1});
function fmt(n) { return fmtNl.format(n); }

// Bouwt het bord voor een vraag: opstellingen, rotaties en losse posities (fracties).
export function bordVoor(sportId, bord = {}) {
  const sport = sports[sportId];
  if (!bord.A && !bord.B) return {actors: {}, roles: {}};
  let actors, roles;
  if (bord.A) ({actors, roles} = matchup(sportId, bord.A, bord.B, {rotA: bord.rotA || 0}));
  else {
    // Alleen een tegenstander: spiegel die opstelling naar team B.
    const m = matchup(sportId, bord.B, null);
    actors = {}; roles = {};
    for (const [id, p] of Object.entries(m.actors)) if (id !== 'bal') {
      actors['B' + id.slice(1)] = {x: sport.length - p.x, y: sport.width - p.y};
      roles['B' + id.slice(1)] = m.roles[id];
    }
  }
  // De bal staat alleen op het bord als de vraag hem nodig heeft.
  if (!bord.zet?.bal) delete actors.bal;
  for (const [id, [x, y]] of Object.entries(bord.zet || {})) actors[id] = {x: x * sport.length, y: y * sport.width};
  return {actors, roles};
}

export function correcteZones(sportId, vraag, actors, roles) {
  const counts = zoneCounts(sportId, actors, roles);
  return counts.filter((c, i) => vraag.goed(c, i, counts)).map(c => c.index);
}

export function correcteSpelers(vraag, actors) {
  return typeof vraag.goed === 'function' ? vraag.goed(actors) : vraag.goed;
}

// Beoordeelt een antwoord. Geeft {goed, tekst}; tekst is specifiek voor de gemaakte denkfout.
export function beoordeel(sportId, vraag, antwoord, actors, roles = {}) {
  if (vraag.type === 'kies') {
    if (antwoord === 0) return {goed:true, tekst:vraag.uitleg};
    return {goed:false, tekst:vraag.opties[antwoord]?.[1] || 'Dat klopt niet.'};
  }
  if (vraag.type === 'zone') {
    const counts = zoneCounts(sportId, actors, roles);
    const c = counts[antwoord];
    if (!c) return {goed:false, tekst:'Klik in een van de genummerde vakken.'};
    if (vraag.goed(c, antwoord, counts)) return {goed:true, tekst:`${zoneZin(c)} ${vraag.uitleg}`};
    const {soort, vak} = vraag.goed;
    if (vak != null && Math.floor(antwoord / 3) !== vak) return {goed:false, tekst:`${zoneZin(c)} Dit vak ligt niet in ${vakNamen[vak]}. Zoek alleen in die strook.`};
    if (soort && c.oordeel !== soort) {
      const uitleg = soort === 'ondertal' ? 'Bij ondertal heeft B in het vak méér spelers dan A.' : 'Bij overtal heeft A in het vak méér spelers dan B.';
      return {goed:false, tekst:`${zoneZin(c)} Je zoekt ${soort}. ${uitleg}`};
    }
    return {goed:false, tekst:`${zoneZin(c)} Dat is niet het vak dat de vraag zoekt.`};
  }
  if (vraag.type === 'speler') {
    if (correcteSpelers(vraag, actors).includes(antwoord)) return {goed:true, tekst:vraag.uitleg};
    if (vraag.team && antwoord[0] !== vraag.team) return {goed:false, tekst:`Die speler hoort bij team ${antwoord[0]}. Kies een speler van team ${vraag.team}.`};
    const tekst = vraag.fout?.[antwoord] || vraag.foutTekst?.(antwoord, actors) || `Speler ${antwoord.slice(1)} van team ${antwoord[0]} is het niet.`;
    return {goed:false, tekst};
  }
  if (vraag.type === 'sleep') {
    const counts = zoneCounts(sportId, actors, roles);
    const zone = vraag.vak ?? zoneOf(sportId, actors[vraag.speler]);
    if (vraag.check(counts, actors, zone)) {
      const zin = zone >= 0 && counts[zone] ? zoneZin(counts[zone]) + ' ' : '';
      return {goed:true, tekst:zin + vraag.uitleg};
    }
    if (vraag.foutTekst) return {goed:false, tekst:vraag.foutTekst(actors)};
    if (zone >= 0 && counts[zone]) return {goed:false, tekst:`${zoneZin(counts[zone])} Dat is nog niet genoeg.`};
    return {goed:false, tekst:'Op die plek telt de speler in geen enkel vak mee.'};
  }
  return {goed:false, tekst:''};
}


export function husselen(n, random = Math.random) {
  const order = [...Array(n).keys()];
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
}

export {rotate};
