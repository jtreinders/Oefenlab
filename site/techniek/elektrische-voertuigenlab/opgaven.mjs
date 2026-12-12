import { accupakket, bereik, rit, bmsProef } from './model.mjs';
import { autoBasis } from './lessen.mjs';
import { formatteer } from './taal.mjs';

const getal = (vraag, antwoord, eenheid, hint, terug, marge = 0.02) =>
  ({ vraag, antwoord, eenheid, hint, terug, marge });
const keuze = (vraag, antwoord, afleiders, hint, terug) =>
  ({ vraag, antwoord, opties: [antwoord, ...afleiders], hint, terug });
const som = (niveau, context, ...stappen) => ({ niveau, context, stappen });

export function opgaven(id, variant) {
  const n = variant % 4;
  const ratio = 8 + n;
  const wiel = 400 + n * 50;
  const p = 30 + 2 * n;
  const v = 300 + 20 * n;
  const ns = 60 + n * 12;
  const np = 6 + n;
  const pack = accupakket({ serie: ns, parallel: np, celV: 3.6, celAh: 3, stroom: 12 });
  const start = 25 + n * 5;
  switch (id) {
    case 'aandrijving': return [
      som('vmbo','Je trekt op met accustroom.',
        keuze('Welk onderdeel staat tussen de accu en de elektromotor?', 'Inverter', ['Reductie','Remschijf'], 'Dit onderdeel maakt driefasenspanning.', 'De inverter zet gelijkspanning om in geschakelde spanning voor de motor.'),
        keuze('Welke energievorm geeft de motor door via zijn as?', 'Mechanische energie', ['Chemische energie','Elektrische energie'], 'De as draait en geeft koppel door.', 'De motor zet elektrische energie om in beweging en warmte.')),
      som('vmbo',`De motor draait ${wiel*ratio} omw/min. De overbrenging is ${ratio} : 1.`,
        getal('Hoeveel omwentelingen maakt de motor per wielomwenteling?',ratio,'omw','Lees het eerste getal van de verhouding.','De motor draait vaker dan het wiel.'),
        getal('Wat is het wieltoerental?',wiel,'omw/min',`Deel het motortoerental door ${ratio}.`,`${wiel*ratio} / ${ratio} = ${wiel} omw/min.`)),
      som('mbo',`Een accupakket geeft ${p} kW af bij ${v} V. Hulpverbruik telt in deze opgave niet mee.`,
        getal('Hoeveel vermogen is dat in watt?',p*1000,'W','1 kW is 1000 W.','Zet eerst kilowatt om in watt.'),
        getal('Hoe groot is de gelijkstroom?',p*1000/v,'A','Gebruik I = P / U.',`${p*1000} W gedeeld door ${v} V geeft ${formatteer(p*1000/v,1)} A.`)),
      som('mbo',`De accu levert ${p} kW. Het totale rendement is 87%.`,
        getal('Hoeveel vermogen komt aan bij de wielen?',p*.87,'kW','Vermenigvuldig met 0,87.','Het rendement vermenigvuldigt het ingangsvermogen.'),
        getal('Hoeveel gaat verloren als warmte?',p*.13,'kW','Trek het wielvermogen af van het accuvermogen.','De resterende 13% komt als warmte vrij.')),
      som('hbo','Een tussenmeting laat 22 kW vóór en 20 kW na de motor zien.',
        getal('Wat is het rendement van de motor?',20/22*100,'%','Rendement = uitvoer / invoer × 100%.','20 / 22 × 100 ≈ 90,9%.'),
        keuze('Hoe bepaal je het ketenrendement?', 'Vermenigvuldig alle deelrendementen', ['Tel alle deelrendementen op','Neem alleen het kleinste rendement'], 'Elke uitvoer wordt de volgende invoer.', 'Steeds blijft een fractie van de vorige uitvoer over.')),
      som('hbo',`De motor levert 180 Nm. De verhouding is ${ratio} : 1, met 97% rendement. De wielstraal is 0,32 m.`,
        getal('Bereken het wielkoppel.',180*ratio*.97,'Nm','Vermenigvuldig motorkoppel, verhouding en rendement.','De tandwielen vergroten het koppel met een klein verlies.'),
        getal('Bereken de theoretische trekkracht aan de band.',180*ratio*.97/.32,'N','F = M / r.','Een grotere arm vraagt meer koppel voor dezelfde kracht.'))
    ];
    case 'accupakket': return [
      som('vmbo',`Bouw in gedachten ${ns} groepen van ${np} cellen.`,
        keuze('Hoe zijn de cellen binnen één groep verbonden?', 'Parallel', ['Allemaal in serie','Geen verbinding'], 'De plussen zitten aan elkaar.', 'Elke cel binnen de groep heeft dezelfde spanning.'),
        getal('Hoeveel cellen bevat het hele pakket?',pack.cellen,'cellen','Vermenigvuldig S met P.',`${ns} × ${np} = ${pack.cellen}.`)),
      som('vmbo',`${ns} seriegroepen van elk 3,6 V.`,
        getal('Wat is de nominale pakketspanning?',pack.spanning,'V','Tel de spanning van de seriegroepen op.','In serie telt de spanning op.'),
        keuze('Hoe verdubbel je de spanning bij gelijke Ah?', 'Verdubbel het aantal seriegroepen', ['Verdubbel het aantal cellen per groep','Halveer het aantal seriegroepen'], 'Ah hangt hier af van het aantal parallelle cellen.', 'Meer seriegroepen geven meer spanning bij dezelfde Ah.')),
      som('mbo',`${np} cellen van 3 Ah staan parallel per groep. Er zijn ${ns} seriegroepen.`,
        getal('Wat is de pakketcapaciteit?',pack.capaciteit,'Ah','Vermenigvuldig 3 Ah alleen met het parallelle aantal.','Elke seriegroep krijgt dezelfde totale stroom.'),
        getal('Bereken de nominale energie in Wh bij 3,6 V per groep.',pack.energie*1000,'Wh','Vermenigvuldig pakketspanning met pakketcapaciteit.','V × Ah geeft Wh.')),
      som('mbo',`De belasting vraagt 12 A. Er zijn ${np} gelijke cellen parallel per groep.`,
        getal('Hoeveel stroom loopt door één cel?',pack.celstroom,'A','Verdeel de stroom gelijk over de parallelle takken.','In elke groep tellen de celstromen op tot 12 A.'),
        keuze('Wat verandert bij dezelfde stroom als je P verdubbelt?', 'De stroom per cel halveert', ['De stroom per cel verdubbelt','De stroom per cel blijft gelijk'], 'Er zijn twee keer zoveel takken.', 'Elke tak krijgt een kleiner aandeel.')),
      som('hbo',`Elke cel heeft 22 mΩ. Bouw ${ns}S${np}P.`,
        getal('Wat is de weerstand van het pakket in ohm?',pack.weerstand,'Ω','Gebruik R = 0,022 × S / P.', 'Serie telt op. Parallel verdeelt de stroom.'),
        getal('Wat is de spanningsval bij 12 A?',pack.spanning-pack.klem,'V','Gebruik ΔU = I × R.','De klemspanning daalt met I × R.')),
      som('hbo',`Het pakket ${ns}S${np}P levert 12 A. De cellen zijn 3,6 V en 22 mΩ.`,
        getal('Hoeveel nuttig vermogen levert het pakket aan de belasting?',pack.vermogen,'kW','Gebruik de klemspanning U = U₀ − I × R.','De belasting ontvangt Uₖₗₑₘ × I.'),
        getal('Hoeveel vermogen ontstaat als interne warmte?',pack.verlies*1000,'W','Gebruik I² × R.','Warmte neemt kwadratisch toe met de stroom.'))
    ];
    case 'bms': {
      const bms = bmsProef({ actie:'rust', ampere:2, soc:75+n, verschil:14, temperatuur:22, balanceren:'aan' });
      return [
        som('vmbo','De zes groepen hebben verschillende laadstanden.',
          keuze('Waar staat SOC voor?', 'De laadstand', ['De temperatuur','Het laadvermogen'], 'Je leest SOC af in procenten.', 'SOC staat voor state of charge.'),
          keuze('Welke groep raakt bij laden als eerste aan de bovengrens?', 'De volste groep', ['De leegste groep','Altijd groep 1'], 'Door elke seriegroep loopt dezelfde laadstroom.', 'De volste groep zit het dichtst bij de bovengrens.')),
        som('vmbo','De hoogste groep zit op 84%, de laagste op 70%.',
          getal('Wat is de spreiding?',14,'procentpunt','Trek laag af van hoog.','84 − 70 = 14 procentpunt.'),
          keuze('Wat doet passief balanceren?', 'Het ontlaadt de hogere groepen een beetje', ['Het vult de laagste groep direct bij','Het koelt alle groepen tegelijk'], 'Volg de aftakking met de weerstand.', 'De weerstand zet een deel van de energie om in warmte.')),
        som('mbo','Na een koude nacht zijn de groepen −6 °C.',
          keuze('Wat doet deze BMS-proef als je wilt laden?', 'Het relais opent', ['Het relais sluit voor extra stroom','Het BMS verwarmt eerst het pakket'], 'De laadgrens in deze proef is 0 °C.', 'Onder 0 °C blokkeert dit model laden.'),
          keuze('Welke meting beslist over deze beveiliging?', 'Groepstemperatuur', ['Gemiddelde SOC','Gemiddelde klemspanning'], 'Lees welke grootheid onder de grens zit.', 'De temperatuur bepaalt hier of laden mag.')),
        som('mbo',`Een groep van 3 Ah staat op ${start}%. Er gaat 0,3 Ah bij.`,
          getal('Hoeveel procentpunt stijgt de SOC?',10,'procentpunt','0,3 / 3 × 100.', '0,3 Ah is een tiende van 3 Ah.'),
          getal('Wat is de nieuwe laadstand?',start+10,'%','Tel het verschil op bij de startsituatie.','Tel 10 procentpunt op bij de begin-SOC.')),
        som('hbo','Een groep van 3 Ah voert 2,0 A laadstroom. De balanceertak voert 0,24 A.',
          getal('Hoeveel laadstroom bereikt de groep zelf?',1.76,'A','Trek de stroom in de aftakking af.', '2,0 − 0,24 = 1,76 A.'),
          getal('Hoeveel lading ontvangt die groep in 15 minuten?',.44,'Ah','15 min is een kwartier. Vermenigvuldig de celstroom met 0,25 h.', '1,76 A × 0,25 h = 0,44 Ah.')),
        som('hbo',`Je BMS-log toont een spreiding van ${formatteer(bms[0].spreiding,2)} vóór en ${formatteer(bms.at(-1).spreiding,2)} procentpunt na balanceren.`,
          getal('Hoeveel procentpunt is de spreiding afgenomen?',bms[0].spreiding-bms.at(-1).spreiding,'procentpunt','Trek de eindwaarde van de beginwaarde af.','De afname is het verschil tussen de twee metingen.'),
          keuze('Waarom blijft een deel van het verschil over?', 'De proef loopt eindig en heeft een kleine uitschakeldrempel', ['De laagste groep laadt zichzelf volledig op','De spreiding wordt groter zodra je een weerstand gebruikt'], 'Een kleine stroom verandert de laadstand geleidelijk.', 'Het BMS schakelt een aftakking uit zodra het verschil klein genoeg is.'))
      ];
    }
    case 'regen': {
      const eind = rit({ ...autoBasis, route:'noodstop', massa:1600+100*n }).frames.at(-1);
      const koud = rit({ ...autoBasis, route:'noodstop', temp:-10 });
      return [
        som('vmbo','Je laat het stroompedaal los voor een rood licht.',
          keuze('Wat is de rol van de elektromotor bij regenereren?', 'Generator', ['Verwarmingselement','Mechanische koppeling'], 'Draai de energierichting om.', 'Het draaiende wiel levert via de overbrenging energie aan de motor.'),
          keuze('Waar gaat de energie van de remschijf heen?', 'Vooral naar warmte', ['Naar de accu','Naar de aandrijfwielen'], 'Voel je hoe een gewone rem heet wordt?', 'Wrijving zet bewegingsenergie om in warmte.')),
        som('vmbo','De accu is vol en de auto moet toch remmen.',
          keuze('Hoeveel energie kan de volle accu nog opslaan?', 'Geen', ['Evenveel als bij een halfvolle accu','Alle remenergie'], 'Denk aan de beschikbare ruimte.', 'Zonder laadruimte kan de accu geen extra energie opnemen.'),
          keuze('Welk onderdeel vult de remvraag dan aan?', 'Remschijven', ['Accucellen','Cabineventilator'], 'Dit onderdeel gebruikt wrijving.', 'Schijfremmen kunnen remmen zonder energie naar de accu te sturen.')),
        som('mbo',`Aan de wielen rem je met ${p} kW. Het remrendement naar de bus is 82% en er grijpt geen grens in.`,
          getal('Welk vermogen bereikt de elektrische bus?',p*.82,'kW','Vermenigvuldig met 0,82.','De bus ontvangt 82% van het wielvermogen.'),
          getal('Wat komt bij drie seconden remmen aan op de bus?',p*.82*3,'kJ','1 kW = 1 kJ per seconde.','Vermenigvuldig de kW met 3 s.')),
        som('mbo','Voor de accutemperatuur is −10 °C ingesteld.',
          keuze('Welke grens zet hier de regeneratie stil?', 'Accutemperatuur', ['Motortoerental','Massa'], 'Het laden stopt bij de gekozen minimumtemperatuur.', 'Deze proef laat het pakket bij −10 °C geen regeneratief vermogen opnemen.'),
          getal('Hoeveel kWh komt in die remproef terug op de bus?',koud.frames.at(-1).totaal.terug,'kWh','De generator levert geen herstelstroom als de laadgrens nul is.','De totale teruggewonnen energie is dan nul.')),
        som('hbo',`De auto heeft een massa van ${1600+100*n} kg en rijdt 70 km/h.`,
          getal('Zet de snelheid om naar m/s.',70/3.6,'m/s','Deel door 3,6.','70 km/h is ongeveer 19,44 m/s.'),
          getal('Hoe groot is de kinetische energie?',.5*(1600+100*n)*(70/3.6)**2/1000,'kJ','Gebruik ½ m v² en deel door 1000.','De snelheid staat in de formule in het kwadraat.')),
        som('hbo',`In de remproef was de remenergie aan het wiel ${formatteer(eind.totaal.remWielen*1000,1)} Wh en de terugwinning op de bus ${formatteer(eind.totaal.terug*1000,1)} Wh.`,
          getal('Wat is het aandeel teruggewonnen energie?',eind.totaal.terug/eind.totaal.remWielen*100,'%','Deel de terugwinning door de wielremenergie en vermenigvuldig met 100.','Een deel gaat verloren door omzetting of via de remschijven.'),
          keuze('Waarom kan de accu minder opslaan dan de bus ontving?', 'Hulpverbruik gebruikt tegelijk energie', ['De massa neemt tijdens het remmen toe','De remschijven laden de accu op'], 'Volg de zijtak na de bus.', 'De boordelektronica en klimaatregeling blijven vermogen vragen.'))
      ];
    }
    case 'actieradius': {
      const a = bereik({ ...autoBasis, snelheid:60+n*10 });
      return [
        som('vmbo','Je wilt op een vlakke weg verder komen.',
          keuze('Waardoor vraagt 120 km/h meer vermogen dan 60 km/h?', 'Vooral door meer luchtweerstand', ['Door een kleinere accu','Door lager motortoerental'], 'De banden en massa zijn gelijk gehouden.', 'Bij meer snelheid duwt de auto meer lucht opzij.'),
          keuze('Wat doet verwarmen onderweg?', 'Het vraagt extra vermogen uit de accu', ['Het vult de accu bij','Het verlaagt altijd de luchtweerstand'], 'Verwarming is hulpverbruik.', 'Een deel van de accu-energie gaat naar de cabine.')),
        som('vmbo',`Er is ${start} kWh bruikbaar over. Je verbruikt 20 kWh per 100 km.`,
          getal('Hoeveel kilometer rijd je met 1 kWh?',5,'km','Deel 100 km door 20.', 'Bij gelijk verbruik koopt elke kWh 5 km.'),
          getal('Hoe ver kom je in dit model?',start*5,'km','Vermenigvuldig de resterende kWh met 5.', 'Per kWh kom je 5 km verder.')),
        som('mbo',`De actieradiustest rijdt ${60+n*10} km/h. De accu levert gemiddeld ${formatteer(a.kw,2)} kW.`,
          getal('Hoe lang duurt 100 km bij deze snelheid?',100/(60+n*10),'h','Tijd = afstand / snelheid.', 'Gebruik kilometers en km/h voor tijd in uren.'),
          getal('Hoeveel energie verbruikt de auto per 100 km?',a.per100,'kWh','Vermenigvuldig kW met de ritduur in uren.', 'Energie is het product van vermogen en tijd.')),
        som('mbo','De snelheid verdubbelt. Luchtdichtheid en Cw × A blijven gelijk.',
          getal('Met welke factor stijgt de luchtweerstandskracht?',4,'×','De kracht bevat v².','2² = 4.'),
          getal('Met welke factor stijgt het luchtweerstandsvermogen?',8,'×','Vermenigvuldig de kracht met snelheid.','4 × 2 = 8.')),
        som('hbo','De cabineverwarming vraagt continu 3 kW.',
          getal('Hoeveel kWh kost de verwarming per 100 km bij 50 km/h?',6,'kWh','100 km bij 50 km/h duurt 2 uur.','3 kW × 2 h = 6 kWh.'),
          getal('Hoeveel kWh kost de verwarming per 100 km bij 100 km/h?',3,'kWh','Je rijdt nu 1 uur in plaats van 2.','3 kW × 1 h = 3 kWh.')),
        som('hbo',`De 60 kWh-accu begint op ${start}%. De test geeft ${formatteer(a.per100,1)} kWh per 100 km.`,
          getal('Hoeveel energie is er vanaf vertrek beschikbaar?',.60*start,'kWh','Vermenigvuldig 60 kWh met SOC / 100.', 'De SOC geeft een fractie van de bruikbare capaciteit.'),
          getal('Bereken de geschatte actieradius.',100*.60*start/a.per100,'km','Deel de beschikbare kWh door kWh per 100 km en vermenigvuldig met 100.','De uitkomst geldt bij gelijkblijvende testomstandigheden.'))
      ];
    }
    case 'hybride': {
      const serie = rit({...autoBasis,soc:15+n},'serie');
      const plug = rit({...autoBasis,soc:75+n},'plugin');
      return [
        som('vmbo','Volg de route vanaf de brandstofmotor.',
          keuze('Wat drijft die motor in de seriehybride altijd eerst aan?', 'Een generator', ['De voorwielen direct','De remschijven'], 'De energie gaat eerst naar de elektrische bus.', 'In een seriehybride drijft de elektromotor de wielen aan.'),
          keuze('Welke verbinding kan de parallelhybride wel hebben?', 'Een mechanische verbinding van brandstofmotor naar wielen', ['Een slang van tank naar accu','Een remleiding naar de inverter'], 'Parallel betekent hier dat twee aandrijvers een wielroute hebben.', 'De brandstofmotor kan mechanisch aan de wielen bijdragen.')),
        som('vmbo','Je vertrekt met een opgeladen plug-inhybride.',
          keuze('Hoe kwam veel van die energie vooraf in de accu?', 'Via een externe stekker', ['Via de remschijf','Via de uitlaat'], 'Plug-in verwijst naar de laadstekker.', 'Deze uitvoering kan elektriciteit uit het net gebruiken.'),
          keuze('Wat is de aandrijftopologie van deze plug-in?', 'Parallel', ['Serie','Alleen verbrandingsmotor'], 'Er loopt ook een mechanische route vanaf de brandstofmotor.', 'Plug-in geeft de laadmogelijkheid aan. Hier is de opbouw parallel.')),
        som('mbo',`Een seriehybride gebruikt ${formatteer(serie.liters,3)} L in de proef. Gebruik 8,8 kWh per liter.`,
          getal('Hoeveel chemische energie staat daarvoor?',Number(serie.liters.toFixed(3))*8.8,'kWh','Vermenigvuldig liters met kWh/l.','Brandstofenergie is groter dan de uiteindelijke wielenergie.'),
          keuze('Welke omzetter voegt de seriehybride toe aan de brandstofroute?', 'De generator', ['De remschijf','Het wiel zelf'], 'Volg het eerste apparaat na de verbrandingsmotor.', 'De generator zet asvermogen om in elektrisch vermogen.')),
        som('mbo',`Een plug-inaccu van 15 kWh verliest ${n+6} procentpunt SOC.`,
          getal('Bereken de netto accuafname.',15*(n+6)/100,'kWh','Vermenigvuldig de accugrootte met de afname als fractie.', 'Procentpunt alleen zegt weinig zonder de grootte van de accu.'),
          keuze('Vergelijk je twee ritten dan alleen op liters?', 'Meet ook de netto accuafname', ['Ja, accuafname heeft geen invloed','Meet alleen de topsnelheid'], 'De accu kan al vóór vertrek geladen zijn.', 'Een deel van de ritenergie kan uit de accu komen.')),
        som('hbo','De seriehybride heeft generatorrendement 88% en een elektrische keten met 87% rendement.',
          getal('Hoeveel van het mechanische brandstofmotorvermogen bereikt de wielen via deze route?',.88*.87*100,'%','Vermenigvuldig de rendementen.', '0,88 × 0,87 ≈ 0,766.'),
          getal('Hoeveel wielvermogen geeft dat bij 40 kW aan de brandstofmotoras?',40*.88*.87,'kW','Gebruik het ketenrendement als fractie.', '40 × 0,88 × 0,87 ≈ 30,6 kW.')),
        som('hbo',`De plug-in begint op ${75+n}% met 15 kWh. Hij eindigt op ${formatteer(plug.frames.at(-1).soc,2)}% en gebruikt ${formatteer(plug.liters,3)} L.`,
          getal('Wat is de netto afname uit de accu?',15*(75+n-Number(plug.frames.at(-1).soc.toFixed(2)))/100,'kWh','Vermenigvuldig het verschil in SOC als fractie met 15 kWh.','Energie op de bus tijdens het remmen telt al mee in de eind-SOC.'),
          keuze('Is de vergelijking compleet voor productie en gebruik samen?', 'Ook herkomst van stroom en brandstof is nodig', ['Ja, de rit geeft de volledige levenscyclus','Ja, het gaat alleen om de capaciteit van de tank'], 'Denk aan productie buiten het voertuig.', 'De proeven meten energie aan boord. Voor totale uitstoot is informatie over de energieketen nodig.'))
      ];
    }
  }
}
