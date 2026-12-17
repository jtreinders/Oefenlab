import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { selecteerAfbeelding, afbeeldingURL } from '../../site/afbeeldingen/bibliotheek.js';
const lijst = JSON.parse(await readFile(new URL('../../site/img/catalogus/afbeeldingen.json', import.meta.url)));
const kies = (opties) => selecteerAfbeelding(lijst, opties);
assert.equal(kies({ onderwerp:'bekerglas', type:'lijntekening' }).id, 'bekerglas-lijntekening');
assert.equal(kies({ onderwerp:'erlenmeyer', categorie:'labmateriaal' }).onderwerp, 'erlenmeyer');
assert.equal(kies({ onderwerp:'borstel', categorie:'labmateriaal' }), null, 'Geen willekeurig glaswerk bij ontbrekend onderwerp');
assert.equal(kies({ onderwerp:'helium', type:'rutherford-3d' }).id, 'helium-bohr-2d', 'Ontbrekende goedgekeurde 3D valt terug op goedgekeurde 2D');
assert.equal(kies({ onderwerp:'helium', type:'rutherford-3d', fallback:false }), null);
assert.equal(kies({ onderwerp:'stikstof', type:'rutherford-3d' }).id, 'stikstof-rutherford-3d-v1');
assert.equal(kies({ onderwerp:'zuurstof', type:'rutherford-3d' }), null, 'Geen goedgekeurd los zuurstofbeeld beschikbaar');
assert.equal(kies({ id:'zuurstof-rutherford-3d-v4' }), null);
assert.equal(kies({ id:'zuurstof-rutherford-3d-v4', alleenGoedgekeurd:false }).status, 'afgekeurd');
assert.equal(kies({ onderwerp:'alcohol', categorie:'stoffen' }).id, 'alcohol-vergelijking', 'Gebruiker heeft alcoholvergelijking expliciet goedgekeurd; inhoudelijke beperking blijft gelden');
assert.equal(kies({ onderwerp:'glas', categorie:'stoffen' }).id, 'suspensie-vergelijking', 'Selectie op gecontroleerde inhoud, niet bronnaam');
assert.equal(kies({ onderwerp:'kaarsvet', categorie:'stoffen' }).id, 'glas-vergelijking');
assert.equal(kies({ onderwerp:'koper', categorie:'stoffen' }).id, 'koper-vergelijking');
for (const pad of ['https://example.com/a.webp','../a.webp','img/../a.webp','/img/a.webp']) {
 assert.throws(() => afbeeldingURL(pad));
}
const url=afbeeldingURL('img/labmateriaal/lijntekeningen/bekerglas-lijntekening.webp');
assert.ok(url.endsWith('/site/img/labmateriaal/lijntekeningen/bekerglas-lijntekening.webp'));
// Ieder leerlingresultaat moet goedgekeurd zijn; geen gecombineerd atoombeeld als 2D/3D.
for (const a of lijst) {
 const resultaat=kies({ id:a.id });
 assert.equal(!!resultaat, a.status==='goedgekeurd');
 if (a.categorie==='atoommodellen' && a.type==='vergelijking') assert.equal(!!resultaat,a.status==='goedgekeurd','Alleen expliciet goedgekeurde atoomvergelijkingen mogen worden geselecteerd');
}
// Starten met NaSk gebruikt een aantal goedgekeurde foto's als context; de lijst staat in de bron van dat lab.
const naskKern = await import('../../bronnen/nask-startlab/src/kern.js');
const naskFotos = new Set([...naskKern.FOTOS, naskKern.MATFOTO].map(f => f.foto));
const naskGebruik = id => naskFotos.has(id) ? ['nask-startlab'] : [];
// Issue #578: de nieuwe foto's staan in beheer tot hun beoordeling.
const indampen = lijst.filter(a => a.categorie === 'scheidingsmethoden' && a.id.startsWith('indampen-'));
assert.equal(indampen.length, 7);
for (const foto of indampen) {
 assert.equal(foto.status, 'controle_nodig');
 assert.deepEqual(foto.gebruikt_in, []);
}
assert.equal(kies({ onderwerp:'indampen opstelling', alleenGoedgekeurd:false }).id, 'indampen-opstelling-porselein');
assert.equal(kies({ onderwerp:'indampen residu', alleenGoedgekeurd:false }).id, 'indampen-residu');
for (const a of lijst.filter(a=>a.status==='afgekeurd')) {
 assert.equal(kies({id:a.id}),null, 'Afgekeurde afbeelding mag niet leerlinggericht selecteerbaar zijn: '+a.id);
}
assert.equal(kies({id:'waterstof-vergelijking'}).id,'waterstof-vergelijking');
assert.equal(kies({id:'alcohol-vergelijking'}).id,'alcohol-vergelijking');
assert.equal(kies({id:'ijzer-vergelijking'}).id,'ijzer-vergelijking');
assert.equal(kies({id:'reageerbuisknijper-vergelijking-v1'}).id,'reageerbuisknijper-vergelijking-v1');
assert.equal(kies({id:'stikstof-vergelijking'}),null);
assert.equal(kies({id:'koper-kristalrooster-vergelijking'}),null);
console.log('Issue #578: zeven indampfoto’s geregistreerd voor beoordeling en twee hoofdbeelden gekozen.');
console.log('Selectie, goedkeuringsgrens, correcties, URL-beveiliging en 2D-fallback: geslaagd.');

// Een foutief verhoogde status mag de expliciete docentgrens niet omzeilen.
const foutief = lijst.map(a => a.onderwerp === 'zuurstof' ? {...a, status:'goedgekeurd'} : a);
assert.equal(selecteerAfbeelding(foutief,{onderwerp:'zuurstof',type:'rutherford-3d',fallback:false}),null);

// Issue #17: de vijf herkenningsbeelden zijn op ID én onderwerp selecteerbaar.
const nieuw = [
 ['gasbrander-vlamstanden','gasbrander','veiligheid'],
 ['fietsband-oppompen','luchtdruk','dagelijks-leven'],
 ['leerling-natuurkundig-onderzoek','onderzoeken','onderzoeken'],
 ['rolmaat-foto','rolmaat','meten'],
 ['liniaal-schaalverdeling-foto','liniaal','meten'],
];
for (const [id, onderwerp, categorie] of nieuw) {
 assert.equal(kies({id}).status, 'goedgekeurd');
 assert.equal(kies({onderwerp,categorie,type:'foto'}).id, id);
 const geblokkeerd=lijst.map(a=>a.id===id?{...a,status:'controle_nodig'}:a);
 assert.equal(selecteerAfbeelding(geblokkeerd,{id}),null);
}
console.log('Issue #17: vijf herkenningsbeelden en hun goedkeuringsgrens geslaagd.');

// Deel 2: precieze selectie, bestaande voorkeurskeuze en geen onjuiste vrijgave.
const deel2 = [
 ['smartphone-bellen','telefoneren','dagelijks-leven'],
 ['oordopjes-en-luidspreker','geluidsbronnen','dagelijks-leven'],
 ['veiligheidsbril','veiligheidsbril','veiligheid'],
 ['materialen-overzicht','materialen','materialen'],
 ['practicumwerkplek-veilig','practicumwerkplek','veiligheid'],
];
for (const [id,onderwerp,categorie] of deel2) {
 assert.equal(kies({id}).status,'goedgekeurd');
 assert.equal(kies({onderwerp,categorie,type:'foto'}).id,id);
 assert.deepEqual(kies({id}).gebruikt_in,['veiligheidsbril','practicumwerkplek-veilig'].includes(id)?['stoffenlab']:naskGebruik(id));
 for (const status of ['controle_nodig','afgekeurd']) {
  const gewijzigd=lijst.map(a=>a.id===id?{...a,status}:a);
  assert.equal(selecteerAfbeelding(gewijzigd,{id}),null);
 }
}
assert.equal(kies({onderwerp:'veiligheidsbril'}).id,'veiligheidsbril-lijntekening');
// Issue #21: alleen de exacte herstelbytes mogen deze twee IDs vrijgeven.
const { createHash } = await import('node:crypto');
const herstel=JSON.parse(await readFile(new URL('../../overdracht/afbeeldingen-batch3-herstel.json',import.meta.url)));
const historisch=JSON.parse(await readFile(new URL('../../overdracht/afbeeldingen-goedgekeurd-deel2.json',import.meta.url)));
for (const m of herstel.afbeeldingen) {
 const a=kies({id:m.id});
 assert.equal(a.status,'goedgekeurd');
 assert.equal(kies({onderwerp:a.onderwerp,categorie:a.categorie,type:a.type}).id,m.id);
 assert.deepEqual(a.gebruikt_in,naskGebruik(a.id));
 const bytes=await readFile(new URL('../../site/'+a.pad,import.meta.url));
 const hash=createHash('sha256').update(bytes).digest('hex');
 assert.equal(hash,m.sha256);
 assert.notEqual(hash,historisch.afbeeldingen.find(x=>x.id===m.id).sha256);
 for (const status of ['controle_nodig','afgekeurd']) {
  assert.equal(selecteerAfbeelding(lijst.map(x=>x.id===m.id?{...x,status}:x),{id:m.id}),null);
 }
}
console.log('Issue #19/#21: vijf herkenningsbeelden, brilvoorkeur en uitsluitend exacte herstelversies geslaagd.');

// Batch vanaf plant: expliciet door eigenaar vrijgegeven voor herkenning/context.
// Inhoudelijke beperkingen en de historische bronstatus blijven intact.
const voorbereiding=JSON.parse(await readFile(new URL('../../overdracht/afbeeldingen-vanaf-plant-manifest.json',import.meta.url)));
assert.equal(voorbereiding.aantal,32);
assert.equal(voorbereiding.bestanden.length,32);
const batchHashes=new Set();
for(const m of voorbereiding.bestanden){
 const id=m.bestandsnaam.replace(/\.webp$/,'');
 const a=lijst.find(x=>x.id===id);
 assert.ok(a,id);
 assert.equal(a.pad,'img/'+m.pad);
 assert.equal(a.status,'goedgekeurd');
 assert.match(a.goedkeuring,/11 november 2026/);
 assert.equal(a.bronstatus,m.status);
 assert.equal(a.bron_sha256,m.bron_sha256);
 assert.deepEqual(a.gebruikt_in,naskGebruik(a.id));
 assert.deepEqual(a.geschikte_labs,[]);
 assert.equal(kies({id}).id,id);
 assert.equal(kies({onderwerp:a.onderwerp,categorie:a.categorie}).id,id);
 for(const status of ['controle_nodig','afgekeurd']){
  const gewijzigd=lijst.map(x=>x.id===id?{...x,status}:x);
  assert.equal(selecteerAfbeelding(gewijzigd,{id}),null);
 }
 const hash=createHash('sha256').update(await readFile(new URL('../../site/'+a.pad,import.meta.url))).digest('hex');
 assert.equal(hash,m.webp_sha256);
 assert.ok(!batchHashes.has(hash),'Dubbel WebP in batch');batchHashes.add(hash);
 assert.equal(lijst.filter(x=>x.bron_sha256===m.bron_sha256).length,1,'Dubbele bronregistratie');
}
console.log('Vanaf plant: 32 unieke exacte bestanden, expliciete vrijgave, blokkade bij afkeuring en geen labkoppelingen geslaagd.');
await import('./media.test.mjs');

for(const id of ['zand-zout-droog-mengsel','stoffenlab-digitale-labweegschaal','kogel-en-ring-herkenning']){
 const a=kies({onderwerp:id});
 assert.equal(a.id,id);
 assert.equal(a.bronstatus,'gegenereerd_voor_oefenlab');
 assert.match(a.bijschrift,/Gegenereerde praktijkillustratie/);
 assert.deepEqual(a.gebruikt_in,['stoffenlab']);
 assert.equal(lijst.filter(b=>b.bron_sha256===a.bron_sha256).length,1);
 const geblokkeerd=lijst.map(b=>b.id===id?{...b,status:'controle_nodig'}:b);
 assert.equal(selecteerAfbeelding(geblokkeerd,{onderwerp:id}),null);
}
assert.equal(kies({onderwerp:'maatcilinder-10ml-vloeistof-a'}).bronstatus,'eigen_foto');
console.log('Stoffen onderbouw: centrale praktijkillustraties herkenbaar gelabeld, eigen maatcilinderfoto hergebruikt.');

for(const id of ['kurk-en-ijzer-in-water','brug-uitzetvoeg-praktijk']){
 const a=kies({onderwerp:id});
 assert.equal(a.id,id);
 assert.equal(a.bronstatus,'gegenereerd_voor_oefenlab');
 assert.match(a.bijschrift,/Gegenereerde praktijkillustratie/);
 assert.deepEqual(a.gebruikt_in,['stoffenlab']);
 assert.equal(lijst.filter(b=>b.bron_sha256===a.bron_sha256).length,1);
}

assert.ok(!lijst.some(a=>a.id==='hout-en-spijker-vergelijking'));
