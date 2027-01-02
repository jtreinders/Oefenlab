// Controle van de hulpteksten bij Uitleg (proef, issue #2233). Draai: node bronnen/uitleghulp/controle.mjs [--verslag]
// Per lab: elke uitlegstap heeft hulp of een reden (`geen`), elke sleutel hoort bij een bestaande stap,
// elke link wijst naar een bestaand bestand of een bestaande stap, en geen tekst is leeg.
import { readFileSync, existsSync, statSync, readdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '../..'), SITE = resolve(ROOT, 'site');
globalThis.window = globalThis;
globalThis.document = { getElementById: () => ({}), head: { appendChild() {} }, createElement: () => ({}), addEventListener() {} };
await import(pathToFileURL(resolve(SITE, 'gedeeld/uitleghulp.js')));
const lees = p => readFileSync(resolve(ROOT, p), 'utf8');
const alle = (tekst, re) => [...tekst.matchAll(re)].map(m => m[1]);
const stuk = (tekst, van, tot) => tekst.slice(tekst.indexOf(van), tekst.indexOf(tot, tekst.indexOf(van)));
const laad = async p => import(pathToFileURL(resolve(ROOT, p)));

/* Biologielabs op labschil.js: stappen uit REEKSEN in inhoud.js, hulp uit uitleghulp.js in dezelfde map. */
const bio = (naam, map, pagina = `biologie/${map}/index.html`) => ({ naam, vak: 'biologie', pagina,
  stappen: () => alle(stuk(lees(`site/biologie/${map}/inhoud.js`), 'export const REEKSEN', 'export const NASLAG'), /\{ id: '([^']+)', t:/g),
  hulp: async () => (await laad(`site/biologie/${map}/uitleghulp.js`)).HULP });
/* De vmbo-pagina van een biologielab: vmbo-inhoud.js en vmbo-hulp.js in dezelfde map. Havo gebruikt dezelfde stap-ID's als vwo; de eigen stappen staan in havo.js en vallen onder de tests in bronnen/tests. */
const bioVmbo = (naam, map) => ({ naam: `${naam} (vmbo)`, vak: 'biologie', pagina: `biologie/${map}/vmbo.html`,
  stappen: () => alle(stuk(lees(`site/biologie/${map}/vmbo-inhoud.js`), 'export const REEKSEN', 'export const NASLAG'), /\{ id: '([^']+)', t:/g),
  hulp: async () => (await laad(`site/biologie/${map}/vmbo-hulp.js`)).HULP });

/* Aardrijkskundelabs met een eigen opbouw van de uitleg (ronde 13 van #2276): hulp uit uitleghulp.js in dezelfde map. */
const aard = (naam, map, stappen) => ({ naam, vak: 'aardrijkskunde', pagina: `aardrijkskunde/${map}/index.html`, stappen,
  hulp: async () => (await laad(`site/aardrijkskunde/${map}/uitleghulp.js`)).HULP });

/* Natuurkundelabs met de uitleg in index.html: stappen uit REEKSEN, hulp uit uitleghulp.js in dezelfde map. */
const nat = (naam, map) => ({ naam, vak: 'natuurkunde', pagina: `natuurkunde/${map}/index.html`,
  stappen: () => alle(stuk(lees(`site/natuurkunde/${map}/index.html`), 'const REEKSEN = [', 'const REEKS_LU'), /\{ id: '([^']+)', t:/g),
  hulp: async () => (await laad(`site/natuurkunde/${map}/uitleghulp.js`)).HULP });

/* Natuurkundelabs met één rij stappen in WALK (ronde 4 van #2276): stappen uit de pagina of uit een los script, hulp uit een eigen bestand. */
const walk = (naam, pagina, hulp, bron = pagina) => ({ naam, vak: 'natuurkunde', pagina: `natuurkunde/${pagina}`,
  stappen: () => alle(stuk(lees(`site/natuurkunde/${bron}`).replace(/const WALK ?= ?\[/, 'const WALK=['), 'const WALK=[', '\n];'), /\{id: ?'([^']+)', ?(?:vwo: true, )?t: ?'/g),
  hulp: async () => (await laad(`site/natuurkunde/${hulp}`)).HULP });

/* Labs van Koken: stappen uit WALK in uitleg.js, hulp uit uitleghulp.js in dezelfde map. */
const koken = (naam, map) => ({ naam, vak: 'koken', pagina: `koken/${map}/index.html`,
  stappen: () => alle(lees(`site/koken/${map}/uitleg.js`), /\{id: '([^']+)', t: '/g),
  hulp: async () => (await laad(`site/koken/${map}/uitleghulp.js`)).HULP });

/* Labs over de atoomkern: stappen uit STAPPEN in inhoud.js, hulp uit uitleghulp.js in dezelfde map. */
const atoomkern = (naam, map) => ({ naam, vak: 'natuurkunde', pagina: `natuurkunde/${map}/index.html`,
  stappen: () => alle(stuk(lees(`site/natuurkunde/${map}/inhoud.js`), 'export const STAPPEN', '\n];'), /\{ id: '([^']+)', t: '/g),
  hulp: async () => (await laad(`site/natuurkunde/${map}/uitleghulp.js`)).HULP });

/* Labs waarvan de uitleg een blad met kopjes of een onderwerpkeuze is (ronde 8 van #2276): de lijst STAPPEN staat in het hulpbestand;
   nu leest de ID's of het aantal in de pagina zelf. Wijken die af, dan zijn er geen stappen en faalt de controle. */
const blad = (naam, pagina, hulp, nu) => ({ naam, vak: 'natuurkunde', pagina: `natuurkunde/${pagina}`,
  stappen: async () => { const S = (await laad(`site/natuurkunde/${hulp}`)).STAPPEN, uit = nu(lees(`site/natuurkunde/${pagina}`)); return (typeof uit === 'number' ? uit === S.length : uit.join() === S.join()) ? S : []; },
  hulp: async () => (await laad(`site/natuurkunde/${hulp}`)).HULP });

/* Scheikundelabs met de uitleg in WALK in app.js: stappen uit WALK, hulp uit uitleghulp.js in dezelfde map. */
const sk = (naam, map) => ({ naam, vak: 'scheikunde', pagina: `scheikunde/${map}/index.html`,
  stappen: () => alle(stuk(lees(`site/scheikunde/${map}/app.js`), 'const WALK = [', 'const walk ='), /\{id: '([^']+)', t:/g),
  hulp: async () => (await laad(`site/scheikunde/${map}/uitleghulp.js`)).HULP });

/* Taallabs op gedeeld/taallab.js: elk databestand met `hulp` doet vanzelf mee. Stappen: de uitleg, elk voorbeeld, het stappenplan en de beslisboom. */
const TAALLABS = [];
for (const [vak, map] of [['engels', 'grammatica'], ['frans', 'grammatica'], ['duits', 'grammatica'], ['nederlands', 'spelling']])
  for (const f of readdirSync(resolve(SITE, vak, map)).filter(f => existsSync(resolve(SITE, vak, map, f.replace(/\.js$/, '.html'))) && f.endsWith('.js'))) {
    const d = (await laad(`site/${vak}/${map}/${f}`)).default; if (!d?.hulp) continue;
    TAALLABS.push({ naam: d.titel, vak, pagina: `${vak}/${map}/${f.replace(/\.js$/, '.html')}`, hulp: () => d.hulp,
      stappen: () => ['wat', ...d.uitleg.voorbeelden.map((v, i) => v.id || `voorbeeld ${i + 1} zonder ID`), 'zo-doe-je-het', ...(d.uitleg.boom ? ['boom'] : [])] });
  }

/* Klassiek rekenen: de lessen van een lab op klassiek-rekenblad.js, of een eigen lijst; hulp uit klassiek-uitleghulp.js. */
const klassiek = (naam, id, stappen = async () => (await laad(`site/rekenen/${id}.js`)).lab.lessen.map(l => l.id)) => ({ naam, vak: 'rekenen', pagina: `rekenen/${id}.html`,
  stappen: async () => [...new Set(await stappen())], hulp: async () => (await laad('site/rekenen/klassiek-uitleghulp.js')).HULP[id] });
/* Leeslabs van Nederlands: de stap-ID staat bij `uid` in dias(). Een ID met ${…} hoort bij een lijst stappen; `reeks` geeft dan alle ID's. */
const lees5 = (naam, map, js, reeks = {}) => ({ naam, vak: 'nederlands', pagina: `nederlands/${map}/index.html`,
  stappen: () => alle(stuk(lees(`site/nederlands/${map}/${js}`), 'const SLEUTEL', 'let UITLEG'), /uid: ['`]([^'`]+)['`]/g).flatMap(id => reeks[id] || [id]),
  hulp: async () => (await laad(`site/nederlands/${map}/uitleghulp.js`)).HULP });

/* Grammaticalab: per onderwerp een kleine pagina met vier vaste plekken; index.html laat dezelfde hulp zien. */
const grammatica = (naam, id, bestand) => ({ naam, vak: 'nederlands', pagina: `nederlands/grammaticalab/${bestand}.html`,
  stappen: async () => (await laad('site/nederlands/grammaticalab/uitleghulp.js')).PLEKKEN,
  hulp: async () => (await laad('site/nederlands/grammaticalab/uitleghulp.js')).HULP[id] });
const GRAMMATICA = (await laad('site/nederlands/grammaticalab/uitleg.js')).ONDERWERPEN.map(o => grammatica(o.naam, o.id, o.naam.toLowerCase().replaceAll(' ', '-')));

/* Taallabs op nederlands/taallabs/taal.js: per lab een eigen soort stap. */
const taal = (naam, map, stappen) => ({ naam, vak: 'nederlands', pagina: `nederlands/taallabs/${map}/index.html`, stappen,
  hulp: async () => (await laad(`site/nederlands/taallabs/${map}/uitleghulp.js`)).HULP });
const TAALJS = [
  taal('Nederlands leren (NT2)', 'nt2', async () => (await laad('site/nederlands/taallabs/nt2/lessen.js')).lessen.map(l => l.id)),
  taal('Gesprekken voeren', 'gesprek', () => ['kort', 'lang'].flatMap(s => [1, 2, 3].map(i => `${s}-${i}`))),
  taal('Uitspraak', 'uitspraak', async () => [...new Set(Object.values((await laad('site/nederlands/taallabs/uitspraak/voorbeelden.js')).voorbeelden).flat().map(v => v.soort.split(' ')[0].toLowerCase()))]),
  taal('Klankmaker', 'klankmaker', () => alle(stuk(lees('site/nederlands/taallabs/klankmaker/app.js'), 'const HULP_IDS = [', '];'), /'([^']+)'/g))
];

/* Wiskundelabs uit bronnen/wiskundelab/: stappen uit WALKS in lab.js, hulp uit hulp.js in dezelfde map. */
const wis = (naam, id) => ({ naam, vak: 'wiskunde', pagina: `wiskunde/${id}.html`,
  stappen: () => alle(stuk(lees(`bronnen/wiskundelab/labs/${id}/lab.js`), 'const WALKS=[', 'const LAB='), /\{id:'([^']+)',t:/g),
  hulp: async () => new Function(lees(`bronnen/wiskundelab/labs/${id}/hulp.js`) + ';return HULP;')() });

/* Wiskundelabs met een los hulpbestand (gewoon script) dat window[naam] zet; de tekenhulp is site/wiskunde/uitlegbeeld.js. */
await laad('site/wiskunde/uitlegbeeld.js');
await laad('site/wiskunde/uitlegvlak.js');
await laad('site/wiskunde/meetinstrumenten.js');
await laad('site/wiskunde/uitlegrooster.js');
const wisLos = (naam, pagina, hulpbestand, sleutel, stappen) => ({ naam, vak: 'wiskunde', pagina: `wiskunde/${pagina}`, stappen,
  hulp: async () => { await laad(`site/wiskunde/${hulpbestand}`); return window[sleutel]; } });
const uitWalks = bestand => () => alle(stuk(lees(`site/wiskunde/${bestand}`), 'const WALKS=[', 'let WI=0'), /\{id:'([^']+)',t:/g);

/* Labs voor het hoger onderwijs met de uitleg in WALK in index.html: hulp uit uitleghulp.js in dezelfde map. */
const hoger = (naam, map) => ({ naam, vak: 'hoger onderwijs', pagina: `hoger-onderwijs/${map}/index.html`,
  stappen: () => alle(stuk(lees(`site/hoger-onderwijs/${map}/index.html`), 'const WALK=[', 'let W=0'), /\{id:'([^']+)',t:/g),
  hulp: async () => (await laad(`site/hoger-onderwijs/${map}/uitleghulp.js`)).HULP });

/* De drie pagina's van Buffers (gebouwd uit bronnen/buffers/): stappen uit STAPPEN, hulp in een eigen bestand per pagina. */
const buffers = (naam, pagina, stappen, hulp) => ({ naam, vak: 'scheikunde', pagina: `scheikunde/buffers/${pagina}.html`,
  stappen: () => alle(stuk(lees(`site/scheikunde/buffers/${stappen}.js`), 'export const STAPPEN=[', '\n];'), /\{id:'([^']+)',t:/g),
  hulp: async () => (await laad(`site/scheikunde/buffers/${hulp}.js`)).HULP });

/* Labs met de uitleg per onderdeel in kern.js (Starten met NaSk en verwante labs): stappen uit UITLEG, hulp uit uitleghulp.js in dezelfde map. */
const kern = (naam, map) => ({ naam, vak: map.split('/')[0], pagina: `${map}/index.html`,
  stappen: async () => Object.values((await laad(`site/${map}/kern.js`)).UITLEG).flat().map(s => s.id),
  hulp: async () => (await laad(`site/${map}/uitleghulp.js`)).HULP });

/* Scheikundelabs met de uitleg in WALK in index.html (Verbranden en blussen, Ontleden en aantonen). */
const skIndex = (naam, map) => ({ naam, vak: 'scheikunde', pagina: `scheikunde/${map}/index.html`,
  stappen: () => alle(stuk(lees(`site/scheikunde/${map}/index.html`), 'const WALK=[', '\n];'), /\{id:'([^']+)',t:/g),
  hulp: async () => (await laad(`site/scheikunde/${map}/uitleghulp.js`)).HULP });
/* Formules en namen, Reactievergelijkingen: stappen met een vaste uid; een zelfgekozen stof of reactie gebruikt dezelfde ID's. */
const skLos = (naam, bestand, re) => ({ naam, vak: 'scheikunde', pagina: `scheikunde/${bestand}.html`,
  stappen: () => [...new Set(alle(lees(`site/scheikunde/${bestand}.html`), re))],
  hulp: async () => (await laad(`site/scheikunde/${bestand}-uitleghulp.js`)).HULP });

/* Stoffen, Scheidingsmethoden, Meten en eenheden, Atomen en ionen en Materiaaleigenschappen delen één bron (bronnen/stoffenlab/): stappen met een vaste uid, hulp in src/uitleghulp.js. */
const stoffen = (naam, bestand, delen, vak = 'scheikunde') => { const hoort = id => delen.includes(id.split('-')[0]); return { naam, vak, pagina: `${vak}/${bestand}.html`,
  stappen: () => ['walks', 'rekenen', 'concentratie', 'onderbouw', 'scheidingsproef', 'deeltjes', 'deel3d', 'isotopen'].flatMap(f => alle(lees(`bronnen/stoffenlab/src/${f}.js`), /(?:uid:'|STEP_SCH\(')([a-z]+-[^']+)'/g)).filter(hoort),
  hulp: async () => { await laad('site/scheikunde/uitlegbeeld.js'); await laad('site/scheikunde/stoffen-hulpbeelden.js'); await laad('bronnen/stoffenlab/src/uitleghulp.js'); await laad('site/natuurkunde/materialenlab-hulpbeelden.js'); await laad('site/natuurkunde/gaslab-hulpbeelden.js'); await laad('bronnen/stoffenlab/src/uitleghulp-gas.js'); return { ...Object.fromEntries(Object.entries(window.HULP_STOFFEN).filter(([id]) => hoort(id))), ...(window.HULP_VERVOLG?.[bestand] && { vervolg: window.HULP_VERVOLG[bestand] }) }; } }; };

/* Technieklabs (#2276, ronde 7). `techWalk`: stappen in WALK in index.html (Overbrengingen, Hydrauliek en ronde 10). `machines`: labs op techniek/machines/app.js,
   met de ID's in `stapIds` naast `steps`; elke stap moet een ID hebben. */
/* Technieklab met `stapIds` naast de stappen in een los lesbestand: geef de lijst onderdelen; elk onderdeel heeft evenveel IDs als stappen. */
const techLessen = (naam, map, bestand, delen) => ({ naam, vak: 'techniek', pagina: `techniek/${map}/index.html`,
  stappen: async () => delen(await laad(`site/techniek/${map}/${bestand}`)).flatMap(d => d.stapIds?.length === (d.steps ?? d.stappen ?? d.les).length ? d.stapIds : [`${naam}: aantal IDs klopt niet`]),
  hulp: async () => (await laad(`site/techniek/${map}/uitleghulp.js`)).HULP });
const techWalk = (naam, map) => ({ naam, vak: 'techniek', pagina: `techniek/${map}/index.html`,
  stappen: () => alle(stuk(lees(`site/techniek/${map}/index.html`), 'const WALK=[', '\n];'), /\{id:'([^']+)',t:/g),
  hulp: async () => (await laad(`site/techniek/${map}/uitleghulp.js`)).HULP });
const instap = (naam, map) => ({ naam, vak: 'techniek', pagina: `techniek/${map}/index.html`,
  stappen: async () => (await laad(`site/techniek/${map}/uitleg.js`)).WALK.map(s => s.id),
  hulp: async () => (await laad(`site/techniek/${map}/uitleghulp.js`)).HULP });
const machineProef = (naam, map, pagina, bron) => ({ naam, vak: 'techniek', pagina: `techniek/${map}/${pagina}.html`,
  stappen: async () => (await laad(`site/techniek/${map}/${bron}lessen.js`)).lessen.flatMap(m => m.steps.map((_, i) => m.stapIds[i])),
  hulp: async () => (await laad(`site/techniek/${map}/${bron}hulp.js`)).HULP });
const machines = (naam, map) => ({ naam, vak: 'techniek', pagina: `techniek/${map}/index.html`,
  stappen: async () => (await laad(`site/techniek/${map}/modules.js`)).modules.flatMap(m => m.steps.map((s, i) => m.stapIds?.[i] ?? `${m.id}: '${s[0]}' heeft geen ID`)),
  hulp: async () => (await laad(`site/techniek/${map}/uitleghulp.js`)).HULP });
/* Zes biologielabs voor onderbouw en vmbo: hulp en animaties in gewone scripts (uitleghulp.js en hulpbeelden.js), met de bouwstenen uit biologie/hulpbeeld.js. */
const onderbouwBio = (naam, pagina, map, hulpnaam, stappen) => ({ naam, vak: 'biologie', pagina: `biologie/${pagina}`, stappen,
  hulp: async () => { for (const f of ['hulpbeeld.js', `${map}/hulpbeelden.js`, `${map}/uitleghulp.js`]) await laad(`site/biologie/${f}`); return window[hulpnaam]; } });
const UITLEG_ID = /\{id: '([^']+)', (?:niv: 'vwo', )?titel:/g;

/* Rekenlabs: een stap is hier een vaardigheid (één knop per vaardigheid). Hulp voor alle rekenlabs staat in één bestand; vaardigheden uit site/rekenen/labs.js. */
const { labPerId, leerlijn } = await laad('site/rekenen/labs.js'), { skills: REKENSKILLS } = await laad('site/wiskunde/rekenlab/skills.mjs'), REKENHULP = (await laad('site/wiskunde/rekenlab/uitleg/hulp.mjs')).HULP;
Object.assign(window.UitlegHulp.animaties, (await laad('site/wiskunde/rekenlab/uitleg/hulp-animaties.mjs')).ANIMATIES);
const rekenen = id => { const lab = labPerId.get(id); return { naam: 'Rekenen, ' + lab.titel, vak: 'rekenen', pagina: `rekenen/${id}.html`,
  stappen: () => lab.vaardigheden,
  /* Voorkennis en vervolg staan bij rekenlabs bovenaan de pagina (site/rekenen/lab.js), niet in de hulp. */
  leerlijn: () => { const { voorkennis, vervolg } = leerlijn(id, REKENSKILLS), eigen = l => resolve(SITE, `rekenen/${l.id}.html`);
    return { voor: voorkennis.map(eigen), na: [...vervolg.map(eigen), ...[...lab.verder || [], ...lab.wiskunde || []].map(([, p]) => resolve(SITE, p))] }; },
  hulp: async () => Object.fromEntries(Object.entries(REKENHULP).filter(([k]) => lab.vaardigheden.includes(k))) }; };
const REKENLABS = ['hele-getallen', 'optellen-aftrekken', 'tafels', 'delen', 'rekenregels', 'delers-veelvouden', 'breuken', 'rekenen-met-breuken', 'kommagetallen', 'rekenen-met-kommagetallen', 'negatieve-getallen', 'machten-wortels', 'schatten-rekenmachine', 'procenten', 'verhoudingen', 'breuk-van-hoeveelheid', 'procentuele-verandering', 'snelheid-prijs', 'geld-budget', 'schaal', 'maten-omrekenen', 'tijd', 'omtrek-oppervlakte', 'cirkel', 'inhoud', 'ruimtefiguren', 'hoeken-figuren', 'plaats-symmetrie', 'pythagoras', 'tabellen', 'groei', 'patronen', 'grafieken', 'diagrammen', 'gemiddelde', 'kans', 'meten', 'formules', 'vergelijkingen'];

/* Zes sporten op lo/sportapp.js: stappen uit kaarten in inhoud.js, hulp uit uitleghulp.js in dezelfde map. */
const sport = (naam, map) => ({ naam, vak: 'lichamelijke opvoeding', pagina: `lo/${map}/index.html`,
  stappen: async () => Object.values((await laad(`site/lo/${map}/inhoud.js`)).kaarten).flat().map(k => k.id ?? `'${k.titel}' heeft geen ID`),
  hulp: async () => (await laad(`site/lo/${map}/uitleghulp.js`)).HULP });

const LABS = [
  { naam: 'Relativiteit', vak: 'natuurkunde', pagina: 'natuurkunde/relativiteit/index.html',
    stappen: () => alle(stuk(lees('site/natuurkunde/relativiteit/index.html'), 'const REEKSEN = [', 'const REEKS_LU'), /\{ id: '([^']+)', t:/g),
    hulp: async () => (await laad('site/natuurkunde/relativiteit/uitleghulp.js')).HULP },
  { naam: 'Chemisch evenwicht', vak: 'scheikunde', pagina: 'scheikunde/evenwicht/index.html',
    stappen: () => alle(stuk(lees('site/scheikunde/evenwicht/app.js'), 'const WALK = [', 'const walk ='), /\{uid: '([^']+)', t:/g),
    hulp: async () => (await laad('site/scheikunde/evenwicht/uitleghulp.js')).HULP },
  { naam: 'Zenuwcellen en impulsen', vak: 'biologie', pagina: 'biologie/zenuwcellen/index.html',
    stappen: () => alle(stuk(lees('site/biologie/zenuwcellen/inhoud.js'), 'export const REEKSEN', 'export const NASLAG'), /\{ id: '([^']+)', t:/g),
    hulp: async () => (await laad('site/biologie/zenuwcellen/uitleghulp.js')).HULP },
  { naam: 'Rekenen met complexe getallen', vak: 'wiskunde', pagina: 'wiskunde/complexe-getallen.html',
    stappen: () => alle(stuk(lees('bronnen/wiskundelab/labs/complexe-getallen/lab.js'), 'const WALKS=[', 'const LAB='), /\{id:'([^']+)',t:/g),
    hulp: async () => new Function(lees('bronnen/wiskundelab/labs/complexe-getallen/hulp.js') + ';return HULP;')() },
  ...TAALLABS,
  ...GRAMMATICA,
  ...TAALJS,
  { naam: 'Literaire begrippen', vak: 'frans', pagina: 'frans/literaire-begrippen/index.html',
    stappen: async () => (await laad('site/frans/literaire-begrippen/inhoud.js')).WALK.map(w => w.id),
    hulp: async () => (await laad('site/frans/literaire-begrippen/uitleghulp.js')).HULP },
  { naam: 'Franse teksten door de eeuwen', vak: 'frans', pagina: 'frans/teksten-door-de-eeuwen/index.html',
    stappen: async () => (await laad('site/frans/teksten-door-de-eeuwen/inhoud.js')).WALK.map(w => w.id),
    hulp: async () => (await laad('site/frans/teksten-door-de-eeuwen/uitleghulp.js')).HULP },
  // aardrijkskundelabs met UITLEG in inhoud.js: elke map met een uitleghulp.js doet vanzelf mee
  ...readdirSync(resolve(ROOT, 'site/aardrijkskunde')).filter(m => m !== 'platentektonieklab' && ['inhoud.js', 'uitleghulp.js'].every(f => existsSync(resolve(ROOT, 'site/aardrijkskunde', m, f))) && lees(`site/aardrijkskunde/${m}/inhoud.js`).includes('export const UITLEG')).map(map => ({
    naam: lees(`site/aardrijkskunde/${map}/index.html`).match(/<title>([^|<]*)/)[1].split(':')[0].trim(), vak: 'aardrijkskunde', pagina: `aardrijkskunde/${map}/index.html`,
    stappen: async () => (await laad(`site/aardrijkskunde/${map}/inhoud.js`)).UITLEG.map(u => u.id),
    hulp: async () => (await laad(`site/aardrijkskunde/${map}/uitleghulp.js`)).HULP })),
  { naam: 'Platentektoniek en aardbevingen', vak: 'aardrijkskunde', pagina: 'aardrijkskunde/platentektonieklab/index.html',
    stappen: () => { const t = lees('site/aardrijkskunde/platentektonieklab/inhoud.js'), uit = [];
      const ids = alle(t, /\bid:'([a-z-]+)', title:/g);
      ids.forEach((id, i) => { const a = t.indexOf(`id:'${id}', title:`), b = i + 1 < ids.length ? t.indexOf(`id:'${ids[i + 1]}', title:`) : t.length;
        const blok = t.slice(t.indexOf('steps:[', a), b), n = (blok.match(/^\s{6}\['/gm) || []).length; for (let k = 1; k <= n; k++) uit.push(`${id}-${k}`); });
      return uit; },
    hulp: async () => (await laad('site/aardrijkskunde/platentektonieklab/uitleghulp.js')).HULP },
  aard('Sluizen, dijken en polders', 'waterbouwlab', async () => (await laad('site/aardrijkskunde/waterbouwlab/inhoud.js')).modules.flatMap(m => m.steps.map(s => s[2] ?? `${m.id}: '${s[0]}' heeft geen ID`))),
  aard('Bevolking', 'bevolkingslab', async () => (await laad('site/aardrijkskunde/bevolkingslab/lessons.js')).LESSONS.map(s => s.id)),
  aard('Rivier, kust, gletsjer en bodem', 'verdieping', async () => Object.values((await laad('site/aardrijkskunde/verdieping/inhoud.js')).proeven).flatMap(p => p.steps.map(s => s.id))),
  bio('Gaswisseling en hemoglobine', 'gaswisseling', 'biologie/ademhaling/ademhaling-vwo.html'),
  bio('Hormonen en regelkringen', 'hormonen'),
  bioVmbo('Hormonen en regelkringen', 'hormonen'),
  bio('Erfelijkheid', 'erfelijkheid'),
  bio('Nieren', 'nieren'),
  bio('Afweer', 'afweer'),
  bio('Hart en bloeddruk', 'hart-en-bloeddruk'),
  bio('Kringlopen en omslagpunten', 'kringlopen'),
  bio('Vertering, opname en lever', 'vertering'),
  bio('Bloedgroepen en transplantatie', 'bloedgroepen'),
  bio('Haarvaten, lymfe en stolling', 'haarvaten'),
  bio('Zenuwstelsel en reflexen', 'zenuwstelsel'),
  bioVmbo('Zenuwstelsel en reflexen', 'zenuwstelsel'),
  bio('Zintuigen', 'zintuigen'),
  bioVmbo('Zintuigen', 'zintuigen'),
  bio('DNA kopiëren en lezen', 'dna-kopieren'),
  bio('Van DNA naar eiwit', 'dna-naar-eiwit'),
  bio('Genen aan en uit', 'genen-aan-uit'),
  bio('DNA veranderen en veredelen', 'dna-veranderen'),
  bio('Dissimilatie', 'dissimilatie'),
  bio('Eiwitten in de cel', 'eiwitten-in-de-cel'),
  bio('Spieren', 'spieren'),
  bio('Fotosynthese van dichtbij', 'fotosynthese-vwo'),
  bio('Transport in planten', 'transport-in-planten'),
  bio('Planten: bloei en groei', 'planten'),
  bio('Leven en ordening', 'ordening'),
  bio('Evolutie', 'evolutie'),
  nat('Energiebanden en halfgeleiders', 'energiebanden'),
  { naam: 'Spectrum van waterstof', vak: 'natuurkunde', pagina: 'natuurkunde/spectrumlab/index.html',
    stappen: () => alle(stuk(lees('site/natuurkunde/spectrumlab/app.js'), 'const WALK = [', 'let W = 0'), /\{id: '([^']+)', t:/g),
    hulp: async () => (await laad('site/natuurkunde/spectrumlab/uitleghulp.js')).HULP },
  nat('Kern- en deeltjesprocessen', 'kern-deeltjesprocessen'),
  nat('Natuurwetten en modellen', 'natuurwetten-modellen'),
  { naam: 'Quantummechanica', vak: 'natuurkunde', pagina: 'natuurkunde/quantummechanicalab.html',
    stappen: async () => Object.values((await laad('site/natuurkunde/quantummechanicalab/lesstof.js')).lesstof).flatMap(o => o.stappen.map(s => s[3])),
    hulp: async () => (await laad('site/natuurkunde/quantummechanicalab/uitleghulp.js')).HULP },
  { naam: 'Gravitatie', vak: 'natuurkunde', pagina: 'natuurkunde/gravitatielab/index.html',
    stappen: () => alle(stuk(lees('site/natuurkunde/gravitatielab/index.html'), 'const REEKSEN = [', 'let WR = 0'), /(?:\{ id: |kanon\()'([^']+)',/g),
    hulp: async () => (await laad('site/natuurkunde/gravitatielab/uitleghulp.js')).HULP },
  nat('Impuls en botsingen', 'impuls-botsingen'),
  sk('Analysetechnieken', 'analyse'),
  sk('Materialen', 'materialen'),
  { naam: 'Periodiek systeem: ontstaan en grenzen', vak: 'scheikunde', pagina: 'scheikunde/periodiek-systeem/index.html',
    stappen: () => alle(stuk(lees('site/scheikunde/periodiek-systeem/inhoud.js'), 'export const ONDERDELEN', '/* ---------------- oefenvragen'), /\{ id: '([^']+)', t:/g),
    hulp: async () => (await laad('site/scheikunde/periodiek-systeem/uitleghulp.js')).HULP },
  kern('Starten met NaSk', 'natuurkunde/nask-startlab'),
  kern('Veilig werken en practicummateriaal', 'natuurkunde/veilig-werken'),
  kern('Meetinstrumenten aflezen', 'natuurkunde/meetinstrumenten'),
  kern('Onderzoeken', 'natuurkunde/onderzoeken'),
  { naam: 'Dichtheid', vak: 'natuurkunde', pagina: 'natuurkunde/dichtheid/index.html',
    stappen: () => alle(stuk(lees('site/natuurkunde/dichtheid/index.html'), 'const WALK=[', 'let W=0'), /\{id:'([^']+)',t:/g),
    hulp: async () => (await laad('site/natuurkunde/dichtheid/uitleghulp.js')).HULP },
  kern('Gereedschap en machines', 'techniek/gereedschap'),
  { naam: 'Bindingen en roosters', vak: 'scheikunde', pagina: 'scheikunde/bindingen/index.html',
    stappen: () => alle(stuk(lees('site/scheikunde/bindingen/app.js'), 'const WALK = [', 'const walk ='), /\{uid: '([^']+)', t:/g),
    hulp: async () => (await laad('site/scheikunde/bindingen/uitleghulp.js')).HULP },
  sk('Energie bij reacties', 'energie'),
  sk('Industriële chemie', 'industriele-chemie'),
  sk('Organische naamgeving', 'naamgeving'),
  sk('Organische reacties', 'organische-reacties'),
  sk('Reactiemechanismen', 'reactiemechanismen'),
  sk('Polymeren', 'polymeren'),
  sk('Chemie van het leven', 'biochemie'),
  sk('Redoxreacties', 'redox'),
  { naam: 'Elektrochemie', vak: 'scheikunde', pagina: 'scheikunde/elektrochemielab/index.html',
    stappen: () => alle(stuk(lees('site/scheikunde/elektrochemielab/index.html'), 'const WALK = [', 'const W ='), /\{ id: '([^']+)', t:/g),
    hulp: async () => (await laad('site/scheikunde/elektrochemielab/uitleghulp.js')).HULP },
  buffers('Buffers', 'index', 'uitleg-ui', 'uitleghulp'),
  buffers('Buffers: titreren', 'titreren', 'titratie-uitleg', 'titratie-uitleghulp'),
  buffers('Buffers: buffer in je bloed', 'bloed', 'bloed-uitleg', 'bloed-uitleghulp'),
  { naam: 'Amfolyten', vak: 'scheikunde', pagina: 'scheikunde/amfolyten/index.html',
    stappen: async () => (await laad('site/scheikunde/amfolyten/uitleg.js')).uitlegStappen('hco3').map(s => s.id),
    hulp: async () => (await laad('site/scheikunde/amfolyten/uitleghulp.js')).HULP },
  { naam: 'Enzymen', vak: 'scheikunde', pagina: 'scheikunde/enzymen/index.html',
    stappen: () => alle(stuk(lees('site/scheikunde/enzymen/index.html'), 'const WALK = [', 'const WK ='), /\{ id: '([^']+)', t:/g),
    hulp: async () => (await laad('site/scheikunde/enzymen/uitleghulp.js')).HULP },
  wis('Poolvorm en Euler', 'poolvorm-euler'),
  wis('Vergelijkingen met complexe oplossingen', 'complexe-vergelijkingen'),
  wis('Stelling van Pythagoras', 'pythagoraslab'),
  wis('Ruimtefiguren', 'ruimtelab'),
  wis('Afronden en omrekenen', 'eenhedenlab'),
  wis('Imaginaire getallen', 'imaginaire-getallen'),
  wis('Lijnen en stelsels', 'lijnenlab'),
  wis('Parabolen', 'parabolenlab'),
  wis('Ongelijkheden', 'ongelijkhedenlab'),
  wis('Herleiden', 'herleidlab'),
  wis('Rekenen met letters', 'letterslab'),
  wis('Groei', 'groeilab'),
  wis('Periodieke functies en machten', 'verbandenlab'),
  wis('Gelijkvormigheid', 'gelijkvormigheidslab'),
  wis('Sinus, cosinus, tangens', 'goniometrielab'),
  wisLos('Procenten', 'procentenlab/index.html', 'procentenlab/uitleghulp.js', 'HULP_PROCENTEN',
    () => { const t = lees('site/wiskunde/procentenlab/index.html'); return [...alle(stuk(t, 'const VOORBEELDEN=[', 'let U={'), /\{id:'([^']+)',t:/g), ...alle(t, /hulp\('(kaart-[a-z]+)'/g)]; }),
  /* Elk uitgewerkt voorbeeld in uitleg.js heeft een eigen ID; klopt het aantal per onderwerp niet, dan zijn er geen stappen en faalt de controle. */
  wisLos('Kwadratische vergelijkingen', 'kwadratische-vergelijkingen/index.html', 'kwadratische-vergelijkingen/uitleghulp.js', 'HULP_KWADRATISCH',
    async () => { await laad('site/wiskunde/kwadratische-vergelijkingen/uitleghulp.js'); const S = window.HULP_KWADRATISCH_STAPPEN, uit = new Function(['formules.js', 'uitleg.js'].map(b => lees('site/wiskunde/kwadratische-vergelijkingen/' + b)).join(';') + ';return onderwerpUitleg;')();
      return Object.keys(uit).every(k => (S[k] || []).length === (uit[k].match(/class="voorbeeld"/g) || []).length) ? Object.values(S).flat() : []; }),
  { naam: 'Meetkundig construeren', vak: 'wiskunde', pagina: 'wiskunde/construeren/index.html', stappen: () => alle(stuk(lees('site/wiskunde/construeren/app.js'), 'const WALK = [', '\n];'), /\{id: '([^']+)', t:/g),
    hulp: async () => (await laad('site/wiskunde/construeren/uitleghulp.js')).HULP },
  wisLos('Koershoekmeter', 'koershoekmeter.html', 'koershoekmeter-uitleghulp.js', 'HULP_KOERSHOEKMETER',
    () => { const t = lees('site/wiskunde/koershoekmeter.html'); return [...alle(stuk(t, 'const STEPS=[', '];'), /\{id:'([^']+)',t:/g), ...alle(t, /html\('(koers-kaart)'/g)]; }),
  /* Tien pagina's met één hulpbestand: stukken uitleg (H('id') in build2.py) en stappen van de voorbeelden (hid in p1.js t/m pl.js). */
  wisLos('Vergelijkingen oplossen', 'vergelijkingen/index.html', 'vergelijkingen/uitleghulp.js', 'HULP_VERGELIJKINGEN',
    () => [...alle(lees('bronnen/vergelijkingen/build2.py'), /H\('([a-z-]+)'\)/g), ...['p1', 'pg', 'pk', 'p2', 'p3', 'p4', 'p5', 'p6', 'pl', 'p7'].flatMap(f => alle(lees(`bronnen/vergelijkingen/${f}.js`), /\{hid:'([^']+)'/g))]),
  wisLos('Geodriehoek', 'geodriehoek.html', 'geodriehoek-uitleghulp.js', 'HULP_GEODRIEHOEK',
    () => { const b = lees('site/wiskunde/geodriehoek.html'); return [...alle(stuk(b, 'const STEPS=[', 'const S0='), /\{id:'([^']+)',t:/g), ...alle(b, /UitlegHulp\.html\('([a-z-]+)',HULP_GEODRIEHOEK/g)]; }),
  /* Zeven pagina's met één hulpbestand: blokken in de tekst (data-hulp) en stappen van de speler in vf1.js t/m vf4.js. */
  wisLos('Vlakke figuren', 'vlakke-figuren/index.html', 'vlakke-figuren/uitleghulp.js', 'HULP_VLAKKE_FIGUREN',
    () => [...alle(lees('bronnen/vlakke-figuren/build_vf.py'), /data-hulp="(vf-[^"]+)"/g), ...[1, 2, 3, 4].flatMap(n => alle(lees(`bronnen/vlakke-figuren/vf${n}.js`), /'(vf-[a-z0-9-]+)'/g))]),
  wisLos('Oppervlakte', 'oppervlaktelab.html', 'oppervlaktelab-uitleghulp.js', 'HULP_OPPERVLAKTE', uitWalks('oppervlaktelab.html')),
  wisLos('Statistiek', 'statistieklab.html', 'statistieklab-uitleghulp.js', 'HULP_STATISTIEK', uitWalks('statistieklab.html')),
  wisLos('Kans', 'kanslab/index.html', 'kanslab/uitleghulp.js', 'HULP_KANS', () => alle(stuk(lees('site/wiskunde/kanslab/app.js'), 'const lessons = [', 'function stopLesson'), /\{id: '([^']+)', title:/g)),
  ...[['Bewegingsvergelijkingen', 'bewegingsvergelijkingen'], ['Potentiële energie en stabiliteit', 'potentiele-energie'], ['Draaien van starre lichamen', 'rotatie'], ['Statica', 'statica'], ['Sterkteleer', 'sterkteleer'], ['Demping, koppeling en Lagrange', 'trillingen-en-lagrange']].map(([naam, map]) => ({
    naam, vak: 'hoger onderwijs', pagina: `hoger-onderwijs/${map}/index.html`,
    stappen: async () => (await laad(`site/hoger-onderwijs/${map}/uitleg.js`)).WALK.map(w => w.id),
    hulp: async () => (await laad(`site/hoger-onderwijs/${map}/uitleghulp.js`)).HULP })),
  hoger('Stereochemie', 'stereolab'),
  hoger('Conformaties', 'conformaties'),
  hoger('Substitutie en eliminatie', 'reactiemechanismen'),
  hoger('Spectroscopie', 'spectroscopie'),
  hoger('Additie aan alkenen', 'additie'),
  hoger('Aromatische substitutie', 'aromatische-substitutie'),
  hoger('Orbitalen en elektronenconfiguratie', 'orbitallab'),
  ...[['Kinetische gastheorie', 'kinetische-gastheorie'], ['Kringprocessen', 'kringprocessen'], ['Entropie', 'entropie'], ['Fasediagrammen', 'fasediagrammen'],
    ['Wet van Gauss', 'wet-van-gauss'], ['Potentiaal en condensatoren', 'potentiaal-en-condensator'], ['Magnetisch veld van stromen', 'magnetisch-veld-van-stromen'], ['Inductie en zelfinductie', 'inductie-en-zelfinductie'], ['Wisselstroom met complexe getallen', 'wisselstroom-complex'], ['Maxwell en elektromagnetische golven', 'maxwell-en-golven']].map(([naam, map]) => ({
    naam, vak: 'hoger onderwijs', pagina: `hoger-onderwijs/${map}/index.html`,
    stappen: async () => (await laad(`site/hoger-onderwijs/${map}/uitleg.js`)).WALK.map(w => w.id),
    hulp: async () => (await laad(`site/hoger-onderwijs/${map}/uitleghulp.js`)).HULP })),
  /* Logische schakelingen: per niveau eigen stappen in WALK en eigen teksten. Digitale techniek = niveau 3. */
  ...[['Logische schakelingen, Systeembord', 'sb', 'HULP1'], ['Logische schakelingen, Booleaanse algebra', 'ba', 'HULP2']].map(([naam, voor, sleutel]) => ({ naam, vak: 'techniek', pagina: 'techniek/logische-schakelingen/index.html',
    stappen: () => alle(stuk(lees('site/techniek/logische-schakelingen/index.html'), 'const WALK = {', 'const NASLAG'), new RegExp(`\\{id: '(${voor}-[^']+)', t:`, 'g')),
    hulp: async () => (await laad('site/techniek/logische-schakelingen/uitleghulp-basis.js'))[sleutel] })),
  { naam: 'Digitale techniek', vak: 'techniek', pagina: 'techniek/logische-schakelingen/index.html',
    stappen: () => alle(stuk(lees('site/techniek/logische-schakelingen/index.html'), 'const WALK = {', 'const NASLAG'), /\{id: '(dt-[^']+)', t:/g),
    hulp: async () => (await laad('site/techniek/logische-schakelingen/uitleghulp.js')).HULP },
  { naam: 'Water', vak: 'natuurkunde', pagina: 'natuurkunde/waterlab/index.html',
    stappen: () => { const b = lees('site/natuurkunde/waterlab/waterlab.js'); return [...alle(stuk(b, 'const WALKS = {', 'let WI ='), /\{id: '([^']+)', t:/g), ...alle(b, /\{n: '([^']+)', f:/g).map(n => 'neerslag-' + n), ...alle(b, /\{n: '([^']+)', van:/g).map(n => 'overgang-' + n)]; },
    hulp: async () => (await laad('site/natuurkunde/waterlab/uitleghulp.js')).HULP },
  stoffen('Stoffen', 'stoffenlab', ['vw', 'eig', 'rho', 'fa', 'zm', 'kt', 'mg', 're', 'oopl', 'omas', 'ev', 'over', 'ouit']),
  stoffen('Scheidingsmethoden', 'scheidingslab', ['sf', 'se', 'sk', 'sch']),
  stoffen('Meten en eenheden', 'meetlab', ['gr', 'em', 'ev', 'vv', 'mt', 'sc', 'pc', 'vt', 'cn']),
  stoffen('Atomen en ionen', 'deeltjeslab', ['sv', 'ps', 'at', 'iso', 'gam', 'io', 'sz']),
  stoffen('Materiaaleigenschappen', 'materialenlab', ['co', 'rek', 'spa', 'emod'], 'natuurkunde'),
  stoffen('Gassen en druk', 'gaslab', ['gv', 'gw', 'gn'], 'natuurkunde'),
  skLos('Formules en namen', 'formulelab', /uid:'(fn-[^']+)'/g),
  skLos('Reactievergelijkingen', 'reactielab', /'(rv-[a-z0-9-]+)'/g),
  skIndex('Verbranden en blussen', 'verbranding'),
  skIndex('Ontleden en aantonen', 'ontleden'),
  skLos('Massa en massapercentage', 'massalab', /uid:'(ma-[^']+)'/g),
  skIndex('Zouten', 'zouten'),
  { naam: 'Zouten (havo/vwo)', vak: 'scheikunde', pagina: 'scheikunde/zouten/vwo.html',
    stappen: () => alle(stuk(lees('site/scheikunde/zouten/vwo-app.js'), 'const WALK = [', 'const walk ='), /\{id: '([^']+)', t:/g),
    hulp: async () => (await laad('site/scheikunde/zouten/vwo-uitleghulp.js')).HULP },
  ...[['Reactiesnelheid', 'reactiesnelheid'], ['Chemisch rekenen', 'chemisch-rekenlab'], ['Zuren en basen', 'zuren-basen']].map(([naam, map]) => ({ naam: naam + ' (havo/vwo)', vak: 'scheikunde', pagina: `scheikunde/${map}/vwo.html`,
    stappen: () => alle(stuk(lees(`site/scheikunde/${map}/vwo-app.js`), 'const WALK = [', 'const walk ='), /\{id: '([^']+)', t:/g),
    hulp: async () => (await laad(`site/scheikunde/${map}/vwo-uitleghulp.js`)).HULP })),
  skIndex('Reactiesnelheid', 'reactiesnelheid'),
  /* Chemisch rekenen (vmbo): de stappen komen per soort voorbeeld uit STAPPEN; de test van ronde 14 vergelijkt ze met kern.js. */
  { naam: 'Chemisch rekenen', vak: 'scheikunde', pagina: 'scheikunde/chemisch-rekenlab/index.html',
    stappen: async () => Object.values((await laad('site/scheikunde/chemisch-rekenlab/uitleghulp.js')).STAPPEN).flat(),
    hulp: async () => (await laad('site/scheikunde/chemisch-rekenlab/uitleghulp.js')).HULP },
  /* Zuren en basen (vmbo): twee niveaus, WALK (4TL, zb-…) en WALK3 (3TL, z3-…). */
  { naam: 'Zuren en basen', vak: 'scheikunde', pagina: 'scheikunde/zuren-basen/index.html',
    stappen: () => alle(stuk(lees('site/scheikunde/zuren-basen/index.html'), 'const WALK=[', 'const WL='), /\{id:'([^']+)',t:/g),
    hulp: async () => (await laad('site/scheikunde/zuren-basen/uitleghulp.js')).HULP },
  skLos('Titreren', 'titreerlab', /uid:'(ti-[^']+)'/g),
  skIndex('Metalen', 'metalen'),
  skIndex('Zeep en schoonmaken', 'schoonmaak'),
  { ...walk('Stoffen om je heen', '../scheikunde/stoffen-om-je-heen/index.html', '../scheikunde/stoffen-om-je-heen/uitleghulp.js', '../scheikunde/stoffen-om-je-heen/uitleg.js'), vak: 'scheikunde', pagina: 'scheikunde/stoffen-om-je-heen/index.html' },
  skIndex('Aardolie en kunststoffen', 'koolstof'),
  skIndex('Broeikaseffect', 'broeikaseffect'),
  { naam: 'Cellen', vak: 'biologie', pagina: 'biologie/cellen/cellenlab.html',
    stappen: () => alle(lees('site/biologie/cellen/cellen-uitleg.js'), /\{id: '([^']+)', titel:/g),
    hulp: async () => { await laad('site/biologie/cellen/cellen-uitleghulp.js'); return window.HULP_CELLEN; } },
  onderbouwBio('Fotosynthese', 'fotosynthese/fotosyntheselab.html', 'fotosynthese', 'HULP_FOTOSYNTHESE', () => { const t = lees('site/biologie/fotosynthese/fotosynthese.js');
    return [...alle(stuk(t, '  lessen:[', '  routes:['), /\},'([a-z0-9-]+)'\]/g), ...alle(stuk(t, 'const zoomStappen = {', '\n};'), /^  ([a-z]+): \[/gm).map(z => 'zoom-' + z)]; }),
  onderbouwBio('Spijsvertering', 'spijsvertering/spijsverteringslab.html', 'spijsvertering', 'HULP_SPIJSVERTERING', () => alle(lees('bronnen/spijsverteringslab/src/d_svs.js'), /^ \{id:'([^']+)',k:/gm)),
  onderbouwBio('Hart en bloedsomloop', 'bloedsomloop/bloedsomlooplab.html', 'bloedsomloop', 'HULP_BLOEDSOMLOOP', () => ['uitleg', 'vwo'].flatMap(f => alle(lees(`site/biologie/bloedsomloop/bloedsomloop-${f}.js`), UITLEG_ID))),
  onderbouwBio('Ademhaling', 'ademhaling/ademhalingslab.html', 'ademhaling', 'HULP_ADEMHALING', () => alle(lees('site/biologie/ademhaling/ademhaling-uitleg.js'), UITLEG_ID)),
  onderbouwBio('Voortplanting', 'voortplanting/voortplantingslab.html', 'voortplanting', 'HULP_VOORTPLANTING', () => alle(lees('site/biologie/voortplanting/vp-uitleg.js'), UITLEG_ID)),
  onderbouwBio('Ecosystemen', 'ecosysteemlab.html', 'ecosysteemlab-hulp', 'HULP_ECOSYSTEMEN', () => ['keten-1', 'keten-2', 'keten-3', ...alle(lees('bronnen/ecosysteemlab/bron/shell.html'), /data-hulp="([^"]+)"/g)]),
  { naam: 'Osmose', vak: 'biologie', pagina: 'biologie/osmose/osmoselab.html',
    stappen: async () => [...new Set(Object.values((await laad('site/biologie/osmose/inhoud.js')).lessen).flat().flatMap(l => l.stappen.map(s => s[3])))],
    hulp: async () => { for (const f of ['hulpbeeld.js', 'osmose/hulpbeelden.js', 'osmose/uitleghulp.js']) await laad(`site/biologie/${f}`); return window.HULP_OSMOSE; } },
  { naam: 'Temperatuurregeling', vak: 'biologie', pagina: 'biologie/ademhaling/temperatuurregeling.html',
    stappen: () => alle(stuk(lees('site/biologie/ademhaling/temperatuur.js'), '  lessen:[', '  routes:['), /,'(tr-[a-z0-9-]+)'\]/g),
    hulp: async () => { for (const f of ['hulpbeeld.js', 'ademhaling/temperatuur-hulpbeelden.js', 'ademhaling/temperatuur-uitleghulp.js']) await laad(`site/biologie/${f}`); return window.HULP_TEMPERATUUR; } },
  { naam: 'Drijven en zinken', vak: 'natuurkunde', pagina: 'natuurkunde/drijvenlab/index.html',
    stappen: () => alle(stuk(lees('site/natuurkunde/drijvenlab/index.html'), 'const WALK=[', 'let WS='), /\{id:'([^']+)',t:/g),
    hulp: async () => (await laad('site/natuurkunde/drijvenlab/uitleghulp.js')).HULP },
  { naam: 'Rijm en vorm in gedichten', vak: 'nederlands', pagina: 'nederlands/rijm-en-vorm/index.html',
    stappen: () => alle(stuk(lees('site/nederlands/rijm-en-vorm/rijm.js'), 'const DIAS = [', '// einde DIAS'), /\{ id: '([^']+)', kop:/g),
    hulp: async () => (await laad('site/nederlands/rijm-en-vorm/uitleghulp.js')).HULP },
  { naam: 'Schematisch samenvatten', vak: 'nederlands', pagina: 'nederlands/schematisch-samenvatten/index.html',
    stappen: () => alle(stuk(lees('site/nederlands/schematisch-samenvatten/schema.js'), 'const DIAS = [', '// einde DIAS'), /\{ id: '([^']+)', kop:/g),
    hulp: async () => (await laad('site/nederlands/schematisch-samenvatten/uitleghulp.js')).HULP },
  techLessen('Installaties in huis', 'installatietechnieklab', 'lessen.js', m => Object.values(m.modules)),
  { naam: 'Ventilatie, riool en isolatie', vak: 'techniek', pagina: 'techniek/gebouwinstallatielab/index.html',   // drie pagina's, één lijst met hulp
    stappen: async () => { const map = 'site/techniek/gebouwinstallatielab/', d = [...Object.values((await laad(map + 'lessen.js')).modules), ...(await laad(map + 'klimaatlessen.js')).klimaatlessen, ...Object.values((await laad(map + 'beveiligingslessen.js')).lessons)];
      return d.flatMap(m => m.stapIds?.length === m.steps.length ? m.stapIds : ['Ventilatie, riool en isolatie: aantal IDs klopt niet']); },
    hulp: async () => (await laad('site/techniek/gebouwinstallatielab/uitleghulp.js')).HULP },
  techLessen('Auto: remmen, sturen en veren', 'autotechnieklab', 'lessen.js', m => Object.values(m.lessons)),
  techLessen('Zonnepanelen, wind en waterstof', 'duurzame-energielab', 'lessen.js', m => Object.values(m.modules)),
  techLessen('Beton, balken en bruggen', 'bouwtechnieklab', 'lesstof.js', m => Object.values(m.modules)),
  techLessen('Elektrische auto', 'elektrische-voertuigenlab', 'lessen.js', m => Object.values(m.lessen).flatMap(l => l.voorbeelden)),
  { naam: 'Gelijkrichten, PWM en omvormers', vak: 'techniek', pagina: 'techniek/vermogenselektronicalab/index.html',   // drie beelden komen uit het lab zelf, via registreerHulp
    stappen: async () => (await laad('site/techniek/vermogenselektronicalab/lessen.js')).modules.flatMap(m => m.stapIds?.length === m.steps.length ? m.stapIds : [`${m.id}: aantal IDs klopt niet`]),
    hulp: async () => { const m = await laad('site/techniek/vermogenselektronicalab/uitleghulp.js'); m.registreerHulp(window.UitlegHulp); return m.hulp; } },
  techLessen('Schepen: drijven en varen', 'scheepvaarttechnieklab', 'lessen.js', m => m.modules),
  techLessen('Vliegtuig en helikopter', 'luchtvaarttechnieklab', 'lessen.js', m => m.modules),
  techLessen('Robotica', 'roboticalab', 'lessen.js', m => m.modules),
  techLessen('Regeltechniek', 'regeltechnieklab', 'lessen.js', m => m.modules),
  { naam: 'Storingzoeken', vak: 'techniek', pagina: 'techniek/storingsdiagnoselab/index.html', // elke installatie heeft dezelfde drie stappen, in app.js
    stappen: () => alle(stuk(lees('site/techniek/storingsdiagnoselab/app.js'), 'stapIds:[', ']'), /'([^']+)'/g),
    hulp: async () => (await laad('site/techniek/storingsdiagnoselab/uitleghulp.js')).HULP },
  techLessen('Sensoren en meettechniek', 'industriele-meettechniek', 'lessen.js', m => m.modules.map(x => ({ ...x, steps: m.uitlegStappen(x) }))),
  techLessen('Procestechniek', 'procesindustrielab', 'inhoud.js', m => m.modules),
  { naam: 'Fiets', vak: 'techniek', pagina: 'techniek/fietstechnieklab/index.html',
    stappen: async () => (await laad('site/techniek/fietstechnieklab/proeven.js')).modules.flatMap(m => m.demo.map(d => d[3]?.id ?? `${m.id}: '${d[0]}' heeft geen ID`)),
    hulp: async () => (await laad('site/techniek/fietstechnieklab/uitleghulp.js')).HULP },
  { naam: 'Kranen, takels en liften', vak: 'techniek', pagina: 'techniek/hijstechnieklab/index.html',
    stappen: async () => Object.values((await laad('site/techniek/hijstechnieklab/content.js')).labs).flatMap(l => l.examples.flatMap(([, stappen]) => stappen.map(s => s.id ?? `'${s.title}' heeft geen ID`))),
    hulp: async () => (await laad('site/techniek/hijstechnieklab/uitleghulp.js')).HULP },
  techWalk('Overbrengingen', 'transmissielab'),
  techWalk('Hydrauliek', 'hydraulieklab'),
  instap('Technisch tekenen', 'technisch-tekenen'),
  instap('Papieren brug', 'papieren-brug'),
  instap('Materialen kiezen en verbinden', 'materialen-verbinden'),
  instap('Eerste stroomkringen', 'instap-elektriciteit'),
  machineProef('Wankelmotor', 'motorenlab', 'wankel', 'wankel'),
  machineProef('Compoundmachine', 'stoomlab', 'compound', 'compound'),
  machineProef('Aandrijflijn', 'transmissielab', 'aandrijflijn', 'aandrijf'),
  machineProef('Scroll en ventiel', 'warmtepomplab', 'scroll-en-ventiel', 'scroll'),
  machineProef('Drukvat', 'procesindustrielab', 'drukvat', 'drukvat'),
  machineProef('Rook en regenwater', 'gebouwinstallatielab', 'rook-en-regenwater', 'rookregen'),
  machineProef('Warmte terugwinnen', 'installatietechnieklab', 'warmte-terugwinnen', 'terugwin'),
  techWalk('Verbrandingsmotoren', 'motorenlab'),
  techWalk('Stoom en warmte', 'stoomlab'),
  techWalk('Warmtepomp en koelkast', 'warmtepomplab'),
  techWalk('Lassen', 'laslab'),
  techWalk('Besturen met een PLC', 'plclab'),
  machines('Lagers, koppelingen en mechanismen', 'mechanismenlab'),
  machines('Pompen', 'pompenlab'),
  machines('Turbines en centrales', 'turbinelab'),
  machines('Perslucht en pneumatiek', 'pneumatieklab'),
  machines('Productielijn en kwaliteit', 'productielab'),
  machines('Draaien, frezen en CNC', 'verspaningslab'),
  machines('Gieten, vormen en 3D-printen', 'fabricagelab'),
  { naam: 'Trein en spoor', vak: 'techniek', pagina: 'techniek/spoorwegtechnieklab/index.html',
    stappen: async () => (await laad('site/techniek/spoorwegtechnieklab/proeven.js')).modules.flatMap(m => m.demo.map(d => d[3]?.id ?? `${m.id}: '${d[0]}' heeft geen ID`)),
    hulp: async () => (await laad('site/techniek/spoorwegtechnieklab/uitleghulp.js')).HULP },
  { naam: 'Stroomnet en transformator', vak: 'natuurkunde', pagina: 'natuurkunde/elektriciteitsnetlab/index.html',
    stappen: async () => Object.values((await laad('site/natuurkunde/elektriciteitsnetlab/modules.js')).modules).flatMap(m => m.examples.flatMap(([, st]) => st.map(s => s[3] ?? `'${s[0]}' heeft geen ID`))),
    hulp: async () => (await laad('site/natuurkunde/elektriciteitsnetlab/uitleghulp.js')).HULP },
  { naam: 'Rekenen met formules', vak: 'natuurkunde', pagina: 'natuurkunde/rekenen-met-formules/index.html',
    stappen: () => alle(stuk(lees('site/natuurkunde/rekenen-met-formules/index.html'), 'function walkStappen(', 'function renderUitleg('), /\{id:'([^']+)',t:/g),
    hulp: async () => (await laad('site/natuurkunde/rekenen-met-formules/uitleghulp.js')).HULP },
  { naam: 'Oefenen in Binas', vak: 'natuurkunde', pagina: 'natuurkunde/oefenen-in-binas/index.html',
    stappen: () => alle(stuk(lees('site/natuurkunde/oefenen-in-binas/index.html'), 'const STAP_IDS=[', '];'), /'(bi-[^']+)'/g),
    hulp: async () => (await laad('site/natuurkunde/oefenen-in-binas/uitleghulp.js')).HULP },
  walk('Lenzen', 'lenzenlab/index.html', 'lenzenlab/uitleghulp.js'),
  atoomkern('Radioactief verval', 'radioactief-verval'),
  atoomkern('Kernsplijting en kernfusie', 'kernsplijting-kernfusie'),
  walk('Schaal van het universum', 'schaal-universum/index.html', 'schaal-universum/uitleghulp.js'),
  { naam: 'Sterren en planeten', vak: 'natuurkunde', pagina: 'natuurkunde/heelallab/index.html',
    stappen: () => ['', '2', '3', '4'].flatMap(n => alle(stuk(lees('site/natuurkunde/heelallab/index.html'), `const WALK${n}=[`, '\n];'), /\{id:'([^']+)',t:'/g)),
    hulp: async () => (await laad('site/natuurkunde/heelallab/uitleghulp.js')).HULP },
  walk('Bruggen en constructies', 'constructielab/index.html', 'constructielab/uitleghulp.js', 'constructielab/app.js'),
  { naam: 'Elektromotoren', vak: 'techniek', pagina: 'techniek/elektromotorlab/index.html',
    stappen: () => alle(stuk(lees('site/techniek/elektromotorlab/app.js'), 'const WALK = [', '\n];'), /\{id: '([^']+)', t: '/g),
    hulp: async () => (await laad('site/techniek/elektromotorlab/uitleghulp.js')).HULP },
  walk('Warmte', 'warmtelab/index.html', 'warmtelab/uitleghulp.js'),
  walk('Geluid', 'geluidlab.html', 'geluidlab-uitleghulp.js'),
  walk('Magnetisme', 'magnetismelab/index.html', 'magnetismelab/uitleghulp.js'),
  walk('Energie en vermogen', 'energielab/index.html', 'energielab/uitleghulp.js'),
  walk('Schakelingen berekenen', 'schakelingen-berekenen/index.html', 'schakelingen-berekenen/uitleghulp.js', 'schakelingen-berekenen/uitleg.js'),
  walk('Trillingen', 'trillingen/index.html', 'trillingen/uitleghulp.js', 'trillingen/uitleg.js'),
  walk('Golven', 'golven/index.html', 'golven/uitleghulp.js', 'golven/uitleg.js'),
  walk('Elektrische velden', 'elektrische-velden/index.html', 'elektrische-velden/uitleghulp.js', 'elektrische-velden/uitleg.js'),
  walk('Magnetische velden', 'magnetische-velden/index.html', 'magnetische-velden/uitleghulp.js', 'magnetische-velden/uitleg.js'),
  walk('Raaklijn en oppervlakte', 'raaklijn-en-oppervlakte/index.html', 'raaklijn-en-oppervlakte/uitleghulp.js', 'raaklijn-en-oppervlakte/uitleg.js'),
  walk('Arbeid en energie', 'arbeid-en-energie/index.html', 'arbeid-en-energie/uitleghulp.js', 'arbeid-en-energie/uitleg.js'),
  walk('Breking', 'breking/index.html', 'breking/uitleghulp.js', 'breking/uitleg.js'),
  walk('Kleur en spectrum', 'kleur-en-spectrum/index.html', 'kleur-en-spectrum/uitleghulp.js', 'kleur-en-spectrum/uitleg.js'),
  walk('Sterrenlicht', 'sterrenlicht/index.html', 'sterrenlicht/uitleghulp.js', 'sterrenlicht/uitleg.js'),
  walk('Medische beeldvorming', 'medische-beeldvorming/index.html', 'medische-beeldvorming/uitleghulp.js', 'medische-beeldvorming/uitleg.js'),
  walk('Sensoren en automaten', 'sensoren-en-automaten/index.html', 'sensoren-en-automaten/uitleghulp.js', 'sensoren-en-automaten/uitleg.js'),
  koken('Het ei', 'ei'),
  koken('Mayonaise, room en schuim', 'emulsies'),
  koken('Rijzen', 'rijzen'),
  koken('Bruin bakken', 'bruin-bakken'),
  walk('Luchtdruk', 'luchtdruk/index.html', 'luchtdruk/uitleghulp.js', 'luchtdruk/uitleg.js'),
  walk('Wolken en onweer', 'wolken-en-onweer/index.html', 'wolken-en-onweer/uitleghulp.js', 'wolken-en-onweer/uitleg.js'),
  walk('Energiebronnen en opslag', 'energiebronnen/index.html', 'energiebronnen/uitleghulp.js', 'energiebronnen/uitleg.js'),
  walk('Licht en schaduw', 'licht-en-schaduw/index.html', 'licht-en-schaduw/uitleghulp.js', 'licht-en-schaduw/uitleg.js'),
  walk('Elektriciteit in huis', 'elektriciteit-in-huis/index.html', 'elektriciteit-in-huis/uitleghulp.js', 'elektriciteit-in-huis/uitleg.js'),
  { naam: 'Bewegingsdiagrammen', vak: 'natuurkunde', pagina: 'natuurkunde/bewegingslab/index.html',   // de stappen voor havo/vwo staan in havo-vwo.js
    stappen: () => [stuk(lees('site/natuurkunde/bewegingslab/app.js'), 'const WALK_VMBO = [', '\n];'), lees('site/natuurkunde/bewegingslab/havo-vwo.js')].flatMap(t => alle(t, /\{id: '([^']+)', (?:hv: true, )?t: '/g)),
    hulp: async () => (await laad('site/natuurkunde/bewegingslab/uitleghulp.js')).HULP },
  { naam: 'Machten van 10', vak: 'rekenen', pagina: 'natuurkunde/schaallab/index.html',
    stappen: async () => Object.entries((await laad('site/natuurkunde/schaallab/werkvormen.js')).routes).flatMap(([r, st]) => st.map((_, i) => `${r}-${i}`)),
    hulp: async () => (await laad('site/natuurkunde/schaallab/uitleghulp.js')).HULP },
  /* Klassiek rekenen: alle hulpteksten in één bestand, met een sleutel per lab. */
  klassiek('Cijferen', 'klassiek-cijferen'),
  klassiek('Negenproef en elfproef', 'getalproeven'),
  klassiek('Klassiek rekenen met breuken', 'klassieke-breuken'),
  klassiek('Worteltrekken op papier', 'worteltrekken'),
  klassiek('Staartdelen', 'staartdelen', async () => { const { staartStap } = await laad('site/rekenen/klassiek-uitleghulp.js'), { staartdeling } = await laad('site/rekenen/staartdelen-kern.js');
    const V = new Function(lees('site/rekenen/staartdelen.html').match(/^const VOORBEELDEN=.*;$/m)[0] + 'return VOORBEELDEN;')();
    return V.flatMap(([a, d, dec]) => { const sd = staartdeling(a, d, dec); return Array.from({ length: sd.stappen.length + 2 }, (_, w) => staartStap(sd, w)); }).filter(Boolean); }),
  klassiek('Priemgetallen en ontbinden', 'priemgetallen', () => { const t = stuk(lees('site/rekenen/priemgetallen.html'), 'const UITLEG=[', '\n];');
    return [...alle(t, /\{id:'([^']+)',t:/g), ...(t.includes('id:`zeef-${ZEEF.stappen[t-1].p}`') ? [2, 3, 5, 7].map(p => `zeef-${p}`) : []), ...(t.includes("id:t===0?'ladder-0':'ladder-stap'") ? ['ladder-0', 'ladder-stap'] : [])]; }),
  { naam: 'Druk', vak: 'natuurkunde', pagina: 'natuurkunde/druk.html',
    stappen: async () => { const uit = (await laad('site/natuurkunde/druk-uitleghulp.js')).STAPPEN, L = new Function(lees('site/natuurkunde/druk.html').match(/^const lessons=\[\n[\s\S]*?\];/m)[0] + 'return lessons;')();
      return L.map(l => l.length).join() === uit.map(r => r.length).join() ? uit.flat() : []; },
    hulp: async () => (await laad('site/natuurkunde/druk-uitleghulp.js')).HULP },
  { naam: 'Veren en krachtmeters', vak: 'natuurkunde', pagina: 'natuurkunde/krachten/veren-krachtmeters.html',
    stappen: () => alle(stuk(lees('site/natuurkunde/krachten/veren-krachtmeters.html'), 'var WALK=[', 'function WK()'), /\{id:'([^']+)',t:'/g),
    hulp: async () => (await laad('site/natuurkunde/krachten/veren-uitleghulp.js')).HULP },
  blad('Krachten tekenen', 'krachten/krachten-tekenen.html', 'krachten/krachten-tekenen-uitleghulp.js', s => alle(s, /data-hulp="([^"]+)"/g)),
  blad('Krachten samenstellen', 'krachten/krachten-samenstellen.html', 'krachten/krachten-samenstellen-uitleghulp.js', s => alle(stuk(s, 'id="uitlegSec"', '</select>'), /<option value="([^"]+)"/g)),
  blad('Hefbomen en katrollen', 'hefbomen-katrollen.html', 'hefbomen-uitleghulp.js', s => alle(stuk(s, 'const topics=[', '];'), /name:'([^']+)'/g).length),
  { naam: 'Kracht, beweging en energie', vak: 'natuurkunde', pagina: 'natuurkunde/kracht-en-beweging/index.html',
    stappen: () => alle(stuk(lees('site/natuurkunde/kracht-en-beweging/app.js'), 'const WALK = [', 'const WL ='), /\{id: '([^']+)', (?:niv: '[a-z ]+', )?t: '/g),
    hulp: async () => (await laad('site/natuurkunde/kracht-en-beweging/uitleghulp.js')).HULP },
  walk('Remweg en veiligheid', 'verkeerslab.html', 'verkeerslab-uitleghulp.js', 'verkeerslab-app.js'),
  ...[['Voetbal', 'voetbal'], ['Volleybal', 'volleybal'], ['Basketbal', 'basketbal'], ['Handbal', 'handbal'], ['Hockey', 'hockey'], ['Korfbal', 'korfbal']].map(s => sport(...s)),
  { naam: 'Sportbewegingen', vak: 'lichamelijke opvoeding', pagina: 'natuurkunde/bewegingsanalyselab/index.html',
    stappen: async () => (await laad('site/natuurkunde/bewegingsanalyselab/inhoud.js')).modules.flatMap(m => m.steps.map(s => s.id ?? `'${s.title}' heeft geen ID`)),
    hulp: async () => (await laad('site/natuurkunde/bewegingsanalyselab/uitleghulp.js')).HULP },
  { naam: 'Tactiek bij teamsporten', vak: 'lichamelijke opvoeding', pagina: 'natuurkunde/tactieklab/index.html',
    stappen: async () => Object.values((await laad('site/natuurkunde/tactieklab/kaarten.js')).kaarten).flat().flatMap(k => k.stappen.map(s => s.id ?? `'${s.titel}' heeft geen ID`)),
    hulp: async () => (await laad('site/natuurkunde/tactieklab/uitleghulp.js')).vulAan((await laad('site/natuurkunde/tactieklab/kaarten.js')).kaarten) },
  { naam: 'Trainen en conditie', vak: 'lichamelijke opvoeding', pagina: 'biologie/trainingslab/index.html',
    stappen: async () => (await laad('site/biologie/trainingslab/inhoud.js')).UITLEG.map(s => s.id ?? `'${s.titel}' heeft geen ID`),
    hulp: async () => (await laad('site/biologie/trainingslab/uitleghulp.js')).HULP },
  lees5('Teksten lezen', 'lezen', 'lezen.js', { 'lz-raad-${x.strategie}': ['synoniem', 'omschrijving', 'voorbeeld', 'tegenstelling'].map(s => `lz-raad-${s}`), 'lz-doel-${x.antwoord}': ['informeren', 'instrueren', 'overtuigen', 'amuseren', 'activeren'].map(d => `lz-doel-${d}`) }),
  lees5('Taal herkennen', 'taal-herkennen', 'taal.js'),
  lees5('Tekstverbanden', 'tekstverbanden', 'tv.js', { 'tv-${n}': alle(stuk(lees('site/nederlands/tekstverbanden/tv.js'), 'const VERBAND = {', '};'), /^ {2}'?([a-z-]+)'?: \{/gm).map(n => `tv-${n}`) }),
  lees5('Verhalen lezen', 'verhalen-lezen', 'verhalen.js'),
  lees5('Stijlfiguren in gedichten', 'stijlfiguren-in-gedichten', 'gedichten.js'),
  { naam: 'Bronnen en reclame', vak: 'nederlands', pagina: 'nederlands/spelling/bronnen-en-reclame.html',
    stappen: async () => (await laad('site/nederlands/spelling/bronkaarten/bronnen-en-reclame-bronnen.js')).uitleg.map(u => u[2] ?? `'${u[0]}' heeft geen ID`),
    hulp: async () => (await laad('site/nederlands/spelling/bronkaarten/uitleghulp.js')).HULP },
  { naam: 'Franse literatuur', vak: 'frans', pagina: 'frans/literatuur/index.html',
    stappen: async () => (await laad('site/frans/literatuur/gegevens.js')).VERHAAL.map(v => v[3] ?? `'${v[0]}' heeft geen ID`),
    hulp: async () => (await laad('site/frans/literatuur/uitleghulp.js')).HULP },
  { naam: 'Engelse literatuur', vak: 'engels', pagina: 'engels/engelse-literatuur.html',
    stappen: () => alle(lees('site/engels/engelse-literatuur.html'), /<div data-hulp="([^"]+)"/g),
    hulp: async () => { await laad('site/gedeeld/scenebeeld.js'); await laad('site/engels/engelse-literatuur-uitleghulp.js'); return window.HULP_LITERATUUR; } },
  ...[['Zetels verdelen', 'zetels-verdelen'], ['Hoe een wet ontstaat', 'wetgeving'], ['Bestuurslagen', 'bestuurslagen'], ['De gemeente', 'gemeente'], ['Nieuws en desinformatie', 'nieuws'], ['De Rijksbegroting', 'rijksbegroting']].map(([naam, map]) => ({
    naam, vak: 'maatschappijleer', pagina: `maatschappijleer/${map}/index.html`,
    stappen: () => alle(stuk(lees(`site/maatschappijleer/${map}/index.html`), map === 'wetgeving' ? 'const STAPPEN=[' : 'const WALK=[', '\n];'), /^\s*\{id:'([^']+)'/gm),
    hulp: async () => (await laad(`site/maatschappijleer/${map}/uitleghulp.js`)).HULP })),
  ...[['Grenzen door de tijd', 'tijdreislab'], ['Handelsroutes', 'handelslab'], ['Industriële revolutie', 'industriele-revolutie'], ['Koude Oorlog', 'koude-oorlog']].map(([naam, map]) => ({
    naam, vak: 'geschiedenis', pagina: `geschiedenis/${map}/index.html`,
    stappen: async () => (await laad(`site/geschiedenis/${map}/oefenen.js`)).lessons.map(l => l.id ?? `'${l.short}' heeft geen ID`),
    hulp: async () => (await laad(`site/geschiedenis/${map}/uitleghulp.js`)).HULP })),
  { naam: 'Argumenteren', vak: 'nederlands', pagina: 'nederlands/argumenteren/index.html',
    stappen: async () => (await laad('site/nederlands/argumenteren/uitleg.js')).WALK.map(w => w.id),
    hulp: async () => (await laad('site/nederlands/argumenteren/uitleghulp.js')).HULP },
  { naam: 'Stemrecht en grondwet', vak: 'geschiedenis', pagina: 'geschiedenis/stemrecht-en-grondwet/index.html',
    stappen: async () => (await laad('site/geschiedenis/stemrecht-en-grondwet/uitleg.js')).WALK.map(w => w.id),
    hulp: async () => (await laad('site/geschiedenis/stemrecht-en-grondwet/uitleghulp.js')).HULP },
  ...[['De tien tijdvakken', 'tijdvakken'], ['Jagers, boeren en oudheid', 'jagers-boeren-oudheid'], ['Middeleeuwen', 'middeleeuwen'], ['Verlichting en Franse Revolutie', 'verlichting-en-revolutie'], ['Ontdekkers, Opstand en Republiek', 'opstand-en-republiek'], ['Slavernij en kolonisatie', 'slavernij-en-kolonisatie'], ['Eerste Wereldoorlog', 'eerste-wereldoorlog'], ['Interbellum en nazi-Duitsland', 'interbellum']].map(([naam, map]) => ({
    naam, vak: 'geschiedenis', pagina: `geschiedenis/${map}/index.html`,
    stappen: async () => (await laad(`site/geschiedenis/${map}/uitleg.js`)).WALK.map(w => w.id),
    hulp: async () => (await laad(`site/geschiedenis/${map}/uitleghulp.js`)).HULP })),
  { naam: 'Tweede Wereldoorlog en Holocaust', vak: 'geschiedenis', pagina: 'geschiedenis/tweede-wereldoorlog/index.html',
    stappen: async () => (await laad('site/geschiedenis/tweede-wereldoorlog/uitleg.js')).WALK.map(w => w.id),
    hulp: async () => (await laad('site/geschiedenis/tweede-wereldoorlog/uitleghulp.js')).HULP },
  { naam: 'Weer en klimaat', vak: 'aardrijkskunde', pagina: 'aardrijkskunde/weerlab/index.html',
    stappen: async () => (await laad('site/aardrijkskunde/weerlab/didactiek/basis.js')).UITLEG.map(u => u.id ?? `'${u.doel}' heeft geen ID`),
    hulp: async () => { await laad('site/gedeeld/scenebeeld.js'); return (await laad('site/aardrijkskunde/weerlab/uitleghulp.js')).HULP; } },
  ...REKENLABS.map(rekenen)
];

/* Wiskundelabs met hulp.js die hierboven niet genoemd zijn, doen vanzelf mee. */
for (const id of readdirSync(resolve(ROOT, 'bronnen/wiskundelab/labs')).sort()) {
  const map = `bronnen/wiskundelab/labs/${id}`;
  if (existsSync(resolve(ROOT, map, 'hulp.js')) && !LABS.some(l => l.pagina === `wiskunde/${id}.html`)) LABS.push(wis(JSON.parse(lees(`${map}/meta.json`)).titel, id));
}

const woorden = html => html.replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
const inRekenlab = new Set(REKENLABS.flatMap(id => labPerId.get(id).vaardigheden));
let fouten = 0; const fout = t => { fouten++; console.log('FOUT  ' + t); };
const regels = [];
for (const id of Object.keys(REKENHULP)) if (!inRekenlab.has(id)) fout(`Rekenen: hulp voor ${id}, maar het lab staat niet in REKENLABS`);
/* Links naar andere labs, als volledig pad: uit de hulp van het lab, of uit de leerlijn (rekenlabs). */
const verband = (lab, stappen, H) => {
  const zonderIndex = p => p.replace(/\/index\.html$/, ''), pad = v => zonderIndex(resolve(dirname(resolve(SITE, lab.pagina)), v.naar.split(/[?#]/)[0]));
  if (lab.leerlijn) { const l = lab.leerlijn(); return { voor: l.voor.map(zonderIndex), na: l.na.map(zonderIndex) }; }
  return { voor: stappen.flatMap(id => H[id]?.voorkennis || []).filter(v => v.naar).map(pad), na: (H.vervolg || []).filter(v => v.naar).map(pad) };
};
const OP_ORDE = new Set(['natuurkunde', 'wiskunde', 'scheikunde', 'biologie', 'techniek', 'aardrijkskunde', 'nederlands', 'hoger onderwijs', 'lichamelijke opvoeding', 'maatschappijleer', 'geschiedenis', 'rekenen', 'engels', 'frans', 'duits', 'koken']);
const BEGINLAB = { 'De tien tijdvakken': 'het begin van geschiedenis', 'Voornaamwoorden: I, me, my …': 'het begin van Engels', 'a of an': 'het eerste lidwoord bij Engels',
  'être: je suis, tu es, il est …': 'het eerste werkwoord bij Frans', 'Lidwoorden: le, la, les, un, une, des': 'het begin van Frans',
  'sein en haben': 'de eerste werkwoorden bij Duits', 'Lidwoorden: der, die, das, ein, eine': 'het begin van Duits', 'Hoofdletters, umlaut en ß': 'zo schrijf je Duits; daar is niets voor nodig', 'Getallen en data': 'woorden om te leren; daar is niets voor nodig',
  'Rekenen, Hele getallen': 'het begin van rekenen', 'Starten met NaSk': 'het eerste lab van het vak', 'Zelfstandig naamwoord': 'de eerste woordsoort', 'Werkwoord': 'het begin van werkwoorden en zinsdelen',
  'Teksten lezen': 'het eerste leeslab', 'Nederlands leren (NT2)': 'het begin voor wie Nederlands leert',
  ...Object.fromEntries(['Voetbal', 'Volleybal', 'Basketbal', 'Handbal', 'Hockey', 'Korfbal'].map(naam => [naam, 'spelregels; daar is geen leerstof voor nodig'])) };
/* Labs die bewust geen vervolg tonen, met de reden. */
const ZONDER_VERVOLG = { 'Voortplanting': 'de laatste stap is Waar kun je terecht; een rijtje labs leidt daar af' };
for (const lab of LABS) {
  const stappen = await lab.stappen(), H = await lab.hulp(), map = dirname(resolve(SITE, lab.pagina));
  if (!stappen.length) fout(`${lab.naam}: geen uitlegstappen gevonden`);
  if (new Set(stappen).size !== stappen.length) fout(`${lab.naam}: een stap-ID komt dubbel voor`);
  const link = (v, waar) => {
    if (!v.tekst || !v.waarom) fout(`${lab.naam} ${waar}: link zonder tekst of reden`);
    if (v.stap) { if (!stappen.includes(v.stap)) fout(`${lab.naam} ${waar}: stap ${v.stap} bestaat niet`); return; }
    const doel = resolve(map, v.naar.split(/[?#]/)[0]);
    if (!existsSync(doel) || (statSync(doel).isDirectory() && !existsSync(resolve(doel, 'index.html')))) fout(`${lab.naam} ${waar}: ${v.naar} bestaat niet`);
  };
  let snap = 0, meer = 0, ws = 0, wm = 0; const zonder = [];
  for (const id of stappen) {
    const h = H[id];
    if (!h) { fout(`${lab.naam}: stap ${id} heeft geen hulp en geen reden`); continue; }
    if (h.snap) { snap++; ws += woorden(h.snap); if (woorden(h.snap) < 25) fout(`${lab.naam} ${id}: snap is te kort`); }
    if (h.meer) { meer++; wm += woorden(h.meer); if (woorden(h.meer) < 25) fout(`${lab.naam} ${id}: meer is te kort`); }
    if (!h.snap && !h.meer) { if (!h.geen) fout(`${lab.naam}: stap ${id} heeft geen knop en geen reden`); else zonder.push(`${id}: ${h.geen}`); }
    if (h.geen && (h.snap || h.meer)) fout(`${lab.naam} ${id}: heeft hulp én een reden om geen knop te tonen`);
    if (h.voorkennis && !h.snap) fout(`${lab.naam} ${id}: voorkennis zonder 'Ik snap het nog niet'`);
    (h.voorkennis || []).forEach(v => link(v, id));
    for (const naam of alle((h.snap || '') + (h.meer || ''), /data-uh-anim="([^"]+)"/g)) if (!window.UitlegHulp.animaties[naam]) fout(`${lab.naam} ${id}: animatie ${naam} is niet geregistreerd`);
  }
  for (const k of Object.keys(H)) if (k !== 'vervolg' && !stappen.includes(k)) fout(`${lab.naam}: hulp voor onbekende stap ${k}`);
  if (H.vervolg && (H.vervolg.length < 1 || H.vervolg.length > 3)) fout(`${lab.naam}: vervolg heeft niet 1 tot 3 links`);
  (H.vervolg || []).forEach(v => link(v, 'vervolg'));
  /* Vakken die op orde zijn (#2810): elk lab heeft voorkennis (of is een beginlab) en een vervolg, en een lab is nooit allebei. */
  if (OP_ORDE.has(lab.vak)) {
    const { voor, na } = verband(lab, stappen, H);
    if (lab.leerlijn) for (const p of [...voor, ...na]) if (!existsSync(p) && !existsSync(resolve(p, 'index.html'))) fout(`${lab.naam}: ${p.slice(SITE.length + 1)} bestaat niet`);
    if (!voor.length && !BEGINLAB[lab.naam]) fout(`${lab.naam}: geen voorkennis uit een ander lab`);
    if (!na.length && !ZONDER_VERVOLG[lab.naam]) fout(`${lab.naam}: geen vervolg naar een ander lab`);
    for (const p of na) if (voor.includes(p)) fout(`${lab.naam}: ${p.slice(SITE.length + 1)} is voorkennis én vervolg`);
  }
  lab.H = H; regels.push({ lab, stappen, n: stappen.length, snap, meer, zonder, ws: snap ? Math.round(ws / snap) : 0, wm: meer ? Math.round(wm / meer) : 0 });
}
for (const [naam, a] of Object.entries(window.UitlegHulp.animaties)) for (const t of [0, 0.25, 0.5, 0.75, 1]) { const r = a.teken(t); if (!r.svg.startsWith('<svg') || !r.tekst) fout(`animatie ${naam}: geen beeld of tekst bij t = ${t}`); }
for (const r of regels) console.log(`${fouten ? '  ' : 'ok'}  ${r.lab.naam}: ${r.n} stappen · ${r.snap} × Ik snap het nog niet (gem. ${r.ws} woorden) · ${r.meer} × Leg me meer uit (gem. ${r.wm} woorden) · ${r.zonder.length} zonder knop`);
/* --verbanden [vak]: per lab de voorkennis en het vervolg naar andere labs, en de telling per vak (issue: voorkennis en vervolg per vak). */
if (process.argv.includes('--verbanden')) {
  const wil = process.argv[process.argv.indexOf('--verbanden') + 1], tel = {};
  for (const r of regels) {
    const kort = p => p.slice(SITE.length + 1), { voor: v0, na: n0 } = verband(r.lab, r.stappen, r.lab.H), voor = [...new Set(v0)].map(kort), na = n0.map(kort);
    const t = tel[r.lab.vak] ??= { labs: 0, voorkennis: 0, vervolg: 0, beide: 0 };
    t.labs++; if (voor.length) t.voorkennis++; if (na.length) t.vervolg++; if (voor.length && na.length) t.beide++;
    if (wil === r.lab.vak) console.log(`${r.lab.naam} (${r.lab.pagina})\n    voorkennis: ${voor.join(', ') || '-'}\n    vervolg:    ${na.join(', ') || '-'}`);
  }
  console.table(tel);
}
if (process.argv.includes('--verslag')) for (const r of regels) { console.log(`\n### ${r.lab.naam} (${r.lab.vak})`); r.zonder.forEach(z => console.log('- ' + z)); }
process.exit(fouten ? 1 : 0);
