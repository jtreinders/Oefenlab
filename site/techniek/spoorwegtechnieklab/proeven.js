import {kracht, opp} from '../hydraulieklab/kern.js';
import {g, clamp, decay, range as r, choice as c, reading as m} from '../fietstechnieklab/model.js';

const railway = ['ProRail · Spoorinfra', 'https://www.prorail.nl/over-ons/wat-doet-prorail'];
const powerRef = ['ProRail · Bovenleiding', 'https://www.prorail.nl/series/blik-op-het-spoor/bovenleiding'];
const ertms = ['Europese Commissie · ERTMS', 'https://transport.ec.europa.eu/transport-modes/rail/ertms_en'];
const physics = ['OpenStax · University Physics 1', 'https://openstax.org/details/books/university-physics-volume-1'];
const interfaceRef = ['Iwnicki e.a. · Handbook of Railway Vehicle Dynamics', 'https://doi.org/10.1201/9780429469398'];
const brakeRef = ['Knorr-Bremse · Werkingsprincipe luchtrem (The air brake, p. 2)', 'https://www.knorr-bremse.com/remote/media/hu/documents/press/press_releases/2009/historical_overview_georg_knorr.pdf#page=2'];

/** Grootste adhesiecoëfficiënt volgens Curtius en Kniffler (droge rail), verlaagd voor nat spoor en bladeren. */
export const adhesie = (v, spoor) => (7.5 / (v * 3.6 + 44) + 0.161) * [1, 0.6, 0.25][spoor];
/** Eén tijdstap remmen. Alle assen remmen mee, dus de massa valt weg uit de grens. */
export function remkracht(p, v, t) {
  const vraag = p.demand * clamp(t / p.build, 0, 1), mu = adhesie(v, p.surface), grens = mu * g;
  const glijdt = vraag > grens;
  // Met glijbeveiliging blijft het wiel net onder de grens. Zonder blokkeert het: glijden geeft minder kracht.
  const rem = !glijdt ? vraag : grens * (p.wsp ? 0.9 : 0.6);
  return {vraag, mu, grens, rem, glijdt, netto: rem + g * p.grade / 1000};
}
export function remStap(p, s, dt) {
  const n = Math.max(1, Math.ceil(dt / 0.05)), h = dt / n;
  for (let i = 0; i < n && !s.stil; i++) {
    const a = remkracht(p, s.v, s.t);
    const v = Math.max(0, s.v - a.netto * h);
    s.x += (s.v + v) / 2 * h; s.v = v; s.t += h;
    if (v === 0) s.stil = true;
  }
}
const remStart = p => ({v0: p.speed / 3.6, x: 0, v: p.speed / 3.6, t: 0, stil: false, wiel: 0, stip: 0});
const remGeheugen = new Map();
/** Hele remweg vanaf het remcommando; null als de trein niet tot stilstand komt. */
export function remweg(p) {
  const sleutel = [p.speed, p.demand, p.surface, p.wsp, p.build, p.grade].join();
  if (!remGeheugen.has(sleutel)) {
    if (remGeheugen.size > 500) remGeheugen.clear();
    const s = remStart(p);
    while (!s.stil && s.t < 900) remStap(p, s, 0.25);
    remGeheugen.set(sleutel, s.stil ? {afstand: s.x, tijd: s.t} : null);
  }
  return remGeheugen.get(sleutel);
}
/** Auto op droog asfalt: μ = 0,8, zonder reactietijd. */
export const autoRemweg = speed => (speed / 3.6) ** 2 / (2 * 0.8 * g);
const KLOK = 6;

export function traction(p) {
  const v = p.speed / 3.6;
  const command = Math.abs(p.command) / 100;
  const limit = p.adhesion / 100 * 82_000 * g;
  const regen = p.command < 0;
  const eta = 0.87;
  const available = command * (regen ? 2.4e6 : 3.2e6);
  const forceLimit = command * (regen ? 160_000 : 205_000);
  const force = Math.min(limit, forceLimit, v === 0 ? Infinity : available / v)
    * (regen ? clamp(v / 3, 0, 1) : 1);
  const shaft = force * v;
  const electrical = regen ? -shaft * eta * p.accept / 100 : shaft / eta + 35_000;
  return {force: (regen ? -1 : 1) * force, shaft, electrical, eta,
    returnPower: regen ? -electrical : 0, heat: regen ? shaft + electrical : electrical - shaft};
}

export function diesel(p) {
  const v = p.speed / 3.6;
  const engine = p.power * 1_000 * p.load / 100;
  const eta = 0.25 + 0.16 * p.load / 100;
  const generator = engine * 0.94;
  const usable = generator * 0.90;
  const force = Math.min(p.load / 100 * 280_000, v === 0 ? Infinity : usable / v);
  const wheel = force * v;
  // Engine governor reduces delivered mechanical power when the traction demand is capped.
  const fuel = (wheel / (0.94 * 0.90 * eta) + 52_000) / 35.8e6 * 3600;
  return {engine:wheel/(0.94*0.90), generator:wheel/0.90, force, wheel, fuel,
    efficiency:wheel/(fuel / 3600 * 35.8e6), grid:wheel/0.87+35_000, waste:fuel/3600*35.8e6-wheel};
}

export function supply(p) {
  const nominal = [1500,25_000][p.system];
  const R = [0.072,0.22][p.system]*p.length;
  const demand=p.trains*p.demand*1e6;
  const discriminant=nominal*nominal-4*R*demand;
  const voltage=(nominal+Math.sqrt(Math.max(0,discriminant)))/2;
  const current=(nominal-voltage)/R;
  return {voltage, current, nominal, loss:R*current*current, delivered:voltage*current, deficit:Math.max(0,demand-voltage*current)};
}

const airTargets = [5,3.8,0];
const luchtStil = () => ({leiding:0,laden:0,remmen:0,lossen:0});
export const airInitial = () => ({pipe:[5,5,5,5], tank:[5,5,5,5], cyl:[0,0,0,0], phase:0, tijd:0,
  stromen:Array.from({length:4},luchtStil)});
export function airStep(p,s,dt) {
  const target=airTargets[p.mode];
  if(p.mode===0&&s.tank.some(pressure=>pressure<4.96))s.phase+=dt*8;
  if(dt<=0)return;
  s.tijd+=dt;
  const lag=p.length/200;
  for(let i=3;i>=0;i--){
    const leiding=s.pipe[i];
    s.pipe[i]=decay(leiding,i===0?target:s.pipe[i-1],dt,i===0?(p.mode===2?0.35:0.65):lag/3+0.12);
    const apply=clamp((5-s.pipe[i])*2,0,3.8);
    const before=s.cyl[i], tank=s.tank[i];
    // De druksturing vraagt óf vullen óf ontluchten; een te leeg reservoir kan
    // niet méér druk leveren, maar laat de cilinder niet naar buiten leeglopen.
    const doel=apply<before?apply:Math.max(before,Math.min(apply,tank));
    const cy=decay(before,doel,dt,0.65);
    // Tijdens een remdrukopbouw blijft de remleiding van de cilinder gescheiden.
    // Bij lossen of volledig geloste toestand mag het hulpreservoir bijvullen.
    const charge=apply<=before&&s.pipe[i]>tank?decay(tank,s.pipe[i],dt,4):tank;
    s.cyl[i]=cy;
    s.tank[i]=clamp(charge-0.18*Math.max(0,cy-before),0,5);
    // Meetbare veranderingen sturen de schematische pijlen, ook per rijtuig.
    s.stromen[i]={leiding:(s.pipe[i]-leiding)/dt,laden:(charge-tank)/dt,
      remmen:Math.max(0,cy-before)/dt,lossen:Math.max(0,before-cy)/dt};
  }
}

export function contact(p) {
  const offset=p.offset/1000;
  const cone=p.conicity/100;
  const diff=2*cone*offset;
  const ideal=0.46*1.5/p.radius;
  const mu=[0.31,0.13,0.06][p.surface]+(p.sand? [0.025,0.09,0.13][p.surface]:0);
  const limit=mu*p.axle*1000*g;
  return {diff, ideal, limit, slip:Math.max(0,p.force*1000-limit), flange:Math.abs(p.offset)>=7};
}

export const bogieInitial = () => ({x:0,z1:0,z2:0,v1:0,v2:0,track:0,accel:0});
export function bogieStep(p,s,dt) {
  const n=Math.max(1,Math.ceil(dt/0.004));
  const h=dt/n;
  const omega=2*Math.PI*p.speed/3.6/18;
  for(let i=0;i<n;i++){
    s.x+=h;
    s.track=p.rough/1000*Math.sin(omega*s.x);
    const trackV=p.rough/1000*omega*Math.cos(omega*s.x);
    const inter=230_000*(s.z1-s.z2)+p.damping*1000*(s.v1-s.v2);
    const a1=(850_000*(s.track-s.z1)+8500*(trackV-s.v1)-inter)/2450;
    s.accel=inter/(p.load*1000);
    s.v1+=a1*h;s.v2+=s.accel*h;
    s.z1+=s.v1*h;s.z2+=s.v2*h;
  }
}

export const switchInitial = () => ({blade:0,x:0,route:0,direction:0,moving:false,request:0});
export function switchStep(p,s,dt) {
  if(s.moving){
    s.x+=dt*(p.speed/3.6)/110;
    if(s.x>=1){s.moving=false;s.x=0;s.request=0;}
  } else {
    s.blade=clamp(s.blade+Math.sign(p.route-s.blade)*Math.min(Math.abs(p.route-s.blade),dt/0.9),0,1);
    if(s.request&&s.blade===p.route){s.moving=true;s.route=p.route;s.direction=p.direction;}
  }
}

// Closed fictional demonstration loop. Distances are schematic and do not encode railway rules.
const blocks=6;
export const blockInitial = () => ({trains:[{x:0.42,v:0},{x:2.42,v:0},{x:4.42,v:0}]});
export function headway(p) {
  const v=p.speed/3.6;
  const distance=v*v/(2*p.decel);
  const spacing=p.system===2?distance+0.08*p.block+80:(Math.max(1,Math.ceil(distance/p.block))+1)*p.block+80;
  return {distance, spacing, capacity:v?3600*v/spacing:0};
}

export function blockStep(p,s,dt) {
  const vehicles=s.trains.slice(0,p.count);
  const length=Math.min(0.65,80/p.block);
  const vMax=p.speed/3.6;
  const occupied=new Set();
  for(const train of vehicles){
    occupied.add(Math.floor(train.x));
    occupied.add(Math.floor((train.x-length+blocks)%blocks));
  }
  for(const train of vehicles){
    const block=Math.floor(train.x);
    const ahead=(block+1)%blocks;
    let remaining=1-train.x%1;
    if(p.system===2){
      remaining=Math.min(...vehicles.filter(other=>other!==train).map(other=>(other.x-train.x+blocks)%blocks))-length-0.08;
    } else {
      for(let offset=0;offset<blocks-2;offset++){
        if(occupied.has((ahead+offset)%blocks)) break;
        remaining+=1;
      }
    }
    const distance=Math.max(0,remaining*p.block-8);
    const curve=Math.sqrt(2*p.decel*distance);
    // Example speed steps belong to the fictional display and only approximate a stepped limit.
    const displayed=p.system===1?Math.max(2,Math.floor(curve/4)*4):curve;
    const target=Math.min(vMax,curve,displayed);
    train.v=clamp(target,Math.max(0,train.v-p.decel*dt),train.v+0.65*dt);
    const dx=Math.min(train.v*dt, distance);
    train.x=(train.x+dx/p.block)%blocks;
    if(dx<train.v*dt)train.v=0;
  }
}

export const modules=[
  {
    id:'elektrische-tractie',code:'S1',title:'Elektrische treinaandrijving',
    intro:'Volg de energie van de bovenleiding door de stroomafnemer naar de motor. Draai de stroomrichting om door elektrisch te remmen.',
    inputs:[r('command','Tractie (+) of remvraag (−)',-100,100,5,60,'%'),r('speed','Snelheid',0,180,5,80,'km/h'),
      r('adhesion','Beschikbare adhesie',3,35,1,25,'%'),r('accept','Net neemt remenergie op',0,100,5,75,'%')],
    init:()=>({wheel:0,flow:0}),step:(p,s,dt)=>{s.wheel+=p.speed/3.6/0.46*dt;s.flow+=traction(p).electrical*dt/130000;},
    read:p=>{const a=traction(p);return [m('Trekkracht (+) / remkracht (−)',a.force/1000,'kN'),m('Vermogen aan het wiel',a.shaft/1000,'kW',0),
      m('Netvermogen (+ opname)',a.electrical/1000,'kW',0),m('Teruggeleverd',a.returnPower/1000,'kW',0),m('Warmte en hulpgebruik',a.heat/1000,'kW',0),
      m('Omzettingsrendement',100*a.eta,'%')];},
    parts:['Stroomafnemer','Omvormer','Tractiemotor','Wielstel'],
    demo:[['Start',{speed:0,command:100},'De motor levert koppel. Bij stilstand is het mechanische vermogen aan het wiel nul.',{id:'tractie-start'}],
      ['Op snelheid',{speed:120,command:100},'Bij het maximale motorvermogen daalt de beschikbare trekkracht als de snelheid stijgt.',{id:'tractie-snelheid'}],
      ['Terugleveren',{speed:100,command:-75,accept:100},'Tijdens remmen werkt de motor als generator. De omvormer stuurt energie terug naar een net dat die kan opnemen.',{id:'terugleveren'}]],
    question:['Hoe kan er trekkracht zijn bij nul mechanisch vermogen?',['De trein staat stil','De omvormer is uit'],0,'Mechanisch vermogen is kracht × snelheid. Bij snelheid nul kan er nog wel kracht zijn.'],
    research:['Vergelijk trekkracht bij 30 en 120 km/h op volle tractievraag.',
      'Verlaag de netopname van 100% naar 0% bij dezelfde remvraag. Volg warmte en netvermogen.',
      'Zoek bij welke snelheid de begrenzing wisselt van adhesie of koppel naar vermogen.'],
    formula:'F = min(μN, Fkoppel, Pmax/v). P = Fv. Omzettingsrendement 87%. Hulpverbruik 35 kW in tractie.',
    limit:'Stationair één-treinsmodel. Remvraag kan worden omgezet in warmte wanneer het net minder opneemt. De thermische limiet van remweerstanden valt buiten het model.',
    sources:[powerRef,physics,['Elektromotoren · Oefenlab','../elektromotorlab/']],
  },
  {
    id:'diesel-elektrisch',code:'S2',title:'Diesel-elektrische locomotief',
    intro:'De dieselmotor draait een generator. De stroom uit de generator voedt de tractiemotoren bij de wielen.',
    inputs:[r('load','Belastingsvraag',0,100,5,65,'%'),r('power','Beschikbaar dieselvermogen',800,3200,100,2200,'kW'),
      r('speed','Snelheid',0,140,5,75,'km/h')],
    init:()=>({crank:0,wheel:0,flow:0}),
    step:(p,s,dt)=>{const a=diesel(p);s.crank+=dt*(5+p.load/7);s.wheel+=p.speed/3.6/0.46*dt;s.flow+=a.generator*dt/90000;},
    read:p=>{const a=diesel(p);return [m('Generator levert',a.generator/1000,'kW',0),m('Trekkracht',a.force/1000,'kN'),
      m('Dieselverbruik',a.fuel,'L/h'),m('Tank naar wiel',100*a.efficiency,'%'),m('Elektrische trein bij gelijke wielvraag',a.grid/1000,'kW',0),
      m('Verliesvermogen diesel-elektrisch',a.waste/1000,'kW',0)];},
    parts:['Dieselmotor','Generator','Tractiemotor','Wielstel'],
    demo:[['Stationair',{load:0,speed:0},'De krukas draait en er is brandstofverbruik. De wielen leveren geen vermogen.',{id:'diesel-stationair'}],
      ['Trein rijdt',{load:65,speed:75},'Verbrandingsdruk beweegt de zuigers. De generator zet asvermogen om in elektrisch vermogen.',{id:'diesel-rijdt'}],
      ['Vol vermogen',{load:100,speed:100},'Vergelijk het brandstofvermogen met het netvermogen dat een elektrische trein hier nodig heeft.',{id:'diesel-vol'}]],
    question:['Wat drijft bij deze locomotief de wielen rechtstreeks aan via een overbrenging?',['De dieselkrukas','De tractiemotor'],1,'De dieselkrukas drijft de generator aan. Elektromotoren bij de assen leveren de wielkracht.'],
    research:['Vergelijk verbruik bij stationair en onder belasting.',
      'Schat het brandstofvermogen uit L/h en vergelijk met het netvermogen van elektrische tractie.',
      'Vergelijk tank-naar-wielrendement bij drie belastingen. Leg uit waar de vergelijking met elektrische tractie begint.'],
    formula:'Diesel 35,8 MJ/L. Generator 94%, tractie 90%. Motor 25–41% plus 52 kW stationair brandstofvermogen.',
    limit:'Geen schakelingen, roetvorming, emissies of tractiecurve van een fabrikant. De netvergelijking sluit brandstof- en elektriciteitsproductie uit.',
    sources:[railway,physics,['Verbrandingsmotoren · Oefenlab','../motorenlab/']],
  },
  {
    id:'spoorvoeding',code:'S3',title:'Bovenleiding en spoorvoeding',
    intro:'Volg de gesloten stroomkring. Vanaf het onderstation gaat de stroom via de bovenleiding naar de trein en via de spoorstaven terug.',
    inputs:[r('trains','Aantal treinen',1,5,1,2),c('system','Voedingssysteem',['1,5 kV DC · hoofdrailnet','25 kV AC · Betuweroute / HSL']),
      r('length','Afstand tot onderstation',0.5,12,0.5,3,'km'),r('demand','Vermogensvraag per trein',0,4,0.1,1.3,'MW')],
    init:()=>({flow:0}),step:(p,s,dt)=>{s.flow+=dt*clamp(supply(p).current/130,0,12);},
    read:p=>{const a=supply(p);return [m('Spanning bij de trein',a.voltage,'V',0),m('Spanningsverlies',a.nominal-a.voltage,'V',0),
      m('Totale stroom',a.current,'A',0),m('Verlies in aanvoer en retour',a.loss/1000,'kW',0),m('Vermogensvraag onvervuld',a.deficit/1000,'kW',0)];},
    parts:['Onderstation','Bovenleiding','Stroomafnemers','Retour via de rails'],
    demo:[['Nederlands hoofdrailnet',{system:0,trains:1},'In grote delen van Nederland levert de bovenleiding gelijkspanning van nominaal 1.500 V.',{id:'voeding-nederland'}],
      ['Meer treinen',{trains:4,length:5},'De gezamenlijke stroom door de bovenleiding en de retourweg neemt toe. Daardoor daalt de spanning meer.',{id:'voeding-meer-treinen'}],
      ['25 kV wisselspanning',{system:1,trains:4,length:5},'Op de Betuweroute en de HSL wordt 25 kV gebruikt. Bij vergelijkbaar vermogen is veel minder stroom nodig.',{id:'voeding-25kv'}]],
    question:['Wat veroorzaakt extra spanningsverlies bij gelijke leidingweerstand?',['Minder stroom','Meer stroom'],1,'Het spanningsverlies door weerstand is stroom × weerstand.'],
    research:['Meet het spanningsverlies met één en drie treinen.',
      'Vergelijk het leidingverlies bij 1,5 kV en 25 kV voor dezelfde gezamenlijke vraag.',
      'Zoek het maximum van P = U × (Ubron − U) / R in deze proef. Vergelijk met de eerste onvervulde vraag.'],
    formula:'Utrein = Ubron − IR. Pvraag = Utrein I. Boven het maximum begrenst het model op de top van deze parabool.',
    limit:'Enkelzijdig gevoed traject, alle treinen bij elkaar. De lijnweerstand bevat aanvoer en retour. AC is een effectieve éénfasevergelijking met arbeidsfactor 1. De stippellijnen tonen de vermogensrichting. Impedantie, secties en beveiliging vallen buiten het model.',
    sources:[powerRef,railway,['Stroomnet en transformator · Oefenlab','../../natuurkunde/elektriciteitsnetlab/']],
  },
  {
    id:'luchtrem',code:'S4',title:'Pneumatische treinrem',
    intro:'Verlaag de druk in de remleiding en kijk hoe de remcilinders per rijtuig druk opbouwen. Blauwe pijlen tonen luchttoevoer; oranje pijlen tonen lucht die naar buiten ontsnapt.',
    inputs:[c('mode','Remstand',['Lossen','Remmen','Noodremmen']),r('length','Treinlengte',60,480,20,180,'m'),r('diameter','Zuigerdiameter',150,320,10,240,'mm')],
    init:airInitial,step:airStep, keepState:true,
    read:(p,s)=>[m('Leidingdruk voor',s.pipe[0],'bar',2),m('Leidingdruk achter',s.pipe[3],'bar',2),m('Cilinderdruk achter',s.cyl[3],'bar',2),
      m('Reservoir achter',s.tank[3],'bar',2),m('Zuigerkracht achter',kracht(s.cyl[3],opp(p.diameter))/1000,'kN',1)],
    parts:['Compressor en hoofdreservoir','Doorgaande remleiding','Verdeelklep en reservoir','Remcilinder en blok'],
    demo:[['Lossen',{mode:0},'Via de remleiding vullen de hulpreservoirs zich. De verdeelklep opent tegelijk de uitlaat van de remcilinder naar de buitenlucht. Zodra de cilinder leeg is, verdwijnt de oranje pijl.',{id:'rem-lossen'}],
      ['Bedrijfsremming',{mode:1},'De remkraan laat lucht uit de remleiding ontsnappen. De plaatselijke verdeelkleppen geven lucht uit de hulpreservoirs door aan de remcilinders. Als de gevraagde cilinderdruk is bereikt, stopt deze toevoer.',{id:'rem-bedrijf'}],
      ['Noodremming',{mode:2},'De druk in de doorgaande leiding daalt sneller en verder. De rijtuigen remmen doordat hun eigen hulpreservoirs lucht naar de remcilinders sturen. Ook drukverlies bij een leidingbreuk kan in dit principe automatische remming veroorzaken.',{id:'rem-nood'}]],
    question:['Uit welk onderdeel komt de lucht die bij remmen de zuiger wegduwt?',['Uit het plaatselijke hulpreservoir','Uit de open buitenlucht'],0,'De daling van de leidingdruk stuurt de klep. Het plaatselijke hulpreservoir levert de perslucht.'],
    research:['Rem vanuit een volledig geladen toestand. Vergelijk het begin van de remming voor en achter.',
      'Vergelijk een korte en een lange trein. Zet na elke proef de remstand op Lossen en wacht tot de reservoirs zijn gevuld.',
      'Verdubbel bijna de diameter van de remzuiger. Onderzoek waarom de kracht sterker toeneemt dan de diameter.'],
    formula:'De buisdelen en cilinders volgen elk een exponentieel overgangsmodel. Zuigerkracht = gemeten overdruk × zuigeroppervlak.',
    limit:'Educatieve druk-in-tijdschets met vier rekenpunten. De waarden zijn voorbeeldinstellingen. De verdeelklep is een functioneel vereenvoudigd schema: de cilinder wordt gevoed uit het hulpreservoir of ontlucht naar de omgeving. De kleurpijlen tonen alleen verandering van druk, niet een berekende luchtmassastroom. Werkelijke propagatie, ventieltiming, bedrijfshandelingen en toelatingscriteria worden niet nagebootst.',
    sources:[brakeRef,physics,['Perslucht en pneumatiek · Oefenlab','../pneumatieklab/']],
  },
  {
    id:'wiel-rail',code:'S5',title:'Wiel-railcontact',
    intro:'Verschuif het wielstel in dwarsrichting. Onderzoek welk wiel per omwenteling verder rolt.',
    inputs:[r('offset','Zijdelingse verplaatsing',-8,8,0.5,3,'mm'),r('conicity','Effectieve coniciteit',2,35,1,15,'%'),
      r('radius','Bochtstraal',200,1500,25,650,'m'),c('surface','Spoorconditie',['Droog','Nat','Glad']),
      c('sand','Zand',['Uit','Aan']),r('force','Gevraagde trekkracht per as',0,90,1,42,'kN'),r('axle','Aslast',13,23,0.5,19,'t')],
    init:()=>({angle:0}),step:(p,s,dt)=>{s.angle+=dt*(6+(contact(p).slip>0?5:0));},
    read:p=>{const a=contact(p);return [m('Rolstraal rechts − links',a.diff*1000,'mm',2),m('Verschil nodig in deze bocht',a.ideal*1000,'mm',2),
      m('Adhesiegrens',a.limit/1000,'kN'),m('Vraag boven adhesiegrens',a.slip/1000,'kN'),
      m('Flenscontact',a.flange?'Mogelijk':'Vrij','')];},
    parts:['Spoorstaven','Wielprofielen','Contactpunten','Zandstrooier'],
    demo:[['Middenstand',{offset:0},'Beide wielen zitten op dezelfde as. Midden op het spoor raken de wielen de rail op gelijke rolstralen.',{id:'wiel-midden'}],
      ['Bocht',{offset:5,radius:430},'Na zijwaarts verschuiven kan het buitenste wiel verder rollen per omwenteling.',{id:'wiel-bocht'}],
      ['Glad spoor',{surface:2,sand:1},'Zand kan de beschikbare adhesie vergroten. Vergelijk glad spoor met en zonder zand.',{id:'wiel-glad'}]],
    question:['Waarom kan een star wielstel toch verschillende rolafstanden maken?',['Door verschillende contactstralen','Door verschillende toerentallen'],0,'De wielen delen één toerental. Door hun profiel kan één wiel een grotere effectieve straal hebben.'],
    research:['Zoek een stand waarop de rolstralen gelijk zijn.',
      'Zoek voor twee bochtstralen de verplaatsing die bij de gevraagde rolstraal past.',
      'Vergelijk de krachtgrens nat, glad en met zand. Verklaar waarom dit model geen sliptijd voorspelt.'],
    formula:'Δr = 2γy. Gewenst Δr ≈ r × contactpuntafstand / R. Fmax = μ × aslast × g.',
    limit:'Vaste effectieve coniciteit, rolstraal 0,46 m, 1,50 m tussen contactpunten. De tekening vergroot profiel en uitwijking. Flenscontact is indicatief. Geen dynamisch kruip- of contactspanningsmodel.',
    sources:[interfaceRef,physics],
  },
  {
    id:'draaistel',code:'S6',title:'Draaistellen en vering',
    intro:'Volg een spooroneffenheid van de wielen naar het draaistel en naar de rijtuigbak. Vergelijk de invloed van de dempers.',
    inputs:[r('speed','Snelheid',0,180,5,70,'km/h'),r('rough','Hoogte spooroneffenheid',0,20,1,10,'mm'),
      r('load','Bakmassa op het draaistel',12,28,1,18,'t'),r('damping','Secundaire demping',0,45,1,16,'kN·s/m')],
    init:bogieInitial,step:bogieStep,
    read:(p,s)=>[m('Spoorhoogte',s.track*1000,'mm',2),m('Draaistelhoogte',s.z1*1000,'mm',2),m('Bakhoogte',s.z2*1000,'mm',2),
      m('Verticale versnelling bak',s.accel,'m/s²',2),m('Prikkelfrequentie',p.speed/3.6/18,'Hz',2)],
    history:{label:'Verticale versnelling van de bak',channel:3},
    parts:['Wielstellen','Primaire vering','Secundaire vering','Schokdemper'],
    demo:[['Vlak spoor',{rough:0},'De primaire vering zit tussen wielstellen en draaistelframe. Bij vlak spoor beweegt de bak in dit model niet.',{id:'draaistel-vlak'}],
      ['Oneffenheid',{speed:80,rough:12},'De beweging loopt via de primaire vering naar het draaistel. De secundaire vering koppelt het draaistel aan de bak.',{id:'draaistel-oneffenheid'}],
      ['Meer demping',{damping:36,rough:12},'De demper levert een kracht bij snelheidsverschil tussen bak en draaistel. Kijk hoe de bakbeweging verandert.',{id:'draaistel-demping'}]],
    question:['Waar zit de secundaire vering?',['Tussen wiel en rail','Tussen draaistel en rijtuigbak'],1,'De secundaire trap is de tweede stap vanaf het spoor. Ze ontkoppelt de bak van het draaistel.'],
    research:['Vergelijk de bakbeweging op vlak en golvend spoor.',
      'Houd snelheid en spoorprofiel gelijk. Vergelijk twee demperstanden in de grafiek.',
      'Zoek een snelheid met grote bakbeweging. Herhaal met meer belading en verklaar de verschuiving.'],
    formula:'Twee verticaal bewegende massa’s. Elke veer heeft F = kΔz en elke demper F = cΔv. Spoorgolf met golflengte 18 m.',
    limit:'Beweging rond het statische evenwicht, met lineaire veren. Geen stampen, rollen, bochten of wiel-railkrachten. In het beeld zijn kleine bewegingen uitvergroot.',
    sources:[interfaceRef,physics],
  },
  {
    id:'wissels',code:'S7',title:'Spoorwissels',
    intro:'Kies een spoor en laat de wisseltongen bewegen. Bekijk hoe het wielstel over het puntstuk en langs de strijkregel gaat.',
    inputs:[c('route','Aangevraagde stand',['Rechtdoor','Afbuigend']),c('direction','Bewegingsrichting',['Van de tongen naar het puntstuk','Van het puntstuk naar de tongen']),
      r('speed','Passagesnelheid in de proef',10,65,5,30,'km/h')],
    init:switchInitial,step:switchStep,keepState:true,
    action:['Laat trein passeren',s=>{if(!s.moving)s.request=1;}],
    read:(p,s)=>[m('Positiedetectie',s.blade===0?'Rechtdoor':s.blade===1?'Afbuigend':'Tussenstand',''),
      m('Spoor bezet',s.moving?'Ja':'Nee',''),m('Afstand door het beeld',s.x*110,'m'),m('Passagetijd in model',110/(p.speed/3.6),'s')],
    parts:['Wisseltongen','Puntstuk en strijkregels','Wisselaandrijving','Positiedetectie'],
    demo:[['Rechtdoor',{route:0},'De gesloten tong geleidt het wiel langs de rechte route. Start een passage om het puntstuk te zien werken.',{id:'wissel-rechtdoor'}],
      ['Afbuigen',{route:1},'De aandrijving verschuift beide tongen. Pas in de eindstand bevestigt de positiedetectie de ligging. Start dan een passage.',{id:'wissel-afbuigen'}],
      ['Omgekeerde kijkrichting',{route:1,direction:1},'Bekijk de passage vanaf de kant van het puntstuk. De vaste ligging blijft gedurende de passage behouden.',{id:'wissel-omgekeerd'}]],
    question:['Welk onderdeel houdt het wielstel bij het puntstuk op zijn spoor?',['De strijkregel naast de andere spoorstaaf','De bovenleiding'],0,'De strijkregel geleidt de achterkant van de andere wielflens, zodat het wiel het puntstuk goed passeert.'],
    research:['Vergelijk de plaats van de open en gesloten tong in beide standen.',
      'Vraag tijdens een passage de andere stand aan. Wacht tot het model het spoor weer vrij toont.',
      'Volg de passage in beide richtingen. Leg het verschil uit tussen een aangevraagde stand en een gemeten eindstand.'],
    formula:'Een passage door het voorbeeldvak van 110 m duurt 110 m / v. De demonstratie-aandrijving gebruikt een vaste looptijd van 0,9 s.',
    limit:'Fictief emplacement met één uitvergrote wissel. Sturing, detectie en vergrendeling zijn schematisch weergegeven. Geen procedure voor echte spoorwissels.',
    sources:[railway,interfaceRef],
  },
  {
    id:'treinbeveiliging',code:'S8',title:'Treinbeveiliging',
    intro:'Volg meerdere treinen op een fictieve lijn. Vergelijk vaste blokken met toezicht op basis van positie en remcurve.',
    inputs:[r('speed','Maximumsnelheid in de proef',25,160,5,85,'km/h'),r('block','Bloklengte in de proef',150,850,25,350,'m'),
      r('decel','Beschikbare vertraging',0.3,1.4,0.05,0.75,'m/s²'),r('count','Aantal treinen',2,3,1,3),
      c('system','Educatieve weergave',['Vaste blokken','ATB · vereenvoudigd','ERTMS · positie en remcurve'])],
    init:blockInitial,step:(p,s,dt)=>blockStep(p,s,dt*12),
    read:(p,s)=>{const a=headway(p);return [m('Remweg vanaf maximumsnelheid',a.distance,'m',0),
      m('Geschatte afstand voor opvolging',a.spacing,'m',0),m('Theoretische capaciteit',a.capacity,'treinen/h',1),
      m('Snelheid eerste trein',s.trains[0].v*3.6,'km/h',1)];},
    parts:['Spoorblokken','Seinen','Bezetmelding','Treinen'],
    demo:[['Blokbeveiliging',{system:0,block:350},'Een bezet blok geeft een rode indicatie aan het begin. De volgende trein vertraagt vóór de bezetting.',{id:'blokbeveiliging'}],
      ['ATB',{system:1,speed:100},'ATB bewaakt een toegestane snelheid op basis van spoorinformatie. In het model blijft blokbezetting de afstand bepalen. De rembenadering volgt fictieve snelheidstrappen.',{id:'atb'}],
      ['ERTMS',{system:2,block:350},'ERTMS geeft de bestuurder rijtoestemming en een remcurve in de cabine. De afstandsweergave hier is een illustratie. ERTMS kan vaste blokken gebruiken.',{id:'ertms'}]],
    question:['Wat gebeurt er met de remweg als de snelheid verdubbelt bij dezelfde vertraging?',['De remweg wordt vier keer zo groot','De remweg verdubbelt','De remweg halveert'],0,'De remweg hangt af van het kwadraat van de snelheid.'],
    research:['Maak de remweg groter en kleiner. Onderzoek wanneer de tweede trein afremt.',
      'Vergelijk capaciteit bij 350 en 700 m bloklengte. Kijk ook naar schommelingen in de snelheid van de eerste trein.',
      'Leg uit waarom de capaciteitsschatting bij langere remweg kan dalen als de gekozen snelheid stijgt.'],
    formula:'srem = v² / (2a). Capaciteitsindicator = 3600 × v / geschatte opvolgafstand. De indicator telt voor vaste blokken afgeronde remblokken en een marge. De positieproef gebruikt de remweg en een afstandsmarge.',
    limit:'Uitsluitend educatieve simulatie. De fictieve lijn gebruikt een eigen regel. ATB- en ERTMS-weergaven illustreren principes. Werkelijke seinbeelden, systeemvarianten, codes, remcurves, vrijgave en bedieningsprocedures vallen buiten de proef.',
    sources:[ertms,railway,physics,['Regeltechniek · Oefenlab','../regeltechnieklab/']],
  },
  {
    id:'remweg',code:'S9',title:'Remweg en adhesie',
    intro:'Laat een trein remmen op droog, nat of glad spoor. Vergelijk de remweg met die van een auto.',
    inputs:[r('speed','Beginsnelheid',40,300,10,140,'km/h'),r('demand','Gevraagde vertraging',0.2,2.5,0.1,1,'m/s²'),
      c('surface','Spoor',['Droog','Nat','Bladeren op het spoor']),c('wsp','Glijbeveiliging',['Uit','Aan'],1),
      r('build','Tijd om de remmen aan te zetten',0.5,10,0.5,3,'s'),r('grade','Helling (negatief = bergaf)',-25,25,1,0,'‰'),r('mass','Massa van de trein',50,600,10,200,'t')],
    init:remStart,
    step:(p,s,dt)=>{const a=remkracht(p,s.v,s.t);remStap(p,s,dt*KLOK);
      // Een geblokkeerd wiel draait niet. In het beeld draait het wiel langzamer dan in het echt.
      if(!(a.glijdt&&!p.wsp))s.wiel+=s.v*0.12*dt*(a.glijdt?0.85:1);s.stip+=s.v*dt;},
    read:(p,s)=>{const a=remkracht(p,s.v,s.t),weg=remweg(p);return [
      m('Remweg',weg?weg.afstand:null,'m',0),m('Remtijd',weg?weg.tijd:null,'s',0),m('Remweg auto op droog asfalt',autoRemweg(p.speed),'m',0),
      m('Snelheid nu',s.v*3.6,'km/h',0),m('Afgelegd',s.x,'m',0),m('Remkracht nu',s.stil?0:a.rem*p.mass,'kN',0),
      m('Adhesiegrens nu',a.grens*p.mass,'kN',0),m('Wielen',s.stil?'Staan stil':!a.glijdt?'Rollen':p.wsp?'Regelen net onder de grens':'Glijden','')];},
    plot:p=>({label:'Remweg bij verschillende snelheden',x:'Beginsnelheid',xUnit:'km/h',name:'Remweg',unit:'m',from:40,to:300,sample:x=>remweg({...p,speed:Math.round(x)})?.afstand}),
    action:['Rem opnieuw',s=>{s.x=0;s.t=0;s.stil=false;s.v=s.v0??s.v;}],
    parts:['Trein','Auto','Wiel op de rail','Remkracht en grens'],
    demo:[['Lange remweg',{},'Staal op staal geeft weinig wrijving. Dat is zuinig bij het rijden, maar slecht bij het remmen. Vanaf 140 km/h heeft deze trein honderden meters nodig.',{id:'rem-lang'}],
      ['Bladeren op het spoor',{surface:2,wsp:0},'Fijngereden bladeren maken een gladde laag op de rail. De gevraagde remkracht is dan groter dan de <strong>adhesiegrens</strong>. De wielen blokkeren en glijden. Zo ontstaat ook een vlakke plek op het wiel.',{id:'rem-blad',licht:2}],
      ['Glijbeveiliging',{surface:2,wsp:1},'Glijbeveiliging lijkt op ABS. Bij een glijdend wiel gaat er even lucht uit de remcilinder. Het wiel draait weer en houdt meer grip. De grens zelf blijft wel laag.',{id:'rem-glij',licht:3}],
      ['Bergaf',{grade:-20},'Bergaf trekt een deel van het gewicht de trein vooruit. Van de remkracht blijft minder over om af te remmen. De remweg wordt dus langer.',{id:'rem-bergaf'}]],
    question:['Waarom is een zwaardere trein in dit model even snel stil?',['De adhesiegrens groeit mee met het gewicht','Een zware trein heeft minder massatraagheid'],0,'Meer massa vraagt meer remkracht. Het gewicht op de wielen en dus de grens groeien even hard mee, als alle assen even goed meeremmen.'],
    research:['Meet de remweg bij 70 en 140 km/h. Hoeveel keer zo lang wordt hij?',
      'Zoek op nat spoor de grootste vertraging waarbij de wielen blijven rollen.',
      'Vergelijk bladeren met en zonder glijbeveiliging. Leg uit welke wrijvingscoëfficiënt telt bij een glijdend wiel en waarom de grens bij hoge snelheid lager ligt.'],
    formula:'Adhesiegrens: μ = 7,5 / (v + 44) + 0,161 met v in km/h (Curtius en Kniffler, droog). Fmax = μ × m × g. Remweg = ∫ v dt. Bij vaste vertraging: s = v² / 2a.',
    limit:'Alle assen remmen even hard. Nat spoor heeft 60% en bladeren 25% van de droge adhesie. Dat zijn onderwijswaarden; in het echt lopen ze sterk uiteen. Glijden geeft 60% van de grens, glijbeveiliging 90%. Geen luchtweerstand, magneetrem of zand. De klok loopt zes keer sneller. De auto heeft μ = 0,8 en ook geen reactietijd.',
    sources:[['Curtius en Kniffler (1944) · in: Iwnicki e.a., Handbook of Railway Vehicle Dynamics','https://doi.org/10.1201/9780429469398'],['Weerplaza met ProRail · Gladde sporen voorspellen en bestrijden','https://www.weerplaza.nl/weerinhetnieuws/gladde-sporen-voorspellen-en-bestrijden/6709'],physics],
  },
];
