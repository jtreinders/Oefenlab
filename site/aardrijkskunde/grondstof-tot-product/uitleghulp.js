// Hulpknoppen bij x (LABSTIJL §7a). snap = Ik snap het nog niet, meer = Leg me meer uit, geen = waarom er geen knop is.
import '../../gedeeld/uitleghulp.js';
import { zuiver, kringbeeld } from './beeld.js';
import { kring } from './model.js';
import { BEELDSPRAAK } from './beeldspraak.js';
Object.assign(window.UitlegHulp.animaties, BEELDSPRAAK);
const anim = n => `<div data-uh-anim="${n}"></div>`, A = window.UitlegHulp.animaties, doek = s => `<svg viewBox="0 0 900 430">${s}</svg>`;
A['stof-zuiver'] = { duur: 10000, fasen: 3, naam: 'Van kopererts naar zuiver koper', teken: t => ({ svg: doek(zuiver('koper', t * 10)), tekst: 'Van links naar rechts: steeds minder steen, steeds meer koper.' }) };
const LIJN = kring({ jaren: 3, inzamel: 0 }), ROND = kring({ jaren: 6, inzamel: 80 });
A['stof-kring'] = { duur: 14000, fasen: 2, naam: 'Een rechte lijn en een kring vergeleken', teken: t => { const r = t < .5; return { svg: doek(r ? kringbeeld(LIJN, 0, 3, t * 14) : kringbeeld(ROND, 80, 6, t * 14)), tekst: r ? 'Lineair: alles komt uit de mijn en alles gaat weg.' : 'Circulair: telefoons gaan langer mee en metaal komt terug. Er is veel minder uit de mijn nodig.' }; } };

export const HULP = {
  telefoon: { geen: `Inleidende stap.` },
  mijn: { voorkennis: [{ naar: '../../rekenen/procenten.html', tekst: 'Procenten', waarom: 'Daar oefen je wat een procent is.' }], snap: `<p>Erts is als deeg met een paar rozijnen. Je wilt de rozijnen, maar je moet al het deeg opgraven. De rest is afval. Hoe minder rozijnen, hoe groter de berg afval.</p>${anim('stof-rozijnen')}` },
  lithium: { geen: `Uit te proberen bij De route van een metaal.` },
  kobalt: { geen: `De stap beschrijft een situatie; de afweging staat erbij.` },
  raffineren: { snap: `<p>Winnen en raffineren zijn twee verschillende stappen. <b>Winnen</b> is het erts uit de grond halen. <b>Raffineren</b> is het metaal eruit halen en schoonmaken. Vergelijk het met suiker: de boer haalt de bieten van het land, de fabriek maakt er witte suiker van.</p>${anim('stof-zuiver')}`, meer: `<p>Wie raffineert, heeft macht in de keten. Alle mijnen, waar ook ter wereld, hebben die fabrieken nodig. China heeft hier tientallen jaren in geïnvesteerd. Het raffineren is ook vervuilend en kost veel energie. Dat is een reden waarom andere landen het lieten gaan.</p><p>De Europese Unie wil nu weer meer zelf raffineren en recyclen, om minder afhankelijk te zijn van één land.</p>` },
  keten: { snap: `<p>Voorbeeld met verzonnen bedragen. Een timmerman koopt hout voor 20 euro en verkoopt een stoel voor 90 euro.</p><p class="uh-som">90 − 20 = 70 euro toegevoegde waarde</p><p>Daarvan betaalt hij loon, gereedschap en winst. Wie alleen het hout verkoopt, houdt weinig over.</p>${anim('stof-stoel')}` },
  wereld: { snap: `<p>Denk aan samen koken. De een kan goed snijden, de ander heeft een oven. Je verdeelt het werk. Bedrijven doen dat over de hele wereld: ieder land doet de stap die daar goedkoop of goed kan.</p>${anim('stof-koken')}`, meer: `<p>Een laag loon is niet de enige reden. In sommige gebieden zitten alle leveranciers van onderdelen dicht bij elkaar. Heb je ’s ochtends een ander schroefje nodig, dan ligt het er ’s middags. Zo’n groep bedrijven heet een <b>cluster</b>.</p><p>Bij chips draait het om kennis. De meest geavanceerde machines daarvoor komen van één bedrijf in Veldhoven. Ook Nederland is dus een onmisbare schakel.</p>` },
  kwetsbaar: { geen: `De stap geeft zelf een voorbeeld.` },
  afval: { geen: `Gegeven met uitleg in de stap.` },
  verhuist: { geen: `De twee kanten staan al in de stap.` },
  kring: { snap: `<p>Bij een rechte lijn is er een begin (de mijn) en een eind (de afvalberg). Bij een kring loopt het eind terug naar het begin.</p>${anim('stof-kring')}` },
  beste: { snap: `<p>Een kapotte ruit in je huis. Je kunt de ruit vervangen, of het huis slopen en van de stenen een nieuw huis bouwen. Allebei is hergebruik, maar het eerste kost veel minder. Repareren gaat dus vóór recyclen.</p>${anim('stof-ruit')}` },
  wie: { geen: `Duidelijke stap met een voorbeeld.` },
  vervolg: [{"naar": "../voetafdruk/index.html", "tekst": "Voetafdruk en verborgen water", "waarom": "Hoeveel ruimte en water kosten jouw spullen?"}, {"naar": "../energietransitie/index.html", "tekst": "Energietransitie", "waarom": "Waarom hebben we zoveel metalen nodig?"}]
};
