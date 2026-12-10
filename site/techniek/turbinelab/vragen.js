import {bank} from '../machines/gegevens.js';
export const questions=bank(
`
Welk onderdeel stuurt de stoom op een rotorschoep?|De leidschoep|De generator|Het aslager|De vaste schoepen leiden stoom naar de draaiende rij.
Welk onderdeel draait mee met de as?|De rotorschoep|Het turbinehuis|De vaste leidschoep|Druk- en snelheidskrachten op de rotor laten de as draaien.
Waar eindigt de stoomstroom?|Bij de stoomuitlaat|In de generatorwikkeling|In het aslager|Na de laatste trap stroomt de stoom uit het huis.
Lees de drukwaarden af van inlaat naar uitlaat. Wat gebeurt bij expansie?|De druk daalt|De druk stijgt in elke trap|De druk blijft vast op de inlaatwaarde|De toenemende ruimte helpt de uitzettende stoom door de trappen te voeren.
Wat is kenmerkend voor drukval in een ideale impulstrap?|De drukval zit vooral in de leidschoep|De drukval zit alleen in het lager|De drukval zit uitsluitend na de generator|In de vaste schoep wordt statische druk omgezet in snelheid.
Wat gebeurt in de rotorkanalen van een reactietrap?|De stoom expandeert ook in de rotor|De druk blijft daar per definitie exact gelijk|De stoom condenseert helemaal vóór de rotor|Uitbreiding van het drukverval naar de rotor geeft een reactiebijdrage.
De massastroom is 15 kg/s en de enthalpiedaling 300 kJ/kg. Wat is het adiabatische asvermogen?|4500 kW|450 kW|20 kW|Vermenigvuldig de massastroom met de enthalpiedaling per kilogram.
De generator krijgt 2000 kW van de turbine en werkt op 96%. Hoeveel elektrisch vermogen is beschikbaar?|1920 kW|2080 kW|80 kW|Het elektrische vermogen is 0,96 × 2000 kW.
`,
`
Welke rij verhoogt de lucht­druk bij binnenkomst?|De compressortrappen|De generatorlamellen|De uitlaat|De compressor maakt de lucht geschikt voor de verbrandingskamer.
Waar wordt energie als warmte aan de lucht toegevoegd?|In de verbrandingskamer|In het koude inlaatfilter|In het koellager|De verbrandingskamer levert de warme gasstroom naar de turbine.
Welk mechanisch onderdeel verbindt turbine en compressor?|De aandrijfas|De inlaatklep|De uitlaatdemper|De as brengt een deel van het opgewekte vermogen terug naar de compressor.
De turbine levert 40 MW en de compressor vraagt 18 MW. Hoeveel netto asvermogen blijft over?|22 MW|58 MW|18 MW|Compressorvermogen is intern verbruik. Trek het af van de turbine-uitgang.
Wat gebeurt met de temperatuur tijdens expansie in de turbine?|Ze daalt|Ze stijgt zonder warmtetoevoer|Ze moet op omgevingswaarde blijven|Het uitzettende gas levert arbeid en koelt af.
Waarom verbruikt de compressor bij een hogere drukverhouding doorgaans meer arbeid per kg lucht?|De lucht ondergaat een grotere druk- en temperatuurstijging|De lucht wordt door warmteverliezen onmiddellijk even koud|Het turbinetoerental is altijd nul|Voor een grotere stijging van de enthalpie is meer asarbeid nodig.
Hoe ziet ideale isentropische compressie eruit in een T-s-diagram?|Verticaal omhoog|Horizontaal naar rechts|Verticaal omlaag|De temperatuur stijgt en specifieke entropie blijft gelijk.
Wat verandert bij werkelijke adiabatische compressie naar dezelfde druk?|De eindtemperatuur en entropie zijn hoger|De entropie wordt negatief door wrijving|De eindtemperatuur blijft exact ideaal|Irreversibiliteit vraagt meer arbeid en verhoogt de entropie.
`,
`
Welke motor voert lucht buiten de kern om?|Turbofan|Turbojet|Stoomturbine|De fan voert een deel via het bypasskanaal.
Welk onderdeel versnelt lucht vóór de verbrandingskamer door de druk te verhogen?|De compressor|De uitlaat|Het lager|De compressor verhoogt de druk in de kern vóór warmte wordt toegevoegd.
Welke kant stroomt de uitlaatstraal bij voorwaartse stuwkracht op het vliegtuig?|Naar achteren|Verticaal naar boven|Naar voren|Stuwkracht volgt uit het achterwaarts versnellen van de lucht.
Wat betekent een bypassverhouding 5?|Per kg kernlucht stroomt 5 kg bypasslucht|5 kg brandstof per kg lucht|Kern- en bypasslucht gaan vijfmaal door de turbine|De verhouding vergelijkt de twee luchtmassastromen.
Bij 90 kg/s totaal en bypassverhouding 5, wat is de kernluchtmassastroom?|15 kg/s|18 kg/s|75 kg/s|De kern beslaat één van de zes gelijke delen.
Een turbojet versnelt 50 kg/s van 100 naar 340 m/s. Negeer brandstofmassa en drukstuwkracht. Wat is F?|12 kN|17 kN|5 kN|Vermenigvuldig 50 kg/s met het snelheidsverschil 240 m/s.
Waarom telt het model geen afzonderlijke drukstuwkracht op?|Het neemt aan dat de uitlaatdruk gelijk is aan de omgevingsdruk|Luchtdruk bestaat alleen in de inlaat|De drukstuwkracht is altijd groter dan de impulsstuwkracht|Met een aangepast mondstuk is (p-uit − p-omgeving) × A nul in het model.
Wat moet je bij gelijk kinetisch vermogen kiezen voor een grotere impulsverandering vanaf lage vliegsnelheid?|Veel massa iets versnellen|Weinig massa veel versnellen|Hetzelfde vermogen in de lagering laten verdwijnen|Kinetisch vermogen schaalt met het verschil van snelheidskwadraten. Veel massa bij kleine versnelling kan meer stuwkracht leveren.
`,
`
Welk onderdeel levert de meeste stuwkracht van een turboprop?|De propeller|De reductiekast zelf|De binnenwand van de brandstofleiding|De propeller versnelt de buitenlucht.
Wat verbindt de turbine met de propeller bij passend toerental?|Een as met reductiekast|Een druksensor in de uitlaat|Een open bypassleiding|De reductie maakt een lager propellertoerental mogelijk.
Welke stroom gaat door de gasturbinekern?|De kernlucht met brandstofproducten|Alle buitenlucht die de propeller versnelt|Alleen vloeibare brandstof zonder lucht|De propeller werkt grotendeels op omgevingslucht om de kern heen.
Toerental gaat van 12 000 naar 1800 omw/min. Wat doet bij ideaal constant vermogen het koppel?|Het wordt circa 6,7 keer zo groot|Het wordt circa 6,7 keer zo klein|Het blijft exact gelijk|Uit P = koppel × hoeksnelheid volgt het omgekeerde verband.
Waar gaat de kleine resterende stuwkrachtbijdrage vandaan?|De uitlaatgasstraal|De gesloten oliekast|De drukmeter|Ook de versnelling van het kernuitlaatgas levert impulsverandering.
Kies bij gelijke instellingen een hogere vliegsnelheid. Wat doet het impulsverschil per kg bij gelijk specifiek luchtvermogen?|Het wordt kleiner|Het wordt groter|Het blijft onafhankelijk van snelheid|Bij hogere beginsnelheid kost dezelfde extra snelheidsstap meer energie per kilogram.
Wat is een voordeel van een propeller bij relatief lage vliegsnelheid?|Veel lucht krijgt een kleine snelheidsverhoging|De propeller bereikt bij voorkeur hoge supersonische tipsnelheid|Het turbinevermogen gaat volledig als uitlaatwarmte verloren|Een groot massadebiet met bescheiden snelheidsstap geeft veel stuwkracht per luchtvermogen.
Een propeller levert 300 kW aan de lucht. Bij een effectieve snelheid van 75 m/s, welke kracht past bij P = Fv?|4 kN|40 kN|0,4 kN|Deel 300 000 W door 75 m/s.
`,
`
Welke turbine wordt door een vrije straal op bakjes aangedreven?|Pelton|Francis|Kaplan|Pelton gebruikt een straal en dubbele bakjes om impuls over te dragen.
Welke turbine heeft een propellervormige axiale loper?|Kaplan|Pelton|Francis|Kaplan heeft grote verstelbare schoepen rond de naaf.
Hoe stroomt water door een Francis-loper?|Radiaal naar binnen en axiaal eruit|Axiaal naar binnen en altijd tangentieel eruit|Alleen tangentieel langs bakjes|De gemengde stromingsrichting onderscheidt Francis van Pelton en Kaplan.
Kies een turbine voor een klein debiet uit een hoog bergreservoir met 320 m verval.|Pelton|Kaplan|Een open laagvervalrad|Hoog verval kan via een straalpijp een snelle straal geven.
Kies voor een riviercentrale met 8 m verval en groot debiet.|Kaplan|Pelton|Een stoomturbine|De axiale Kaplan kan grote volumestromen verwerken bij weinig verval.
Wat gebeurt met het hydraulisch vermogen als het debiet verdubbelt bij hetzelfde verval?|Het verdubbelt|Het verviervoudigt|Het halveert|Hydraulisch vermogen is ρgQH.
Bereken het hydraulisch vermogen bij 20 m en 5 m³/s. Neem ρ = 1000 kg/m³ en g = 9,81 m/s².|981 kW|98,1 kW|9,81 MW|Vermenigvuldig dichtheid, g, debiet en hoogte. Deel watt door 1000.
Bij 500 kW beschikbaar levert de as 425 kW. Hoe groot is het rendement?|85%|75%|118%|425 kW gedeeld door 500 kW is 0,85.
`,
`
Welk onderdeel zet in een stoomcentrale afgewerkte stoom opnieuw om in water?|De condensor|De generator|De brander|De condensor voert warmte af en brengt de stoom terug naar vloeibare vorm.
Waarom heeft een combinatiecentrale een afgassenketel?|Om warmte uit de uitlaat van de gasturbine aan de stoomkring te geven|Om de gasturbine te koelen met inlaatlucht uit het stuwmeer|Om elektriciteit direct in brandstof terug te veranderen|De ketel gebruikt uitlaatwarmte die anders grotendeels verloren gaat.
Wat geeft de breedte van een Sankey-stroom aan?|De hoeveelheid vermogen|De hoogte van een machine|De tijd sinds de start van de centrale|Een bredere baan staat voor meer energie per seconde.
Een centrale ontvangt 100 MW en levert 45 MW elektrisch. Hoeveel gaat naar verliezen en afgevoerde warmte?|55 MW|45 MW|145 MW|Uitgaande elektriciteit plus de reststroom is gelijk aan het ingangsvermogen.
Welke kringloop hoort bij de gasturbine?|Brayton|Rankine|Een kringloop met water in een voedingspomp en condensor|Brayton beschrijft compressie, warmtetoevoer, expansie en warmteafvoer van gas.
Wat doet de voedingspomp in Rankine?|De druk van vloeibaar water verhogen|Stoom samendrukken bij de turbine-uitlaat|Elektriciteit opwekken uit de condensor|Vloeistof op druk brengen kost door het kleine specifieke volume relatief weinig arbeid.
Waarom heeft ook een ideale warmtekringloop warmteafvoer?|Voor een herhalende kringloop moet warmte naar een koudere omgeving worden afgevoerd|Warmteafvoer komt uitsluitend van mechanische wrijving|Alle thermische energie blijft vanzelf in de generator|Ook een reversibele warmtemachine kan bij eindige temperaturen niet alle toegevoerde warmte in arbeid omzetten.
De gasturbine wint 36% van de ingaande warmte. De tweede kring levert 30% van 75% van de restwarmte. Wat wordt het totaalrendement?|50,4%|66,0%|58,5%|Tel bij 36% het extra deel 0,64 × 0,75 × 0,30 op.
`);
