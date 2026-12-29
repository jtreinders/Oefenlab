/* Hulpteksten bij Uitleg van Elektriciteit in huis (gedeeld/uitleghulp.js, regels: LABSTIJL.md §7a). */
import './hulpbeelden.js';
import { zet, maak, VAK, BLAUW, letter, f, INKT } from '../hulpbeeld.js';
const soorten = {
  deur: r => `<rect x="-26" y="-48" width="52" height="96" fill="#e5e8ee" stroke="${INKT}" stroke-width="1.6"/><path d="M-26 48V-48" stroke="${INKT}" stroke-width="4"/>${letter(0, 66, r.t, 15)}`,
  kind: r => `<circle cy="-15" r="7" fill="${r.k}" stroke="${INKT}" stroke-width="1.5"/><path d="M-7 14v-14q0 -7 7 -7t7 7v14z" fill="${r.k}" stroke="${INKT}" stroke-width="1.5"/>`
};
const kind = (x, y = 100, k = VAK) => ['kind', x, y, { k }], deur = ['deur', 180, 96, { t: 'poort' }];
zet('huis-poort', maak({ naam: 'Tellen bij de poort', hoog: 210, duur: 14000, soorten, scenes: [
  { tekst: 'Vijf kinderen gaan door de poort naar buiten.', items: { deur, 1: kind(20), 2: kind(48, 100, BLAUW), 3: kind(76), 4: kind(104, 100, BLAUW), 5: kind(132) } },
  { tekst: 'Buiten loopt er één weg door een gat in het hek.', items: { deur, 1: kind(235), 2: kind(263, 100, BLAUW), 3: kind(291), 4: kind(319, 100, BLAUW), 5: kind(345, 60), t: ['tekst', 90, 60, { t: 'heen: 5' }] } },
  { tekst: 'Er komen er maar vier terug. Bij de poort weet je: hier klopt iets niet.', items: { deur, 1: kind(20), 2: kind(48, 100, BLAUW), 3: kind(76), 4: kind(104, 100, BLAUW), t: ['tekst', 90, 60, { t: 'heen: 5' }], u: ['tekst', 270, 60, { t: 'terug: 4' }] } }
] }));
export const HULP = {
  vervolg: [
    { naar: '../schakelingen-berekenen/index.html', tekst: 'Schakelingen berekenen', waarom: 'Daar reken je zelf aan parallelle apparaten.' },
    { naar: '../elektriciteitsnetlab/index.html', tekst: 'Stroomnet en transformator', waarom: 'Daar zie je hoe de stroom bij je huis komt.' }
  ],
  'groepen': { snap: `<p>Denk aan een school met drie gangen. Elke gang heeft een eigen deur. Is er een probleem in één gang, dan gaat alleen die deur dicht. In de andere gangen gaan de lessen door.</p>
<div data-uh-anim="eh-gangen"></div>` },
  'parallel': { geen: 'Het beeld laat de aparte wegen al zien.' },
  'overbelasting': { snap: `<p>Een draad is gemaakt voor een bepaalde stroom. Stuur je er te veel door, dan wordt hij heet. Denk aan een oplader die warm wordt, maar dan veel erger en <b>in de muur</b>, waar je het niet ziet.</p><p>De automaat voelt dat de stroom te groot is en zet de groep uit.</p>
<div data-uh-anim="eh-heet"></div>` },
  'rekenen': { snap: `<p>Zie de groep als een emmer. Er past 3680 in. Elk apparaat vult een stuk. Een oven vult 2500, een lamp maar 10. Loopt de emmer over, dan schakelt de automaat uit.</p>
<div data-uh-anim="eh-emmer"></div>`, voorkennis: [{ naar: '../energielab/index.html', tekst: 'Energie en vermogen', waarom: 'Daar leer je wat vermogen is.' }] },
  'kortsluiting': { snap: `<p>Stroom gaat het liefst door een weg met weinig weerstand. Normaal moet hij door een apparaat, bijvoorbeeld een lamp. Dat houdt de stroom tegen. Raken de draden elkaar, dan is er een korte weg <b>zonder rem</b>. Vandaar het woord kort-sluiting.</p>
<div data-uh-anim="eh-kort"></div>` },
  'aardlek': { snap: `<p>Denk aan een juf die bij de poort telt. Gaan er vijf kinderen naar buiten en komen er vier terug, dan is er één ergens anders heen. De aardlekschakelaar telt zo de stroom.</p><div data-uh-anim="huis-poort"></div>` },
  'waarom-twee': { snap: `<p>Vergelijk de getallen. De automaat grijpt in boven <b>16 000 mA</b>. De aardlekschakelaar grijpt in boven <b>30 mA</b>. Voor een mens is 100 mA al levensgevaarlijk. Alleen de aardlekschakelaar is dus op tijd.</p>
<div data-uh-anim="eh-grens"></div>` },
  'aarddraad': { snap: `<p>De aarddraad is een <b>nooduitgang</b> voor de stroom. Meestal gebruikt niemand hem. Is er iets mis, dan gaat de stroom liever door de dikke koperdraad dan door jou.</p>
<div data-uh-anim="eh-nood"></div>` },
  'isolatie': { geen: 'Korte stap met een herkenbaar symbool.' },
  'storing': { snap: `<p>Zoek de schuldige door ze één voor één te proberen. Zet je groep 1 aan en blijft alles goed? Dan ligt het niet aan groep 1. Ga door met groep 2. Bij de groep waar het misgaat, trek je alle stekkers eruit en probeer je ze ook één voor één.</p>
<div data-uh-anim="eh-zoek"></div>` }
};
