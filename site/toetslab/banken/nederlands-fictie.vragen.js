/* Vragenbank: Nederlands, verhalen lezen (leerjaar 1 en 2)
   Eigen vragen bij het lab Verhalen lezen (nederlands/verhalen-lezen/): fictie en non-fictie, genre,
   verteller en personages, en tijd, sfeer en spanning. De voorbeeldzinnen zijn nieuw geschreven
   en staan niet in het lab. Velden: zie banken/LEESMIJ.txt. Geen tekst uit een methode. */
(function(){
const VL=naam=>['../nederlands/verhalen-lezen/index.html?tab=uitleg','Oefen dit in het lab Verhalen lezen: '+naam];

TOETSLAB.add({
 id:'nederlands-fictie', vak:'nederlands', titel:'Nederlands: verhalen lezen', jaren:[1,2], niveaus:['vmbo-bk','vmbo-gt','havo'],
 omschrijving:'Fictie en non-fictie, genres, de ik- en hij/zij-verteller, hoofdpersoon en bijfiguur, setting, sfeer, flashback, cliffhanger, vooruitwijzing en dystopie.',
 foutsoorten:{
  dialoog:{t:'Je kijkt naar de dialoog in plaats van naar de verteller',tip:'Lees alleen de zinnen buiten de aanhalingstekens. Staat daar ik, mij of mijn? Dan is het een ik-verteller.'},
 },
 leerdoelen:[
  {id:'fictie1',t:'Je kunt fictie en non-fictie onderscheiden en het genre van een verhaal herkennen.',lab:VL('soort tekst en genre')},
  {id:'verteller',t:'Je kunt een ik-verteller en een hij/zij-verteller herkennen, en de hoofdpersoon en bijfiguren aanwijzen.',lab:VL('verteller en personages')},
  {id:'fictie2',t:'Je kunt setting, sfeer, flashback, flashforward, verhaallijnen, vooruitwijzing, cliffhanger en dystopie herkennen.',lab:VL('tijd, sfeer en spanning')},
 ],
 vragen:[
 /* ---------- fictie, non-fictie en genre ---------- */
 {id:'vf1',rtti:'R',ld:'fictie1',type:'mc',q:'Wat is <b>non-fictie</b>?',opts:['Een tekst over de echte wereld, met informatie die je kunt controleren.','Een verzonnen verhaal met personages.','Een verhaal dat in de toekomst speelt.','Een gedicht zonder rijm.'],a:0,uitleg:'Non-fictie gaat over echte dingen, zoals een tekst over walvissen of een nieuwsbericht. Fictie is verzonnen.'},
 {id:'vf2',rtti:'T1',ld:'fictie1',type:'koppel',q:'Koppel elk fragment aan het genre.',paren:[['Een tovenares verandert de koning met één spreuk in een kikker.','fantasy'],['De inspecteur bekeek de vingerafdruk op het raam. Wie was hier vannacht binnengekomen?','detective'],['In 2250 vliegt Mo met zijn ruimteschip naar Mars.','sciencefiction'],['In het jaar 1600 werkte Pieter als scheepsjongen op een schip van de VOC.','historisch']],p:2,uitleg:'Magie hoort bij fantasy, sporen en een misdaad bij detective, ruimte en toekomst bij sciencefiction, het verleden bij historisch.'},
 {id:'vf3',rtti:'T1',ld:'fictie1',type:'mc',q:'“Om middernacht ging de kelderdeur langzaam open, al had niemand hem aangeraakt. Uit het donker kwam een ijskoude lucht.” Bij welk genre past dit het best?',opts:['griezel','humor','liefde','historisch'],a:0,uitleg:'Middernacht, een deur die vanzelf opengaat en ijskoude lucht: het verhaal wil je bang maken. Dat is griezel.'},
 {id:'vf4',rtti:'T2',ld:'fictie1',type:'mc',q:'Een tekst vertelt hoe de eerste trein in Nederland in 1839 van Amsterdam naar Haarlem reed. Wat voor tekst is dit?',opts:['non-fictie','fictie: historisch verhaal','fictie: sciencefiction','fictie: avontuur'],a:0,uitleg:'De tekst gaat over iets wat echt gebeurd is. Ook als het over vroeger gaat, is het dan non-fictie. Een historisch verhaal heeft verzonnen personages.'},
 {id:'vf5',rtti:'R',ld:'fictie1',type:'jo',q:'Juist of onjuist?',rij:[['Een verhaal dat echt zou kunnen gebeuren, met verzonnen personages, is fictie.',true],['Een tekst over de ruimte is altijd sciencefiction.',false],['Een humoristisch verhaal wil je laten lachen.',true]],p:3,uitleg:'Een informatieve tekst over planeten is non-fictie. Sciencefiction is een verzonnen verhaal over toekomst of techniek.'},

 /* ---------- verteller en personages ---------- */
 {id:'vf6',rtti:'T1',ld:'verteller',type:'mc',q:'“Ik draaide de sleutel om. De deur kraakte, en ik keek voorzichtig naar binnen.” Wat voor verteller heeft dit fragment?',opts:['ik-verteller','hij/zij-verteller'],a:0,uitleg:'De verteller zegt ik en vertelt over zichzelf: een ik-verteller.'},
 {id:'vf7',rtti:'T2',ld:'verteller',type:'mc',q:'“Mats keek naar zijn broer. ‘Ik ga echt niet mee,’ zei hij boos. Hij draaide zich om en liep weg.” Wat voor verteller heeft dit fragment?',opts:['hij/zij-verteller','ik-verteller'],a:0,ftag:'dialoog',uitleg:'Ik staat alleen in wat Mats zegt, tussen aanhalingstekens. Buiten de dialoog zegt de verteller Mats en hij: een hij/zij-verteller.'},
 {id:'vf8',rtti:'R',ld:'verteller',type:'mc',q:'Wat is een <b>bijfiguur</b>?',opts:['Een personage met een kleinere rol in het verhaal.','Het personage dat het verhaal volgt.','De schrijver van het boek.','Een plaatje in het boek.'],a:0,uitleg:'De hoofdpersoon is het personage dat het verhaal volgt. Bijfiguren spelen een kleinere rol.'},
 {id:'vf9',rtti:'T2',ld:'verteller',type:'mc',q:'“Iris rende naar het hek. Haar buurman, meneer Kok, riep nog iets, maar ze hoorde het niet. Ze moest de hond vinden, voordat het donker werd.” Wie is de hoofdpersoon?',opts:['Iris','meneer Kok','de hond'],a:0,uitleg:'Het verhaal volgt Iris: we lezen wat zij doet en wil. Meneer Kok is een bijfiguur.'},
 {id:'vf10',rtti:'I',ld:'verteller',type:'mc',q:'Je leest een boek met een ik-verteller. Wat weet je dan meestal niet?',opts:['Wat de andere personages denken.','Wat de verteller zelf voelt.','Wat de verteller ziet.','Waar de verteller is.'],a:0,uitleg:'Een ik-verteller kan alleen vertellen wat hij zelf ziet, denkt en voelt. In de hoofden van anderen kijkt hij niet.'},

 /* ---------- tijd, sfeer en spanning ---------- */
 {id:'vf11',rtti:'R',ld:'fictie2',type:'koppel',q:'Koppel elk begrip aan de betekenis.',paren:[['flashback','het verhaal springt terug naar vroeger'],['cliffhanger','een hoofdstuk stopt op het spannendste moment'],['vooruitwijzing','een hint dat er later iets gebeurt'],['setting','de tijd en de plaats van het verhaal']],p:2,uitleg:'Deze begrippen helpen je te zien hoe een schrijver met tijd en spanning werkt.'},
 {id:'vf12',rtti:'T1',ld:'fictie2',type:'mc',q:'“Lars vond die steen heel gewoon. Hij had geen idee dat iedereen hem een week later zou zoeken.” Welk spanningsmiddel gebruikt de schrijver?',opts:['vooruitwijzing','flashback','cliffhanger'],a:0,uitleg:'De schrijver verraadt dat de steen later belangrijk wordt, maar niet waarom. Dat is een vooruitwijzing.'},
 {id:'vf13',rtti:'T2',ld:'fictie2',type:'mc',q:'“Yara stond op het perron. Ze dacht terug aan de zomer toen ze acht was. Toen had ze hier voor het eerst haar vader uitgezwaaid.” Welke tijdsprong zie je?',opts:['flashback','flashforward','geen tijdsprong'],a:0,uitleg:'Yara denkt terug aan toen ze acht was: een sprong terug in de tijd, een flashback.'},
 {id:'vf14',rtti:'T1',ld:'fictie2',type:'mc',q:'“In de stad mag niemand meer zelf kiezen wat hij eet. Elke ochtend krijgt iedereen hetzelfde grijze blokje van de regering.” Bij welk genre past dit het best?',opts:['dystopie','humor','historisch','liefde'],a:0,uitleg:'De regering bepaalt alles en mensen zijn niet vrij. Dat is een dystopie.'},
 {id:'vf15',rtti:'I',ld:'fictie2',type:'mc',q:'Een schrijver wil dat de lezer na het hoofdstuk meteen verder wil lezen. Wat werkt het best?',opts:['Het hoofdstuk stoppen midden in een spannend moment.','Het hoofdstuk eindigen met een samenvatting.','Alles in het hoofdstuk goed laten aflopen.','Het hoofdstuk beginnen met de setting.'],a:0,uitleg:'Een cliffhanger laat de lezer in spanning achter: je wilt weten hoe het afloopt.'},
 {id:'vf16',rtti:'T2',ld:'fictie2',type:'mc',q:'“Het was stil in huis. Op de vensterbank stond een verdroogde plant. Ruben schoof zijn bord weg; hij had geen honger. Niemand zei iets.” Welke sfeer heeft dit fragment?',opts:['somber','vrolijk','spannend'],a:0,uitleg:'Stilte, een verdroogde plant, geen honger en niemand die praat: die woorden maken de sfeer somber.'},
 ]
});
})();
