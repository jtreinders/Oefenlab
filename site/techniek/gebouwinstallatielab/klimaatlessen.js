import {stralingsproef} from './stralingsproef.js';
import {wandvocht} from './wandvocht.js';
import {range as R, choice as C, metric as M, bank} from '../machines/gegevens.js';
import {airProcess, condensation, fan, convection, exergy} from './klimaatmodel.js';
import {psychroView, condensView, fanView, convectionView, exergyView} from './klimaatbeeld.js';

const temp = R('temp', 'Binnenlucht', '°C', 24, 8, 34);
const humidity = R('rh', 'Relatieve vochtigheid', '%', 65, 15, 99);
const questions = bank(
`Wat staat op de horizontale as?|Drogeboltemperatuur|Dauwpunt|Luchtdebiet|De gewone luchttemperatuur heet hier drogeboltemperatuur.
Welke lijn is de grens voor lucht zonder vloeibare druppels?|100% relatieve vochtigheid|0 °C|20% relatieve vochtigheid|Bij verzadiging is de relatieve vochtigheid 100%.
Wat gebeurt met de relatieve vochtigheid bij alleen opwarmen?|Die daalt|Die stijgt|Die blijft gelijk|Warme lucht heeft een hogere verzadigingsdampdruk.
Wanneer begint bij koelen condensatie?|Zodra de lucht het dauwpunt bereikt|Bij elke temperatuurdaling|Pas bij 0 °C|Dan bereikt de waterdamp zijn verzadigingsdruk.
Welke grootheid blijft gelijk bij verwarmen zonder vochttoevoer?|Het vochtgehalte in g/kg droge lucht|De relatieve vochtigheid in %|De waterdampmassa per kubieke meter|De massa waterdamp per massa droge lucht verandert niet.
Wat gebeurt bij verdampingsbevochtiging zonder externe verwarming?|Het vochtgehalte stijgt en de lucht koelt af|Beide waarden dalen|De drogeboltemperatuur stijgt altijd|Het verdampende water gebruikt voelbare warmte uit de lucht.
Wat weegt het mengmodel bij twee onverzadigde toestanden?|Enthalpie en vochtgehalte per kg droge lucht|Relatieve vochtigheid en temperatuur rechtstreeks|Alleen de temperatuur|RH is een afgeleide grootheid. Bij mist wordt ook de vloeistof meegenomen.`,
`Wat vormt de druppels bij een beslagen raam?|Waterdamp uit de lucht|Water uit het glas|Koude lucht die vloeibaar wordt|Afkoelende lucht bereikt bij het glas het dauwpunt.
Waar verschijnt condens op een buitenkant van een koude leiding?|Waar het oppervlak kouder is dan het dauwpunt van de omringende lucht|Waar de stroomsnelheid van water nul is|Op de warmste kant|De grens hangt af van luchtvochtigheid en oppervlaktetemperatuur.
Welke maatregel kan het dauwpunt in een badkamer omlaag brengen?|Verversen met drogere lucht|Extra vernevelen|Vochtige lucht opwarmen zonder verversen|Drogere toevoerlucht heeft minder water per kg droge lucht.
Waarom kan een koudebrug als eerste nat worden?|De oppervlaktetemperatuur is lokaal lager|Beton maakt waterdamp aan|Condensatie vereist een hogere temperatuur|Bepaal de lokale temperatuur aan de luchtzijde.
Is binnenlucht van 22 °C altijd droog genoeg tegen condens?|Nee, het dauwpunt hangt ook af van het vochtgehalte|Ja, boven 20 °C condenseert er niets|Ja, als de muur warmer is dan 0 °C|Ook warme lucht kan water afgeven aan een koud vlak.
Wat meet de condensatiemarge?|Oppervlaktetemperatuur min dauwpunt|Binnentemperatuur min buitentemperatuur|Dauwpunt min relatieve vochtigheid|Een negatieve waarde geeft een indicatie voor condens.
Wat kun je in deze proef aflezen aan de druppels?|Dat afkoeling over de dauwgrens optreedt|Hoeveel gram per uur op de ruit blijft|Hoe snel schimmel ontstaat|Het model berekent vochtverschil per kg droge lucht, zonder grenslaag of afvoer op de ruit.`,
`Wat doet een vervuild filter met het debiet bij gelijk toerental?|Het verlaagt het debiet|Het verhoogt het debiet|Het verandert alleen de richting|De kanaalkromme wordt steiler.
Wat betekent de kruising van de twee krommen?|Ventilatordruk en benodigde kanaaldruk zijn gelijk|Het toerental wordt nul|Het filter is schoon|Dit is het werkpunt.
Wat gebeurt er met de luchtstroom als de klep volledig dicht is?|Het debiet stopt|Het debiet verdubbelt|De lucht keert altijd om|De ventilator kan wel druk opbouwen met een gesloten klep.
Wat doet een hoger toerental bij vaste kanaalweerstand?|Het debiet stijgt|Het debiet daalt|Het debiet blijft gelijk|De ventilator kan een grotere drukstijging leveren.
Wat kun je aan een groot drukverschil over het filter herkennen?|Er kan veel stromingsweerstand zijn|Het toerental staat zeker op nul|Het debiet is precies verdubbeld|Vergelijk het drukverschil bij hetzelfde debiet om vervuiling goed te beoordelen.
Wat levert Q × Δp op met Q in m³/s en Δp in Pa?|Luchtvermogen in watt|Spanning in volt|Rendement in procenten|Energie per volume maal volume per tijd geeft vermogen.
Wat bepaalt hoe deze ventilatorcurve in werkelijkheid loopt?|Fabrikantgegevens, toerental en luchtdichtheid|Alleen hoe lang het kanaal is|Alleen de klepstand|Het model gebruikt een vaste dichtheid en een voorbeeldcurve zonder instabiele tak.`,
`Waarom stijgt warme lucht bij een radiator?|Die heeft een lagere dichtheid dan de omringende lucht|Die weegt per liter meer|De radiator blaast lucht uit alle ribben|Opdrijving zorgt voor een natuurlijke stroming.
Welk apparaat kan stroming afdwingen?|Een ventilator|Een isolatieplaat|Een thermometer|De schoepen dragen mechanische energie over aan lucht.
Wanneer is de netto warmteoverdracht nul?|Als wand en lucht dezelfde temperatuur hebben|Als de luchtsnelheid maximaal is|Als het oppervlak groot is|Zonder temperatuurverschil is hAΔT nul.
Wat doen extra koelribben in dit model?|Ze vergroten het warmtewisselende oppervlak|Ze verkleinen het oppervlak|Ze slaan lucht op achter de wand|Bij gelijke h en ΔT geeft meer oppervlak meer overdracht.
Wat is de eenheid van h?|W/(m²·K)|W/m|J/kg|De warmtestroom gedeeld door oppervlak en temperatuurverschil geeft h.
Welke richting krijgt warmte bij een koud koelblok in warme lucht?|Van lucht naar koelblok|Van koelblok naar lucht|Altijd omhoog|Warmte gaat hier van hoge naar lage temperatuur.
Waarom gebruik je de filmcoëfficiënt uit deze proef niet voor een ontwerp?|Die is kwalitatief en hangt in werkelijkheid ook van geometrie en stofgegevens af|Die is altijd exact gelijk voor elk koellichaam|Die geldt alleen in vacuüm|Voor een ontwerp gebruik je een toepasselijke correlatie of metingen.`,
`Wat blijft bij spontane warmteoverdracht behouden?|Energie|Exergie|Arbeid|Dezelfde hoeveelheid energie gaat bij het warme lichaam weg en komt bij het koudere aan.
Wat bepaalt hoeveel arbeid je maximaal uit warmte kunt halen?|De temperatuur van de warmtebron en de omgeving|Alleen het aantal kilowatt warmte|Alleen het gebruikte leidingmateriaal|Warme energie op een hogere temperatuur heeft bij dezelfde omgeving meer arbeidspotentieel.
Welke invoer heeft een warmtepomp nodig?|Arbeid en warmte van de koude bron|Alleen elektriciteit|Alleen warmte van de warme zijde|Beide energie-invoeren tellen op tot de geleverde warmte.
Wanneer vernietigt warmteoverdracht minder exergie per kW?|Bij kleinere temperatuursprong|Bij grotere temperatuursprong|Bij gelijke bron maar altijd hoger debiet|Bij een kleiner temperatuurverschil ontstaat minder entropie per kW.
Wat geeft T₀ × Ṡgen?|Exergievernietiging in watt|Opgeslagen warmte in joule|Het energierendement in procenten|Gebruik voor de omgevingstemperatuur kelvin.
Waarom kan afgevoerde warmte nog exergie hebben?|Het koelreservoir kan boven de omgevingstemperatuur liggen|Arbeid is in watt en warmte in kelvin|Alle warmte heeft dezelfde exergie|Warmte boven T₀ kan in een ideale machine nog arbeid leveren.
Wat gebeurt bij een omkeerbare warmtepomp met koude bron op T₀?|Arbeid in en nuttige exergie uit zijn gelijk|Alle geleverde energie komt uit arbeid|De koude bron levert exergie op T₀|Een omkeerbaar proces vernietigt geen exergie. Warmte op omgevingstemperatuur levert geen exergie.`
);

export const klimaatlessen = [
  {
    id: 'psychrometrie', title: 'Psychrometrisch diagram',
    summary: 'Volg vochtige lucht bij verwarmen, koelen, verdampingsbevochtiging of mengen.',
    inputs: [C('proces', 'Proces', ['Verwarmen', 'Koelen en ontvochtigen', 'Bevochtigen', 'Mengen'], 'Koelen en ontvochtigen'),
      temp, humidity, R('stap', 'Procesinstelling (verwarmen, koelen, bevochtigen)', '%', 55, 0, 100),
      R('temp2', 'Temperatuur tweede inlaat', '°C', 14, 8, 34), R('rh2', 'Vochtigheid tweede inlaat', '%', 55, 15, 99),
      R('fractie', 'Aandeel tweede luchtstroom (droge massa)', '%', 40, 0, 100)],
    overlays: ['Diagram', 'Procesdoorsnede'],
    stapIds: ['psy-toestand', 'psy-dauwpunt', 'psy-mengen', 'psy-rekenmodel'],
    steps: [
      ['Lees een luchttoestand', 'De horizontale as toont drogeboltemperatuur. De verticale as toont gram water per kg droge lucht. De gebogen lijnen geven relatieve luchtvochtigheid. Absolute vochtigheid is gram waterdamp per m³ vochtige lucht.', .5, 'Diagram'],
      ['Koelen tot het dauwpunt', 'Eerst blijft het vochtgehalte gelijk. Bij verzadiging condenseert water en daalt het vochtgehalte mee met de temperatuur. De warmtebalans telt de enthalpie van het afgetapte condensaat mee.', 1.5, 'Diagram', {proces:'Koelen en ontvochtigen', temp:24, rh:65, stap:55}],
      ['Mengen op droge luchtmassa', 'Bij twee toestromen wegen we vochtgehalte en enthalpie naar droge luchtmassa. Komt het resultaat boven de verzadigingslijn uit, dan vormt zich condensaat. De gekleurde route toont de evenwichtstoestanden tijdens het vergroten van het aandeel van inlaat B.', 2.7, 'Diagram', {proces:'Mengen'}],
      ['Rekenmodel', 'Bij 101,325 kPa gebruiken we w = 0,62198 × pv/(p − pv) en h = 1,006T + w(2.501 + 1,86T) in kJ/kg droge lucht met T in °C. Verdampingsbevochtiging verloopt bij benadering bij constante h. De procesinstelling regelt 0–16,7 K verwarming, 0–25 K koeling tot minstens 2 °C, of 0–100% van de weg naar adiabatische verzadiging.', 3]
    ],
    model: airProcess, speed: () => 1,
    metrics: r => [M('Drogeboltemperatuur uit', r.end.t, '°C', 2), M('Relatieve vochtigheid uit', r.end.rh, '%', 2),
      M('Vochtgehalte in', r.start.w * 1000, 'g/kg', 2), M('Vochtgehalte uit', r.end.w * 1000, 'g/kg', 2),
      M('Absolute vochtigheid uit', r.end.absolute, 'g/m³', 2), M('Dauwpunt uit', r.end.dew, '°C', 2),
      M('Enthalpie in', r.start.h, 'kJ/kg droge lucht', 2), M('Enthalpie uit', r.end.h, 'kJ/kg droge lucht', 2),
      M('Condensaat', r.condensate * 1000, 'g/kg droge lucht', 2), M('Warmte naar het proces', r.heat, 'kJ/kg droge lucht', 2)],
    oefenen: {meetniveaus: {'Enthalpie in':2, 'Enthalpie uit':2, 'Warmte naar het proces':2}},
    draw: psychroView
  },
  {
    id: 'condensatie', title: 'Dauwpunt en condensatie',
    summary: 'Vergelijk raam, koude leiding, badkamer, airco en koudebrug bij dezelfde binnenlucht.',
    inputs: [C('voorbeeld', 'Praktijkvoorbeeld', ['Raam', 'Koude leiding', 'Badkamer', 'Airco', 'Koudebrug']), temp, humidity,
      R('oppervlak', 'Temperatuur aan het oppervlak', '°C', 14, 2, 32),
      R('vent', 'Toevoer van drogere lucht (badkamer)', '%', 0, 0, 100, 5)],
    overlays: ['Doorsnede'],
    stapIds: ['cond-grens', 'cond-badkamer', 'cond-marge'],
    steps: [
      ['Zoek de grens', 'Lucht bij een koud oppervlak koelt af. Bij het dauwpunt is de lucht verzadigd. Onder het dauwpunt kan vloeibaar water ontstaan.', .2],
      ['Badkamer verversen', 'Deze proef mengt vochtige binnenlucht met even warme toevoerlucht van 40% relatieve vochtigheid. Bij 100% toevoer tellen beide luchtstromen even zwaar mee. Het getal stelt geen ventilatievoud voor.', .6, 'Doorsnede', {voorbeeld:'Badkamer'}],
      ['Lees de marge', 'Condensatiemarge = oppervlaktetemperatuur − dauwpunt. De druppels zijn schematisch. Het model bepaalt hoeveel damp lucht bij evenwicht kan afstaan, zonder tijd- of materiaalmodel. Bekijk voor het lokale temperatuurveld apart Gebouwinstallaties → Koudebrug.', 1.2]
    ],
    model: condensation, speed: () => .8,
    metrics: r => [M('Relatieve vochtigheid binnen', r.indoor.rh, '%', 2), M('Dauwpunt binnenlucht', r.indoor.dew, '°C', 2),
      M('Condensatiemarge', r.margin, 'K', 2), M('Mogelijke condensafgifte', 1000 * r.removed, 'g/kg droge lucht', 2),
      M('Oppervlak', r.margin < 0 ? 'Condens mogelijk' : 'Geen condens volgens model')],
    oefenen: {reken: [{
      id:'marge', niveau:1, doel:'Condensatiemarge', eenheid:'K', digits:2, gegeven:['oppervlak', 'Dauwpunt binnenlucht'],
      vraag: () => 'Bereken de condensatiemarge.',
      formule: {juist:'ΔT = T oppervlak − T dauwpunt', fout:[['ΔT = T dauwpunt − T oppervlak', 'Begin bij de temperatuur van het oppervlak.']]},
      bereken: g => g.oppervlak - g['Dauwpunt binnenlucht'],
      invullen: () => 'Trek het dauwpunt af van de oppervlaktetemperatuur.'
    }]},
    draw: condensView
  },
  {
    id: 'ventilatorkromme', title: 'Ventilatorkromme en kanaalweerstand',
    summary: 'Verstel toerental, klep en filtervervuiling. Zoek het werkpunt en bekijk de rotor in doorsnede.',
    inputs: [R('toeren', 'Toerental', 'omw/min', 1500, 0, 2300, 50), R('filter', 'Filtervervuiling', '%', 20, 0, 100, 5),
      R('klep', 'Klepstand', '%', 100, 0, 100, 5)],
    overlays: ['Luchtkanaal', 'Rotorfront', 'Karakteristieken'],
    stapIds: ['vko-lucht', 'vko-werkpunt', 'vko-relaties'],
    steps: [
      ['Volg de lucht', 'Gekromde schoepen geven lucht energie. Verderop zet de vorm van het kanaal een deel van de snelheid om in statische druk. Stof blijft bij het filter achter. Een volledig gesloten klep houdt de stroming tegen.', .3, 'Luchtkanaal'],
      ['Kies het werkpunt', 'Kun je met hetzelfde toerental meer lucht leveren na een filterwissel? Vergelijk het snijpunt tussen ventilator- en kanaalkromme.', .5, 'Karakteristieken'],
      ['Relaties in de proef', 'Δpvent = 420(n/1500)² − 280Q². De kanaalverliezen tellen op in R × Q². Gebruik Q in m³/s en druk in Pa. Dit zijn voorbeeldkrommen bij constante dichtheid. Een echte installatie kan ook instabiele werkgebieden hebben.', .7, 'Karakteristieken']
    ],
    model: fan, speed: p => p.toeren > 0 ? 1 : 0,
    metrics: r => [M('Luchtdebiet', r.q, 'm³/s', 3), M('Drukstijging ventilator', r.pressure, 'Pa', 1),
      M('Drukverlies over filter', r.filterDrop, 'Pa', 1), M('Drukverlies van geopende klep', r.damperDrop, 'Pa', 1),
      M('Luchtvermogen', r.airPower, 'W', 1)],
    oefenen: {reken: [{
      id:'luchtvermogen', niveau:1, doel:'Luchtvermogen', eenheid:'W', digits:1, gegeven:['Luchtdebiet','Drukstijging ventilator'],
      vraag: () => 'Bereken het vermogen dat de ventilator aan de lucht overdraagt.',
      formule: {juist:'P = Q × Δp', fout:[['P = Q / Δp', 'Bij hetzelfde debiet kost een hogere drukstijging meer vermogen.']]},
      bereken: g => g.Luchtdebiet * g['Drukstijging ventilator'],
      invullen: () => 'Vermenigvuldig het debiet in m³/s met de drukstijging in Pa.'
    }]},
    draw: fanView
  },
  {
    id: 'convectie', title: 'Natuurlijke en gedwongen convectie',
    summary: 'Onderzoek de warmtestroom tussen lucht en een warm of koud oppervlak.',
    inputs: [C('object','Toepassing',['Radiator','Koellichaam','Reservoir','Ventilator','Luchtkoeler']),
      R('wand','Oppervlaktetemperatuur','°C',45,5,85), R('lucht','Luchttemperatuur','°C',20,5,40),
      R('area','Effectief oppervlak','m²',.8,.1,3,.1), R('wind','Opgelegde luchtsnelheid','m/s',0,0,6,.1)],
    overlays: ['Doorsnede'],
    stapIds: ['conv-natuurlijk', 'conv-gedwongen', 'conv-warmtestroom'],
    steps: [
      ['Natuurlijke stroming', 'Lucht wisselt warmte uit met het oppervlak. Daardoor verandert lokaal de dichtheid. Warme lucht stijgt in een koudere omgeving. Bij een kouder oppervlak zakt lucht.', .3, 'Doorsnede', {wind:0}],
      ['Gedwongen stroming', 'Een ventilator voert lucht sneller langs het metaal. Verhoog de snelheid en vergelijk h. De kleine pijlen aan het metaal geven warmteoverdracht aan.', .7, 'Doorsnede', {wind:3}],
      ['Warmtestroom', 'P = hA(Twand − Tlucht). h geeft de overdracht per m² en per kelvin. De getoonde h combineert twee illustratieve machtswetten. De vijf toepassingen vergelijken principes en hebben geen afzonderlijke geometrische h-correlaties.', 1.2]
    ],
    model: convection, speed: p => p.wind || p.wand !== p.lucht ? 1 : 0,
    metrics: r => [M('Temperatuurverschil wand − lucht', r.dT, 'K', 1), M('Filmcoëfficiënt', r.h, 'W/(m²·K)', 2),
      M('Warmte van wand naar lucht', r.power, 'W', 2), M('Stroming', r.forced ? 'Gedwongen' : r.dT ? 'Natuurlijk' : 'Geen thermische drijving')],
    oefenen: {reken: [{
      id:'warmte-convectie', niveau:1, doel:'Warmte van wand naar lucht', eenheid:'W', digits:2,
      gegeven:['Filmcoëfficiënt', 'area', 'Temperatuurverschil wand − lucht'], vraag: () => 'Bereken het vermogen van wand naar lucht.',
      formule: {juist:'P = h × A × ΔT', fout:[['P = h × A / ΔT', 'Een groter temperatuurverschil leidt bij gelijk h tot meer overdracht.']]},
      bereken: g => g.Filmcoëfficiënt * g.area * g['Temperatuurverschil wand − lucht'],
      invullen: () => 'Vermenigvuldig filmcoëfficiënt, oppervlak en temperatuurverschil. Behoud het teken.'
    }]},
    draw: convectionView
  },
  {
    id: 'exergie', title: 'Exergie en irreversibiliteit',
    summary: 'Vergelijk behoud van energie en afname van maximaal leverbare arbeid in drie thermische systemen.',
    inputs: [C('proces','Systeem',['Warmtemachine','Warmtewisselaar','Warmtepomp']),
      R('warm','Temperatuur warme zijde','°C',95,60,130), R('omgeving','Omgevingstemperatuur T₀','°C',20,5,30),
      R('lift','Koude zijde boven T₀ (motor en wisselaar)','K',10,0,25), R('warmte','Warmtestroom aan de warme zijde','kW',12,1,25),
      R('prestatie','Prestatie t.o.v. omkeerbaar (motor en pomp)','%',65,40,100,5)],
    overlays: ['Energie en exergie'],
    stapIds: ['ex-potentieel', 'ex-wisselaar', 'ex-machines'],
    steps: [
      ['Arbeidspotentieel', 'Een stroom warmte Q̇ bij temperatuur T heeft exergie Q̇(1 − T₀/T). T en T₀ staan in kelvin. Arbeid bestaat volledig uit exergie. Lees de dikte van de stromen in beide schema’s op dezelfde schaal af.', .3],
      ['Warmtewisselaar en entropie', 'Warmte verlaat een warm reservoir en komt bij een kouder reservoir. De som van de entropieveranderingen is Q̇/Tkoud − Q̇/Twarm. De exergievernietiging is die som maal T₀. De overdracht van energie is aan beide zijden even groot.', .6, 'Energie en exergie', {proces:'Warmtewisselaar'}],
      ['Machines vergelijken', 'Bij de motor schalen we de Carnotarbeid met de prestatiefractie. Bij de warmtepomp schalen we de Carnot-COP. De pomp betrekt warmte uit de omgeving. Het model gebruikt isotherme reservoirs en geen werkelijke componentcurven.', 1, 'Energie en exergie', {proces:'Warmtepomp'}]
    ],
    model: exergy, speed: () => 0,
    metrics: r => [M('Energie in', r.energyIn, 'kW', 2), M('Nuttige energie uit', r.energyUseful, 'kW', 2),
      M('Overige energie uit', r.energyRest, 'kW', 2), ...(r.source === undefined ? [] :
        [M('Warmte uit de omgeving',r.source,'kW',2), M('Arbeid in',r.work,'kW',2), M('COP verwarming',r.energyUseful / r.work,'−',2)]),
      M('Exergie in', r.exergyIn, 'kW', 2), M('Nuttige exergie uit', r.exergyUseful, 'kW', 2),
      M('Afgevoerde exergie', r.exergyRest, 'kW', 2), M('Vernietigde exergie', r.destroyed, 'kW', 2),
      M('Entropieproductie', 1000 * r.destroyed / r.ambient, 'W/K', 3)],
    oefenen: {reken: [{
      id:'gouy-stodola', niveau:2, doel:'Vernietigde exergie', eenheid:'kW', digits:2, gegeven:['omgeving','Entropieproductie'],
      vraag: () => 'Bereken het vernietigde exergievermogen uit de entropieproductie.',
      formule: {juist:'Ḃvernietigd = T₀ × Ṡgen', fout:[['Ḃvernietigd = Ṡgen / T₀', 'Vermenigvuldig met de omgevingstemperatuur in kelvin.']]},
      bereken: g => (g.omgeving + 273.15) * g.Entropieproductie / 1000,
      invullen: () => 'Tel 273,15 op bij de temperatuur in °C. Vermenigvuldig in W en deel door 1.000.'
    }]},
    draw: exergyView
  }
];
klimaatlessen.forEach((module, i) => { module.questions = questions[i]; });
klimaatlessen.push(stralingsproef, wandvocht);
