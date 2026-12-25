import { plateView, quakeView, tsunamiView } from './beeld.js';
import { tsunamiAt } from './model.js';
import { levels } from './vragen.js';
export { levels };

const range = (id, label, value, min, max, step, unit, show) => ({ id, label, value, min, max, step, unit, show });
const choice = (id, label, value, options, show) => ({ id, label, value, options, show });
const time = (end, scale) => (p, sim, seconds) => {
  const next = Math.min(end(p), sim.time + scale * seconds);
  return { sim: { time: next }, done: next >= end(p) };
};
const still = () => ({ time: 0 });
const rockChoices = [['oceaan','Oceanisch'],['land','Continentaal']];
const plateLimit = 'De doorsnede is uitvergroot. De snelheden gelden voor de hele gekozen modeltijd. Het model voorspelt geen uitbarsting, beving of toekomstige kaart.';

function plateCase({ id, title, intro, research, recap, steps, exampleTimes, boundary, left, right, speeds, older = 'left', dip = 38, sense = 'forward', namen }) {
  const fields = [
    choice('boundary','Plaatrichting',boundary,[['open','Uit elkaar (divergent)'],['close','Naar elkaar toe (convergent)'],['transform','Langs elkaar (transform)']]),
    choice('leftCrust','Korst links',left,rockChoices),
    choice('rightCrust','Korst rechts',right,rockChoices),
    range('leftSpeed','Snelheid linkerplaat',speeds[0],0,10,0.5,'cm/jaar'),
    range('rightSpeed','Snelheid rechterplaat',speeds[1],0,10,0.5,'cm/jaar'),
    choice('sense','Richting langs de breuk',sense,[['forward','Links naar voren'],['reverse','Rechts naar voren']],p=>p.boundary==='transform'),
    range('oblique','Hoek vanaf loodrecht op de grens',0,0,65,5,'°',p=>p.boundary!=='transform'),
    range('dip','Duikhoek',dip,15,65,1,'°',p=>p.boundary==='close' && [p.leftCrust,p.rightCrust].includes('oceaan')),
    choice('olderOcean','Oudste oceaanplaat',older,[['left','Links'],['right','Rechts']],p=>p.boundary==='close' && p.leftCrust==='oceaan' && p.rightCrust==='oceaan'),
  ];
  return {
    id, title, intro, research, recap, steps, fields, limit: plateLimit,
    init: still, example: (_p,i) => ({ time: exampleTimes[i] }), view: (p,sim,fmt)=>plateView(p,sim,fmt,namen),
    tick: time(()=>12, .8), ready: (_p,s)=>s.time<12,
  };
}

export const modules = [
  {...plateCase({
    id:'basis', title:'Waarom beeft de aarde? · start hier', boundary:'close', left:'oceaan', right:'land', speeds:[6,1],
    intro:'De buitenste laag van de aarde is in stukken gebroken: de platen. Ze drijven heel langzaam over de hete mantel. Kies een plek op de kaart, of speel de doorsnede af.',
    research:'Druk een paar keer op Tijdstap. Waar komen de paarse bevingspunten? Waar ontstaat de vulkaan?',
    recap:'Platen bewegen een paar centimeter per jaar. Waar ze elkaar raken, beeft de aarde en ontstaan vulkanen.',
    exampleTimes:[0,3,6,9], steps:[
      ['De aarde in stukken','De buitenste laag van de aarde is geen hele schil. Hij bestaat uit grote stukken: de platen. Op de kaart heeft elke plaat een eigen kleur.'],
      ['Platen bewegen','Onder de platen ligt de mantel: heet gesteente dat heel langzaam stroomt. De platen bewegen mee, een paar centimeter per jaar. Zo snel groeien ook je nagels.'],
      ['Aardbevingen op de grens','Waar twee platen elkaar raken, haken ze vast. De spanning groeit. Schiet het gesteente plots los, dan trilt de grond: een aardbeving. De paarse punten zijn plekken waar het kan beven.'],
      ['Vulkanen op de grens','Hier duikt een zware oceaanplaat onder een continent. Diep in de aarde smelt gesteente tot magma. Dat stijgt op en vormt vulkanen. Kies daarna een plek op de kaart om verder te kijken.'],
    ],
  }), kaart:true },
  plateCase({
    id:'ijsland', title:'IJsland · mid-oceanische rug', boundary:'open', left:'oceaan', right:'oceaan', speeds:[1,1],
    intro:'Op IJsland komt de Mid-Atlantische Rug boven zee. Kies een plek op de kaart. Verander daarna de modelplaten in de doorsnede. Een tijdstap duurt 0,8 miljoen jaar.',
    research:'Voorspel de afstand na vijf tijdstappen. Verdubbel daarna beide snelheden. Blijft de verhouding gelijk als de platen schuin weg bewegen?',
    recap:'Bij een divergente grens neemt de afstand toe. Bij een rug stolt opwellend magma tot nieuwe oceanische korst.',
    exampleTimes:[0,3,7,12], steps:[
      ['Wijs de plek aan','IJsland ligt waar de Noord-Amerikaanse en Euraziatische plaat uit elkaar bewegen. Vergelijk de echte foto met de doorsnede: welk deel is waarneming en welk deel is een model?', {
        file: 'almannagja.webp', width: 960, height: 640,
        alt: 'Rotswand naast een dal bij Þingvellir. Mensen op het pad laten zien hoe hoog de wand is.',
        caption: 'Almannagjá bij Þingvellir: de hoge rotswand en het lagere dal zijn zichtbaar. De breuk maakt deel uit van een brede zone waar de platen uit elkaar bewegen.',
        modelNote: 'De pijlen in de doorsnede geven de afgeleide plaatbeweging aan: de platen gaan uit elkaar. Je ziet die beweging niet op deze ene foto. Links en rechts in het model zijn geen vastgestelde kompasrichtingen op de foto.',
        selfcheck: ['Kun je uit deze ene foto aflezen hoeveel centimeter per jaar de platen bewegen?', 'Nee. Daarvoor heb je bijvoorbeeld metingen van posities op verschillende tijdstippen nodig. De vorm van het landschap is wel zichtbaar.'],
        contextUrl: 'https://www.thingvellir.is/en/education/nature/tectonic-movements', contextLabel: 'Nationaal park Þingvellir',
        author: 'Chris Long', source: 'Thingvellir_National_Park,_Iceland.jpg', license: '2.0'
      }],
      ['Maak ruimte','De platen bewegen in tegengestelde richting. Met twee keer 1 cm per jaar groeit de afstand met 20 km per miljoen jaar.'],
      ['Vorm nieuwe korst','Heet mantelgesteente welt op. Door lagere druk smelt een deel. Magma stolt bij de rug.'],
      ['Lees de ouderdom','De jongste korst ligt bij de rug. Oudere stukken schuiven aan beide zijden naar buiten. Elke streep is 2 miljoen jaar en zit vast in de korst.'],
    ],
  }),
  plateCase({
    id:'andes', title:'Andes · subductie', boundary:'close', left:'oceaan', right:'land', speeds:[6,1],
    intro:'Voor de kust van Zuid-Amerika duikt de Nazcaplaat onder de Zuid-Amerikaanse plaat. Bekijk de trog, de bevingen in de duikende plaat en de vulkanische boog.',
    research:'Houd tijd en snelheid gelijk. Verander de duikhoek. Wat gebeurt met de diepte van de plaat? Wissel daarna de twee soorten korst.',
    recap:'De koudere oceanische plaat daalt. Water uit die plaat bevordert smelten in de mantel erboven. Verder van de trog liggen vaak diepere bevingen.',
    exampleTimes:[0,3,6,9], steps:[
      ['Nader de grens','Oceanische korst is meestal dunner en dichter dan continentale korst. De nazca-oceaanbodem ligt links in de doorsnede.'],
      ['Volg de trog','Bij de grens buigt de oceanische plaat omlaag. Deze diepe strook op de zeebodem heet een trog.'],
      ['Volg water en magma','Water komt vrij uit gesteente in de duikende plaat. In de mantel erboven ontstaat gemakkelijker magma. Een deel stijgt naar vulkanen.'],
      ['Vergelijk de diepte','De paarse punten markeren mogelijke plaatsen van aardbevingen. Ze volgen schematisch de neerduikende plaat.'],
    ],
  }),
  plateCase({
    id:'himalaya', title:'Himalaya · continentbotsing', boundary:'close', left:'land', right:'land', speeds:[4,1],
    intro:'De Indiase plaat botst tegen Eurazië. In het model groeien de bergen en de diepe korstwortel als de platen terrein naar elkaar toe drukken.',
    research:'Vergelijk vijf tijdstappen met 2 en 6 cm/jaar aan één kant. Wat verandert als je één continent vervangt door oceaankorst?',
    recap:'Een continentbotsing maakt korst korter en dikker. Daardoor kunnen hoge bergen en een diepe korstwortel ontstaan.',
    exampleTimes:[0,3,6,10], steps:[
      ['Bekijk beide continenten','India schoof naar het noorden. De oceaan tussen India en Eurazië verdween grotendeels door subductie.'],
      ['Laat de continenten botsen','Beide continentale korsten zijn relatief licht. De korst vervormt sterk door de druk.'],
      ['Volg plooiing en verdikking','Gesteentelagen worden verkort, opgeplooid en over elkaar geschoven. Daarmee groeit de dikte van de korst.'],
      ['Vergelijk top en wortel','Een deel van de verdikte korst vormt bergen. Een ander deel reikt juist dieper de aarde in.'],
    ],
  }),
  plateCase({
    id:'san-andreas', title:'San Andreas · transformbreuk', boundary:'transform', left:'land', right:'land', speeds:[3,2], sense:'reverse', namen:['Pacifische plaat','Noord-Amerikaanse plaat'],
    intro:'Bij Californië schuift de Pacifische plaat langs de Noord-Amerikaanse plaat. Volg de verschuiving in het bovenaanzicht onder de doorsnede.',
    research:'Laat eerst beide snelheden op nul staan. Zet daarna één plaat in beweging. Meet de verplaatsing langs de breuk. Keer de schuifrichting om en kijk waar de markeringen naartoe gaan.',
    recap:'Bij een transforme grens komen de platen niet dichter bij elkaar. De beweging langs de breuk kan spanning opbouwen en plotseling een aardbeving geven.',
    exampleTimes:[0,2,5,9], steps:[
      ['Zoek de breuk op de kaart','San Andreas ligt op de grens van de Pacifische en Noord-Amerikaanse plaat. Zoek op de foto de vorm van de breukzone; kijk vervolgens naar de beweging in het bovenaanzicht van het model.', {
        file: 'san-andreas-carrizo.webp', width: 829, height: 768,
        alt: 'Luchtfoto van de Carrizo Plain, met een lange, bijna rechte lijn langs de voet van de heuvels.',
        caption: 'Carrizo Plain: rechts op de foto is een lange, vrijwel rechte breukzone langs de heuvels te herkennen.',
        modelNote: 'In het bovenaanzicht van het model geven de tegengestelde pijlen aan hoe de platen horizontaal langs elkaar bewegen. Die beweging zie je niet rechtstreeks op deze ene foto. De modelrichting is schematisch; links en rechts zijn niet gelijkgesteld aan de kompasrichtingen op de foto.',
        selfcheck: ['Kun je op deze ene foto zien welke kant de Pacifische plaat op beweegt?', 'Niet rechtstreeks. Metingen en geologisch onderzoek leveren informatie over de beweging; de pijlen in het model stellen die beweging voor.'],
        contextUrl: 'https://pubs.usgs.gov/gip/earthq3/safaultgip.html', contextLabel: 'USGS, San Andreas Fault',
        author: 'John Wiley', source: 'Aerial-SanAndreas-CarrizoPlain.jpg', license: '3.0'
      }],
      ['Bekijk de doorsnede','De steile breuk scheidt twee kanten. In deze stand schuiven de platen langs de grens.'],
      ['Bekijk de markeringen','In het bovenaanzicht raken de twee bruine lijnen elkaar eerst bijna. Daarna schuift de Pacifische plaat links naar het noorden. Sta je op de ene plaat, dan schuift de andere naar rechts.'],
      ['Verklaar een beving','Een stuk breuk kan vastzitten terwijl de platen blijven bewegen. Als het los schiet, komt energie vrij als seismische golven.'],
    ],
  }),
  plateCase({
    id:'japan', title:'Marianen · subductie bij een eilandboog', boundary:'close', left:'oceaan', right:'oceaan', speeds:[1,7], older:'right', dip:40,
    intro:'Bij de Marianentrog duikt de oude Pacifische plaat onder de Filipijnse plaat. Beide platen bestaan hier uit oceaankorst. Zo ontstaat een boog van vulkanische eilanden.',
    research:'Kies eerst de rechterplaat en dan de linkerplaat als oudste. Wat verandert in de plaats van de trog, de bevingen en de vulkanische boog?',
    recap:'Ook twee oceanische platen kunnen convergeren. Een oudere, koudere plaat duikt in dit model onder. Door opstijgend magma kan een keten van vulkanische eilanden ontstaan.',
    exampleTimes:[0,2,5,9], steps:[
      ['Kies de Marianen op de kaart','Langs de Marianentrog bewegen twee oceaanplaten naar elkaar toe. Daar ligt het diepste punt van de oceaan. Het echte gebied heeft ook kleine platen.'],
      ['Kies de duikende plaat','Bij twee oceaanplaten gebruiken we de oudste als model voor de plaat die dieper wegzakt. Oud materiaal is gemiddeld kouder en zwaarder.'],
      ['Volg de eilandboog','Water uit de dalende plaat bevordert smelten erboven. Magma kan door de bovenliggende plaat naar het oppervlak stijgen.'],
      ['Verbind met het gevaar','Een plotselinge beweging bij ondiepe subductie kan de zeebodem verticaal verplaatsen. Onderzoek het gevolg bij Tsunami.'],
    ],
  }),
  {
    id:'aardbeving', title:'Aardbeving · P- en S-golven',
    intro:'Laat een breuk losschieten. Volg de golven vanaf de bron naar een station. Een tijdstap duurt 4 seconden in het model.',
    research:'Houd de diepte gelijk en zet het meetstation verder weg. Hoe verandert het verschil tussen de P- en S-aankomsttijd?',
    recap:'Het hypocentrum is de bron in de aarde. Het epicentrum ligt er recht boven. In dit model beweegt de P-golf met 6 km/s en de S-golf met 3,5 km/s.',
    limit:'Het gesteente is overal gelijk. Golven gaan recht door de grond. We tekenen geen breking, reflectie of oppervlaktegolven.',
    fields:[range('depth','Diepte hypocentrum',22,4,58,1,'km'),range('station','Station vanaf epicentrum',105,35,165,5,'km')],
    steps:[
      ['Vind de bron','Het hypocentrum is de plaats waar de breuk begint te schuiven. Het epicentrum is de plaats aan het oppervlak er recht boven.'],
      ['Volg de P-golf','De volle blauwe lijn is de P-golf. Die gaat sneller door het gesteente dan de S-golf.'],
      ['Lees de tweede aankomst','De gestreepte lijn is de S-golf. Het station meet die later.'],
      ['Gebruik het tijdsverschil','Bij een grotere afstand door hetzelfde gesteente groeit het tijdsverschil. In het echt zijn meerdere meetstations nodig om een bron te bepalen.'],
    ],
    init:still, example:(p,i)=>({time:[0,12,Math.hypot(p.station,p.depth)/6+1,36][i]}), view:quakeView,
    tick:time(()=>56,4), ready:(_p,s)=>s.time<56,
  },
  {
    id:'tsunami', title:'Tsunami · van bron naar kust',
    intro:'Verplaats de bodem van de oceaan verticaal. Volg een lange golf tot het meetpunt boven het ondiepe plat. Elke tijdstap is 3 minuten.',
    research:'Laat de verticale verplaatsing eerst nul. Kies daarna 2 meter. Verlaag vervolgens alleen de diepte van het plat. Vergelijk aankomsttijd en golfhoogte.',
    recap:'Een tsunami kan ontstaan door snelle verticale verplaatsing van de zeebodem. Lange golven lopen snel door diep water. In ondieper water remmen ze af.',
    limit:'Twee vaste dieptes, één golf en een vereenvoudigde hoogtewet. Geen breking, energieverlies, branding, overstromingskaart of waarschuwing.',
    fields:[range('lift','Verticale bodemverplaatsing',2,0,5,0.5,'m'),range('ocean','Diepte oceaan',4000,2000,6500,250,'m'),range('shelf','Diepte ondiep plat',80,30,200,10,'m')],
    steps:[
      ['Verplaats de bodem','Een deel van de bodem beweegt plotseling omhoog. De waterkolom erboven gaat mee. Alleen horizontaal schuiven geeft in dit model geen golf.'],
      ['Ga over diep water','In diep water loopt de lange golf snel. De golf kan op volle zee laag zijn. De tekening vergroot de hoogte om haar zichtbaar te maken.'],
      ['Ga over ondieper water','Bij minder diepte gaat een lange golf trager. De golf wordt in dit model hoger en smaller.'],
      ['Bereik het meetpunt','De aankomsttijd bestaat uit de reistijd door beide zones. De werkelijke golf bij land hangt onder andere af van de vorm van de zeebodem, de kust en getij.'],
    ],
    init:still, example:(p,i)=>{const a=tsunamiAt(p,0);return {time:[0,a.deepTime*.55,(a.deepTime+a.arrival)/2,a.arrival][i]};},
    view:tsunamiView,tick:time(p=>tsunamiAt(p,0).arrival,180),ready:(p,s)=>p.lift>0 && s.time<tsunamiAt(p,0).arrival,
  },
];
