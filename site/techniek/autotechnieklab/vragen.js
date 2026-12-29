import { brakeMechanism } from './model.js';
import { number } from './meting.js';

// Eerste keuze is juist. Per ronde wordt de plaats ervan gewisseld.
const q = (prompt, correct, wrong, hint, feedback) => ({ prompt, choices: [correct, ...wrong], hint, feedback });

const bank = {
  schijfrem: [
    q('Wat draait mee met het wiel?', 'De remschijf', ['De remklauw', 'De remleiding'], 'Volg de wielnaaf.', 'De schijf zit vast aan de wielnaaf. De klauw zit aan de ophanging.'),
    q('Hoe komt het buitenste blok tegen de schijf?', 'De zwevende klauw schuift.', ['Het buitenste blok draait.', 'De remschijf schuift naar buiten.'], 'Denk aan de reactie op de kracht van de zuiger.', 'De zuiger duwt binnen. De reactiekracht verplaatst de klauw met het buitenste blok.'),
    q('Wat gebeurt er met de zuigerkracht bij tweemaal zoveel remdruk?', 'De kracht verdubbelt.', ['De kracht halveert.', 'De kracht wordt viermaal zo groot.'], 'Verander alleen p in F = p · A.', 'Bij gelijk zuigeroppervlak is de kracht recht evenredig met de druk.'),
    q('Je houdt de remdruk gelijk en verdubbelt de zuigerdiameter. Hoe verandert de zuigerkracht?', 'Viermaal zo groot', ['Tweemaal zo groot', 'Even groot'], 'De oppervlakte van de zuiger is πr².', 'De straal verdubbelt. De oppervlakte en dus de kracht worden vier keer zo groot.'),
    q('Wat zorgt voor het remkoppel op de schijf?', 'Wrijving langs de schijf', ['Vloeistofdruk langs de naaf', 'Normaalkracht loodrecht op de schijf alleen'], 'Welke kracht werkt tegen de draairichting in?', 'De wrijvingskracht werkt langs de schijf op afstand van de as.'),
  ],
  trommelrem: [
    q('Waar raken de schoenen de trommel?', 'Aan de binnenkant', ['Aan de buitenkant', 'Op de wielnaaf'], 'De wielcilinder duwt de schoenen naar buiten.', 'De voeringen drukken van binnenuit tegen de draaiende trommel.'),
    q('Wat beweegt de schoenen uit elkaar?', 'De zuigers van de wielcilinder', ['De terugtrekveren', 'De vaste steunpunten'], 'Volg de remdruk tot waar die een kracht levert.', 'De druk duwt beide zuigers uit elkaar.'),
    q('Wat trekt de schoenen vrij bij loslaten?', 'De terugtrekveren', ['De wrijving van de trommel', 'De druk in de wielcilinder'], 'Bedenk waar energie is opgeslagen toen de schoenen uit elkaar gingen.', 'De veren trekken samen als de druk wegvalt.'),
    q('Waarom drukt de oplopende schoen sterker aan?', 'De draaiende trommel trekt hem vaster.', ['Die krijgt een hogere vloeistofdruk.', 'De trommel draait daar sneller.'], 'Kijk naar de richting van de wrijvingskracht ten opzichte van het steunpunt.', 'Wrijving helpt de oplopende schoen naar buiten te drukken.'),
    q('Wat gebeurt er met de rol van de twee schoenen als je de draairichting omkeert?', 'De oplopende en aflopende schoen wisselen van rol.', ['Beide schoenen worden oplopend.', 'Er verandert niets aan de rol.'], 'De wrijvingskracht keert om.', 'Wat eerder tegen het aandrukken in werkte, helpt nu mee.'),
    q('Beide zuigers zijn even groot. Welke hydraulische kracht leveren ze bij dezelfde druk?', 'Even grote kracht in tegengestelde richting', ['De oplopende schoen krijgt meer zuigerkracht.', 'De aflopende schoen krijgt meer zuigerkracht.'], 'F = p · A geldt voor elke zuiger afzonderlijk.', 'De verschillen bij de voering ontstaan door wrijving en hefboomwerking. De zuigerkrachten zijn even groot.'),
  ],
  abs: [
    q('Wat meet de wielsensor direct?', 'Het wieltoerental', ['De remweg', 'De remdruk'], 'De sensor telt passerende markeringen van een draaiend deel.', 'De snelheid waarmee markeringen passeren geeft het toerental.'),
    q('De auto beweegt terwijl het wiel stilstaat. Hoeveel remslip heeft het wiel?', '100%', ['0%', '50%'], 'Bij vrij rollen is de slip nul.', 'Het snelheidsverschil tussen auto en wielomtrek is even groot als de voertuigsnelheid.'),
    q('Wat doet de ABS-regelaar bij te veel slip?', 'De remdruk laten dalen', ['De remdruk blijven verhogen', 'De sensor uitschakelen'], 'Het wiel moet weer sneller gaan draaien.', 'Bij lagere remdruk kan het wiel herstellen en weer gaan draaien.'),
    q('Waarom kan de remweg op los grind zonder ABS korter zijn?', 'Grind hoopt zich op voor het geblokkeerde wiel.', ['Zonder ABS wordt de auto lichter.', 'Een wiel met ABS heeft altijd 100% slip.'], 'Denk aan wat de band voor zich uit schuift.', 'De ophoping kan extra weerstand geven. De geblokkeerde band houdt weinig stuurvermogen over.'),
    q('Wat moet je gelijk houden om op één ondergrond alleen ABS te vergelijken?', 'Beginsnelheid en pedaalvraag', ['Alleen de gemeten remweg', 'Alleen de grafiekschaal'], 'Verander in beide proeven zo weinig mogelijk.', 'Snelheid en pedaalvraag beïnvloeden slip en remweg ook.'),
    q('De auto rijdt 20 m/s. De wielomtrek beweegt met 16 m/s. Hoe groot is de slip?', '20%', ['25%', '80%'], 'Deel het snelheidsverschil door de voertuigsnelheid.', '(20 − 16) / 20 = 0,20. Dat is 20%.'),
  ],
  esp: [
    q('Welke meting vertelt hoe snel de carrosserie om de verticale as draait?', 'De giersnelheid', ['De remdruk', 'De veerweg'], 'Denk aan het draaien van de auto in bovenaanzicht.', 'De giersensor meet de draaiing om de verticale as.'),
    q('De vooras bereikt de gripgrens eerst en de auto draait te weinig. Hoe heet dat?', 'Onderstuur', ['Overstuur', 'Resonantie'], 'De auto loopt naar buiten over de voorwielen.', 'Bij onderstuur draait de auto minder dan gevraagd.'),
    q('De achterkant glijdt naar buiten en de auto draait te veel. Hoe heet dat?', 'Overstuur', ['Onderstuur', 'Rechtuit slippen'], 'Vergelijk de draaiing met de stuurwens.', 'Bij overstuur draait de auto meer dan gevraagd.'),
    q('Welk wiel kan ESP remmen bij onderstuur in een bocht naar links?', 'Linksachter', ['Rechtsvoor', 'Rechtsachter'], 'De ingreep moet de auto verder naar links draaien.', 'Het binnenste achterwiel levert een draaimoment de bocht in.'),
    q('Welk wiel kan ESP remmen bij overstuur in een bocht naar rechts?', 'Linksvoor', ['Rechtsachter', 'Rechtsvoor'], 'De ingreep moet de draaiing naar rechts tegenwerken.', 'Het buitenste voorwiel helpt de draaiing afremmen. In deze bocht is dat linksvoor.'),
    q('Waarom kan ESP een te snelle bocht op ijs soms niet meer corrigeren?', 'De banden hebben weinig grip voor rem- en dwarskracht.', ['De stuurhoeksensor meet geen hoek op ijs.', 'ESP kan alleen bij stilstand remmen.'], 'ESP moet via de banden een kracht op de weg zetten.', 'De ingreep gebruikt de beschikbare grip. Die blijft op ijs beperkt.'),
  ],
  sturen: [
    q('Welk onderdeel zet draaien om in schuiven?', 'Rondsel met tandheugel', ['Terugtrekveer', 'Wielcilinder'], 'Zoek een klein tandwiel en een rechte rij tanden.', 'Het rondsel drijft de tandheugel aan.'),
    q('Wat levert de hulpkracht bij hydraulische stuurbekrachtiging?', 'Een drukverschil over een zuiger', ['Een ABS-sensor', 'Een veer in de carrosserie'], 'Bedenk hoe vloeistofdruk kracht kan leveren.', 'De regelklep stuurt druk naar één zijde van de zuiger.'),
    q('Wat levert de hulpkracht bij elektrische stuurbekrachtiging?', 'Een elektromotor', ['Een remcilinder', 'Een dampveer'], 'De regelaar stuurt stroom naar de actuator.', 'De motor levert via een overbrenging kracht aan het stuurmechanisme.'),
    q('Waarom gebruik je in elektrische stuurhulp een koppelsensor?', 'Om te meten hoeveel en welke kant op de bestuurder aan het stuur draait', ['Om de wielvlucht te berekenen', 'Om de remtemperatuur te meten'], 'Stel je voor dat de hulp mee moet duwen met de bestuurder.', 'Het gemeten stuurkoppel geeft de regelaar informatie over richting en benodigde hulp.'),
    q('Er is 1.500 N nodig op de tandheugel. De hulp levert 1.000 N. Wat levert de bestuurder op de tandheugel?', '500 N', ['1.500 N', '2.500 N'], 'De twee krachten tellen op tot de gevraagde kracht.', 'De bestuurder levert het verschil. 1.500 − 1.000 = 500 N.'),
    q('De hulpkracht valt weg terwijl de benodigde kracht gelijk blijft. Wat voel je?', 'Je hebt meer handkoppel nodig.', ['Het stuur wordt lichter.', 'Het handkoppel blijft gelijk.'], 'Wie levert nu het deel dat de hulp eerder leverde?', 'De mechanische verbinding blijft werken en de bestuurder levert meer kracht.'),
  ],
  vering: [
    q('Welke grootheid bepaalt de kracht van een lineaire veer bij gelijke veerconstante?', 'De relatieve verplaatsing', ['De relatieve snelheid', 'Het toerental van het wiel'], 'Denk aan hoever de veer is ingedrukt.', 'De kracht is recht evenredig met de verandering in veerlengte.'),
    q('Wanneer levert een lineaire schokdemper geen kracht?', 'Als beide uiteinden dezelfde snelheid hebben', ['Altijd als de veer is ingedrukt', 'Zodra het wiel de drempel raakt'], 'De demper werkt het verschil in snelheid tegen.', 'Zonder relatieve snelheid verandert de lengte van de demper niet.'),
    q('Wat gebeurt er na een drempel bij meer demping binnen normale waarden?', 'De carrosserie trilt korter na.', ['De carrosserie trilt steeds harder.', 'De veerconstante wordt hoger.'], 'De demper voert bewegingsenergie af als warmte.', 'De demper maakt de uitwijking per trilling kleiner.'),
    q('Bij welke golfslag kan de auto sterk blijven trillen?', 'Rond de eigenfrequentie bij weinig demping', ['Alleen bij nul golven per seconde', 'Alleen bij viermaal de eigenfrequentie'], 'Elke volgende golf kan de beweging versterken.', 'Opeenvolgende golven kunnen rond de eigenfrequentie energie blijven toevoegen.'),
    q('Wat doet extra carrosseriemassa met de geschatte eigenfrequentie bij gelijke veer?', 'Die daalt.', ['Die stijgt.', 'Die blijft gelijk.'], 'In √(k/m) staat massa onder de breukstreep.', 'De zwaardere carrosserie trilt trager bij dezelfde veerconstante.'),
    q('Een veer van 20 kN/m wordt 30 mm ingedrukt. Hoe groot is de veerkracht?', '600 N', ['60 N', '6.000 N'], 'Reken om naar N/m en m.', '20.000 N/m × 0,030 m = 600 N.'),
  ],
  ophanging: [
    q('Wat verbinden de draagarmen met de carrosserie?', 'De fusee bij het wiel', ['Het stuurwiel', 'De remleiding'], 'Volg de armen naar de twee buitenste kogelgewrichten.', 'De armen geleiden de fusee tijdens in- en uitveren.'),
    q('Wat betekent negatieve wielvlucht?', 'De bovenkant van het wiel helt naar binnen.', ['De achterkant van het wiel draait naar buiten.', 'De band rolt achteruit.'], 'Bekijk het wiel recht van voren.', 'Wielvlucht is de hoek van het wiel in vooraanzicht.'),
    q('Waarom kan wielvlucht bij inveren veranderen?', 'Bovenste en onderste gewricht volgen verschillende bogen.', ['De fusee wordt korter.', 'De band wordt door de arm breder.'], 'Een korte arm volgt een kleinere cirkel.', 'Het verschil in zijwaartse beweging kantelt de vaste fusee.'),
    q('Wat doet de rolhoek als links en rechts evenveel omhoog gaan?', 'Die blijft nul.', ['Die wordt groot naar rechts.', 'Die wordt groot naar links.'], 'Rol vraagt in deze proef een hoogteverschil.', 'Twee gelijke drempels geven heffen zonder rollen.'),
    q('Waardoor kan de wielvlucht ten opzichte van de weg veranderen bij even lange parallelle armen?', 'Door een kantelende carrosserie', ['Door een korter wordende bovenarm', 'Door een stilstaande demper'], 'Onderscheid de hoek ten opzichte van de carrosserie van die ten opzichte van de weg.', 'De armen houden de fusee parallel aan de carrosserie. Als die rolt, kantelt het wiel mee.'),
    q('Je zet volgen op 0% en rijdt rechts op een drempel. Wat verandert bij een korte bovenarm?', 'Rechts verandert de wielvlucht terwijl de carrosserie horizontaal blijft.', ['Alleen links verandert de wielvlucht.', 'De carrosserie helt mee en beide wielhoeken blijven gelijk.'], 'Bij 0% is de carrosserie in deze proef vastgezet.', 'Vooral het rechterwiel veert in. De ongelijke armlengten laten de fusee kantelen.'),
  ],
  gewicht: [
    q('Je remt hard. Welke wielen dragen dan het meest?', 'De voorwielen', ['De achterwielen', 'Alle wielen evenveel'], 'Denk aan de neus van de auto. Gaat die omlaag of omhoog?', 'De remkracht werkt bij de weg, onder het zwaartepunt. Daardoor komt er meer last op de vooras.'),
    q('Verandert het totale gewicht van de auto als je remt?', 'Nee, alleen de verdeling verandert.', ['Ja, de auto wordt zwaarder.', 'Ja, de auto wordt lichter.'], 'Tel de last van beide assen op, voor en tijdens het remmen.', 'Wat de vooras erbij krijgt, gaat er bij de achteras af.'),
    q('Je rijdt twee keer zo snel. Hoe verandert de remweg bij dezelfde vertraging?', 'Vier keer zo lang', ['Twee keer zo lang', 'Even lang'], 'Kijk naar het kwadraat in v² / (2a).', '2 × 2 = 4. De remweg groeit met het kwadraat van de snelheid.'),
    q('Je rijdt twee keer zo snel. Hoe verandert de reactieafstand?', 'Twee keer zo lang', ['Vier keer zo lang', 'Even lang'], 'Tijdens je reactietijd is de snelheid nog constant.', 'Afstand = snelheid × tijd. De reactietijd blijft gelijk.'),
    q('De pijl in de gripcirkel raakt de rand. Je trapt nog harder op de rem. Wat gebeurt er met de vertraging?', 'Die wordt niet groter.', ['Die wordt twee keer zo groot.', 'Die wordt nul.'], 'Wat betekent de rand van de cirkel?', 'De rand is de grens van de grip. Meer trappen geeft geen extra remkracht. Zonder ABS blokkeren de wielen.'),
    q('Twee auto’s hebben dezelfde banden en ideale remmen. De ene is twee keer zo zwaar. Wat zegt dit model over de remweg bij een noodstop?', 'Beide remwegen zijn even lang.', ['De zware auto heeft een twee keer zo lange remweg.', 'De zware auto heeft een half zo lange remweg.'], 'Meer massa vraagt meer remkracht. Wat gebeurt er met de grip?', 'De benodigde kracht en de grip worden allebei twee keer zo groot. In het echt kunnen zware voertuigen toch slechter remmen, bijvoorbeeld door hete remmen of andere banden.'),
  ],
};

export const roundLength = 6;
export const mastery = 5;
export const sourceQuestions = bank;

export function makeRound(id, random = Math.random) {
  const questions = [...bank[id]];
  if (id === 'schijfrem') {
    const pressure = [20, 40, 60, 80][Math.floor(random() * 4)];
    const answer = brakeMechanism(id, pressure, 40, 0.35).pistonForce;
    const format = n => `circa ${number(n, 0)} N`;
    questions.push(q(`Een zuiger van 40 mm krijgt ${pressure} bar. Hoe groot is de kracht per blok?`,
      format(answer), [format(answer * 2), format(answer / 4)], 'Gebruik de straal van 0,020 m en 100.000 Pa per bar.',
      `Met p · πr² krijg je ${format(answer)} per blok. Beide blokken samen leveren tweemaal die aandrukkracht.`));
  }
  const shuffle = values => {
    const array = [...values];
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
  };
  return shuffle(questions).map(question => ({ ...question, correct: question.choices[0], choices: shuffle(question.choices) }));
}
