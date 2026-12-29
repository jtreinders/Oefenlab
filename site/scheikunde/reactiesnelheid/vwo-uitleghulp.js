/* Hulpteksten bij Uitleg van Reactiesnelheid, havo/vwo en hbo/wo (gedeeld/uitleghulp.js, regels: LABSTIJL.md §7a). De stappen staan in WALK in vwo-app.js.
   De rekenvoorbeelden gebruiken getallen die de vraaggeneratoren in vwo-model.js niet geven. */
import { T, rij, bol, blok, teken, hekAnimatie, WORPEN, HARDER, over, INKT, KLEUR } from '../hulpbouw.js';
import { blokjesAnimatie } from '../../biologie/vertering/meer-oppervlak.js';
blokjesAnimatie('rh-oppervlak', { stof: 'zink' });

/* Accu van een telefoon: van 80% naar 50% in 2 uur. */
const accu = r => `<rect x="-90" y="-34" width="180" height="68" rx="10" fill="#fff" stroke="${INKT}" stroke-width="3"/><rect x="91" y="-14" width="10" height="28" fill="${INKT}"/><rect x="-84" y="-28" width="${(1.68 * r.v).toFixed(1)}" height="56" rx="5" fill="${KLEUR[1]}"/>`;
teken('rh-accu', 'De accu van een telefoon gaat in twee uur van 80 naar 50 procent. Dat is 15 procent per uur.', 190, [
  ['Om 12 uur is je accu 80% vol.', { a: ['accu', 176, 76, { v: 80 }], p: T(176, 83, '80%', 20), u: T(180, 150, '12.00 uur') }],
  ['Om 14 uur is dat nog 50%. De verandering is 50 − 80 = −30%. Het minteken zegt: er is minder.', { a: ['accu', 176, 76, { v: 50 }], p: T(176, 83, '50%', 20), u: T(180, 150, '14.00 uur') }],
  ['Je zegt niet dat hij “min 15% per uur” verbruikt. Je noemt de afname: 30% in 2 uur, dus 15% per uur.', { a: ['accu', 176, 76, { v: 50 }], p: T(176, 83, '50%', 20), u: T(180, 150, '30% : 2 uur = 15% per uur') }]
], { accu });

/* Paaseieren zoeken: hoe minder er nog liggen, hoe minder je er per minuut vindt. */
const EI = [[40, 60], [176, 66], [86, 104], [214, 116], [130, 50], [58, 140], [170, 142], [214, 46], [100, 68], [30, 100], [140, 108], [190, 92], [108, 144], [70, 36], [150, 74], [228, 82]];
const eieren = (over_, u) => ({ gras: blok(126, 92, 236, 140, '#dcebc8', '', { rond: 14 }), mand: ['mand', 304, 150, {}], ...rij(16, i => ['e' + i, i < over_ ? ['ei', ...EI[i], { k: 1 + i % 3 }] : ['ei', 276 + 14 * ((15 - i) % 5), 128 - 16 * Math.floor((15 - i) / 5), { k: 1 + i % 3 }]]), u: T(180, 192, u) });
teken('rh-eieren', 'In een tuin liggen zestien paaseieren. Elke minuut vind je er minder, omdat er minder liggen.', 202, [
  ['In het gras liggen 16 paaseieren. Je loopt rond en raapt op wat je tegenkomt.', eieren(16, 'start: 16 in het gras')],
  ['In de eerste minuut kom je er veel tegen. Je vindt er 8.', eieren(8, '1e minuut: 8 gevonden')],
  ['Je zoekt even hard, maar er liggen er nog maar 8. Je komt er minder tegen: 4 in deze minuut.', eieren(4, '2e minuut: 4 gevonden')],
  ['Nu vind je er nog 2. Zo gaat het ook met deeltjes: hoe minder er over zijn, hoe minder ze elkaar tegenkomen.', eieren(2, '3e minuut: 2 gevonden')]
], { ei: r => `<ellipse rx="6.5" ry="8.5" fill="${KLEUR[r.k]}" stroke="${INKT}" stroke-width="1.4"/>`, mand: () => `<path d="M-42 -8H42L32 20H-32Z" fill="#c98a4a" stroke="${INKT}" stroke-width="2"/>` });

/* Van gemiddelde naar raaklijn: c = 0,80·e^(−t/100). */
export const C0 = .8, TAU = 100, conc = t => C0 * Math.exp(-t / TAU);
const X = t => 46 + t * 1.45, Y = c => 172 - c * 172, pad = Array.from({ length: 41 }, (_, i) => `${i ? 'L' : 'M'}${X(i * 5).toFixed(1)} ${Y(conc(i * 5)).toFixed(1)}`).join('');
const assen = `<path d="M46 20V172H350" fill="none" stroke="${INKT}" stroke-width="2"/><path d="${pad}" fill="none" stroke="#6d28d9" stroke-width="3"/><g font-size="14" fill="${INKT}"><text x="50" y="16">[A] (mol/L)</text><text x="350" y="190" text-anchor="end">t (s)</text><text x="42" y="39" text-anchor="end">0,80</text><text x="${X(100)}" y="190" text-anchor="middle">100</text><text x="${X(50)}" y="190" text-anchor="middle">50</text></g>`;
const koorde = (t, s) => ({ k: ['lijn', X(0), Y(C0), { dx: X(t) - X(0), dy: Y(conc(t)) - Y(C0), d: 3, k: '#b45309' }], u: T(212, 60, s, 16) });
teken('rh-raaklijn', 'Een dalende grafiek met een lijn tussen twee punten. De punten komen steeds dichter bij elkaar, tot de lijn een raaklijn is.', 200, [
  ['Trek een lijn van t = 0 naar t = 200 s. Hoe schuin hij loopt, is de gemiddelde snelheid. Aan het begin loopt de grafiek duidelijk steiler dan die lijn.', koorde(200, 'gemiddeld over 200 s')],
  ['Neem een korter stuk: van 0 naar 50 s. De lijn past al beter bij het begin van de grafiek.', koorde(50, 'gemiddeld over 50 s')],
  ['Maak het stuk zo kort dat de twee punten samenvallen. De lijn raakt de grafiek dan alleen nog: de raaklijn op t = 0.', { k: ['lijn', X(0), Y(C0), { dx: X(100) - X(0), dy: Y(0) - Y(C0), d: 3, k: '#b45309' }], u: T(212, 60, 'raaklijn op t = 0', 16) }],
  ['Lees twee punten op de raaklijn af, niet op de grafiek: van 0,80 naar 0 in 100 s. De snelheid op t = 0 is 0,80 : 100 = 0,0080 mol/L per s.', { k: ['lijn', X(0), Y(C0), { dx: X(100) - X(0), dy: Y(0) - Y(C0), d: 3, k: '#b45309' }], u: T(232, 60, '0,80 : 100 = 0,0080', 16) }]
], {}, assen);

/* Sleutel en slot: hard duwen helpt alleen als de stand klopt. */
const sleutel = r => `<g transform="rotate(${r.hoek.toFixed(1)})"><circle cx="-34" r="17" fill="${KLEUR[2]}" stroke="${INKT}" stroke-width="2"/><circle cx="-34" r="6" fill="#fff" stroke="${INKT}" stroke-width="2"/><path d="M-17 -5H46V5H40V15H33V5H27V12H20V5H-17Z" fill="${KLEUR[2]}" stroke="${INKT}" stroke-width="2"/></g>`;
const slot = r => `<rect x="-6" y="-48" width="76" height="96" rx="8" fill="${KLEUR.grijs}" stroke="${INKT}" stroke-width="2.5"/><path d="M-6 -7H52V7H48V18H18V7H-6Z" fill="${r.open > .5 ? '#bfe6c8' : '#fff'}" stroke="${INKT}" stroke-width="2"/>`;
teken('rh-sleutel', 'Een sleutel en een slot. Verkeerd om past hij niet, hoe hard je ook duwt. Goed om gaat hij erin.', 190, [
  ['Je duwt een sleutel hard tegen een slot, maar hij zit achterstevoren. Er gebeurt niets.', { slot: ['slot', 236, 86, { open: 0 }], s: ['sleutel', 176, 86, { hoek: 180 }], u: T(180, 176, 'genoeg energie, verkeerde stand') }],
  ['Draai je hem om, dan wijzen de tanden de goede kant op.', { slot: ['slot', 236, 86, { open: 0 }], s: ['sleutel', 120, 86, { hoek: 0 }], u: T(180, 176, 'goede stand') }],
  ['Nu lukt het wel. Moleculen moeten ook in een geschikte stand botsen. Anders veren ze terug, zelfs met genoeg energie.', { slot: ['slot', 236, 86, { open: 1 }], s: ['sleutel', 238, 86, { hoek: 0 }], u: T(180, 176, 'genoeg energie én goede stand') }]
], { sleutel, slot });

hekAnimatie('rh-hek', 'Acht ballen vliegen naar een hek. Twee komen er overheen.', [
  ['Acht ballen vliegen naar een hek. De hoogte van een bal is de energie van één botsing. Het hek is Eₐ.', 'top', 75, WORPEN, 'hoogte = energie'],
  [`Alleen ${over(75, WORPEN)} ballen komen eroverheen. Dat zijn de effectieve botsingen. De andere ${8 - over(75, WORPEN)} botsen ook, maar er verandert niets.`, 'neer', 75, WORPEN, `${over(75, WORPEN)} van de 8 effectief`]
]);
hekAnimatie('rh-warm', 'Dezelfde acht ballen gaan bij een hogere temperatuur hoger. Er komen er meer over hetzelfde hek.', [
  [`Bij de lage temperatuur komen ${over(75, WORPEN)} van de 8 ballen over het hek.`, 'neer', 75, WORPEN, `lage T: ${over(75, WORPEN)} van de 8`],
  ['Bij een hogere temperatuur gaan de ballen gemiddeld hoger. Het hek verandert niet: Eₐ blijft gelijk.', 'top', 75, HARDER, 'hoge T: ballen hoger'],
  [`Nu komen er ${over(75, HARDER)} overheen. Er zijn evenveel ballen, maar een groter deel is effectief.`, 'neer', 75, HARDER, `hoge T: ${over(75, HARDER)} van de 8`]
]);
hekAnimatie('rh-laag', 'Dezelfde acht ballen gaan even hoog, maar het hek wordt lager. Er komen er meer overheen.', [
  [`Zonder katalysator komen ${over(75, WORPEN)} van de 8 ballen over het hek.`, 'neer', 75, WORPEN, `zonder: ${over(75, WORPEN)} van de 8`],
  ['Met een katalysator is het hek lager. De ballen gaan precies even hoog als eerst.', 'top', 50, WORPEN, 'lager hek, zelfde ballen'],
  [`Nu komen er ${over(50, WORPEN)} overheen. De botsingen zijn niet harder geworden. Er is alleen minder energie nodig.`, 'neer', 50, WORPEN, `met: ${over(50, WORPEN)} van de 8`]
]);

/* Tweede orde als vierkant: de zijde is [A], de oppervlakte is s. */
const vierkant = (z, u) => ({ ...rij(z * z, i => ['v' + i, blok(110 + 30 * (i % z), 136 - 30 * Math.floor(i / z), 29, 29, 1, '', { rond: 2 })]), l: T(110 + 15 * (z - 1), 168, `zijde ${z}`, 16), u: T(180, 194, u) });
teken('rh-vierkant', 'Een vierkant met zijde 1 en een vierkant met zijde 4. De oppervlakte wordt zestien keer zo groot.', 204, [
  ['Teken de concentratie [A] als de zijde van een vierkant. Bij orde 2 is de snelheid de oppervlakte: zijde × zijde.', vierkant(1, 'snelheid: 1 × 1 = 1')],
  ['Maak [A] vier keer zo groot. Beide zijden gaan keer 4, dus de snelheid gaat keer 4 × 4 = 16.', vierkant(4, 'snelheid: 4 × 4 = 16')]
]);

/* Een strook papier: elke halfwaardetijd blijft de helft over. */
const strook = (n, u, tijd) => ({ ...rij(4, i => ['s' + i, i < n ? blok(20 + 320 / 2 ** i / 2, 32 + 36 * i, 320 / 2 ** i, 26, 1, (.8 / 2 ** i).toFixed(2).replace('.', ',')) : null]), u: T(180, 192, u) });
const schoon = o => Object.fromEntries(Object.entries(o).filter(([, v]) => v));
teken('rh-strook', 'Een strook wordt elke 3,5 seconde gehalveerd: van 0,80 naar 0,40, 0,20 en 0,10.', 202, [
  ['De strook is de beginconcentratie: 0,80 mol/L. De halfwaardetijd is 3,5 s.', schoon(strook(1, 't = 0'))],
  ['Na 3,5 s is de helft over: 0,40.', schoon(strook(2, 't = 3,5 s'))],
  ['Weer 3,5 s later is de helft van dát stuk over: 0,20. Dus niet nul.', schoon(strook(3, 't = 7,0 s'))],
  ['En daarna 0,10. De strook begint steeds kleiner, maar halveren duurt elke keer even lang.', schoon(strook(4, 't = 10,5 s'))]
]);

/* H₂ + I₂ → 2 HI: elk I-atoom krijgt een H-atoom. Drie keer I₂ weg geeft zes HI. */
const paar = i => 62 + 118 * i, HI = (n, u) => ({ ...rij(3, i => ['ia' + i, bol(paar(i) - (i < n ? 32 : 14), 64, 15, '#b48ad8', 'I')]), ...rij(3, i => ['ib' + i, bol(paar(i) + (i < n ? 20 : 14), 64, 15, '#b48ad8', 'I')]),
  ...rij(3, i => ['ha' + i, i < n ? bol(paar(i) - 11, 64, 10, 'wit', 'H', { m: 14 }) : bol(paar(i) - 9, 114, 10, 'wit', 'H', { m: 14 })]), ...rij(3, i => ['hb' + i, i < n ? bol(paar(i) + 41, 64, 10, 'wit', 'H', { m: 14 }) : bol(paar(i) + 9, 114, 10, 'wit', 'H', { m: 14 })]), u: T(180, 172, u) });
teken('rh-twee', 'Drie moleculen I₂ en drie moleculen H₂ worden samen zes moleculen HI.', 186, [
  ['Er zijn 3 moleculen I₂ (boven) en 3 moleculen H₂ (onder).', HI(0, '3 I₂ en 3 H₂')],
  ['Eén I₂ reageert. Daarvoor komen er twee HI in de plaats.', HI(1, 'I₂: 1 minder · HI: 2 meer')],
  ['Alle drie zijn weg: 3 I₂ minder en 6 HI meer. In dezelfde tijd verandert het aantal HI dus twee keer zo veel.', HI(3, 'I₂: 3 minder · HI: 6 meer')]
]);

/* Winst bij 10 graden erbij: vaker botsen tegenover een groter deel effectief (hier verdubbeld, als voorbeeld). 100% = 80 px. */
const staven = (a, b, ta, tb) => ({ grond: ['lijn', 40, 184, { dx: 280, dy: 0, d: 3 }], a: blok(110, 184 - a * .4, 70, a * .8, 4), b: blok(250, 184 - b * .4, 70, b * .8, 1), la: T(110, 206, 'botsingen', 16), lb: T(250, 206, 'deel met genoeg energie', 14), ta: T(110, 174 - a * .8, ta), tb: T(250, 174 - b * .8, tb) });
teken('rh-winst', 'Twee staven. Bij tien graden erbij groeit het aantal botsingen nauwelijks, het deel met genoeg energie verdubbelt in dit voorbeeld.', 216, [
  ['Bij 298 K zetten we allebei op 100%.', staven(100, 100, '100%', '100%')],
  ['Bij 308 K zijn er maar een klein beetje meer botsingen: ongeveer 102%.', staven(101.7, 100, '102%', '100%')],
  ['Het deel met genoeg energie groeit veel harder. In dit voorbeeld verdubbelt het.', staven(101.7, 200, '102%', '200%')]
]);

export const HULP = {
  'rh-wat': { geen: 'definitie; de volgende stap rekent met de eenheid' },
  'rh-gemiddeld': {
    snap: `<p>Waar komt dat minteken vandaan? Δ is altijd <b>eind − begin</b>. Raakt een stof op, dan is dat negatief. Een snelheid noem je positief, dus je draait het teken om. Vergelijk het met een accu.</p><div data-uh-anim="rh-accu"></div>
<p>Met een concentratie: [A] daalt van 0,90 naar 0,60 mol L⁻¹ in 120 s. Dan is Δ[A] = −0,30 en s = 0,30 : 120 = 2,5·10⁻³ mol L⁻¹ s⁻¹.</p>`,
    meer: `<p>De snelheid hangt ervan af <b>welke stof</b> je volgt. In H₂ + I₂ → 2 HI ontstaan er twee HI voor elke I₂ die verdwijnt. [HI] stijgt dus twee keer zo snel als [I₂] daalt. Zet daarom altijd bij je antwoord om welke stof het gaat.</p><div data-uh-anim="rh-twee"></div>
<p>Wil je één getal voor de hele reactie, deel dan door de coëfficiënt: s = −Δ[I₂]/Δt = ½ · Δ[HI]/Δt.</p>`
  },
  'rh-neemt-af': {
    snap: `<p>De deeltjes gaan niet langzamer bewegen. Er zijn er alleen <b>minder</b>, dus ze komen elkaar minder vaak tegen. Dat ken je van eieren zoeken.</p><div data-uh-anim="rh-eieren"></div>
<p>In het echt daalt het aantal niet bij elke reactie zo mooi met de helft. Dat de snelheid afneemt, zie je wel bijna altijd.</p>`,
    meer: `<p>Hoe kom je van een gemiddelde snelheid naar de snelheid op <b>één moment</b>? Je maakt het tijdvak steeds korter.</p><div data-uh-anim="rh-raaklijn"></div>
<p>Kies de twee punten op de raaklijn ver uit elkaar. Dan telt een kleine afleesfout minder mee.</p>`
  },
  'rh-botsen': {
    meer: `<p>Genoeg energie is niet altijd genoeg. De moleculen moeten elkaar ook in de goede <b>stand</b> raken. Vergelijk het met een sleutel.</p><div data-uh-anim="rh-sleutel"></div>
<p>Hoe ingewikkelder een molecuul, hoe kleiner de kans op de goede stand. In het vat van dit lab telt alleen de energie mee. Dat is een vereenvoudiging.</p>`
  },
  'rh-ea': { voorkennis: [{ naar: 'index.html', tekst: 'Reactiesnelheid', waarom: 'Daar zie je eerst welke dingen een reactie sneller maken.' }],
    snap: `<p>De activeringsenergie is een <b>grens</b> en geen voorraad die op raakt. Elke botsing heeft zijn eigen energie. Die is hoog genoeg of niet. Vergelijk het met ballen en een hek.</p><div data-uh-anim="rh-hek"></div>
<p>In de grafiek is Eₐ de verticale lijn. Alles rechts daarvan komt over het hek.</p>`
  },
  'rh-conc': { geen: 'één duidelijke regel; het vat laat het verschil zien' },
  'rh-temp': {
    snap: `<p>Een hogere temperatuur doet twee dingen: de deeltjes botsen vaker én harder. Het tweede telt het meest. Kijk wat er met het <b>deel</b> gebeurt dat over het hek komt.</p><div data-uh-anim="rh-warm"></div>`,
    meer: `<p>Hoeveel scheelt dat? Verwarm een gas van 298 naar 308 K. De gemiddelde snelheid van de moleculen gaat met √(308 : 298) = 1,017 omhoog. Dat is nog geen <b>2%</b>. Zoveel vaker botsen ze ongeveer.</p>
<p>Toch gaan veel reacties bij 10 graden erbij zo’n <b>twee tot drie keer</b> zo snel. Die winst komt dus bijna helemaal van het grotere deel met genoeg energie.</p><div data-uh-anim="rh-winst"></div>`
  },
  'rh-kat': {
    snap: `<p>Een katalysator geeft de deeltjes <b>geen extra energie</b>. Hij verlaagt de grens. Vergelijk de twee manieren om meer ballen over het hek te krijgen: harder gooien (verwarmen) of het hek lager maken (katalysator).</p><div data-uh-anim="rh-laag"></div>`
  },
  'rh-verdeling': {
    snap: `<p>Snijd je een korrel in stukken, dan komt er geen zink bij. Er komt wel <b>oppervlak</b> bij: elke snede geeft twee nieuwe vlakken.</p><div data-uh-anim="rh-oppervlak"></div>
<p>Worden de ribben half zo lang, dan wordt het totale oppervlak twee keer zo groot. In fijn poeder is dat heel vaak achter elkaar gebeurd.</p>`
  },
  'rh-orde': {
    snap: `<p>De orde vertelt hoe <b>sterk</b> de snelheid op een concentratie reageert. Verander in een proef één concentratie en kijk wat s doet. Bij vier keer zoveel A:</p>
<div class="tabelvak"><table><tr><th>s wordt</th><th>want</th><th>orde in A</th></tr><tr><td>1 ×</td><td>4⁰ = 1</td><td>0</td></tr><tr><td>4 ×</td><td>4¹ = 4</td><td>1</td></tr><tr><td>16 ×</td><td>4² = 16</td><td>2</td></tr></table></div>
<p>Orde 2 kun je tekenen als een vierkant:</p><div data-uh-anim="rh-vierkant"></div>`
  },
  'rh-half': {
    snap: `<p>Na twee halfwaardetijden is niet alles op. Je neemt steeds de helft van <b>wat er nog is</b>. Een voorbeeld met k = 0,20 s⁻¹: t½ = 0,693 : 0,20 = 3,5 s.</p><div data-uh-anim="rh-strook"></div>`
  },
  'rh-arrhenius': {
    snap: `<p>Twee dingen gaan vaak mis: Eₐ moet in <b>joule</b> per mol en T in <b>kelvin</b>. Een voorbeeld met Eₐ = 60 kJ mol⁻¹, van 290 naar 300 K:</p>
<ol><li>Eₐ/R = 60 000 : 8,314 = 7217 K</li><li>1/300 − 1/290 = −1,149·10⁻⁴ K⁻¹</li><li>ln(k₂/k₁) = −7217 × −1,149·10⁻⁴ = 0,830</li><li>k₂/k₁ = e^0,830 = 2,3</li></ol>
<p>Controleer het teken: bij een hogere temperatuur moet k₂ groter zijn dan k₁. Komt er een getal onder 1 uit, dan heb je T₁ en T₂ verwisseld.</p>`
  },
  vervolg: [
    { naar: '../evenwicht/index.html', tekst: 'Chemisch evenwicht', waarom: 'Daar gaan twee reacties tegelijk, even snel in beide richtingen.' },
    { naar: '../enzymen/index.html', tekst: 'Enzymen', waarom: 'Daar zie je hoe katalysatoren in levende cellen werken.' },
    { naar: '../energie/index.html', tekst: 'Energie bij reacties', waarom: 'Daar reken je aan de energie die vrijkomt of nodig is.' }
  ]
};
