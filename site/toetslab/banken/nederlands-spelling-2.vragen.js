/* Vragenbank: Nederlands, werkwoordspelling en spelling (leerjaar 2)
   Eigen vragen bij de kleine labs in nederlands/spelling/. Eén leerdoel per lab,
   zodat Zo leer je dit per leerdoel naar het juiste lab kan linken.
   Regels volgen de uitleg in die labs (’t ex-kofschip, verlengproef, als/dan).
   Velden: zie banken/LEESMIJ.txt. Geen tekst uit een methode. */
(function(){
const L=(bestand,naam)=>['../nederlands/spelling/'+bestand+'.html?tab=uitleg','Oefen dit in het lab '+naam];
const W=(id,rtti,ld,q,a,uitleg,extra)=>({id,rtti,ld,type:'woord',q,a:Array.isArray(a)?a:[a],exact:'taal',taal:'nl',uitleg,...(extra||{})});

TOETSLAB.add({
 id:'nederlands-spelling-2', vak:'nederlands', titel:'Nederlands: werkwoordspelling en spelling (leerjaar 2)', jaren:[2], niveaus:['vmbo-gt','havo'],
 omschrijving:'Persoonsvorm in de bijzin, gebiedende wijs, Engelse werkwoorden, werkwoordstijden, homofone werkwoordsvormen, leestekens, leenwoorden, koppelteken, tussenletters en aan elkaar of los.',
 foutsoorten:{
  gehoor:{t:'Je schrijft wat je hoort',tip:'Aan het eind van een woord hoor je vaak een t. Maak het woord langer of gebruik het schema om te weten wat je schrijft.'},
  jijachter:{t:'Je vergeet de regel voor jij achter de persoonsvorm',tip:'Staat jij of je achter de persoonsvorm, dan komt er geen t achter de ik-vorm: Loop jij mee?'},
  kofschip:{t:'Je kiest -te of -de verkeerd',tip:'Kijk naar de laatste letter van de stam (de ik-vorm, of het hele werkwoord min -en). Staat die in ’t ex-kofschip, dan -te; anders -de.'},
 },
 leerdoelen:[
  {id:'pv-bijzin',t:'Je kunt de persoonsvorm in een bijzin goed schrijven, ook als jij het onderwerp is.',lab:L('pv-samengestelde-zin','Persoonsvorm in een samengestelde zin')},
  {id:'gw',t:'Je kunt de gebiedende wijs goed schrijven, ook met u.',lab:L('gebiedende-wijs','Gebiedende wijs')},
  {id:'engels',t:'Je kunt Engelse werkwoorden in het Nederlands goed schrijven.',lab:L('engelse-werkwoorden','Engelse werkwoorden')},
  {id:'tijden',t:'Je kunt de acht werkwoordstijden herkennen.',lab:L('werkwoordstijden','Werkwoordstijden')},
  {id:'homofoon',t:'Je kunt werkwoordsvormen die hetzelfde klinken goed schrijven, zoals gebeurt en gebeurd.',lab:L('homofone-werkwoordsvormen','Homofone werkwoordsvormen')},
  {id:'leestekens',t:'Je kunt de komma, de dubbele punt en aanhalingstekens goed gebruiken.',lab:L('leestekens','Komma, dubbele punt en aanhalingstekens')},
  {id:'leenwoorden',t:'Je kunt leenwoorden uit het Engels en het Frans goed spellen.',lab:L('leenwoorden','Leenwoorden')},
  {id:'koppelteken',t:'Je kunt het koppelteken en het weglatingsstreepje goed gebruiken.',lab:L('koppelteken','Koppelteken en weglatingsstreepje')},
  {id:'tussenletters',t:'Je kunt samenstellingen met de goede tussenletter schrijven: s, -en- of -e-.',lab:L('tussenletters','Tussenletters in samenstellingen')},
  {id:'aaneen',t:'Je weet wanneer je woorden aan elkaar of los schrijft.',lab:L('aan-elkaar-of-los','Aan elkaar of los?')},
 ],
 vragen:[
 /* ---------- leerjaar 2: persoonsvorm in een bijzin ---------- */
 W('ns67','T2','pv-bijzin','Typ de goede vorm van <b>vinden</b>: “Ik weet niet of jij dit boek leuk …”','vindt','In een bijzin staat jij vóór de persoonsvorm. Dus ik-vorm + t: vindt.',{ftag:'jijachter'}),
 {id:'ns68',rtti:'T1',ld:'pv-bijzin',type:'mc',q:'Welke zin is goed gespeld?',opts:['Het boek dat jij leest, is van mij.','Het boek dat jij lees, is van mij.','Het boek dat jij lezen, is van mij.'],a:0,ftag:{1:'jijachter'},uitleg:'Bijzin: dat jij leest. Jij staat vóór de persoonsvorm: ik-vorm lees + t.'},
 W('ns69','T1','pv-bijzin','Typ de goede vorm van <b>worden</b>: “Ik hoop dat het morgen mooi weer …”','wordt','Onderwerp het: ik-vorm word + t: wordt. Dat de persoonsvorm achteraan staat, verandert niets.'),
 /* ---------- leerjaar 2: gebiedende wijs ---------- */
 W('ns70','T1','gw','Typ de gebiedende wijs van <b>worden</b>: “… niet boos!”','Word','De gebiedende wijs is de ik-vorm, zonder t: Word niet boos!'),
 {id:'ns71',rtti:'T1',ld:'gw',type:'mc',q:'Welke zin is goed?',opts:['Komt u maar binnen.','Kom u maar binnen.','Komen u maar binnen.'],a:0,uitleg:'Met u schrijf je ik-vorm + t: Komt u binnen.'},
 {id:'ns72',rtti:'R',ld:'gw',type:'mc',q:'Wat is de gebiedende wijs van <b>zijn</b>?',opts:['Wees','Ben','Is','Zijn'],a:0,uitleg:'Zijn heeft een eigen vorm: Wees voorzichtig!'},
 /* ---------- leerjaar 2: Engelse werkwoorden ---------- */
 W('ns73','T1','engels','Typ de goede vorm: “Mijn broer … zijn telefoon.” (updaten)','updatet','Stam update (zoals in het Engels) + t: updatet.'),
 {id:'ns74',rtti:'T2',ld:'engels',type:'mc',q:'Welke verleden tijd van <b>downloaden</b> is goed?',opts:['downloadde','downloadte','downloaded','downloade'],a:0,ftag:{1:'kofschip'},uitleg:'Download eindigt op een d-klank. Die zit niet in ’t ex-kofschip: downloadde.'},
 W('ns75','T2','engels','Typ het voltooid deelwoord: “Ik heb die foto …” (liken)','geliket','Like klinkt als [laik]: een k-klank. Ge- + like + t: geliket.',{ftag:'kofschip'}),
 /* ---------- leerjaar 2: werkwoordstijden ---------- */
 {id:'ns76',rtti:'T1',ld:'tijden',type:'mc',q:'In welke tijd staat: “Zij was al vertrokken.”?',opts:['vvt','vtt','ovt','ovtt'],a:0,uitleg:'Zijn bij een voltooid deelwoord: v. Pv was: verleden tijd. Geen zullen. Dus vvt.'},
 {id:'ns77',rtti:'T1',ld:'tijden',type:'mc',q:'In welke tijd staat: “Ik zal je morgen helpen.”?',opts:['ottt','ott','vttt','ovtt'],a:0,uitleg:'Geen voltooid deelwoord: o. Pv zal: tegenwoordige tijd. Vorm van zullen: t. Dus ottt.'},
 {id:'ns78',rtti:'T2',ld:'tijden',type:'mc',q:'“Morgen gaan we naar oma.” In welke tijd staat deze zin?',opts:['ott','ottt','ovt','vtt'],a:0,uitleg:'De zin gaat over de toekomst, maar er staat geen vorm van zullen. Dus ott.'},
 /* ---------- leerjaar 2: homofone werkwoordsvormen ---------- */
 {id:'ns79',rtti:'T1',ld:'homofoon',type:'mc',q:'“Wat is er …?” Welke vorm past?',opts:['gebeurd','gebeurt'],a:0,ftag:{1:'gehoor'},uitleg:'Is is de persoonsvorm. Het twijfelwoord is een voltooid deelwoord: de gebeurde zaak → gebeurd.'},
 W('ns80','T2','homofoon','Typ de goede vorm van <b>verhuizen</b>: “Mijn tante … volgende week naar Zwolle.”','verhuist','Het is de persoonsvorm in de tegenwoordige tijd: ik-vorm verhuis + t.',{ftag:'gehoor'}),
 W('ns81','T2','homofoon','Typ de verleden tijd van <b>wachten</b>: “Wij … een half uur op de bus.”','wachtten','Verleden tijd, meervoud: wacht + ten.',{ftag:'gehoor'}),

 /* ---------- leerjaar 2: leestekens ---------- */
 {id:'ns82',rtti:'T1',ld:'leestekens',type:'mc',q:'Welke zin is goed?',opts:['Als het regent, blijf ik thuis.','Als het regent blijf, ik thuis.','Als, het regent blijf ik thuis.'],a:0,uitleg:'Tussen de twee persoonsvormen (regent, blijf) staat een komma.'},
 {id:'ns83',rtti:'T1',ld:'leestekens',type:'mc',q:'Welke zin is goed?',opts:['Neem dit mee: een pen, een schrift en je agenda.','Neem dit mee, een pen, een schrift, en je agenda.','Neem dit mee: een pen een schrift en je agenda.'],a:0,uitleg:'Voor een aangekondigde opsomming een dubbele punt. Tussen de delen een komma, maar niet voor en.'},
 {id:'ns84',rtti:'R',ld:'leestekens',type:'jo',q:'Juist of onjuist?',rij:[['Voor maar en want zet je een komma.',true],['Bij de indirecte rede gebruik je aanhalingstekens.',false],['Voor en in een opsomming zet je meestal geen komma.',true]],p:3,uitleg:'Indirecte rede (Hij vroeg of …) gaat zonder aanhalingstekens.'},
 /* ---------- leerjaar 2: leenwoorden ---------- */
 {id:'ns85',rtti:'T1',ld:'leenwoorden',type:'mc',q:'Welke schrijfwijze is goed?',opts:['back-up','backup','back up'],a:0,uitleg:'Het rechterdeel up is een Engels voorzetsel: koppelteken.'},
 {id:'ns86',rtti:'T1',ld:'leenwoorden',type:'mc',q:'Welke schrijfwijze is goed?',opts:['babysitter','baby-sitter','baby sitter'],a:0,uitleg:'Een Engelse samenstelling schrijf je aan elkaar.'},
 {id:'ns87',rtti:'T1',ld:'leenwoorden',type:'mm',q:'Welke woorden zijn goed gespeld? Kies alle goede antwoorden.',opts:['café','diner','crème','hôtel','elektriciën'],a:[0,1,2],uitleg:'Hotel en elektricien schrijf je zonder accent. Café en crème houden hun accent voor de uitspraak.'},
 /* ---------- leerjaar 2: koppelteken ---------- */
 {id:'ns88',rtti:'T1',ld:'koppelteken',type:'mc',q:'Welke schrijfwijze is goed?',opts:['zee-egel','zeeegel','zee egel'],a:0,uitleg:'ee + e botsen. Daarom een koppelteken.'},
 {id:'ns89',rtti:'T2',ld:'koppelteken',type:'mc',q:'Welke schrijfwijze is goed?',opts:['rijexamen','rij-examen','rij examen'],a:0,uitleg:'Tussen ij en e botsen geen klinkers. Aan elkaar.'},
 {id:'ns90',rtti:'T1',ld:'koppelteken',type:'mc',q:'Welke zin is goed?',opts:['Gebruik de in- en uitgang.','Gebruik de in en uitgang.','Gebruik de in- en -uitgang.'],a:0,uitleg:'Ingang en uitgang: het stuk gang is weggelaten. Weglatingsstreepje na in.'},
 /* ---------- leerjaar 2: tussenletters ---------- */
 {id:'ns91',rtti:'T1',ld:'tussenletters',type:'mc',q:'Welke schrijfwijze is goed?',opts:['pannenkoek','pannekoek','pankoek'],a:0,uitleg:'Pan heeft alleen het meervoud pannen. Dus -en-: pannenkoek.'},
 {id:'ns92',rtti:'T2',ld:'tussenletters',type:'mc',q:'Welke schrijfwijze is goed?',opts:['kapperszaak','kapperzaak'],a:0,uitleg:'Vervang zaak door opleiding: kappersopleiding. Je hoort een s, dus kapperszaak.'},
 {id:'ns93',rtti:'T1',ld:'tussenletters',type:'mc',q:'Welke schrijfwijze is goed?',opts:['zonnebloem','zonnenbloem','zonbloem'],a:0,uitleg:'Er is maar één zon. Dus alleen -e-.'},
 /* ---------- leerjaar 2: aan elkaar of los ---------- */
 {id:'ns94',rtti:'T1',ld:'aaneen',type:'mc',q:'Welke schrijfwijze is goed?',opts:['zevenhonderd','zeven honderd','zeven-honderd'],a:0,uitleg:'Getallen schrijf je aan elkaar.'},
 {id:'ns95',rtti:'T1',ld:'aaneen',type:'mc',q:'Welke zin is goed?',opts:['Ik heb hiervoor geen tijd.','Ik heb hier voor geen tijd.','Ik heb hier-voor geen tijd.'],a:0,uitleg:'Hier + voorzetsel: aan elkaar.'},
 {id:'ns96',rtti:'I',ld:'aaneen',type:'mc',q:'Wat zijn <b>rodewijnglazen</b>?',opts:['Glazen voor rode wijn.','Wijnglazen die rood gekleurd zijn.','Glazen met rode wijn erin, die je los schrijft.'],a:0,uitleg:'Aan elkaar is het één ding: glazen voor rode wijn. Rode wijnglazen (los) zijn wijnglazen die rood zijn.'},
 ]
});
})();
