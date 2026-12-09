/* Origineel Teclu-model naar de stijlreferenties. Alle 2D-opstellingen houden
   dezelfde ankers: brandermond (100,150), midden onder de voet (100,350).
   De optionele stromen zijn een schematische overlay, geen echte gasleiding. */
let tecluVolgnummer = 0;
export function tecluLijf({lucht = .5, gas = 1, slang = true, vrijwel = false, stroom = null} = {}) {
  const id = 'teclu-' + ++tecluVolgnummer;
  const lak = naam => `url(#${id}-${naam})`;
  const verloop = (naam, stops, extra = '') => `<linearGradient id="${id}-${naam}" ${extra}>${stops.map(([offset,kleur]) => `<stop offset="${offset}" stop-color="${kleur}"/>`).join('')}</linearGradient>`;
  const luchtstand = Math.max(0, Math.min(1, lucht));
  // De schroefring sluit omhoog tegen de kelk en draait bij openen omlaag.
  const speling = 14 * luchtstand;
  const nerfverschuiving = (10 * luchtstand) % 4;
  const luchtspleet = Math.max(0, speling - 1);
  const regel = -60 + 120 * Math.max(0, Math.min(1, gas));
  const rand = '#46515a';
  return `<g data-brander-model="teclu" stroke="none">
  <defs>${verloop('chroom',[[0,'#39444e'],[.11,'#8997a2'],[.27,'#f3f6f7'],[.38,'#fcfcfc'],[.5,'#bac3cb'],[.68,'#687782'],[.84,'#a1aeb7'],[1,'#46525e']])}
  ${verloop('voet',[[0,'#4e5a65'],[.28,'#b3bec6'],[.56,'#828f99'],[.83,'#515c66'],[1,'#303a43']])}
  ${verloop('vlak',[[0,'#edf0f3'],[.54,'#bcc6ce'],[1,'#7c8b96']],'x2=".68" y2="1"')}
  ${verloop('zwart',[[0,'#13181e'],[.35,'#535e68'],[.55,'#354048'],[1,'#11161b']])}</defs>
  <ellipse cx="101" cy="346" rx="63" ry="4" fill="#43546a" opacity=".17"/>
  <path d="M43 332v8c0 12 114 12 114 0v-8z" fill="${lak('voet')}" stroke="${rand}" stroke-width="1.5"/>
  <ellipse cx="100" cy="332" rx="57" ry="12" fill="${lak('vlak')}" stroke="${rand}" stroke-width="1.5"/>
  <path d="M52 331c8-6 28-9 48-9" fill="none" stroke="#fff" opacity=".65" stroke-width="1.2"/>
  ${slang ? `<path d="M145 307C170 296 177 323 196 326" fill="none" stroke="#743e39" stroke-width="9" stroke-linecap="round"/><path d="M145 305C170 295 177 320 196 324" fill="none" stroke="#b65c51" stroke-width="3" stroke-linecap="round"/>` : ''}
  <path d="M109 297h14l24 2v10l-24 4h-14z" fill="${lak('chroom')}" stroke="${rand}" stroke-width="1.25"/>
  <path d="M125 298v13m6-13v12m6-11v11m6-10v9" fill="none" stroke="#505d67" stroke-width="1.3"/>
  <path d="M91 289h18v37q-9 6-18 0z" fill="${lak('chroom')}" stroke="${rand}" stroke-width="1.35"/>
  <path d="M72 300l22-6 4 9-22 8z" fill="${lak('chroom')}" stroke="${rand}" stroke-width="1.3"/>
  <g transform="translate(73 307)">
    <path d="M-9-9h10c9 0 11 15 3 19H-7z" fill="${lak('zwart')}" stroke="#151b21" stroke-width="1.35"/>
    <ellipse cx="-8" cy="0" rx="6" ry="9" fill="#202830" stroke="#535d64" stroke-width="1"/>
    <path d="M-13 0h10" transform="rotate(${regel.toFixed(0)})" fill="none" stroke="#b3bec5" stroke-width="1.1"/>
  </g>
  <path d="M91 155h18v63c0 17 10 38 22 55q-31 13-62 0c12-17 22-38 22-55z" fill="${lak('chroom')}" stroke="${rand}" stroke-width="1.5" opacity="${vrijwel ? .42 : 1}"/>
  <path d="M97 168v49q0 26-15 51" fill="none" stroke="#fff" opacity=".7" stroke-width="1.45" stroke-linecap="round"/>
  <path d="M70 272q30 10 60 0" fill="none" stroke="#dde5ea" stroke-width="1.7"/>
  <path d="M87 274h26v27q-13 5-26 0z" fill="${lak('chroom')}" stroke="${rand}" stroke-width="1.15"/>
  ${luchtspleet > .1 ? `<path data-luchtopening="" d="M82 275q18 5 36 0v${luchtspleet.toFixed(2)}q-18 5-36 0z" fill="#202c34"/>` : ''}
  <g data-luchtschijf="" data-afstand="${speling.toFixed(2)}" transform="translate(0 ${speling.toFixed(2)})">
    <path d="M68 273q32 10 64 0v8q-32 12-64 0z" fill="${lak('chroom')}" stroke="${rand}" stroke-width="1.3"/>
    <path d="M${[72,76,80,84,88,92,96,100,104,108,112,116,120,124,128].map(x=>`${(x+nerfverschuiving).toFixed(2)} ${(276+4*(1-((x+nerfverschuiving-100)/32)**2)).toFixed(2)}v3`).join('M')}" fill="none" stroke="#4b5864" stroke-width=".9"/>
  </g>
  <path d="M88 150v13q12 4 24 0v-13z" fill="${lak('zwart')}" stroke="#202a33" stroke-width="1.3"/>
  <ellipse cx="100" cy="150" rx="12" ry="3.1" fill="#171f27" stroke="#727f8a" stroke-width="1.15"/>
  ${stroom != null && gas > 0 ? `<path d="M145 304H100V165" fill="none" stroke="#a44415" stroke-width="2.8" stroke-dasharray="6 6" stroke-dashoffset="${-stroom*70}"/>` : ''}
  ${stroom != null && luchtspleet > .1 ? `<path d="M46 ${(276+speling/2).toFixed(2)}h42m66 0h-42" fill="none" stroke="#1d4fd8" stroke-width="2.6" stroke-dasharray="5 5" stroke-dashoffset="${-stroom*70}"/>` : ''}
  </g>`;
}
