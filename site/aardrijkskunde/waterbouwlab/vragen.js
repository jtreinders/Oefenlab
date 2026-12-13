const basis = [
  ['Waarom heeft een schutsluis een kolk?', 'Om een schip met het water naar een ander peil te brengen', 'Om zout permanent uit het kanaal te halen', 'Om een schip aan land te trekken', 'Het schip drijft mee met het veranderende peil.', 'Denk aan een schip tussen twee deuren.'],
  ['Wanneer kan de deur aan de hoge kant open?', 'Als de kolk hetzelfde peil heeft als de hoge kant', 'Als het schip de kolk in vaart bij laag peil', 'Zodra beide schuiven open zijn', 'Gelijk peil beperkt drukverschil en sterke stroming bij de deur.', 'Vergelijk het water direct aan beide kanten van de deur.'],
  ['Wat doet een gemaal?', 'Water van de polder naar hoger buitenwater pompen', 'Zand uit de dijk laten stromen', 'Slib in een tank laten bezinken', 'Een gemaal brengt water naar een hoger peil wanneer het niet vrij kan wegstromen.', 'Denk aan een polder onder het peil van de boezem.'],
  ['Wat is kwel?', 'Grondwater dat van onderen opwelt', 'Water dat uitsluitend over de dijk stroomt', 'Een kolk leeg laten lopen', 'Grondwater kan aan de lage kant van de dijk naar boven komen.', 'Volg water door de bodem.'],
  ['Wat houdt een rooster in een rioolwaterzuivering tegen?', 'Doekjes en ander grof vuil', 'Alle opgeloste stoffen', 'Alle micro-organismen', 'Grof vuil blijft aan het rooster hangen.', 'Welke deeltjes zijn groter dan de openingen?'],
  ['Waar ligt in stil water de grootste waterdruk?', 'Op de grootste diepte', 'Net onder het oppervlak', 'Overal op gelijke hoogte boven het water', 'Dieper water draagt een hogere waterkolom boven zich.', 'Kijk hoe de blauwe drukdriehoek breder wordt.'],
];
const waterbouw = [
  ['De kolk is laag en het schip moet omhoog. Wat volgt na het sluiten van de deur?', 'Vul de kolk vanaf de hoge kant', 'Open de hoge deur', 'Schuif het schip omhoog', 'Met beide deuren dicht kan water instromen totdat de peilen gelijk zijn.', 'Laat het schip drijven tijdens het peilverschil.'],
  ['Wat gebeurt als de toestroom de pompcapaciteit overstijgt?', 'Het polderpeil stijgt ook met alle pompen aan', 'Het polderpeil blijft precies gelijk', 'Het polderpeil daalt doordat het gemaal draait', 'Een positieve waterbalans vult het systeem.', 'Vergelijk liters per seconde in en uit.'],
  ['Wat doet een langer grondwaterpad bij hetzelfde peilverschil?', 'Het gemiddelde verhang wordt kleiner', 'Het gemiddelde verhang wordt groter', 'Het peilverschil wordt automatisch nul', 'Hetzelfde peilverschil is verdeeld over een langere weg.', 'Verhang is peilverschil gedeeld door weglengte.'],
  ['Welk signaal past bij beginnend zandtransport?', 'Uitstromend kwelwater voert zand mee', 'Een schip drijft hoger in de kolk', 'Er komt helder water uit een filter', 'Piping kan beginnen waar water zandkorrels uit de bodem trekt.', 'Kijk naar de uittrede aan de kant van de polder.'],
  ['Hoe werkt het filter bij de uitstroom in dit model?', 'Het laat water door en houdt zand tegen', 'Het haalt het peilverschil weg', 'Het verhoogt de doorlatendheid van het zand', 'Een zandkerend filter laat kwel door terwijl het gronddeeltjes tegenhoudt.', 'Vergelijk de blauwe punten met de bruine zandkorrels.'],
  ['Waarom pompt het gemaal boven het streefpeil en stopt het pas eronder?', 'Zo schakelt het niet steeds rond één enkel peil', 'Zo verandert kwel in regen', 'Zo hoeft het geen water te verplaatsen', 'Een band met twee grenspeilen voorkomt snel aan- en uitschakelen.', 'Denk aan de kleine peilschommelingen terwijl een pomp aan of uit gaat.'],
];
const zuiveren = [
  ['Welke volgorde past bij het afgebeelde zuiveringsmodel?', 'Rooster → voorbezinking → beluchting → nabezinking', 'Beluchting → rooster → nabezinking → voorbezinking', 'Nabezinking → voorbezinking → rooster → beluchting', 'Verwijder grof en bezinkbaar vuil voordat de biologische zuivering start.', 'Vraag je af welke stap de pompen tegen grof vuil beschermt.'],
  ['Waarom komt er lucht in de beluchtingstank?', 'Micro-organismen gebruiken zuurstof bij de afbraak', 'Druk van lucht duwt zand over de dijk', 'Lucht lost alle vuildeeltjes op', 'De micro-organismen breken met zuurstof organisch materiaal af.', 'Denk aan wat de beluchting aan het water toevoegt.'],
  ['Waarom gaat een deel van het slib terug uit de nabezinking?', 'Om micro-organismen in de biologische zuivering te behouden', 'Om het rooster expres te verstoppen', 'Om de doorstroming in de rivier te stoppen', 'In het actieve slib zitten micro-organismen die bij de volgende zuivering helpen.', 'Zoek de gestreepte lijn in het schema.'],
  ['Wat gebeurt bij dubbel debiet door een even grote tank?', 'De verblijftijd halveert', 'De verblijftijd verdubbelt', 'De verblijftijd blijft gelijk', 'Verblijftijd is tankvolume gedeeld door debiet.', 'Hoe snel is één tankvolume gepasseerd?'],
  ['Wat heet effluent?', 'Het behandelde water dat de installatie verlaat', 'Het slib dat terugstroomt', 'Het ruwe afvalwater bij aankomst', 'Effluent is de uitstroom van de zuivering.', 'Kijk naar het eind van de proceslijn.'],
  ['Waarom toont een lagere organische vracht geen drinkwaterkwaliteit aan?', 'Andere stoffen en ziekteverwekkers kunnen nog aanwezig zijn', 'Afvalwaterzuivering verhoogt verplicht de hoeveelheid zand', 'Vracht is alleen een naam voor de waterdiepte', 'Organische vracht beschrijft maar één aspect van waterkwaliteit.', 'Bedenk welke stoffen en organismen het model overslaat.'],
];

function rekenen() {
  const meter = 2+Math.floor(Math.random()*4);
  const factor = 4+Math.floor(Math.random()*4);
  const difference = 0.1*factor;
  const seconds = 100*meter;
  return [
    [`De kolk is 2.500 m². Je vult ${meter} m bij met 25 m³/s. Hoelang duurt dat?`,seconds+' s',seconds*25+' s',seconds/2+' s','Vermenigvuldig oppervlak met hoogte. Deel het volume door debiet.','Gebruik eerst V = A × h.'],
    [`Peilverschil ${factor} m en stromingsweg ${factor*10} m. Wat is het gemiddelde verhang?`,'0,10','1,0','10','Verhang is hoogteverschil gedeeld door padlengte.','Beide getallen zijn in meters.'],
    [`Er komt ${(1+difference).toLocaleString('nl-NL')} m³/s binnen. Het gemaal voert 1 m³/s af. Wat is de balans?`,`+${difference.toLocaleString('nl-NL',{maximumFractionDigits:1})} m³/s`,`−${difference.toLocaleString('nl-NL',{maximumFractionDigits:1})} m³/s`,'0 m³/s','Trek de afvoer af van de toevoer. Een positieve balans laat het peil stijgen.','Schrijf in − uit op.'],
    ['Water staat buiten 5 m diep. Neem ρg ≈ 10 kPa per meter. Hoe groot is de druk onderaan?', '50 kPa','5 kPa','2 kPa','De waterdruk groeit recht evenredig met de diepte.', 'Vermenigvuldig druk per meter met het aantal meters.'],
    ['Er komt 400 mg/L binnen bij 500 m³/uur. Hoe groot is de vracht per uur?', '200 kg/uur','0,2 kg/uur','800 kg/uur','400 mg/L is 0,4 kg per m³. Vermenigvuldig met 500 m³/uur.','Zet eerst 400 mg/L om naar kg/m³.'],
    ['Welke uitkomst kun je met het dijkmodel vergelijken?', 'De invloed van twee padlengtes op het gemiddelde verhang', 'De datum waarop een echte dijk bezwijkt', 'De veiligheid van alle dijken langs de Lek', 'Het model gebruikt een vereenvoudigde stromingsweg. Lokale bodemopbouw en veiligheidsberekeningen ontbreken.','Denk aan wat de modelinvoer wel en niet meet.'],
  ];
}

export const levels = [
  { title:'Basis · Water op twee peilen', desc:'Wijs de werking van de sluis, dijk en het gemaal aan.',questions:()=>basis },
  { title:'Toepassen · Kwel en peilbeheer', desc:'Verklaar een veranderend peil en zandtransport.',questions:()=>waterbouw },
  { title:'Toepassen · De zuiveringsketen', desc:'Koppel elke stap aan haar functie.',questions:()=>zuiveren },
  { title:'Verdieping · Water en vracht rekenen', desc:'Reken met debiet, druk, balans en vracht.',questions:rekenen },
];
