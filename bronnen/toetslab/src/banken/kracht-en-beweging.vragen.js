/* Vragenbank: Kracht en beweging (natuurkunde)
   Eigen vragen, gemaakt naar de leerdoelen van het hoofdstuk over kracht en beweging voor vmbo-TL.
   Deze eerste versie bevat veiligheid in het verkeer; voortstuwen en tegenwerken, nettokracht,
   traagheid, F = m · a, arbeid en energie volgen. Velden: zie banken/LEESMIJ.txt. */
(function(){
const VL=['../natuurkunde/verkeerslab.html','Oefen dit in het Verkeerslab'];
TOETSLAB.add({
 foutsoorten:{
  veilig:{t:'Je denkt dat alleen het maximum op het bord bepaalt hoe hard je mag',tip:'Een veilige snelheid hangt ook af van het soort weg, het andere verkeer en de omstandigheden. Je moet altijd kunnen stoppen binnen de afstand die je kunt overzien.'},
  botsing:{t:'Je denkt dat een stevige auto die niet vervormt veiliger is',tip:'Als de voorkant vervormt, rem je af over een grotere afstand en in een langere tijd. De vertraging en de kracht worden kleiner. Alleen de kooi om de inzittenden moet stevig blijven.'},
 },
 id:'kracht-en-beweging', vak:'natuurkunde', titel:'Kracht en beweging', jaren:[4], niveaus:['vmbo-gt'],
 omschrijving:'Veiligheid in het verkeer: veilige snelheid, afstand houden, APK, kooiconstructie, kreukelzone, gordel en airbag.',
 leerdoelen:[
  {id:'veiligheid',t:'Je kunt uitleggen wat een veilige snelheid is, waarom je twee seconden afstand houdt en hoe de APK, de kooiconstructie, de kreukelzone, de gordel en de airbag de veiligheid vergroten.',lab:VL},
 ],
 vragen:[
 {id:'kb01',rtti:'R',ld:'veiligheid',type:'mm',q:'Welke drie dingen spelen een rol bij het kiezen van een veilige snelheid?',opts:['het soort weg','het overige verkeer','bijzondere omstandigheden zoals mist of gladheid','de kleur van de auto','het merk van de banden'],a:[0,1,2],ftag:'veilig',uitleg:'Een veilige snelheid hangt af van het soort weg, het overige verkeer en eventuele bijzondere omstandigheden.'},
 {id:'kb02',rtti:'R',ld:'veiligheid',type:'mc',q:'Wat zegt de tweesecondenregel?',opts:['Tussen het moment dat je voorligger een vast punt passeert en het moment dat jij dat doet, zitten minstens twee seconden.','Je remt altijd twee seconden voordat je stopt.','Je kijkt om de twee seconden in je spiegel.','Je reactietijd is twee seconden.'],a:0,uitleg:'Kies een vast punt langs de weg. Tel vanaf het moment dat je voorligger het passeert. Ben je er pas na twee seconden, dan houd je genoeg afstand.'},
 {id:'kb03',rtti:'T1',ld:'veiligheid',type:'getal',q:'Je rijdt 108 km/h. Hoeveel meter afstand houd je minstens volgens de tweesecondenregel?',a:60,tol:.05,eenheid:'m',fouten:[[216,'Je hebt met km/h gerekend. 108 km/h = 30 m/s.']],uitleg:'108 km/h = 30 m/s. In 2 s rijd je 30 × 2 = 60 m.'},
 {id:'kb04',rtti:'T2',ld:'veiligheid',type:'mc',q:'Je rijdt 72 km/h en je voorligger rijdt 25 m voor je. Houd je je aan de tweesecondenregel?',opts:['Nee, het is maar 1,25 s.','Ja, het is 2,5 s.','Ja, 25 m is altijd genoeg.','Dat hangt af van de remmen.'],a:0,uitleg:'72 km/h = 20 m/s. 25 m / 20 m/s = 1,25 s. Dat is minder dan twee seconden.'},
 {id:'kb05',rtti:'R',ld:'veiligheid',type:'mc',q:'Bij de APK meet de garage de remvertraging. Hoe groot moet die bij een moderne auto minstens zijn?',opts:['5,8 m/s²','2,0 m/s²','9,8 m/s²','58 m/s²'],a:0,uitleg:'De remvertraging van moderne auto’s moet minstens 5,8 m/s² zijn.'},
 {id:'kb06',rtti:'T1',ld:'veiligheid',type:'mc',q:'Een auto remt bij de APK in 2,5 s af van 50 km/h tot stilstand. Wordt de auto goedgekeurd?',opts:['Nee: de remvertraging is 5,6 m/s². Dat is minder dan 5,8 m/s².','Ja: de remvertraging is 20 m/s².','Ja: bij 50 km/h is elke remvertraging goed.'],a:0,uitleg:'50 km/h = 13,9 m/s. a = 13,9 / 2,5 = 5,6 m/s². Dat is minder dan 5,8 m/s²: afgekeurd.'},
 {id:'kb07',rtti:'R',ld:'veiligheid',type:'koppel',q:'Koppel het onderdeel van de auto aan wat het doet.',paren:[['kooiconstructie','vormt een stevige schil om de inzittenden'],['kreukelzone','vervormt en maakt de remweg bij een botsing langer'],['veiligheidsgordel','houdt je tegen, zodat je met de auto mee afremt'],['airbag','vangt je hoofd op en verdeelt de kracht']],uitleg:'De kooi blijft heel. De kreukelzones vervormen juist. Gordel en airbag laten je zo geleidelijk mogelijk afremmen.'},
 {id:'kb08',rtti:'T2',ld:'veiligheid',type:'mc',q:'Waarom is een auto met een kreukelzone veiliger dan een auto die bij een botsing helemaal niet vervormt?',opts:['De afremafstand wordt langer, waardoor de vertraging en de kracht op de inzittenden kleiner worden.','De auto wordt er sneller door.','De auto botst dan minder vaak.','De kreukelzone maakt de auto zwaarder.'],a:0,ftag:{3:'botsing',1:'botsing'},uitleg:'Hoe langer de afremafstand, hoe kleiner de vertraging. Met F = m · a wordt dan ook de kracht kleiner.'},
 {id:'kb09',rtti:'I',ld:'veiligheid',type:'open',p:2,q:'Iemand zegt: "Ik rijd maar een klein stukje, dus een gordel is niet nodig." Leg uit wat er bij een botsing gebeurt zonder gordel.',model:'Zonder gordel beweegt je lichaam met de oude snelheid door (traagheid) als de auto plotseling stopt. Je klapt dan tegen het stuur of de voorruit en remt af over een heel korte afstand: de kracht op je lichaam is heel groot.',punten:[['je lichaam beweegt door / schiet naar voren',1],['je remt af over een heel korte afstand, dus een grote kracht',1]],ftag:'botsing'},
 {id:'kb10',rtti:'T2',ld:'veiligheid',type:'jo',q:'Juist of onjuist?',rij:[['In mist moet je zo langzaam rijden dat je kunt stoppen binnen de afstand die je kunt zien.',true],['Bij de APK worden ook de banden gecontroleerd.',true],['Een airbag werkt het best zonder gordel.',false],['Een veilige snelheid is altijd gelijk aan het maximum op het bord.',false]],p:2,ftag:'veilig'},
 ]
});
})();
