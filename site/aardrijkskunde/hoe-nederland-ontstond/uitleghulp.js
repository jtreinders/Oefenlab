// Hulpknoppen bij x (LABSTIJL §7a). snap = Ik snap het nog niet, meer = Leg me meer uit, geen = waarom er geen knop is.
import '../../gedeeld/uitleghulp.js';
import { veen } from './veen.js';
import { stuwwal } from './stuwwal.js';
import { BEELDSPRAAK } from './beeldspraak.js';
Object.assign(window.UitlegHulp.animaties, BEELDSPRAAK);
const A = window.UitlegHulp.animaties, doek = s => `<svg viewBox="0 0 900 430">${s}</svg>`, anim = n => `<div data-uh-anim="${n}"></div>`;
A['nl-stuwwal'] = { duur: 12000, fasen: 4, naam: 'Landijs duwt vlakke lagen scheef en smelt weg', teken: t => ({ svg: doek(stuwwal(t, t * 12)), tekst: t < .1 ? 'De lagen in de grond liggen vlak.' : t < .62 ? 'Het ijs komt van links en duwt de lagen omhoog.' : t < .95 ? 'Het ijs smelt. De heuvel blijft staan.' : 'Een stuwwal, met scheve lagen.' }) };
A['nl-veen'] = { duur: 13000, fasen: 3, naam: 'Veen dat droog valt, wordt dunner', teken: t => { const k = t < .3 ? 0 : t < .65 ? 1 : 2; return { svg: doek(veen(k, [100, 88, 51][k], t * 13)), tekst: ['Nat veen: geen lucht erbij, de plantenresten blijven heel.', 'Een sloot verlaagt het water. In de droge laag verteert het veen.', 'Eeuwen later: het land is gezakt, het huis op palen niet.'][k] }; } };

export const HULP = {
  stuwwal: { snap: `<p>Duw met je hand een tafelkleed naar één kant. Er komen plooien omhoog vóór je hand. Haal je je hand weg, dan blijven de plooien staan. Het ijs is de hand, de grond is het kleed.</p>${anim('nl-stuwwal')}` },
  zwerfstenen: { geen: `Duidelijke stap met één oorzaak.` },
  wind: { snap: `<p>Landijs en ijstijd is niet hetzelfde. In een ijstijd is het overal koud, maar het ijs ligt niet overal. In de laatste ijstijd was Nederland een koude, kale vlakte <b>zonder</b> landijs. Er stonden bijna geen planten om het zand vast te houden.</p>` },
  groter: { snap: `<p>Al het water op aarde samen verandert bijna niet. Ligt er veel water als ijs op het land, dan is er minder over voor de zee. Smelt het ijs, dan loopt de zee weer vol.</p>${anim('nl-verdeel')}`, meer: `<p>Tijdens het koudste deel van de laatste ijstijd stond de zee ongeveer 120 meter lager dan nu. Het ijs dat op zee <b>drijft</b>, telt hierbij niet mee. Dat duwt al evenveel water weg als het zelf bevat. Alleen ijs dat op het land ligt, laat de zee stijgen als het smelt.</p>` },
  zee: { geen: `De stap ervoor legt het verband tussen ijs en zeespiegel al uit.` },
  strandwal: { snap: `<p>Drie stappen achter elkaar:</p><ol><li>De golven leggen een richel van zand neer.</li><li>Erachter kan het water moeilijk weg. Het wordt moeras.</li><li>Dode planten vallen in het water. Daar is bijna geen zuurstof, dus ze rotten niet weg. Dat is veen.</li></ol>${anim('nl-drie')}` },
  veen: { snap: `<p>Klei en zand worden door water of wind <b>gebracht</b>. Veen niet: dat <b>groeit</b> op de plek zelf, ongeveer een millimeter per jaar. Een laag van een meter dik is dus ongeveer duizend jaar oud.</p>` },
  terp: { geen: `Duidelijke stap met foto en reden.` },
  rivierland: { voorkennis: [{ naar: '../van-berg-tot-zandkorrel/index.html', tekst: 'Van berg tot zandkorrel', waarom: 'Daar zie je waarom zware korrels eerder zakken dan lichte.' }], snap: `<p>Zodra het water buiten de rivier komt, gaat het langzamer stromen. Zware korrels zakken dan als eerste, dus vlak naast de rivier. Dat zijn zandkorrels. De lichte klei drijft nog mee en zakt pas ver weg, waar het water stilstaat.</p>${anim('nl-oever')}`, meer: `<p>Klei klinkt meer in dan zand: hij wordt dunner als hij droogt. Verlegt de rivier haar loop, dan blijft de oude zandige bedding over. De klei ernaast zakt. De oude bedding ligt dan ineens het hoogst in het landschap. Zo’n verhoging heet een <b>stroomrug</b>. Veel oude dorpen en wegen liggen erop.</p>` },
  dijken: { snap: `<p>Denk aan een natte spons. Knijp je het water eruit, dan wordt hij dunner. Zo werkt het ook met veen. Een sloot haalt het water weg, het land zakt, en daardoor is een dijk nog harder nodig.</p>${anim('nl-knijpen')}` },
  bodemdaling: { snap: `<p>Dit gaat rond in een cirkel: water lager → veen droog → veen verteert → land zakt → land weer te nat → water nog lager.</p>${anim('nl-veen')}`, meer: `<p>Er zijn manieren om het zakken af te remmen. Boeren kunnen buizen in de grond leggen waar in de zomer slootwater ín stroomt. Zo blijft het veen natter. Een andere keus is gewassen telen die natte grond verdragen, zoals lisdodde.</p><p>Het zakken stopt pas echt als het veen weer helemaal nat is.</p>` },
  turf: { geen: `Duidelijke stap; het begrip veen is al uitgelegd.` },
  "water-land": { snap: `<p>Drie woorden die op elkaar lijken:</p><ul><li><b>Polder:</b> een gebied met een dijk eromheen, waar mensen het waterpeil regelen.</li><li><b>Droogmakerij:</b> een polder die eerst een meer of zee was.</li><li>Elke droogmakerij is dus een polder, maar niet elke polder is een droogmakerij.</li></ul>${anim('nl-polder')}` },
  "hoog-laag": { snap: `<p>Kijk naar twee dingen: hoogte én bodem. Hoog-Nederland ligt grotendeels boven de zee en is vooral gemaakt door ijs, wind en rivieren. Laag-Nederland ligt rond of onder de zeespiegel en is gemaakt door zee, rivieren en veengroei. Daarna hebben mensen het verder veranderd.</p>` },
  vervolg: [
    { naar: '../waterbouwlab/index.html', tekst: 'Sluizen, dijken en polders', waarom: 'Hoe houden we Laag-Nederland droog?' },
    { naar: '../hoogwater/index.html', tekst: 'Hoogwater', waarom: 'Kijk wat er gebeurt als een rivier te veel water krijgt.' }
  ]
};
