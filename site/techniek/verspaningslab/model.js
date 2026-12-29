import {begrens, fase} from '../productietechniek/les.js';

export const materialen = ['Constructiestaal', 'Aluminium', 'Gietijzer'];
export const draaibewerkingen = ['Langsdraaien', 'Vlakdraaien', 'Conisch draaien', 'Groefsteken', 'Afdraaien'];
export const snijsnelheid = (diameter, toerental) => Math.PI * diameter * toerental / 1000;
export const toerental = (diameter, snelheid) => snelheid * 1000 / (Math.PI * diameter);

export function draaien(p, tijd) {
  const diameter = p.diameter;
  const diepte = Math.min(p.diepte, diameter / 2);
  const dwars = ['Vlakdraaien', 'Groefsteken'].includes(p.bewerking);
  const breedte = p.bewerking === 'Groefsteken' ? 4 : p.bewerking === 'Afdraaien' ? 90 : 60;
  const baan = dwars ? (p.bewerking === 'Vlakdraaien' ? diameter / 2 : diepte) : breedte;
  const voeding = p.voeding * p.toeren;
  const minuten = baan / voeding;
  const voortgang = Math.min(tijd / (2 + 8 * minuten / (minuten + 0.5)), 1);
  const doorsnede = d => Math.PI * (diameter ** 2 - (diameter - 2 * d) ** 2) / 4;
  let volume;
  switch (p.bewerking) {
    case 'Vlakdraaien': volume = Math.PI * diepte * (diameter ** 2 / 4 - (diameter / 2 - baan * voortgang) ** 2); break;
    case 'Groefsteken': volume = doorsnede(diepte * voortgang) * breedte; break;
    case 'Conisch draaien': {
      const onbewerkt = 1 - voortgang;
      volume = Math.PI * breedte * (diameter*diepte*(1-onbewerkt**2)/2 - diepte**2*(1-onbewerkt**3)/3);
      break;
    }
    default: volume = doorsnede(diepte) * breedte * voortgang;
  }
  const lokaleDiameter = p.bewerking==='Vlakdraaien'?diameter*(1-voortgang):diameter;
  return {voortgang, volume, minuten, voeding, vc: snijsnelheid(lokaleDiameter, p.toeren), diepte, dwars};
}

export function frezen(p, tijd) {
  const contour = p.bewerking === 'Contourfrezen';
  const lengte = contour ? 240 : 90;
  const breedte = p.bewerking === 'Sleuffrezen' ? p.diameter : contour ? p.diameter / 3 : 0.7 * p.diameter;
  const voeding = p.voeding * p.snijkanten * p.toeren;
  const minuten = lengte / voeding;
  const voortgang = begrens(tijd / (2 + 8 * minuten / (minuten + 0.3)));
  return {breedte, voortgang, voeding, minuten, vc: snijsnelheid(p.diameter,p.toeren),
    volume: breedte * p.diepte * lengte * voortgang};
}

export const gereedschappen = ['Spiraalboor', 'Verzinkboor', 'Ruimer', 'Machinetap'];
export const gaten = ['Boren', 'Verzinken', 'Ruimen', 'Tappen'];

export function boren(p, tijd) {
  const taak = gaten.indexOf(p.bewerking);
  const goed = p.gereedschap === gereedschappen[taak];
  const voortgang = goed ? begrens(tijd / 6) : 0;
  return {taak, goed, voortgang, diepte: (taak === 1 ? 3 : 18) * voortgang,
    gat: taak === 3 ? 0.82 * p.diameter : taak === 2 ? p.diameter * (0.96 + 0.04 * voortgang) : p.diameter};
}

export function slijpen(p, tijd) {
  const voortgang = begrens(tijd / 7);
  const warmte = begrens((p.afname / 40) * (p.snelheid / 30) * (p.koeling === 'Aan' ? 0.4 : 1)) * voortgang;
  return {voortgang, warmte, afname: p.afname * voortgang, ruwheid: p.korrel === 'Fijn' ? 'Lage relatieve ruwheid' : 'Hogere relatieve ruwheid'};
}

export function spaan(p, tijd) {
  const hoek = 90 - p.spaanhoek - p.vrijloop;
  const type = p.snede === 'Onderbroken' || p.materiaal === 'Gietijzer' ? 'Onderbroken spaan'
    : p.snelheid < 55 && p.materiaal === 'Constructiestaal' ? 'Opbouwsnijkant mogelijk' : 'Continue spaan';
  const kracht=(p.voeding??.15)*(p.diepte??2)*[1800,700,1200][materialen.indexOf(p.materiaal)];
  const ra=1000*(p.voeding??.15)**2/(32*(p.radius??.8));
  return {kracht,ra,vermogen:kracht*p.snelheid/60000,hoek, type, slijtage: begrens(p.snijtijd / 20 * p.snelheid / 170), fase: fase(tijd, 2)};
}

export function rekenen(p) {
  const n = p.invoer === 'Snijsnelheid' ? toerental(p.diameter, p.vc) : p.toeren;
  const frees = p.proces === 'Frezen';
  const omwenteling = p.voeding * (frees ? p.tanden : 1);
  const vf = n * omwenteling;
  const debiet = frees ? p.diepte * (0.7 * p.diameter) * vf : Math.PI * p.diepte * (p.diameter - p.diepte) * vf;
  return {n, vc: snijsnelheid(p.diameter,n), omwenteling, tand: frees ? p.voeding : '—', vf, debiet: debiet / 1000, tijd: p.lengte / vf};
}
