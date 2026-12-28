// Leerstof en oefenvragen voor Industriële revolutie. Alleen gegevens: geen pagina-code.
// Alle getallen in de vragen komen uit hetzelfde model als Vrij proberen (model.js).
import {firstYear,presets,simulate} from './model.js';

const controlKeys = ['mechanisation','investment','housing','transport','law'];
const inputs = obj => Object.fromEntries(controlKeys.map(key => [key,obj[key]]));
export const at = (year,settings=presets.basis,view='city',graph='growth',base,compareLabel) =>
  ({...settings,year,view,graph,compareLabel,changes:[],
    baseline:base ? simulate(base,year).slice(1).map(() => inputs(base)) : null,
    baselineStad:base ? (base.stad ?? 'brits') : undefined});
const end = (settings,year) => simulate(settings,year).at(-1);
// Enschede in Twente: zelfde instellingen als de Britse basis, maar zonder kanaal en met de Twentse ijkjaren (model.js).
export const twente = {...presets.basis,name:'Enschede',transport:'road',stad:'twente'};
const fmt = new Intl.NumberFormat('nl-NL').format;
const opt = (text,mis) => [text,mis];
const years = (from,to,step=5) => Array.from({length:(to-from)/step+1},(_,i) => from+i*step);

export const proef = {
  weinigWonen:{...presets.spoor,housing:12}, veelWonen:{...presets.spoor,housing:90},
  toezicht:{...presets.basis,law:'strict'}, spoor:{...presets.basis,transport:'rail'}, weg:{...presets.basis,transport:'road'},
  veelMachines:{...presets.basis,mechanisation:85}, weinigMachines:{...presets.basis,mechanisation:15},
  veelFabrieken:{...presets.basis,investment:90}, weinigFabrieken:{...presets.basis,investment:10},
  twenteSpoor:{...twente,transport:'rail'}, twenteWet:{...twente,law:'strict'}
};

/** Een onderzoek: eerst voorspellen, dan het model laten lopen, dan verklaren. */
function onderzoek({title,setup,a,b,label,graph,from=firstYear,to=1870,predict,explain}) {
  const frames = years(from,to).map(year => at(year,a,'chart',graph,b,label));
  return {title,setup,state:frames[0],
    steps:[{kind:'voorspel',prompt:predict.prompt,answers:predict.answers.map(text => [text]),correct:predict.correct,
      run:{label:'Laat het model lopen',frames},result:predict.result},
      {kind:'keuze',label:'Verklaar',...explain}]};
}

const W = end(proef.weinigWonen,1870), V = end(proef.veelWonen,1870);
const T = end(proef.toezicht,1870), B = end(presets.basis,1870);
const S = end(proef.spoor,1870), G = end(proef.weg,1870);
const M = end(proef.veelMachines,1870), m = end(proef.weinigMachines,1870);
const F = end(proef.veelFabrieken,1870), f = end(proef.weinigFabrieken,1870);
const S1825 = end(proef.spoor,1825), S1850 = end(proef.spoor,1850), B1850 = end(presets.basis,1850);
const C1830 = end(presets.basis,1830);
const stadsdeel = Math.round(C1830.population/(C1830.population+C1830.rural)*100);
const E1840 = end(twente,1840), B1840 = end(presets.basis,1840), E1850 = end(twente,1850), E1900 = end(twente,1900);
const ES1860 = end(proef.twenteSpoor,1860), ES1890 = end(proef.twenteSpoor,1890), ER1890 = end(twente,1890), ER1860 = end(twente,1860);
const EW1880 = end(proef.twenteWet,1880), EZ1880 = end(twente,1880), EW1895 = end(proef.twenteWet,1895), EZ1895 = end(twente,1895);
const E1870 = end(twente,1870), B1870 = end(presets.basis,1870);
const B1850p = end(presets.basis,1850);
const eks = {mannen:79,vrouwen:5,jongens:77,meisjes:73};
const eksTotaal = eks.mannen+eks.vrouwen+eks.jongens+eks.meisjes;
const eksJong = Math.round((eks.jongens+eks.meisjes)/eksTotaal*100);

const lezen = [
  {title:'Van dorp naar fabrieksstad',setup:'Volg inwoners en fabrieksbanen tussen 1780 en 1850.',state:at(1850,presets.spoor,'chart'),
    steps:[{kind:'keuze',prompt:'Welke ontwikkeling zie je?',
      answers:[opt('Zowel het aantal inwoners als het aantal fabrieksbanen neemt toe.'),
        opt('De stad loopt leeg.','Volg de lijn van de inwoners naar rechts. Gaat die omhoog of omlaag?'),
        opt('Alle inwoners hebben een fabrieksbaan.','De lijn van de banen ligt veel lager dan die van de inwoners. Niet iedereen werkt in een fabriek.')],correct:0,
      hint:'Volg beide lijnen van links naar rechts.',
      why:`Tussen 1780 en 1850 groeit de stad van ${fmt(4200)} naar ${fmt(end(presets.spoor,1850).population)} inwoners. Dat heet urbanisatie.`}]},
  {title:'Ruimte om te wonen',setup:'Vergelijk inwoners en woonplekken bij weinig woningbouw.',
    state:at(1870,proef.weinigWonen,'chart','housing',proef.veelWonen,'veel woningbouw'),
    alternate:{label:'Bekijk de proef met veel woningbouw',state:at(1870,proef.veelWonen,'chart','housing',proef.weinigWonen,'weinig woningbouw')},
    steps:[{kind:'keuze',prompt:'Wat betekent de ruimte tussen de twee doorgetrokken lijnen?',
      answers:[opt('Er zijn minder woonplekken dan inwoners: een woningtekort.'),
        opt('Er komen meer fabrieken bij.','Deze grafiek gaat over wonen, niet over fabrieken. Lees de titel.'),
        opt('De huur blijft gelijk.','Over huur gaat deze grafiek niet. Kijk naar de twee lijnen en hun namen.')],correct:0,
      hint:'Lees eerst de legenda. De stippellijnen horen bij een andere proef.',
      why:`In 1870 zijn er ${fmt(W.population)} inwoners en ${fmt(W.homes*5)} woonplekken. Er is een tekort voor ${W.overcrowding}% van de mensen.`}]},
  {title:'Geldloon en huur',setup:'Bekijk geldloon, huur en loon na huurdruk in een stad met weinig woningen.',state:at(1890,proef.weinigWonen,'chart','income'),
    steps:[{kind:'keuze',prompt:'Waarom ligt het loon na huurdruk lager dan het geldloon?',
      answers:[opt('De huur stijgt, dus een arbeider houdt minder over.'),
        opt('Het geldloon telt de fabrieken.','Het geldloon is wat een arbeider verdient. Het telt geen fabrieken.'),
        opt('De huur verandert nooit.','Kijk naar de huurlijn: die stijgt flink.')],correct:0,
      hint:'Zoek de huurlijn. Wat moet een gezin eerst betalen van het loon?',
      why:'Een hoger loon helpt weinig als de huur nog harder stijgt. Daarom rekent het lab ook het loon na huurdruk uit.'}]},
  {title:'Kijk in de stad',setup:'Bekijk het stadsbeeld in 1870 bij weinig woningbouw. Let op de huizen en de poppetjes.',state:at(1870,proef.weinigWonen,'city'),
    alternate:{label:'Bekijk de stad met veel woningbouw',state:at(1870,proef.veelWonen,'city')},
    steps:[{kind:'keuze',prompt:'Wat laat het stadsbeeld zien?',
      answers:[opt('Veel mensen per huis: de woningen zijn overbewoond.'),
        opt('Er zijn meer huizen dan nodig.','Tel de poppetjes bij een huis. Passen die er echt in?'),
        opt('Er werken geen kinderen in de fabrieken.','Kijk naar de kleine poppetjes bij de fabrieken.')],correct:0,
      hint:'Vergelijk met de stad met veel woningbouw. Hoeveel poppetjes staan er bij elk huis?',
      why:`Bij weinig woningbouw is er een tekort voor ${W.overcrowding}% van de inwoners. Mensen wonen dan met te veel in één huis. Dat heet overbewoning.`}]},
  {title:'Twee steden in 1840',setup:'Je ziet Enschede in Twente in 1840. Vergelijk met de Britse textielstad in hetzelfde jaar. Tel de fabrieken.',
    state:at(1840,twente,'city'),alternate:{label:'Bekijk de Britse stad in 1840',state:at(1840,presets.basis,'city')},
    steps:[{kind:'keuze',prompt:'Wat zie je als je de twee steden vergelijkt?',
      answers:[opt('Enschede heeft nog maar een paar fabrieken. De Britse stad heeft er al veel.'),
        opt('Enschede heeft meer fabrieken dan de Britse stad.','Tel de fabrieksgebouwen in beide beelden. Eén symbool staat voor ongeveer 3 fabrieken.'),
        opt('Beide steden hebben evenveel fabrieken.','Kijk nog eens naar het tweede beeld. Daar staan veel meer fabrieken.')],correct:0,
      hint:'Klik op de knop boven het beeld om naar de Britse stad te wisselen.',
      why:`In 1840 heeft Enschede in het model ${E1840.factories} fabrieken en de Britse stad ${B1840.factories}. In Nederland begon de industrialisatie later. Veel Twentse wevers werkten nog thuis.`}]},
  {title:'Een index lezen',setup:'Bekijk de productie van de Britse stad tot 1850. De grafiek gebruikt een index: 1780 = 100.',
    state:at(1850,presets.basis,'chart','production'),
    steps:[{kind:'keuze',prompt:`In 1850 is de productie-index ${fmt(B1850p.output)}. Wat betekent dat?`,
      answers:[opt(`De stad maakt ongeveer ${fmt(Math.round(B1850p.output/100))} keer zoveel als in 1780.`),
        opt(`Er staan ${fmt(B1850p.output)} fabrieken.`,`Een index telt geen fabrieken. Hij vergelijkt met 1780. In 1850 zijn er ${B1850p.factories} fabrieken.`),
        opt(`De stad maakt ${fmt(B1850p.output)} ton textiel.`,'Een index heeft geen eenheid zoals ton. Hij zegt alleen hoeveel keer meer of minder dan in 1780.')],correct:0,
      hint:'Index 100 hoort bij 1780. Hoeveel keer past 100 in het getal van 1850?',
      why:`${fmt(B1850p.output)} : 100 ≈ ${fmt(Math.round(B1850p.output/100))}. Een index laat zien hoeveel keer zoveel het is als in het beginjaar.`}]}
];

const onderzoeken = [
  onderzoek({title:'Proef 1: woningbouw',setup:'De doorgetrokken lijnen horen bij een stad met weinig woningbouw. De stippellijnen bij veel woningbouw. Al het andere is gelijk.',
    a:proef.weinigWonen,b:proef.veelWonen,label:'veel woningbouw',graph:'income',
    predict:{prompt:'Voorspel: hoe is het loon na huurdruk bij weinig woningbouw, vergeleken met veel woningbouw?',
      answers:['Lager','Hoger','Even hoog'],correct:0,
      result:`In 1870 is het loon na huurdruk ${W.realWage} bij weinig woningbouw en ${V.realWage} bij veel woningbouw. De huur is ${W.rent} tegen ${V.rent}.`},
    explain:{prompt:'Verklaar: waarom is het loon na huurdruk lager bij weinig woningbouw?',
      answers:[opt('Door het woningtekort stijgt de huur. Er blijft minder loon over.'),
        opt('Het geldloon is lager.',`Kijk naar het geldloon: dat is in beide proeven ${W.wage}. Het verschil zit in de huur.`),
        opt('Er zijn minder fabrieken.','Beide proeven hebben evenveel fabrieken. Alleen de woningbouw verschilt.')],correct:0,
      hint:'Welke lijn loopt het meest uit elkaar tussen de twee proeven?',
      why:'Weinig woningen betekent veel vraag naar huizen. De huur stijgt en drukt het loon.'}}),
  onderzoek({title:'Proef 2: toezicht op fabrieken',setup:'De doorgetrokken lijnen horen bij een fabriekswet met sterk toezicht. De stippellijnen bij weinig toezicht.',
    a:proef.toezicht,b:presets.basis,label:'weinig toezicht',graph:'labour',from:1800,
    predict:{prompt:'Voorspel: wat gebeurt er na 1833 met het aantal kinderen in fabrieken bij sterk toezicht?',
      answers:['Het daalt sterk','Het stijgt','Het blijft gelijk'],correct:0,
      result:`In 1870 werken er ${fmt(T.children)} kinderen in fabrieken bij sterk toezicht, tegen ${fmt(B.children)} bij weinig toezicht.`},
    explain:{prompt:'Verklaar: waarom begint het verschil pas na 1833?',
      answers:[opt('Het model laat toezicht pas werken na de Britse fabriekswet van 1833.'),
        opt('Na 1833 waren er geen kinderen meer in de stad.','Er wonen nog steeds kinderen in de stad. Alleen het werk in fabrieken verandert.'),
        opt('Na 1833 kwamen er minder fabrieken.','Het aantal fabrieken is in beide proeven gelijk.')],correct:0,
      hint:'Zoek bij Historische ijkpunten wat er in 1833 gebeurde.',
      why:'De Factory Act van 1833 verbood werk door kinderen onder 9 in textielfabrieken. Inspecteurs moesten dat controleren.'}}),
  onderzoek({title:'Proef 3: transport',setup:'De doorgetrokken lijn hoort bij een stad die vanaf 1830 een spoorlijn krijgt. De stippellijn bij vervoer met weg en wagen.',
    a:proef.spoor,b:proef.weg,label:'weg en wagen',graph:'production',
    predict:{prompt:'Voorspel: welke stad maakt in 1870 de meeste productie?',answers:['De stad met spoor','De stad met weg en wagen','Allebei evenveel'],correct:0,
      result:`In 1870 is de productie-index ${fmt(S.output)} met spoor en ${fmt(G.output)} met weg en wagen.`},
    explain:{prompt:'Verklaar: hoe verklaart het model het verschil?',
      answers:[opt('Goedkoper en sneller vervoer maakt de fabrieken beter bereikbaar. Ze kunnen meer verkopen en maken.'),
        opt('Met spoor werken er meer mensen in de fabrieken.',`Het aantal fabrieksbanen is in beide proeven ${fmt(S.jobs)}. Het verschil zit in de productie per baan.`),
        opt('De trein maakt zelf textiel.','Een trein vervoert grondstoffen en producten. Hij maakt niets.')],correct:0,
      hint:'Kijk bij Vrij proberen naar de vrachtkostenindex van beide vervoermiddelen.',
      why:'Spoor verlaagt de vrachtkosten. Grondstoffen zoals katoen en kolen komen makkelijker binnen en producten makkelijker weg.'}}),
  onderzoek({title:'Proef 4: machines',setup:'De doorgetrokken lijnen horen bij een stad met veel machines. De stippellijnen bij weinig machines.',
    a:proef.veelMachines,b:proef.weinigMachines,label:'weinig machines',graph:'growth',
    predict:{prompt:'Voorspel: wat gebeurt er met het aantal fabrieksbanen bij veel machines?',answers:['Er zijn minder banen','Er zijn meer banen','Evenveel banen'],correct:0,
      result:`In 1870 zijn er ${fmt(M.jobs)} fabrieksbanen bij veel machines en ${fmt(m.jobs)} bij weinig machines. De productie is wel hoger: ${fmt(M.output)} tegen ${fmt(m.output)}.`},
    explain:{prompt:'Verklaar: hoe kan de productie stijgen terwijl er minder banen zijn?',
      answers:[opt('Met machines maakt één arbeider meer product.'),
        opt('Er zijn meer fabrieken.','Het aantal fabrieken is in beide proeven gelijk. Alleen de machines verschillen.'),
        opt('De arbeiders werken langer.','Het model rekent niet met werktijden. Het verschil komt door de machines.')],correct:0,
      hint:'Mechanisatie betekent: werk met machines in plaats van met de hand.',
      why:'Een spinmachine doet het werk van veel handspinners. De productie per arbeider stijgt; er zijn minder handen nodig.'}}),
  onderzoek({title:'Proef 5: fabrieken bouwen',setup:'De doorgetrokken lijnen horen bij een stad die veel investeert in fabrieken. De stippellijnen bij weinig investeren.',
    a:proef.veelFabrieken,b:proef.weinigFabrieken,label:'weinig investeren',graph:'growth',
    predict:{prompt:'Voorspel: wat gebeurt er met het aantal fabrieksbanen bij veel investeren?',answers:['Er zijn meer banen','Er zijn minder banen','Evenveel banen'],correct:0,
      result:`In 1870 zijn er ${fmt(F.jobs)} fabrieksbanen bij veel investeren en ${fmt(f.jobs)} bij weinig investeren.`},
    explain:{prompt:'Verklaar: waarom trekken er mensen naar een stad met veel fabrieken?',
      answers:[opt('Fabrieken bieden werk. Mensen van het platteland trekken naar de stad.'),
        opt('Op het platteland was geen enkel werk meer.','Op het platteland was nog wel werk, maar de stad bood meer en vaak beter betaald werk.'),
        opt('De stad had betere huizen.','De huizen waren vaak juist slecht en te vol. Werk was de belangrijkste reden.')],correct:0,
      hint:'Wat heb je nodig om geld te verdienen?',
      why:'Mensen trokken naar de stad voor werk. Daardoor groeide het deel van de bevolking dat in de stad woont: urbanisatie.'}}),
  onderzoek({title:'Proef 6: woningnood en kinderarbeid',setup:'De doorgetrokken lijnen horen bij weinig woningbouw. De stippellijnen bij veel woningbouw. Het toezicht is in beide proeven zwak.',
    a:proef.weinigWonen,b:proef.veelWonen,label:'veel woningbouw',graph:'labour',
    predict:{prompt:'Voorspel: heeft woningbouw in dit model invloed op kinderarbeid?',
      answers:['Ja: bij weinig woningen werken meer kinderen','Nee, er is geen verband','Ja: bij weinig woningen werken minder kinderen'],correct:0,
      result:`In 1870 werken er ${fmt(W.children)} kinderen in fabrieken bij weinig woningbouw en ${fmt(V.children)} bij veel woningbouw.`},
    explain:{prompt:'Verklaar: hoe legt het model dit verband?',
      answers:[opt('Bij een woningtekort is de huur hoog. Gezinnen hebben dan extra inkomen nodig, ook van kinderen.'),
        opt('Kinderen bouwen de nieuwe huizen.','In het model werken kinderen in fabrieken, niet in de bouw.'),
        opt('Er zijn meer fabrieken.','Beide proeven hebben evenveel fabrieken.')],correct:0,
      hint:'Denk aan het huishoudgeld van een arbeidersgezin.',
      why:'Armoede en kinderarbeid hingen samen. Dat hoort bij de sociale kwestie: de slechte leef- en werkomstandigheden van arbeiders.'}})
];

const tijd = [
  onderzoek({title:'Spoor vóór 1830?',setup:'De doorgetrokken lijn hoort bij een stad die al in 1780 voor spoor kiest. De stippellijn bij kanaalvaart.',
    a:proef.spoor,b:presets.basis,label:'kanaalvaart',graph:'production',from:1800,to:1850,
    predict:{prompt:'Voorspel: wat zie je vóór 1830?',answers:['Geen verschil met kanaalvaart','Meer productie met spoor','Minder productie met spoor'],correct:0,
      result:`Tot 1830 lopen de lijnen gelijk (in 1825: ${fmt(S1825.output)}). In 1850 is de productie ${fmt(S1850.output)} met spoor en ${fmt(B1850.output)} met kanaalvaart.`},
    explain:{prompt:'Verklaar: waarom is er vóór 1830 geen verschil?',
      answers:[opt('De eerste spoorlijn voor goederen en reizigers, Liverpool–Manchester, ging pas in 1830 open.'),
        opt('Treinen waren vóór 1830 te langzaam.','Het probleem was niet de snelheid: er was nog geen spoorlijn.'),
        opt('Het model heeft een fout.','Het model doet dit expres. Het volgt de geschiedenis.')],correct:0,
      hint:'Zoek bij Historische ijkpunten wanneer de spoorlijn openging.',
      why:'Het model laat het spoor pas werken vanaf 1830. Tot dan rekent het met kanaalvaart.'}}),
  onderzoek({title:'Spoor naar Enschede',setup:'De doorgetrokken lijn hoort bij Enschede als de stad voor spoor kiest. De stippellijn bij Enschede zonder spoor. Al het andere is gelijk.',
    a:proef.twenteSpoor,b:twente,label:'zonder spoor',graph:'production',from:1840,to:1890,
    predict:{prompt:'Voorspel: vanaf wanneer maakt Enschede met spoor meer productie dan zonder spoor?',
      answers:['Pas na 1866','Al na 1830, net als in Groot-Brittannië','Nooit: spoor maakt niets uit'],correct:0,
      result:`In 1860 is de productie in beide proeven ${fmt(ES1860.output)}. In 1890 is het ${fmt(ES1890.output)} met spoor en ${fmt(ER1890.output)} zonder spoor.`},
    explain:{prompt:'Verklaar: waarom helpt spoor Enschede pas zo laat?',
      answers:[opt('De spoorlijn naar Enschede ging pas in 1866 open.'),
        opt('Treinen konden in Nederland niet rijden.','In Nederland reed al in 1839 een trein, tussen Amsterdam en Haarlem. Twente kreeg pas later spoor.'),
        opt('Enschede had geen fabrieken.',`Enschede had wel fabrieken, in 1860 al ${ER1860.factories} in het model. Het spoor ontbrak.`)],correct:0,
      hint:'Zoek bij Vrij proberen onder Historische ijkpunten het spoor naar Enschede.',
      why:'De lijn Zutphen–Hengelo–Enschede opende in 1866. Kolen en katoen kwamen daarna goedkoper binnen. Ook dit hoort bij de late industrialisatie van Nederland.'}}),
  {title:'Hoeveel procent woont in de stad?',setup:`In 1830 telt het model ${fmt(C1830.population)} inwoners in de stad en ${fmt(C1830.rural)} op het platteland eromheen.`,
    state:at(1830,presets.basis,'city'),
    steps:[
      {kind:'getal',hulp:true,prompt:'Stap 1. Hoeveel mensen wonen er in totaal in stad en platteland?',unit:'mensen',answer:C1830.population+C1830.rural,
        hint:'Tel de twee getallen bij elkaar op.',mis:'Tel de inwoners van de stad en van het platteland bij elkaar op.',why:`${fmt(C1830.population)} + ${fmt(C1830.rural)} = ${fmt(C1830.population+C1830.rural)}.`},
      {kind:'getal',prompt:'Hoeveel procent van alle mensen woont in de stad? Rond af op een heel getal.',unit:'%',answer:stadsdeel,tol:1,
        typical:[[Math.round(C1830.population/C1830.rural*100),'Je deelde door het platteland. Deel door het totaal van stad en platteland.'],[100-stadsdeel,'Dit is het deel dat op het platteland woont.']],
        hint:'Deel de inwoners van de stad door het totaal. Vermenigvuldig met 100.',mis:'Deel de inwoners van de stad door het totaal en vermenigvuldig met 100.',
        why:`${fmt(C1830.population)} : ${fmt(C1830.population+C1830.rural)} × 100 ≈ ${stadsdeel}%. In 1780 was dat nog 37%. Die groei heet urbanisatie.`}]},
  {title:'Een wet tegen kinderarbeid',setup:'Lees het bronfragment over de Britse fabriekswet.',state:at(1840,proef.toezicht,'chart','labour',presets.basis,'weinig toezicht'),
    source:{text:'Kinderen onder de 9 jaar mogen niet in textielfabrieken werken. Kinderen van 9 tot 13 jaar werken hoogstens 9 uur per dag. Inspecteurs controleren dat.',
      cite:'In eigen woorden, naar UK Parliament: The 1833 Factory Act.'},
    steps:[{kind:'keuze',prompt:'Wat kun je met deze wetstekst níet bewijzen?',
      answers:[opt('Dat alle fabrieken zich aan de wet hielden.'),
        opt('Dat er in 1833 een regel kwam voor kinderarbeid.','Dat staat juist in de wet. Dat kun je dus wel bewijzen.'),
        opt('Dat er inspecteurs moesten komen.','De wet noemt de inspecteurs. Dat kun je dus wel bewijzen.')],correct:0,
      hint:'Een wet zegt wat moet. Zegt hij ook wat er echt gebeurde?',
      why:'Een wet laat de regel zien. Of fabrieken zich eraan hielden, lees je in andere bronnen.'}],
    extra:[{kind:'keuze',prompt:'Welke bron helpt het best om te onderzoeken hoe de wet in de praktijk werkte?',
      answers:[opt('Verslagen van de fabrieksinspecteurs.'),opt('Een tweede exemplaar van de wetstekst.','Dezelfde wet vertelt niets nieuws over de praktijk.'),
        opt('Een modelgrafiek uit dit lab.','Het model is geen historische bron. Het rekent met eigen regels.')],correct:0,
      hint:'Wie ging er kijken in de fabrieken?',why:'Inspecteurs schreven op wat ze zagen. Er waren er in het begin maar vier voor het hele land; dat maakt hun verslagen ook beperkt.'}]},
  {title:'Een Nederlandse wet',setup:'Nederland kreeg later dan Groot-Brittannië wetten tegen kinderarbeid.',state:at(1880,presets.basis,'city'),
    steps:[{kind:'keuze',prompt:'Welke Nederlandse wet verbood in 1874 veel fabrieksarbeid door kinderen onder de twaalf?',
      answers:[opt('Het Kinderwetje van Van Houten'),opt('De Factory Act','De Factory Act is een Britse wet uit 1833.'),
        opt('De Leerplichtwet','De Leerplichtwet kwam in 1900 en ging over naar school gaan.')],correct:0,
      hint:'De wet is genoemd naar het Kamerlid dat hem voorstelde.',
      why:'Het Kinderwetje van Samuel van Houten (1874) verbood fabrieksarbeid onder de twaalf. Werk op het land en in huis bleef toegestaan.'}]},
  {title:'IJkpunten op volgorde',setup:'Je ziet vijf ijkpunten uit de tijd van de industriële revolutie.',state:at(1900,presets.spoor,'chart','production'),
    steps:[{kind:'volgorde',prompt:'Zet de gebeurtenissen op volgorde van vroeg naar laat.',
      items:['Spinmachines veranderen de Britse textielindustrie','Spoorlijn Liverpool–Manchester opent','Britse Factory Act','Kinderwetje van Van Houten','Nederlandse Leerplichtwet'],
      ends:'Bovenaan staat de vroegste gebeurtenis.',reversed:'Je hebt de volgorde omgedraaid. Zet de vroegste bovenaan.',
      mis:'Kijk bij Vrij proberen onder Historische ijkpunten naar de jaartallen.',hint:'De jaartallen zijn: eind 18e eeuw, 1830, 1833, 1874 en 1900.',
      why:'Eerst machines (eind 18e eeuw), dan spoor (1830), dan de Britse wet (1833), daarna de Nederlandse wetten (1874 en 1900).'}]}
];

const model = [
  {title:'Wat bewijst de simulatie?',setup:'Bekijk twee productielijnen. Alleen het transport verschilt.',
    state:at(1865,presets.spoor,'chart','production',proef.weg,'weg en wagen'),
    steps:[{kind:'keuze',prompt:'Wat laat de simulatie zien?',
      answers:[opt('Welk effect de rekenregels van het model aan transport geven.'),
        opt('Dat elke echte stad even snel groeide.','Het model is één fictieve stad. Echte steden verschilden sterk.'),
        opt('De precieze productie van Manchester.','De lijnen zijn modelwaarden, geen metingen uit Manchester.')],correct:0,
      hint:'De lijnen bestaan uit modelwaarden.',
      why:'Een model laat gevolgen van aannames zien. Voor een uitspraak over Manchester heb je historische cijfers nodig.'}],
    extra:[{kind:'keuze',prompt:'Kies de sterkste aanvullende bron om het verband rond Manchester te onderzoeken.',
      answers:[opt('Vracht- en productiecijfers van vóór en na de opening van de spoorlijn.'),
        opt('Eén moderne foto van een stoomtrein.','Een moderne foto zegt niets over vracht of productie in de 19e eeuw.'),
        opt('Een modelgrafiek van een ander lab.','Een ander model is ook geen historische meting.')],correct:0,
      hint:'Je zoekt historische metingen op meerdere momenten.',
      why:'Met cijfers over vracht én productie kun je verbanden toetsen. Andere ontwikkelingen blijven een mogelijke verklaring.'}]},
  {title:'Banen meten',setup:'Twee proeven verschillen alleen in mechanisatie. Je wilt weten of meer productie ook meer banen geeft.',
    state:at(1870,proef.veelMachines,'chart','production',proef.weinigMachines,'weinig machines'),
    alternate:{label:'Bekijk ook de fabrieksbanen',state:at(1870,proef.veelMachines,'chart','growth',proef.weinigMachines,'weinig machines')},
    steps:[{kind:'keuze',prompt:'Welke meting heb je daarvoor nodig?',
      answers:[opt('Het aantal fabrieksbanen in beide proeven.'),
        opt('Alleen de titel van de grafiek.','De titel vertelt niets over banen.'),
        opt('Alleen de productie in 1780.','In 1780 zijn beide proeven nog gelijk. En productie is iets anders dan banen.')],correct:0,
      hint:'Productie en werkgelegenheid zijn twee verschillende dingen.',
      why:`De banenreeks laat zien dat er bij veel machines juist minder banen zijn: ${fmt(M.jobs)} tegen ${fmt(m.jobs)}.`}]},
  {title:'Een Britse stad, een Nederlandse vraag',setup:'Het model lijkt op een Britse textielstad. In Nederland begon de industrialisatie later, vooral na 1850, bijvoorbeeld in Twente en Tilburg.',
    state:at(1850,presets.basis,'city'),
    steps:[{kind:'keuze',prompt:'Wat moet je doen voordat je het model gebruikt om iets over Twente te zeggen?',
      answers:[opt('Controleren of de startjaren en aannames ook voor Twente kloppen.'),
        opt('Niets: alle steden groeiden hetzelfde.','Steden verschilden in tijd en tempo. Nederland industrialiseerde later dan Groot-Brittannië.'),
        opt('Alleen het jaartal 1780 veranderen.','Ook andere aannames, zoals het spoor vanaf 1830, horen bij Groot-Brittannië.')],correct:0,
      hint:'Het model is gemaakt met Britse ijkpunten.',
      why:'Een model geldt alleen als de aannames passen. In Nederland reed de eerste trein pas in 1839 en groeide de industrie vooral na 1850.'}]},
  onderzoek({title:'Een wet zonder controle',setup:'Je kijkt naar Enschede. De doorgetrokken lijnen horen bij een strenge wet tegen kinderarbeid. De stippellijnen bij weinig toezicht.',
    a:proef.twenteWet,b:twente,label:'weinig toezicht',graph:'labour',from:1860,to:1900,
    predict:{prompt:'Voorspel: wat gebeurt er na het Kinderwetje van 1874 met de kinderarbeid bij een strenge wet?',
      answers:['Ze daalt eerst een beetje, en pas na 1890 sterk','Ze daalt meteen naar bijna nul','Er verandert niets'],correct:0,
      result:`In 1880 werken er ${fmt(EW1880.children)} kinderen in fabrieken met de wet en ${fmt(EZ1880.children)} zonder. In 1895 is dat ${fmt(EW1895.children)} tegen ${fmt(EZ1895.children)}.`},
    explain:{prompt:'Verklaar: waarom daalt de kinderarbeid pas na 1890 sterk?',
      answers:[opt('Pas vanaf 1890 controleerde een arbeidsinspectie of fabrieken zich aan de wet hielden.'),
        opt('Na 1890 waren er geen fabrieken meer.','Er zijn na 1890 juist meer fabrieken. Kijk naar wat er met het toezicht gebeurde.'),
        opt('Het Kinderwetje gold pas vanaf 1890.','Het Kinderwetje gold al vanaf 1874. Maar niemand controleerde het.')],correct:0,
      hint:'Een wet werkt beter als iemand controleert. Zoek bij Historische ijkpunten wat er in 1889 en 1890 gebeurde.',
      why:'Het Kinderwetje had geen inspecteurs. Veel fabrieken bleven kinderen inzetten. De Arbeidswet van 1889 bracht in 1890 een arbeidsinspectie.'}}),
  {title:'Kinderen in een Enschedese spinnerij',setup:'Lees de bron. Reken uit hoe groot het deel jonge arbeiders was.',state:at(1855,twente,'city'),
    source:{text:`In 1854 werkten bij de Enschedese katoenspinnerij ${eks.mannen} mannen, ${eks.vrouwen} vrouwen, ${eks.jongens} jongens en ${eks.meisjes} meisjes.`,
      cite:'Naar het Monumenten Inventarisatie Project (MIP) Overijssel, beschrijving Enschede.'},
    steps:[
      {kind:'getal',hulp:true,prompt:'Stap 1. Hoeveel mensen werkten er in totaal?',unit:'mensen',answer:eksTotaal,
        typical:[[eks.jongens+eks.meisjes,'Dit zijn alleen de jongens en meisjes. Tel ook de mannen en vrouwen mee.']],
        hint:'Tel de vier getallen bij elkaar op.',mis:'Tel mannen, vrouwen, jongens en meisjes bij elkaar op.',why:`${eks.mannen} + ${eks.vrouwen} + ${eks.jongens} + ${eks.meisjes} = ${eksTotaal}.`},
      {kind:'getal',prompt:'Hoeveel procent van alle arbeiders waren jongens en meisjes? Rond af op een heel getal.',unit:'%',answer:eksJong,tol:1,
        typical:[[Math.round(eks.jongens/eksTotaal*100),'Je telde alleen de jongens. Tel de meisjes erbij.'],
          [Math.round((eks.jongens+eks.meisjes)/(eks.mannen+eks.vrouwen)*100),'Je deelde door de volwassenen. Deel door het totaal.']],
        hint:`Deel ${eks.jongens+eks.meisjes} door ${eksTotaal}. Vermenigvuldig met 100.`,mis:'Deel het aantal jongens en meisjes door het totaal en vermenigvuldig met 100.',
        why:`${eks.jongens+eks.meisjes} : ${eksTotaal} × 100 ≈ ${eksJong}%. Bijna twee op de drie arbeiders waren jong.`}],
    extra:[{kind:'keuze',prompt:'Kun je met deze bron zeggen hoeveel kinderen jonger dan twaalf waren?',
      answers:[opt('Nee. De bron noemt jongens en meisjes, maar geen leeftijden.'),
        opt('Ja, alle jongens en meisjes waren jonger dan twaalf.','De bron geeft geen leeftijden. Ook tieners heetten jongens en meisjes.'),
        opt('Ja, want het Kinderwetje gold al in 1854.','Het Kinderwetje kwam pas in 1874.')],correct:0,
      hint:'Staat er ergens een leeftijd in de bron?',
      why:'Een telling per groep is nuttig, maar je weet de leeftijden niet. Daarom rekent het model voorzichtig met 30% kinderen.'}]},
  {title:'Wat zit er niet in het model?',setup:'Het model verklaart kinderarbeid met fabrieksbanen, woningnood en toezicht.',state:at(1850,presets.basis,'chart','labour'),
    steps:[{kind:'keuze',prompt:'Welke oorzaak van kinderarbeid zit níet in dit model?',
      answers:[opt('Hoge voedselprijzen of ziekte in het gezin.'),
        opt('Woningnood en hoge huur.','Die zit er wel in: bij een woningtekort werken er in het model meer kinderen.'),
        opt('Toezicht op de wet.','Dat zit er wel in: kies bij Vrij proberen een fabriekswet met toezicht.')],correct:0,
      hint:'Lees bij Voor de docent of in de Uitleg welke aannames het model maakt.',
      why:'Het model laat voedselprijzen, ziekte en huishoudgrootte weg. Een echte historicus zoekt daarvoor andere bronnen, zoals verslagen van artsen of armenzorg.'}]}
];

export const levels = [
  {id:'lezen',title:'Grafiek en stad lezen',text:'Lees de grafiek en het stadsbeeld. Wat zie je?',tasks:lezen},
  {id:'onderzoek',title:'Onderzoeken',text:'Voorspel, laat het model lopen en verklaar wat je ziet.',tasks:onderzoeken},
  {id:'tijd',title:'Tijd en wetten',text:'Wanneer gebeurde wat? Reken in stappen en lees een wetstekst.',tasks:tijd},
  {id:'model',title:'Model en werkelijkheid',text:'Wat kan een model wel bewijzen, en wat niet?',tasks:model}
];

export const lessons = [
  {id:'ir-machines',short:'Machines',title:'Werken met machines',text:`Rond 1780 kwamen er in Groot-Brittannië spinmachines. Die deden het werk van veel handspinners. Machines kwamen samen in een <strong>fabriek</strong>.
      <span class="bronvergelijking"><span class="bronkaart"><strong>Model</strong><br>Stel: we vergelijken kinderarbeid met weinig en veel fabriekstoezicht. In 1870 geeft het model bij veel toezicht ${fmt(T.children)} kinderen in fabrieken, bij weinig toezicht ${fmt(B.children)}. Dat laat zien wat volgens de rekenregels kan veranderen, niet wat er echt is gemeten.</span>
      <span class="bronkaart"><strong>Historische bron</strong><br>In de Britse fabriekswet van 1833 stond dat kinderen onder negen jaar niet in textielfabrieken mochten werken. Er kwamen inspecteurs. Dit is een samenvatting van de wet, naar <a href="https://www.parliament.uk/about/living-heritage/transformingsociety/livinglearning/19thcentury/overview/factoryact/">UK Parliament</a>. Een wet vertelt welke regels zijn opgeschreven, niet of iedereen zich eraan hield.</span></span>
      <span class="broncontrole"><strong>Controle:</strong> Welke bron heb je nodig om te weten of de wet in de praktijk werkte? Bijvoorbeeld inspectieverslagen en historische tellingen, niet alleen de modelgrafiek.</span>`,
    look:'Je ziet een reconstructie van de Britse stad in 1800. Vroege spinmachines werden ook door waterkracht aangedreven; het stadsbeeld is geen archieffoto.',
    term:['Mechanisatie','werk dat eerst met de hand ging, gaat nu met machines.'],state:at(1800,presets.basis,'city')},
  {id:'ir-urbanisatie',short:'Urbanisatie',title:'Fabrieken trekken mensen aan',text:'Fabrieken bieden werk. Mensen van het platteland trekken naar de stad. Het deel van de mensen dat in de stad woont, groeit.',
    look:'De lijn van de inwoners stijgt snel. De fabrieksbanen groeien mee.',
    term:['Urbanisatie','het deel van de bevolking dat in steden woont, wordt groter.'],state:at(1850,presets.spoor,'chart','growth'),
    advanced:'Migratie is in dit model verhuizen uit het ommeland. Natuurlijke groei staat er los van.'},
  {id:'ir-woningnood',short:'Woningnood',title:'Te weinig huizen',text:'De stad groeit sneller dan er huizen bij komen. Gezinnen wonen dan met te veel mensen in één huis of kelder. Dat heet <strong>overbewoning</strong>.',
    look:'Bij elk huis staan poppetjes. Bij weinig woningbouw zijn het er veel meer dan er passen.',
    term:['Overbewoning','er wonen meer mensen in een huis dan er ruimte is.'],state:at(1870,proef.weinigWonen,'city')},
  {id:'ir-loon',short:'Loon en huur',title:'Meer loon, toch armer?',text:'Het <strong>geldloon</strong> stijgt in de groeiende stad. Maar door de woningnood stijgt de huur ook. Wat je overhoudt, heet hier het loon na huurdruk.',
    look:'De doorgetrokken lijnen horen bij weinig woningbouw, de stippellijnen bij veel woningbouw. Het geldloon is gelijk; de huur niet.',
    term:['Koopkracht','wat je echt kunt kopen van je loon, na vaste lasten zoals huur.'],state:at(1870,proef.weinigWonen,'chart','income',proef.veelWonen,'veel woningbouw'),
    advanced:'Een woonplek is in dit model een vijfde woning. Echte huishoudens verschilden in grootte.'},
  {id:'ir-kinderarbeid',short:'Kinderarbeid',title:'Kinderen in de fabriek',text:'Veel arbeidersgezinnen hadden het loon van hun kinderen nodig. Kinderen werkten lange dagen in fabrieken. De slechte leef- en werkomstandigheden van arbeiders heten de <strong>sociale kwestie</strong>.',
    look:'De kleine poppetjes bij de fabrieken zijn kinderen. Het aantal groeit mee met de fabrieken. Vergelijk met de echte foto onder Feiten en berekeningen: kinderarbeid in de VS in 1908.',
    term:['Sociale kwestie','de vraag hoe je de armoede en slechte omstandigheden van arbeiders oplost.'],state:at(1830,presets.basis,'city')},
  {id:'ir-wetten',short:'Wetten',title:'Wetten tegen kinderarbeid',text:'In 1833 kwam in Groot-Brittannië de <strong>Factory Act</strong>: geen kinderen onder 9 in textielfabrieken. Nederland volgde in 1874 met het <strong>Kinderwetje van Van Houten</strong>: geen fabriekswerk onder 12.',
    look:'De doorgetrokken lijn toont een stad met sterk toezicht. Na 1833 daalt de kinderarbeid. De stippellijn toont weinig toezicht.',
    term:['Toezicht','controle of mensen zich aan de wet houden, bijvoorbeeld door inspecteurs.'],state:at(1870,proef.toezicht,'chart','labour',presets.basis,'weinig toezicht'),
    advanced:'Inspectieverslagen laten zien waarom een wet en de praktijk uit elkaar liepen.'},
  {id:'ir-transport',short:'Transport',title:'Kanaal en spoor',text:'Fabrieken hadden kolen en katoen nodig, en moesten hun producten verkopen. Eerst ging dat over kanalen. In 1830 opende de spoorlijn Liverpool–Manchester. Vervoer werd goedkoper en sneller.',
    look:'De doorgetrokken lijn toont een stad met spoor, de stippellijn met weg en wagen. Met spoor groeit de productie sneller.',
    term:['Spoorlijn','een weg met rails waarover treinen met een stoomlocomotief rijden.'],state:at(1870,proef.spoor,'chart','production',proef.weg,'weg en wagen'),
    advanced:'In Nederland reed de eerste trein in 1839 (Amsterdam–Haarlem). De industrie groeide hier vooral na 1850, bijvoorbeeld in Twente en Tilburg.'},
  {id:'ir-twente',short:'Twente',title:'Nederland komt later: Enschede',text:'In Twente werkten lang veel wevers thuis. Dat heet <strong>huisnijverheid</strong>. De eerste stoomspinnerij kwam in 1830. Fabrieken groeiden vooral na 1850. Spoor kwam in 1866. Het Kinderwetje van 1874 had geen controleurs; pas vanaf 1890 was er een arbeidsinspectie.',
    look:`De doorgetrokken lijnen horen bij Enschede, de stippellijnen bij de Britse stad. In 1870 heeft Enschede ${fmt(E1870.jobs)} fabrieksbanen, de Britse stad ${fmt(B1870.jobs)}.`,
    term:['Huisnijverheid','werk dat mensen thuis doen, zoals weven aan een eigen weefgetouw.'],state:at(1870,twente,'chart','growth',presets.basis,'Britse stad'),
    advanced:'Kies bij Vrij proberen de stad Enschede. Bewaar een proef met de Britse stad en vergelijk.'}
];
