/* Vragenbank: Nederlands: rijm en vorm in gedichten
   Eigen vragen bij het lab. Velden: zie banken/LEESMIJ.txt.
   Geen hoofdstuknummers en geen tekst uit een methode. */
TOETSLAB.add({
 id:'nederlands-rijm-en-vorm', vak:'nederlands', titel:"Nederlands: rijm en vorm in gedichten", jaren:[1,2], niveaus:["vmbo-bk", "vmbo-gt", "havo"],
 omschrijving:"Versregels, strofen, rijmschema’s, beginrijm en het sonnet.",
 leerdoelen:[
  {id:'vorm',t:"Je kunt versregels, strofen en vaste vormen herkennen.",lab:["../nederlands/rijm-en-vorm/index.html?tab=uitleg", "Oefen dit in Rijm en vorm in gedichten"]},
  {id:'rijm',t:"Je kunt horen welke woorden op elkaar rijmen.",lab:["../nederlands/rijm-en-vorm/index.html?tab=uitleg", "Oefen dit in Rijm en vorm in gedichten"]},
  {id:'schema',t:"Je kunt het rijmschema van een strofe bepalen.",lab:["../nederlands/rijm-en-vorm/index.html?tab=uitleg", "Oefen dit in Rijm en vorm in gedichten"]},
  {id:'begin',t:"Je kunt beginrijm (alliteratie) herkennen.",lab:["../nederlands/rijm-en-vorm/index.html?tab=uitleg", "Oefen dit in Rijm en vorm in gedichten"]},
 ],
 vragen:[
 {id:'rv01',rtti:'R',ld:'vorm',type:'koppel',q:"Koppel het begrip aan de uitleg.",paren:[["versregel", "één regel van een gedicht"], ["strofe", "een groepje regels met wit eromheen"], ["kwatrijn", "een strofe van vier regels"], ["terzet", "een strofe van drie regels"]],p:4,ftag:'verwisseling',uitleg:"Bij kwatrijn kun je denken aan een kwart, bij terzet aan een trio."},
 {id:'rv02',rtti:'R',ld:'vorm',type:'getal',q:"Hoeveel versregels heeft een sonnet?",a:14,tol:0,fouten:[[12, "Een sonnet heeft twee kwatrijnen en twee terzetten. Tel nog een keer."]],p:1,uitleg:"4 + 4 + 3 + 3 = 14."},
 {id:'rv03',rtti:'T1',ld:'vorm',type:'mc',q:"Een gedicht heeft drie strofen van vier regels. Hoeveel versregels zijn dat?",opts:["12", "7", "4", "14"],a:0,p:1,ftag:'begrip',uitleg:"3 × 4 = 12. De witregels tel je niet mee."},
 {id:'rv04',rtti:'T1',ld:'vorm',type:'mc',q:"Waaraan zie je dat een nieuwe strofe begint?",opts:["Er staat een witregel voor.", "De regel begint met een hoofdletter.", "De vorige regel eindigt met een punt.", "Het eerste woord rijmt op de titel."],a:0,p:1,ftag:'begrip',uitleg:"In veel gedichten begint elke versregel met een hoofdletter. Dat zegt dus niets over strofen."},
 {id:'rv05',rtti:'T2',ld:'vorm',type:'mc',q:"Een gedicht heeft 14 regels in één blok zonder wit. Wat kun je zeker zeggen?",opts:["Het heeft één strofe.", "Het heeft vier strofen.", "Het heeft geen rijm.", "Het heeft twee kwatrijnen."],a:0,p:1,ftag:'begrip',uitleg:"Een strofe herken je aan het wit. Hier is er één blok."},

 {id:'rv06',rtti:'R',ld:'rijm',type:'mc',q:"Welk woord rijmt op ‘maan’?",opts:["gaan", "maal", "man", "maat"],a:0,p:1,ftag:'begrip',uitleg:"De laatste klinker en alles wat erna komt, klinken hetzelfde: -aan."},
 {id:'rv07',rtti:'T1',ld:'rijm',type:'mc',q:"Welke twee woorden rijmen, ook al schrijf je ze anders?",opts:["hei en bij", "boom en boot", "dag en dagen", "weg en wij"],a:0,p:1,ftag:'begrip',uitleg:"Rijm gaat over klank en niet over spelling."},
 {id:'rv08',rtti:'T1',ld:'rijm',type:'jo',q:"Rijmen deze woorden volledig op elkaar?",rij:[["wacht – nacht", true], ["licht – dicht", true], ["maan – maal", false], ["boom – boot", false]],p:4,ftag:'verwisseling',uitleg:"Bij ‘maan – maal’ is alleen de klinker gelijk. Dat heet halfrijm of klinkerrijm."},
 {id:'rv09',rtti:'T1',ld:'rijm',type:'mc',q:"Waar staat eindrijm?",opts:["aan het eind van de versregels", "aan het begin van de woorden", "alleen in de laatste strofe", "alleen in de titel"],a:0,p:1,ftag:'begrip',uitleg:"Lees de laatste woorden van de regels hardop. Dan hoor je het rijm."},
 {id:'rv10',rtti:'T2',ld:'rijm',type:'mc',q:"Welk woord maakt deze twee regels rijmend: ‘De wind waait door de bomen, / ik lig hier fijn te …’",opts:["dromen", "slapen", "lezen", "rusten"],a:0,p:1,ftag:'begrip',uitleg:"bomen en dromen: vanaf de klinker met klemtoon klinkt alles gelijk."},

 {id:'rv11',rtti:'R',ld:'schema',type:'koppel',q:"Koppel het rijmschema aan de naam.",paren:[["aabb", "gepaard rijm"], ["abab", "gekruist rijm"], ["abba", "omarmend rijm"]],p:3,ftag:'verwisseling',uitleg:"Bij omarmend rijm slaan regel 1 en 4 als armen om regel 2 en 3."},
 {id:'rv12',rtti:'T1',ld:'schema',type:'mc',q:"De regels eindigen op: bal – kat – val – mat. Welk rijmschema is dit?",opts:["abab", "aabb", "abba", "abcb"],a:0,p:1,ftag:'begrip',uitleg:"bal = a, kat = b, val = a, mat = b."},
 {id:'rv13',rtti:'T1',ld:'schema',type:'mc',q:"De regels eindigen op: zon – maan – gaan – kon. Welk rijmschema is dit?",opts:["abba", "abab", "aabb", "aaab"],a:0,p:1,ftag:'begrip',uitleg:"zon en kon rijmen, maan en gaan ook: omarmend rijm."},
 {id:'rv14',rtti:'T1',ld:'schema',type:'mc',q:"De regels eindigen op: huis – muis – zee – mee. Hoe heet dit rijm?",opts:["gepaard rijm", "gekruist rijm", "omarmend rijm", "beginrijm"],a:0,p:1,ftag:'begrip',uitleg:"De rijmwoorden staan in paren: aabb."},
 {id:'rv15',rtti:'T2',ld:'schema',type:'mc',q:"De regels eindigen op: boek – raam – straat – naam. Welk rijmschema is dit?",opts:["abcb", "abab", "abba", "aabb"],a:0,p:1,ftag:'begrip',uitleg:"Alleen regel 2 en 4 rijmen. Dit zie je vaak in liedjes."},
 {id:'rv16',rtti:'T2',ld:'schema',type:'mc',q:"De regels eindigen op: nacht – dag – lach – wacht. Welk rijmschema is dit?",opts:["abba", "abab", "aabb", "abcb"],a:0,p:1,ftag:'begrip',uitleg:"nacht en wacht rijmen. Dag en lach rijmen ook: je hoort dezelfde eindklank, al schrijf je ze anders."},

 {id:'rv17',rtti:'R',ld:'begin',type:'mc',q:"Wat is beginrijm?",opts:["Woorden dicht bij elkaar beginnen met dezelfde klank.", "De eerste regel van elke strofe rijmt.", "De eerste twee regels rijmen op elkaar.", "Het gedicht begint met een rijmwoord."],a:0,p:1,ftag:'begrip',uitleg:"Een ander woord hiervoor is alliteratie."},
 {id:'rv18',rtti:'T1',ld:'begin',type:'mc',q:"In welke zin hoor je beginrijm?",opts:["Lief lonkt de lucht.", "De kat slaapt lang.", "Ik zie een blauwe zee.", "Het regent in de stad."],a:0,p:1,ftag:'begrip',uitleg:"Lief, lonkt en lucht beginnen met een l."},
 {id:'rv19',rtti:'T1',ld:'begin',type:'mm',q:"Welke uitdrukkingen hebben beginrijm?",opts:["huis en haard", "met man en macht", "kind noch kraai", "op en neer", "dag en nacht"],a:[0, 1, 2],p:3,ftag:'verwisseling',uitleg:"Kind en kraai beginnen allebei met een k-klank."},
 {id:'rv20',rtti:'T2',ld:'begin',type:'open',q:"Schrijf zelf een zin met beginrijm. Gebruik minstens drie woorden met dezelfde beginklank.",model:"Bijvoorbeeld: Wilde winden waaien weg.",punten:[["Minstens drie woorden beginnen met dezelfde klank.", 1], ["De zin is een goede zin.", 1]],p:2,ftag:'redenering',uitleg:"Let op de klank: ‘centen’ en ‘soep’ beginnen ook hetzelfde."},
 {id:'rv21',rtti:'T1',ld:'begin',type:'mc',q:"Waarin verschilt beginrijm van eindrijm?",opts:["Beginrijm zit aan het begin van woorden, eindrijm aan het eind van regels.", "Beginrijm zit in de eerste strofe, eindrijm in de laatste strofe.", "Beginrijm is altijd met klinkers, eindrijm altijd met medeklinkers.", "Beginrijm zie je in oude gedichten, eindrijm alleen in nieuwe."],a:0,p:1,ftag:'begrip',uitleg:"Een gedicht kan ze ook allebei hebben."}
 ]
});
