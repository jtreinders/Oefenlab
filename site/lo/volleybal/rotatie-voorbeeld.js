// Zelfde beginopstelling, twee rally-uitkomsten, de daadwerkelijke rotatieregel.
import {POS, VELD, naRally, rotate, spelerOpPositie} from './regels.js';

const begin = Object.fromEntries(Object.entries(POS).map(([i,[x,y]])=>['A'+i,{x:x*VELD.lengte,y:y*VELD.breedte}]));
// Draai de weergave van de linker veldhelft zodat het net bovenaan staat.
const X = pos => 8+POS[pos][1]*174;
const Y = pos => 26+((.5-POS[pos][0])*2)*144;

export function rotatieVoorbeeld(serveerde) {
  const uitkomst=naRally('A',serveerde);
  const actors=uitkomst.draait?rotate(begin,'A'):begin;
  const spelers=Object.fromEntries(Object.keys(POS).map(p=>[p,spelerOpPositie(actors,'A',+p)]));
  const serveerder=spelers[1];
  return {uitkomst,spelers,serveerder,svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 190 190" role="img" aria-label="Vaste posities 4, 3, 2 aan het net, 5, 6, 1 achteraan. ${Object.entries(spelers).map(([p,s])=>'Positie '+p+': blauw '+s.slice(1)).join('; ')}. Blauw ${serveerder.slice(1)} serveert." style="width:100%;height:auto;display:block">
    <rect width="190" height="190" rx="8" fill="#ecf1f5"/>
    <rect data-veld="true" x="8" y="26" width="174" height="144" rx="2" fill="#f3cf96" stroke="#fff" stroke-width="2"/>
    <path d="M8 74H182" stroke="#fff" stroke-width="2"/>
    <path data-net="true" d="M8 26H182" stroke="#3b5567" stroke-width="4" stroke-dasharray="4 2"/>
    <g fill="#203849" font-size="12" font-weight="700" text-anchor="middle"><text x="95" y="17">Net</text></g>
    ${Object.keys(POS).map(p=>{
      const x=X(p), y=Y(p), id=spelers[p];
      return `<g data-positie="${p}" data-speler="${id}">
        <rect x="${x-23}" y="${y-21}" width="46" height="44" rx="6" fill="${p==='1'?'#ffedb2':'#fff7e6'}" stroke="${p==='1'?'#80571c':'#d5a967'}" stroke-width="${p==='1'?2:1}"/>
        <text x="${x}" y="${y-7}" font-size="9" text-anchor="middle" fill="#203849">Pos. ${p}</text>
        <circle cx="${x}" cy="${y+8}" r="11" fill="#215f9c" stroke="#174772"/>
        <text x="${x}" y="${y+12}" font-size="11" text-anchor="middle" fill="#fff" font-weight="700">${id}</text>
      </g>`;
    }).join('')}
    <text x="95" y="183" font-size="11" font-weight="700" text-anchor="middle" fill="#203849">Achterlijn · ${serveerder} serveert</text>
  </svg>`};
}

export function rotatieVergelijking(){
  const a=rotatieVoorbeeld('A'), b=rotatieVoorbeeld('B');
  return `<p><strong>Dezelfde beginopstelling:</strong> blauw 1 staat op positie 1, blauw 2 op positie 2 enzovoort. Blauw wint in beide voorbeelden het punt. Kijk naar het verschil in opslag.</p>
  <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,150px),1fr));gap:10px">
    <figure style="margin:0;min-width:0"><strong>A · Blauw serveerde</strong>${a.svg}<figcaption>Blauw houdt de opslag. Niemand draait door.</figcaption></figure>
    <figure style="margin:0;min-width:0"><strong>B · Oranje serveerde</strong>${b.svg}<figcaption>Blauw krijgt de opslag terug en draait één plek met de klok mee.</figcaption></figure>
  </div>
  <p>De positie-nummers blijven op dezelfde plek. A1 t/m A6 zijn de spelers. De speler die op positie 1 uitkomt, serveert van achter de achterlijn; de plaatjes tonen de rotatievolgorde, niet de vrije loopposities tijdens de rally.</p>
  <details><summary>Wie slaat nu op? Controleer je antwoord</summary>
    <p>A: <strong>blauw 1</strong>, dezelfde speler. B: <strong>blauw 2</strong>, die van positie 2 naar 1 ging. Blauw 1 staat nu op positie 6. Zo draait iedereen één plek door. Beide keren krijgt blauw één punt.</p>
    <p>Zonder spelerswissel: welk team het punt wint bepaalt wie serveert. Alleen als dat team vóór de rally ontving, draait het door.</p>
  </details>
  <p class="small">Bron: <a href="https://www.fivb.com/volleyball/the-game/official-volleyball-rules/">FIVB, regels 7.6.2 en 12.2.2 (2025–2028)</a>.</p>`;
}
