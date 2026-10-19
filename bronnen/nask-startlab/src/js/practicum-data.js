import { MATERIALS, SAFETY } from './data.js';
export const MATERIAL13 = {
 maatcilinder:['Smalle hoge cilinder, duidelijke schaal en brede voet.','maatcilinder-vergelijking'],
 bekerglas:['Breed glaswerk met een schenktuit en een grove schaal.','bekerglas-vergelijking'],
 erlenmeyer:['Kegelvormige onderkant en een smalle hals.','erlenmeyer-vergelijking'],
 kookkolf:['Bolle onderkant met een smalle hals; heeft ondersteuning nodig.','rondbodemkolf-vergelijking'],
 reageerbuis:['Smal buisje met een ronde, gesloten bodem.','reageerbuizen-vergelijking'],
 knijper:['Houten houder met een veer, om één buis vast te houden.','reageerbuisknijper-los'],
 borstel:['Lange steel met haren aan het uiteinde.',null],
 rek:['Houder met plaatsen voor meerdere rechtopstaande buizen.',null],
 statief:['Stevige voet met een verticale staaf; klemmen kunnen eraan worden bevestigd.','statief-vergelijking'],
 klem:['Twee armen met een bevestiging voor een statiefstaaf.',null],
 voet:['Zware, brede basis met een bevestiging voor een staaf.',null],
 brander:['Een voet, schoorsteen, gaskraan en regelbare luchttoevoer. De foto toont vier zichtbare varianten; het model gebruikt drie onderwijsstanden en maakt geen geluid.','gasbrander-vlamstanden'],
};
export const USE13 = [
 ['Je wilt 50 mL water zo nauwkeurig mogelijk afmeten met het materiaal uit deze bank.',['maatcilinder'],'Kies de maatcilinder: smalle vorm en fijne schaal. Een bekerglas heeft een grove schaal.'],
 ['Je vangt ongeveer 100 mL spoelwater op. Een nauwkeurige volumemeting is niet nodig.',['bekerglas'],'Een bekerglas vangt vloeistof op. Gebruik voor nauwkeurig afmeten een maatcilinder.'],
 ['Je wilt een kleine hoeveelheid vloeistof mengen door rustig te zwenken, met weinig kans op morsen.',['erlenmeyer'],'De smalle hals van de erlenmeyer helpt bij voorzichtig zwenken. Volg het voorschrift.'],
 ['Je voert een proefje uit met een paar milliliter vloeistof. Er is een smal, onderaan gesloten buisje nodig.',['reageerbuis'],'Een reageerbuis is geschikt voor een proef met weinig stof.'],
 ['Je wilt een buisje even rechtop neerzetten terwijl je een andere handeling doet.',['rek'],'Een rek houdt buizen rechtop. Een knijper is bedoeld voor vasthouden.'],
 ['Je wilt de binnenkant van een smal buisje reinigen.',['borstel'],'Gebruik een passende borstel. Volg voor resten en afval de docent; geen schoonmaakproef op eigen initiatief.'],
 ['Bij de door de docent begeleide verwarmingsproef moet je een buisje op afstand vasthouden.',['knijper'],'Een reageerbuisknijper houdt één buisje vast. Een rek is geen handgreep.'],
 ['Je zoekt een complete steun waaraan je glaswerk met een klem kunt bevestigen.',['statief'],'Een statief bestaat uit een stevige basis met een staaf. De klem houdt het glaswerk vast.'],
 ['De staaf staat al stevig. Je wilt er een onderdeel aan vastzetten.',['klem'],'De statiefklem grijpt het onderdeel vast en wordt aan de staaf bevestigd.'],
 ['Je kiest alleen de zware basis voor een rechtopstaande staaf.',['voet'],'De statiefvoet maakt de basis stabiel. De voet klemt het glaswerk niet vast.'],
 ['Een voorschrift vraagt een bolvormig vat voor het verwarmen van vloeistof, met geschikte ondersteuning.',['kookkolf'],'De kookkolf heeft een bolle onderkant en moet goed ondersteund zijn. De docent bepaalt de opstelling.'],
 ['Je hebt volgens het voorschrift een regelbare gasvlam nodig als warmtebron.',['brander'],'De gasbrander levert een regelbare vlam. Dit lab geeft geen aansteekinstructie.'],
 ['Je wilt vloeistoffen mengen; er is geen specifieke mengbeweging of nauwkeurige volumemeting voorgeschreven.',['bekerglas','erlenmeyer','reageerbuis'],'Met geschikte hoeveelheden zijn bekerglas, erlenmeyer en reageerbuis bruikbaar. Het voorschrift bepaalt de vorm en hoeveelheid.'],
];
// Eerste acht situaties blijven in dezelfde volgorde beschikbaar.
const details = [
 ['Omstoten en botsen',['Rustig lopen en afstand houden','Sneller door het lokaal rennen','Iemand opzij duwen']],
 ['Stoffen in de mond krijgen',['Eten en drinken buiten het practicum bewaren','Alleen een gesloten beker op de tafel zetten','Even een klein hapje nemen']],
 ['Haar kan vlam vatten',['Haar vastmaken vóór het practicum','Haar met een hand bij de vlam weghouden','De brander alleen hoger zetten']],
 ['Struikelen en de vluchtweg blokkeren',['Tas op de afgesproken plek zetten','Tas in de deur zetten','Anderen over de tas laten stappen']],
 ['Stof kan in de ogen spatten',['Stoppen en de voorgeschreven bescherming regelen met de docent','Alleen je ogen dichtdoen','Zonder bril doorgaan']],
 ['Schadelijke stof in de mond krijgen',['Niet proeven en de docent inschakelen','Een druppel proberen','Een ander laten proeven']],
 ['Erger letsel door te laat hulp halen',['Meteen de docent waarschuwen en instructies volgen','Het incident verbergen','Eerst het hele lokaal opruimen']],
 ['Onbekende eigenschappen of verkeerd gebruik',['Etiket en voorschrift volgen; bij twijfel stoppen en vragen','Zelf ruiken om de stof te herkennen','Met elke onbekende stof hetzelfde doen']],
];
export const SAFETY13 = SAFETY.map((s,i)=>({...s,risk:details[i][0],actions:details[i][1],why:i===7?'Lees etiket en voorschrift. Ruiken mag alleen bij een geschikte proef met expliciete toestemming; wuiven maakt schadelijke damp niet veilig.':s.why}));
SAFETY13.push(
 {name:'Onbekende fles zonder etiket openen',safe:false,tool:'fles',risk:'Onbekende of schadelijke stof vrijkomen',actions:['Fles dicht laten en de docent waarschuwen','Voorzichtig ruiken','Op je huid testen'],why:'Laat onbekende stoffen staan. Onderzoek ze niet zelf door ruiken, voelen of proeven.'},
 {name:'Labjas dicht, bril op en haar vast volgens het voorschrift',safe:true,tool:'bril',risk:'Spatten op huid, kleding of ogen',actions:['De bescherming blijven dragen en instructies volgen','De bril afzetten zodra het lastig kijkt','Mouwen over de vlam houden'],why:'Bescherming vermindert blootstelling. Ze maakt een onveilige proef niet veilig. School- en docentinstructies blijven leidend.'},
 {name:'Een hete buis met blote vingers pakken',safe:false,tool:'fles',risk:'Brandwonden of glas laten vallen',actions:['Niet pakken; docent om veilige hulp vragen','Aanraken om te testen hoe heet het is','De buis aan iemand anders geven'],why:'Heet glas kan eruitzien als koud glas. Volg de docent en gebruik geschikt materiaal.'},
);
export const EMERGENCY13 = [
 ['Er komt een spat in de ogen. Welk middel moet je kunnen vinden om de ogen te spoelen?','oogdouche','Waarschuw direct de docent en gebruik de oogspoelvoorziening volgens de lokaalafspraken. Dit is herkennen, geen complete spoelinstructie.'],
 ['De docent wil een geschikte kleine brand afdekken. Welk middel herken je daarbij?','branddeken','Een branddeken dient om geschikt vuur af te dekken. Laat de docent handelen volgens de lokale instructie.'],
 ['Een bevoegde docent moet een geschikte kleine brand met een blusmiddel bestrijden. Wat hoort daarbij?','brandblusser','Welk blusmiddel geschikt is, hangt af van de brand. Ga niet zelfstandig blussen. Waarschuw de docent.'],
 ['Bij een incident moet lichaam of kleding met veel water worden afgespoeld. Welke voorziening herken je?','nooddouche','Ken de nooddouche. Waarschuw direct de docent en volg de noodinstructie.'],
 ['Het lokaal wordt ontruimd. Via welke voorziening verlaat je het lokaal volgens de instructie?','nooduitgang','Houd de vluchtroute vrij. Volg bij ontruiming de docent en de lokaalafspraken.'],
 ['Bij een noodsituatie moet de gas- of energietoevoer centraal uit. Welke voorziening moet je kennen?','noodstop','Een noodstop schakelt volgens de inrichting toevoer uit. Volg de lokaalafspraken; dit is geen bedieningsinstructie.'],
];
export const PARTS13 = [
 ['gas','Gaskraan','Ronde knop naast de voet','Regelt de gasstroom en daarmee in dit model vooral de vlamgrootte.'],
 ['air','Luchtschijf','Draaibare ring onder de buis','Regelt hoeveel lucht door de luchtopeningen naar binnen kan.'],
 ['openings','Luchtopeningen','Openingen onderaan de verticale buis','Hier stroomt lucht met zuurstof naar binnen.'],
 ['chimney','Schoorsteen','Lange verticale buis','Hier mengen gas en lucht voordat het mengsel bovenaan brandt.'],
 ['feed','Gastoevoer','Aansluiting aan de zijkant','Hier komt gas binnen. Lucht komt apart via de luchtopeningen binnen.'],
];
export const BURNER_TEST13 = [
 ['De gaskraan staat dicht. Wat verwacht je?','Geen vlam',['Geen vlam','Een gele vlam','Een ruisende blauwe vlam'],'Zonder gas is er in dit model geen vlam.'],
 ['Je pauzeert tijdens het practicum volgens de instructie van de docent. Welke onderwijsstand is goed zichtbaar?','Geeloranje pauzevlam',['Geeloranje pauzevlam','Stille blauwe vlam','Ruisende blauwe vlam'],'De gele of geeloranje pauzevlam is zichtbaar en dient niet voor verwarmen.'],
 ['Je wilt volgens het voorschrift rustig verwarmen. Welke onderwijsstand past?','Stille blauwe vlam',['Geeloranje pauzevlam','Stille blauwe vlam','Geen vlam'],'De stille blauwe vlam is bedoeld voor rustig verwarmen.'],
 ['De docent vraagt de onderwijsstand voor sterk verwarmen. Welke kies je?','Ruisende blauwe vlam',['Geeloranje pauzevlam','Ruisende blauwe vlam','Alleen de gaskraan dicht'],'Veel lucht geeft hier de ruisende blauwe onderwijsstand. Het model maakt geen geluid.'],
];
export const material13 = id => MATERIALS.find(m=>m.id===id);
export function evidence13(prior, result) {
 const ids=[...new Set([...(prior?.ids||[]),...(result.independent?[result.id]:[])])];
 const kinds=[...new Set([...(prior?.kinds||[]),...(result.independent?[result.kind]:[])])];
 return {ids,kinds,last:result.independent===true};
}
export const secure13 = e => (e?.ids?.length||0)>=2 && (e?.kinds?.length||0)>=2 && e.last;
