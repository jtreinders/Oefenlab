// Uitvergroot bovenaanzicht, niet het vereenvoudigde speelbord (puntmodel).
// De volledige lijn hoort bij het veld. Schematische afmetingen in SVG-eenheden.
export const lijn = {binnenrand:142, buitenrand:154};
export const straal = 21;
export const posities = [
  {id:'A', x:108, y:58},
  {id:'B', x:166, y:114},
  {id:'C', x:196, y:170}
];
export const volledigUit = x => x-straal > lijn.buitenrand;

function bal({id,x,y}) {
  return `<g data-bal="${id}" data-x="${x}" data-y="${y}">
    <circle cx="${x}" cy="${y}" r="${straal}" fill="#fdfdfa" stroke="#1b2932" stroke-width="1.5"/>
    <g transform="translate(${x} ${y})" stroke="#26353d" stroke-width="1.1" stroke-linejoin="round">
      <path d="M0 -7L7 -2L4 6H-4L-7 -2Z" fill="#26353d"/>
      <path d="M0 -7V-20M7 -2L19 -7M4 6L12 17M-4 6L-12 17M-7 -2L-19 -7" fill="none"/>
      <path d="M-5 -19L0 -16L5 -19M18 -11L15 -6L20 -3M-18 -11L-15 -6L-20 -3M7 19L12 13L16 13M-7 19L-12 13L-16 13" fill="#26353d"/>
    </g>
  </g>`;
}

export function lijnSvg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 202" role="img" aria-label="Bovenaanzicht van dezelfde veldlijn met drie balposities. A helemaal in het veld. B heeft het midden buiten de lijn maar bedekt nog een stuk van de lijn. C ligt helemaal voorbij de buitenrand van de lijn." style="width:100%;height:auto;display:block">
    <rect width="300" height="202" rx="8" fill="#e1e3e1"/>
    <path d="M4 4H${lijn.buitenrand}V198H4Z" fill="#528564"/>
    <rect data-lijn="true" x="${lijn.binnenrand}" y="4" width="${lijn.buitenrand-lijn.binnenrand}" height="194" fill="#fff"/>
    <g font-size="13" font-weight="700" fill="#fff"><text x="12" y="23">Veld</text><text x="12" y="62">A</text><text x="12" y="118">B</text><text x="12" y="174">C</text></g>
    <text x="288" y="23" font-size="13" font-weight="700" fill="#28372c" text-anchor="end">Buiten het veld</text>
    ${posities.map(bal).join('')}
  </svg>`;
}

export function lijnVergelijking(doel=false) {
  const uitkomst=posities.map(p=>`<li><strong>${p.id}: ${volledigUit(p.x)?(doel?'doelpunt':'uit'):(doel?'geen doelpunt':'in')}</strong>. ${p.id==='A'?'De hele bal ligt aan de veldkant.':p.id==='B'?'Het midden is voorbij de lijn, maar een deel van de bal bedekt nog de witte lijn.':'De hele bal is voorbij de buitenrand van de witte lijn.'}</li>`).join('');
  return `<p><strong>Kijk recht van boven.</strong> De witte lijn hoort bij het veld. De drie ballen stellen drie afzonderlijke situaties voor. ${doel?'Neem aan dat de bal tussen de palen en onder de lat gaat en de scorende ploeg geen overtreding heeft gemaakt. Welke positie is een doelpunt?':'In welke positie is de bal uit?'}</p>
  <div style="max-width:320px;margin:0 auto">${lijnSvg()}</div>
  <details><summary>Controleer je antwoord</summary><ul>${uitkomst}</ul></details>
  <p class="small">Let op: het grote speelbord rekent met het middelpunt van de bal als vereenvoudiging. Voor de echte spelregel gebruik je de volledige bal zoals in deze vergroting. Bron: <a href="https://www.theifab.com/laws/latest/${doel?'determining-the-outcome-of-a-match':'the-ball-in-and-out-of-play'}/">IFAB, spelregel ${doel?10:9}</a>.</p>`;
}
