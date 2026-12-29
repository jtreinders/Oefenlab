/* Vragenbank: Weer en klimaat (aardrijkskunde, onderbouw)
   Eigen vragen bij het Weerlab: stijgende lucht koelt af, wolken en neerslag, regenschaduw achter een berg,
   de waterkringloop in een landschap en klimaten op de wereldkaart.
   Velden: zie banken/LEESMIJ.txt. Geen hoofdstuknummers en geen tekst uit een methode. */
(function(){
const BERG=['../aardrijkskunde/weerlab/index.html','Oefen dit in het Weerlab: berg en weer'];
const WERELD=['../aardrijkskunde/weerlab/index.html?deel=wereld','Oefen dit in het Weerlab: wereldkaart en regio’s'];

TOETSLAB.add({
 foutsoorten:{
  damp:{t:'Je denkt dat je waterdamp kunt zien',tip:'Waterdamp is een gas. Je ziet het niet. Een wolk bestaat uit heel kleine waterdruppeltjes of ijskristallen.'},
  warmte:{t:'Je haalt stijgen en dalen door elkaar',tip:'Stijgende lucht koelt af. Dalende lucht wordt warmer. Daarom ontstaan wolken waar lucht omhoog gaat.'},
  kant:{t:'Je kiest de verkeerde kant van de berg',tip:'De regen valt aan de kant waar de wind vandaan komt. Achter de berg daalt de lucht: daar is het droog.'},
 },
 id:'weer-en-klimaat', vak:'aardrijkskunde', titel:'Weer en klimaat', jaren:[1,2], niveaus:['vmbo-gt','havo'],
 omschrijving:'Stijgende lucht, wolken en neerslag, de regenschaduw achter een berg, de waterkringloop in een landschap en klimaten op de wereldkaart.',
 leerdoelen:[
  {id:'afkoelen',t:'Je kunt uitleggen dat lucht afkoelt als ze stijgt, en dat de waterdamp dan condenseert tot wolken.',lab:BERG},
  {id:'regenschaduw',t:'Je kunt uitleggen waarom het aan de windkant van een berg veel regent en waarom het achter de berg droog is.',lab:BERG},
  {id:'kringloop',t:'Je kunt de processen van de waterkringloop noemen: verdamping, transpiratie, condensatie, neerslag, infiltratie, afstroming en grondwaterstroming.',lab:WERELD},
  {id:'landschap',t:'Je kunt uitleggen hoe zee, reliëf, begroeiing en bodem de waterkringloop in een gebied beïnvloeden.',lab:WERELD},
  {id:'klimaat',t:'Je kunt klimaten op de wereldkaart koppelen aan temperatuur en neerslag, met voorbeelden zoals de Amazone, de Sahara en Groenland.',lab:WERELD},
 ],
 vragen:[
 /* ---------- afkoelen en wolken ---------- */
 {id:'wk01',rtti:'R',ld:'afkoelen',type:'mc',q:'Waaruit bestaat een wolk?',opts:['uit heel kleine waterdruppeltjes of ijskristallen','uit waterdamp','uit rook en stof','uit lucht zonder water'],a:0,ftag:{1:'damp'},uitleg:'Waterdamp is een gas: dat zie je niet. Een wolk zie je wel. Die bestaat uit heel kleine druppeltjes of ijskristallen.'},
 {id:'wk02',rtti:'R',ld:'afkoelen',type:'jo',q:'Juist of onjuist?',rij:[['Waterdamp is een gas dat je niet kunt zien.',true],['Lucht die stijgt, koelt af.',true],['Lucht die daalt, koelt af.',false],['In koude lucht kan waterdamp weer water worden.',true]],p:2,ftag:'warmte',uitleg:'Stijgende lucht koelt af. Dan wordt waterdamp weer water: er ontstaan druppeltjes.'},
 {id:'wk03',rtti:'T1',ld:'afkoelen',type:'volgorde',q:'Zet de stappen in de goede volgorde: van zeewater tot regen.',items:['De zon verwarmt het zeewater.','Water verdampt en wordt waterdamp.','De wind blaast de vochtige lucht naar het land.','De lucht stijgt en koelt af.','Waterdamp condenseert tot druppeltjes: er ontstaat een wolk.','De druppels worden groot en zwaar en vallen als regen.'],uitleg:'Verdampen, stijgen, afkoelen, condenseren en dan neerslag.'},
 {id:'wk04',rtti:'I',ld:'afkoelen',type:'mc',q:'Je ademt uit op een koude winterdag. Je ziet een wolkje. Waarom zie je dat wolkje wel en in de zomer niet?',opts:['De waterdamp uit je adem koelt snel af en condenseert tot druppeltjes.','In de winter zit er meer waterdamp in je adem.','In de winter is waterdamp zichtbaar.','Koude lucht bevat rook.'],a:0,ftag:{2:'damp'},uitleg:'Je adem bevat waterdamp. In koude lucht koelt die zo snel af dat er kleine druppeltjes ontstaan. Die zie je, net als een wolk.'},

 /* ---------- regenschaduw ---------- */
 {id:'wk05',rtti:'R',ld:'regenschaduw',type:'mc',q:'De wind waait van zee over een berg. Aan welke kant van de berg valt de meeste regen?',opts:['aan de kant waar de wind vandaan komt','aan de kant achter de berg','overal evenveel','alleen op de top'],a:0,ftag:{1:'kant'},uitleg:'De lucht moet omhoog langs de berg. Ze koelt af en er ontstaan wolken en regen aan de windkant.'},
 {id:'wk06',rtti:'T1',ld:'regenschaduw',type:'mm',q:'Achter de berg (de kant waar de wind naartoe gaat) daalt de lucht. Wat klopt daar? Kies alle goede antwoorden.',opts:['De lucht wordt warmer.','Het is droger.','Er valt meer regen dan aan de windkant.','De lucht bevat minder waterdamp dan voor de berg.'],a:[0,1,3],ftag:'kant',uitleg:'Een deel van de waterdamp is aan de windkant al uitgeregend. Dalende lucht wordt warmer. Achter de berg is het warm en droog.'},
 {id:'wk07',rtti:'T2',ld:'regenschaduw',type:'mc',q:'Een gebied ligt achter een hoge bergketen. De wind komt bijna altijd van de andere kant. Wat verwacht je in dat gebied?',opts:['weinig regen: het ligt in de regenschaduw','veel regen: bergen trekken regen aan','sneeuw, het hele jaar door','evenveel regen als voor de berg'],a:0,ftag:{1:'kant',3:'kant'},uitleg:'De lucht heeft haar water al voor de berg verloren. Daarachter is het droog. Dat heet regenschaduw.'},
 {id:'wk08',rtti:'I',ld:'regenschaduw',type:'open',q:'Leg uit waarom het achter een berg vaak droog en warm is. Gebruik de woorden stijgen, dalen en waterdamp.',model:'Aan de windkant stijgt de lucht. Ze koelt af, de waterdamp condenseert en het regent daar. Achter de berg daalt de lucht. Ze wordt warmer en er is minder waterdamp over. Daarom is het daar droog en warm.',punten:[['Aan de windkant stijgt de lucht, koelt af en regent uit.',1],['Achter de berg daalt de lucht en wordt warmer.',1],['Er is minder waterdamp over, dus het is droog.',1]],p:3,uitleg:'Stijgen geeft wolken en regen. Dalen geeft warme, droge lucht.'},

 /* ---------- waterkringloop ---------- */
 {id:'wk09',rtti:'R',ld:'kringloop',type:'koppel',q:'Koppel het proces aan de beschrijving.',paren:[['verdamping','water wordt waterdamp'],['transpiratie','planten geven waterdamp af via hun bladeren'],['condensatie','waterdamp wordt weer water: er ontstaan druppeltjes'],['infiltratie','regenwater zakt in de bodem'],['afstroming','regenwater stroomt over de grond naar een rivier']],p:3,uitleg:'Dit zijn de stappen van de waterkringloop in een landschap.'},
 {id:'wk10',rtti:'R',ld:'kringloop',type:'mc',q:'Hoe heet het water dat langzaam onder de grond naar een rivier of de zee stroomt?',opts:['grondwater(stroming)','afstroming','neerslag','transpiratie'],a:0,uitleg:'Water dat in de bodem is gezakt, stroomt als grondwater langzaam verder.'},
 {id:'wk11',rtti:'T1',ld:'kringloop',type:'mc',q:'In de bergen valt in de winter sneeuw. In het voorjaar komt er veel water in de rivier. Waardoor?',opts:['De sneeuw smelt: smeltwater stroomt naar de rivier.','Er verdampt meer water in het voorjaar.','De bomen geven water af.','Het grondwater zakt weg.'],a:0,uitleg:'Sneeuw is opgeslagen water. Als het warmer wordt, smelt het en stroomt het naar de rivier.'},
 {id:'wk12',rtti:'T2',ld:'kringloop',type:'jo',q:'Juist of onjuist?',rij:[['Bij de waterkringloop gaat er geen water verloren: het verandert alleen van plaats en vorm.',true],['Transpiratie gebeurt alleen boven zee.',false],['Neerslag kan regen, sneeuw of hagel zijn.',true]],p:2,uitleg:'Water gaat rond: verdampen, condenseren, neerslag, en via de bodem en rivieren terug naar zee.'},

 /* ---------- landschap ---------- */
 {id:'wk13',rtti:'T1',ld:'landschap',type:'mc',q:'Het regent hard op een gebied met een kale, harde bodem. Wat gebeurt er vooral met het regenwater?',opts:['Het stroomt over de grond weg (afstroming).','Het zakt helemaal in de bodem.','Het verdampt meteen.','Het wordt grondwater.'],a:0,uitleg:'Een harde, kale bodem laat weinig water door. Het water stroomt over de grond weg.'},
 {id:'wk14',rtti:'T1',ld:'landschap',type:'mc',q:'Waarom komt er in een regenwoud veel waterdamp in de lucht, ook ver van de zee?',opts:['De vele planten geven waterdamp af (transpiratie).','Regenwouden liggen altijd aan zee.','In een regenwoud verdampt geen water.','De bodem houdt al het water vast.'],a:0,uitleg:'Bomen nemen water op met hun wortels en geven het af als waterdamp. Dat geeft weer nieuwe wolken.'},
 {id:'wk15',rtti:'T2',ld:'landschap',type:'mm',q:'Wat zorgt ervoor dat meer regenwater in de bodem zakt? Kies alle goede antwoorden.',opts:['begroeiing die het water afremt','een losse, zandige bodem','een vlak landschap','een harde, versteende bodem','steile hellingen'],a:[0,1,2],uitleg:'Planten, een losse bodem en vlak land geven het water tijd om in de grond te zakken.'},
 {id:'wk16',rtti:'I',ld:'landschap',type:'mc',q:'In een gebied wordt veel bos gekapt. Wat verwacht je?',opts:['Meer afstroming en minder transpiratie','Meer transpiratie en minder afstroming','Er verandert niets aan de waterkringloop','Er valt meer regen in dat gebied'],a:0,uitleg:'Zonder bomen stroomt meer water weg over de grond en komt er minder waterdamp uit planten in de lucht.'},

 /* ---------- klimaat ---------- */
 {id:'wk17',rtti:'R',ld:'klimaat',type:'koppel',q:'Koppel het gebied aan het klimaat.',paren:[['Amazone','warm en het hele jaar veel regen'],['Sahara','heet en heel weinig regen'],['Groenland','koud, met veel ijs en sneeuw'],['Griekenland','hete, droge zomer en zachte, natte winter']],p:3,uitleg:'De Amazone ligt bij de evenaar, de Sahara rond de keerkring, Griekenland aan de Middellandse Zee en Groenland bij de noordpool.'},
 {id:'wk18',rtti:'T1',ld:'klimaat',type:'mc',q:'Waarom regent het in de Sahara zo weinig?',opts:['Er komt weinig vochtige lucht en de lucht daalt er vaak: dan ontstaan weinig wolken.','Het is er te warm voor wolken.','Er waait nooit wind.','De zon laat de regen verdampen voordat die valt.'],a:0,ftag:{1:'warmte'},uitleg:'Bij dalende lucht ontstaan weinig wolken. Er komt ook weinig vochtige lucht van zee.'},
 {id:'wk19',rtti:'T2',ld:'klimaat',type:'mc',q:'In de Amazone regent het bijna elke middag. Wat is de beste verklaring?',opts:['Warme, vochtige lucht stijgt op, koelt af en vormt grote wolken.','Er waait koude lucht uit het noorden.','De bergen houden alle regen tegen.','Er verdampt daar geen water.'],a:0,ftag:{1:'warmte'},uitleg:'De zon verwarmt de vochtige lucht. Die stijgt, koelt af en vormt buienwolken.'},
 {id:'wk20',rtti:'I',ld:'klimaat',type:'mc',q:'Twee plaatsen liggen even ver van de evenaar. Plaats A ligt aan zee met de wind van zee. Plaats B ligt achter een hoge bergketen. Welke plaats is waarschijnlijk droger?',opts:['plaats B','plaats A','ze zijn even droog','dat kun je niet zeggen zonder de temperatuur'],a:0,ftag:{1:'kant'},uitleg:'Plaats B ligt in de regenschaduw van de bergen.'},
 ]
});
})();
