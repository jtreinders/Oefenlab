/* Inhoud van het lab Periodiek systeem: de uitleg (7 onderdelen) en de oefenvragen.
   Eigen teksten. De lijn volgt drie video's over de vraag "hoeveel elementen kunnen er bestaan?" (zie Voor de docent). */
import { ELEMENTEN, BIJ_Z, BIJ_SYM, NUCLIDEN } from '../../gedeeld/kernhulp.js';
import { EIG_Z } from '../../gedeeld/eigenschappen.js';

/* beeld: { kern: 'Au-197', wolk?, verval? } of { plaat: 'naam', ...opties } */
export const ONDERDELEN = [
  { id: 1, titel: 'Ordenen als Mendelejev', kort: 'Lege vakjes en voorspellingen (1869–1886)', stappen: [
    { id: 'me-volgorde', t: 'Een volgorde zoeken', p: 'In 1869 schreef de Russische scheikundige Dmitri Mendelejev een leerboek. Er waren toen ongeveer 63 elementen bekend. Hij zette ze op volgorde van de massa van hun atomen: van licht naar zwaar.', beeld: { plaat: 'mendelejev' } },
    { id: 'me-patroon', t: 'Een patroon', p: 'Lithium, natrium en kalium zijn zachte metalen die heftig met water reageren. In zijn rij kwamen ze steeds na zeven elementen terug. Daarom knipte hij de rij in stukken en stapelde die. Elementen die op elkaar lijken, staan nu onder elkaar in een <b>groep</b> (kolom).', beeld: { plaat: 'mendelejev', kolom: 0 } },
    { id: 'me-lege-vakjes', t: 'Lege vakjes', p: 'Na zink was arseen het volgende bekende element. Maar arseen lijkt op fosfor, niet op aluminium. Mendelejev schoof arseen daarom twee vakjes op en liet twee vakjes leeg. Daar horen elementen die nog niemand had gevonden, zei hij.', beeld: { plaat: 'mendelejev', gaten: true } },
    { id: 'me-voorspelling', t: 'Een voorspelling die uitkomt', p: 'Hij voorspelde ook de eigenschappen. "Eka-aluminium" zou een atoommassa van ongeveer 68 hebben en een dichtheid van 5,9 g/cm³. In 1875 vond Lecoq de Boisbaudran gallium. Hij mat eerst 4,7 g/cm³. Mendelejev schreef: het monster is niet zuiver. Na zuiveren werd het 5,9.', beeld: { plaat: 'gallium' } },
    { id: 'me-germanium', t: 'Geen gok meer', p: 'In 1886 vond Clemens Winkler germanium, precies in het lege vakje onder silicium. Ook dat klopte met de voorspelling. Vanaf toen zag iedereen het periodiek systeem als een echte ontdekking, niet als een handig lijstje.', beeld: { kern: 'Ge-74' } }
  ] },
  { id: 2, titel: 'Het atoomnummer', kort: 'Moseley, protonen en het gat bij 43', stappen: [
    { id: 'an-massa', t: 'Op massa klopt het niet altijd', p: 'Telluur is zwaarder dan jood. Toch lijkt jood op chloor en broom. Mendelejev zette jood daarom na telluur, tegen de massa in. Het werkte, maar niemand wist waarom.', beeld: { plaat: 'tabel', modus: 'soort', licht: [52, 53], tekst: { 52: '127,6', 53: '126,9' } } },
    { id: 'an-moseley', t: 'Moseley meet röntgenstraling', p: 'In 1913 beschoot de Engelse natuurkundige Henry Moseley metalen met elektronen. Elk metaal gaf eigen röntgenstraling. De waarden gingen omhoog in gelijke stappen: één stap per element. Zo kreeg elk element een eigen nummer.', beeld: { plaat: 'moseley' } },
    { id: 'an-protonen', t: 'Atoomnummer = aantal protonen', p: 'Nu weten we wat dat nummer is: het aantal <b>protonen</b> in de kern. Waterstof heeft er 1, goud 79. Telluur heeft 52 protonen en jood 53. De volgorde van Mendelejev was dus toch goed.', beeld: { kern: 'Au-197' } },
    { id: 'an-gat-43', t: 'Een gat bij 43', p: 'Element 42 (molybdeen) en 44 (ruthenium) waren bekend, dus 43 ontbrak. In 1925 meldde een Duits team "masurium", maar niemand kon dat herhalen. In 1937 vonden Carlo Perrier en Emilio Segrè in Palermo element 43 in een strip molybdeen. Die strip was maanden beschoten in een deeltjesversneller in Berkeley.', beeld: { plaat: 'tabel', modus: 'soort', licht: [42, 43, 44] } },
    { id: 'an-technetium', t: 'Technetium: het eerste gemaakte element', p: 'Sommige molybdeenkernen kregen één proton erbij: element 43. In 1947 kreeg het de naam technetium, naar het Griekse woord voor kunstmatig. Alle vormen van technetium zijn radioactief. Daarom is het op aarde bijna niet te vinden. Kies <b>Laat vervallen</b> om te zien wat er gebeurt.', beeld: { kern: 'Tc-99', verval: true } }
  ] },
  { id: 8, titel: 'Isotopen en atoommassa', kort: 'Waarom chloor 35,5 u is', stappen: [
    { id: 'is-isotopen', t: 'Isotopen', p: 'Atomen van één element hebben altijd evenveel protonen, maar niet altijd evenveel neutronen. Koolstof-12 heeft 6 neutronen, koolstof-13 heeft er 7. Zulke vormen heten <b>isotopen</b>. Chemisch gedragen ze zich bijna hetzelfde.', beeld: { kern: 'C-13' } },
    { id: 'is-gemiddelde', t: 'Een gemiddelde massa', p: 'In de natuur is chloor een mengsel: ongeveer 76 % chloor-35 en 24 % chloor-37. De atoommassa in het periodiek systeem is het gewogen gemiddelde: 0,76 × 35 + 0,24 × 37 ≈ 35,5 u. Daarom staat er geen heel getal.', beeld: { plaat: 'isotopen', Z: 17 } },
    { id: 'is-spectrometer', t: 'Meten met een massaspectrometer', p: 'Een massaspectrometer sorteert atomen op massa. Elke isotoop geeft een eigen piek; de hoogte zegt hoeveel ervan voorkomt. Kijk naar koper: twee pieken, bij 63 en 65.', beeld: { plaat: 'isotopen', Z: 29 } },
    { id: 'is-aantal', t: 'Eén isotoop of veel', p: 'Fluor, natrium en goud hebben maar één stabiele isotoop: hun atoommassa is bijna een heel getal. Tin heeft er tien, meer dan elk ander element.', beeld: { plaat: 'isotopen', Z: 50 } }
  ] },
  { id: 3, titel: 'De bouw van het systeem', kort: 'Perioden, groepen, blokken en de actiniden', stappen: [
    { id: 'bw-perioden', t: 'Perioden en groepen', p: 'Een rij heet een <b>periode</b>, een kolom een <b>groep</b>. Elementen in dezelfde groep hebben dezelfde buitenste elektronen. Daarom reageren ze op een vergelijkbare manier.', beeld: { plaat: 'tabel', modus: 'soort' } },
    { id: 'bw-blokken', t: 'Blokken', p: 'Het systeem bestaat uit blokken van 2, 6, 10 en 14 kolommen breed: het s-, p-, d- en f-blok. Elke breedte is het aantal elektronen dat in één soort orbitalen past. Daarom zijn de perioden 2, 8, 8, 18, 18, 32 en 32 elementen lang.', beeld: { plaat: 'tabel', modus: 'blok' } },
    { id: 'bw-seaborg', t: 'Seaborg verschuift de zware elementen', p: 'In 1944 zocht Glenn Seaborg naar de elementen 95 en 96. Uraan stond toen nog in de hoofdtabel, onder wolfraam. Zijn voorspellingen klopten niet. Hij zette actinium en alles daarna in een eigen rij onder de tabel, net als de lanthaniden. Collega\'s waarschuwden dat dit zijn naam zou kosten. Met de nieuwe indeling vond hij americium en curium.', beeld: { plaat: 'tabel', modus: 'soort', licht: [89, 90, 91, 92, 93, 94, 95, 96, 97, 98, 99, 100, 101, 102, 103] } },
    { id: 'bw-schillen', t: 'Schillen en wolk', p: 'In het beeld zie je de elektronen in schillen. In de eerste schil passen 2 elektronen, in de tweede 8, in de derde 18 en in de vierde 32. Natrium heeft 2, 8 en 1 elektronen; ijzer 2, 8, 14 en 2. Zo staat het ook in Binas. Kies <b>Wolk</b>: elektronen draaien niet in banen, er is alleen een kans om ze ergens te vinden. Wil je de vormen van de orbitalen zien, open dan het lab Orbitalen.', beeld: { kern: 'Na-23', wolk: true } }
  ] },
  { id: 9, titel: 'Trends in het systeem', kort: 'Atoomstraal, ionisatie-energie en elektronegativiteit', stappen: [
    { id: 'tr-straal', t: 'Atoomstraal', p: 'In een groep worden atomen naar beneden <b>groter</b>: er komt steeds een schil bij. In een periode worden ze naar rechts <b>kleiner</b>: de kern krijgt meer protonen en trekt de elektronen in dezelfde schil dichterbij.', beeld: { plaat: 'tabel', modus: 'r' } },
    { id: 'tr-grafiek', t: 'Het patroon in een grafiek', p: 'Zet je de atoomstraal uit tegen het atoomnummer, dan zie je zaagtanden. Elke periode begint met een groot alkalimetaal en eindigt klein.', beeld: { plaat: 'trend', eig: 'r' } },
    { id: 'tr-ionisatie', t: 'Ionisatie-energie', p: 'De <b>ionisatie-energie</b> is de energie die nodig is om één elektron uit een atoom te halen. Bij alkalimetalen is die laag: ze geven makkelijk een elektron af. Bij edelgassen is ze het hoogst.', beeld: { plaat: 'trend', eig: 'ie', licht: [2, 10, 18] } },
    { id: 'tr-en', t: 'Elektronegativiteit', p: 'De <b>elektronegativiteit</b> zegt hoe hard een atoom in een binding aan de gedeelde elektronen trekt. Fluor trekt het hardst (4,0), francium en cesium het minst. Naar rechts en naar boven wordt de elektronegativiteit groter.', beeld: { plaat: 'tabel', modus: 'en' } },
    { id: 'tr-metalen', t: 'Metalen en niet-metalen', p: 'Links en onderaan staan metalen: grote atomen die elektronen makkelijk afstaan. Rechtsboven staan niet-metalen: kleine atomen die elektronen aantrekken. Daartussen liggen de halfmetalen. Edelgassen hebben geen elektronegativiteit in deze tabel: ze gaan (bijna) geen bindingen aan.', beeld: { plaat: 'tabel', modus: 'soort' } }
  ] },
  { id: 4, titel: 'De kern: trekken en duwen', kort: 'Sterke kracht, afstoting en het einde van stabiel', stappen: [
    { id: 'kn-krachten', t: 'Twee krachten', p: 'De <b>sterke kracht</b> trekt protonen en neutronen naar elkaar toe. Dichtbij is dat de sterkste kracht die we kennen, maar hij reikt alleen tot de buren. Protonen zijn positief en <b>duwen</b> elkaar af. Die elektrische kracht is zwakker, maar werkt door de hele kern.', beeld: { plaat: 'krachten' } },
    { id: 'kn-neutronen', t: 'Neutronen helpen', p: 'Neutronen hebben geen lading. Ze trekken wel mee, maar duwen niet. Daarom hebben zware kernen veel meer neutronen dan protonen. Lood-208 heeft 82 protonen en 126 neutronen.', beeld: { kern: 'Pb-208' } },
    { id: 'kn-lood', t: 'Lood is de grens', p: 'In een grote kern trekt elk deeltje alleen aan zijn buren, maar het duwen van alle protonen telt op. Lood (82) is het zwaarste element met een stabiele kern. Alles daarna is <b>radioactief</b>: vroeg of laat valt de kern uit elkaar.', beeld: { plaat: 'tabel', modus: 'stabiel', licht: [82] } },
    { id: 'kn-bismut', t: 'Bismut: bijna stabiel', p: 'Bismut gold lang als stabiel. In 2003 zag een team in Orsay (Frankrijk) bismutkernen toch vervallen. De <b>halveringstijd</b> (de tijd waarin de helft vervalt) is ongeveer 2·10¹⁹ jaar: meer dan een miljard keer de leeftijd van het heelal. Een stuk bismut mag je dus gewoon houden.', beeld: { kern: 'Bi-209', verval: true } },
    { id: 'kn-korter', t: 'Steeds korter', p: 'Na bismut worden de halveringstijden snel korter. Uraan-238: 4,5 miljard jaar. Oganesson-294: minder dan een duizendste seconde. Na lood is de vraag niet óf een kern vervalt, maar hoe snel.', beeld: { plaat: 'halveringstijden' } }
  ] },
  { id: 5, titel: 'Een nieuw element maken', kort: 'Fusie, vervalketens en de jacht op 119', stappen: [
    { id: 'nw-fusie', t: 'Botsen en samensmelten', p: 'Elk element na 100 is door mensen gemaakt, een paar atomen tegelijk. Een versneller schiet lichte kernen op een <b>trefplaat</b> van zware kernen. Heel soms smelten twee kernen samen. De protonen tellen op: 20 + 98 = 118.', beeld: { plaat: 'fusie', bundel: ['Ca', 20, 48], doel: ['Cf', 98, 249], uitkomst: 'Og' } },
    { id: 'nw-keten', t: 'Je ziet het atoom nooit', p: 'Het nieuwe atoom bestaat maar een fractie van een seconde. Een detector meet een keten van vervallingen. De keten eindigt bij een kern die al bekend is. Vanaf daar rekenen onderzoekers terug naar de kern waar het begon. Kies <b>Laat vervallen</b>.', beeld: { kern: 'Og-294', verval: true } },
    { id: 'nw-labs', t: 'Drie labs', p: 'Darmstadt (Duitsland) maakte tussen 1981 en 1996 zes elementen. Dubna (Rusland) maakte met Livermore en Oak Ridge (VS) de laatste vijf van de rij. RIKEN (Japan) zocht negen jaar naar element 113 en vond drie atomen. In 2016 kreeg element 118 de naam oganesson, naar Joeri Oganesjan, terwijl hij nog leefde. Dat was alleen Glenn Seaborg eerder overkomen.', beeld: { plaat: 'tabel', modus: 'lab', licht: [113, 118] } },
    { id: 'nw-119', t: 'Het probleem van 119', p: 'Met calcium (20 protonen) heb je voor 119 een trefplaat van einsteinium (99) nodig. Daarvan is veel te weinig. Labs gebruiken daarom titaan (22) of vanadium (23). Dubna schiet titaan op berkelium (97): 22 + 97 = 119. De trefplaat vervalt zelf: na ongeveer 330 dagen is de helft van het berkelium weg.', beeld: { plaat: 'fusie', bundel: ['Ti', 22, 50], doel: ['Bk', 97, 249], uitkomst: '119', noot: 'Stand 18 december 2026: nog geen lab heeft element 119 of 120 gemeld.' } }
  ] },
  { id: 6, titel: 'Het eiland van stabiliteit', kort: 'Magische getallen en langer levende kernen', stappen: [
    { id: 'ei-schillen', t: 'Schillen in de kern', p: 'Protonen en neutronen zitten in de kern in energieniveaus. Een groep niveaus heet een schil. Een kern met een volle schil is extra stevig. De aantallen die een schil vullen heten <b>magische getallen</b>, bijvoorbeeld 2, 8, 20, 28, 50, 82 en 126. Lood-208 heeft er twee: 82 protonen en 126 neutronen.', beeld: { plaat: 'kaart' } },
    { id: 'ei-eiland', t: 'Een eiland op de kaart', p: 'In de jaren zestig rekenden natuurkundigen door. De volgende volle neutronenschil zou bij 184 liggen. Kernen in de buurt zouden veel langer leven dan hun buren: het <b>eiland van stabiliteit</b>. Het is vaag getekend, want de modellen zijn het niet eens over de precieze plek.', beeld: { plaat: 'kaart', zoom: 'zwaar' } },
    { id: 'ei-bewijs', t: 'Er is bewijs', p: 'Copernicium-277 leeft minder dan een duizendste seconde. Copernicium-285 heeft acht neutronen meer en leeft ongeveer een halve minuut: tienduizenden keren zo lang. Dichter bij 184 neutronen dus langer.', beeld: { plaat: 'kaart', zoom: 'zwaar', licht: ['Cn-277', 'Cn-285'] } },
    { id: 'ei-lastig', t: 'Er komen is lastig', p: 'De meest neutronrijke kernen hier hebben 177 neutronen. Een nieuwe kern is na de botsing heet en koelt af door neutronen weg te schieten. Daardoor raakt hij juist verder van het eiland. En "stabiel" is te veel gezegd: kernen op het eiland leven misschien seconden, dagen of jaren.', beeld: { kern: 'Cn-285' } },
    { id: 'ei-regel', t: 'Wanneer is het een element?', p: 'Er is een officiële regel: een kern moet minstens 10⁻¹⁴ seconde (een honderdste van een biljoenste seconde) bestaan. Zo lang duurt het ongeveer voordat hij elektronen om zich heen heeft. Wat sneller uit elkaar valt, telt niet als element.', beeld: { kern: 'Og-294', wolk: true } }
  ] },
  { id: 7, titel: 'Elektronen en relativiteit', kort: 'Goud, de 137-mythe en een achtste periode', stappen: [
    { id: 're-snel', t: 'Snelle elektronen', p: 'Hoe meer protonen, hoe harder de kern aan de binnenste elektronen trekt en hoe sneller ze gaan. Bij goud is dat meer dan de helft van de lichtsnelheid. Dan telt de relativiteitstheorie van Einstein mee: de energieën van de elektronen schuiven. Daardoor is goud geel. Zilver, erboven, heeft tragere elektronen en blijft zilverkleurig.', beeld: { plaat: 'goud' } },
    { id: 're-137', t: 'De 137-mythe', p: 'Je hoort soms dat het systeem bij 137 moet stoppen. Dat getal komt uit de vergelijking voor snelle elektronen, als je de kern als een punt ziet. Een echte kern heeft een grootte. Dan is 137 geen probleem. Rond element 170 tot 173 houden de berekeningen op een gewoon atoom te beschrijven. Wat daar echt gebeurt, is nog onbekend.', beeld: { kern: 'Og-294', wolk: true } },
    { id: 're-oganesson', t: 'Oganesson past niet in zijn groep', p: 'Oganesson staat onder helium, neon en radon: de edelgassen die bijna nergens mee reageren. Berekeningen voorspellen dat oganesson een vaste stof is bij kamertemperatuur, en reactief. Het laatste element past dus niet in zijn eigen kolom.', beeld: { plaat: 'tabel', modus: 'soort', licht: [2, 10, 18, 36, 54, 86, 118] } },
    { id: 're-achtste', t: 'Een achtste periode', p: 'In 1969 stelde Seaborg een achtste periode voor, met een nieuw blok van 18 kolommen breed: het g-blok, vanaf ongeveer element 121. In 2011 rekende Pekka Pyykkö een tabel door tot element 172. Andere modellen komen op een andere indeling uit. Vakje 119 heeft al een tijdelijke naam: ununennium.', beeld: { plaat: 'tabel', modus: 'blok', acht: true } }
  ] }
];

/* ---------------- oefenvragen ---------------- */
const kies = a => a[Math.floor(Math.random() * a.length)];
const schud = a => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
/* keuzevraag: opties[0] is goed; de volgorde wordt gehusseld */
function keuze(vraag, opties, { hint = '', uitleg = '' } = {}) {
  const s = schud(opties.map((t, i) => ({ t, goed: i === 0 })));
  return { soort: 'keuze', vraag, opties: s.map(x => x.t), goed: s.findIndex(x => x.goed), hint, uitleg };
}
const getalStap = (vraag, goed, { marge = 0, eenheid = '', hint = '', uitleg = '' } = {}) => ({ soort: 'getal', vraag, goed, marge, eenheid, hint, uitleg });
const nm = sym => BIJ_SYM[sym].naam;
const N = k => NUCLIDEN[k].A - NUCLIDEN[k].Z;
const hoofd = t => t.charAt(0).toUpperCase() + t.slice(1);
const naamK = k => `${nm(k.split('-')[0])}-${k.split('-')[1]}`;
/* twee of drie elementen uit dezelfde groep of periode, met een duidelijk verschil */
function groterVraag(eig, vraag, hint) {
  for (let poging = 0; poging < 200; poging++) {
    const a = kies(ELEMENTEN.filter(e => e.Z <= 56 && e.blok !== 'd' && e.blok !== 'f' && EIG_Z[e.Z][eig] != null));
    const zelfde = ELEMENTEN.filter(e => e !== a && e.Z <= 56 && e.blok !== 'd' && e.blok !== 'f' && EIG_Z[e.Z][eig] != null && (e.g === a.g || e.p === a.p));
    const b = kies(zelfde); if (!b) continue;
    const va = EIG_Z[a.Z][eig], vb = EIG_Z[b.Z][eig];
    if (Math.abs(va - vb) / Math.max(va, vb) < 0.15) continue;
    const [hoog, laag] = va > vb ? [a, b] : [b, a];
    return { vraag: `${vraag} ${hoofd(a.naam)} (${a.sym}) of ${b.naam} (${b.sym})?`, beeld: { plaat: 'tabel', modus: 'soort', licht: [a.Z, b.Z] }, stappen: [
      keuze('Kies.', [hoog.naam, laag.naam], { hint, uitleg: `${hoofd(hoog.naam)}: ${String(EIG_Z[hoog.Z][eig]).replace('.', ',')}; ${laag.naam}: ${String(EIG_Z[laag.Z][eig]).replace('.', ',')}${eig === 'r' ? ' pm' : eig === 'ie' ? ' kJ/mol' : ''}.` })] };
  }
}

export const LEVELS = [
  { id: 1, titel: 'Ordenen als Mendelejev', ex: 'Li · Na · K', desc: 'Patronen, lege vakjes en voorspellingen.', maak: [
    () => ({ vraag: 'Hoe zette Mendelejev de elementen eerst op volgorde?', beeld: { plaat: 'mendelejev' }, stappen: [
      keuze('Kies de volgorde.', ['Op de massa van hun atomen', 'Op hun atoomnummer', 'Op het jaar van ontdekking', 'Op kleur'], { hint: 'Het atoomnummer kende hij nog niet: dat kwam pas in 1913.', uitleg: 'Mendelejev kende alleen de atoommassa. Het atoomnummer kwam pas met Moseley (1913).' })] }),
    () => { const [a, b, c, f] = kies([['Li', 'Na', 'K', ['Ca', 'Mg', 'Ar']], ['F', 'Cl', 'Br', ['S', 'Ar', 'Se']], ['Be', 'Mg', 'Ca', ['K', 'Na', 'Sc']], ['O', 'S', 'Se', ['Cl', 'P', 'As']], ['N', 'P', 'As', ['S', 'Si', 'Ge']]]);
      return { vraag: `${nm(a)} en ${nm(b)} lijken op elkaar. Welk element hoort in dezelfde groep, één periode lager?`, beeld: { plaat: 'tabel', modus: 'soort', licht: [BIJ_SYM[a].Z, BIJ_SYM[b].Z] }, stappen: [
        keuze('Kies het element.', [nm(c), ...f.map(nm)], { hint: 'Zoek de kolom van de twee elementen. Ga één vakje omlaag.', uitleg: `${nm(c)} staat onder ${nm(b)} in dezelfde groep.` })] }; },
    () => { const [tekst, goed] = kies([['In rij 4 staat een leeg vakje tussen calcium (40) en titaan (48).', 44], ['In rij 5 staan twee lege vakjes tussen zink (65) en arseen (75). Neem het eerste vakje.', 68], ['In rij 5 staan twee lege vakjes tussen zink (65) en arseen (75). Neem het tweede vakje.', 72]]);
      return { vraag: `${tekst} Schat de atoommassa van het ontbrekende element, zoals Mendelejev deed.`, beeld: { plaat: 'mendelejev', gaten: true, verborgen: true }, stappen: [
        getalStap('Atoommassa (u)', goed, { marge: 2, eenheid: 'u', hint: 'Verdeel het verschil tussen de buren eerlijk over de stappen.', uitleg: `Mendelejev schatte ongeveer ${goed}.` })] }; },
    () => ({ vraag: 'Mendelejev voorspelde voor eka-aluminium een dichtheid van 5,9 g/cm³. De eerste meting aan gallium gaf 4,7 g/cm³.', beeld: { plaat: 'gallium' }, stappen: [
      keuze('Wat was er aan de hand?', ['Het gallium was nog niet zuiver', 'Mendelejev had een rekenfout gemaakt', 'Gallium hoort niet in dat vakje', 'Dichtheid hangt af van de kleur'], { uitleg: 'Na zuiveren werd het 5,9 g/cm³, precies zoals voorspeld.' })] }),
    () => { const nee = kies(ELEMENTEN.filter(e => !e.k1869 && e.Z <= 88 && !e.kunst)); const ja = schud(ELEMENTEN.filter(e => e.k1869 && e.Z <= 83)).slice(0, 3);
      return { vraag: 'Welk van deze elementen was in 1869 nog <b>niet</b> bekend?', beeld: { plaat: 'tabel', modus: 'k1869' }, stappen: [
        keuze('Kies het element.', [nee.naam, ...ja.map(e => e.naam)], { hint: 'Kijk in het beeld: geel was rond 1869 bekend.', uitleg: `${nee.naam[0].toUpperCase() + nee.naam.slice(1)} is na 1869 ontdekt.` })] }; },
    () => ({ vraag: 'Waarom geloofde iedereen in het systeem nadat germanium was gevonden?', beeld: { kern: 'Ge-74' }, stappen: [
      keuze('Kies het beste antwoord.', ['Mendelejev had de eigenschappen van onbekende elementen goed voorspeld', 'Germanium was het zwaarste element', 'Er waren daarna geen lege vakjes meer', 'Germanium lijkt op lithium'], { uitleg: 'Een theorie die goede voorspellingen doet, is meer dan een lijstje.' })] })
  ] },
  { id: 2, titel: 'Het atoomnummer', ex: 'Z = aantal protonen', desc: 'Protonen, neutronen en het gat bij 43.', maak: [
    () => { const e = kies(ELEMENTEN.filter(x => x.Z <= 92));
      return { vraag: `Hoeveel protonen heeft een atoom ${e.naam}?`, beeld: { plaat: 'tabel', modus: 'soort' }, stappen: [
        getalStap('Aantal protonen', e.Z, { hint: 'Zoek het atoomnummer op in het periodiek systeem (Binas of Vrij proberen).', uitleg: `${e.naam} heeft atoomnummer ${e.Z}: ${e.Z} protonen.` })] }; },
    () => { const k = kies(['C-14', 'O-18', 'Fe-56', 'Co-60', 'Sr-90', 'I-131', 'Cs-137', 'Pb-208', 'U-235', 'U-238', 'Au-197', 'Tc-99', 'K-40', 'Ra-226']); const x = NUCLIDEN[k], s = k.split('-')[0];
      return { vraag: `Hoeveel neutronen heeft een kern ${nm(s)}-${x.A}?`, beeld: { kern: k }, stappen: [
        getalStap(`Stap 1. Hoeveel protonen heeft ${nm(s)}?`, x.Z, { hint: 'Het atoomnummer = het aantal protonen.' }),
        getalStap('Stap 2. Hoeveel neutronen zijn er?', x.A - x.Z, { hint: `Het getal ${x.A} is het massagetal: protonen + neutronen samen.`, uitleg: `${x.A} − ${x.Z} = ${x.A - x.Z} neutronen.` })] }; },
    () => ({ vraag: 'Telluur (127,6 u) is zwaarder dan jood (126,9 u). Toch staat telluur vóór jood.', beeld: { plaat: 'tabel', modus: 'soort', licht: [52, 53], tekst: { 52: '127,6', 53: '126,9' } }, stappen: [
      keuze('Waarom?', ['Telluur heeft minder protonen: 52 tegen 53', 'Jood is een gas', 'Mendelejev vergiste zich', 'Telluur is eerder ontdekt'], { uitleg: 'De volgorde gaat op atoomnummer, niet op massa.' })] }),
    () => { const z = kies([21, 31, 32, 43, 61, 72, 75, 87]); const rij = [z - 2, z - 1, z + 1, z + 2];
      return { vraag: `Moseley mat röntgenstraling van de elementen ${rij.map(q => BIJ_Z[q].sym + ' (' + q + ')').join(', ')}. Welk element ontbreekt?`, beeld: { plaat: 'moseley' }, stappen: [
        keuze('Kies het element.', [BIJ_Z[z].naam, BIJ_Z[z + 3].naam, BIJ_Z[z - 3].naam, BIJ_Z[z + 4].naam], { hint: 'Welk atoomnummer slaat de rij over?', uitleg: `Nummer ${z} ontbreekt: ${BIJ_Z[z].naam}.` })] }; },
    () => ({ vraag: 'Waarom vond niemand element 43 in de natuur?', beeld: { kern: 'Tc-98' }, stappen: [
      keuze('Kies het beste antwoord.', ['Alle vormen van technetium zijn radioactief en vervallen', 'Het is een gas dat ontsnapt', 'Het zit alleen in de zon', 'Het lost op in water'], { uitleg: 'Technetium heeft geen stabiele kern. Wat er ooit was, is vervallen.' })] }),
    () => ({ vraag: 'Wat zegt het atoomnummer van een element?', beeld: { kern: 'Au-197' }, stappen: [
      keuze('Kies.', ['Het aantal protonen in de kern', 'Het aantal neutronen in de kern', 'De massa van het atoom', 'Het aantal schillen'], {})] })
  ] },
  { id: 8, titel: 'Isotopen en atoommassa', ex: '0,76 × 35 + 0,24 × 37', desc: 'Isotopen en de gemiddelde atoommassa.', maak: [
    () => { const Z = kies([17, 29, 5, 35, 3, 31, 47, 37]); const iso = EIG_Z[Z].iso.filter(i => i[1] > 1); const gem = iso.reduce((t, [A, p]) => t + A * p, 0) / 100;
      return { vraag: `${hoofd(BIJ_Z[Z].naam)} bestaat uit ${iso.map(([A, p]) => `${String(p.toFixed(1)).replace('.', ',')} % ${BIJ_Z[Z].naam}-${A}`).join(' en ')}. Reken met de massagetallen.`, beeld: { plaat: 'isotopen', Z, verborgen: true }, stappen: [
        getalStap('Gemiddelde atoommassa (u, op 1 decimaal)', Math.round(gem * 10) / 10, { marge: 0.1, eenheid: 'u', hint: `Gewogen gemiddelde: ${iso.map(([A, p]) => `${String((p / 100).toFixed(3)).replace('.', ',')} × ${A}`).join(' + ')}`, uitleg: `Ongeveer ${String(gem.toFixed(2)).replace('.', ',')} u.` })] }; },
    () => { const [Z, goed, fout] = kies([[17, 35, 37], [29, 63, 65], [5, 11, 10], [3, 7, 6], [35, 79, 81]]); const m = BIJ_Z[Z].massa;
      return { vraag: `De atoommassa van ${BIJ_Z[Z].naam} is ${String(m).replace('.', ',')} u. Er zijn vooral twee isotopen: ${BIJ_Z[Z].naam}-${Math.min(goed, fout)} en ${BIJ_Z[Z].naam}-${Math.max(goed, fout)}.`, beeld: { plaat: 'tabel', modus: 'soort', licht: [Z] }, stappen: [
        keuze('Welke isotoop komt het meest voor?', [`${BIJ_Z[Z].naam}-${goed}`, `${BIJ_Z[Z].naam}-${fout}`], { hint: 'Het gemiddelde ligt dicht bij de isotoop die het meest voorkomt.' })] }; },
    () => { const [a, b] = kies([['C-12', 'C-13'], ['Cl-35', 'Cl-37'], ['U-235', 'U-238'], ['H-1', 'H-2']]);
      return { vraag: `${naamK(a)} en ${naamK(b)} zijn isotopen.`, beeld: { kern: b }, stappen: [
        keuze('Wat is hetzelfde?', ['Het aantal protonen', 'Het aantal neutronen', 'Het massagetal', 'De massa'], {}),
        getalStap('Hoeveel neutronen verschillen ze?', Math.abs(NUCLIDEN[b].A - NUCLIDEN[a].A), {})] }; }
  ] },
  { id: 3, titel: 'De bouw van het systeem', ex: 's · p · d · f', desc: 'Groepen, perioden en blokken.', maak: [
    () => { const e = kies(ELEMENTEN.filter(x => x.Z <= 56 && x.blok !== 'f')); const anderen = schud(ELEMENTEN.filter(x => x.Z <= 56 && x !== e && (x.g === e.g || x.p === e.p))).slice(0, 3);
      return { vraag: `Welk element staat in groep ${e.g}, periode ${e.p}?`, beeld: { plaat: 'tabel', modus: 'soort' }, stappen: [
        keuze('Kies het element.', [e.naam, ...anderen.map(x => x.naam)], { hint: 'Groep = kolom (1 t/m 18). Periode = rij.', uitleg: `${e.sym} (${e.naam}) staat in groep ${e.g}, periode ${e.p}.` })] }; },
    () => { const e = kies(ELEMENTEN.filter(x => x.Z <= 103)); const B = { s: 's-blok', p: 'p-blok', d: 'd-blok', f: 'f-blok' };
      return { vraag: `In welk blok staat ${e.naam} (${e.sym})?`, beeld: { plaat: 'tabel', modus: 'soort', licht: [e.Z] }, stappen: [
        keuze('Kies het blok.', [B[e.blok], ...Object.values(B).filter(b => b !== B[e.blok])], { hint: 's: groep 1–2 (en helium). d: groep 3–12. p: groep 13–18. f: de twee losse rijen.', uitleg: `${e.naam} staat in het ${B[e.blok]}.` })] }; },
    () => { const [b, n] = kies([['s', 2], ['p', 6], ['d', 10], ['f', 14], ['g', 18]]);
      return { vraag: `Hoeveel kolommen is het ${b}-blok breed?`, beeld: { plaat: 'tabel', modus: 'blok', acht: b === 'g' }, stappen: [
        getalStap('Aantal kolommen', n, { hint: 'De breedtes zijn 2, 6, 10, 14 en (voorspeld) 18.', uitleg: `Het ${b}-blok is ${n} kolommen breed: zoveel elektronen passen in die orbitalen.` })] }; },
    () => { const p = kies([1, 2, 3, 4, 5, 6, 7]), n = [2, 8, 8, 18, 18, 32, 32][p - 1];
      return { vraag: `Hoeveel elementen staan er in periode ${p}?`, beeld: { plaat: 'tabel', modus: 'blok' }, stappen: [
        getalStap('Aantal elementen', n, { hint: 'Tel ook de lanthaniden of actiniden mee in periode 6 en 7.', uitleg: `Periode ${p} heeft ${n} elementen.` })] }; },
    () => ({ vraag: 'Wat veranderde Glenn Seaborg in 1944 aan het periodiek systeem?', beeld: { plaat: 'tabel', modus: 'soort', licht: [89, 90, 91, 92, 93, 94, 95, 96] }, stappen: [
      keuze('Kies.', ['Hij zette actinium en de elementen erna in een eigen rij onder de tabel', 'Hij voegde de edelgassen toe', 'Hij ordende de elementen op atoommassa', 'Hij schrapte de lanthaniden'], { uitleg: 'Met die indeling vond hij americium (95) en curium (96).' })] }),
    () => ({ vraag: 'Waarom reageren elementen uit dezelfde groep op elkaar lijkende manieren?', beeld: { kern: 'Na-23' }, stappen: [
      keuze('Kies.', ['Ze hebben dezelfde buitenste elektronen', 'Ze hebben evenveel neutronen', 'Ze zijn even zwaar', 'Ze zijn in hetzelfde jaar ontdekt'], {})] })
  ] },
  { id: 9, titel: 'Trends in het systeem', ex: 'groter · kleiner', desc: 'Atoomstraal, ionisatie-energie en elektronegativiteit vergelijken.', maak: [
    () => groterVraag('r', 'Welk atoom is het grootst?', 'Naar beneden groter (extra schil); naar rechts kleiner (meer protonen trekken harder).'),
    () => groterVraag('ie', 'Welk atoom heeft de hoogste ionisatie-energie?', 'Naar rechts en naar boven hoger: de elektronen zitten dichter bij de kern of worden harder vastgehouden.'),
    () => groterVraag('en', 'Welk atoom heeft de hoogste elektronegativiteit?', 'Fluor is het hoogst; naar rechtsboven groter.'),
    () => ({ vraag: 'In een periode, van links naar rechts:', beeld: { plaat: 'tabel', modus: 'r' }, stappen: [keuze('Wat gebeurt er met de atoomstraal?', ['Die wordt kleiner', 'Die wordt groter', 'Die blijft gelijk'], { uitleg: 'Meer protonen trekken de elektronen in dezelfde schil dichterbij.' })] }),
    () => ({ vraag: 'Natrium geeft in een reactie makkelijk een elektron af, chloor neemt er makkelijk een op.', beeld: { plaat: 'trend', eig: 'ie', licht: [11, 17] }, stappen: [keuze('Wat past daarbij?', ['Natrium heeft een lage ionisatie-energie en chloor een hoge elektronegativiteit', 'Natrium heeft een hoge ionisatie-energie', 'Chloor is een metaal', 'Natrium is kleiner dan chloor'], {})] })
  ] },
  { id: 4, titel: 'De kern: trekken en duwen', ex: 'Pb 82 · Bi 83', desc: 'Krachten in de kern en de grens van stabiel.', maak: [
    () => ({ vraag: 'Welke kracht werkt door de hele kern heen?', beeld: { plaat: 'krachten' }, stappen: [
      keuze('Kies.', ['De elektrische afstoting tussen protonen', 'De sterke kracht', 'De zwaartekracht tussen neutronen', 'Geen enkele kracht'], { uitleg: 'De sterke kracht reikt alleen tot de buren. De afstoting werkt tussen álle protonen.' })] }),
    () => ({ vraag: 'Waarom hebben zware kernen veel meer neutronen dan protonen?', beeld: { kern: 'Pb-208' }, stappen: [
      keuze('Kies.', ['Neutronen trekken mee, maar duwen niet', 'Neutronen zijn lichter', 'Neutronen stoten protonen af', 'Neutronen zijn positief'], {})] }),
    () => { const e = kies(['Fe', 'Au', 'Pb', 'Kr', 'Sn', 'Tc', 'Pm', 'Bi', 'Po', 'U', 'Ra', 'Hg'].map(s => BIJ_SYM[s]));
      return { vraag: `Heeft ${e.naam} (${e.Z}) een stabiele kern?`, beeld: { plaat: 'tabel', modus: 'soort', licht: [e.Z] }, stappen: [
        keuze('Kies.', e.stabiel ? ['Ja', 'Nee'] : ['Nee', 'Ja'], { hint: 'Tot en met lood (82) hebben elementen een stabiele vorm, op twee uitzonderingen na: 43 en 61.', uitleg: e.stabiel ? `${e.naam} heeft een stabiele kern.` : `Alle vormen van ${e.naam} zijn radioactief${e.Z === 83 ? ' (al vervalt bismut-209 heel traag)' : ''}.` })] }; },
    () => ({ vraag: 'Wat is het zwaarste element met een stabiele kern?', beeld: { plaat: 'tabel', modus: 'stabiel' }, stappen: [
      keuze('Kies.', ['Lood (82)', 'Bismut (83)', 'Uraan (92)', 'Goud (79)'], { uitleg: 'Bismut vervalt ook, al duurt het ongeveer 2·10¹⁹ jaar.' })] }),
    () => { const n = kies([1, 2, 3, 4]), t = kies([['8 dagen', 8, 'dagen'], ['30 jaar', 30, 'jaar'], ['5700 jaar', 5700, 'jaar'], ['6 uur', 6, 'uur']]), pct = 100 / 2 ** n;
      return { vraag: `Een radioactieve stof heeft een halveringstijd van ${t[0]}. Hoeveel procent is er na ${n * t[1]} ${t[2]} nog over?`, beeld: { plaat: 'halveringstijden' }, stappen: [
        getalStap('Percentage dat over is', pct, { marge: 0.1, eenheid: '%', hint: 'Elke halveringstijd blijft de helft over. Hoe vaak past de halveringstijd erin?', uitleg: `${n} halveringstijd${n > 1 ? 'en' : ''}: 100 % → ${Array.from({ length: n }, (_, i) => String(100 / 2 ** (i + 1)).replace('.', ',') + ' %').join(' → ')}.` })] }; },
    () => ({ vraag: 'Bismut-209 vervalt met een halveringstijd van ongeveer 2·10¹⁹ jaar. Het heelal is ongeveer 1,4·10¹⁰ jaar oud.', beeld: { kern: 'Bi-209' }, stappen: [
      keuze('Wat betekent dat voor een stuk bismut thuis?', ['Er vervalt in een mensenleven bijna niets: je kunt het gewoon houden', 'Het is binnen een jaar verdwenen', 'Het is gevaarlijker dan uraan', 'Het wordt vanzelf lood'], {})] })
  ] },
  { id: 5, titel: 'Een nieuw element maken', ex: '20 + 98 = 118', desc: 'Protonen optellen, vervalketens en 119.', maak: [
    () => { const [b, d] = kies([[['Ca', 20, 48], ['Cf', 98, 249]], [['Ca', 20, 48], ['Bk', 97, 249]], [['Ca', 20, 48], ['Pu', 94, 244]], [['Zn', 30, 70], ['Bi', 83, 209]], [['Ti', 22, 50], ['Pu', 94, 244]], [['Zn', 30, 70], ['Pb', 82, 208]], [['Fe', 26, 58], ['Pb', 82, 208]], [['Ni', 28, 64], ['Bi', 83, 209]]]); const z = b[1] + d[1], el = BIJ_Z[z];
      return { vraag: `Een versneller schiet ${nm(b[0])} (${b[1]} protonen) op een trefplaat van ${nm(d[0])} (${d[1]} protonen). De kernen smelten samen.`, beeld: { plaat: 'fusie', bundel: b, doel: d, uitkomst: '?' }, stappen: [
        getalStap('Stap 1. Hoeveel protonen heeft de nieuwe kern?', z, { hint: 'Bij samensmelten tellen de protonen op.' }),
        keuze('Stap 2. Welk element is dat?', [el.naam, BIJ_Z[z - 1].naam, BIJ_Z[z + 1 > 118 ? z - 2 : z + 1].naam, BIJ_Z[z - 3].naam], { hint: 'Zoek atoomnummer ' + z + ' op.', uitleg: `${b[1]} + ${d[1]} = ${z}: ${el.naam} (${el.sym}).` })] }; },
    () => { const [z, d] = kies([[119, 'berkelium (97)'], [120, 'californium (98)']]);
      return { vraag: `Je wilt element ${z} maken met een bundel titaan (22 protonen). Welke trefplaat heb je nodig?`, beeld: { plaat: 'fusie', bundel: ['Ti', 22, 50], doel: ['?', z - 22, ''], uitkomst: String(z) }, stappen: [
        keuze('Kies de trefplaat.', [d, z === 119 ? 'californium (98)' : 'berkelium (97)', 'curium (96)', 'einsteinium (99)'], { hint: `${z} − 22 = ?`, uitleg: `${z} − 22 = ${z - 22}: ${d}.` })] }; },
    () => { const k = kies(['Og-294', 'Lv-293', 'Fl-289', 'Ts-294', 'Cn-285', 'U-238', 'Ra-226', 'Po-210']); const x = NUCLIDEN[k], s = k.split('-')[0];
      return { vraag: `${nm(s)}-${x.A} zendt een alfadeeltje uit (2 protonen + 2 neutronen).`, beeld: { kern: k }, stappen: [
        getalStap('Stap 1. Wat is het massagetal van de nieuwe kern?', x.A - 4, { hint: 'Er gaan 4 deeltjes uit de kern.' }),
        getalStap('Stap 2. Wat is het atoomnummer van de nieuwe kern?', x.Z - 2, { hint: 'Er gaan 2 protonen weg.', uitleg: `${BIJ_Z[x.Z - 2].naam}-${x.A - 4}.` })] }; },
    () => ({ vraag: 'Een nieuw atoom bestaat maar een duizendste seconde. Hoe weten onderzoekers dat het er was?', beeld: { kern: 'Og-294', verval: true }, stappen: [
      keuze('Kies.', ['Een detector meet een keten van vervallingen die eindigt bij een bekende kern', 'Ze zien het atoom onder een microscoop', 'Ze wegen het nieuwe atoom', 'Ze ruiken een nieuwe geur'], {})] }),
    () => ({ vraag: 'De trefplaat van berkelium wordt "een klok" genoemd.', beeld: { kern: 'Bk-249', verval: true }, stappen: [
      keuze('Waarom?', ['Berkelium vervalt zelf: na ongeveer 330 dagen is de helft weg', 'De trefplaat tikt bij elke botsing', 'Berkelium wordt zwaarder door de bundel', 'De versneller staat maar een jaar aan'], {})] }),
    () => ({ vraag: 'Met een bundel calcium (20 protonen) is element 119 niet goed te maken.', beeld: { plaat: 'fusie', bundel: ['Ca', 20, 48], doel: ['Es', 99, 254], uitkomst: '119' }, stappen: [
      keuze('Waarom niet?', ['Er is veel te weinig einsteinium (99) voor een trefplaat', 'Calcium is te zwaar', '119 bestaat niet', 'Calcium heeft geen protonen'], {})] })
  ] },
  { id: 6, titel: 'Het eiland van stabiliteit', ex: 'N = 184', desc: 'Magische getallen en langer levende kernen.', maak: [
    () => { const [g, f] = kies([['82', ['80', '100', '64']], ['126', ['120', '130', '100']], ['50', ['40', '60', '54']], ['20', ['18', '24', '30']]]);
      return { vraag: 'Welk getal is een magisch getal?', beeld: { plaat: 'kaart' }, stappen: [keuze('Kies.', [g, ...f], { hint: 'Magische getallen: 2, 8, 20, 28, 50, 82, 126.', uitleg: `${g} vult een schil in de kern.` })] }; },
    () => { const k = kies(['Cn-285', 'Cn-277', 'Og-294', 'Fl-289', 'Pb-208', 'Ts-294']); const x = NUCLIDEN[k], s = k.split('-')[0];
      return { vraag: `Hoeveel neutronen heeft ${nm(s)}-${x.A}? (${nm(s)} heeft ${x.Z} protonen.)`, beeld: { plaat: 'kaart', zoom: 'zwaar', licht: [k] }, stappen: [
        getalStap('Aantal neutronen', x.A - x.Z, { hint: 'Neutronen = massagetal − protonen.', uitleg: `${x.A} − ${x.Z} = ${x.A - x.Z}.` })] }; },
    () => ({ vraag: 'Wat bedoelen natuurkundigen met het eiland van stabiliteit?', beeld: { plaat: 'kaart', zoom: 'zwaar' }, stappen: [
      keuze('Kies.', ['Superzware kernen die veel langer leven dan hun buren, maar niet echt stabiel zijn', 'Een eiland waar nieuwe elementen worden gemaakt', 'Kernen die nooit vervallen', 'Het gebied van de stabiele lichte kernen'], {})] }),
    () => ({ vraag: 'Waarom komen onderzoekers moeilijk bij het eiland?', beeld: { kern: 'Cn-285' }, stappen: [
      keuze('Kies.', ['De nieuwe kern is heet en schiet neutronen weg', 'De kernen zijn te zwaar om te wegen', 'Er zijn geen versnellers', 'Het eiland ligt bij te weinig protonen'], { uitleg: 'Daardoor heeft de kern juist minder neutronen dan nodig.' })] }),
    () => ({ vraag: 'Wanneer telt een nieuwe kern officieel als element?', beeld: { kern: 'Og-294' }, stappen: [
      keuze('Kies.', ['Als hij minstens 10⁻¹⁴ seconde bestaat', 'Als hij minstens één jaar bestaat', 'Als er minstens 100 atomen zijn', 'Als hij stabiel is'], { uitleg: 'Zo lang duurt het ongeveer voordat de kern elektronen om zich heen heeft.' })] }),
    () => ({ vraag: 'Copernicium-285 leeft veel langer dan copernicium-277.', beeld: { plaat: 'kaart', zoom: 'zwaar', licht: ['Cn-277', 'Cn-285'] }, stappen: [
      getalStap('Hoeveel neutronen heeft Cn-285 meer dan Cn-277?', 8, { hint: '285 − 277' }),
      keuze('Wat laat dat zien?', ['Kernen dichter bij 184 neutronen leven langer', 'Meer neutronen maakt een kern altijd zwakker', 'Copernicium is stabiel', 'Het aantal protonen verandert'], {})] })
  ] },
  { id: 7, titel: 'Elektronen en relativiteit', ex: 'Au · 0,58 c', desc: 'Goud, 137 en de achtste periode.', maak: [
    () => ({ vraag: 'Waarom is goud geel en zilver niet?', beeld: { plaat: 'goud' }, stappen: [
      keuze('Kies.', ['Bij goud zijn de binnenste elektronen zo snel dat de relativiteitstheorie de energieën verschuift', 'Goud bevat zwavel', 'Goud weerkaatst alleen geel licht omdat het zwaar is', 'Zilver is oxide'], {})] }),
    () => { const e = BIJ_SYM[kies(['Ag', 'Au', 'Hg', 'Pb', 'U', 'Og'])], v = Math.round(e.Z / 137 * 100) / 100;
      return { vraag: `Schat met Z / 137 de snelheid van de binnenste elektronen van ${e.naam} (Z = ${e.Z}), als deel van de lichtsnelheid.`, beeld: { plaat: 'goud' }, stappen: [
        getalStap('Deel van de lichtsnelheid (bijvoorbeeld 0,5)', v, { marge: 0.02, hint: `${e.Z} / 137 = ?`, uitleg: `${e.Z} / 137 ≈ ${String(v).replace('.', ',')}.` })] }; },
    () => ({ vraag: 'Iemand zegt: "Het periodiek systeem stopt bij element 137."', beeld: { kern: 'Og-294', wolk: true }, stappen: [
      keuze('Klopt dat?', ['Nee: dat geldt alleen als je de kern als punt ziet; de grens van de theorie ligt rond 170', 'Ja: element 137 kan niet bestaan', 'Ja: er zijn maar 137 vakjes', 'Nee: er is geen enkele grens'], {})] }),
    () => ({ vraag: 'Wat voorspellen berekeningen voor oganesson bij kamertemperatuur?', beeld: { plaat: 'tabel', modus: 'soort', licht: [118] }, stappen: [
      keuze('Kies.', ['Een reactieve vaste stof', 'Een edelgas zoals neon', 'Een vloeibaar metaal', 'Het bestaat niet'], {})] }),
    () => ({ vraag: 'Seaborg voorspelde in de achtste periode een nieuw blok.', beeld: { plaat: 'tabel', modus: 'blok', acht: true }, stappen: [
      getalStap('Hoeveel kolommen breed is dat g-blok?', 18, { hint: 'De breedtes gaan 2, 6, 10, 14, … met stappen van 4.' })] }),
    () => ({ vraag: 'Element 119 heeft nog geen echte naam. Wat is de tijdelijke naam?', beeld: { plaat: 'tabel', modus: 'blok', acht: true }, stappen: [
      keuze('Kies.', ['ununennium', 'unnilquadium', 'oganesson', 'eka-aluminium'], { uitleg: 'Un-un-enn: 1-1-9. Unnilquadium (1-0-4) was de oude naam van element 104.' })] })
  ] }
];
