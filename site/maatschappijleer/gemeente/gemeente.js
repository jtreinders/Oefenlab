/* Rekenkern van het lab Gemeente: de begroting van de verzonnen gemeente Lindedam (48.000 inwoners).
 * Puur rekenwerk: geen DOM en geen opslag.
 *
 * Bedragen in miljoen euro. Ze zijn afgeleid van de begrotingen van alle Nederlandse gemeenten samen voor 2026
 * (CBS, maart 2026: lasten 84,6 mld, baten 83,5 mld; CBS, februari 2026: heffingen 15,3 mld), omgerekend naar
 * 48.000 inwoners (Nederland ongeveer 18,1 miljoen inwoners). Zo heeft Lindedam dezelfde verhoudingen als een
 * gemiddelde gemeente, met een gat van ruim 3 miljoen dat de speler moet dichten.
 */
export const INWONERS = 48000;
export const HUISHOUDENS = 22300;      // ongeveer 2,15 personen per huishouden
export const RAADSZETELS = 29;         // Gemeentewet art. 8: 45.001–50.000 inwoners
export const MEERDERHEID = 15;
export const BRON = 'CBS, gemeentebegrotingen 2026';

/* Inkomsten (baten). vast: de gemeente bepaalt dit niet zelf. min/max: grenzen van het schuifje in %. */
export const INKOMSTEN = [
  { id: 'fonds', naam: 'Gemeentefonds (geld van het Rijk)', bedrag: 124.4, vast: true,
    uitleg: 'Het grootste deel van het geld krijgt de gemeente van het Rijk. Hoeveel, hangt af van het aantal inwoners, woningen en andere kenmerken. De gemeente kan dit niet zelf veranderen.' },
  { id: 'overigebaten', naam: 'Overige inkomsten', bedrag: 56.2, vast: true,
    uitleg: 'Onder andere geld van het Rijk voor de bijstand, subsidies voor een bepaald doel, huur en de verkoop van grond.' },
  { id: 'ozbw', naam: 'Ozb op woningen', bedrag: 8.5, min: -25, max: 25,
    uitleg: 'Onroerendezaakbelasting: belasting die eigenaren van een huis betalen, naar de waarde van het huis. De gemeente bepaalt zelf het tarief.' },
  { id: 'ozbnw', naam: 'Ozb op bedrijfspanden', bedrag: 8.3, min: -25, max: 25,
    uitleg: 'Ozb op winkels, kantoren en bedrijfshallen. Die betalen bedrijven en organisaties.' },
  { id: 'afval', naam: 'Afvalstoffenheffing', bedrag: 7.4, min: -10, max: 10,
    uitleg: 'Elk huishouden betaalt voor het ophalen en verwerken van afval. De heffing mag niet meer opleveren dan het afval kost.' },
  { id: 'riool', naam: 'Rioolheffing', bedrag: 5.8, min: -10, max: 10,
    uitleg: 'Betalen voor het riool en het afvoeren van regenwater. Ook deze heffing mag niet meer opleveren dan de kosten.' },
  { id: 'parkeren', naam: 'Parkeergeld', bedrag: 4.2, min: -25, max: 25,
    uitleg: 'Wie in het centrum parkeert, betaalt. Meer parkeergeld levert geld op, maar kan bezoekers en winkels kosten.' },
  { id: 'heffingen', naam: 'Overige heffingen en leges', bedrag: 6.2, min: -25, max: 25,
    uitleg: 'Onder andere toeristenbelasting en leges: wat je betaalt voor een paspoort of een vergunning.' },
];

/* Uitgaven (lasten), naar de tien beleidsterreinen van gemeenten. */
export const UITGAVEN = [
  { id: 'zorg', naam: 'Jeugdzorg en zorg thuis', bedrag: 58.4, min: -10, max: 25,
    havo: 'Sociaal domein (Wmo, jeugdhulp, maatschappelijke ondersteuning)',
    meer: 'Kortere wachtlijsten voor jeugdzorg, meer hulp in huis voor ouderen.', minder: 'Langere wachtlijsten; mensen moeten meer zelf of met familie regelen. Een deel van de hulp is wettelijk verplicht.' },
  { id: 'inkomen', naam: 'Werk en inkomen', bedrag: 37.7, min: -5, max: 15,
    havo: 'Sociaal domein: inkomensregelingen en participatie (bijstand, re-integratie)',
    meer: 'Meer hulp bij het vinden van werk, meer armoedebeleid.', minder: 'Minder begeleiding naar werk. De bijstand zelf ligt vast in de wet: daar kan de gemeente niet op bezuinigen.' },
  { id: 'bestuur', naam: 'Bestuur en organisatie', bedrag: 36.8, min: -10, max: 10,
    havo: 'Bestuur en ondersteuning (raad, college, ambtenaren, gebouwen)',
    meer: 'Meer ambtenaren: sneller vergunningen en antwoord op vragen.', minder: 'Minder ambtenaren: dingen duren langer.' },
  { id: 'milieu', naam: 'Afval, riool en milieu', bedrag: 19.6, min: -10, max: 15,
    havo: 'Volksgezondheid en milieu (afval, riolering, GGD, begraven)',
    meer: 'Vaker afval ophalen, beter riool tegen wateroverlast.', minder: 'Minder vaak afval ophalen, onderhoud uitstellen.' },
  { id: 'sport', naam: 'Sport, cultuur en groen', bedrag: 18.9, min: -25, max: 25,
    havo: 'Cultuur, sport en recreatie (sporthallen, bibliotheek, parken)',
    meer: 'Nieuwe sportvelden, een betere bibliotheek, meer groen.', minder: 'Een bibliotheek of zwembad dicht, minder onderhoud van parken.' },
  { id: 'wonen', naam: 'Wonen en bouwen', bedrag: 16.5, min: -25, max: 25,
    havo: 'Volkshuisvesting, ruimtelijke ordening en stedelijke vernieuwing',
    meer: 'Sneller nieuwe woningen, wijken opknappen.', minder: 'Minder nieuwe woningen, wijken knappen later op.' },
  { id: 'verkeer', naam: 'Wegen en vervoer', bedrag: 14.3, min: -25, max: 25,
    havo: 'Verkeer, vervoer en waterstaat (wegen, fietspaden, verlichting)',
    meer: 'Betere wegen en fietspaden, meer straatverlichting.', minder: 'Gaten in de weg blijven langer liggen.' },
  { id: 'onderwijs', naam: 'Schoolgebouwen en leerlingenvervoer', bedrag: 9.2, min: -10, max: 25,
    havo: 'Onderwijs (huisvesting van scholen, leerlingenvervoer, voortijdig schoolverlaten)',
    meer: 'Nieuwe of betere schoolgebouwen.', minder: 'Scholen blijven langer in oude gebouwen.' },
  { id: 'veiligheid', naam: 'Brandweer en veiligheid', bedrag: 8.1, min: -10, max: 25,
    havo: 'Veiligheid (veiligheidsregio, brandweer, handhaving)',
    meer: 'Meer handhavers (boa\'s) in de wijk.', minder: 'Minder handhaving. De bijdrage aan de veiligheidsregio ligt grotendeels vast.' },
  { id: 'economie', naam: 'Winkels en bedrijven', bedrag: 4.7, min: -25, max: 25,
    havo: 'Economie (bedrijventerreinen, centrum, markten)',
    meer: 'Een gezelliger centrum, hulp voor ondernemers.', minder: 'Minder geld voor het centrum en de markt.' },
];

/* Lokale partijen in de gemeenteraad (verzonnen). w: wat ze willen per post (+ = meer geld, − = minder),
 * lasten: hoe erg ze hogere lokale lasten vinden. breek: harde grenzen. */
export const PARTIJEN = [
  { id: 'DS', naam: 'Dorp en Stad', kleur: '#b45309', zetels: 7, coalitie: true, wie: 'lokale partij',
    w: { verkeer: 1, veiligheid: 0.5, bestuur: -1 }, lasten: 1,
    breek: [{ id: 'verkeer', max: null, min: -10, t: 'bezuinigen op wegen' }] },
  { id: 'VL', naam: 'Vrij Lindedam', kleur: '#1d4ed8', zetels: 5, coalitie: true, wie: 'liberaal',
    w: { economie: 1, bestuur: -1, zorg: -0.5 }, lasten: 1.5,
    breek: [{ id: 'ozbw', max: 10, t: 'de ozb op woningen met meer dan 10% verhogen' }, { id: 'ozbnw', max: 10, t: 'de ozb op bedrijfspanden met meer dan 10% verhogen' }] },
  { id: 'SV', naam: 'Samen Verder', kleur: '#7c3aed', zetels: 4, coalitie: true, wie: 'christelijk-sociaal',
    w: { zorg: 1, onderwijs: 0.5, sport: 0.5 }, lasten: 0.5,
    breek: [{ id: 'zorg', min: -5, t: 'meer dan 5% bezuinigen op jeugdzorg en zorg thuis' }] },
  { id: 'SL', naam: 'Sociaal Lindedam', kleur: '#b91c1c', zetels: 5, coalitie: false, wie: 'sociaal',
    w: { zorg: 1, inkomen: 1, wonen: 0.5, ozbnw: 0.5 }, lasten: 0.3, breek: [] },
  { id: 'GL', naam: 'Groen Lindedam', kleur: '#4d7c0f', zetels: 4, coalitie: false, wie: 'groen',
    w: { sport: 0.5, milieu: 1, verkeer: -0.5, parkeren: 0.5 }, lasten: 0.3, breek: [] },
  { id: 'WB', naam: 'Wijk en Buurt', kleur: '#0e7490', zetels: 4, coalitie: false, wie: 'wijkpartij',
    w: { sport: 1, veiligheid: 1, wonen: 0.5 }, lasten: 0.8, breek: [] },
];

const r1 = x => Math.round(x * 10) / 10;

/** Bereken de begroting. wijz: verandering per post-id in procenten (binnen min/max). */
export function bereken(wijz = {}) {
  const rij = p => { const pct = p.vast ? 0 : Math.max(p.min, Math.min(p.max, wijz[p.id] || 0)); return { ...p, pct, nieuw: p.bedrag * (1 + pct / 100), delta: p.bedrag * pct / 100 }; };
  const ink = INKOMSTEN.map(rij), uit = UITGAVEN.map(rij);
  const som = a => a.reduce((s, p) => s + p.nieuw, 0);
  const inkomsten = som(ink), uitgaven = som(uit), saldo = inkomsten - uitgaven;
  const per = id => ink.find(p => p.id === id).nieuw * 1e6 / HUISHOUDENS;
  // Lokale lasten per jaar (vereenvoudigd): een eigenaar betaalt ozb, afval en riool; een huurder alleen afval.
  const eigenaar = per('ozbw') + per('afval') + per('riool');
  const huurder = per('afval');
  return { ink, uit, inkomsten, uitgaven, saldo, sluitend: saldo >= -0.05, lasten: { eigenaar, huurder } };
}
export const START = bereken({});

/** Hoe kijkt een partij naar deze begroting? Geeft een score, de reden en of de partij voor stemt. */
export function oordeel(p, wijz) {
  const r = bereken(wijz);
  let score = 0;
  Object.entries(p.w).forEach(([id, w]) => { score += w * (wijz[id] || 0) / 10; });
  const lastenStijging = (r.lasten.eigenaar - START.lasten.eigenaar) / START.lasten.eigenaar * 100;
  score -= p.lasten * Math.max(0, lastenStijging) / 10;
  const geschonden = p.breek.filter(b => (b.max != null && (wijz[b.id] || 0) > b.max) || (b.min != null && (wijz[b.id] || 0) < b.min));
  let voor, reden;
  if (geschonden.length) { voor = false; reden = `Tegen: we willen niet ${geschonden[0].t}.`; }
  else if (!r.sluitend && !p.coalitie) { voor = false; reden = 'Tegen: de begroting is niet sluitend.'; }
  else if (p.coalitie) { voor = score > -2; reden = voor ? (score >= 0 ? 'Voor: dit past bij ons coalitieakkoord.' : 'Voor, met tegenzin: we steunen het college.') : 'Tegen: dit lijkt te weinig op wat wij willen.'; }
  else { voor = score >= 1; reden = voor ? 'Voor: hier zitten goede keuzes in voor onze kiezers.' : 'Tegen: wij zouden andere keuzes maken.'; }
  return { score: r1(score), voor, reden, geschonden };
}
/** Stemming in de gemeenteraad. */
export function stemming(wijz) {
  const per = PARTIJEN.map(p => ({ p, ...oordeel(p, wijz) }));
  const voor = per.filter(x => x.voor).reduce((s, x) => s + x.p.zetels, 0);
  return { per, voor, tegen: RAADSZETELS - voor, aangenomen: voor >= MEERDERHEID };
}
