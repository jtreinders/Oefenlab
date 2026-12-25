// Uitgewerkt vergelijkingsexperiment: zelfde balbaan, alleen extra aanvallend
// contact binnen de slagcirkel verschilt. Geometrie in meters uit de bestaande regels.
import {VELD, doelpuntTelt} from './regels.js';
const schaal = 5.5, doelX = 225, middenY = 100;
const X = x => Math.round((doelX - (VELD.lengte - x) * schaal) * 100) / 100;
const Y = y => Math.round((middenY + (y - VELD.breedte / 2) * schaal) * 100) / 100;
export const CONTACT_BUITEN = {x: VELD.lengte - 22, y: VELD.breedte / 2};
export const CONTACT_BINNEN = {x: VELD.lengte - 8, y: VELD.breedte / 2};
export const EIND = {x: VELD.lengte + 2.5, y: VELD.breedte / 2};

const punt = (p, nr) => {
  const x = X(p.x), y = Y(p.y);
  return `<g data-contact="${nr}" data-x="${p.x}" data-y="${p.y}">
    <path d="M${x-13} ${y-28}L${x-3} ${y-3}Q${x-1} ${y+2} ${x+4} ${y+1}" stroke="#305d90" stroke-width="4" stroke-linecap="round" fill="none"/>
    <circle cx="${x}" cy="${y}" r="5" fill="#ffffff" stroke="#1b2530" stroke-width="2"/>
    <path d="M${x} ${y+8}V${y+19}" stroke="#1b2530" stroke-width="1.5"/>
    <circle cx="${x}" cy="${y+30}" r="10" fill="#fff" stroke="#1b2530" stroke-width="1.5"/>
    <text x="${x}" y="${y+34}" font-size="12" font-weight="700" fill="#1b2530" text-anchor="middle">${nr}</text>
  </g>`;
};

export function doelpuntVoorbeeld(extraContact) {
  const r = VELD.cirkel * schaal, boven = middenY - VELD.paal * schaal, onder = middenY + VELD.paal * schaal;
  const grens = `M${doelX} ${boven-r} A${r} ${r} 0 0 0 ${doelX-r} ${boven} V${onder} A${r} ${r} 0 0 0 ${doelX} ${onder+r}Z`;
  const beslissend = extraContact ? CONTACT_BINNEN : CONTACT_BUITEN;
  return {telt:doelpuntTelt(beslissend).telt, svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 200" role="img" aria-label="Balbaan tot voorbij de doellijn, contact 1 buiten de cirkel${extraContact ? ' en contact 2 door een aanvaller binnen de cirkel' : '; geen aanvallend contact in de cirkel'}." style="width:100%;height:auto;display:block">
    <rect width="260" height="200" rx="8" fill="#f3f5f7"/><rect x="4" y="4" width="221" height="192" fill="#4a8f72"/>
    <path data-cirkel="true" d="${grens}" fill="#b9ddc9" stroke="#fff" stroke-width="2"/>
    <rect x="${doelX}" y="${boven}" width="20" height="${onder-boven}" fill="#d0d6db" stroke="#58646e" stroke-width="2"/>
    <path d="M${doelX} 4V196" stroke="#fff" stroke-width="2"/>
    <path data-baan="true" d="M${X(CONTACT_BUITEN.x)} ${middenY}H${X(EIND.x)}" stroke="#293846" stroke-dasharray="6 4" stroke-width="2.5" fill="none"/>
    <path d="M${X(EIND.x)-10} ${middenY-5}L${X(EIND.x)} ${middenY}L${X(EIND.x)-10} ${middenY+5}" stroke="#293846" stroke-width="2.5" fill="none"/>
    <circle data-eindpunt="true" cx="${X(EIND.x)}" cy="${Y(EIND.y)}" r="3.5" fill="#fff" stroke="#293846"/>
    ${punt(CONTACT_BUITEN,1)}${extraContact ? punt(CONTACT_BINNEN,2) : ''}
    <g fill="#203b30" font-size="12" font-weight="700" text-anchor="middle"><text x="185" y="40">Cirkel</text></g>
    <text x="67" y="40" font-weight="700" font-size="12" fill="#fff" text-anchor="middle">Buiten de cirkel</text>
    <text x="214" y="180" text-anchor="end" font-size="12" fill="#203b30">Doellijn →</text>
  </svg>`};
}

export function doelpuntVergelijking(){
  return `<p><strong>Dezelfde baan, twee situaties.</strong> De nummers geven aan waar een blauwe aanvaller de bal met zijn stick speelt. Welke bal telt als doelpunt?</p>
  <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,150px),1fr));gap:10px">
    <figure style="margin:0;min-width:0">${doelpuntVoorbeeld(true).svg}<figcaption><strong>A</strong> · Extra balcontact in de cirkel.</figcaption></figure>
    <figure style="margin:0;min-width:0">${doelpuntVoorbeeld(false).svg}<figcaption><strong>B</strong> · De bal gaat zonder extra contact door.</figcaption></figure>
  </div>
  <details><summary>Controleer je antwoord</summary>
    <p><strong>A telt</strong>: de aanvaller speelt de bal bij punt 2 in de cirkel. Daarna blijft de bal in de cirkel tot hij helemaal over de doellijn is. <strong>B telt niet</strong>: punt 1 is buiten de cirkel en er is geen aanvallend balcontact meer binnen de cirkel.</p>
    <p>Een verdediger mag de bal vóór of na het aanvallend balcontact nog raken; dat maakt een geldig doelpunt niet ongeldig. Ga uit van een normaal, reglementair schot.</p>
  </details>
  <p class="small">Bron: <a href="https://www.fih.hockey/about-fih/official-documents/rules-of-hockey">FIH, Rules of Hockey, regel 8.1</a>.</p>`;
}
