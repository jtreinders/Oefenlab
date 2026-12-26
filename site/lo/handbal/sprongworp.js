// Vereenvoudigd zijaanzicht. De horizontale grond en de grens van het doelgebied
// blijven in elk beeld op dezelfde coördinaten. Geen wijziging aan het speelbord.
const poses = {
  afzet: {hoofd:[76,30], romp:'M76 42L83 67', armen:'M77 46L90 39L94 26 M78 47L63 55', benen:'M83 67L96 83L94 110 M83 67L62 88L48 105', bal:[94,20], inHand:true, ziel:'Afzet: de voet staat buiten het doelgebied, de bal is nog in de hand.'},
  los: {hoofd:[132,15], romp:'M132 27L130 53', armen:'M132 30L148 22L161 21 M130 31L115 38', benen:'M130 53L149 69L155 85 M130 53L109 64L100 82', bal:[182,24], inHand:false, ziel:'Loslaten in de lucht: beide voeten boven de vloer, de bal is voorbij de uitgestrekte hand.'},
  landing: {hoofd:[158,29], romp:'M158 41L153 66', armen:'M157 44L169 56L179 58 M156 44L140 57', benen:'M153 66L166 84L170 110 M153 66L140 86L137 110', bal:[214,47], inHand:false, ziel:'Landing: de voeten staan binnen het doelgebied; de bal is al onderweg naar het doel.'},
  fout: {hoofd:[158,29], romp:'M158 41L153 66', armen:'M157 44L169 39L174 24 M156 44L140 57', benen:'M153 66L166 84L170 110 M153 66L140 86L137 110', bal:[174,18], inHand:true, ziel:'Fout: de speler staat met beide voeten in het doelgebied en heeft de bal nog in de hand.'}
};
export function sprongworpPaneel(stand) {
  const p = poses[stand];
  const [hx,hy] = p.hoofd, [bx,by] = p.bal;
  return `<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${p.ziel}" viewBox="0 0 240 139" style="display:block;width:100%;height:auto">
    <rect width="240" height="139" rx="8" fill="#f3f5f7"/>
    <rect x="112" y="0" width="128" height="110" fill="#e0e8ed"/>
    <path d="M4 110H236" stroke="#293846" stroke-width="2"/>
    <path d="M112 110V99" stroke="#293846" stroke-width="5"/>
    <path d="M225 110V14H239" stroke="#576572" stroke-width="4" fill="none"/>
    <path d="${p.benen}" stroke="#293846" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
    <path d="${p.romp}" stroke="#3469a1" stroke-width="17" stroke-linecap="round" fill="none"/>
    <path d="${p.armen}" stroke="#a16b4b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
    <circle cx="${hx}" cy="${hy}" r="8" fill="#c69772" stroke="#293846" stroke-width="1.3"/>
    <circle data-in-hand="${p.inHand}" cx="${bx}" cy="${by}" r="6" fill="#e89638" stroke="#293846" stroke-width="1.4"/>
    <g fill="#293846" font-size="12" font-weight="700" text-anchor="middle"><text x="54" y="128">Speelveld</text><text x="177" y="128">Doelgebied</text></g>
  </svg>`;
}
const fig = (stand, tekst) => `<figure style="margin:0;min-width:0">${sprongworpPaneel(stand)}<figcaption style="font-size:.92em;line-height:1.35">${tekst}</figcaption></figure>`;
export function sprongworpVergelijking() {
  return `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,150px),1fr));gap:10px;margin:12px 0">
    ${fig('afzet','<strong>1. Afzetten</strong><br>Voet buiten de cirkel.')}
    ${fig('los','<strong>2. Loslaten</strong><br>Bal weg, beide voeten in de lucht.')}
    ${fig('landing','<strong>3. Landen</strong><br>Bal is al weg.')}
    </div>
    <p>Wat als de speler al landt, terwijl de bal nog in zijn hand zit?</p>
    <details class="kader"><summary>Bekijk het tegenvoorbeeld</summary>
      <div style="max-width:250px">${fig('fout','<strong>Niet toegestaan.</strong><br>Landing in het doelgebied mét bal.')}</div>
      <p>De keeper krijgt een uitworp. Bij een gewone sprongworp moet de bal al los zijn vóór de landing; het landen mag de tegenstander geen nadeel geven.</p></details>
    <p class="small">Bron: <a href="https://www.ihf.info/node/8127">IHF, zaalhandbal, regel 6:2–6:3</a>.</p>`;
}
