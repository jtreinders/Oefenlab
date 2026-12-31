/* Stoffen om je heen – stap voor stap. De beelden komen uit beeld.js, de gegevens uit kern.js. */
export const WALK = [
  {id: 'etiket', t: 'Lees het etiket', p: 'Op een verpakking staat een lijst met <b>ingrediënten</b>. Wat er het <b>meest</b> in zit, staat vooraan. Wat er het minst in zit, staat achteraan. Een stof waar mensen allergisch voor zijn, valt extra op. Hier staat melk in hoofdletters.',
    b: {scene: 'etiket', p: 'pudding'}, zie: 'Melk staat bovenaan. Daar zit het meest van in.'},
  {id: 'enummer', t: 'Wat zegt een E-nummer?', p: 'Een <b>E-nummer</b> is een code voor een hulpstof. De stof is onderzocht en in Europa toegelaten. Het nummer hoort bij een groep. <b>E100</b> tot E199 geeft kleur. <b>E200</b> tot E299 houdt eten langer goed. <b>E300</b> tot E399 beschermt tegen zuurstof of maakt zuur. <b>E400</b> tot E499 maakt vaak dik.',
    b: {scene: 'etiket', p: 'fris', e: 'E211'}, zie: 'E211 ligt tussen E200 en E299. Het is een conserveermiddel.'},
  {id: 'verven', t: 'Haar verven is een reactie', p: 'Bij blijvende haarverf gaan <b>kleine stoffen zonder kleur</b> je haar in. Daar reageren ze met <b>waterstofperoxide</b>. Er ontstaan <b>grote deeltjes met kleur</b>. Die kunnen niet meer naar buiten. Daarom spoelt de kleur er niet uit.',
    b: {scene: 'haar', soort: 'verf', s: 2}, zie: 'Steeds drie kleine deeltjes worden één groot deeltje.'},
  {id: 'permanent', t: 'Krullen met een permanent', p: 'Haar bestaat uit lange ketens. <b>Bruggen</b> houden die ketens op hun plek. De eerste vloeistof <b>verbreekt</b> de bruggen. Nu kan het haar de vorm van de roller aannemen. De tweede vloeistof maakt <b>nieuwe bruggen</b>. De krul zit vast.',
    b: {scene: 'haar', soort: 'perm', s: 3}, zie: 'De nieuwe bruggen zitten op een andere plek dan eerst.'},
  {id: 'cement', t: 'Cement wordt hard met water', p: 'Beton bestaat uit cement, water, zand en grind. Het wordt niet hard door drogen. Het cement <b>reageert met water</b>. Er groeien <b>kristallen</b> die in elkaar haken. Daarbij komt warmte vrij. Droogt beton te snel, dan stopt de reactie en blijft het zwak.',
    b: {scene: 'cement', d: 7, droog: false}, zie: 'Na een week heeft het meeste cement al gereageerd.'},
  {id: 'carbid', t: 'Carbid maakt een brandbaar gas', p: 'Carbid is <b>calciumcarbide</b>, CaC₂. Met water ontstaat <b>ethyn</b>, een zeer brandbaar gas. Het heet ook acetyleen. Vroeger brandde dit gas in fietslampen. Ook bij <b>carbidschieten</b> ontploft dit gas. Een beetje vocht is al genoeg voor de reactie. Bewaar carbid dus droog.',
    b: {scene: 'carbid', v: 6}, zie: 'Elke druppel water maakt nieuw gas. Dat brandt bovenaan.'},
  {id: 'scheiden', t: 'Afval scheiden', p: 'In afval zitten nog bruikbare stoffen. Je moet ze dan wel <b>apart</b> houden. Kijk van welke stof iets is gemaakt en of het schoon is. Een vette pizzadoos hoort bij het restafval. Een batterij is <b>klein chemisch afval</b>: er zitten stoffen in die slecht zijn voor het milieu.',
    b: {scene: 'afval', id: 'melkpak'}, zie: 'Een melkpak is een drankkarton. Dat hoort bij het pmd.'},
  {id: 'gft', t: 'Composteren en vergisten', p: 'Resten van planten en eten kunnen verteren. Bij <b>composteren</b> gebruiken schimmels en bacteriën zuurstof. Er ontstaat compost voor op het land. Bij <b>vergisten</b> is er geen zuurstof. Bacteriën maken dan <b>biogas</b>. Dat gas is een brandstof.',
    b: {scene: 'weg', id: 'vergisten'}, zie: 'Er gaat geen zuurstof in de tank. Er komt biogas uit.'},
  {id: 'rest', t: 'Verbranden of storten', p: 'Restafval gaat in Nederland meestal naar een <b>afvalenergiecentrale</b>. Het <b>verbranden</b> levert stroom en warmte op, maar ook CO₂. Bijna niets wordt nog <b>gestort</b>. Een stortplaats kost ruimte. In de berg ontstaat <b>methaan</b>, een sterk broeikasgas.',
    b: {scene: 'weg', id: 'verbranden'}, zie: 'Uit de as haal je nog metaal. De andere grondstoffen zijn weg.'},
  {id: 'voorraad', t: 'Grondstoffen raken op', p: 'Metalen en aardolie komen uit de grond. De voorraad groeit niet aan. Hij kan dus <b>opraken</b>. <b>Recycle</b> je de helft, dan heb je nog maar de helft nieuw nodig. De voorraad gaat dan <b>twee keer</b> zo lang mee. Minder gebruiken helpt ook.',
    b: {scene: 'voorraad', r: .5}, zie: 'Een voorraad voor 100 jaar gaat nu 200 jaar mee.'}
];
