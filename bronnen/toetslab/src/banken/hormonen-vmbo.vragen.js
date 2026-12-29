/* Vragenbank: Hormonen (biologie, vmbo leerjaar 3 en 4)
   Eigen vragen bij het lab. Velden: zie banken/LEESMIJ.txt.
   Geen hoofdstuknummers en geen tekst uit een methode. */
(function(){
const LAB=['../biologie/hormonen/vmbo.html',"Oefen dit in Hormonen"], KG=['vmbo-kgt','vmbo-gt'];

TOETSLAB.add({
 id:'hormonen-vmbo', vak:'biologie', titel:"Hormonen", jaren:[3,4], niveaus:['vmbo-bk','vmbo-kgt','vmbo-gt'],
 omschrijving:"Hormoonklieren, bloedsuiker, diabetes en adrenaline.",
 leerdoelen:[
  {id:'hormoon',t:"Je kunt uitleggen wat een hormoon is en hoe het verschilt van een impuls.",lab:LAB},
  {id:'klieren',t:"Je kunt hormoonklieren en hun hormonen noemen.",lab:LAB},
  {id:'suiker',t:"Je kunt de regeling van de bloedsuiker uitleggen.",lab:LAB},
  {id:'diabetes',t:"Je kunt diabetes type 1 en 2 uitleggen.",lab:LAB},
  {id:'adrenaline',t:"Je kunt de werking van adrenaline beschrijven.",lab:LAB},
 ],
 vragen:[
 {id:'hv01',rtti:'R',ld:'hormoon',type:'mc',q:"Hoe komen hormonen op de plek waar ze werken?",opts:["met het bloed", "door de zenuwen", "door de darmen", "met de lucht in je longen"],a:0,p:1,ftag:'redenering',uitleg:"Hormoonklieren geven hun hormoon af aan het bloed."},
 {id:'hv02',rtti:'R',ld:'hormoon',type:'jo',q:"Zijn deze zinnen juist of onjuist?",rij:[["Een hormoonklier heeft geen afvoerbuis.", true], ["Elk orgaan reageert op elk hormoon.", false], ["Een zenuw werkt meestal sneller dan een hormoon.", true]],p:3,ftag:'begrip',uitleg:"Alleen organen met de goede receptoren reageren."},
 {id:'hv03',rtti:'T1',ld:'hormoon',type:'mc',q:"Een hormoon stroomt langs je maag, maar je maag doet niets. Hoe komt dat?",opts:["De maag heeft geen receptoren voor dit hormoon.", "De maag krijgt geen bloed.", "Het hormoon is te klein.", "De maag ligt te ver van de klier."],a:0,p:1,ftag:'redenering',uitleg:"Een hormoon werkt alleen op cellen waar het op past."},
 {id:'hv04',rtti:'T2',ld:'hormoon',type:'open',q:"Groeien wordt geregeld door hormonen en niet door zenuwen. Leg uit waarom dat handig is.",model:"Groeien duurt jaren. Hormonen werken langzaam en lang. Ze komen met het bloed in het hele lichaam.",punten:[["Hormonen werken lang door.", 1], ["Hormonen bereiken met het bloed het hele lichaam.", 1]],p:2,ftag:'redenering',uitleg:"Impulsen werken maar heel kort en op één plek."},
 {id:'hv05',rtti:'R',ld:'klieren',type:'koppel',q:"Koppel de klier aan het hormoon.",paren:[["bijnieren", "adrenaline"], ["eilandjes van Langerhans", "insuline"], ["teelballen", "testosteron"], ["eierstokken", "oestrogeen"]],p:4,ftag:'verwisseling',uitleg:"De eilandjes van Langerhans liggen in de alvleesklier."},
 {id:'hv06',rtti:'R',ld:'klieren',niv:KG,type:'koppel',q:"Koppel de klier aan de plek in je lichaam.",paren:[["hypofyse", "onder je hersenen"], ["schildklier", "voor in je hals"], ["bijnieren", "boven op je nieren"]],p:3,ftag:'verwisseling',uitleg:"De naam bijnier zegt al waar je moet zoeken."},
 {id:'hv07',rtti:'T1',ld:'klieren',niv:KG,type:'mc',q:"De schildklier van een vrouw maakt te veel hormoon. Wat past daarbij?",opts:["Ze valt af en heeft het vaak warm.", "Ze wordt zwaarder en heeft het vaak koud.", "Ze krijgt een zwaardere stem.", "Ze heeft altijd een te lage bloedsuiker."],a:0,p:1,ftag:'redenering',uitleg:"Schildklierhormoon laat je cellen sneller verbranden. Daar komt warmte bij vrij."},
 {id:'hv08',rtti:'T2',ld:'klieren',niv:KG,type:'mc',q:"Een kind groeit veel te langzaam. Een arts geeft het een hormoon dat normaal uit de hypofyse komt. Welk hormoon is dat?",opts:["groeihormoon", "insuline", "adrenaline", "progesteron"],a:0,p:1,ftag:'redenering',uitleg:"De hypofyse maakt groeihormoon en stuurt andere klieren aan."},
 {id:'hv09',rtti:'R',ld:'suiker',niv:KG,type:'koppel',q:"Koppel het woord aan de betekenis.",paren:[["glucose", "suiker in je bloed"], ["glycogeen", "voorraad in lever en spieren"], ["insuline", "hormoon dat de bloedsuiker verlaagt"], ["glucagon", "hormoon dat de bloedsuiker verhoogt"]],p:4,ftag:'verwisseling',uitleg:"De woorden lijken op elkaar. Kijk goed naar het einde."},
 {id:'hv10',rtti:'T1',ld:'suiker',type:'mc',q:"Je eet twee boterhammen met jam. Wat gebeurt er daarna met de insuline in je bloed?",opts:["Die stijgt, want er komt glucose in je bloed.", "Die daalt, want er komt glucose in je bloed.", "Die stijgt, want er is te weinig glucose in je bloed.", "Die verandert niet."],a:0,p:1,ftag:'redenering',uitleg:"Insuline zorgt dat lever en spieren glucose opnemen."},
 {id:'hv11',rtti:'T1',ld:'suiker',niv:KG,type:'mc',q:"Je slaapt en eet de hele nacht niets. Waar komt de glucose in je bloed dan vandaan?",opts:["uit het glycogeen in je lever", "uit je nieren", "uit je eilandjes van Langerhans", "uit de lucht die je inademt"],a:0,p:1,ftag:'redenering',uitleg:"Door glucagon maakt de lever glucose uit glycogeen."},
 {id:'hv12',rtti:'T2',ld:'suiker',type:'volgorde',q:"Zet in volgorde wat er na een maaltijd gebeurt.",items:["Er komt glucose uit de darm in het bloed.", "De eilandjes van Langerhans geven insuline af.", "Lever en spieren nemen glucose op.", "De bloedsuiker is weer normaal."],p:1,ftag:'redenering',uitleg:"Is de bloedsuiker weer goed, dan komt er minder insuline vrij."},
 {id:'hv13',rtti:'T1',ld:'diabetes',type:'mc',q:"Wat is er aan de hand bij diabetes type 1?",opts:["De eilandjes maken geen insuline meer.", "De lever maakt te veel insuline.", "De cellen reageren te sterk op insuline.", "De nieren maken geen glucagon meer."],a:0,p:1,ftag:'redenering',uitleg:"De patiënt moet daarom insuline spuiten of een pompje dragen."},
 {id:'hv14',rtti:'T1',ld:'diabetes',type:'mc',q:"Iemand met diabetes heeft te veel insuline gespoten. Hij trilt, zweet en is bleek. Wat moet hij doen?",opts:["iets met suiker eten of drinken", "nog een keer insuline spuiten", "een glas water drinken", "een half uur hardlopen"],a:0,p:1,ftag:'redenering',uitleg:"Zijn bloedsuiker is te laag: een hypo. Suiker helpt snel."},
 {id:'hv15',rtti:'T2',ld:'diabetes',niv:KG,type:'mc',q:"Twee patiënten hebben een te hoge bloedsuiker. Bij patiënt A meet de arts geen insuline, bij patiënt B juist veel. Wat past?",opts:["A heeft type 1 en B heeft type 2.", "A heeft type 2 en B heeft type 1.", "Ze hebben allebei type 1.", "Ze hebben allebei type 2."],a:0,p:1,ftag:'redenering',uitleg:"Bij type 2 is er insuline, maar de cellen reageren er slecht op."},
 {id:'hv16',rtti:'T1',ld:'diabetes',type:'mm',q:"Wat verkleint de kans op diabetes type 2? Kies alle goede antwoorden.",opts:["elke dag bewegen", "een gezond gewicht houden", "elke dag insuline spuiten", "nooit meer brood eten"],a:[0, 1],p:2,ftag:'begrip',uitleg:"Ook aanleg speelt mee. Die kun je niet veranderen."},
 {id:'hv17',rtti:'R',ld:'adrenaline',type:'mc',q:"Wanneer komt er veel adrenaline vrij?",opts:["als je schrikt", "als je slaapt", "als je net gegeten hebt", "als je groeit"],a:0,p:1,ftag:'redenering',uitleg:"Adrenaline maakt je lichaam klaar voor actie."},
 {id:'hv18',rtti:'T1',ld:'adrenaline',type:'mm',q:"Wat gebeurt er door adrenaline? Kies alle goede antwoorden.",opts:["Je hart klopt sneller.", "Je luchtwegen worden wijder.", "Je darmen werken harder.", "Je bloedsuiker daalt."],a:[0, 1],p:2,ftag:'begrip',uitleg:"Je spieren krijgen meer zuurstof en glucose. Verteren kan even wachten."},
 {id:'hv19',rtti:'T2',ld:'adrenaline',type:'open',q:"Vlak voor een sprint geeft je lever extra glucose af. Leg uit waarom dat nuttig is.",model:"Je spieren gaan hard werken. Ze verbranden daarvoor glucose. Door de extra glucose is er genoeg brandstof.",punten:[["Spieren die hard werken, verbranden veel glucose.", 1], ["Er is meteen genoeg brandstof in het bloed.", 1]],p:2,ftag:'redenering',uitleg:"Adrenaline zorgt dat je lever glucose afgeeft."},
 ]
});
})();
