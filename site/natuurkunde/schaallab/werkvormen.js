import { si, macht, wetenschappelijk } from './metingen.js';

const routes = {
 machten: [
   ['voetbal','De breedte van een voetbal is ongeveer 22 centimeter. Dat is 0,22 meter, of 2,2 × 10⁻¹ m.'],
   ['mens','Elke stap van één op de schuif verandert de schaal met een factor tien. Een mens van 1,75 m is ongeveer acht voetbaldiameters lang.'],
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
   ['proton','De elektrische ladingsstraal is een maat voor de spreiding van lading. Het proton heeft geen scherp oppervlak.'],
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
const oefeningen = {
 schat: [
   ['voetbal',-1], ['eiffeltoren',2], ['rode-bloedcel',-6], ['dna',-9], ['aarde',7], ['waarneembare-heelal',26],
 ],
 ratio: [
   ['voetbal','mens',8], ['blauwe-vinvis','eiffeltoren',13], ['dna','rode-bloedcel',4000],
   ['aarde','jupiter',11], ['aarde','aarde-maan',30], ['melkweg','waarneembare-heelal',930000],
 ],
};
const $ = selector => document.querySelector(selector);
const label = waarde => wetenschappelijk(waarde,3);
// Vier opeenvolgende tienmachten rond het goede antwoord; het goede antwoord staat op een willekeurige plek.
const tienmachten = () => { const start = -Math.floor(Math.random()*4); return [start,start+1,start+2,start+3]; };

export function maakWerkvormen(ids,focusObject) {
 let stap = 0, speler = null, nummer = 0, beoordeeld = false, foutloos = 0, hadFout = false, hulp = 2;
 let correct, uitleg, tip, klaar = false;

 function stopRoute() {
   clearTimeout(speler);
   speler = null;
   $('#route-speel').textContent = 'Speel alles af';
 }
 function toonStap() {
   const route = routes[$('#route').value];
   const [id,tekst] = route[stap];
   const o = ids.get(id);
   $('#route-stap').textContent = 'Stap '+(stap+1)+' van '+route.length;
   $('#route-naam').textContent = o.naam;
   $('#route-tekst').textContent = tekst;
   $('#route-terug').disabled = stap===0;
   $('#route-verder').disabled = stap===route.length-1;
   focusObject(o,true);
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
   const vragen = oefeningen[soort];
   klaar = nummer >= vragen.length;
   beoordeeld = false;
   hadFout = false;
   $('#controleer').disabled = klaar;
   $('#volgende').disabled = true;
   $('#hint').disabled = klaar;
   answers.replaceChildren();
   feedback.replaceChildren();
   if (klaar) {
     $('#opgave-teller').textContent = 'Ronde afgerond';
     $('#vraag').textContent = foutloos+' van '+vragen.length+' vragen in één keer goed.';
     geefFeedback(foutloos>=5?'good':'info',foutloos>=5 ? 'Beheerst.' : 'Oefen verder.',
       foutloos>=5 ? 'Probeer nu een andere reeks.' : 'Gebruik Uitleg om de schaalstappen te herhalen.');
     return;
   }
   const [id,b,c] = vragen[nummer];
   const a = ids.get(id);
   let opties, toon;
   if (soort === 'schat') {
     correct = b;
     opties = tienmachten().map(k => b+k);
     toon = waarde => macht(waarde)+' m';
     $('#vraag').textContent = 'Welke macht van tien hoort bij de maat van '+a.naam+' in wetenschappelijke notatie? ('+a.maat+')';
     tip = 'Zet om naar meter. Schrijf daarna een getal tussen 1 en 10, gevolgd door een macht van tien.';
     uitleg = 'De maat is '+(si(a.meter) || label(a.meter)+' m')+' = '+label(a.meter)+' m.';
   } else {
     const tweede = ids.get(b);
     correct = c;
     opties = tienmachten().map(k => k===0 ? c : c*10**k);
     toon = waarde => label(waarde)+' keer';
     $('#vraag').textContent = a.naam+' · '+label(a.meter)+' m. '+tweede.naam+' · '+label(tweede.meter)+' m. Hoeveel keer zo groot is de tweede maat ongeveer?';
     tip = 'Beide maten staan in meter. Deel de tweede maat door de eerste.';
     uitleg = label(tweede.meter)+' gedeeld door '+label(a.meter)+' is ongeveer '+label(tweede.meter/a.meter)+'.';
   }
   $('#opgave-teller').textContent = 'Vraag '+(nummer+1)+' van '+vragen.length+' · '+['Zelfstandig','Minder hulp','Met hulp'][hulp];
   for (const waarde of opties) {
     const item = document.createElement('label');
     const radio = document.createElement('input');
     radio.type='radio'; radio.name='antwoord'; radio.value=waarde;
     item.append(radio,document.createTextNode(toon(waarde)));
     answers.append(item);
   }
   if (hulp===2) geefFeedback('info','Aanpak.',tip);
 }
 form.onsubmit = event => {
   event.preventDefault();
   if (beoordeeld || klaar) return;
   const radio = answers.querySelector(':checked');
   if (!radio) { geefFeedback('info','Kies een antwoord.'); return; }
   if (Number(radio.value)===correct) {
     beoordeeld = true;
     if (!hadFout) foutloos++;
     hulp = Math.max(0,hulp-1);
     geefFeedback('good','Goed!',uitleg);
     $('#controleer').disabled = true;
     $('#volgende').disabled = false;
     answers.querySelectorAll('input').forEach(input=>{ input.disabled=true; });
   } else {
     hadFout = true;
     hulp = Math.min(2,hulp+1);
     geefFeedback('bad','Probeer opnieuw.',tip);
   }
 };
 $('#hint').onclick = () => geefFeedback('hint','Hint.',tip);
 $('#volgende').onclick = () => { nummer++; toonVraag(); };
 function reset() { nummer=0; foutloos=0; hulp=2; toonVraag(); }
 $('#soort-opgave').onchange = reset;
 $('#nieuwe-ronde').onclick = reset;
 toonVraag();
 return { open(tab) { stopRoute(); if (tab==='uitleg') toonStap(); } };
}
