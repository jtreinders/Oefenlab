// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import { hoekuitsparing, maten, rechthoek } from './geometrie.js';
import { eenheid, getal, keuze, maakKandidaat, vormen } from './opgave.js';

const tiers = vormen([
  [['vierkanten-tellen', 'Geeft het aantal eenheidsvierkanten dat het vlak bedekt.'],
   ['rijen-en-kolommen', 'Koppelt breedte en lengte aan rijen en kolommen op een rooster.']],
  [['rechthoek-berekenen', 'Berekent rechthoekoppervlakte uit twee zijden en kiest een vierkante eenheid.'],
   ['rand-of-vlak', 'Koppelt bedekken aan oppervlakte en meet de rand met een lengtemaat.']],
  [['lengte-vergroten', 'Koppelt één extra kolom aan evenveel nieuwe vierkanten als er rijen zijn.'],
   ['breedte-terugrekenen', 'Vindt een ontbrekende breedte bij gegeven oppervlakte en lengte.']],
  [['breedte-verkleinen', 'Verklaart oppervlakteverlies als een aantal volledige rijen met vaste lengte.'],
   ['verdelen', 'Telt twee rechthoekige deeloppervlakten zonder overlap op.']],
  [['aanvullen', 'Trekt de oppervlakte van een uitsparing af van het omsluitende rechthoekvlak.'],
   ['gelijke-oppervlakte', 'Vindt een andere rechthoek met hetzelfde aantal eenheidsvierkanten en vergelijkt de omtrek.']]
]);

function maak({ naam }, trek) {
  const h = trek(3, 6);
  const b = h + trek(2, 4);
  const u = trek(2, b - 2);
  const v = trek(1, h - 2);
  const cm = 'cm';
  const cm2 = 'cm²';
  const vlak = (waarde, id = 'oppervlakte', label = 'Oppervlakte', feedback = 'Tel alle eenheidsvierkanten of vermenigvuldig de twee loodrechte maten.') =>
    getal(id, label, waarde, feedback);
  const box = (lengte, breedte, extra = {}) => ({ punten: rechthoek(lengte, breedte), ...extra });
  const labels = [`${b} cm`, `${h} cm`];
  const area = maten(rechthoek(b, h)).oppervlakte;
  const l = hoekuitsparing(b, h, u, v);
  const geef = (prompt, panelen, fields, hints) => ({ prompt, visual: { panelen }, fields, hints });
  const rijHints = [
    'Kijk naar een volledige rij vierkantjes.',
    'Tel hoeveel vierkantjes er in één rij passen en hoeveel rijen je hebt.',
    'Vermenigvuldig het aantal rijen met het aantal vierkantjes per rij.'
  ];
  function verander(axis, stap) {
    const groeit = stap > 0;
    const start = groeit ? b : h;
    const vast = groeit ? h : b;
    const nieuw = start + stap;
    const stroken = groeit ? 'kolom' : 'rijen';
    return geef([
      `De rechthoek begint ${b} cm lang en ${h} cm breed.`,
      `Verken de verandering als de ${axis} ${Math.abs(stap)} cm ${groeit ? 'groter' : 'kleiner'} wordt.`,
      `Elk vakje is 1 cm². Hoeveel vierkante centimeter ${groeit ? 'komt erbij' : 'gaat eraf'}? Kies ook de reden.`
    ].join(' '), [box(b, h, { rooster: true, verken: { as: axis, min: groeit ? start : nieuw, max: groeit ? nieuw + 1 : start } })], [
      vlak(Math.abs(stap) * vast, 'verschil', 'Verandering in oppervlakte', `Tel alleen de vierkantjes in de toegevoegde of weggehaalde ${stroken}.`),
      keuze('reden', 'Waarom?', groeit ? 'Eén hele kolom erbij' : 'Hele rijen eraf',
        groeit ? ['Eén hele rij erbij', 'Eén vierkantje erbij', 'Eén hele kolom erbij']
          : ['Hele kolommen eraf', 'Hele rijen eraf', 'Aan elke kant één vierkantje eraf'],
        `Kijk op het rooster welke ${stroken} veranderen. De andere afmeting blijft gelijk.`),
      eenheid(cm2)
    ], [
      `Laat de andere maat gelijk. Schuif de ${axis} naar ${nieuw} cm.`,
      `Kijk hoeveel volledige ${stroken} erbij komen of verdwijnen.`,
      `Tel per ${groeit ? 'kolom' : 'rij'} ${vast} vierkantjes. Tel alleen de veranderde ${stroken} mee.`
    ]);
  }
  switch (naam) {
    case 'vierkanten-tellen':
      return geef('Elk vierkantje is 1 cm². Hoe groot is de oppervlakte?', [box(h + 1, h - 1, { rooster: true })],
        [vlak((h + 1) * (h - 1)), eenheid(cm2)], rijHints);
    case 'rijen-en-kolommen':
      return geef('Elk vierkantje is 1 cm lang en 1 cm breed. Bepaal de horizontale lengte en de verticale breedte.', [
        box(b - 1, h, { rooster: true })
      ], [
        getal('lengte', 'Horizontale lengte', b - 1, 'Tel de vakjes naast elkaar in één horizontale rij.'),
        getal('breedte', 'Verticale breedte', h, 'Tel de vakjes boven elkaar in één verticale kolom.'),
        eenheid(cm)
      ], ['Kijk waar de rand begint en eindigt.', 'Horizontaal loopt van links naar rechts. Verticaal loopt van boven naar beneden.', 'Elk vakje voegt in de telrichting 1 cm toe.']);
    case 'rechthoek-berekenen':
      return geef('Hoe groot is de oppervlakte van deze rechthoek?', [box(b, h, { labels })], [vlak(area), eenheid(cm2)], rijHints);
    case 'rand-of-vlak':
      return geef('Je bedekt deze kaart met papier. Daarna plak je een lint rond de rand. Welke maat hoort bij het papier? Hoeveel lint heb je nodig?', [
        box(b, h, { labels })
      ], [
        keuze('maat', 'Maat voor het papier', 'Oppervlakte', ['Omtrek', 'Oppervlakte'], 'Het papier bedekt de binnenkant van de kaart.'),
        getal('lint', 'Lengte van het lint', 2 * (b + h), 'Tel de lengtes van de vier randen op.'),
        eenheid(cm)
      ], ['Stel je voor waar het papier komt en waar het lint komt.', 'Papier bedekt het vlak. Lint volgt de rand.', 'Bij het lint tel je beide lengtes en beide breedtes op.']);
    case 'lengte-vergroten':
      return verander('lengte', 1);
    case 'breedte-terugrekenen':
      return geef(`De oppervlakte is ${area} cm². De lengte is ${b} cm. Bereken de breedte.`, [
        box(b, h, { labels: [labels[0], '?'], weergave: rechthoek(9, 5) })
      ], [getal('breedte', 'Breedte', h, 'Deel de oppervlakte door de gegeven lengte.'), eenheid(cm)], [
        'Denk aan rijen van vierkantjes van 1 cm².',
        `In elke rij liggen ${b} vierkantjes. Zoek het aantal rijen.`,
        'Deel het totale aantal vierkantjes door het aantal in één rij.'
      ]);
    case 'breedte-verkleinen':
      return verander('breedte', -2);
    case 'verdelen':
      return geef('De stippellijn verdeelt het vlak in twee rechthoeken. Bereken beide delen en het totaal.', [{
        punten: l, labels: [`${b - u} cm`, '', `${u} cm`, `${h - v} cm`, '', `${h} cm`],
        lijnen: [{ punten: [l[2], [b - u, h]] }]
      }], [
        vlak((b - u) * h, 'links', 'Linkerdeel', 'Vermenigvuldig de volle hoogte met de breedte van het linkerdeel.'),
        vlak(u * (h - v), 'rechts', 'Rechterdeel', 'Gebruik de breedte en hoogte van alleen het rechterdeel.'),
        vlak(maten(l).oppervlakte, 'oppervlakte', 'Totaal', 'Tel de twee deeloppervlakten één keer op.'),
        eenheid(cm2)
      ], ['Gebruik de stippellijn als scheiding.', 'Zoek per rechthoek de breedte en hoogte erbij.', 'Vermenigvuldig per deel en tel de twee uitkomsten op.']);
    case 'aanvullen':
      return geef('Denk het vlak aan tot een hele rechthoek. Hoeveel oppervlakte haal je weg? Bereken ook de oppervlakte van het vlak.', [{
        punten: l, labels: ['', `${v} cm`, `${u} cm`, '', labels[0], labels[1]]
      }], [
        vlak(u * v, 'weg', 'Oppervlakte van de uitsparing', 'Vermenigvuldig de breedte en hoogte van het hoekstuk.'),
        vlak(maten(l).oppervlakte, 'oppervlakte', 'Oppervlakte van het vlak', 'Trek het ontbrekende hoekstuk af van de hele rechthoek.'),
        eenheid(cm2)
      ], ['Stel je de ontbrekende hoek voor.', 'Bereken de oppervlakte van de grote rechthoek en van de ontbrekende hoek.', 'Trek de oppervlakte van die hoek af.']);
    case 'gelijke-oppervlakte': {
      const breedte = trek(3, 5);
      const lengte = 2 * (breedte + 1);
      const nieuweBreedte = trek(0, 1) ? 2 : breedte * 2;
      const nieuweLengte = lengte * breedte / nieuweBreedte;
      const verschil = Math.sign(nieuweLengte + nieuweBreedte - lengte - breedte);
      return geef(`Bedenk een tweede rechthoek met dezelfde oppervlakte en met een breedte van ${nieuweBreedte} cm. Vul de nieuwe lengte in. Vergelijk daarna de omtrek met die van de eerste rechthoek.`, [
        box(lengte, breedte, { rooster: true, labels: [`${lengte} cm`, `${breedte} cm`] })
      ], [
        getal('lengte', 'Nieuwe lengte in cm', nieuweLengte, 'Verdeel het oorspronkelijke aantal vierkantjes over het gegeven aantal rijen.'),
        keuze('omtrek', 'Nieuwe omtrek', ['Kleiner', 'Gelijk', 'Groter'][verschil + 1], ['Kleiner', 'Gelijk', 'Groter'], 'Vergelijk de som van de zijden van beide rechthoeken.')
      ], ['Tel het aantal vierkantjes van de eerste rechthoek.', 'Verdeel dat aantal over het gegeven aantal gelijke rijen.', 'Bereken voor beide rechthoeken twee keer de som van lengte en breedte.']);
    }
  }
}

export const { meta, make, generate } = maakKandidaat('rk.m.012', 'Oppervlakte van rechthoeken', tiers, maak);
