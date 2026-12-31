/* Leven en ordening — hulpteksten bij de uitlegstappen (LABSTIJL.md §7a). Sleutel = stap-ID uit REEKSEN in inhoud.js.
   `geen` = waarom een stap geen knop heeft. */
import '../../gedeeld/uitleghulp.js';
import '../hulpbeeld.js';
import { silSvg } from '../silhouet.js';

const H = globalThis.HulpBeeld || window.HulpBeeld, { INKT, VAK, ZACHT, ORANJE, GRIJS, WATER, klem, meng, tekst, vak, bol, lijn, pijl } = H;
const A = naam => `<div data-uh-anim="${naam}"></div>`, GROND = '#c9ad86';

/* Ordenen is iets wat je zelf ook doet: schoenen in een winkel. Hier vormen in twee bakken. */
const VORM = [[40, 'r', ORANJE], [95, 'v', WATER], [150, 'r', WATER], [205, 'v', ORANJE], [260, 'r', ORANJE], [315, 'v', WATER]];
H.maak('or-sorteer', { naam: 'Zes blokjes en rondjes worden in twee groepen verdeeld', h: 200, teksten: ['Zes dingen liggen door elkaar.', 'Je kiest één kenmerk: rond of hoekig. Nu heb je twee groepen.', 'Binnen een groep kun je verder verdelen, bijvoorbeeld op kleur.'], teken: p => {
  const a = klem(p), b = klem(p - 1), R = [0, 2, 4], V = [1, 3, 5], op2 = { 0: 0, 4: 1, 2: 2.4, 3: 0, 1: 1.4, 5: 2.4 };
  return vak(14, 118, 156, 68, '#fff', { r: 10 }) + vak(190, 118, 156, 68, '#fff', { r: 10 }) + VORM.map(([x, s, k], i) => { const g = s === 'r' ? R : V, j = g.indexOf(i), x0 = s === 'r' ? 44 : 220, xa = x0 + j * 48, xb = x0 + op2[i] * 40, X = meng(meng(x, xa, a), xb, b), Y = meng(46, 152, a); return s === 'r' ? bol(X, Y, 16, k) : vak(X - 15, Y - 15, 30, 30, k); }).join('') + tekst(92, 110, 'rond', { px: 15, v: a }) + tekst(268, 110, 'hoekig', { px: 15, v: a }); } });
/* De schimmel is vooral draad, de paddenstoel komt later. */
H.maak('or-zwam', { naam: 'Schimmeldraden groeien onder de grond en maken een paddenstoel', h: 210, teksten: ['Een spore valt op de grond.', 'Er groeien dunne draden onder de grond.', 'Bij vochtig weer groeit er een paddenstoel omhoog.', 'De paddenstoel laat sporen vallen.'], teken: p => {
  const d = klem(p), z = klem(p - 1), s = klem(p - 2);
  return `<rect x="0" y="120" width="360" height="90" fill="${GROND}"/>` + [[-70, 40], [-40, 66], [0, 74], [44, 62], [80, 36], [-100, 60], [104, 64]].map(([x, y]) => lijn(`M180 124Q${180 + x * .4 * d} ${124 + y * .9 * d} ${180 + x * d} ${124 + y * d}`, '#fff', 3)).join('') + (z > 0 ? vak(172, 122 - 52 * z, 16, 52 * z, '#fff') + `<path d="M${180 - 40 * z} ${122 - 50 * z}Q180 ${122 - 112 * z} ${180 + 40 * z} ${122 - 50 * z}Z" fill="${ORANJE}" stroke="${INKT}" stroke-width="1.5"/>` : bol(180, 118, 4, INKT)) + (s > 0 ? [-30, -14, 6, 22, 36].map((x, i) => bol(180 + x * (1 + s), 78 + s * (26 + i * 3), 3, INKT)).join('') : ''); } });
/* Zelf warm blijven of meeveranderen. */
H.maak('or-warm', { naam: 'Een kat en een hagedis op een koude en een warme dag', h: 210, teksten: ['Koude ochtend, 10 °C. De kat is 38 °C, de hagedis 10 °C.', 'Het wordt warmer. De hagedis warmt mee op. De kat blijft 38 °C.'], teken: p => {
  const T = meng(10, 30, p), m = (x, t, k) => { const h = t * 2.6; return vak(x, 56, 18, 118, '#fff', { r: 9 }) + vak(x + 3, 171 - h, 12, h, k, { r: 5 }) + tekst(x + 9, 46, `${Math.round(t)} °C`, { px: 16 }); };
  return silSvg('kat', 74, 172, 70, { kleur: INKT, breed: 92 }) + m(136, 38, ORANJE) + silSvg('hagedis', 246, 172, 62, { kleur: VAK, breed: 104 }) + m(312, T, WATER) + tekst(180, 198, `buiten: ${Math.round(T)} °C`, { px: 15 }); } });
/* Van ei naar kikker. */
H.maak('or-kikker', { naam: 'Van ei naar kikkervisje naar kikker', h: 200, teksten: ['Een ei in het water. Er zit geen schaal om.', 'Er komt een kikkervisje uit. Dat ademt met kieuwen.', 'Het krijgt poten en longen. De kikker kan nu aan land.'], teken: p => {
  const a = klem(p), b = klem(p - 1), kant = 210;
  return `<rect x="0" y="80" width="${kant}" height="120" fill="${WATER}"/><path d="M${kant} 80H360V200H${kant - 30}Z" fill="${GROND}"/>` + (a < 1 ? bol(60, 140, 18, '#fff') + bol(60, 140, 7, INKT) : '') + (a > 0 && b < 1 ? `<g opacity="${(a * (1 - b)).toFixed(2)}">` + bol(120 + 20 * b, 140, 13, INKT) + lijn(`M${110 + 20 * b} 140Q${88 + 20 * b} 126 ${70 + 20 * b} 142`, INKT, 7) + '</g>' : '') + (b > 0 ? silSvg('kikker', 285, 84, 56, { kleur: VAK, breed: 100, v: b }) : ''); } });
/* Vervellen. */
H.maak('or-pantser', { naam: 'Een krab krijgt een groter pantser', h: 190, teksten: ['De krab groeit. Zijn harde pantser groeit niet mee.', 'Het oude pantser barst. De krab kruipt eruit.', 'Het nieuwe pantser is groter en wordt hard.'], teken: p => {
  const a = klem(p), b = klem(p - 1);
  return silSvg('krab', 110, 140, 70, { kleur: a > .3 ? GRIJS : ORANJE, breed: 130 }) + (a > .3 ? silSvg('krab', meng(110, 250, a), 146, meng(70, 92, b), { kleur: ORANJE, breed: 170 }) + tekst(80, 172, 'oud pantser', { px: 15, v: klem(a * 2 - 1) }) : '') + (b > 0 ? tekst(256, 176, 'nieuw pantser', { px: 15, v: b }) : ''); } });
/* Groepen in groepen: een adres. */
H.maak('or-adres', { naam: 'Dozen in elkaar, van rijk naar soort', h: 210, teksten: ['Een rijk is de grootste doos.', 'Daarin zit een kleinere doos: de klasse.', 'Daarin zit weer een kleinere: de familie.', 'In de kleinste doos zit één soort.'], teken: p =>
  [['rijk: dieren', 10, '#fff', 0], ['klasse: zoogdieren', 45, ZACHT, 1], ['familie: katachtigen', 80, '#fff', 2], ['', 115, ORANJE, 3]].map(([n, d, k, i]) => { const v = klem(p - i + 1); return v ? `<g opacity="${v.toFixed(2)}">` + vak(d, d * .9, 360 - 2 * d, 200 - d * .9, k, { r: 8 }) + (n ? tekst(180, d * .9 + 22, n, { px: 15 }) : silSvg('leeuw', 180, 190, 62, { kleur: INKT, breed: 110 }) + tekst(180, 126, 'leeuw', { px: 15 })) + '</g>' : ''; }).join('') });
/* Zoeken door steeds te halveren. */
H.maak('or-raad', { naam: 'Met elke vraag blijven er minder dieren over', h: 190, teksten: ['Vier dieren. Welk dier zoek je?', 'Heeft het een wervelkolom? Ja. Er blijven er twee over.', 'Heeft het veren? Ja. Het is de merel.'], teken: p => ['merel', 'kikker', 'spin', 'slak'].map((n, i) => silSvg(n, 50 + i * 87, 126, 56, { kleur: i === 0 && p > 1.7 ? VAK : INKT, breed: 74, v: i > 1 ? 1 - .85 * klem(p) : i === 1 ? 1 - .85 * klem(p - 1) : 1 })).join('') + (p > 1.7 ? lijn('M34 156L46 168L68 142', VAK, 6) : '') + tekst(180, 34, p < .3 ? '' : p < 1.3 ? 'wervelkolom?' : 'veren?', { px: 18 }) });

const CEL = { naar: '../cellen/cellenlab.html', tekst: 'Cellen', waarom: 'Daar zie je wat er in een cel zit: celkern, celwand en bladgroenkorrels.' };
export const HULP = {
  'ln-organisme': { snap: '<p>Denk aan een kat, een boom en jijzelf. Jullie lijken niet op elkaar. Toch doen jullie allemaal hetzelfde: eten of voeding maken, ademen, groeien en reageren.</p><p>Wie dat allemaal zelf doet, leeft. Dat noem je een <b>organisme</b>.</p>' },
  'ln-stof': { snap: '<p>Denk aan een keuken. Er komt eten binnen, je maakt er iets van en het afval gaat weg.</p><p>Je lichaam doet dat ook. Je eet en ademt in. Je gebruikt de stoffen. Wat je niet nodig hebt, plas, zweet of adem je uit. Dat geheel is <b>stofwisseling</b>.</p>', meer: '<p>Poep telt bij biologen bijna niet mee als uitscheiding. Het meeste daarvan is eten dat nooit in je bloed is gekomen. Uitscheiden is het kwijtraken van stoffen die in je lichaam zijn ontstaan, zoals koolstofdioxide.</p>' },
  'ln-groei': { snap: '<p>Een baby wordt een kind. Het wordt langer en zwaarder: dat is <b>groei</b>.</p><p>In de puberteit verandert ook hoe je lichaam eruitziet en werkt. Dat is <b>ontwikkeling</b>. Vaak gebeurt het tegelijk.</p>' },
  'ln-voort': { geen: 'de animatie laat zien wat het woord betekent; het lab Voortplanting gaat verder' },
  'ln-prikkel': { snap: '<p>Raak je iets heets aan, dan trek je je hand weg. De hitte is de <b>prikkel</b>. Het wegtrekken is de <b>reactie</b>.</p><p>Een plant reageert ook, maar langzaam. Zijn stengel groeit naar het licht toe.</p>', meer: '<p>Sommige planten zijn snel. De bladeren van een venusvliegenvanger klappen binnen een seconde dicht als een vlieg de haartjes raakt.</p>' },
  'ln-dood': { snap: '<p>Stel jezelf één vraag: heeft het ooit geleefd?</p><ul><li>Ja, en nu niet meer: <b>dood</b>. Zoals een plank, een schelp of een leren schoen.</li><li>Nee, nooit: <b>levenloos</b>. Zoals een steen of een glas.</li></ul>' },
  'ln-levenloos': { snap: '<p>Vuur lijkt te leven: het beweegt en wordt groter. Maar kijk naar de hele lijst.</p><p>Vuur heeft geen cellen. Het merkt ook geen gevaar op. Een organisme heeft <b>alle</b> levenskenmerken, niet een paar.</p>' },
  'ri-ordenen': { snap: A('or-sorteer') + '<p>In een supermarkt staan alle dranken bij elkaar. Zo vind je ze snel terug. Biologen doen dat met levende wezens. Ze letten op kenmerken en maken groepen.</p>' },
  'ri-cel': { snap: '<p>Een cel is het kleinste bouwsteentje dat leeft.</p><ul><li><b>celkern</b>: hierin zit het DNA;</li><li><b>celwand</b>: een stevige laag aan de buitenkant;</li><li><b>bladgroenkorrel</b>: een groen korreltje dat suiker maakt met licht.</li></ul>', voorkennis: [CEL] },
  'ri-bacterie': { snap: '<p>Een bacterie heeft wel DNA, maar dat ligt los in de cel. Er zit geen celkern omheen.</p><p>Kom je dus een cel zonder celkern tegen? Dan is het een bacterie.</p>', meer: '<p>Er bestaan ook eencelligen met een celkern, zoals het pantoffeldiertje. Biologen geven die vaak een eigen groep. In dit lab laten we ze weg.</p>' },
  'ri-bacfoto': { geen: 'een foto met één feit' },
  'ri-schimmel': { snap: '<p>Schimmel op brood is wit of blauw, niet bladgroen. Hij kan met licht geen suiker maken.</p><p>Hij leeft van het brood zelf. Hij laat sappen los die het brood verteren en neemt de voedingsstoffen op.</p>' },
  'ri-zwam': { snap: A('or-zwam') + '<p>Vergelijk het met een appelboom. De paddenstoel is als de appel: een deel dat zorgt voor nakomelingen. De rest van de schimmel zit verstopt.</p>' },
  'ri-plant': { snap: '<p>Kijk naar twee dingen: de cellen hebben een stevige celwand, en in de groene delen zitten bladgroenkorrels.</p><p>Een wortel is niet groen. Toch hoort hij bij de plant, want de bladeren boven de grond zijn dat wel.</p>' },
  'ri-dier': { snap: '<p>Het rijtje voor een dier: celkern ja, celwand nee, bladgroen nee.</p><p>Zonder celwand is een cel zacht en buigzaam. Een dier kan met zijn spieren bewegen en op zoek gaan naar voedsel.</p>' },
  'ri-anemoon': { geen: 'een foto met één voorbeeld' },
  'gw-wervel': { snap: '<p>Voel met je hand midden op je rug. De bobbeltjes zijn je <b>wervels</b>. Samen vormen ze je wervelkolom.</p><p>Een vis, een kikker en een slang hebben die ook. Een spin of een worm niet.</p>' },
  'gw-zoog': { snap: '<p>Het woord zegt het al: de jongen <b>zuigen</b> melk bij hun moeder.</p><p>Let niet op waar het dier leeft. Een dolfijn zwemt en een vleermuis vliegt. Toch krijgen hun jongen melk.</p>', meer: '<p>Er zijn zoogdieren die eieren leggen: het vogelbekdier en de mierenegel. Hun jongen drinken daarna wel melk. Daarom horen ze toch bij de zoogdieren.</p>' },
  'gw-vogel': { snap: '<p>Vliegen is geen goed kenmerk. Een vleermuis en een vlinder vliegen ook, en een pinguïn kan het juist niet.</p><p>Kijk naar <b>veren</b>. Alleen vogels die nu leven hebben die.</p>' },
  'gw-reptiel': { snap: '<p>Een salamander en een hagedis lijken op elkaar. Voel je aan de huid, dan merk je het verschil.</p><ul><li>Hagedis: droog, met schubben. Een reptiel.</li><li>Salamander: vochtig en glad. Een amfibie.</li></ul>' },
  'gw-amfibie': { snap: A('or-kikker') + '<p>Amfibie betekent: leeft op twee manieren. Eerst in het water, later ook op het land.</p>' },
  'gw-vis': { snap: '<p>Een vis haalt zuurstof uit het water met zijn <b>kieuwen</b>. Een dolfijn kan dat niet. Die komt boven om adem te halen.</p><p>Zo weet je het verschil, ook al lijken ze op elkaar.</p>' },
  'gw-temp': { snap: A('or-warm') + '<p>Daarom ligt een hagedis graag op een warme steen. Een kat maakt zelf warmte met haar eten.</p>' },
  'gw-hazelworm': { geen: 'een foto met één voorbeeld' },
  'ow-zonder': { snap: '<p>Van elke honderd diersoorten hebben er meer dan negentig geen wervelkolom. Het zijn vaak kleine dieren.</p><p>Soms zit er wel iets hards aan de buitenkant, zoals bij een krab of een slak.</p>' },
  'ow-geleed': { snap: A('or-pantser') + '<p>Vergelijk het met het harnas van een ridder: stevig aan de buitenkant, met scharnieren bij de knieën.</p>' },
  'ow-poten': { snap: '<p>Tel de poten en je weet de groep:</p><ul><li>6 poten: insect, zoals een bij;</li><li>8 poten: spinachtige, zoals een spin;</li><li>10 poten: kreeftachtige, zoals een krab.</li></ul><p>Hebben ze er veel meer? Dan is het een duizendpoot of een miljoenpoot.</p>', meer: '<p>Niet elke kreeftachtige heeft tien poten. Een pissebed heeft er veertien. Bij krabben, kreeften en garnalen klopt het wel.</p>' },
  'ow-week': { snap: '<p>Een slak en een regenworm hebben allebei een zacht lijf. Kijk goed: de regenworm bestaat uit ringen, de slak niet.</p><p>Een octopus heeft geen schelp. Toch is hij een weekdier, net als de slak.</p>' },
  'ow-zeester': { geen: 'de foto laat het kenmerk zien' },
  'ow-netel': { geen: 'korte stap met één kenmerk; het beeld laat de tentakels zien' },
  'so-soort': { snap: '<p>Een poedel en een herder zien er heel anders uit. Toch kunnen ze samen puppy’s krijgen. En die puppy’s kunnen later zelf ook puppy’s krijgen.</p><p>Daarom horen alle honden bij één soort. Poedel en herder zijn <b>rassen</b>.</p>' },
  'so-muildier': { snap: '<p>Je moet twee vragen stellen:</p><ol><li>Krijgen ze samen een jong? Bij paard en ezel: ja.</li><li>Kan dat jong zelf ook jongen krijgen? Bijna nooit.</li></ol><p>Pas als het antwoord twee keer ja is, horen ze bij dezelfde soort.</p>', meer: '<p>De regel met vruchtbare jongen werkt niet altijd. Bacteriën planten zich voort door te delen. En van uitgestorven dieren kun je het niet meer nagaan. Dan kijken biologen naar bouw en DNA.</p>' },
  'so-naam': { snap: '<p>Het lijkt op je eigen naam, maar dan omgekeerd. Eerst de ‘achternaam’, die deel je met je familie. Daarna de ‘voornaam’, die is van jou.</p><p><i>Turdus</i> delen veel lijsters. <i>Turdus merula</i> is alleen de merel.</p>' },
  'so-koolmees': { geen: 'de stap geeft zelf een voorbeeld' },
  'so-rang': { snap: A('or-adres') + '<p>Het lijkt op een adres: land, plaats, straat, huisnummer. Elke stap maakt de groep kleiner.</p>' },
  'so-verwant': { snap: '<p>Met je broer of zus deel je je ouders. Met je neef of nicht deel je alleen je opa en oma. Met je broer of zus ben je dus nauwer verwant.</p><p>Zo is het ook bij dieren. Hoe verder ze in het rijtje gelijk zijn, hoe nauwer verwant.</p>' },
  'so-zoek': { snap: A('or-raad') + '<p>Het werkt als het spelletje <i>Wie is het?</i> Met elke vraag vallen er dieren af. Aan het eind blijft er één over.</p>' },
  vervolg: [{ naar: '../evolutie/index.html', tekst: 'Evolutie', waarom: 'Daar zie je hoe nieuwe soorten ontstaan en waarom soorten verwant zijn.' }, { naar: '../ecosysteemlab.html', tekst: 'Ecosystemen', waarom: 'Daar zie je hoe planten, dieren, schimmels en bacteriën van elkaar leven.' }]
};
