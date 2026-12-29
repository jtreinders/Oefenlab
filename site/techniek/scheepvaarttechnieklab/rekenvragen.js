import {G} from '../hydraulieklab/kern.js';

export const calculations = {
  drijfvermogen(n) {
    const mass=12000+500*n;
    return [`Een schip van ${mass} t ligt stil in zout water met een dichtheid van 1025 kg/m³.`,
      'Bereken het verdrongen volume.',mass*1000/1025,'m³','Gebruik V = m/ρ. Zet ton om in kilogram.'];
  },
  stabiliteit(n) {
    const weight=90+5*n;
    const arm=(30+2*n)/100;
    return [`Het gewicht is ${weight} MN en de oprichtende arm is ${30+2*n} cm.`,
      'Bereken het oprichtend moment.',weight*arm,'MN·m','Moment = gewicht × arm. Gebruik de arm in meter.'];
  },
  ballast(n) {
    const flow=2+.25*n;
    return [`De voortank bevat 170 t. De pomp voegt er 240 t aan toe met ${flow} t/s.`,
      'Hoe lang duurt het toevoegen?',240/flow,'s','Tijd = toegevoegde massa / debiet.'];
  },
  scheepsschroef(n) {
    const rpm=65+5*n, torque=62+4*n;
    return [`De schroefas draait ${rpm} omw/min en levert ${torque} kN·m.`,
      'Bereken het asvermogen.',2*Math.PI*rpm/60*torque,'kW','P = 2π × n × Q. Deel het toerental door 60 om omwentelingen per seconde te krijgen.'];
  },
  cavitatie(n) {
    const pressure=115+4*n, drop=96+5*n;
    return [`Buiten de schroef is de absolute druk ${pressure} kPa. Het blad geeft lokaal een geschatte drukdaling van ${drop} kPa.`,
      'Bereken de geschatte absolute druk bij het blad.',pressure-drop,'kPa','Trek de drukdaling af van de omgevingsdruk. Vergelijk daarna zelf met de temperatuursafhankelijke dampdruk.'];
  },
  roeren(n) {
    const speed=4+.5*n;
    return [`Een schip remt vanaf ${speed} m/s met een constante vertraging van 0,25 m/s².`,
      'Bereken de stopafstand.',speed**2/.5,'m','Gebruik s = v²/(2a). Neem voor a de positieve grootte van de vertraging.'];
  },
  scheepsaandrijving(n) {
    const input=10+2*n, shaft=input*.43*.95*.97*.94;
    return [`Een diesel-elektrische keten krijgt ${input} MW aan brandstofvermogen. De rendementen van diesel, generator, omzetter en motor zijn 43%, 95%, 97% en 94%.`,
      'Bereken het schroefasvermogen.',shaft,'MW','Vermenigvuldig het bronvermogen met de vier rendementen als decimale factoren.'];
  },
  scheepsweerstand(n) {
    const speed=4+n, force=19+4*n;
    return [`Bij ${speed} m/s meet je ${force} kN totale scheepsweerstand.`,
      'Bereken het benodigde sleepvermogen.',speed*force,'kW','P = F × v. Kilonewton maal meter per seconde geeft kilowatt.'];
  },
  onderzeeers(n) {
    const depth=12+8*n;
    return [`Een civiel onderzoeksvaartuig is ${depth} m diep. De waterdichtheid is 1025 kg/m³ en de druk aan het oppervlak 101,325 kPa.`,
      'Bereken de absolute waterdruk.',101.325+1.025*G*depth,'kPa','Gebruik p = p₀ + ρgh. Deel de hydrostatische term door 1000 om kPa te krijgen.'];
  },
  roerdoorsnede(n) {
    const force=60+15*n, arm=50+10*n;
    return [`Het roer duwt met ${force} kN opzij. De afstand tot het draaipunt van het schip is ${arm} m.`,
      'Bereken het draaimoment.',force*arm/1000,'MN·m','Moment = kracht × arm. Deel kN·m door 1000 om MN·m te krijgen.'];
  }
};
