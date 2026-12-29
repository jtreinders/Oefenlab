import {verhouding, toerental, koppel, vermogen} from '../transmissielab/kern.js';
import {g, clamp, rpmToRad, decay, range as r, choice as c, reading as m} from './model.js';

const pitch = 0.0127;
const radius = teeth => pitch / (2 * Math.sin(Math.PI / teeth));

export function gearing(front, rear, rpm, diameter, pedal, efficiency = 0.97) {
  const reduction = verhouding(front, rear);
  const ratio = 1 / reduction;
  const speed = rpmToRad(toerental(rpm, reduction)) * diameter / 2;
  const torque = koppel(pedal * 0.17, reduction, efficiency);
  return {ratio, speed, torque, thrust: torque / (diameter / 2), pull: pedal * 0.17 / radius(front)};
}

export function brake(p) {
  const mass = p.mass;
  const wet = p.wet === 1;
  const grip = wet ? 0.38 : 0.82;
  const brakeGain = [wet ? 4 : 12, 12, 18][p.type];
  const frontShare = p.share / 100;
  const requested = p.lever * brakeGain;
  // Solve the load transfer at the same deceleration as the tyre forces.
  let low = 0;
  let high = grip * g;
  for (let i = 0; i < 24; i++) {
    const a = (low + high) / 2;
    const front = Math.min(mass * g, mass * (0.45 * g + a * 0.58 / 1.08));
    const force = Math.min(grip * front, requested * frontShare)
      + Math.min(grip * (mass * g - front), requested * (1 - frontShare));
    if (force > mass * a) low = a;
    else high = a;
  }
  const decel = p.lever ? (low + high) / 2 : 0;
  const v = p.speed / 3.6;
  const frontLoad = Math.min(mass * g, mass * (0.45 * g + decel * 0.58 / 1.08));
  const frontForce = Math.min(grip * frontLoad, requested * frontShare);
  const energy = decel ? mass * v * v / 2 : 0;
  // With wheel lock, part of the work is dissipated at the tyre, not the brake.
  const padFraction = requested ? Math.min(1, mass * decel / requested) : 0;
  return {decel, frontLoad, frontForce, distance: decel ? v * v / (2 * decel) : null,
    heat: energy * padFraction / [350, 110, 110][p.type]};
}

export function resistance(mass, speed, wind, area, grade) {
  const angle = Math.atan(grade / 100);
  const air = speed + wind;
  const drag = 0.5 * 1.225 * area * air * Math.abs(air);
  const roll = 0.006 * mass * g * Math.cos(angle);
  const climb = mass * g * Math.sin(angle);
  const net = drag + roll + climb;
  return {drag, roll, climb, net, power: Math.max(0, net * speed), brakePower: Math.max(0, -net * speed)};
}

const chain = p => {
  const efficiency = 1 - 0.014 - 0.043 * (1 - p.lube / 100) - 0.048 * p.wear / 100 - 0.005 * p.angle;
  const drive = gearing(44, 18, p.rpm, 0.70, p.pedal, efficiency);
  const input = vermogen(p.rpm, p.pedal * 0.17);
  return {...drive, efficiency, slack: drive.pull * 0.04, input, loss: input * (1 - efficiency)};
};

const hub = p => {
  const ratio = [72 / 96, 1, 96 / 72][p.mode];
  return {ratio, rpm: p.rpm * ratio, torque: p.torque * (p.mode === 1 ? 0.99 : 0.96) / ratio};
};

const ebike = p => {
  const speed = p.speed / 3.6;
  const rider = p.rpm > 0 ? vermogen(p.rpm, p.pedal) : 0;
  const demand = p.sensor ? (p.rpm ? 75 * p.assist : 0) : rider * p.assist;
  const target = Math.min(250, demand) * clamp((25 - p.speed) / 3, 0, 1);
  const eta = (p.motor ? 0.52 : 0.72) + (p.motor ? 0.28 : 0.12) * clamp(p.speed / 22, 0, 1);
  const electrical = target / eta + 3;
  const required = resistance(100, speed, 0, 0.58, p.grade).power;
  return {target, electrical, eta, required, rider, balance: rider + target - required,
    distance: speed > 0 && target > 0 ? p.battery * p.speed / electrical : null};
};

const dynamics = p => {
  const v = p.speed / 3.6;
  const a = v * v / p.radius;
  return {a, lean: Math.atan(a / g), force: p.mass * a, steer: Math.atan(1.08 / p.radius),
    grip: a / (p.wet ? 0.38 * g : 0.82 * g), gyro: 2 * 0.11 * v / 0.35};
};

const routeLength = 1000;
const elevation = (p, x) => p.height * (1 - Math.cos(x * 2 * Math.PI / routeLength)) / 2;
const slope = (p, x) => p.height * Math.PI / routeLength * Math.sin(x * 2 * Math.PI / routeLength) * 100;
const ride = (p, x) => resistance(p.mass, p.speed / 3.6, p.wind / 3.6, [0.65, 0.47, 0.31][p.posture], slope(p, x));

export const omtrek = 2.1;
/** Zelfde snelheid, ander verzet: het vermogen blijft gelijk, de trapfrequentie en de pedaalkracht ruilen. */
export function cadence(p) {
  const v = p.speed / 3.6, ratio = p.front / p.rear, development = ratio * omtrek;
  const rpm = 60 * v / development, omega = rpmToRad(rpm);
  const power = resistance(p.mass, v, 0, 0.55, p.grade).power / 0.97;
  const torque = power / omega, crank = p.crank / 1000;
  // Eén been tegelijk duwt; langs de cirkel volgt de kracht sin², met de top halverwege.
  return {v, ratio, development, rpm, power, torque, mean: torque / crank, top: 2 * torque / crank,
    feel: rpm < 60 ? 'Langzaam en zwaar' : rpm <= 100 ? 'Prettig voor de meesten' : 'Snel en licht',
    effort: power < 100 ? 'Rustig' : power < 200 ? 'Stevig' : power < 400 ? 'Zwaar' : 'Alleen kort vol te houden'};
}

const ref = {
  cadans: ['Leirdal en Ettema · The relationship between cadence, pedalling technique and gross efficiency in cycling', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3218268/'],
  park: ['Park Tool · Achterderailleur afstellen', 'https://www.parktool.com/en-us/blog/repair-help/rear-derailleur-adjustment'],
  chain: ['Spicer e.a. · Efficiency of bicycle chain drives', 'https://doi.org/10.1115/1.1412848'],
  shimano: ['Shimano · Technische documentatie', 'https://si.shimano.com/'],
  mech: ['OpenStax · University Physics, deel 1', 'https://openstax.org/details/books/university-physics-volume-1'],
  bosch: ['Bosch eBike Systems · Actieradius', 'https://www.bosch-ebike.com/nl/service/actieradius-calculator'],
  stable: ['Kooijman e.a. · A bicycle can be self-stable without gyroscopic or caster effects', 'https://doi.org/10.1126/science.1201959'],
  drag: ['Martin e.a. · Validation of a mathematical model for road cycling power', 'https://doi.org/10.1123/jab.14.3.276'],
};

export const modules = [
  {
    id: 'derailleur', code: 'F1', title: 'Derailleurversnellingen',
    intro: 'Volg de ketting van het voorblad naar de cassette. Schakel naar een groter tandwiel achter (een groter kransje) en kijk wat er verandert.',
    inputs: [r('rear','Tanden achter',12,32,1,18), r('front','Tanden voor',30,52,1,44), r('rpm','Trapfrequentie',0,120,5,75,'omw/min'),
      r('diameter','Wieldiameter',0.50,0.80,0.01,0.70,'m'), r('pedal','Kracht op het pedaal',0,500,10,140,'N')],
    init: p => ({rear:p.rear, front:p.front, angle:0, wheel:0, chain:0}),
    step: (p,s,dt) => {
      s.rear=decay(s.rear,p.rear,dt,0.26);
      s.front=decay(s.front,p.front,dt,0.26);
      s.angle+=rpmToRad(p.rpm)*dt;
      s.wheel+=rpmToRad(p.rpm)*s.front/s.rear*dt;
      s.chain+=p.rpm/60*s.front*dt;
    },
    read: p => {const a=gearing(p.front,p.rear,p.rpm,p.diameter,p.pedal);return [
      m('Wielomwentelingen per trapomwenteling',a.ratio,'',2), m('Snelheid',a.speed*3.6,'km/h'),
      m('Wielkoppel',a.torque,'Nm'), m('Aandrijfkracht',a.thrust,'N'), m('Verschil kettingspanning',a.pull,'N')];},
    parts: ['Voorblad','Cassette','Derailleur','Ketting','Kooi'],
    // demo: [knop, instellingen, korte uitleg, extra]. extra: id (vaste stap-ID voor uitleghulp.js), meer (html), licht (onderdeel uitlichten), foto.
    demo: [
      ['De onderdelen',{rear:18},'Voor zit het <strong>voorblad</strong>: het grote tandwiel aan je trappers. Achter zit de <strong>cassette</strong>: een stapel tandwielen. De <strong>ketting</strong> verbindt voor en achter. De <strong>derailleur</strong> hangt onder de cassette en kiest het tandwiel.',
        {id:'onderdelen', licht:-1, foto:{src:'foto/aandrijving.webp', w:810, h:420,
          alt:'Tekening van de aandrijving van een racefiets: voorblad met trapper, ketting, cassette en derailleur.',
          punten:[[10,47,'1'],[14,81,'2'],[41,34,'3'],[95,57,'4']],
          legenda:['cassette met kransjes','derailleur met kooi','ketting','voorblad (hier twee) met trapper'],
          bron:'Tekening: Keithonearth, <a href="https://commons.wikimedia.org/wiki/File:Derailleur_Bicycle_Drivetrain.svg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0/deed.nl">CC BY-SA 3.0</a>, bijgesneden.'}}],
      ['Wat is een kransje?',{rear:18},'Een <strong>kransje</strong> is gewoon een <strong>tandwiel</strong>: een wiel met tanden die in de ketting grijpen. Fietsenmakers noemen de tandwielen achter kransjes. Samen vormen ze de <strong>cassette</strong>.',
        {id:'kransje', licht:1, meer:'<p>Een cassette heeft meestal 7 tot 12 kransjes. Het kleinste heeft ongeveer 11 tanden, het grootste 28 tot 50. Op elk kransje staat hoeveel tanden het heeft, bijvoorbeeld <em>18T</em>.</p>'}],
      ['Licht verzet',{rear:32},'Een groot kransje achter maakt trappen <strong>licht</strong>. Met 44 tanden voor en 32 achter draait het wiel 44 ÷ 32 ≈ 1,4 rondjes per traprondje. Je gaat langzaam, maar je hebt veel kracht. Handig bergop en bij wegrijden.',{id:'licht-verzet', licht:1}],
      ['Zwaar verzet',{rear:12},'Een klein kransje achter maakt trappen <strong>zwaar</strong>. Met 44 voor en 12 achter draait het wiel 44 ÷ 12 ≈ 3,7 rondjes per traprondje. Je gaat snel, maar elk traprondje kost meer kracht.',{id:'zwaar-verzet', licht:1}],
      ['Wat doet de derailleur?',{rear:24},'De <strong>derailleur</strong> duwt de ketting opzij, naar een ander kransje. Een kabel van de schakelaar aan je stuur trekt de derailleur naar de grote kransjes. Een veer trekt hem terug naar de kleine.',
        {id:'wat-doet-derailleur', licht:2, meer:'<p>Het woord komt uit het Frans: <em>dérailler</em> betekent ontsporen. De derailleur laat de ketting dus expres een beetje ontsporen, zodat die op het volgende kransje valt.</p><p>De arm is een <strong>parallellogram</strong>: hij schuift opzij, maar blijft recht onder de kransjes staan. Twee stelschroeven bepalen hoe ver hij mag. Zo loopt de ketting niet van het kleinste kransje af of in de spaken.</p>',
          foto:{src:'foto/derailleur.webp', w:818, h:992,
          alt:'Foto van een achterderailleur aan een mountainbike, met de cassette, de schakelkabel, de arm en de zwarte kooi met twee wieltjes.',
          punten:[[35,18,'1'],[17,57,'2'],[52,52,'3'],[73,51,'4'],[27,79,'5'],[40,86,'6']],
          legenda:['cassette met kransjes','schakelkabel naar het stuur','arm (parallellogram)','leidwieltje','kooi','spanwieltje'],
          bron:'Foto: C. Corleis, <a href="https://commons.wikimedia.org/wiki/File:Shimano_xt_rear_derailleur.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0/deed.nl">CC BY-SA 3.0</a>, verkleind.'}}],
      ['De kooi',{rear:24},'Onder de derailleur hangt de <strong>kooi</strong>: twee plaatjes met twee kleine wieltjes. Het bovenste wieltje, het <strong>leidwieltje</strong>, brengt de ketting naar het kransje. Het onderste wieltje, het <strong>spanwieltje</strong>, houdt de ketting strak.',
        {id:'kooi', licht:4, meer:'<p>Een groot kransje heeft meer ketting nodig dan een klein kransje. De ketting zelf wordt niet langer of korter. Daarom trekt een veer de kooi naar achteren. Schakel je naar een klein kransje, dan draait de kooi naar achteren en neemt hij de losse ketting op. Schakel je naar een groot kransje, dan draait hij naar voren en geeft hij ketting vrij.</p><p>De ketting loopt in een <strong>S</strong> door de kooi: om het leidwieltje heen en daarna om het spanwieltje.</p>'}],
      ['Schakelen onder beweging',{rear:24,rpm:45},'Je kunt alleen schakelen terwijl je trapt. De ketting moet lopen: alleen dan kan de derailleur hem naar een ander kransje leiden. Trap rustig door en duw niet hard op de pedalen terwijl je schakelt.',{id:'schakelen', licht:-1}]],
    question: ['Wat gebeurt er met het wielkoppel als het achterkransje groter wordt?', ['Het wordt groter','Het wordt kleiner','Het blijft gelijk'],0,'Hetzelfde kettingkrachtverschil werkt op een grotere straal.'],
    research: ['Houd het voorblad en de trapfrequentie gelijk. Meet snelheid en wielkoppel bij drie achterkransjes.',
      'Zoek twee combinaties met bijna dezelfde verhouding. Vergelijk ook de kettingspanning.',
      'Controleer bij drie verzetten of wielkoppel × hoeksnelheid gelijk blijft bij dezelfde trapkracht.'],
    formula:'nuit / nin = Zvoor / Zachter. v = ωwiel × rwiel. Mwiel = 0,97 × Fpedaal × 0,17 m × Zachter / Zvoor.',
    limit:'Stationair model met constante tangentiële pedaalkracht. De doorsnede vereenvoudigt de cassette en schakeltijd. Er is geen berekening van kettingkruising of toegestane tandwielcombinaties.',
    sources:[ref.park,ref.mech],
  },
  {
    id:'ketting',code:'F2',title:'Kettingaandrijving',
    intro:'De strakke zijde trekt aan het achtertandwiel. Meet hoeveel vermogen onderweg verloren gaat.',
    inputs:[r('lube','Smering',0,100,5,80,'%'),r('wear','Slijtage',0,100,5,15,'%'),r('angle','Scheefstand',0,6,0.5,2,'°'),
      r('rpm','Trapfrequentie',0,120,5,70,'omw/min'),r('pedal','Kracht op het pedaal',0,500,10,180,'N')],
    init:()=>({angle:0,wheel:0,chain:0,front:44,rear:18}),
    step:(p,s,dt)=>{s.angle+=rpmToRad(p.rpm)*dt;s.wheel+=rpmToRad(p.rpm)*44/18*dt;s.chain+=p.rpm/60*44*dt;},
    read:p=>{const a=chain(p);return [m('Rendement',100*a.efficiency,'%'),m('Verliesvermogen',a.loss,'W'),
      m('Spanning trekzijde',a.pull+a.slack,'N'),m('Spanning retourzijde',a.slack,'N'),m('Uitgaand vermogen',a.input-a.loss,'W')];},
    parts:['Voorblad','Achtertandwiel','Trekzijde','Retourzijde'],
    demo:[['Droge ketting',{lube:0},'Bij het in- en uitlopen buigt elke schakel. Daarbij kan wrijving warmte opleveren.',{id:'droge-ketting'}],
      ['Gesmeerde ketting',{lube:100},'Bij dezelfde pedaalkracht blijft meer vermogen over aan het achterwiel.',{id:'gesmeerde-ketting'}],
      ['Scheve ketting',{angle:6},'De ketting moet ook zijwaarts buigen. In dit model vergroot dat het verlies.',{id:'scheve-ketting'}]],
    question:['Welke zijde brengt tijdens trappen de meeste trekkracht over?',['De retourzijde','De trekzijde','Beide evenveel'],1,'Het koppel ontstaat door het verschil in spanning tussen de rechte kettingdelen.'],
    research:['Meet het verliesvermogen droog en gesmeerd bij dezelfde trapkracht.',
      'Vergelijk 0° en 6° scheefstand bij twee slijtagewaarden. Houd het ingaande vermogen gelijk.',
      'Bepaal of de absolute verliesvermogens verdubbelen bij een dubbele trapfrequentie.'],
    formula:'η = 0,986 − 0,043 × droogtefractie − 0,048 × slijtagefractie − 0,005 × scheefstand in graden. Pverlies = Pin × (1 − η).',
    limit:'De verliescoëfficiënten zijn illustratief. De retourspanning is 4% van het verschil. Vervuiling, elasticiteit en wisselende belasting per schakel zijn buiten het model.',
    sources:[ref.chain,ref.mech],
  },
  {
    id:'naaf',code:'F3',title:'Naafversnelling',
    intro:'Kijk in de naaf. Volg het zonnewiel, de planeetwielen en de ring bij elk van de drie standen.',
    inputs:[c('mode','Versnelling',['Laag','Direct','Hoog']),r('rpm','Ingaand toerental',0,220,5,90,'omw/min'),r('torque','Ingaand koppel',0,70,2,24,'Nm')],
    init:()=>({ring:0,carrier:0,planet:0}),
    step:(p,s,dt)=>{const a=rpmToRad(p.rpm)*dt;s.ring+=a*(p.mode===2?4/3:1);
      s.carrier+=a*(p.mode===0?0.75:1);
      // Equal sun and planet sizes give one planet turn relative to its carrier per carrier turn.
      if(p.mode!==1)s.planet+=a*(p.mode===0?0.75:1);},
    read:p=>{const a=hub(p);return [m('Uitgang / ingang',a.ratio,'',2),m('Uitgaand toerental',a.rpm,'omw/min'),m('Uitgaand koppel',a.torque,'Nm')];},
    parts:['Zonnewiel','Planeetwielen','Ringwiel','Planeetdrager'],
    demo:[['Vertragen',{mode:0},'Het zonnewiel staat vast. De ring drijft de planeetdrager aan. De drager draait langzamer dan de ring.',{id:'naaf-laag'}],
      ['Direct verbinden',{mode:1},'Een koppeling overbrugt de set. De getoonde tandwielen draaien samen.',{id:'naaf-direct'}],
      ['Versnellen',{mode:2},'De drager is nu de ingang. De ring is de uitgang en draait sneller dan de drager.',{id:'naaf-hoog'}]],
    question:['Welke uitgaande as draait het snelst bij hetzelfde ingaande toerental?',['Laag','Direct','Hoog'],2,'De drager drijft de ring aan. Met het zonnewiel vast draait de ring 4/3 keer zo snel.'],
    research:['Zet alle standen op hetzelfde toerental. Rangschik het uitgaande koppel.',
      'Vergelijk de vermogens in lage en directe stand met P = M × ω.',
      'Bereken de verhouding met 24 tanden voor de zon en 72 voor de ring. Controleer beide krachtrichtingen.'],
    formula:'Bij vast zonnewiel geldt ωdrager = ωring × 72 / (24 + 72). Het model gebruikt η = 0,96 in laag en hoog en η = 0,99 in direct.',
    limit:'Eén set met 24/24/72 tanden, drie planeetwielen en een geïdealiseerde directe koppeling. Koppelingsdetails verschillen per naaf.',
    sources:[ref.shimano,ref.mech],
  },
  {
    id:'vrijloop',code:'F4',title:'Vrijloopmechanisme',
    intro:'Bekijk wanneer de naaf wordt meegenomen en wanneer de tanden onder de pallen doorlopen.',
    inputs:[c('mode','Situatie',['Aandrijven','Uitrollen','Achteruit trappen']),c('type','Mechanisme',['Drie pallen','Twee getande schijven']),
      r('engagement','Ingrijppunten per omwenteling',18,72,6,36), r('rpm','Naaf of aandrijving',20,180,5,80,'omw/min')],
    init:()=>({inner:0,outer:0}),
    step:(p,s,dt)=>{const a=rpmToRad(p.rpm)*dt;s.inner+=a;s.outer+=a*[1,0,-0.55][p.mode];},
    read:p=>[m('Maximale vrije slag',360/p.engagement,'°'),m('Relatief toerental',p.rpm*[0,1,1.55][p.mode],'omw/min'),
      m('Klikken per seconde',p.rpm*[0,1,1.55][p.mode]*p.engagement/60,'Hz')],
    parts:['Ratelring','Pallen of schijftanden','Vrijlooplichaam'],
    demo:[['Aandrijven',{mode:0},'De pallen rusten tegen de steile kant van de tanden. De ratelring en vrijloop lopen samen.',{id:'vrijloop-aandrijven'}],
      ['Uitrollen',{mode:1},'Het wiel draait sneller dan de aandrijving. De pallen glijden over de schuine kant.',{id:'vrijloop-uitrollen'}],
      ['Getande schijven',{mode:2,type:1},'Getande schijven bewegen axiaal uiteen als de ene schijf de andere inhaalt.',{id:'vrijloop-schijven'}]],
    question:['Wanneer loopt de ratelring sneller vooruit dan de cassette?',['Tijdens uitrollen','Bij gelijkmatig aandrijven'],0,'Tijdens uitrollen blijft het wiel draaien terwijl de cassette stil kan staan.'],
    research:['Vergelijk de klikfrequentie tijdens uitrollen en achteruit trappen.',
      'Meet de maximale vrije slag bij 18, 36 en 72 aangrijppunten.',
      'Leg uit waarom het aantal veren of pallen alleen de vrije slag niet bepaalt bij versprongen pallen.'],
    formula:'Vrije slag maximaal 360° / N. Klikfrequentie = N × relatief toerental / 60.',
    limit:'Pallen grijpen in fase. Schijftanden en pallen worden schematisch weergegeven. Veerstijfheid, geluid en belastingsverdeling zijn niet berekend.',
    sources:[ref.shimano,['DT Swiss · Ratchet-technologie','https://www.dtswiss.com/en/wheels/wheels-technology/ratchet-technologies']],
  },
  {
    id:'remmen',code:'F5',title:'Fietsremmen',
    intro:'Knijp in de rem en bekijk waar de blokken aangrijpen. Meet de invloed van regen en van remkracht voor of achter.',
    inputs:[r('lever','Handkracht',0,85,5,35,'N'),c('type','Remtype',['Velgrem','Mechanische schijfrem','Hydraulische schijfrem']),
      c('wet','Ondergrond',['Droog','Nat']),r('speed','Beginsnelheid',5,50,1,26,'km/h'),r('mass','Massa fiets en rijder',55,140,1,85,'kg'),
      r('share','Remkracht gevraagd vóór',0,100,5,65,'%')],
    init:()=>({angle:0,travel:0,v:0,finished:false}),
    step:(p,s,dt)=>{if(s.finished)return; const a=brake(p);
      const v0=s.started?s.v:p.speed/3.6;
      const slice=a.decel>0?Math.min(dt,v0/a.decel):dt;
      s.started=true;s.v=Math.max(0,v0-a.decel*slice);
      const distance=(v0+s.v)*slice/2;
      s.angle+=distance/0.35;s.travel+=distance;s.finished=s.v<1e-8;},
    read:p=>{const a=brake(p);return [m('Vertraging',a.decel,'m/s²'),m('Remweg',a.distance,'m'),m('Gewicht op voorwiel',100*a.frontLoad/(p.mass*g),'%'),
      m('Remkracht werkelijk',a.decel*p.mass,'N'),m('Temperatuurstijging (schatting)',a.heat,'°C')];},
    parts:['Remblokken','Velg of remschijf','Kabel of zuigers','Voorwielbelasting'],
    demo:[['Droge velgrem',{type:0,wet:0},'De kabel trekt de blokjes tegen beide velgflanken.',{id:'velgrem-droog'}],
      ['Natte velgrem',{type:0,wet:1},'In het model daalt zowel de grip van de band als de wrijving tussen blok en velg.',{id:'velgrem-nat'}],
      ['Hydraulische schijfrem',{type:2,share:80},'Vloeistofdruk duwt twee zuigers naar de schijf. Bij vertraging neemt de voorasbelasting toe.',{id:'schijfrem'}],
      ['Rekenvoorbeeld',{type:0,wet:0},'Je rijdt 26 km/h en remt met een velgrem op een droge weg. Stap 1: reken de snelheid om. 26 ÷ 3,6 = 7,2 m/s. Stap 2: lees de vertraging af. Die is 4,9 m/s²: je snelheid neemt elke seconde 4,9 m/s af. Stap 3: remweg s = v² ÷ (2 × a) = 7,2² ÷ (2 × 4,9) = 52 ÷ 9,8 ≈ 5,3 m. Stap 4: remkracht F = m × a = 85 kg × 4,9 m/s² ≈ 420 N. Kijk bij de meetwaarden: het model geeft hetzelfde.',{id:'rem-rekenen'}]],
    question:['Welke band kan bij stevig remmen doorgaans meer remkracht overbrengen?',['De voorband','De achterband'],0,'De belasting verschuift naar voren. Daardoor groeit de beschikbare wrijvingskracht bij de voorband.'],
    research:['Houd alles gelijk en vergelijk droog en nat voor twee typen remmen.',
      'Zoek bij gegeven remkracht de verdeling met de kortste remweg. Vergelijk de aslasten.',
      'Verdubbel de snelheid. Meet de verhouding van de remwegen en de geschatte temperatuurstijgingen.'],
    formula:'s = v² / (2a). Normaalbelasting voor = 0,45 mg + ma × 0,58 / 1,08. Per band geldt F ≤ μN.',
    limit:'Vlakke weg, starre fiets, vaste grip en constante kracht. Reactieafstand telt niet mee. De warmteverdeling en warmtecapaciteit zijn illustratief. Geen ontwerp- of veiligheidsadvies.',
    sources:[ref.mech,ref.shimano],
  },
  {
    id:'elektrische-fiets',code:'F6',title:'Elektrische fiets',
    intro:'Volg de elektrische stroom van de accu naar de motor en de aandrijfkracht naar het wiel.',
    inputs:[r('assist','Ondersteuningsniveau',0,3,1,2),c('motor','Motor',['Middenmotor','Naafmotor']),
      c('sensor','Sensor',['Koppelsensor','Rotatiesensor']),r('pedal','Trapaskoppel',0,55,1,16,'Nm'),r('rpm','Trapfrequentie',0,105,5,60,'omw/min'),
      r('speed','Snelheid',0,30,1,18,'km/h'),r('battery','Accu-inhoud',250,750,50,500,'Wh'),r('grade','Helling',0,10,0.5,2,'%')],
    init:()=>({angle:0,wheel:0,flow:0}),
    step:(p,s,dt)=>{const a=ebike(p);s.angle+=rpmToRad(p.rpm)*dt;s.wheel+=p.speed/3.6/0.35*dt;s.flow+=a.target*dt/12;},
    read:p=>{const a=ebike(p);return [m('Motorvermogen',a.target,'W',0),m('Accuvermogen',a.electrical,'W',0),m('Vermogen nodig',a.required,'W',0),
      m('Mens + motor − gevraagd',a.balance,'W',0),m('Rekenbereik bij deze instelling',a.distance,'km',0)];},
    parts:['Accu','Regelaar','Motor','Trapsensor'],
    demo:[['Middenmotor',{motor:0,sensor:0},'De middenmotor levert via de ketting. De koppelsensor reageert op harder trappen.',{id:'middenmotor'}],
      ['Naafmotor',{motor:1,sensor:1},'De motor zit in het wiel. De rotatiesensor merkt alleen op of de pedalen draaien.',{id:'naafmotor'}],
      ['Afbouwen',{speed:25},'Bij 25 km/h stopt de ondersteuning in dit model. De fiets kan op eigen kracht sneller rijden.',{id:'afbouwen'}]],
    question:['Welke sensor geeft hier meer motorvraag bij harder trappen op hetzelfde toerental?',['Rotatiesensor','Koppelsensor'],1,'De koppelsensor gebruikt het trapaskoppel. Het rotatiesignaal blijft bij hetzelfde toerental gelijk.'],
    research:['Vergelijk motorvermogen bij twee trapkoppels en beide sensoren.',
      'Vergelijk het accuvermogen voor beide motorplaatsen bij 10 en 20 km/h.',
      'Zoek een stand waar de rijder en motor samen net genoeg leveren voor de gekozen helling. Bereken het accuverbruik per km.'],
    formula:'Pmens = M × ω. Pelek = Pmotor / η + 3 W. Bereik = snelheid × Wh / W. Het vermogenssaldo geeft aan of de opgelegde snelheid houdbaar is. Bij nul ondersteuning toont de proef geen actieradius.',
    limit:'Vereenvoudigde rendementscurven, één bewegingspunt, geen accuchemie. De waarde is een scenario, geen bereikgarantie. Onder 22 km/h is de ondersteuning volledig beschikbaar en tussen 22 en 25 km/h bouwt ze lineair af.',
    sources:[ref.bosch,ref.mech],
  },
  {
    id:'dynamica',code:'F7',title:'Fietsdynamica',
    intro:'Bekijk een fiets van achteren en van boven. Hoe ver helt het zwaartepunt de bocht in?',
    inputs:[r('speed','Snelheid',0,45,1,20,'km/h'),r('radius','Bochtstraal',3,45,1,12,'m'),r('mass','Massa fiets en rijder',55,140,1,85,'kg'),
      r('height','Hoogte zwaartepunt',0.55,1.30,0.05,0.95,'m'),c('wet','Ondergrond',['Droog','Nat']),r('trail','Naloop',-30,90,5,45,'mm')],
    init:()=>({angle:0}),
    step:(p,s,dt)=>{s.angle+=p.speed/3.6/p.radius*dt;},
    read:p=>{const a=dynamics(p);return [m('Helling',a.lean*180/Math.PI,'°'),m('Middelpuntzoekende kracht',a.force,'N'),
      m('Stuurhoek (langzaam model)',a.steer*180/Math.PI,'°'),m('Benutting bandengrip',100*a.grip,'%'),m('Impulsmoment wielen',a.gyro,'kg·m²/s',2)];},
    parts:['Zwaartepunt','Krachtpijlen','Naloop','Bochtbaan'],
    demo:[['Ruime bocht',{radius:32},'De band duwt de fiets zijwaarts naar het middelpunt. Bij een grote straal is minder zijwaartse kracht nodig.',{id:'ruime-bocht'}],
      ['Krappe bocht',{radius:6},'Het zwaartepunt hangt verder naar binnen. De lijn van de resulterende kracht gaat door het bandcontact.',{id:'krappe-bocht'}],
      ['Naloop vergelijken',{trail:-20},'Naloop beïnvloedt hoe een zijdelingse bandkracht stuurt. Stuurgeometrie, massaverdeling, gyroscopische effecten en actieve correcties zijn aparte mechanismen.',{id:'naloop'}]],
    question:['Wat gebeurt er met de hellingshoek als de massa verdubbelt bij dezelfde snelheid en straal?',['Ze blijft gelijk','Ze verdubbelt'],0,'Zowel de zwaartekracht als de benodigde zijdelingse kracht verdubbelen. Hun verhouding blijft gelijk.'],
    research:['Meet de hellingshoek bij twee bochtstralen.',
      'Vergelijk de gripbenutting op nat en droog wegdek. Zoek waar de berekende vraag boven 100% uitkomt.',
      'Varieer naloop en massa. Leg uit waarom een stationair bochtenmodel zelfstabiliteit niet voorspelt. Noem ook tegensturen bij het inzetten van de bocht.'],
    formula:'tan φ = v² / (gR). Fzij = mv² / R. Stuurhoek ≈ arctan(wielbasis/R).',
    limit:'Stationaire vlakke bocht met starre fiets. Bij meer dan 100% gripvraag is de berekende bocht niet haalbaar. Een rijder kan actief naar een val toe sturen en met kort tegensturen de helling inzetten. Naloop en impulsmoment worden los getoond. De proef berekent geen stabiliteit in de tijd.',
    sources:[ref.stable,ref.mech],
  },
  {
    id:'rijweerstand',code:'F8',title:'Rijweerstand en prestaties',
    intro:'Rijd een kilometer over een instelbare heuvel. Vergelijk lucht-, rol- en hellingsweerstand.',
    inputs:[r('wind','Tegenwind (negatief = mee)',-35,40,1,8,'km/h'),r('speed','Snelheid',5,55,1,24,'km/h'),
      r('mass','Massa fiets en rijder',55,140,1,85,'kg'),c('posture','Houding',['Rechtop','Sportief','Diep gebogen']),
      r('height','Heuvelhoogte',0,60,1,25,'m')],
    init:()=>({x:0,work:0,braked:0}),
    step:(p,s,dt)=>{const dx=Math.min(routeLength-s.x,p.speed/3.6*dt*6);
      const a=ride(p,s.x+dx/2);s.work+=Math.max(0,a.net)*dx;s.braked+=Math.max(0,-a.net)*dx;s.x+=dx;},
    read:(p,s)=>{const a=ride(p,s.x);return [m('Luchtweerstand',a.drag,'N'),m('Rolweerstand',a.roll,'N'),
      m('Hellingsweerstand',a.climb,'N'),m('Trapvermogen nodig',a.power,'W',0),m('Remvermogen nodig',a.brakePower,'W',0),
      m('Trapenergie sinds start',s.work/3600,'Wh',2),m('Afstand',s.x,'m',0)];},
    plot:p=>({label:'Trapvermogen over de rit',x:'Afstand',xUnit:'m',name:'Trapvermogen',unit:'W',from:0,to:routeLength,sample:x=>ride(p,x).power}),
    parts:['Luchtkracht','Rolweerstand','Hellingskracht','Hoogteprofiel'],
    demo:[['Vlak traject',{height:0},'Bij constante snelheid op vlakke weg verandert het vermogen onderweg niet.',{id:'vlak'}],
      ['Heuvel',{height:36},'Op de klim kost hoogte winnen energie. Bergaf levert de zwaartekracht energie.',{id:'heuvel'}],
      ['Andere houding',{posture:2},'Een kleinere luchtweerstandsoppervlakte verlaagt de luchtkracht bij dezelfde relatieve wind.',{id:'houding'}]],
    question:['Wat betekent een negatieve luchtweerstand bij sterke meewind?',['De lucht duwt de fiets vooruit','De rolweerstand is nul'],0,'De windsnelheid is groter dan de fietssnelheid. De luchtkracht wijst dan mee met de rijrichting.'],
    research:['Vergelijk de trapenergie voor dezelfde rit bij tegenwind en meewind.',
      'Vergelijk het profiel van trapvermogen met het hoogteprofiel. Leg uit waarom de pieken op verschillende plekken liggen.',
      'Zoek een afdaling waarop geen trapvermogen nodig is. Onderzoek welke snelheid zonder remmen mogelijk lijkt.'],
    formula:'Flucht = ½ ρ CdA |vrel| vrel. Frol = Crr mg cos θ. Fhelling = mg sin θ. Energie = ∫ F ds.',
    limit:'De snelheid is opgelegd. De ritklok loopt zes keer sneller. ρ = 1,225 kg/m³ en Crr = 0,006. Bij negatief netto vermogen rem je om de snelheid constant te houden. Geen terugwinning.',
    sources:[ref.drag,ref.mech],
  },
  {
    id:'trapfrequentie',code:'F9',title:'Trapfrequentie en verzet',
    intro:'Rijd met een vaste snelheid en kies een ander verzet. Kijk hoe snel en hoe hard je dan moet trappen.',
    inputs:[r('front','Tanden voor',30,52,1,44),r('rear','Tanden achter',11,34,1,18),r('speed','Snelheid',8,45,1,22,'km/h'),
      r('grade','Helling',0,12,0.5,0,'%'),r('mass','Massa fiets en rijder',55,140,1,85,'kg'),r('crank','Lengte trapper (crank)',150,180,2.5,170,'mm')],
    init:()=>({angle:-1,wheel:0}),
    step:(p,s,dt)=>{const a=cadence(p);s.angle+=rpmToRad(a.rpm)*dt;s.wheel+=a.v/(omtrek/(2*Math.PI))*dt;},
    read:p=>{const a=cadence(p);return [m('Trapfrequentie',a.rpm,'omw/min',0),m('Verzet',a.development,'m',2),
      m('Trapvermogen',a.power,'W',0),m('Gemiddelde pedaalkracht',a.mean,'N',0),m('Hoogste pedaalkracht',a.top,'N',0),
      m('Zo trapt het',a.feel,''),m('Inspanning',a.effort,'')];},
    plot:p=>({label:'Pedaalkracht bij hetzelfde vermogen',x:'Trapfrequentie',xUnit:'omw/min',name:'Gemiddelde pedaalkracht',unit:'N',from:30,to:130,
      sample:x=>cadence(p).power/rpmToRad(x)/(p.crank/1000)}),
    parts:['Trapper en been','Ketting en tandwielen','Trapfrequentie','Verzet'],
    demo:[['Eén traprondje',{},'Eén keer rondtrappen brengt je een vaste afstand vooruit. Die afstand heet het <strong>verzet</strong>. Met 44 tanden voor en 18 achter is dat 44 ÷ 18 × 2,1 m ≈ 5,1 m.',{id:'een-traprondje',licht:3}],
      ['Zwaar verzet',{front:50,rear:12},'Met een zwaar verzet kom je per traprondje ver. Je hoeft maar langzaam te trappen, maar wel met veel <strong>kracht</strong>. Dat belast je spieren en knieën.',{id:'verzet-zwaar',licht:0}],
      ['Licht verzet',{front:34,rear:22},'Met een licht verzet trap je <strong>sneller</strong>, met minder kracht per traprondje. De snelheid blijft gelijk. Het vermogen dat je levert ook.',{id:'verzet-licht',licht:2}],
      ['Een helling op',{grade:6,speed:12,front:34,rear:28},'Op een helling is veel meer vermogen nodig. Met een licht verzet houd je de kracht op het pedaal klein. Zo blijf je soepel rondtrappen.',{id:'verzet-helling',licht:0}]],
    question:['Je rijdt even hard, maar kiest een lichter verzet. Wat verandert er aan het vermogen dat je moet leveren?',['Dat blijft bijna gelijk','Dat halveert'],0,'Vermogen = weerstand × snelheid. Die veranderen niet. Je ruilt kracht voor trapfrequentie.'],
    research:['Zoek bij 22 km/h een verzet waarbij je ongeveer 80 omw/min trapt.',
      'Verdubbel het aantal tanden achter. Vergelijk trapfrequentie, pedaalkracht en vermogen.',
      'Zoek voor een helling van 8% een verzet met minstens 60 omw/min. Beoordeel of het vermogen vol te houden is en noem wat dit model over spieren weglaat.'],
    formula:'Verzet = tanden voor / tanden achter × wielomtrek. Trapfrequentie = snelheid / verzet. M = P / ω. Gemiddelde pedaalkracht = M / cranklengte.',
    limit:'De snelheid is opgelegd, zonder wind. Wielomtrek 2,10 m, kettingrendement 97%, CdA 0,55 m². De pedaalkracht is het deel dat echt draait. In dit model duwt één been tegelijk en is de kracht halverwege het grootst (sin²). De groene zone van 60 tot 100 omw/min is een vuistregel; de beste trapfrequentie verschilt per persoon en per vermogen.',
    sources:[ref.cadans,ref.drag,ref.mech],
  },
];

export {brake as bikeBrake, ebike, dynamics, ride, elevation, hub};
