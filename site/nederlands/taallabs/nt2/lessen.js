// Lesdata blijft Nederlandstalig. Steuntalen gebruiken deze vaste les- en oefening-ID's.
const les = (id, niveau, titel, uitleg, tip, soort, regels) => ({
  id, niveau, titel, uitleg, tip, soort,
  kaarten: regels.map(([vraag, antwoord, fout1, fout2, voorbeeld, beeld], i) => ({
    id: `${id}-${i + 1}`, vraag, antwoord, opties: [antwoord, fout1, fout2], voorbeeld, beeld,
    blokken: soort === 'bouw' ? fout1.split('|') : null
  }))
});
export const lessen = [
  les('alfabet','pre-A1','Het alfabet','Het alfabet heeft 26 letters. Kies een letter, bekijk de hoofdletter en de kleine letter, en luister naar een voorbeeld. Een letter heeft een naam. In een woord hoor je een klank. Bij maan hoor je vooraan de klank m. De naam van de letter is em.','Luister naar het begin van het woord. Denk aan de letters waarmee je dit woord schrijft.','luister',[
    ['Met welke letter begint dit woord?','a','o','e','appel','A a'],
    ['Met welke letter begint dit woord?','b','d','p','boek','B b'],
    ['Met welke letter begint dit woord?','c','t','f','citroen','C c'],
    ['Met welke letter begint dit woord?','d','b','t','deur','D d'],
    ['Met welke letter begint dit woord?','e','a','i','elf','E e'],
    ['Met welke letter begint dit woord?','f','v','s','fiets','F f'],
    ['Met welke letter begint dit woord?','g','h','k','geit','G g'],
    ['Met welke letter begint dit woord?','h','g','f','huis','H h'],
    ['Met welke letter begint dit woord?','i','e','u','inkt','I i'],
    ['Met welke letter begint dit woord?','j','l','g','jas','J j'],
    ['Met welke letter begint dit woord?','k','t','g','kat','K k'],
    ['Met welke letter begint dit woord?','l','r','n','lamp','L l'],
    ['Met welke letter begint dit woord?','m','n','s','maan','M m'],
    ['Met welke letter begint dit woord?','n','m','l','neus','N n'],
    ['Met welke letter begint dit woord?','o','a','u','olifant','O o'],
    ['Met welke letter begint dit woord?','p','b','t','pen','P p'],
    ['Met welke letter begint dit woord?','q','b','d','quiz','Q q'],
    ['Met welke letter begint dit woord?','r','l','n','raam','R r'],
    ['Met welke letter begint dit woord?','s','z','m','sap','S s'],
    ['Met welke letter begint dit woord?','t','k','d','tas','T t'],
    ['Met welke letter begint dit woord?','u','i','o','uil','U u'],
    ['Met welke letter begint dit woord?','v','s','b','vis','V v'],
    ['Met welke letter begint dit woord?','w','v','b','water','W w'],
    ['Met welke letter begint dit woord?','x','t','k','xylofoon','X x'],
    ['Met welke letter begint dit woord?','y','g','i','yoghurt','Y y'],
    ['Met welke letter begint dit woord?','z','s','n','zon','Z z']
  ]),
  les('klinkers','pre-A1','Eén klank, één of twee letters','Sommige klanken schrijf je met twee letters. In maan hoor je aa. In boek hoor je oe. De letters naast elkaar vormen samen één klinkerklank.','Zeg het woord langzaam. Luister naar de klinker tussen de medeklinkers.','luister',[
    ['Welke klinker schrijf je in dit woord?','aa','a','oo','maan','aa'],
    ['Welke klinker schrijf je in dit woord?','a','aa','o','man','a'],
    ['Welke klinker schrijf je in dit woord?','oe','oo','eu','boek','oe'],
    ['Welke klinker schrijf je in dit woord?','ie','ei','ee','fiets','ie'],
    ['Welke klinker schrijf je in dit woord?','uu','oe','eu','muur','uu'],
    ['Welke klinker schrijf je in dit woord?','ui','ou','uu','huis','ui'],
    ['Welke klinker schrijf je in dit woord?','eu','oe','ee','neus','eu'],
    ['Welke klinker schrijf je in dit woord?','oo','oe','aa','boom','oo'],
    ['Welke klinker schrijf je in dit woord?','ee','ie','ei','teen','ee'],
    ['Hoe schrijf je de klinker in dit woord?','ei','ee','ie','trein','ei'],
    ['Hoe schrijf je de klinker in dit woord?','ij','ie','ui','pijn','ij'],
    ['Hoe schrijf je de klinker in dit woord?','ou','oo','oe','hout','ou'],
    ['Hoe schrijf je de klinker in dit woord?','au','aa','uu','saus','au']
  ]),
  les('woorden','pre-A1','Woorden om je heen','Leer een woord samen met de of het en met een voorbeeld. Zo kun je het woord meteen gebruiken.','Zoek in de omschrijving wat je met het voorwerp doet.','kies',[
    ['Waar schrijf je mee?','de pen','de deur','het glas','Ik schrijf met een pen.','✎'],
    ['Waar drink je uit?','het glas','het raam','de stoel','Ik drink uit een glas.',''],
    ['Wat doe je open om naar buiten te gaan?','de deur','de pen','het bord','Ik doe de deur open.',''],
    ['Waar kun je op zitten?','de stoel','het boek','de jas','Ik zit op de stoel.',''],
    ['Wat trek je aan als het buiten koud is?','de jas','de tafel','het raam','Ik trek mijn jas aan.',''],
    ['Waar kijk je doorheen naar buiten?','het raam','de tas','de klok','Ik kijk door het raam.','']
  ]),
  les('lidwoorden','A1','Lidwoorden en meervoud','Leer bij elk zelfstandig naamwoord de of het: de stoel, het raam. In het meervoud gebruik je de: de stoelen, de ramen. Een verkleinwoord krijgt altijd het: het stoeltje.','Bepaal eerst of je één ding of meer dingen bedoelt.','kies',[
    ['Maak af: Ik doe … raam open.','het','de','den','Ik doe het raam open.'],
    ['Maak af: … ramen staan open.','De','Het','Den','De ramen staan open.'],
    ['Meer dan één boek: twee …','boeken','boeks','booken','Ik lees twee boeken.'],
    ['Meer dan één tafel: drie …','tafels','tafelen','tafel','Er staan drie tafels.'],
    ['Meer dan één klas: vier …','klassen','klasen','klass','De school heeft vier klassen.'],
    ['Maak af: Ik pak … kleine boekje.','het','de','den','Ik pak het kleine boekje.']
  ]),
  les('voornaamwoorden','A1','Ik, jij, mijn, jouw','Een persoonlijk voornaamwoord kan een naam vervangen: Sara leest → zij leest. Een bezittelijk voornaamwoord geeft aan van wie iets is: mijn boek, jouw tas.','Zoek eerst wie iets doet of van wie iets is.','kies',[
    ['Sara leest. … leest een boek.','Zij','Wij','Ik','Zij leest een boek.'],
    ['Ali en ik lopen. … lopen naar school.','Wij','Jij','Hij','Wij lopen naar school.'],
    ['De tas is van mij. Dit is … tas.','mijn','jouw','haar','Dit is mijn tas.'],
    ['Het boek is van jou. Dit is … boek.','jouw','mijn','hun','Dit is jouw boek.'],
    ['Wij wonen hier. Dit is … huis.','ons','onze','hun','Dit is ons huis.'],
    ['Wij zitten hier. Dit is … klas.','onze','ons','jullie','Dit is onze klas.']
  ]),
  les('werkwoorden','A1','Werkwoorden in de tegenwoordige tijd','Je past de persoonsvorm aan het onderwerp aan. Ik loop, jij loopt, zij loopt, wij lopen. Bij een vraag met jij achter de persoonsvorm valt de uitgang -t weg: loop jij?','Zoek het onderwerp. Is het ik, jij, hij/zij of een meervoud?','kies',[
    ['Ik … elke dag naar school. (lopen)','loop','loopt','lopen','Ik loop elke dag naar school.'],
    ['Jij … in Utrecht. (wonen)','woont','woon','wonen','Jij woont in Utrecht.'],
    ['… jij in Utrecht? (wonen)','Woon','Woont','Wonen','Woon jij in Utrecht?'],
    ['Wij … Nederlands. (leren)','leren','leert','leer','Wij leren Nederlands.'],
    ['Omar … een fiets. (hebben)','heeft','heb','hebben','Omar heeft een fiets.'],
    ['Ik … vandaag op school. (zijn)','ben','bent','is','Ik ben vandaag op school.']
  ]),
  les('volgorde','A2','Hoofdzinnen bouwen','In een gewone hoofdzin staat de persoonsvorm op plaats twee. Dat is het tweede zinsdeel, niet altijd het tweede woord. Begin je met morgen, dan volgt de persoonsvorm vóór het onderwerp.','Zet het opgegeven eerste zinsdeel vooraan. Daarna volgt de persoonsvorm.','bouw',[
    ['Maak een zin. Begin met Ik en eindig met naar school.','Ik ga morgen naar school.','morgen|naar school|ga|Ik','','Ik ga morgen naar school.'],
    ['Maak een zin. Begin met Morgen.','Morgen ga ik naar school.','naar school|ga|Morgen|ik','','Morgen ga ik naar school.'],
    ['Maak een zin. Begin met Na de pauze.','Na de pauze werken we samen.','we|samen|Na de pauze|werken','','Na de pauze werken we samen.'],
    ['Maak een zin. Begin met We en eindig met thuis.','We werken vandaag thuis.','thuis|vandaag|werken|We','','We werken vandaag thuis.'],
    ['Maak een zin. Begin met In de les. Noor leest iets.','In de les leest Noor een tekst.','een tekst|In de les|Noor|leest','','In de les leest Noor een tekst.'],
    ['Maak een zin. Begin met De bus.','De bus vertrekt om negen uur.','om negen uur|vertrekt|De bus','','De bus vertrekt om negen uur.']
  ]),
  les('vragen','A1','Vragen en ontkennen','Bij een ja-neevraag komt de persoonsvorm vooraan: Kom je? Bij een vraag met waar, wie of wanneer volgt de persoonsvorm op het vraagwoord. Gebruik geen bij een onbepaald zelfstandig naamwoord: een pen → geen pen.','Kijk of er een vraagwoord staat. Let bij ontkennen op een: een fiets → geen fiets.','kies',[
    ['Vraag of iemand morgen komt.','Kom je morgen?','Morgen je komt?','Je komen morgen?','Kom je morgen?'],
    ['Vraag naar een plaats.','Waar woon je?','Wie woon je?','Wanneer woon je?','Waar woon je?'],
    ['Antwoord met een ontkenning: Heb je een pen?','Ik heb geen pen.','Ik heb niet pen.','Ik geen heb pen.','Ik heb geen pen.'],
    ['Ontken: Ik kom vandaag.','Ik kom vandaag niet.','Ik kom vandaag geen.','Ik niet kom vandaag.','Ik kom vandaag niet.'],
    ['Vraag naar de tijd van vertrek.','Wanneer vertrekt de bus?','Wie vertrekt de bus?','Wat vertrekt de bus?','Wanneer vertrekt de bus?'],
    ['Maak een ja-neevraag: Jij kunt helpen.','Kun jij helpen?','Kunnen jij helpen?','Jij helpen kunt?','Kun jij helpen?']
  ]),
  les('tijd','A2','Tijdsaanduidingen en verleden','Gebruik om bij een kloktijd en op bij een dag: om acht uur, op maandag. Gisteren wijst naar het verleden. Bij een afgeronde handeling gebruik je vaak hebben of zijn met een voltooid deelwoord.','Zoek het tijdwoord. Kijk of je een dag, een kloktijd, verleden of toekomst bedoelt.','kies',[
    ['De les begint … half negen.','om','op','in','De les begint om half negen.'],
    ['De school is … maandag dicht.','op','om','sinds','De school is op maandag dicht.'],
    ['Het is maandag. Welke dag is morgen?','dinsdag','zondag','maandag','Morgen is het dinsdag.'],
    ['Gisteren … ik mijn huiswerk gemaakt.','heb','ben','was','Gisteren heb ik mijn huiswerk gemaakt.'],
    ['Zij … gisteren naar huis gegaan.','is','heeft','hebben','Zij is gisteren naar huis gegaan.'],
    ['Morgen … ik mijn docent bellen.','ga','heb','ben','Morgen ga ik mijn docent bellen.']
  ]),
  les('school','A2','Schooltaal lezen','In opdrachten vertelt een werkwoord wat je moet doen. Vergelijk betekent: zoek verschillen of overeenkomsten. Licht toe betekent: leg je antwoord uit.','Zoek het opdrachtwoord of lees de hele mededeling nog eens.','lees',[
    ['Welke handeling vraagt de docent?','Geef één reden.','Lees alleen de titel.','Kies twee plaatjes.','Licht je keuze toe met één reden.'],
    ['Hoeveel dingen moet je opschrijven?','twee','één','drie','Noem twee verschillen tussen de foto’s.'],
    ['Wat moet je meenemen?','een woordenboek','een schrift','een rekenmachine','Neem morgen alleen je woordenboek mee.'],
    ['Hoe laat begint de les vandaag?','10.00 uur','09.00 uur','11.00 uur','De les begint vandaag om tien uur, een uur later dan normaal.'],
    ['Wat moet je doen na het lezen?','Geef antwoord op vraag 3.','Begin bij vraag 1.','Lever je boek in.','Lees de tekst en beantwoord daarna vraag drie.'],
    ['Waar vind je de uitleg?','op bladzijde twaalf','op bladzijde twee','op bladzijde twintig','Lees de uitleg op bladzijde twaalf. Maak dan opdracht twee.']
  ]),
  les('dagelijks','A2','Dagelijkse mededelingen horen','Luister eerst naar de situatie. Luister daarna naar één belangrijk detail, zoals de plaats, prijs of tijd.','Luister nog eens langzaam en let op het detail uit de vraag.','luister',[
    ['Van welk spoor vertrekt de trein?','spoor vijf','spoor twee','spoor zeven','De trein naar Leiden vertrekt van spoor vijf.'],
    ['Hoe laat is de afspraak?','half drie','drie uur','half vier','Uw afspraak is om half drie.'],
    ['Wat kost het brood?','twee euro','drie euro','vijf euro','Het brood kost twee euro.'],
    ['Waar stap je uit?','bij het station','bij de markt','bij de school','Stap bij het station uit en loop naar links.'],
    ['Op welke dag is de winkel dicht?','maandag','woensdag','zaterdag','Op maandag zijn we de hele dag gesloten.'],
    ['Wat heb je nodig?','je identiteitskaart','je treinkaartje','je schoolboek','Neem bij uw eerste bezoek uw identiteitskaart mee.']
  ]),
  les('verband','B1','Verbanden lezen','Omdat geeft een reden. Maar geeft een tegenstelling. Bij als volgt een voorwaarde. In deze bijzinnen staat de persoonsvorm vaak achteraan.','Zoek eerst het verbindingswoord. Lees daarna welk verband het aangeeft.','lees',[
    ['Waarom vertrekt Sam eerder?','De bus rijdt minder vaak.','Sam wil boodschappen doen.','De les begint later.','Sam vertrekt eerder, omdat de bus vandaag minder vaak rijdt.'],
    ['Wat doet de leerling waarschijnlijk nog?','De docent bellen.','Alleen e-mail lezen.','Naar huis fietsen.','Ik heb al gemaild, maar ik bel de docent voor de zekerheid ook.'],
    ['Wanneer mag je binnen wachten?','als het regent','alleen na school','als het zonnig is','Als het regent, mag je binnen wachten.'],
    ['Wat is het gevolg van de lekkage?','Een andere ingang gebruiken.','De les afzeggen.','De deur openlaten.','Door een lekkage is de hoofdingang dicht. Gebruik daarom de zijdeur.'],
    ['Wat probeert de schrijver te bereiken?','Een nieuw tijdstip afspreken.','De afspraak bevestigen.','Het adres opvragen.','Het lukt me niet om om tien uur te komen. Zou het ook om elf uur kunnen?'],
    ['Wat moet je vóór vrijdag doen?','Je aanmelden.','De cursus afmaken.','Een nieuwe datum kiezen.','Je kunt meedoen aan de cursus, mits je je vóór vrijdag aanmeldt.']
  ]),
  les('schoolgesprek','B1','Een schoolgesprek horen','In een schoolgesprek zegt iemand soms indirect wat er moet gebeuren. Luister naar het verschil tussen wat al vaststaat en wat nog afgesproken moet worden.','Luister naar woorden als toch, uiterlijk en alleen als. Wat betekent dat voor de afspraak?','luister',[
    ['Wanneer hoeft de leerling pas in te leveren?','vrijdag','woensdag','maandag','Normaal lever je op woensdag in. Voor deze opdracht mag het uiterlijk vrijdag.'],
    ['Wat moet de leerling eerst doen?','De docent mailen.','Meteen naar huis gaan.','Voor de groep spreken.','Als je niet kunt presenteren, mail me dan vandaag even. Daarna plannen we iets nieuws.'],
    ['Welk deel van het werk krijgt voorrang?','De berekening controleren.','Een nieuw voorblad maken.','Het verslag afdrukken.','Het voorblad ziet er goed uit. Kijk eerst nog even na of de berekening klopt.'],
    ['Gaat de les op dinsdag door?','Ja, in een ander lokaal.','Ja, in hetzelfde lokaal.','Nee, de les valt uit.','De les van dinsdag gaat toch door, maar we zitten in lokaal twaalf in plaats van twintig.'],
    ['Waarmee stemt de docent alleen onder een voorwaarde in?','op donderdag presenteren','de tekst opnieuw lezen','later op woensdag komen','Je kunt donderdag presenteren, als je je tekst vóór woensdag stuurt.'],
    ['Wat betekent de laatste zin van de docent?','Je kunt eerst uitleg vragen.','Je moet weg als je het niet snapt.','Je moet een andere opdracht kiezen.','Je kunt gerust nog even langskomen als de opdracht niet duidelijk is.']
  ]),
  // Vakwoorden voor de profielen van vmbo 3 en 4 (basis en kader). Gebaseerd op NT2 Taalspellen van Herman Boerma (hbdocent), met toestemming; nagelezen en herschreven.
  les('vak-zorg','vak','Zorg en welzijn: woorden','In de zorg help je mensen. Iemand die zorg of hulp krijgt, heet een cliënt. Je werkt schoon en veilig. Leer elk woord samen met een voorbeeldzin.','Lees de vraag goed. Denk aan wat je in de zorg doet.','kies',[
    ['Wat betekent desinfecteren?','ziektekiemen doden met een middel','iets netjes opruimen','iemand eten geven','Ik desinfecteer de tafel na het eten.'],
    ['Waarom draag je handschoenen bij het verzorgen?','zodat je geen ziektekiemen overbrengt','zodat je handen warm blijven','zodat je sneller kunt werken','Ik draag handschoenen als ik een wond verzorg.'],
    ['Wie is de cliënt?','iemand die zorg of hulp krijgt','iemand die in de zorg werkt','iemand die een winkel heeft','De cliënt krijgt elke ochtend hulp bij het douchen.'],
    ['Wat betekent geduldig?','rustig blijven, ook als iets lang duurt','snel boos worden','hard praten','Ik blijf geduldig als meneer langzaam loopt.'],
    ['Je gaat naar de kamer van een cliënt. Wat doe je eerst?','kloppen','meteen naar binnen gaan','hard roepen','Ik klop op de deur en wacht even.'],
    ['Wie is je begeleider op je stage?','de persoon die jou op je stage helpt','een cliënt die hulp krijgt','een klasgenoot','Mijn begeleider legt uit wat ik moet doen.']
  ]),
  les('vak-zorg-zinnen','vak','Zorg en welzijn: zinnen','Een gewone zin begint met het onderwerp of met een woord als elke ochtend. De persoonsvorm staat op plaats twee. Daarna volgt de rest van de zin.','Zet het opgegeven eerste deel vooraan. Daarna volgt de persoonsvorm.','bouw',[
    ['Maak een zin. Begin met Ik.','Ik was mijn handen voor het eten.','mijn handen|was|Ik|voor het eten','','Ik was mijn handen voor het eten.'],
    ['Maak een zin. Begin met Ik.','Ik help mevrouw De Vries met aankleden.','met aankleden|help|Ik|mevrouw De Vries','','Ik help mevrouw De Vries met aankleden.'],
    ['Maak een zin. Begin met Elke ochtend.','Elke ochtend maakt zij de kamer schoon.','zij|de kamer|schoon|Elke ochtend|maakt','','Elke ochtend maakt zij de kamer schoon.'],
    ['Maak een zin. Begin met Mijn stage.','Mijn stage begint om acht uur.','om acht uur|Mijn stage|begint','','Mijn stage begint om acht uur.'],
    ['Maak een zin. Begin met Ik.','Ik luister goed naar de cliënt.','naar de cliënt|Ik|goed|luister','','Ik luister goed naar de cliënt.'],
    ['Maak een zin. Begin met Na de lunch.','Na de lunch schrijf ik mijn verslag.','mijn verslag|ik|Na de lunch|schrijf','','Na de lunch schrijf ik mijn verslag.']
  ]),
  les('vak-economie','vak','Economie en ondernemen: woorden','In een winkel of op kantoor gebruik je vaste woorden. Een klant koopt iets. Bij de kassa betaalt de klant. Leer elk woord samen met een voorbeeldzin.','Lees de vraag goed. Denk aan wat er in een winkel of op kantoor gebeurt.','kies',[
    ['Wat is de voorraad van een winkel?','alle spullen die de winkel nog heeft','het geld in de kassa','de klanten in de winkel','We hebben nog tien pakken melk op voorraad.'],
    ['Wat is de kassabon?','het briefje dat je krijgt als je betaalt','de prijs op een product','een folder met aanbiedingen','Bewaar de kassabon als je iets wilt ruilen.'],
    ['Een klant betaalt te veel en krijgt geld terug. Hoe heet dat geld?','het wisselgeld','de korting','het budget','Ik geef de klant het wisselgeld en zeg: alstublieft.'],
    ['Wat betekent korting?','je betaalt minder dan de normale prijs','je betaalt meer dan de normale prijs','je betaalt pas later','Deze week krijg je korting op alle jassen.'],
    ['Wat is een vacature?','een baan waarvoor een bedrijf iemand zoekt','een brief met je cijfers','een vrije dag','De supermarkt heeft een vacature voor een vakkenvuller.'],
    ['Je schrijft een e-mail aan een bedrijf. Je kent de persoon niet. Hoe begin je?','Geachte heer of mevrouw,','Hoi!','Beste vriend,','Geachte heer of mevrouw, ik wil graag solliciteren.']
  ]),
  les('vak-economie-zinnen','vak','Economie en ondernemen: zinnen','Een gewone zin begint met het onderwerp of met een woord als morgen. De persoonsvorm staat op plaats twee. Daarna volgt de rest van de zin.','Zet het opgegeven eerste deel vooraan. Daarna volgt de persoonsvorm.','bouw',[
    ['Maak een zin. Begin met De klant.','De klant betaalt met zijn pinpas.','met zijn pinpas|betaalt|De klant','','De klant betaalt met zijn pinpas.'],
    ['Maak een zin. Begin met Elke ochtend.','Elke ochtend vullen wij de schappen.','de schappen|wij|Elke ochtend|vullen','','Elke ochtend vullen wij de schappen.'],
    ['Maak een zin. Begin met De melk.','De melk staat in gangpad drie.','in gangpad drie|staat|De melk','','De melk staat in gangpad drie.'],
    ['Maak een zin. Begin met Wij.','Wij sparen elke maand vijftig euro.','vijftig euro|elke maand|Wij|sparen','','Wij sparen elke maand vijftig euro.'],
    ['Maak een zin. Begin met Ik.','Ik wil graag solliciteren.','solliciteren|Ik|graag|wil','','Ik wil graag solliciteren.'],
    ['Maak een zin. Begin met Morgen.','Morgen heb ik een sollicitatiegesprek.','een sollicitatiegesprek|ik|heb|Morgen','','Morgen heb ik een sollicitatiegesprek.']
  ]),
  les('vak-media','vak','Media en ICT: woorden','Bij media, vormgeving en ICT werk je met computers en ontwerpen. Veel woorden lijken op Engels. Leer elk woord samen met een voorbeeldzin.','Lees de vraag goed. Denk aan wat je op een computer of bij een ontwerp doet.','kies',[
    ['Wat betekent opslaan?','je werk bewaren op de computer','je werk weggooien','je werk printen','Ik sla mijn werk elke tien minuten op.'],
    ['Wat is een map op de computer?','een plek waar je bestanden bewaart','een programma om te tekenen','een kabel voor de printer','Ik zet de foto in de map Stage.'],
    ['Wat betekent downloaden?','een bestand van internet op je apparaat zetten','een foto maken','een bestand weggooien','Ik download het rooster van de website van school.'],
    ['Welk wachtwoord is het veiligst?','Fiets!Regen72Boom','1234','je eigen naam','Een lang wachtwoord met letters, cijfers en tekens is veilig.'],
    ['Wie is de doelgroep van een poster?','de mensen voor wie je de poster maakt','de mensen die de poster drukken','de ontwerper zelf','De doelgroep van deze poster is jongeren van vijftien jaar.'],
    ['Wat is de lay-out van een pagina?','hoe tekst en plaatjes op de pagina staan','het aantal woorden op de pagina','de naam van de maker','Ik maak de lay-out van de folder rustig en duidelijk.']
  ]),
  les('vak-media-zinnen','vak','Media en ICT: zinnen','Een gewone zin begint met het onderwerp. De persoonsvorm staat op plaats twee. Bij een opdracht of advies staat de persoonsvorm vooraan: Deel nooit je wachtwoord.','Zet het opgegeven eerste deel vooraan. Begint de zin met een werkwoord? Dan is het een opdracht.','bouw',[
    ['Maak een zin. Begin met Ik.','Ik maak een logo voor het bedrijf.','voor het bedrijf|maak|Ik|een logo','','Ik maak een logo voor het bedrijf.'],
    ['Maak een opdracht. Begin met Zet.','Zet je account op privé.','op privé|je account|Zet','','Zet je account op privé.'],
    ['Maak een opdracht. Begin met Deel.','Deel nooit je wachtwoord.','je wachtwoord|nooit|Deel','','Deel nooit je wachtwoord.'],
    ['Maak een zin. Begin met Wij.','Wij kiezen een rustige lay-out.','een rustige lay-out|kiezen|Wij','','Wij kiezen een rustige lay-out.'],
    ['Maak een zin. Begin met Het ontwerp.','Het ontwerp moet duidelijk zijn.','duidelijk|zijn|Het ontwerp|moet','','Het ontwerp moet duidelijk zijn.'],
    ['Maak een zin. Begin met Ik.','Ik plaats geen foto van een ander zonder toestemming.','zonder toestemming|geen foto van een ander|plaats|Ik','','Ik plaats geen foto van een ander zonder toestemming.']
  ])
];
