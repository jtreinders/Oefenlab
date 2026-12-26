/* Eén afleesvoorbeeld en een ongescoorde vergelijking, met hetzelfde bewegingsmodel
   als de gewone opname. Geen extra oefenscore of eigen simulatietoestand. */
export const HELLING = {vb: 6.5, a: -1.5, T: 4, dt: 1, helling: true, label: 'Auto remt af'};
export const HELLING_TIJD = [2, 4];
export const RIJDEN = {vb: 2, a: 0, T: 4, dt: 1, label: 'Auto rijdt met constante snelheid'};
export const STILSTAAN = {vb: 4, a: -2, T: 6, dt: 1, label: 'Auto remt en staat vanaf 2 s stil'};

// De stippellijn is de koorde, niet de helling op één punt van de kromme.
// De driehoek verschijnt pas als beide meetpunten daadwerkelijk zijn bereikt.
export function hellingMarkering(m, tEnd, X, Y) {
  const [t1, t2] = HELLING_TIJD;
  if (tEnd < t2 - 1e-9) return '';
  const s1 = m.s(t1), s2 = m.s(t2), x1 = X(t1), x2 = X(t2), y1 = Y(s1), y2 = Y(s2);
  return `<g data-helling-markering="" class="as" aria-hidden="true">
    <path d="M${x1} ${y1} H${x2} V${y2} Z" fill="#dbeafe" fill-opacity=".65" stroke="none"/>
    <path d="M${x1} ${y1} L${x2} ${y2}" stroke="#174e85" stroke-width="3" stroke-dasharray="8 5" fill="none"/>
    <path d="M${x1} ${y1} H${x2} V${y2}" fill="none" stroke="#174e85" stroke-width="2.5"/>
    <circle cx="${x1}" cy="${y1}" r="7" fill="white" stroke="#174e85" stroke-width="3"/>
    <circle cx="${x2}" cy="${y2}" r="7" fill="white" stroke="#174e85" stroke-width="3"/>
    <text x="${x1-12}" y="${y1-10}" text-anchor="end" style="font-size:24px;font-weight:700;fill:#174e85">10 m</text>
    <text x="${x2-10}" y="${y2-12}" text-anchor="end" style="font-size:24px;font-weight:700;fill:#174e85">14 m</text>
    <text x="${(x1+x2)/2}" y="${y1+29}" text-anchor="middle" style="font-size:24px;font-weight:700;fill:#174e85">Δt = 2 s</text>
    <text x="${x2-10}" y="${(y1+y2)/2+7}" text-anchor="end" style="font-size:24px;font-weight:700;fill:#174e85">Δs = 4 m</text>
  </g>`;
}
