import {G} from '../hydraulieklab/kern.js';

export const calculations = {
  vleugelprofielen(n) {
    const speed=30+5*n;
    return [`Een vleugel van 32 m² vliegt ${speed} m/s. De luchtdichtheid is 1,20 kg/m³ en de liftcoëfficiënt 0,8.`,
      'Bereken de liftkracht.',.5*1.2*speed**2*32*.8/1000,'kN','Lift = ½ρv²SCₗ. Deel newton door 1000 voor kilonewton.'];
  },
  vliegtuigkrachten(n) {
    const thrust=38+2*n,drag=28+n;
    return [`Een toestel van 19 t blijft op een horizontale baan. Stuwkracht is ${thrust} kN en weerstand is ${drag} kN.`,
      'Bereken de versnelling langs de baan.',(thrust-drag)/19,'m/s²','Gebruik a = (stuwkracht − weerstand)/massa. kN/t heeft dezelfde schaal als N/kg.'];
  },
  stuurvlakken(n) {
    const force=2+.25*n,arm=6+n;
    return [`Een stuurvlak geeft een dwarskracht van ${force} kN. De loodrechte afstand tot de draai-as is ${arm} m.`,
      'Bereken de grootte van het moment om die as.',force*arm,'kN·m','Vermenigvuldig de kracht met haar loodrechte arm.'];
  },
  'flaps-slats-spoilers'(n) {
    const delta=(20+3*n)/100;
    return [`De flaps vergroten Cₗ met 0,${20+3*n}. De dynamische druk is 1,4 kPa en het vleugeloppervlak is 46 m².`,
      'Bereken de toename van de lift.',1.4*46*delta,'kN','Δlift = qSΔCₗ. Een kPa maal een m² geeft een kN.'];
  },
  straalmotoren(n) {
    const flow=48+6*n,bypass=2+n;
    return [`Een turbofan neemt ${flow} kg/s lucht in. De bypassverhouding is ${bypass}.`,
      'Bereken het debiet door de kern.',flow/(1+bypass),'kg/s','Totale luchtstroom = kernlucht × (1 + bypassverhouding).'];
  },
  propellervliegtuigen(n) {
    const rpm=1400+100*n, torque=350+40*n;
    return [`Een propelleras draait ${rpm} omw/min en levert ${torque} N·m.`,
      'Bereken het asvermogen.',2*Math.PI*rpm/60*torque/1000,'kW','Vermenigvuldig koppel met hoeksnelheid. Gebruik 2πn/60 in rad/s en deel watt door 1000.'];
  },
  helikoptertechniek(n) {
    const mass=820+70*n;
    return [`Een helikopter van ${mass} kg zweeft zonder verticale versnelling. De rotorstuwkracht is verticaal.`,
      'Bereken de benodigde rotorstuwkracht.',mass*G/1000,'kN','Bij zweven is de lift gelijk aan het gewicht mg. Gebruik g = 9,81 m/s².'];
  },
  landingsgestellen(n) {
    const speed=45+5*n;
    return [`Na touchdown rijdt het vliegtuig ${speed} m/s. De gemiddelde remvertraging in het model is 3,2 m/s².`,
      'Bereken de stopafstand.',speed**2/6.4,'m','Gebruik s = v²/(2a) bij constante vertraging.'];
  },
  cabinedruk(n) {
    const outside=24+3*n, cabin=81;
    return [`Bij ${outside} kPa buitenluchtdruk houdt de cabine een druk van ${cabin} kPa. In het model is de rompradius 2,15 m en de wanddikte 3,2 mm.`,
      'Bereken de geschatte omtrekspanning.',(cabin-outside)*2.15/3.2,'MPa','Gebruik Δp × r / wanddikte. Met kPa, meter en millimeter krijg je direct MPa.'];
  },
  vluchtfasen(n) {
    const mass=50+2*n, drag=30+2*n;
    return [`Een vliegtuig van ${mass} t klimt met vaste snelheid onder een hoek van 5°. De weerstand is ${drag} kN.`,
      'Bereken de stuwkracht.',drag+mass*G*Math.sin(5*Math.PI/180),'kN','Stuwkracht = weerstand + gewicht × sin(klimhoek). Het gewicht is massa × 9,81.'];
  }
};
