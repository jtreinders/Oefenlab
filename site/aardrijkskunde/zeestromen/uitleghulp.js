// Hulpknoppen bij x (LABSTIJL §7a). snap = Ik snap het nog niet, meer = Leg me meer uit, geen = waarom er geen knop is.
import '../../gedeeld/uitleghulp.js';
import { bak } from './beeld.js';
import { dichtheid, OMGEVING } from './model.js';
import { BEELDSPRAAK } from './beeldspraak.js';
Object.assign(window.UitlegHulp.animaties, BEELDSPRAAK);
const anim = n => `<div data-uh-anim="${n}"></div>`, omg = dichtheid(OMGEVING.T, OMGEVING.S);
window.UitlegHulp.animaties['zee-zinken'] = { duur: 14000, fasen: 4, naam: 'Koud en zout water zinkt, zoet water drijft', teken: t => { const een = t < .5, [T, S] = een ? [-1, 35] : [8, 30], u = (een ? t : t - .5) * 14; return { svg: `<svg viewBox="0 0 900 430">${bak(T, S, OMGEVING, dichtheid(T, S) - omg, u, 0)}</svg>`, tekst: een ? 'Even zout, maar kouder dan de zee eromheen: het zinkt.' : 'Even warm, maar zoeter dan de zee eromheen: het drijft.' }; } };

export const HULP = {
  "nooit-stil": { geen: `Inleidende stap met film.` },
  wind: { voorkennis: [{ naar: '../weerlab/index.html', tekst: 'Weer en klimaat', waarom: 'Daar zie je hoe lucht stroomt en regen ontstaat.' }], snap: `<p>Blaas over een kop thee. Het bovenste laagje gaat met je adem mee. Aan de rand kan het niet verder en draait het opzij. In de oceaan zijn de werelddelen de rand van de kop.</p>${anim('zee-thee')}`, meer: `<p>De draaiing van de aarde laat alles wat ver reist afbuigen: op het noordelijk halfrond naar rechts, op het zuidelijk halfrond naar links. Dat heet het <b>corioliseffect</b>.</p><p>In een wasbak merk je dat niet. Daarvoor is de afstand veel te klein. Dat water op het zuidelijk halfrond andersom door het putje draait, is een fabel.</p>` },
  "warm-koud": { snap: `<p>Is een kamer van 18 graden warm? Kom je uit de sneeuw, dan wel. Kom je van een heet strand, dan niet. Het gaat om het verschil met de omgeving. Vraag bij een zeestroom dus: <b>komt het water van de evenaar of van de pool?</b></p>${anim('zee-kamer')}` },
  warmte: { snap: `<p>Water werkt als een kruik. Je vult hem met warmte, brengt hem naar een koude plek en daar geeft hij de warmte weer langzaam af. De zeestroom is het vervoer. De wind brengt de warmte het laatste stuk naar het land.</p>${anim('zee-kruik')}` },
  noorwegen: { snap: `<p>Je hebt <b>twee</b> dingen nodig: warm water én wind die ervandaan komt. Vergelijk het met een kachel. Zit je ernaast maar waait de warmte de andere kant op, dan merk je er weinig van.</p>${anim('zee-kachel')}`, meer: `<p>Vaak lees je dat West-Europa zijn zachte winters alleen aan de Golfstroom dankt. Dat is te simpel. De oceaan bewaart in de zomer ook warmte van de zon, en de westenwind brengt die in de winter naar ons. Ook de Rocky Mountains spelen mee: die buigen de luchtstroom boven Amerika en de oceaan af.</p>` },
  droog: { snap: `<p>Regen ontstaat meestal als vochtige lucht <b>stijgt</b>. Warme lucht stijgt, koude lucht blijft liggen. Boven koud zeewater is de onderste lucht koud. Die blijft dus laag. Er is water genoeg, maar het komt niet als regen naar beneden.</p>${anim('zee-lucht')}` },
  vis: { snap: `<p>Volg de voedselketen: voedingsstoffen → algen → kleine diertjes → vissen → zeevogels en mensen. Algen hebben licht nodig, dus ze leven bovenin. De voedingsstoffen zakken juist naar beneden. Alleen waar water omhoog komt, zijn ze allebei aanwezig.</p>${anim('zee-keten')}` },
  zinken: { voorkennis: [{ naar: '../../natuurkunde/dichtheid/index.html', tekst: 'Dichtheid', waarom: 'Daar zie je wat dichtheid is.' }], snap: `<p>Zwaar betekent hier: er zit meer massa in dezelfde liter. Dat heet een grotere <b>dichtheid</b>. Kou maakt water zwaarder, zout ook. Is het water zwaarder dan de zee eromheen, dan zakt het. Is het lichter, dan blijft het bovenop liggen.</p>${anim('zee-zinken')}`, meer: `<p>Waarom wordt het water daar extra zout? Als zeewater bevriest, komt er bijna geen zout in het ijs. Het zout blijft achter in het water eronder. Dat water wordt dus zouter en zwaarder.</p><p>Voor zeewater geldt niet dat het bij 4 graden het zwaarst is. Dat geldt voor zoet water. Zeewater wordt tot aan het vriespunt steeds zwaarder.</p>` },
  kringloop: { geen: `De film laat de hele kringloop zien.` },
  klimaat: { snap: `<p>Zie het zinken als de motor van een lopende band. Zinkt er minder water, dan loopt de band langzamer. Zoet smeltwater werkt als een laagje dat bovenop blijft drijven. Het zware water kan dan niet meer goed naar beneden.</p>${anim('zee-band')}` },
  vervolg: [
    { naar: '../klimaattop/index.html', tekst: 'Klimaattop', waarom: 'Daar onderhandel je zelf over het klimaat.' },
    { naar: '../zuid-amerika/index.html', tekst: 'Zuid-Amerika', waarom: 'Voor havo en vwo: daar zie je wat El Niño met een continent doet.' }
  ]
};
