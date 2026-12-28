// Vragenbank voor Oefenen. Drie rondes per sport: 1 herkennen, 2 overtal en ruimte, 3 tactiek kiezen.
// Typen: kies (meerkeuze; de eerste optie is goed), zone (klik een vak), speler (klik een speler),
// sleep (verplaats een speler; het model controleert de nieuwe stand).
import {matchup, zoneCounts, zoneZin, zoneOf, passLane, lijnAfstand, drukZetten, opstellingsfouten, vastePlekken} from './opstellingen.js';
import {hulpStand, verdedigStand, gameLine} from './kaarten.js';
import {sports, rotate} from './model.js';

const vakNamen = ['het eigen derde', 'het middenveld', 'het laatste derde'];
// Zoekt een vak met ondertal of overtal voor A, eventueel alleen in één strook (vak) van het veld.
const zoek = (soort, vak) => Object.assign((c, i) => c.oordeel === soort && (vak == null || Math.floor(i / 3) === vak), {soort, vak});
const ondertal = vak => zoek('ondertal', vak);
const overtal = vak => zoek('overtal', vak);
const vrijeLijnen = (van, grens = 3) => actors => Object.keys(actors)
  .filter(id => id !== van && id !== 'bal' && id[0] === van[0] && id.slice(1) !== '1' && passLane(actors, van, id) >= grens);

export const rondes = ['Opstellingen herkennen', 'Overtal en ruimte', 'Tactiek kiezen'];

const afstand = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
// De speler van een team die het dichtst bij de bal staat (bij druk zetten: het point).
const dichtstBijBal = team => actors => [Object.keys(actors).filter(id => id[0] === team && id.slice(1) !== '1')
  .sort((a, b) => afstand(actors[a], actors.bal) - afstand(actors[b], actors.bal))[0]];
// De speler van B met de bal.
const houder = actors => dichtstBijBal('B')(actors)[0];
// Game line (hockey): speler 3 staat boven spits 10 van B, minstens 2 m dieper, en beide passlijnen zijn vrij.
const gameLineOk = actors => actors.A3.y < actors.B10.y && actors.A3.x < actors.B10.x - 2 &&
  passLane(actors, 'A4', 'A3') >= 3 && passLane(actors, 'A3', 'A2') >= 3;
// Basketbal: de top-spot en de ring (FIBA: 1,575 m van de achterlijn), vanuit team A gezien.
const topSpot = {x: .68 * 28, y: 7.5};
const ring = {x: 28 - 1.575, y: 7.5};
const zoneGat = actors => Math.min(...Object.keys(actors).filter(id => id[0] === 'B').map(id => afstand(actors.A1, actors[id])));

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
      hint:'Een zone moet je laten schuiven.', uitleg:'Door de bal snel van kant te wisselen moet de zone steeds mee. Dan ontstaat er een vrije man.'},
    {ronde:1, type:'speler', vraag:'Team A speelt 5 buiten. Klik op de speler op de top.', bord:{A:'5 buiten'},
      goed:['A1'], fout:{A2:'Dat is een vleugel.', A3:'Dat is een vleugel.', A4:'Dat is een hoek.', A5:'Dat is een hoek.'},
      hint:'De top is de plek recht voor de basket, buiten de driepuntslijn.', uitleg:'Speler 1 staat op de top.'},
    {ronde:1, type:'speler', vraag:'Speler 2 heeft de bal. Klik op de aanvaller die drie passes van de bal staat.', bord:{A:'5 buiten', zet:{bal:[.8,.83]}},
      goed:['A5'], fout:{A1:'Eén pass: van 2 naar de top.', A4:'Eén pass: van 2 naar de hoek.', A3:'Twee passes: via de top.'},
      hint:'Tel korte passes langs de plekken: vleugel, top, vleugel, hoek.', uitleg:'Van 2 naar 1, naar 3, naar 5: drie passes. Zijn verdediger mag het verst van hem af staan.'},
    {ronde:1, type:'kies', vraag:'Wat is een backdoor?', bord:{A:'5 buiten', B:'Mandekking', zet:{B3:[.78,.2]}},
      opties:[['Achter je verdediger langs naar de basket snijden'], ['Een pass achter je rug','Dat is een techniek, geen snijbeweging.'], ['Terugdribbelen naar de top','Dan ga je juist weg van de basket.']],
      hint:'Back-door: de achterdeur.', uitleg:'Staat je verdediger in de passlijn, dan snijd je achter hem langs.'},
    {ronde:1, type:'kies', vraag:'Wat is de helplijn?', bord:{A:'5 buiten', B:'Mandekking', zet:hulpStand},
      opties:[['Een denkbeeldige lijn van basket naar basket door het midden'], ['De driepuntslijn','Die lijn gaat over punten, niet over helpen.'], ['De lijn tussen jou en je eigen man','Dat is de passlijn naar je man.']],
      hint:'Waar staan de verdedigers die ver van de bal zijn?', uitleg:'Vanaf de helplijn kun je snel helpen als iemand naar de basket dribbelt.'},
    {ronde:1, type:'speler', vraag:'Klik op de verdediger van B die op de helplijn het dichtst bij de basket staat.', bord:{A:'5 buiten', B:'Mandekking', zet:hulpStand},
      goed:['B5'], team:'B', fout:{B3:'Speler 3 staat ook bij de helplijn, maar verder van de basket.', B2:'Die verdedigt de bal.', B4:'Die ontzegt de pass naar de hoek.', B1:'Die staat één pass van de bal.'},
      hint:'Zoek de verdediger van de aanvaller die het verst van de bal staat.', uitleg:'Speler 5 dekt de man die drie passes van de bal staat. Hij kan het verst helpen.'},
    {ronde:2, type:'sleep', vraag:'Speler 1 passte naar 2 en snijdt naar de basket. Sleep speler 3 naar de lege plek op de top.', bord:{A:'5 buiten', B:'Mandekking', zet:{A1:[.9,.52], bal:[.8,.83]}},
      speler:'A3', check:(counts, actors) => afstand(actors.A3, topSpot) < 1.8,
      foutTekst:actors => `Speler 3 staat ${fmt(afstand(actors.A3, topSpot))} meter van de top. Ga recht voor de basket staan, buiten de driepuntslijn.`,
      hint:'De top ligt recht voor de basket. Daar stond speler 1.', uitleg:'Speler 3 vult de plek. Zo blijven alle plekken gevuld en blijft er ruimte.'},
    {ronde:2, type:'speler', vraag:'Speler 3 heeft de top gevuld. Welke speler vult nu de vleugel van speler 3?', bord:{A:'5 buiten', zet:{A1:[.9,.52], A3:[.68,.5], bal:[.8,.83]}},
      goed:['A5'], fout:{A4:'Speler 4 staat aan de balkant. De lege plek ligt aan de andere kant.', A2:'Speler 2 heeft de bal.', A1:'Speler 1 is de snijder. Hij loopt straks door naar de lege hoek.'},
      hint:'Wie staat het dichtst bij de lege vleugel?', uitleg:'De speler uit de hoek schuift door naar de vleugel. Daarna loopt de snijder naar de lege hoek.'},
    {ronde:2, type:'sleep', vraag:'Speler 2 heeft de bal op de rechtervleugel. Sleep verdediger 3 naar de helplijn, dicht bij de basket.', bord:{A:'5 buiten', B:'Mandekking', zet:{bal:[.8,.83]}},
      speler:'B3', check:(counts, actors) => Math.abs(actors.B3.y - sports.basketbal.width / 2) < 1.3 && actors.B3.x > sports.basketbal.length * .72,
      foutTekst:actors => Math.abs(actors.B3.y - sports.basketbal.width / 2) >= 1.3 ? `Verdediger 3 staat ${fmt(Math.abs(actors.B3.y - sports.basketbal.width / 2))} meter naast de helplijn. Ga naar het midden.` : 'Je staat op de helplijn, maar te ver van de basket.',
      hint:'De helplijn loopt door het midden van het veld, van basket naar basket.', uitleg:'Van hieruit kan verdediger 3 helpen én zijn eigen man zien.'},
    {ronde:2, type:'speler', vraag:'Speler 2 dribbelt langs zijn verdediger naar de basket. Klik op de verdediger die het best kan helpen.', bord:{A:'5 buiten', B:'Mandekking', zet:{...hulpStand, A2:[.86,.66], B2:[.8,.78], bal:[.87,.64]}},
      goed:['B5'], team:'B', fout:{B1:'Speler 1 staat boven de lijn van de bal. Hij komt van de zijkant en is te laat.', B4:'Dan staat de hoek vrij voor een makkelijke pass.', B3:'Speler 3 staat verder weg. Hij helpt de helper.', B2:'Die is net gepasseerd.'},
      hint:'Help werkt het best tussen de bal en de basket.', uitleg:'Speler 5 staat op de helplijn, onder de bal. Hij stapt in de weg van de dribbelaar.'},
    {ronde:2, type:'sleep', vraag:'B speelt een 2-3 zone. Sleep speler 1 naar een gat in de zone: minstens 2,5 meter van elke verdediger en binnen 7 meter van de ring.', bord:{A:'5 buiten', B:'2-3 zone'},
      speler:'A1', check:(counts, actors) => zoneGat(actors) >= 2.5 && afstand(actors.A1, ring) <= 7,
      foutTekst:actors => afstand(actors.A1, ring) > 7 ? `Speler 1 staat ${fmt(afstand(actors.A1, ring))} meter van de ring. Kom dichterbij.` : `De dichtstbijzijnde verdediger staat ${fmt(zoneGat(actors))} meter van je. Zoek een plek tussen twee verdedigers in.`,
      hint:'Kijk naar de ruimte tussen de voorste twee en de achterste drie verdedigers.', uitleg:'Tussen de verdedigers in moeten er twee kiezen wie jou neemt. Zo maak je de zone onrustig.'},
    {ronde:3, type:'kies', vraag:'Wanneer dribbel je in 5 buiten naar de basket?', bord:{A:'5 buiten', B:'Mandekking'},
      opties:[['Als je verdediger uit positie is, bijvoorbeeld na vijf passes'], ['Meteen als je de bal krijgt','Dan staat de verdediging nog goed. Laat eerst de bal bewegen.'], ['Nooit: in 5 buiten wordt alleen gepast','Dribbelen mag wel, maar op het goede moment.']],
      hint:'Wanneer is de verdediging het zwakst?', uitleg:'Na veel passes of als je verdediger op je af komt rennen, staat hij uit positie.'},
    {ronde:3, type:'kies', vraag:'Speler 2 schiet. Wat doet de speler op de top?', bord:{A:'5 buiten', B:'Mandekking'},
      opties:[['Hij loopt terug als safety'], ['Hij gaat ook voor de rebound','Dan staat er niemand terug tegen een snelle tegenaanval.'], ['Hij blijft op de top staan','Hij moet terug, zodat hij een tegenaanval kan stoppen.']],
      hint:'Wie houdt een snelle tegenaanval tegen?', uitleg:'De topspeler is de safety. Drie anderen gaan voor de rebound.'},
    {ronde:3, type:'kies', vraag:'Een medespeler dribbelt naar de basket. Wat doen de drie andere aanvallers zonder bal?', bord:{A:'5 buiten', B:'Mandekking'},
      opties:[['Ze spotten op achter de driepuntslijn'], ['Ze snijden allemaal naar de basket','Dan wordt het vak te vol. Eén speler snijdt mee, drie staan klaar om te schieten.'], ['Ze lopen naar de bal toe','Dan nemen ze hun verdedigers mee naar de bal.']],
      hint:'Eén speler snijdt mee. En de rest?', uitleg:'Opspotten: klaarstaan om te schieten als jouw verdediger gaat helpen.'},
    {ronde:3, type:'kies', vraag:'Je verdediger staat in de passlijn. Wat doe je?', bord:{A:'5 buiten', B:'Mandekking', zet:{B3:[.78,.2]}},
      opties:[['Een backdoor: achter hem langs naar de basket'], ['Blijven staan en om de bal vragen','Hij onderschept dan de pass.'], ['Een screen zetten voor jezelf','Een screen zet je voor een medespeler.']],
      hint:'Hij staat vóór je. Wat ligt er achter hem?', uitleg:'Achter je verdediger is ruimte. Snijd snel naar de basket.'},
    {ronde:3, type:'kies', vraag:'Je helpt tegen een dribbelaar. Wanneer ga je terug naar je eigen man?', bord:{},
      opties:[['Als de dribbelaar stopt of zijn eigen verdediger terug is'], ['Pas als er geschoten is','Dan staat je eigen man al lang vrij.'], ['Nooit: je neemt de dribbelaar over','Dat is wisselen. Bij helpen en herstellen ga je terug.']],
      hint:'Helpen en … ?', uitleg:'Helpen en herstellen: zodra de dreiging weg is, ga je terug naar je eigen man.'},
    {ronde:3, type:'kies', vraag:'Waarom raden bonden een zone af voor spelers onder de 15 jaar?', bord:{},
      opties:[['Jonge spelers leren dan minder aanvallen en verdedigen'], ['Een zone is te makkelijk te verslaan','Voor jonge spelers is een zone juist moeilijk te verslaan.'], ['Een zone is in alle wedstrijden verboden','Niet in alle wedstrijden. Sommige jeugdcompetities verbieden het wel.']],
      hint:'Denk aan wat spelers leren bij mandekking: helpen, herstellen, naar de basket gaan.', uitleg:'Tegen een zone kunnen jonge spelers moeilijk naar de basket. Verdedigers leren minder helpen.'},
    {ronde:3, type:'kies', vraag:'Welke oefenvorm traint de helplijn?', bord:{},
      opties:[['Vier tegen vier: verschuiven bij elke pass'], ['Vrije worpen','Daar speelt geen verdediging mee.'], ['Vijf plekken en twintig passes','Daar spelen nog geen verdedigers mee.']],
      hint:'Zoek een vorm met verdedigers die bij elke pass bewegen.', uitleg:'Bij elke pass schuift iedereen naar zijn nieuwe plek: bij de bal, één pass weg of op de helplijn.'}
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
      opties:[['4-2'], ['5-1','Daar moet de spelverdeler soms van achteren naar voren lopen. Dat is lastiger.'], ['6-2','Daar moet de spelverdeler in elke rotatie van achteren naar voren lopen. Dat is het lastigst.']],
      hint:'In welk systeem heb je twee spelverdelers?', uitleg:'In 4-2 staat altijd een van de twee spelverdelers voor.'},
    {ronde:3, type:'kies', vraag:'Je hebt één heel goede spelverdeler en wilt zo vaak mogelijk drie aanvallers aan het net. Welk systeem past?', bord:{},
      opties:[['5-1'], ['4-2','Dan heb je altijd maar twee aanvallers aan het net.'], ['Allebei even goed','In 4-2 staat er altijd een spelverdeler aan het net, dus maar twee aanvallers.']],
      hint:'Wanneer heb je drie aanvallers aan het net?', uitleg:'In 5-1 heb je drie aanvallers zolang de spelverdeler achter staat.'},
    {ronde:3, type:'kies', vraag:'Waarom moet de tweede bal steeds naar de spelverdeler?', bord:{A:'5-1', rollen:true},
      opties:[['Zo kan één speler de aanval goed klaarleggen'], ['Omdat alleen de spelverdeler de bal mag raken','Iedereen mag de bal raken, maar niet twee keer achter elkaar.'], ['Zo hoeft niemand te blokkeren','Blokkeren gebeurt aan de andere kant van de rally.']],
      hint:'Wat doet de spelverdeler met de tweede bal?', uitleg:'De spelverdeler kiest de aanvaller en legt de bal precies klaar.'},
    {ronde:3, type:'kies', vraag:'Welke oefenvorm traint de route pass, set-up, aanval?', bord:{},
      opties:[['3 tegen 3: de tweede bal moet naar midvoor'], ['Opslaan in tweetallen','Daar oefen je alleen de opslag.'], ['Blokkeren zonder bal','Daar oefen je de verdediging aan het net.']],
      hint:'Zoek een vorm met drie aanrakingen.', uitleg:'In deze vorm moet de tweede bal altijd via de spelverdeler.'},
    {ronde:1, type:'speler', vraag:'Team A speelt 6-2. Klik op de spelverdeler die nu de bal klaarlegt.', bord:{A:'6-2', rollen:true},
      goed:['A1'], fout:{A4:'Deze S/D staat voor aan het net. In 6-2 valt hij dan aan.'},
      hint:'In 6-2 legt de spelverdeler klaar die áchter staat.', uitleg:'Speler 1 staat achter. Hij loopt na de opslag naar het net en legt klaar.'},
    {ronde:1, type:'kies', vraag:'Hoeveel aanvallers heeft team A in 6-2 aan het net?', bord:{A:'6-2', B:'5-1', rollen:true},
      opties:[['Drie'], ['Twee','Dat is 4-2: daar legt de voorste spelverdeler klaar.'], ['Eén','Aan het net staan drie spelers. In 6-2 vallen ze alle drie aan.']],
      hint:'Wie legt in 6-2 klaar: de voorste of de achterste spelverdeler?', uitleg:'De achterste spelverdeler legt klaar. Alle drie de netspelers kunnen aanvallen.'},
    {ronde:1, type:'speler', vraag:'Team A speelt 5-1 en speler 1 is de spelverdeler. Klik op de diagonaal: de speler die in de rotatie tegenover hem staat.', bord:{A:'5-1'},
      goed:['A4'], fout:{A2:'Speler 2 staat naast de spelverdeler, niet tegenover hem.', A6:'Speler 6 staat naast de spelverdeler. Tegenover betekent drie plekken verder.', A3:'Speler 3 staat twee plekken verder.', A5:'Speler 5 staat twee plekken verder.'},
      hint:'Tegenover = drie plekken verder in de volgorde 1-2-3-4-5-6.', uitleg:'Speler 4 is de diagonaal. Staat de spelverdeler achter, dan staat de diagonaal voor, en andersom.'},
    {ronde:1, type:'kies', vraag:'Team B slaat op. Wanneer mag de spelverdeler van team A naar zijn vaste plek aan het net lopen?', bord:{A:'5-1', rollen:true},
      opties:[['Zodra de opslag geslagen is'], ['Al vóór de opslag','Dan maakt hij een opstellingsfout als hij langs een buurman loopt.'], ['Pas na de eerste aanraking van zijn team','Dan is hij te laat om de tweede bal te spelen.']],
      hint:'Op welk moment telt de opstelling?', uitleg:'De opstelling van het ontvangende team telt alleen op het moment van de opslag. Daarna mag iedereen naar zijn plek.'},
    {ronde:2, type:'kies', vraag:'Staat team A goed opgesteld voor de opslag van B?', bord:{A:'5-1', B:'5-1', rollen:true, fouten:true, zet:{A3:[.11,.42]}},
      opties:[['Nee: speler 3 staat achter speler 6'], ['Ja, iedereen staat goed','Kijk naar het midden. Speler 3 staat voor, dus moet hij dichter bij het net staan dan speler 6.'], ['Nee: speler 2 staat links van speler 3','Speler 2 staat rechts van speler 3. Dat klopt.']],
      hint:'Vergelijk elke voorspeler met de achterspeler achter hem: 4 en 5, 3 en 6, 2 en 1.', uitleg:'Speler 3 (midvoor) staat verder van het net dan speler 6 (midachter). Dat is een opstellingsfout.'},
    {ronde:2, type:'kies', vraag:'Speler 6 staat schuin rechts achter speler 3. Staat team A goed voor de opslag van B?', bord:{A:'5-1', B:'5-1', rollen:true, fouten:true, zet:{A6:[.2,.64]}},
      opties:[['Ja, er is geen opstellingsfout'], ['Nee: speler 6 staat te ver naar rechts','Speler 6 moet alleen links van speler 1 blijven. Dat doet hij nog.'], ['Nee: speler 6 staat naast speler 2','Speler 2 is geen buurman van speler 6. Voor speler 6 tellen alleen 5, 1 en 3.']],
      hint:'Welke spelers zijn de buren van speler 6? Alleen die tellen.', uitleg:'Speler 6 staat achter 3, rechts van 5 en links van 1. Dat mag.'},
    {ronde:2, type:'speler', vraag:'Team B slaat op. Klik op een speler van team A die een opstellingsfout maakt.', bord:{A:'5-1', B:'5-1', zet:{A4:[.41,.56]}},
      goed:actors => [...new Set(opstellingsfouten(actors, 'A', 0).flatMap(f => f.spelers))], team:'A',
      foutTekst:id => `Speler ${id.slice(1)} staat goed ten opzichte van zijn buren.`,
      hint:'Kijk naar de voorste rij: staat 4 links van 3, en 3 links van 2?', uitleg:'Speler 4 staat rechts van speler 3. In de voorste rij hoort 4 links te staan.'},
    {ronde:2, type:'sleep', vraag:'Team B slaat op. Speler 3 staat achter speler 6. Sleep speler 3 naar een plek zonder opstellingsfout.', bord:{A:'5-1', B:'5-1', rollen:true, zet:{A3:[.11,.42]}},
      speler:'A3', check:(counts, actors) => opstellingsfouten(actors, 'A', 0).length === 0,
      foutTekst:actors => opstellingsfouten(actors, 'A', 0).map(f => f.tekst).join(' '),
      hint:'Speler 3 is midvoor: vóór speler 6, tussen speler 4 en 2.', uitleg:'Nu staat iedereen goed voor de opslag.'},
    {ronde:2, type:'sleep', vraag:'Team B slaat op. Speler 1 is de spelverdeler op positie 1. Sleep hem zo ver mogelijk naar voren, minstens 5,5 meter van je achterlijn, zonder opstellingsfout.', bord:{A:'5-1', B:'5-1', rollen:true},
      speler:'A1', check:(counts, actors) => actors.A1.x >= 5.5 && opstellingsfouten(actors, 'A', 0).length === 0,
      foutTekst:actors => actors.A1.x < 5.5 ? `De spelverdeler staat ${fmt(actors.A1.x)} meter van de achterlijn. Dat is nog te ver weg.` : opstellingsfouten(actors, 'A', 0).map(f => f.tekst).join(' '),
      hint:'Hij moet achter speler 2 blijven en rechts van speler 6.', uitleg:'Zo staat de spelverdeler dicht bij het net, maar nog achter speler 2. Na de opslag is hij snel op zijn plek.'},
    {ronde:3, type:'speler', vraag:'B valt aan via zijn positie 4. Klik op de lijnverdediger van team A.', bord:{A:'5-1', B:'5-1', zet:verdedigStand},
      goed:['A1'], fout:{A5:'Die verdedigt de lange schuine bal.', A6:'Die staat diep in het midden.', A4:'Dat is de vrije blokker.', A2:'Die blokt.', A3:'Die blokt.'},
      hint:'De lijnverdediger staat langs de zijlijn aan de kant van de aanval.', uitleg:'Speler 1 staat langs de lijn, ongeveer 6 meter van het net.'},
    {ronde:3, type:'speler', vraag:'B valt aan via zijn positie 4. Klik op de vrije blokker van team A.', bord:{A:'5-1', B:'5-1', zet:verdedigStand},
      goed:['A4'], fout:{A2:'Die blokt.', A3:'Die blokt.', A1:'Dat is de lijnverdediger.', A5:'Die verdedigt de lange schuine bal.'},
      hint:'De vrije blokker is een voorspeler die niet blokt. Hij staat bij de 3-meterlijn.', uitleg:'Speler 4 blokt niet. Hij dekt de korte schuine bal en tipballen.'},
    {ronde:3, type:'kies', vraag:'Het blok sluit de lijn af. Wat doet de lijnverdediger?', bord:{A:'5-1', B:'5-1', zet:verdedigStand},
      opties:[['Hij komt kort voor tipballen'], ['Hij zakt diep naar de achterlijn','Dat doe je als het blok de schuine bal afsluit.'], ['Hij gaat ook blokken','Een achterspeler mag niet blokken.']],
      hint:'Een harde bal langs de lijn kan niet meer. Wat blijft er over?', uitleg:'Langs de lijn kan alleen nog een zacht balletje. Daarom komt hij kort.'},
    {ronde:3, type:'kies', vraag:'Wat is een eerste tempo-aanval?', bord:{},
      opties:[['Een snelle, korte set-up naar de middenaanvaller'], ['Een hoge bal naar buiten','Dat is een hoge set-up. Die duurt het langst.'], ['De eerste bal na de opslag','Dat is de pass of receptie.']],
      hint:'Tempo gaat over tijd: hoe snel komt de bal bij de aanvaller?', uitleg:'Bij een eerste tempo springt de middenaanvaller al als de spelverdeler de bal speelt.'},
    {ronde:3, type:'kies', vraag:'Wat is overload?', bord:{},
      opties:[['Twee aanvallers dicht bij elkaar, zodat de blokkers moeten kiezen'], ['De bal zo hard mogelijk slaan','Dat gaat over kracht, niet over de verdeling van aanvallers.'], ['Spelen naar de kant met de minste blokkers','Dat heet spreiding.']],
      hint:'Over-load = te veel op één plek.', uitleg:'Twee aanvallers op één plek geven het blok een keuze. Eén van hen komt vrij.'},
    {ronde:3, type:'kies', vraag:'Je hebt twee spelers die goed klaarleggen én goed aanvallen. Je wilt altijd drie aanvallers aan het net. Welk systeem past?', bord:{},
      opties:[['6-2'], ['4-2','Daar legt de voorste spelverdeler klaar. Dan heb je maar twee aanvallers.'], ['5-1','Dan heb je in drie van de zes rotaties maar twee aanvallers aan het net.']],
      hint:'In welk systeem legt de achterste spelverdeler klaar?', uitleg:'In 6-2 legt steeds de achterste klaar. De voorste valt aan.'}
  ],
  hockey: [
    {ronde:1, type:'kies', vraag:'Welke opstelling speelt team A (blauw)?', bord:{A:'K-1-3-3-3'},
      opties:[['K-1-3-3-3'], ['K-3-1-3-3','Kijk waar de vrije verdediger staat: achter de drie verdedigers, niet ervoor.'], ['K-3-4-3','Tel de middelste rij: daar staan drie middenvelders, geen vier.']],
      hint:'Kijk naar de speler vlak voor de keeper. Staat hij achter of vóór de andere verdedigers?', uitleg:'Keeper, één laatste man, drie verdedigers, drie middenvelders en drie aanvallers: K-1-3-3-3.'},
    {ronde:1, type:'kies', vraag:'Welke opstelling speelt team A (blauw)?', bord:{A:'K-3-1-3-3'},
      opties:[['K-3-1-3-3'], ['K-1-3-3-3','De vrije verdediger staat hier vóór de verdedigers, niet erachter.'], ['K-3-4-3','Voorin staan drie aanvallers, maar het middenveld heeft er drie. De vrije man staat daarachter.']],
      hint:'Zoek de speler tussen de achterlijn en het middenveld.', uitleg:'Drie verdedigers, één vrije man ervoor, drie middenvelders en drie aanvallers.'},
    {ronde:1, type:'kies', vraag:'Welke opstelling speelt team A (blauw)?', bord:{A:'K-1-3-4-2'},
      opties:[['K-1-3-4-2'], ['K-3-4-3','Tel de aanvallers voorin: twee, niet drie.'], ['K-1-3-3-3','Tel het middenveld: vier spelers.']],
      hint:'Tel eerst de spelers voorin. Tel daarna het middenveld.', uitleg:'Laatste man, drie verdedigers, vier middenvelders en twee spitsen.'},
    {ronde:1, type:'speler', vraag:'Team A speelt K-1-3-3-3. Klik op de laatste man: de vrije verdediger achter de verdedigers.', bord:{A:'K-1-3-3-3'},
      goed:['A2'], fout:{A1:'Dat is de keeper.', A4:'Dat is de centrale verdediger. De laatste man staat nog verder naar achteren.', A3:'Dat is een buitenste verdediger.', A5:'Dat is een buitenste verdediger.'},
      hint:'De laatste man staat tussen de keeper en de rij van drie verdedigers.', uitleg:'Speler 2 is de laatste man. Hij geeft dekking aan alle verdedigers.'},
    {ronde:1, type:'speler', vraag:'Team A speelt K-3-1-3-3. Klik op de vrije verdediger die vóór de achterlijn speelt.', bord:{A:'K-3-1-3-3'},
      goed:['A5'], fout:{A3:'Dat is de centrale verdediger in de achterlijn.', A7:'Dat is de centrale middenvelder. De vrije man staat tussen achterlijn en middenveld.'},
      hint:'Zoek in het midden, tussen de rij verdedigers en de rij middenvelders.', uitleg:'Speler 5 is de vrije man vóór de achterlijn. Hij helpt bij opbouwen.'},
    {ronde:1, type:'speler', vraag:'Team A speelt K-3-4-3 met een ruit op het middenveld. Klik op de aanvallende middenvelder: de voorste punt van de ruit.', bord:{A:'K-3-4-3'},
      goed:['A7'], fout:{A5:'Dat is de verdedigende middenvelder: de achterste punt van de ruit.', A10:'Dat is de midvoor, een aanvaller.', A6:'Dat is een buitenste middenvelder.', A8:'Dat is een buitenste middenvelder.'},
      hint:'Een ruit heeft vier punten: achter, links, rechts en voor.', uitleg:'Speler 7 is de voorste punt van de ruit. Hij zoekt de ruimte tussen de linies.'},
    {ronde:1, type:'speler', vraag:'Team A speelt K-1-3-3-3. Klik op een aanvaller die in de aanval de breedte geeft.', bord:{A:'K-1-3-3-3'},
      goed:['A9','A11'], fout:{A10:'De midvoor staat in het midden. Breedte krijg je langs de zijlijn.'},
      hint:'Breedte = langs de zijlijn, zo ver mogelijk naar voren.', uitleg:'De buitenspelers 9 en 11 maken het veld breed.'},
    {ronde:1, type:'kies', vraag:'Wat is dubbele verdediging?', bord:{A:'K-1-3-3-3', B:'K-3-4-3'},
      opties:[['De eerste verdediger stuurt, de tweede pakt de bal af'], ['Twee verdedigers dekken de hele wedstrijd samen één spits','Dat is geen dubbele verdediging. Daarbij werken twee verdedigers samen op het moment dat een aanvaller de bal heeft.'], ['Een verdediger staat schuin achter een medespeler','Dat is dekking geven. Bij dubbele verdediging stuurt de eerste verdediger de aanvaller ook naar de tweede.']],
      hint:'Denk aan sturen naar de forehandkant van een medespeler.', uitleg:'De eerste verdediger stuurt de aanvaller naar de forehandkant van de tweede. Die pakt de bal af.'},
    {ronde:1, type:'kies', vraag:'Wat is verleggen?', bord:{A:'K-1-3-3-3', B:'K-3-4-3'},
      opties:[['De bal via een steunspeler naar de andere kant spelen'], ['De bal hard naar voren slaan','Dat is een lange bal, geen verleggen.'], ['Een tegenstander passeren met de bal','Dat is een actie, geen verleggen.']],
      hint:'Denk aan de vrije kant van het veld.', uitleg:'Verleggen = de bal snel naar de andere kant spelen, vaak via een steunspeler.'},

    {ronde:2, type:'zone', vraag:'A speelt K-3-4-3, B speelt K-1-3-3-3. Klik op het vak op het middenveld waar A overtal heeft.', bord:{A:'K-3-4-3', B:'K-1-3-3-3'},
      goed:overtal(1), hint:'Tel in de middelste strook. Waar staan de twee middenvelders van de ruit?', uitleg:'Centraal op het middenveld staat het 2 tegen 1: de ruit geeft een extra man.'},
    {ronde:2, type:'zone', vraag:'A speelt K-1-3-4-2, B speelt K-1-3-3-3. Klik op een vak in het laatste derde waar A ondertal heeft.', bord:{A:'K-1-3-4-2', B:'K-1-3-3-3'},
      goed:ondertal(2), hint:'Met twee spitsen staat er niemand van A op de vleugels voorin.', uitleg:'Op de vleugels voorin staat het 0 tegen 1. Dat is de prijs van maar twee spitsen.'},
    {ronde:2, type:'zone', vraag:'A speelt K-1-3-3-3, B speelt K-3-4-3. Klik op het vak in het eigen derde waar A overtal heeft.', bord:{A:'K-1-3-3-3', B:'K-3-4-3'},
      goed:overtal(0), hint:'Waar staat de laatste man?', uitleg:'In het centrum staat het 2 tegen 1: de laatste man en de centrale verdediger tegen de midvoor.'},
    {ronde:2, type:'sleep', vraag:'A speelt K-1-3-3-3 en heeft centraal op het middenveld ondertal tegen de ruit van B. Sleep laatste man 2 zo dat het daar minstens gelijk staat.', bord:{A:'K-1-3-3-3', B:'K-3-4-3'},
      speler:'A2', vak:4, check:counts => counts[4].verschil >= 0,
      hint:'Laat de laatste man doorschuiven naar het middenveld, in het centrum.', uitleg:'Schuift de laatste man door, dan heb je op het middenveld een extra man. Achterin heb je dan geen dekking meer.'},
    {ronde:2, type:'speler', vraag:'Team A zet volle druk. Klik op het point: de eerste speler die druk zet op de bal.', bord:{A:'K-1-3-3-3', B:'K-3-4-3', druk:'vol'},
      goed:(actors, info) => info.druk?.point ? [info.druk.point] : dichtstBijBal('A')(actors), team:'A', foutTekst:(id, actors) => `Speler ${id.slice(1)} staat ${fmt(afstand(actors[id], actors.bal))} meter van de bal. Het point staat het dichtst bij de bal.`,
      hint:'Het point staat het dichtst bij de bal, aan de kant van het midden.', uitleg:'Dit is het point. Alle andere spelers kiezen hun plek vanuit hem.'},
    {ronde:2, type:'speler', vraag:'Team A zet volle druk naar de forehandkant. Klik op de speler van B die A bewust vrij laat.', bord:{A:'K-1-3-3-3', B:'K-3-4-3', druk:'vol'},
      goed:(actors, info) => info.druk?.open ? [info.druk.open] : [], team:'B',
      foutTekst:(id, actors, info) => info.druk?.dicht?.includes(id) ? `Naar speler ${id.slice(1)} is de passlijn dicht: er staat een speler van A op.` : id === info.druk?.houder ? 'Die speler heeft de bal.' : `Speler ${id.slice(1)} staat te ver weg voor een korte pass.`,
      hint:'De forehandkant van A is onder in beeld. Kijk welke ontvanger daar staat.', uitleg:'De pass naar de forehandkant blijft open. Daar wachten twee spelers van A om de bal te onderscheppen.'},
    {ronde:2, type:'speler', vraag:'Team A zet ¾-druk. Klik op de speler van B naar wie speler 11 van A de passlijn dichtzet.', bord:{A:'K-1-3-3-3', B:'K-3-4-3', druk:'driekwart'},
      goed:actors => { const h = houder(actors); return [Object.keys(actors).filter(id => id[0] === 'B' && id !== h && id !== 'B1').sort((a, b) => lijnAfstand(actors.A11, actors[h], actors[a]) - lijnAfstand(actors.A11, actors[h], actors[b]))[0]]; },
      team:'B', foutTekst:(id, actors) => `Speler 11 staat ${fmt(lijnAfstand(actors.A11, actors[houder(actors)], actors[id]))} meter van de lijn naar speler ${id.slice(1)}. Die lijn zet hij dus niet dicht.`,
      hint:'Trek een lijn van de bal naar elke speler van B. Op welke lijn staat speler 11?', uitleg:'Speler 11 staat op die passlijn. Zo kan B de bal niet terugspelen.'},
    {ronde:2, type:'sleep', vraag:'B3 heeft de bal. Sleep spits 10 naar de plek van het point: binnen 4 meter van de bal, aan de kant van het midden (boven de bal).', bord:{A:'K-1-3-3-3', B:'K-3-4-3', zet:{bal:[.8,.5]}},
      speler:'A10', check:(counts, actors) => afstand(actors.A10, actors.bal) < 4 && actors.A10.y < actors.bal.y,
      foutTekst:actors => afstand(actors.A10, actors.bal) >= 4 ? `Spits 10 staat ${fmt(afstand(actors.A10, actors.bal))} meter van de bal. Ga dichterbij: binnen 4 meter.` : 'Je staat dichtbij, maar aan de verkeerde kant. Kom van boven: de kant van het midden.',
      hint:'Ga vlak bij de bal staan, iets erboven. Dan kan B alleen nog naar onderen spelen.', uitleg:'Vanaf deze plek stuur je de bal naar de forehandkant van A.'},
    {ronde:2, type:'sleep', vraag:'De bal gaat van rechtsachter 4 naar linksachter 2. Sleep de middelste verdediger 3 naar de game line: naast de spits van B aan de kant waar de bal heen gaat, en dieper dan hij.', bord:{A:'K-3-4-3', B:'K-1-3-3-3', zet:{A3:[.19,.66], bal:[.225,.77]}},
      speler:'A3', check:(counts, actors) => gameLineOk(actors),
      foutTekst:actors => actors.A3.y >= actors.B10.y ? 'Je staat aan de verkeerde kant van de spits. De bal gaat naar boven, dus sta boven de spits.' : actors.A3.x > actors.B10.x - 2 ? 'Je staat niet diep genoeg. Ga verder achter de spits staan.' : 'Een passlijn loopt te dicht langs een tegenstander. Zoek een plek waar beide lijnen vrij zijn.',
      hint:'Kijk eerst waar spits 10 van B staat. Ga boven hem staan, een stuk dichter bij je eigen doel.', uitleg:'Nu kan de bal via jou naar links, zonder dat de spits hem kan onderscheppen.'},
    {ronde:2, type:'speler', vraag:'A2 heeft de bal langs de zijlijn en krijgt druk. Klik op een medespeler die A2 veilig kan aanspelen.',
      bord:{A:'K-3-4-3', B:'K-1-3-3-3', zet:{A2:[.30,.08], B11:[.36,.1], B7:[.40,.22], bal:[.31,.09]}},
      goed:vrijeLijnen('A2'), team:'A', foutTekst:(id, actors) => `Die pass is niet veilig: een speler van B staat ${fmt(passLane(actors, 'A2', id))} meter van de lijn.`,
      hint:'Een pass is veilig als er geen tegenstander dicht bij de lijn staat. Kijk ook naar achteren.', uitleg:'Een pass terug of breed naar een vrije medespeler is veilig. Daarna kun je verleggen.'},

    {ronde:3, type:'kies', vraag:'Je wilt dat je verdedigers altijd dekking hebben, en je wilt drie aanvallers. Welke opstelling past?', bord:{},
      opties:[['K-1-3-3-3'], ['K-3-1-3-3','De vrije man staat daar vóór de verdedigers. Achterin speel je dan 1 tegen 1, zonder dekking.'], ['K-3-4-3','Daar heb je achterin geen laatste man.']],
      hint:'Zoek een opstelling met een laatste man achter de verdedigers.', uitleg:'K-1-3-3-3: de laatste man geeft dekking, voorin staan drie aanvallers.'},
    {ronde:3, type:'kies', vraag:'Je wilt dekking achterin én een extra middenvelder. Je neemt op de koop toe dat je maar twee spitsen hebt. Welke opstelling past?', bord:{},
      opties:[['K-1-3-4-2'], ['K-1-3-3-3','Daar heb je drie aanvallers en geen extra middenvelder.'], ['K-3-4-3','Daar heb je achterin geen laatste man.']],
      hint:'Zoek een 1 achteraan, een 4 in het midden en een 2 voorin.', uitleg:'K-1-3-4-2: laatste man, vier middenvelders en twee spitsen.'},
    {ronde:3, type:'kies', vraag:'Wat is het grootste risico van K-3-1-3-3?', bord:{A:'K-3-1-3-3', B:'K-1-3-3-3'},
      opties:[['Achterin speel je 1 tegen 1 zonder dekking'], ['Je hebt te weinig aanvallers','Je hebt drie aanvallers, net als bij K-1-3-3-3.'], ['Je hebt geen keeper','Elke opstelling heeft een keeper: de K.']],
      hint:'Kijk wat er achter de drie verdedigers staat.', uitleg:'Er staat niemand achter de verdedigers. Wordt er één gepasseerd, dan ligt de cirkel open.'},
    {ronde:3, type:'kies', vraag:'Waarom stuur je bij druk zetten de bal naar de forehandkant?', bord:{A:'K-1-3-3-3', B:'K-3-4-3', druk:'vol'},
      opties:[['Daar kun je met je forehand afpakken en helpt de zijlijn'], ['Omdat daar de keeper van de tegenstander staat','De keeper staat in het midden van zijn doel.'], ['Omdat je daar zelf sneller kunt scoren','Het doel van druk zetten is eerst de bal winnen.']],
      hint:'Denk aan de kant van je stick en aan de zijlijn.', uitleg:'Aan de forehandkant kun je de bal goed afpakken. De zijlijn werkt als extra verdediger.'},
    {ronde:3, type:'kies', vraag:'Je staat voor. De tegenstander speelt rustig en goed onder druk. Welke druk kies je?', bord:{},
      opties:[['Halve druk: wachten bij de middenlijn'], ['Volle druk in hun 23-metergebied','Tegen een team dat goed uitverdedigt loop je dan veel risico. Achter je drukzetters ontstaat ruimte.'], ['Geen druk en iedereen in de cirkel','Dan geef je de tegenstander alle tijd en ruimte.']],
      hint:'Denk aan de stand en aan hoe goed de tegenstander onder druk speelt.', uitleg:'Met halve druk sta je compact en loop je weinig risico. Win je de bal, dan is er ruimte voor een counter.'},
    {ronde:3, type:'kies', vraag:'Wat is het risico van halve druk?', bord:{A:'K-1-3-3-3', B:'K-3-4-3', druk:'half'},
      opties:[['De tegenstander komt dichter bij je cirkel'], ['Je verliest de bal dicht bij het doel van de tegenstander','Bij halve druk win je de bal juist op je eigen helft.'], ['Je mag niet over de middenlijn','Die regel bestaat niet.']],
      hint:'Waar begint de druk bij halve druk?', uitleg:'De tegenstander mag tot de middenlijn komen. Daardoor is hij dichter bij jouw cirkel.'},
    {ronde:3, type:'kies', vraag:'De tegenstander zet hoog druk langs de zijlijn. Welke route speelt om de druk heen?', bord:{A:'K-3-4-3', B:'K-1-3-3-3'},
      opties:[['Terug naar de diepste verdediger, die verlegt'], ['Een luchtbal over de druk','Dat is óver de druk heen.'], ['Een harde pass tussen twee tegenstanders door','Dat is dóór de druk heen.']],
      hint:'Om iets heen = eromheen lopen, niet erdoor of eroverheen.', uitleg:'Via een diepe speler bereik je de andere kant. Daar is ruimte.'},
    {ronde:3, type:'kies', vraag:'Welke oefenvorm traint druk zetten naar de forehand?', bord:{},
      opties:[['Drie drukzetters tegen twee opbouwers met doeltjes op de middenlijn'], ['Game line in viertallen','Die vorm traint uitverdedigen, niet druk zetten.'], ['Dribbelen om pionnen','Daar is geen tegenstander.']],
      hint:'Zoek een vorm met drukzetters en opbouwers.', uitleg:'Het point stuurt, de twee anderen zetten passlijnen dicht.'},
    {ronde:3, type:'kies', vraag:'Waarom speel je na druk langs de zijlijn de bal terug naar een steunspeler?', bord:{A:'K-3-4-3', B:'K-1-3-3-3'},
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

// Bouwt het bord voor een vraag: opstellingen, rotaties, druk en losse posities (fracties).
// Geeft {actors, roles, druk}; druk is de uitkomst van drukZetten (point, dichte en open passlijnen) of null.
export function bordVoor(sportId, bord = {}) {
  const sport = sports[sportId];
  if (!bord.A && !bord.B) return {actors: {}, roles: {}, druk: null};
  let actors, roles, druk = null;
  if (bord.A) ({actors, roles} = matchup(sportId, bord.A, bord.B, {rotA: bord.rotA || 0, rotB: bord.rotB || 0}));
  else {
    // Alleen een tegenstander: spiegel die opstelling naar team B.
    const m = matchup(sportId, bord.B, null);
    actors = {}; roles = {};
    for (const [id, p] of Object.entries(m.actors)) if (id !== 'bal') {
      actors['B' + id.slice(1)] = {x: sport.length - p.x, y: sport.width - p.y};
      roles['B' + id.slice(1)] = m.roles[id];
    }
  }
  // Volleybal: na de opslag staan de spelers op hun vaste plek (spelverdeler rechts aan het net, enzovoort).
  if (bord.vast && sportId === 'volleybal' && bord.A) actors = vastePlekken(actors, roles, 'A', bord.rotA || 0, bord.A);
  if (bord.druk && sportId === 'hockey') {
    druk = drukZetten(actors, bord.druk);
    actors = druk.actors;
  }
  // De bal staat alleen op het bord als de vraag hem nodig heeft.
  if (!bord.zet?.bal && !druk) delete actors.bal;
  for (const [id, [x, y]] of Object.entries(bord.zet || {})) actors[id] = {x: x * sport.length, y: y * sport.width};
  return {actors, roles, druk};
}

export function correcteZones(sportId, vraag, actors, roles) {
  const counts = zoneCounts(sportId, actors, roles);
  return counts.filter((c, i) => vraag.goed(c, i, counts)).map(c => c.index);
}

// info bevat extra uitkomsten van het model bij dit bord, zoals {druk} bij hockey.
export function correcteSpelers(vraag, actors, info = {}) {
  return typeof vraag.goed === 'function' ? vraag.goed(actors, info) : vraag.goed;
}

// Beoordeelt een antwoord. Geeft {goed, tekst}; tekst is specifiek voor de gemaakte denkfout.
export function beoordeel(sportId, vraag, antwoord, actors, roles = {}, info = {}) {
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
    if (correcteSpelers(vraag, actors, info).includes(antwoord)) return {goed:true, tekst:vraag.uitleg};
    if (vraag.team && antwoord[0] !== vraag.team) return {goed:false, tekst:`Die speler hoort bij team ${antwoord[0]}. Kies een speler van team ${vraag.team}.`};
    const tekst = vraag.fout?.[antwoord] || vraag.foutTekst?.(antwoord, actors, info) || `Speler ${antwoord.slice(1)} van team ${antwoord[0]} is het niet.`;
    return {goed:false, tekst};
  }
  if (vraag.type === 'sleep') {
    const counts = zoneCounts(sportId, actors, roles);
    const zone = vraag.vak ?? zoneOf(sportId, actors[vraag.speler]);
    if (vraag.check(counts, actors, zone, info)) {
      const zin = zone >= 0 && counts[zone] ? zoneZin(counts[zone]) + ' ' : '';
      return {goed:true, tekst:zin + vraag.uitleg};
    }
    if (vraag.foutTekst) return {goed:false, tekst:vraag.foutTekst(actors, info)};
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
