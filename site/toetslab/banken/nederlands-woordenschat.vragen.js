/* Vragenbank: Nederlands, woordenschat leerjaar 1 (schooltaalwoorden)
   Eigen vragen bij het lab Schooltaalwoorden in nederlands/spelling/.
   Apart van nederlands-stijl (leerjaar 2), zodat leerlingen uit leerjaar 1 alleen deze vragen krijgen.
   Velden: zie banken/LEESMIJ.txt. Geen tekst uit een methode. */
(function(){
const L=(bestand,naam)=>['../nederlands/spelling/'+bestand+'.html?tab=uitleg','Oefen dit in het lab '+naam];
const W=(id,rtti,ld,q,a,uitleg)=>({id,rtti,ld,type:'woord',q,a:Array.isArray(a)?a:[a],exact:'taal',taal:'nl',uitleg});

TOETSLAB.add({
 id:'nederlands-woordenschat', soorten:true, vak:'nederlands', titel:'Nederlands: schooltaalwoorden (leerjaar 1)', jaren:[1], niveaus:['vmbo-bk','vmbo-gt','havo'],
 omschrijving:'Opdrachtwoorden als noem, verklaar en vergelijk, en begrippen als oorzaak, kenmerk en conclusie.',
 leerdoelen:[
  {id:'schooltaal',t:'Je weet wat schooltaalwoorden betekenen: wat een opdrachtwoord als verklaar of vergelijk van je vraagt, en wat begrippen als oorzaak en hypothese zijn.',lab:L('schooltaalwoorden','Schooltaalwoorden')},
 ],
 vragen:[
 {id:'sw1',rtti:'R',ld:'schooltaal',type:'mc',q:'Wat moet je doen bij de vraag: “<b>Verklaar</b> waarom ijs op water drijft.”?',opts:['De oorzaak of reden geven.','Een korte opsomming geven.','Beschrijven hoe ijs eruitziet.'],a:0,uitleg:'Verklaren is de oorzaak of reden geven. In je antwoord staat vaak doordat of omdat.'},
 {id:'sw2',rtti:'T1',ld:'schooltaal',type:'koppel',q:'Koppel elk opdrachtwoord aan wat je dan doet.',paren:[['noem','een korte opsomming geven'],['vergelijk','overeenkomsten en verschillen geven'],['vat samen','kort de hoofdzaken vertellen']],p:2,uitleg:'Noem: alleen opsommen. Vergelijk: wat is hetzelfde en wat is anders. Vat samen: kort de belangrijkste punten.'},
 {id:'sw3',rtti:'R',ld:'schooltaal',type:'mc',q:'Wat is een <b>hypothese</b>?',opts:['Een verwachting die je nog moet testen.','De uitkomst aan het eind van een proef.','De plek waar je informatie vandaan hebt.'],a:0,uitleg:'Een hypothese schrijf je op vóór de proef. De uitkomst na de proef is de conclusie. De plek waar je informatie vandaan hebt is de bron.'},
 W('sw4','T1','schooltaal','Door de regen is de straat nat. De regen is de … van de natte straat. Typ het woord.','oorzaak','De oorzaak is waardoor iets gebeurt. De natte straat is het gevolg.'),
 {id:'sw5',rtti:'T2',ld:'schooltaal',type:'mm',q:'Bij welke vragen moet je in je antwoord een <b>reden</b> geven?',opts:['Verklaar waarom metaal koud aanvoelt.','Noem drie metalen.','Beargumenteer of mobieltjes in de klas mogen.','Bereken de snelheid van de trein.'],a:[0,2],p:2,uitleg:'Bij verklaar geef je de oorzaak of reden. Bij beargumenteer geef je je mening met redenen. Bij noem en bereken geef je geen reden.'},
 {id:'sw6',rtti:'I',ld:'schooltaal',type:'mc',q:'De toetsvraag is: “<b>Vergelijk</b> een kikker met een pad.” Sem schrijft: “Een pad heeft een ruwe huid en een kikker een gladde huid.” Wat ontbreekt er nog in zijn antwoord?',opts:['Een overeenkomst.','Een verschil.','Een berekening.'],a:0,uitleg:'Sem noemt een verschil (de huid). Bij vergelijken geef je ook een overeenkomst, bijvoorbeeld: het zijn allebei amfibieën.'},
 {id:'sw7',rtti:'R',ld:'schooltaal',type:'mc',q:'Wat moet je doen bij: “<b>Noem</b> drie planeten.”?',opts:['Drie planeten opschrijven, zonder uitleg.','Uitleggen waarom het planeten zijn.','De planeten met elkaar vergelijken.'],a:0,uitleg:'Bij noem geef je een korte opsomming. Uitleg is niet nodig.'},
 {id:'sw8',rtti:'R',ld:'schooltaal',type:'mc',q:'Wat is een <b>conclusie</b>?',opts:['Wat je na een onderzoek of proef besluit.','De vraag waarmee je een onderzoek begint.','Een lijst met spullen voor een proef.'],a:0,uitleg:'Een conclusie is het besluit aan het eind: wat heb je ontdekt?'},
 {id:'sw9',rtti:'T1',ld:'schooltaal',type:'mc',q:'Welk woord past: “Een … van een vogel is dat hij veren heeft.”?',opts:['kenmerk','gevolg','conclusie'],a:0,uitleg:'Een kenmerk is iets waaraan je iets herkent.'},
 {id:'sw10',rtti:'R',ld:'schooltaal',type:'mc',q:'Wat moet je doen bij: “<b>Vat</b> de tekst <b>samen</b>.”?',opts:['De belangrijkste punten kort in je eigen woorden opschrijven.','De hele tekst overschrijven.','Je mening over de tekst geven.'],a:0,uitleg:'Bij samenvatten schrijf je kort de hoofdzaken op.'},
 {id:'sw11',rtti:'T2',ld:'schooltaal',type:'mc',q:'Wat is het <b>verschil</b> tussen een fiets en een brommer?',opts:['Een brommer heeft een motor, een fiets niet.','Allebei hebben twee wielen.','Allebei rijden op de weg.'],a:0,uitleg:'Een verschil is waarin twee dingen niet gelijk zijn. Twee wielen hebben ze allebei: dat is een overeenkomst.'},
 {id:'sw12',rtti:'T2',ld:'schooltaal',type:'mc',q:'De vraag is: “<b>Licht toe</b> waarom je een helm draagt.” Welk antwoord past het best?',opts:['Ik draag een helm, want als ik val, beschermt hij mijn hoofd.','Ik draag een helm.','Een helm is van plastic.'],a:0,uitleg:'Bij toelichten geef je extra uitleg of een reden bij je antwoord.'},
 {id:'bij1',rtti:"I",ld:"schooltaal",type:"mc",q:"De hypothese van Lina blijkt niet te kloppen. Is haar onderzoek dan mislukt?",opts:["Nee, want ze weet nu meer dan ervoor.", "Ja, want een hypothese moet altijd kloppen.", "Ja, want nu heeft ze geen conclusie."],a:0,uitleg:"Ook ‘mijn verwachting klopt niet’ is een conclusie."},
 {id:'bij2',rtti:"I",ld:"schooltaal",type:"mc",q:"Een toets vraagt eerst: “Beschrijf de grafiek.” Daarna: “Verklaar de grafiek.” Waarom staan de vragen in deze volgorde?",opts:["Je moet eerst zien wat er gebeurt, voordat je kunt zeggen waardoor.", "Beschrijven is altijd moeilijker dan verklaren.", "Bij beschrijven geef je al de oorzaak."],a:0,uitleg:"Beschrijven is: wat zie je? Verklaren is: waardoor komt het?"},
 {id:'bij3',rtti:"I",ld:"schooltaal",type:"mc",q:"De weg is glad. Daardoor botsen twee auto’s. Door de botsing staat er een file. Wat is de botsing?",opts:["een gevolg én een oorzaak", "alleen een oorzaak", "alleen een gevolg"],a:0,uitleg:"De botsing is het gevolg van de gladde weg en de oorzaak van de file."},
 {id:'bij4',rtti:"I",ld:"schooltaal",type:"mc",q:"De vraag is: “Beargumenteer of de school later moet beginnen.” Ali schrijft ja, Roos schrijft nee. Kunnen ze allebei alle punten krijgen?",opts:["Ja, als ze allebei goede redenen geven.", "Nee, er is maar één goed antwoord.", "Nee, bij beargumenteren mag je geen mening geven."],a:0,uitleg:"Bij deze vraag kijkt de docent naar je redenen, niet naar wat je kiest."}
 ]
});
})();
