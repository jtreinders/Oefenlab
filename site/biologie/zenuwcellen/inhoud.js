/* Zenuwcellen en impulsen – vrij proberen en uitleg. */
import { schuif, knoppen, koppelKnoppen } from '../labschil.js';
import { fmt } from '../labkern.js';
import * as M from './model.js';
import { run } from './beeld.js';

const $ = s => document.querySelector(s);
const sleep = (id, V, k, tekst, ververs, door) => { $('#' + id).oninput = e => { V[k] = +e.target.value; $('#' + id + 'O').textContent = tekst(V[k]); ververs(door); }; };
export const STAND = { deel: 'dendriet', I: 8, dt: 6, twee: false, na: 1, k: 1, F: 10, vezels: 'gezond', blok: 'geen', soort: 'exc', aan: ['a', 'c'] };

const memScene = V => ({ type: 'membraan', pulsen: V.twee ? [{ t: 1, d: 1, I: V.I }, { t: 1 + V.dt, d: 1, I: V.I }] : [{ t: 1, d: 1, I: V.I }], duur: V.twee ? 20 : 12, tempo: V.twee ? 1.7 : 1.1, na: V.na, k: V.k });
const DEELUITLEG = {
  dendriet: '<b>Dendriet:</b> korte, vertakte uitloper. Vangt signalen op en geleidt ze naar het cellichaam.', cellichaam: '<b>Cellichaam:</b> hier worden alle signalen bij elkaar opgeteld.', kern: '<b>Celkern:</b> bevat het DNA van de cel.',
  axon: '<b>Axon:</b> lange uitloper. Geleidt impulsen van het cellichaam af. In je been is hij soms een meter lang.', myeline: '<b>Myelineschede:</b> lagen membraan van Schwanncellen. Isoleert het axon.', insnoering: '<b>Insnoering van Ranvier:</b> open plek tussen twee Schwanncellen. Hier zitten veel Na⁺-poorten.', synaps: '<b>Synaps:</b> hier geeft het neuron het signaal door aan een volgende cel.' };
const namen = Object.entries({ dendriet: 'dendriet', cellichaam: 'cellichaam', kern: 'celkern', axon: 'axon', myeline: 'myeline', insnoering: 'insnoering', synaps: 'synaps' });

export const SITUATIES = [
  { n: 'Prikkel een axon', intro: 'Geef een prikkel van 1 ms. Zie wat de poorten doen en wat er met de membraanpotentiaal gebeurt.', bij: 'Boven het membraan, onder de meting. De tijd loopt duizend keer vertraagd.',
    bediening: V => `<div class="ctlrij">${schuif('zI', 'prikkelsterkte', 1, 40, 1, V.I, V.I)}</div>${knoppen('na', 'Na⁺-poorten', [[1, 'werken'], [0, 'geblokkeerd']], V.na)}${knoppen('kk', 'K⁺-poorten', [[1, 'werken'], [.1, 'geblokkeerd']], V.k)}${knoppen('twee', 'Aantal prikkels', [['nee', 'één'], ['ja', 'twee']], V.twee ? 'ja' : 'nee')}<div class="ctlrij" id="dtrij" ${V.twee ? '' : 'hidden'}>${schuif('zdt', 'tijd ertussen', 2, 16, 1, V.dt, V.dt + ' ms')}</div>`,
    koppel(V, r) { sleep('zI', V, 'I', String, r); sleep('zdt', V, 'dt', v => v + ' ms', r); koppelKnoppen('na', v => { V.na = +v; r(); }); koppelKnoppen('kk', v => { V.k = +v; r(); }); koppelKnoppen('twee', v => { V.twee = v === 'ja'; $('#dtrij').hidden = !V.twee; r(); }); },
    beeld: memScene,
    meld(V) { const n = M.pieken(run(memScene(V))).length; if (V.na === 0) return 'Zonder Na⁺-poorten komt er geen impuls, hoe sterk de prikkel ook is.'; if (V.k < 1) return n ? 'De potentiaal gaat omhoog, maar herstelt heel traag.' : 'De drempel is niet gehaald.'; if (V.twee) return n === 2 ? '<b>Twee impulsen.</b> De poorten waren op tijd hersteld.' : n === 1 ? '<b>Eén impuls.</b> De tweede prikkel kwam te vroeg: de refractaire periode.' : 'Geen impuls: de drempel is niet gehaald.'; return n ? '<b>Een impuls.</b> Maak de prikkel sterker. Wordt de impuls hoger?' : '<b>Geen impuls.</b> De prikkel is te zwak.'; },
    legUit: ['Groene bolletjes zijn Na⁺, oranje bolletjes zijn K⁺.', 'De drempel ligt hier bij ongeveer −50 mV.', 'Zoek de zwakste prikkel die een impuls geeft. Een klein beetje minder geeft niets: alles of niets.', 'Kies twee prikkels en zoek de kortste tijd waarbij er twee impulsen komen.'] },
  { n: 'Zacht en hard drukken', intro: 'Druk 90 ms lang op een zintuigcel. Hoe merken de hersenen dat je harder drukt?', bij: 'Elke piek is één impuls.',
    bediening: V => `<div class="ctlrij">${schuif('zF', 'druk', 1, 40, 1, V.F, V.F)}</div>`, koppel(V, r) { sleep('zF', V, 'F', String, r); }, beeld: V => ({ type: 'sterkte', I: V.F }),
    meld: V => { const n = M.pieken(run({ pulsen: [{ t: 5, d: 90, I: V.F }], duur: 100 })).length; return `<b>${n} ${n === 1 ? 'impuls' : 'impulsen'}</b> in 0,1 seconde.`; },
    legUit: ['De pieken zijn bijna even hoog. Alleen het aantal verandert.', 'De eerste piek kan iets hoger zijn: daarna zijn de poorten nog niet helemaal hersteld.'] },
  { n: 'Wedstrijd: met en zonder myeline', intro: 'Laat twee impulsen tegelijk starten over een afstand van 1 meter.', bij: 'De impuls met myeline springt van insnoering naar insnoering.',
    bediening: V => knoppen('vez', 'Vergelijk', [['gezond', 'zonder en met myeline'], ['ms', 'gezond en beschadigd']], V.vezels), koppel(V, r) { koppelKnoppen('vez', v => { V.vezels = v; r(); }); }, beeld: V => ({ type: 'race', ids: V.vezels === 'ms' ? ['met', 'ms'] : ['zonder', 'met'] }),
    meld: V => V.vezels === 'ms' ? 'Waar de myeline weg is, lekt lading weg. De impuls kan daar vertragen of uitdoven, zoals bij MS.' : 'Zonder myeline duurt het hier 1000 ms. Met myeline ongeveer 17 ms.',
    legUit: ['Snelheden in dit beeld: 1 m/s zonder myeline en 60 m/s met myeline. In je lichaam komen allerlei snelheden voor.', 'In het echt liggen de insnoeringen ongeveer een millimeter uit elkaar.'] },
  { n: 'Van neuron naar neuron: de synaps', intro: 'Volg de impuls door een synaps. Kies daarna een stof die ingrijpt.', bij: '',
    bediening: V => `${knoppen('srt', 'Soort synaps', [['exc', 'stimulerend'], ['rem', 'remmend']], V.soort)}${knoppen('blok', 'Stof', [['geen', 'geen'], ['botox', 'botox'], ['curare', 'curare'], ['remmer', 'enzymremmer']], V.blok)}`,
    koppel(V, r) { koppelKnoppen('srt', v => { V.soort = v; r(); }); koppelKnoppen('blok', v => { V.blok = v; r(); }); }, beeld: V => ({ type: 'synaps', blok: V.blok, soort: V.soort }),
    meld: V => ({ geen: V.soort === 'rem' ? 'Bij een remmende synaps wordt de volgende cel negatiever.' : 'Bij een stimulerende synaps komt de volgende cel dichter bij de drempel.', botox: 'Botox: de blaasjes kunnen niet versmelten.', curare: 'Curare: de receptoren zijn bezet.', remmer: 'Enzymremmer: de neurotransmitter wordt niet afgebroken.' })[V.blok],
    legUit: ['Kleine stippen zijn neurotransmitter, blauwe bolletjes zijn Ca²⁺.', 'Het beeld toont remming met K⁺-poorten. GABA, een bekende remmende neurotransmitter, opent vaak Cl⁻-poorten. Dat remt ook.', 'Kijk bij elke stof welke stap niet doorgaat.'] },
  { n: 'Optellen: komt er een impuls?', intro: 'Zet synapsen aan en uit. Het neuron telt alle effecten op. Haal jij de drempel van −50 mV?', bij: 'Groen stimuleert, rood remt.',
    bediening: V => `<fieldset class="veld"><legend>Actieve synapsen</legend><div class="knoprij">${M.SYNAPSEN.map(s => `<button type="button" class="chipbtn" data-syn="${s.id}" aria-pressed="${V.aan.includes(s.id)}">${s.id.toUpperCase()}: ${s.soort > 0 ? '+' : '−'}${s.mV} mV</button>`).join('')}</div></fieldset>`,
    koppel(V, r) { document.querySelectorAll('[data-syn]').forEach(b => b.onclick = () => { const id = b.dataset.syn; V.aan = V.aan.includes(id) ? V.aan.filter(x => x !== id) : [...V.aan, id]; b.setAttribute('aria-pressed', String(V.aan.includes(id))); r(true); }); },
    beeld: V => ({ type: 'summatie', aan: [...V.aan] }), meld: V => { const v = M.summatie(V.aan); return `De potentiaal bij het begin van het axon is <b>${fmt(v)} mV</b>. ${v >= -50 ? 'Er komt een impuls.' : 'Dat is onder de drempel.'}`; },
    legUit: ['D ligt op het cellichaam, dicht bij het axon. Daarom telt D zwaarder dan A.', 'Zet eerst A, B, C en D aan. Voeg dan E of F toe.', 'De getallen zijn verzonnen. In het echt zijn er honderden synapsen met elk een klein effect.'] },
  { n: 'De delen van een neuron', intro: 'Kies een deel en zie waar het zit en wat het doet.', bij: 'Een motorisch neuron, niet op schaal.',
    bediening: V => knoppen('deel', 'Deel', namen, V.deel), koppel(V, r) { koppelKnoppen('deel', v => { V.deel = v; r(true); }); }, beeld: V => ({ type: 'neuron', deel: V.deel, impuls: true }), meld: V => DEELUITLEG[V.deel],
    legUit: ['Het gele bolletje is een impuls.', 'Het axon is in het echt veel langer en dunner dan getekend.'] }
];

const p1 = [{ t: 1, d: 1, I: 15 }], mem = (moment, x = {}) => ({ type: 'membraan', pulsen: p1, duur: 12, moment, ...x });
export const REEKSEN = [
  { n: 'Neuron en zenuw', legUit: ['Het gele bolletje is de impuls.', 'Bij Drie typen is de weg van huid naar spier getekend.'], stappen: [
    { t: 'Eén zenuwcel', p: 'Een zenuwcel heet een <b>neuron</b>. <b>Dendrieten</b> vangen signalen op. Het lange <b>axon</b> geleidt impulsen van het cellichaam af. Aan het einde zitten <b>synapsen</b>.', sc: { type: 'neuron', namen: true, impuls: true } },
    { t: 'In het echt', p: 'Onder de microscoop zie je één cel pas goed als alleen die cel gekleurd is. Zoek het <b>cellichaam</b> en volg de uitlopers. Je kunt niet zomaar zien welke uitloper het axon is.', sc: { type: 'foto', id: 'neuron' } },
    { t: 'Getekend met inkt', p: 'Santiago Ramón y Cajal tekende rond 1900 wat hij door zijn microscoop zag. Hij liet zien dat het zenuwstelsel uit <b>losse cellen</b> bestaat. Zie hoe sterk de dendrieten vertakken.', sc: { type: 'foto', id: 'cajal' } },
    { t: 'Drie typen', p: 'Een <b>sensorisch neuron</b> brengt impulsen van een zintuig naar het ruggenmerg of de hersenen. Een <b>schakelneuron</b> verbindt neuronen. Een <b>motorisch neuron</b> stuurt een spier of klier aan.', sc: { type: 'keten' } },
    { t: 'Een sensorisch neuron', p: 'Dit sensorische neuron groeit in een schaaltje. In je lichaam lopen de uitlopers netjes gebundeld en kan er een tot in je teen reiken.', sc: { type: 'foto', id: 'sensorisch' } },
    { t: 'Een zenuw is een bundel', p: 'Een <b>zenuw</b> bevat heel veel uitlopers, met bindweefsel en bloedvaten. In een <b>gemengde zenuw</b> lopen sensorische en motorische uitlopers naast elkaar.', bij: 'Dwarsdoorsnede, schematisch.', sc: { type: 'zenuw' } },
    { t: 'Doorgesneden zenuw', p: 'Een elektronenmicroscoop laat de doorgesneden uitlopers zien. Om sommige zit een dikke laag <b>myeline</b>. Andere hebben die niet.', sc: { type: 'foto', id: 'zenuwbundel' } }] },
  { n: 'De actiepotentiaal', legUit: ['Groene bolletjes zijn Na⁺, oranje bolletjes zijn K⁺.', 'Een open poort laat ionen door. Een rood bolletje betekent: geblokkeerd.', 'De paarse vorm is de pomp. Die werkt altijd door.'], stappen: [
    { t: 'In rust: −70 mV', p: 'Buiten zit veel Na⁺, binnen veel K⁺. De <b>Na⁺-K⁺-pomp</b> houdt dat zo: 3 Na⁺ eruit, 2 K⁺ erin, met energie uit ATP. K⁺ lekt een beetje naar buiten. Daardoor is binnen negatief: de <b>rustpotentiaal</b>.', sc: mem(0) },
    { t: 'De drempel', p: 'Door een prikkel gaan enkele Na⁺-poorten open. Haalt de potentiaal ongeveer −50 mV, dan openen er in één klap veel meer. Dat is de <b>prikkeldrempel</b>.', sc: mem(2.25) },
    { t: 'Depolarisatie', p: 'Na⁺ stroomt snel naar binnen. De binnenkant wordt positief, tot ongeveer +30 mV.', sc: mem(2.7) },
    { t: 'Repolarisatie', p: 'Na ongeveer een milliseconde blokkeren de Na⁺-poorten. De tragere K⁺-poorten staan nu open. K⁺ stroomt naar buiten en de potentiaal daalt.', sc: mem(3.8) },
    { t: 'Even te ver', p: 'De K⁺-poorten sluiten langzaam. De potentiaal zakt daardoor tot ongeveer −80 mV: <b>hyperpolarisatie</b>. Daarna herstelt de rustpotentiaal.', sc: mem(6) },
    { t: 'Het hele verloop', p: 'Bekijk alles achter elkaar. In het echt duurt dit maar een paar milliseconden.', sc: { type: 'membraan', pulsen: p1, duur: 12 } }] },
  { n: 'Alles of niets', legUit: ['Het zwarte blokje onder de grafiek is de prikkel.', 'De oranje stippellijn is de prikkeldrempel.'], stappen: [
    { t: 'Te zwak', p: 'Blijft de potentiaal onder de drempel, dan dooft de verandering uit. Er komt <b>geen</b> impuls.', sc: { type: 'membraan', pulsen: [{ t: 1, d: 1, I: 5 }], duur: 12 } },
    { t: 'Sterk of heel sterk', p: 'Boven de drempel volgt altijd dezelfde volledige impuls. Een sterkere prikkel geeft <b>geen</b> hogere impuls.', sc: { type: 'membraan', pulsen: [{ t: 1, d: 1, I: 40 }], duur: 12 } },
    { t: 'Meer impulsen', p: 'Een sterkere prikkel geeft wel <b>meer impulsen per seconde</b>. Zo voel je het verschil tussen zacht en hard.', sc: { type: 'sterkte', I: 20 } },
    { t: 'Even niet bereikbaar', p: 'Vlak na een impuls zijn de Na⁺-poorten geblokkeerd. Een nieuwe prikkel werkt dan niet: de <b>refractaire periode</b>. Daardoor loopt een impuls ook maar één kant op.', sc: { type: 'membraan', pulsen: [{ t: 1, d: 1, I: 15 }, { t: 4, d: 1, I: 15 }], duur: 14 } }] },
  { n: 'Geleiding', legUit: ['Boven een axon zonder myeline, onder een axon met myeline.', 'De tijd is die voor een afstand van 1 meter.'], stappen: [
    { t: 'Stukje voor stukje', p: 'Een impuls brengt het stukje membraan ernaast ook boven de drempel. Zo loopt een golf van actiepotentialen over het axon.', sc: { type: 'race', ids: ['zonder'] } },
    { t: 'Springen', p: 'Onder myeline kunnen geen ionen door het membraan. Alleen bij de <b>insnoeringen van Ranvier</b> ontstaat een actiepotentiaal. De impuls springt: <b>sprongsgewijze geleiding</b>. Dat is veel sneller en kost minder energie.', sc: { type: 'race', ids: ['zonder', 'met'] } },
    { t: 'Myeline weg', p: 'Bij multiple sclerose (MS) valt het eigen afweersysteem de myeline in hersenen en ruggenmerg aan. Impulsen worden trager of doven uit.', sc: { type: 'race', ids: ['met', 'ms'] } }] },
  { n: 'De synaps', legUit: ['Kleine stippen zijn neurotransmitter, blauwe bolletjes zijn Ca²⁺.', 'De poorten in de onderste cel openen pas als er stof op de receptor zit.'], stappen: [
    { t: 'Van stroom naar stof', p: 'Neuronen raken elkaar niet. In de <b>synapsspleet</b> gaat het signaal verder met een stof. De impuls opent Ca²⁺-poorten. Daardoor lozen blaasjes <b>neurotransmitter</b>. Die opent poorten in de volgende cel.', sc: { type: 'synaps', blok: 'geen' } },
    { t: 'Blaasjes in het echt', p: 'Zoek de ronde blaasjes met neurotransmitter. De balk is 0,2 micrometer lang. De synapsspleet is ongeveer tien keer zo smal.', sc: { type: 'foto', id: 'synaps' } },
    { t: 'Van zenuw naar spier', p: 'Ook tussen een axon en een spiervezel zit een synaps. Hier is de neurotransmitter altijd <b>acetylcholine</b>.', sc: { type: 'foto', id: 'spier' } },
    { t: 'Remmen kan ook', p: 'Opent de stof Na⁺-poorten, dan komt de cel dichter bij de drempel: <b>stimulerend</b> (exciterend). Opent hij K⁺- of Cl⁻-poorten, dan juist verder weg: <b>remmend</b> (inhiberend).', sc: { type: 'synaps', blok: 'geen', soort: 'rem' } },
    { t: 'Ingrijpen', p: 'Veel medicijnen, gifstoffen en drugs werken op een synaps. Ze stoppen het vrijkomen, bezetten receptoren of vertragen het opruimen. Botox stopt het vrijkomen van acetylcholine. De spier blijft slap.', sc: { type: 'synaps', blok: 'botox' } }] },
  { n: 'Summatie', legUit: ['Groene synapsen stimuleren, rode remmen.', 'De meter rechts toont de som bij het begin van het axon.'], stappen: [
    { t: 'Eén synaps is niet genoeg', p: 'Eén stimulerende synaps verandert de potentiaal maar een beetje. Dat heet een <b>EPSP</b>. De drempel is nog ver weg.', sc: { type: 'summatie', aan: ['c'] } },
    { t: 'Samen over de drempel', p: 'Het neuron telt alle signalen op: <b>summatie</b>. Zijn er genoeg tegelijk actief, dan ontstaat er een impuls. Synapsen dicht bij het axon tellen zwaarder.', sc: { type: 'summatie', aan: ['a', 'b', 'c', 'd'] } },
    { t: 'Remmende signalen', p: 'Remmende synapsen geven een <b>IPSP</b>. Die trekt de som omlaag. Zo kunnen je hersenen een reflex tegenhouden.', sc: { type: 'summatie', aan: ['a', 'b', 'c', 'd', 'f'] } }] }
];
export const NASLAG = `<section class="card uitleg"><h2>Op een rij</h2><div class="tabelvak"><table class="telling"><thead><tr><th>Fase</th><th>Poorten</th><th>Potentiaal</th></tr></thead><tbody>
<tr><td>rust</td><td>spanningsafhankelijke poorten dicht, K⁺ lekt</td><td>ongeveer −70 mV</td></tr><tr><td>depolarisatie</td><td>Na⁺ open, Na⁺ naar binnen</td><td>van −50 naar ongeveer +30 mV</td></tr><tr><td>repolarisatie</td><td>Na⁺ geblokkeerd, K⁺ open, K⁺ naar buiten</td><td>daalt</td></tr><tr><td>hyperpolarisatie</td><td>K⁺ sluit langzaam</td><td>ongeveer −80 mV</td></tr></tbody></table></div></section>`;
export const LEGENDA = {
  zenuw: [['#8cc4ec', 'sensorisch'], ['#f4a9a0', 'motorisch'], ['#dbe7f7', 'myeline']],
  membraan: [['#2d9a48', 'Na⁺'], ['#f0a030', 'K⁺'], ['#c3b1e1', 'Na⁺-K⁺-pomp']], keten: [['#8cc4ec', 'sensorisch'], ['#f3df7a', 'schakel'], ['#f4a9a0', 'motorisch'], ['#f0b41e', 'impuls']],
  race: [['#f0b41e', 'impuls'], ['#dbe7f7', 'myeline']], synaps: [['#6d28d9', 'neurotransmitter'], ['#4aa8dc', 'Ca²⁺'], ['#2d9a48', 'Na⁺'], ['#f0a030', 'K⁺']], summatie: [['#2d9a48', 'stimulerend'], ['#b3261e', 'remmend']], neuron: [['#f0b41e', 'impuls'], ['#dbe7f7', 'myeline']] };
export function beschrijf(S) {
  if (S.type === 'membraan') { if (S.vraag) return 'Celmembraan met een Na⁺-poort, een K⁺-poort en de Na⁺-K⁺-pomp, en een grafiek van de membraanpotentiaal'; const n = M.pieken(run(S)).length; return `Celmembraan met poorten en een grafiek van de membraanpotentiaal. ${n ? `${n} actiepotentiaal${n > 1 ? 'en' : ''} van −70 naar ongeveer +30 mV` : 'De drempel wordt niet gehaald'}.`; }
  return { zenuw: 'Dwarsdoorsnede van een zenuw met bundels uitlopers, bloedvaten en bindweefsel', neuron: S.nummers ? 'Neuron met zeven genummerde delen. 1 vertakte uitloper, 2 cellichaam, 3 celkern, 4 lange uitloper, 5 omhulsel, 6 open plek in het omhulsel, 7 uiteinde' : 'Neuron met dendrieten, cellichaam, axon met myeline en synapsen', keten: S.vraag ? 'Route van huid naar ruggenmerg naar spier met drie genummerde neuronen' : 'Sensorisch neuron van de huid naar het ruggenmerg, schakelneuron, motorisch neuron naar de spier', sterkte: 'Grafiek met impulsen tijdens een prikkel van 90 milliseconden', race: 'Axonen van een meter waar een impuls doorheen loopt', synaps: 'Synaps met blaasjes, synapsspleet, receptoren en ionpoorten', summatie: S.vraag ? 'Neuron met zes synapsen, A tot en met D stimulerend, E en F remmend' : `Neuron met zes synapsen. Actief: ${(S.aan || []).join(', ').toUpperCase() || 'geen'}. Potentiaal ${fmt(M.summatie(S.aan || []))} millivolt` }[S.type];
}
