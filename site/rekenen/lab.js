// Bouwt een rekenlab "Rekenen, …": Rekenlab-onderdeel plus voorkennis en vervolg.
// Wordt geladen door start-lab.js.
import {labPerId, leerlijn} from './labs.js';

const REKENLAB = '../wiskunde/rekenlab/';

function link(href, tekst){
 const a = document.createElement('a');
 a.href = href; a.textContent = tekst; a.className = 'rk-lablink';
 return a;
}

function labLink(lab){
 if(lab.klaar) return link(`${lab.id}.html`, lab.titel);
 const eerste = lab.vaardigheden[0];
 return link(`${REKENLAB}index.html?vaardigheid=${encodeURIComponent(eerste)}&tab=uitleg`, lab.titel);
}

function rij(kop, items, leeg = 'Je kunt hier meteen beginnen.'){
 const p = document.createElement('div');
 p.className = 'rk-rij';
 const k = document.createElement('strong');
 k.textContent = kop + ' ';
 p.append(k);
 if(!items.length){ p.append(leeg); return p; }
 items.forEach((item, i) => { if(i) p.append(' · '); p.append(item); });
 return p;
}

export async function startRekenLab(labId){
 const root = document.getElementById('rekenen');
 root.setAttribute('aria-busy', 'true'); // gedeeld/startkeuze.js wacht hierop: de motor zet het tabblad pas aan het eind
 try {
  const lab = labPerId.get(labId);
  if(!lab) throw new Error('Onbekend lab');
  const [{mountRekenlab}, {skills}] = await Promise.all([
   import(`${REKENLAB}browser/onderdeel.js`),
   import(`${REKENLAB}browser/skills.js`)
  ]);
  const {voorkennis, vervolg} = leerlijn(labId, skills);
  const motor = await mountRekenlab(root, {titel:`Rekenen, ${lab.titel}`, vaardigheden:lab.vaardigheden});

  const blok = document.createElement('nav');
  blok.className = 'ol-card rk-leerlijn';
  blok.setAttribute('aria-label', 'Voorkennis en vervolg');
  blok.append(rij('Wat moet je al kunnen?', voorkennis.map(labLink)));
  const verder = vervolg.map(labLink);
  for(const [titel, pad] of lab.wiskunde || []) verder.push(link(`../${pad}`, `${titel} (Wiskunde)`));
  for(const [titel, pad] of lab.verder || []) verder.push(link(`../${pad}`, titel));
  blok.append(rij('Hierna:', verder, 'Oefen verder in Rekenen, of kies een ander lab.'));
  // Klassiek rekenen: dezelfde stof op de manier die veel ouders leerden.
  const klassiek = {delen:[['staartdelen.html', 'Staartdelen']], 'delers-veelvouden':[['priemgetallen.html', 'Priemgetallen en ontbinden']]}[labId];
  if(klassiek) blok.append(rij('Zo leerden je ouders het:', klassiek.map(([href, t]) => link(href, t))));
  blok.append(rij('Alles door elkaar:', [link(`${REKENLAB}index.html`, 'Rekenen'), link('start/index.html', 'Rekenhuis')]));
  const titel = root.querySelector('h1');
  if(titel) titel.after(blok); else root.prepend(blok);
  // Onder elkaar rekenen met feedback per stap (los van de motor, #927).
  const cijferen = {'optellen-aftrekken':['optellen', 'aftrekken', 'door elkaar'], tafels:['vermenigvuldigen'], delen:['staartdeling', 'optellen', 'aftrekken', 'vermenigvuldigen', 'door elkaar']}[labId];
  if(cijferen) import('./cijferen.js').then(m => m.startCijferen(root, cijferen, labId, motor)).catch(() => {});
  const zelfKiezen = {meten:'grootheid', grafieken:'assen'}[labId];
  if(zelfKiezen) import('./keuzes.js').then(m => m.startKeuzes(root, zelfKiezen, labId)).catch(() => {});
  // "Zo leer je dit" staat in de html (ook zonder JavaScript); zet hem naast de tabbladen.
  const zoleer = document.querySelector('.rk-zoleer .leren-link'), tabs = root.querySelector('.ol-tabs');
  if(zoleer && tabs){ const houder = document.createElement('div'); houder.className = 'rk-tabrij'; tabs.before(houder); houder.append(tabs, zoleer); document.querySelector('.rk-zoleer')?.remove(); }
  // Meer oefenen: oefentoets en oefenblad in Word, onder Oefenen. Pas nu, want de tabbladen bestaan net.
  const meer = document.createElement('script');
  meer.src = '../gedeeld/meer-oefenen.js'; meer.dataset.na = '#rekenen > :last-child';
  document.body.append(meer);
 } catch(fout) {
  // Eerst één keer alle bestanden vers ophalen: vaak staat er nog een oude versie in de cache.
  try {
   const {laadVersOpnieuw} = await import(`${REKENLAB}browser/vers-laden.js`);
   if(await laadVersOpnieuw(fout, ['../../../rekenen/lab.js', '../../../rekenen/labs.js'])) return;
  } catch {}
  throw fout;
 } finally {
  root.removeAttribute('aria-busy');
 }
}
