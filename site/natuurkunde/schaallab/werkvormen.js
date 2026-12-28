import { voorwerpen } from '../van-atoom-tot-heelal/voorwerpen.js';
import { macht, wetenschappelijk, getal, exponent } from './metingen.js';

// Een stap met een getal zoomt naar die macht van tien; een stap met een id zoomt naar die maat.
export const routes = {
 stappen: [
   [0,'10⁰ is gelijk aan 1. Het beeld is nu ongeveer 1 meter breed. Wat je ziet, past op een tafel.'],
   [1,'10¹ is 10. Het beeld is 10 meter breed. Eén erbij in de exponent betekent 10 keer zo groot.'],
   [3,'10³ is 10 × 10 × 10 = 1000. Het beeld is 1 kilometer breed. De exponent telt de nullen: 3 nullen.'],
   [-1,'10⁻¹ is 1 gedeeld door 10, dus 0,1. Het beeld is 10 centimeter breed. Een negatieve exponent hoort bij een getal kleiner dan 1.'],
   [-3,'10⁻³ is 0,001. Het beeld is 1 millimeter breed. De 1 staat op de derde plaats achter de komma.'],
   [-6,'10⁻⁶ is 0,000 001. Het beeld is 1 micrometer breed. Hier zie je bacteriën en virussen.'],
   ['rode-bloedcel','Een rode bloedcel is 8 micrometer breed. Dat is 8 × 10⁻⁶ m. Het getal voor de macht ligt altijd tussen 1 en 10.'],
 ],
 machten: [
   ['voetbal','De breedte van een voetbal is ongeveer 22 centimeter. Dat is 0,22 meter, of 2,2 × 10⁻¹ m.'],
   ['mens','Zoom één macht van tien uit, dan past er tien keer zo veel in beeld. Een mens van 1,75 m is ongeveer acht voetbaldiameters lang.'],
   ['blauwe-vinvis','Schuif tot de vinvis past. Bij een maat van 25 meter heeft de wetenschappelijke notatie exponent 1 en voorfactor 2,5.'],
   ['eiffeltoren','Schat hoeveel vinvissen in een verticale rij de hoogte van de Eiffeltoren halen. Deel daarna 330 door 25.'],
 ],
 levend: [
   ['voetbal','Gebruik de voetbal als bekende maat. De afgebeelde breedte hoort bij zijn diameter van ongeveer 22 cm.'],
   ['mier','Een mier van 5 mm is kleiner dan een centimeter. Deel 220 mm door 5 mm om te schatten hoeveel mieren naast de bal passen.'],
   ['pantoffeldiertje','Micrometers zijn miljoensten van een meter. Een pantoffeldiertje van 200 µm is 0,2 mm lang.'],
   ['rode-bloedcel','Een rode bloedcel is ongeveer 8 µm breed. Hoeveel passen er langs een rij van 200 µm?'],
 ],
 meten: [
   ['plancklengte','De plancklengte is een theoretische schaal uit drie natuurconstanten. Op het beeld zie je een maatstreep.'],
   ['proton','De elektrische ladingsstraal is een maat voor de spreiding van lading. Hier staat tweemaal die straal, net als bij de andere middellijnen. Het proton heeft geen scherp oppervlak.'],
   ['waterstofatoom','Dit item gebruikt tweemaal de bohrstraal. Een atoomstraal uit bindingslengtes is een ander meetbegrip.'],
   ['aarde','Een bol met deze diameter heeft hetzelfde volume als de aarde. Vergelijk met Jupiter en controleer de bron voor de onzekerheid.'],
 ],
 kosmos: [
   ['aarde','Begin bij de diameter van de aarde. Een straal loopt van het centrum naar het oppervlak. Een diameter is twee keer zo lang.'],
   ['aarde-maan','De maatstreep is de centrumafstand. Vergelijk die afstand met de twee diameters.'],
   ['melkweg','Licht doet ongeveer honderdduizend jaar over de breedte van de sterschijf. De schijf heeft een diffuse rand.'],
   ['waarneembare-heelal','De huidige diameter is ongeveer 93 miljard lichtjaar. Tijdens de reis van het licht zijn de afstanden mee veranderd.'],
 ],
};
// Bekende dingen: de standaardselectie bij het zoeken in de catalogus.
export const bekend = ['dna','water','waterstofatoom','proton','coronavirus','e-coli','rode-bloedcel','celkern','haar',
 'pantoffeldiertje','beerdiertje','zandkorrel','mier','foerageerbij','tafeltennisbal','voetbal','papier-a4','kubus-cm','mens',
 'struisvogel','giraffe','blauwe-vinvis','sequoiadendron','badmintonveld','atletiekbaan','eiffeltoren','burj-khalifa','iss',
 'saturn-v','golden-gate','everest','marianentrog','nederland','nijl','maan','mars','aarde','jupiter','zon','aarde-maan',
 'astronomische-eenheid','zonnestelsel','lichtjaar','melkweg','andromeda','waarneembare-heelal'];

// Voorwerpen uit de zoomapp voor de oefenvragen: bekend, en de genoemde maat is ook echt wat je in beeld ziet.
export const oefening = ['waterstof','dna','griep','hiv','corona','bacterie','celkern','gist','rode-bloedcel','haar','eicel',
 'pantoffeldiertje','beerdiertje','watervlo','mier','mug','bij','sprinkhaan','tafeltennisbal','tennisbal','kikker','slak','voetbal','egel',
 'konijn','mens','koe','struisvogel','auto','giraffe','orka','trex','vinvis','trein','mammoetboom','martinitoren','iss','euromast',
 'titanic','eiffeltoren','burj','nederland','ijsland','maan','mars','aarde','jupiter','saturnus','zon'];
export const oefenvoorwerpen = new Map(voorwerpen.filter(o => oefening.includes(o.id)).map(o => [o.id,{id:o.id,naam:o.n,meter:o.m}]));

export const niveaus = {
 zoek: { naam:'1 · Vmbo / havo · zoek in het beeld', volgende:'schat' },
 schat: { naam:'2 · Vmbo / havo · kies de macht van tien', volgende:'schrijf' },
 schrijf: { naam:'3 · Vmbo / havo · typ de exponent', volgende:'aflezen' },
 aflezen: { naam:'4 · Lees het beeld af met de schaalbalk', volgende:'verschil' },
 verschil: { naam:'5 · Havo / vwo · hoeveel tienmachten verschil?', volgende:'reken' },
 reken: { naam:'6 · Havo / vwo · reken de verhouding uit', volgende:null },
};

// Een maat in een eenheid die een leerling kent.
export function alledaags(meter) {
 const eenheden = [[1e3,'km'],[1,'m'],[1e-2,'cm'],[1e-3,'mm'],[1e-6,'µm'],[1e-9,'nm'],[1e-12,'pm'],[1e-15,'fm']];
 const [factor, naam] = eenheden.find(([f]) => meter >= f * 0.9999) || eenheden.at(-1);
 return getal(meter / factor, 3) + ' ' + naam;
}

// Leest een getal, ook in de vorm 2,5 × 10^3, 2,5·10³ of 2,5e3.
const superscript = { '⁰':'0','¹':'1','²':'2','³':'3','⁴':'4','⁵':'5','⁶':'6','⁷':'7','⁸':'8','⁹':'9','⁻':'-' };
export function leesGetal(tekst) {
 let t = String(tekst).trim().replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+/g, m => '^' + [...m].map(c => superscript[c]).join(''))
   .replace(/[−–]/g,'-').replace(/\s/g,'').replace(/\.(?=\d{3}(\D|$))/g,'').replace(',', '.');
 t = t.replace(/^(-?[\d.]*)?[x×*·]?10\^?\(?(-?\d+)\)?$/i, (_, a, b) => (a && a !== '-' ? a : a === '-' ? '-1' : '1') + 'e' + b);
 t = t.replace(/^10\^?(-?\d+)$/, '1e$1');
 if (!/^-?\d*\.?\d+(e-?\d+)?$/i.test(t)) return null;
 return Number(t);
}

const kies = lijst => lijst[Math.floor(Math.random() * lijst.length)];
const verschilTekst = d => {
 const n = Math.abs(d);
 const factor = n === 1 ? '10' : n === 2 ? '100' : n === 3 ? '1000' : '10' + macht(n).slice(2);
 return (n === 1 ? 'Eén tienmacht' : n + ' tienmachten') + ' te ' + (d > 0 ? 'groot' : 'klein') + ': een factor ' + factor + '.';
};

export function maakVraag(soort, ids = oefenvoorwerpen, vermijd = []) {
 const alle = [...ids.values()];
 const pool = alle.filter(o => !vermijd.includes(o.id));
 const o = kies(pool.length ? pool : alle);
 const e = exponent(o.meter);
 const voorfactor = o.meter / 10 ** e;
 if (soort === 'zoek') {
   const past = m => m >= 10 ** e && m < 10 ** (e + 1);
   return { soort, ids:[o.id], zoek:true, e, goed:o.id, check:past,
     v:`Zoek in het beeld iets van minstens ${macht(e)} m en minder dan ${macht(e + 1)} m. Klik erop.`,
     tip:`Zoom tot er boven in het beeld ${macht(e + 1)} m staat. Dingen die een flink deel van het beeld vullen, hebben dan de goede maat.`,
     fout:(m,naam) => `${naam}: ${alledaags(m)} = ${wetenschappelijk(m,2)} m. Dat is te ${m < 10 ** e ? 'klein. Zoom uit' : 'groot. Zoom in'} en zoek verder.`,
     uitleg:(m,naam) => `${naam}: ${alledaags(m)} = ${wetenschappelijk(m,2)} m. Dat is minstens ${macht(e)} m en minder dan ${macht(e + 1)} m.` };
 }
 if (soort === 'schat') {
   const start = -Math.floor(Math.random() * 4);
   return { soort, ids:[o.id], geheim:true, keuze:true, goed:e, opties:[0,1,2,3].map(k => e + start + k), toon:w => macht(w) + ' m',
     v:`${o.naam}: ongeveer ${alledaags(o.meter)}. Welke macht van tien hoort bij die maat in meter?`,
     tip:'Zet de maat om naar meter. Schrijf daarna een getal tussen 1 en 10, keer een macht van tien.',
     fout:w => verschilTekst(w - e) + (Math.abs(w - e) === 3 ? ' Controleer het voorvoegsel: tussen km, m, mm, µm en nm zit steeds een factor 1000.' : ' Tel hoeveel plaatsen de komma verschuift.'),
     uitleg:`${alledaags(o.meter)} = ${wetenschappelijk(o.meter,3)} m. De macht van tien is ${macht(e)}.` };
 }
 if (soort === 'schrijf') {
   return { soort, ids:[o.id], geheim:true, open:true, goed:e, eenheid:'(exponent)',
     v:`${o.naam}: ongeveer ${alledaags(o.meter)}. Schrijf dat als ${getal(voorfactor,2)} × 10^? m. Typ de exponent.`,
     tip:'Kleiner dan 1 meter geeft een negatieve exponent. Tel hoeveel plaatsen de komma verschuift.',
     check:w => Number.isInteger(w) && w === e,
     fout:w => !Number.isInteger(w) ? 'Typ een geheel getal, bijvoorbeeld 3 of −6.' :
       w === -e && e !== 0 ? 'Het teken klopt niet. Dingen kleiner dan 1 m hebben een negatieve exponent, grotere een positieve.' :
       verschilTekst(w - e) + (Math.abs(w - e) === 3 ? ' Let op het voorvoegsel: elke stap km → m → mm → µm → nm is een factor 1000.' : ' De voorfactor moet tussen 1 en 10 liggen.'),
     uitleg:`${alledaags(o.meter)} = ${getal(voorfactor,2)} × ${macht(e)} m.` };
 }
 if (soort === 'aflezen') {
   const opties = [1, 10, 0.1].map(f => alledaags(o.meter * f));
   return { soort, ids:[o.id], geheim:true, keuze:true, goed:opties[0], opties:[...opties].sort(() => Math.random() - .5), toon:w => w,
     v:`Kijk naar het beeld. ${o.naam} staat in een kader. Hoe groot is die maat ongeveer?`,
     tip:'Linksonder staat de schaalbalk met zijn lengte. Schat hoe vaak die balk naast het voorwerp past.',
     fout:w => (w === opties[1] ? 'Dat is tien keer te groot.' : 'Dat is tien keer te klein.') + ' Vergelijk het voorwerp met de schaalbalk linksonder: is het korter of langer dan één balk?',
     uitleg:`${o.naam} is ongeveer ${alledaags(o.meter)}, dat is ${wetenschappelijk(o.meter,3)} m.` };
 }
 // Twee maten vergelijken: zoek een paar waarvan de verhouding dicht bij een macht van tien ligt.
 const paren = [];
 for (const a of pool) for (const b of pool) {
   const log = Math.log10(b.meter / a.meter);
   if (log >= 1 && log <= 12 && Math.abs(log - Math.round(log)) < 0.25) paren.push([a, b]);
 }
 const [a, b] = kies(paren);
 const ratio = b.meter / a.meter;
 const verschil = Math.round(Math.log10(ratio));
 const intro = `${a.naam}: ${wetenschappelijk(a.meter,2)} m. ${b.naam}: ${wetenschappelijk(b.meter,2)} m. `;
 if (soort === 'verschil') {
   return { soort, ids:[a.id, b.id], open:true, goed:verschil, eenheid:'(exponent)',
     v:intro + `Hoeveel keer zo groot is de maat van ${b.naam} ongeveer? Schrijf als 10^?. Typ de exponent.`,
     tip:'Trek de exponenten van elkaar af. Kijk daarna of de voorfactoren veel verschillen.',
     check:w => w === verschil,
     fout:w => w === -verschil ? 'Je hebt de kleinste maat door de grootste gedeeld. Deel de grootste maat door de kleinste.' :
       Math.abs(w - verschil) === 1 ? 'Bijna. Kijk ook naar de voorfactoren: die schuiven de uitkomst soms één tienmacht op.' :
       'Trek de exponenten van elkaar af: ' + exponent(b.meter) + ' − (' + exponent(a.meter) + ').',
     uitleg:`${wetenschappelijk(b.meter,2)} : ${wetenschappelijk(a.meter,2)} ≈ ${wetenschappelijk(ratio,2)}. Dat is ongeveer ${macht(verschil)}.` };
 }
 return { soort, ids:[a.id, b.id], open:true, goed:ratio, eenheid:'keer',
   v:intro + `Hoeveel keer zo groot is de maat van ${b.naam}? Reken uit. Je mag typen als 2,5 × 10^3.`,
   tip:'Deel de voorfactoren. Trek de exponenten van elkaar af. Zet het samen.',
   check:w => Math.abs(w - ratio) <= ratio * 0.05,
   fout:w => Math.abs(w * ratio - 1) < 0.05 ? 'Je hebt omgekeerd gedeeld. Deel de grootste maat door de kleinste.' :
     Math.abs(w - 10 ** verschil) < 0.05 * 10 ** verschil ? 'De macht van tien klopt, maar de voorfactoren nog niet. Deel ook de voorfactoren.' :
     'Controleer je berekening. Deel de voorfactoren en trek de exponenten van elkaar af.',
   uitleg:`${wetenschappelijk(b.meter,2)} : ${wetenschappelijk(a.meter,2)} ≈ ${wetenschappelijk(ratio,2)} keer.` };
}

const $ = selector => document.querySelector(selector);

// uitleghulp: de hulpteksten uit uitleghulp.js, met als sleutel de route en het stapnummer.
export function maakWerkvormen(ids,focusObject,zoomapp,uitleghulp) {
 let stap = 0, speler = null, nummer = 0, beoordeeld = false, foutloos = 0, hadFout = false, hulp = 2;
 let vraag = null, klaar = false, tab = 'vrij', gekozen = null;
 const recent = [];
 const rondeGrootte = 6;

 function stopRoute() {
   clearTimeout(speler);
   speler = null;
   $('#route-speel').textContent = 'Speel alles af';
 }
 function toonStap() {
   const route = routes[$('#route').value];
   const [id,tekst] = route[stap];
   const o = typeof id === 'number' ? {naam:macht(id)+' m'} : ids.get(id);
   $('#route-stap').textContent = 'Stap '+(stap+1)+' van '+route.length;
   $('#route-naam').textContent = o.naam;
   $('#route-tekst').textContent = tekst;
   if (uitleghulp) {
     const keuze = $('#route').value;
     $('#route-hulp').innerHTML = UitlegHulp.html(keuze+'-'+stap,uitleghulp,{ titel:o.naam, laatste:keuze==='kosmos' && stap===route.length-1 });
     UitlegHulp.koppel();
     $('#route-hulp').querySelectorAll('.uh-knop').forEach(b => b.addEventListener('click',stopRoute));
   }
   $('#route-terug').disabled = stap===0;
   $('#route-verder').disabled = stap===route.length-1;
   if (typeof id === 'number') { zoomapp.kies(null); zoomapp.breedte(id); }
   else focusObject(o);
 }
 function speelStap() {
   speler = setTimeout(() => {
     if (++stap >= routes[$('#route').value].length) {
       stap--;
       stopRoute();
       return;
     }
     toonStap();
     speelStap();
   },6000);
 }
 $('#route').onchange = () => { stopRoute(); stap=0; toonStap(); };
 $('#route-terug').onclick = () => { stopRoute(); stap--; toonStap(); };
 $('#route-verder').onclick = () => { stopRoute(); stap++; toonStap(); };
 $('#route-speel').onclick = () => {
   if (speler !== null) { stopRoute(); return; }
   stap=0;
   toonStap();
   $('#route-speel').textContent = 'Pauzeren';
   speelStap();
 };
 document.addEventListener('visibilitychange', () => { if (document.hidden) stopRoute(); });

 const form = $('#opgave');
 const answers = $('#antwoorden');
 const feedback = $('#feedback');
 function geefFeedback(kind,text,details = '') {
   const bold = document.createElement('strong');
   bold.textContent = text;
   feedback.className = 'fb '+kind;
   feedback.replaceChildren(bold,document.createTextNode(details ? ' '+details : ''));
 }
 function toonVraag() {
   const soort = $('#soort-opgave').value;
   klaar = nummer >= rondeGrootte;
   beoordeeld = false;
   hadFout = false;
   $('#controleer').disabled = klaar;
   $('#volgende').disabled = true;
   $('#hint').disabled = klaar;
   answers.replaceChildren();
   feedback.replaceChildren();
   if (klaar) {
     const volgende = niveaus[soort].volgende;
     $('#opgave-teller').textContent = 'Ronde afgerond';
     $('#vraag').textContent = foutloos+' van '+rondeGrootte+' vragen in één keer goed.';
     geefFeedback(foutloos>=5?'good':'info',foutloos>=5 ? 'Beheerst.' : 'Oefen verder.',
       foutloos>=5 ? (volgende ? 'Ga verder met '+niveaus[volgende].naam.replace(/^\d · /,'')+'.' : 'Je beheerst alle niveaus.') : 'Kies Opnieuw voor een nieuwe ronde met andere vragen. Gebruik Uitleg om de schaalstappen te herhalen.');
     if (foutloos>=5 && volgende) {
       const knop = document.createElement('button');
       knop.type = 'button'; knop.className = 'btn'; knop.textContent = 'Volgend niveau →';
       knop.onclick = () => { $('#soort-opgave').value = volgende; reset(); $('#vraag').focus?.(); };
       feedback.append(' ', knop);
     }
     if (tab === 'oefenen') beeld();
     return;
   }
   // Nooit dezelfde maat twee keer achter elkaar; recent gebruikte maten komen pas later terug.
   vraag = maakVraag(soort, oefenvoorwerpen, recent);
   recent.push(...vraag.ids);
   while (recent.length > 14) recent.shift();
   $('#opgave-teller').textContent = 'Vraag '+(nummer+1)+' van '+rondeGrootte+' · '+['Zelfstandig','Minder hulp','Met hulp'][hulp];
   $('#vraag').textContent = vraag.v;
   gekozen = null;
   if (vraag.zoek) {
     const keuze = document.createElement('p');
     keuze.id = 'gekozen'; keuze.textContent = 'Nog niets gekozen. Klik in het beeld.';
     const item = document.createElement('label');
     item.className = 'open-antwoord';
     const lijst = document.createElement('select');
     lijst.id = 'kies-voorwerp';
     lijst.append(new Option('Kies een voorwerp…',''),...[...oefenvoorwerpen.values()].sort((p,q) => p.naam.localeCompare(q.naam,'nl')).map(p => new Option(p.naam,p.id)));
     lijst.onchange = () => { const o = zoomapp.byId[lijst.value]; if (o) { zoomapp.kies(o,true); klik(o); } };
     item.append('Of kies uit de lijst ',lijst);
     answers.append(keuze,item);
   } else if (vraag.open) {
     const item = document.createElement('label');
     item.className = 'open-antwoord';
     item.append('Jouw antwoord ');
     const input = document.createElement('input');
     input.type = 'text'; input.id = 'open-antwoord'; input.inputMode = 'text'; input.autocomplete = 'off';
     item.append(input, ' ', vraag.eenheid);
     answers.append(item);
   } else {
     for (const waarde of vraag.opties) {
       const item = document.createElement('label');
       const radio = document.createElement('input');
       radio.type='radio'; radio.name='antwoord'; radio.value=waarde;
       item.append(radio,document.createTextNode(vraag.toon(waarde)));
       answers.append(item);
     }
   }
   if (tab === 'oefenen') beeld();
   if (hulp===2) geefFeedback('info','Aanpak.',vraag.tip);
 }
 // Het zoombeeld hoort bij de vraag. Bij 'geheim' staan de maten er niet bij tot het antwoord goed is.
 function beeld() {
   zoomapp.toets(Boolean(vraag?.geheim) && !klaar && !beoordeeld);
   if (klaar || vraag.zoek) { zoomapp.kies(null); if (!klaar) zoomapp.breedte(1); }
   else zoomapp.kies(zoomapp.byId[vraag.ids[0]],true);
 }
 function klik(o) {
   if (!vraag?.zoek || klaar || beoordeeld) return;
   gekozen = o;
   $('#gekozen').textContent = 'Gekozen: '+o.n+'. Kies nu Controleer.';
 }
 form.onsubmit = event => {
   event.preventDefault();
   if (beoordeeld || klaar) return;
   let antwoord, goed;
   if (vraag.zoek) {
     if (!gekozen) { geefFeedback('info','Kies eerst iets.','Klik in het beeld op een voorwerp.'); return; }
     goed = vraag.check(gekozen.m);
   } else if (vraag.open) {
     antwoord = leesGetal($('#open-antwoord').value);
     if (antwoord === null) { geefFeedback('info','Typ eerst een getal.','Gebruik een komma voor decimalen.'); return; }
     goed = vraag.check(antwoord);
   } else {
     const radio = answers.querySelector(':checked');
     if (!radio) { geefFeedback('info','Kies een antwoord.'); return; }
     antwoord = typeof vraag.goed === 'number' ? Number(radio.value) : radio.value;
     goed = antwoord === vraag.goed;
   }
   if (goed) {
     beoordeeld = true;
     if (!hadFout) foutloos++;
     hulp = Math.max(0,hulp-1);
     geefFeedback('good','Goed!',vraag.zoek ? vraag.uitleg(gekozen.m,gekozen.n) : vraag.uitleg);
     zoomapp.toets(false);
     if (vraag.ids.length === 2) zoomapp.kies(zoomapp.byId[vraag.ids[1]],true);
     $('#controleer').disabled = true;
     $('#volgende').disabled = false;
     answers.querySelectorAll('input,select').forEach(input=>{ input.disabled=true; });
   } else {
     hadFout = true;
     hulp = Math.min(2,hulp+1);
     geefFeedback('bad','Nog niet goed.',vraag.zoek ? vraag.fout(gekozen.m,gekozen.n) : vraag.fout(antwoord)+' Probeer het opnieuw.');
   }
 };
 $('#hint').onclick = () => { if (vraag) { hadFout = true; geefFeedback('hint','Hint.',vraag.tip); } };
 $('#volgende').onclick = () => { nummer++; toonVraag(); $('#vraag').focus?.(); };
 function reset() { nummer=0; foutloos=0; hulp=2; toonVraag(); }
 $('#soort-opgave').onchange = reset;
 $('#nieuwe-ronde').onclick = reset;
 toonVraag();
 // Terug uit een ander lab via een link in de hulp: zet de route weer op dezelfde stap.
 function hervat(id) {
   const [route,nr] = id.split('-');
   if (!routes[route]?.[nr]) return false;
   $('#route').value = route;
   stap = Number(nr);
   return true;
 }
 return { klik, hervat, open(id) { tab = id; stopRoute(); if (id!=='oefenen') zoomapp.toets(false); if (id==='uitleg') toonStap(); if (id==='oefenen') beeld(); } };
}
