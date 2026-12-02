/* Vragenbank: Ontleden en aantonen (scheikunde)
   Eigen vragen bij het lab Ontleden en aantonen (scheikunde/ontleden/): chemische reactie en
   reactieverschijnselen, ontleding of verbranding, organische stoffen, thermolyse, fotolyse en
   elektrolyse, ontleedbare en niet-ontleedbare stoffen, dynamiet, groene waterstof, aluminium,
   verbrandingsproducten voorspellen en aantoningsreacties.
   Velden: zie banken/LEESMIJ.txt. Geen hoofdstuknummers en geen tekst uit de methode. */
(function(){
const LAB=['../scheikunde/ontleden/index.html?tab=uitleg','Oefen dit bij Ontleden en aantonen'];

TOETSLAB.add({
 id:'ontleden', vak:'scheikunde', titel:'Ontleden en aantonen', jaren:[3], niveaus:['vmbo-gt'],
 omschrijving:'Reacties en reactieverschijnselen, ontleden met warmte, licht of stroom, ontleedbare stoffen, toepassingen, verbrandingsproducten en aantoningsreacties.',
 foutsoorten:{
  zuurstof:{t:'Je haalt ontleding en verbranding door elkaar',tip:'Staat er zuurstof voor de pijl, dan is het een verbranding. Bij een ontleding valt één stof uiteen.'},
  element:{t:'Je ziet een element aan voor een verbinding (of andersom)',tip:'Tel de hoofdletters: één atoomsoort is een element en niet-ontleedbaar. Co is kobalt, CO is koolstofmonoxide.'},
 },
 leerdoelen:[
  {id:'reactie',t:'Je kunt beschrijven dat bij een chemische reactie de beginstoffen verdwijnen en er nieuwe stoffen ontstaan.',lab:LAB},
  {id:'verschijnsel',t:'Je kunt de zeven reactieverschijnselen benoemen.',lab:LAB},
  {id:'ontlverbr',t:'Je kunt aan een reactieschema zien of het een ontleding of een verbranding is, en weet dat een verbranding zuurstof nodig heeft.',lab:LAB},
  {id:'organisch',t:'Je kunt het reactieschema van de ontleding van een organische stof noteren.',lab:LAB},
  {id:'lyse',t:'Je kunt thermolyse, fotolyse en elektrolyse noemen, de soort energie aangeven en voorbeelden geven.',lab:LAB},
  {id:'ontleedbaar',t:'Je kunt zuivere stoffen indelen in ontleedbare en niet-ontleedbare stoffen, ook aan de hand van de formule.',lab:LAB},
  {id:'dynamiet',t:'Je kunt de werkzame stof in dynamiet noemen en uitleggen waarom nitroglycerine een grote explosieve kracht heeft.',lab:LAB},
  {id:'waterstof',t:'Je kunt uitleggen hoe je op een duurzame manier waterstof kunt produceren.',lab:LAB},
  {id:'aluminium',t:'Je kunt uitleggen hoe bauxiet wordt omgezet in aluminium.',lab:LAB},
  {id:'producten',t:'Je kunt aan de formule van een brandstof voorspellen welke verbrandingsproducten ontstaan.',lab:LAB},
  {id:'aantonengas',t:'Je kunt zuurstof en waterstof aantonen met aantoningsreacties.',lab:LAB},
  {id:'reagens',t:'Je kunt koolstofdioxide en water aantonen met een reagens.',lab:LAB},
 ],
 vragen:[
 /* ---------- reactie ---------- */
 {id:'on01',rtti:'R',ld:'reactie',type:'mc',q:'Wat gebeurt er bij een chemische reactie?',opts:['De beginstoffen verdwijnen en er ontstaan nieuwe stoffen.','Een stof verandert van fase.','Een stof lost op.','Twee stoffen worden gemengd.'],a:0,uitleg:'Nieuwe stoffen hebben andere stofeigenschappen.'},
 {id:'on02',rtti:'T1',ld:'reactie',type:'mm',q:'Bij welke veranderingen treedt een chemische reactie op? Kies alle goede antwoorden.',opts:['Brood brandt aan in de rooster.','Hout verbrandt in een kampvuur.','IJs smelt in de zon.','Suiker lost op in thee.'],a:[0,1],uitleg:'Smelten en oplossen zijn geen reacties: er ontstaat geen nieuwe stof.'},
 {id:'on03',rtti:'T1',ld:'reactie',type:'mc',q:'Je verhit hout in een reageerbuis. Er blijft een zwarte stof over. Welke stof is dat?',opts:['koolstof','hout','as van zuurstof','water'],a:0,uitleg:'Het hout is ontleed in onder andere koolstof.'},
 {id:'on04',rtti:'T2',ld:'reactie',type:'mc',q:'Water koken in een pan. Waarom is dat geen chemische reactie?',opts:['Waterdamp is nog steeds water: er ontstaat geen nieuwe stof.','Omdat er warmte nodig is.','Omdat er gas ontstaat.','Omdat water een element is.'],a:0,uitleg:'Koken is een faseovergang.'},

 /* ---------- verschijnsel ---------- */
 {id:'on05',rtti:'R',ld:'verschijnsel',type:'mm',q:'Welke zijn reactieverschijnselen? Kies alle goede antwoorden.',opts:['verandering van kleur','licht','rook','de stof wordt zwaarder'],a:[0,1,2],uitleg:'De zeven reactieverschijnselen: kleur, geur, smaak, warmte, rook, vlammen en licht.'},
 {id:'on06',rtti:'R',ld:'verschijnsel',type:'getal',q:'Hoeveel reactieverschijnselen zijn er in de leerstof?',a:7,tol:0,uitleg:'Kleur, geur, smaak, warmte, rook, vlammen en licht.'},
 {id:'on07',rtti:'T1',ld:'verschijnsel',type:'mc',q:'Een gegrilde paprika wordt zwart en smaakt bitter. Welke reactieverschijnselen zie of proef je?',opts:['verandering van kleur en smaak','licht en vlammen','alleen warmte','geen, het is geen reactie'],a:0,uitleg:'Kleur en smaak veranderen omdat er nieuwe stoffen ontstaan.'},
 {id:'on08',rtti:'T1',ld:'verschijnsel',type:'mc',q:'Welke reactieverschijnselen zie je bij een brandende kaars?',opts:['vlammen, licht en warmte','alleen geur','verandering van smaak','geen'],a:0,uitleg:'Bij een verbranding komt energie vrij als licht en warmte.'},

 /* ---------- ontlverbr ---------- */
 {id:'on09',rtti:'R',ld:'ontlverbr',type:'mc',q:'Welke stof is nodig bij elke verbranding?',opts:['zuurstof','stikstof','koolstofdioxide','water'],a:0,uitleg:'Bij een verbranding reageert een brandstof met zuurstof.'},
 {id:'on10',rtti:'T1',ld:'ontlverbr',type:'mc',q:'methaan(g) + zuurstof(g) → koolstofdioxide(g) + water(g). Welke soort reactie is dit?',opts:['een verbranding','een ontleding','een faseovergang','een oplosreactie'],a:0,ftag:'zuurstof',uitleg:'Er staat zuurstof voor de pijl.'},
 {id:'on11',rtti:'T1',ld:'ontlverbr',type:'mc',q:'2 HgO(s) → 2 Hg(l) + O₂(g). Welke soort reactie is dit?',opts:['een ontleding','een verbranding','een faseovergang','een neerslagreactie'],a:0,ftag:'zuurstof',uitleg:'Eén beginstof valt uiteen in twee producten. Zuurstof staat hier ná de pijl.'},
 {id:'on12',rtti:'T2',ld:'ontlverbr',type:'jo',q:'Juist of onjuist?',rij:[['Een ontleding stopt als je stopt met verwarmen.',true],['Een verbranding gaat door zolang er brandstof en zuurstof is.',true],['Bij een ontleding is zuurstof nodig.',false]],uitleg:'Een ontleding houd je op gang met energie; een verbranding levert zelf energie.'},

 /* ---------- organisch ---------- */
 {id:'on13',rtti:'R',ld:'organisch',type:'mc',q:'Welk reactieschema hoort bij het ontleden van een organische stof?',opts:['organische stof(s) → koolstof(s) + water(l) + witte rook(g)','organische stof(s) + zuurstof(g) → koolstofdioxide(g) + water(g)','organische stof(s) → koolstofdioxide(g)','organische stof(s) → zuurstof(g) + water(l)'],a:0,uitleg:'Er ontstaan steeds koolstof, water en witte rook.'},
 {id:'on14',rtti:'R',ld:'organisch',type:'mm',q:'Welke stoffen zijn organische stoffen? Kies alle goede antwoorden.',opts:['hout','papier','brood','koper'],a:[0,1,2],uitleg:'Organische stoffen geven bij ontleden koolstof, water en witte rook.'},
 {id:'on15',rtti:'T1',ld:'organisch',type:'mc',q:'Hoe kun je nagaan of een stof een organische stof is?',opts:['Verhit hem in een reageerbuis: er ontstaan koolstof, water en witte rook.','Kijk of hij oplost in water.','Kijk of hij stroom geleidt.','Ruik eraan.'],a:0,uitleg:'Dat is het kenmerk van een organische stof.'},
 {id:'on16',rtti:'T2',ld:'organisch',type:'mc',q:'Een boterham wordt in de rooster te lang verhit en kleurt zwart. “Hij is verbrand”, zegt je broer. Klopt dat?',opts:['Nee, het is een ontleding door warmte: er waren geen vlammen.','Ja, alles wat zwart wordt is verbrand.','Ja, want er ontstaat warmte.','Nee, het is een faseovergang.'],a:0,uitleg:'Aanbranden is ontleden door warmte: er ontstaat koolstof.'},

 /* ---------- lyse ---------- */
 {id:'on17',rtti:'R',ld:'lyse',type:'mc',q:'Hoe heet ontleden met licht?',opts:['fotolyse','thermolyse','elektrolyse','verbranding'],a:0,uitleg:'Foto = licht. Thermo = warmte. Elektro = stroom.'},
 {id:'on18',rtti:'T1',ld:'lyse',type:'mc',q:'2 AgCl(s) → 2 Ag(s) + Cl₂(g). Fotopapier wordt donker als er licht op valt. Welke soort ontleding is dit?',opts:['fotolyse','thermolyse','elektrolyse','geen ontleding'],a:0,uitleg:'Licht levert de energie.'},
 {id:'on19',rtti:'T1',ld:'lyse',type:'mc',q:'Welke stoffen ontstaan bij de elektrolyse van water?',opts:['waterstof en zuurstof','koolstof en water','waterstof en koolstofdioxide','alleen zuurstof'],a:0,uitleg:'2 H₂O(l) → 2 H₂(g) + O₂(g).'},
 {id:'on20',rtti:'T2',ld:'lyse',type:'mc',q:'Je verhit suiker en er ontstaan koolstof, water en een brandbare walm. Welke soort ontleding en welke energie?',opts:['thermolyse, warmte','fotolyse, licht','elektrolyse, stroom','verbranding, zuurstof'],a:0,uitleg:'Ontleden door verwarmen heet thermolyse.'},

 /* ---------- ontleedbaar ---------- */
 {id:'on21',rtti:'R',ld:'ontleedbaar',type:'mc',q:'Welke groep stoffen is niet-ontleedbaar?',opts:['elementen','verbindingen','mengsels','oplossingen'],a:0,uitleg:'Alle elementen zijn niet-ontleedbaar; alle verbindingen zijn ontleedbaar.'},
 {id:'on22',rtti:'T1',ld:'ontleedbaar',type:'mm',q:'Welke stoffen zijn ontleedbaar? Kies alle goede antwoorden.',opts:['CO','NaCl','H₂O','Co','S'],a:[0,1,2],ftag:'element',uitleg:'CO, NaCl en H₂O bevatten twee atoomsoorten. Co (kobalt) en S (zwavel) zijn elementen.'},
 {id:'on23',rtti:'T1',ld:'ontleedbaar',type:'mc',q:'Is O₂ een ontleedbare stof?',opts:['Nee, het bevat maar één atoomsoort: het is een element.','Ja, het bestaat uit twee atomen.','Ja, alle gassen zijn ontleedbaar.','Nee, het is een mengsel.'],a:0,ftag:'element',uitleg:'Twee atomen van dezelfde soort: nog steeds een element.'},
 {id:'on24',rtti:'T2',ld:'ontleedbaar',type:'mc',q:'Kaliumchloraat (KClO₃) ontleedt bij verhitten. Wat zegt dat over de stof?',opts:['Het is een verbinding.','Het is een element.','Het is een mengsel.','Het is een metaal.'],a:0,uitleg:'Alleen verbindingen kun je ontleden. KClO₃ bevat drie atoomsoorten.'},

 /* ---------- dynamiet ---------- */
 {id:'on25',rtti:'R',ld:'dynamiet',type:'mc',q:'Wat is de werkzame stof in dynamiet?',opts:['nitroglycerine','buskruit','waterstof','methaan'],a:0,uitleg:'Nitroglycerine, C₃H₅N₃O₉.'},
 {id:'on26',rtti:'T1',ld:'dynamiet',type:'mc',q:'4 C₃H₅N₃O₉(l) → 12 CO₂(g) + 10 H₂O(g) + 6 N₂(g) + O₂(g). Waarom is de explosieve kracht zo groot?',opts:['Uit een beetje vloeistof ontstaat heel snel veel gas met een veel groter volume.','Er ontstaat veel vaste stof.','Er is veel zuurstof uit de lucht nodig.','Nitroglycerine is heel zwaar.'],a:0,uitleg:'Alle producten zijn gassen; gassen nemen veel meer ruimte in.'},
 {id:'on27',rtti:'T2',ld:'dynamiet',type:'mc',q:'Hoe maakte Alfred Nobel nitroglycerine veiliger om te vervoeren?',opts:['Hij liet het opzuigen door een stof met veel kleine gaatjes.','Hij verdunde het met water.','Hij verbrandde het eerst.','Hij koelde het tot het vast werd.'],a:0,uitleg:'Dat mengsel noemde hij dynamiet.'},

 /* ---------- waterstof ---------- */
 {id:'on28',rtti:'R',ld:'waterstof',type:'mc',q:'Hoe kun je waterstof maken uit water?',opts:['met elektrolyse','met fotolyse van zilverchloride','door water te verbranden','door water te koken'],a:0,uitleg:'2 H₂O(l) → 2 H₂(g) + O₂(g).'},
 {id:'on29',rtti:'T1',ld:'waterstof',type:'mc',q:'Wanneer heet waterstof ‘groene waterstof’?',opts:['Als de stroom voor de elektrolyse duurzaam is opgewekt, bijvoorbeeld met wind.','Als het gas groen is.','Als het uit aardgas komt.','Als er planten bij nodig zijn.'],a:0,uitleg:'Duurzame stroom geeft geen CO₂-uitstoot.'},
 {id:'on30',rtti:'T2',ld:'waterstof',type:'mm',q:'Wat zijn voor- en nadelen van waterstof als brandstof? Kies alle juiste beweringen.',opts:['Bij verbranden ontstaat alleen waterdamp.','Water is in overvloed aanwezig.','De elektrolyse kost veel elektrische energie.','Bij verbranden ontstaat veel koolstofdioxide.'],a:[0,1,2],uitleg:'Waterstof bevat geen koolstof, dus er ontstaat geen CO₂.'},

 /* ---------- aluminium ---------- */
 {id:'on31',rtti:'R',ld:'aluminium',type:'mc',q:'Wat is de grondstof voor aluminium?',opts:['bauxiet','ijzererts','aardolie','kalksteen'],a:0,uitleg:'Bauxiet bestaat voor een groot deel uit aluminiumoxide.'},
 {id:'on32',rtti:'T1',ld:'aluminium',type:'mc',q:'Welke volgorde klopt?',opts:['bauxiet → roest eruit → smelten → elektrolyse → aluminium','bauxiet → elektrolyse → smelten → aluminium','bauxiet → verbranden → aluminium','aluminiumoxide → fotolyse → aluminium'],a:0,vast:1,uitleg:'Het gesmolten aluminiumoxide wordt ontleed met stroom.'},
 {id:'on33',rtti:'T1',ld:'aluminium',type:'mc',q:'Welke vergelijking hoort bij het ontleden van aluminiumoxide?',opts:['2 Al₂O₃(l) → 4 Al(l) + 3 O₂(g)','Al₂O₃(l) → 2 Al(l) + O₂(g)','Al₂O₃(l) + O₂(g) → 2 Al(l)','2 Al₂O₃(l) → 2 Al(l) + 3 O₂(g)'],a:0,uitleg:'Links 4 Al en 6 O, rechts ook.'},

 /* ---------- producten ---------- */
 {id:'on34',rtti:'T1',ld:'producten',type:'mc',q:'Welke stoffen ontstaan bij de volledige verbranding van propaan, C₃H₈?',opts:['koolstofdioxide en water','alleen water','koolstofdioxide en zwaveldioxide','koolstof en waterstof'],a:0,uitleg:'C → CO₂ en H → H₂O.'},
 {id:'on35',rtti:'T1',ld:'producten',type:'mc',q:'Welk verbrandingsproduct ontstaat bij het verbranden van zwavel, S?',opts:['zwaveldioxide','water','koolstofdioxide','zwavelwaterstof'],a:0,uitleg:'S → SO₂.'},
 {id:'on36',rtti:'T2',ld:'producten',type:'mc',q:'Ethanol heeft de formule C₂H₆O. Welke verbrandingsproducten ontstaan?',opts:['koolstofdioxide en water','koolstofdioxide, water en zuurstof','alleen koolstofdioxide','water en zwaveldioxide'],a:0,uitleg:'De O in de brandstof geeft geen extra product.'},
 {id:'on37',rtti:'T2',ld:'producten',type:'mc',q:'Waterstofsulfide, H₂S, verbrandt. Welke stoffen ontstaan?',opts:['water en zwaveldioxide','koolstofdioxide en water','alleen water','zwavel en waterstof'],a:0,uitleg:'H → H₂O en S → SO₂.'},

 /* ---------- aantonengas ---------- */
 {id:'on38',rtti:'R',ld:'aantonengas',type:'mc',q:'Hoe toon je zuurstof aan?',opts:['Een gloeiende houtspaander gaat feller gloeien.','Helder kalkwater wordt troebel.','Wit kopersulfaat wordt blauw.','Je hoort een plofje.'],a:0,uitleg:'Zuurstof is nodig voor een verbranding; de spaander gloeit feller.'},
 {id:'on39',rtti:'R',ld:'aantonengas',type:'mc',q:'Je houdt een brandende lucifer bij een buis met gas en hoort ‘plop’. Welk gas zat erin?',opts:['waterstof','zuurstof','koolstofdioxide','stikstof'],a:0,uitleg:'Waterstof verbrandt snel met een plofje.'},
 {id:'on40',rtti:'T1',ld:'aantonengas',type:'mc',q:'Een gloeiende houtspaander dooft in een buis met een onbekend gas. Wat weet je dan zeker?',opts:['Er zit (bijna) geen zuurstof in.','Het is waterstof.','Het is koolstofdioxide.','Het is lucht.'],a:0,uitleg:'Doven zegt alleen dat er weinig zuurstof is; het kan stikstof of koolstofdioxide zijn.'},

 /* ---------- reagens ---------- */
 {id:'on41',rtti:'R',ld:'reagens',type:'mc',q:'Met welk reagens toon je koolstofdioxide aan?',opts:['helder kalkwater','wit kopersulfaat','een gloeiende houtspaander','fenolftaleïne'],a:0,uitleg:'Helder kalkwater wordt troebel door koolstofdioxide.'},
 {id:'on42',rtti:'R',ld:'reagens',type:'mc',q:'Wit kopersulfaat wordt blauw. Welke stof is aangetoond?',opts:['water','koolstofdioxide','zuurstof','benzine'],a:0,uitleg:'Alleen water kleurt wit kopersulfaat blauw.'},
 {id:'on43',rtti:'T1',ld:'reagens',type:'mc',q:'Wat betekent het dat een reagens ‘specifiek’ is?',opts:['Het reageert maar met één stof.','Het reageert met alle stoffen.','Het is altijd een vloeistof.','Het verandert nooit van kleur.'],a:0,uitleg:'Zo weet je zeker welke stof je hebt aangetoond.'},
 {id:'on44',rtti:'T2',ld:'reagens',type:'mc',q:'Je wilt aantonen dat bij de verbranding van aardgas koolstofdioxide én water ontstaan. Welke reagentia gebruik je?',opts:['helder kalkwater en wit kopersulfaat','een gloeiende houtspaander en een lucifer','alleen kalkwater','alleen kopersulfaat'],a:0,uitleg:'Kalkwater voor CO₂, wit kopersulfaat voor water.'},
 ]
});
})();
