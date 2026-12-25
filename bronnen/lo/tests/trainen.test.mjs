// Modeltests voor "Trainen en conditie": schemabouwer, hartslag en oefenopgaven.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {analyseer, leegSchema, samenvatting, karvonen, zoneVan, procentReserve, schatMax, ONZEKER_MAX, ZONES, load, belasting} from '../../../site/biologie/trainingslab/model.mjs';
import {maakSchema, SCHEMA_OPGAVEN, HERKENNEN, VOORBEELDEN, UITLEG} from '../../../site/biologie/trainingslab/inhoud.mjs';

const status = (schema, id) => analyseer(schema).find(p => p.id === id);
const KERN = ['overload','specificiteit','herstel','progressie'];

test('karvonen: rekenvoorbeeld uit de uitleg en zones', () => {
  assert.deepEqual(karvonen(60, 200, 50), {reserve:140, deel:70, doel:130});
  assert.equal(zoneVan(60, 200, 130).zone.id, 'matig');
  assert.equal(zoneVan(60, 200, 150).zone.id, 'zwaar');
  assert.equal(zoneVan(60, 200, 190).zone.id, 'maximaal');
  assert.equal(zoneVan(60, 200, 70).zone, null);
  assert.ok(Math.abs(procentReserve(60, 200, 130) - 50) < 1e-9);
  for (let i = 1; i < ZONES.length; i++) assert.equal(ZONES[i].van, ZONES[i - 1].tot);
});

test('maximale hartslag: overal 220 − leeftijd, met onzekerheid', () => {
  for (const age of [12, 14, 17]) {
    const s = schatMax(age);
    assert.equal(s.formule, '220 − leeftijd');
    assert.equal(s.schatting, 220 - age);
    assert.equal(s.jong, true);
    assert.ok(s.hoog - s.laag >= 30);
  }
  const adult = schatMax(40);
  assert.equal(adult.schatting, 180);
  assert.equal(adult.jong, false);
  assert.ok(adult.laag < adult.schatting && adult.hoog > adult.schatting);
  assert.match(ONZEKER_MAX, /onzeker/);
  assert.match(ONZEKER_MAX, /jongeren bestaat geen betrouwbare formule/);
});

test('leerlingtekst noemt geen Tanaka of 208 − 0,7 × leeftijd', async () => {
  const {readFile} = await import('node:fs/promises');
  const map = new URL('../../../site/biologie/trainingslab/', import.meta.url);
  const inhoud = await readFile(new URL('inhoud.js', map), 'utf8');
  assert.doesNotMatch(inhoud, /Tanaka|208 − 0,7/);
  const app = await readFile(new URL('app.js', map), 'utf8');
  const docent = app.indexOf("$('#modelgrenzen').innerHTML");
  assert.ok(docent > 0);
  assert.match(app.slice(docent), /Tanaka/);
  assert.doesNotMatch(app.slice(0, docent), /Tanaka|208 − 0,7/);
});

test('sessiebelasting: minuten × RPE', () => {
  assert.equal(belasting({soort:'duur', minuten:40, rpe:6}), 240);
  assert.equal(belasting({soort:'rust', minuten:40, rpe:6}), 0);
  assert.equal(load(0, {duration:40, rpe:6, frequency:1, pattern:'spread'}).one, 240);
});

test('schemabouwer: leeg schema en voorbeelden', () => {
  const leeg = analyseer(leegSchema());
  assert.equal(leeg.find(p => p.id === 'overload').status, 'fout');
  for (const {schema} of Object.values(VOORBEELDEN))
    for (const id of KERN) assert.equal(status(schema, id).status, 'goed', `${schema.doel}: ${id} — ${status(schema, id).tekst}`);
});

test('feedback uit de opdracht: geen hersteldag en verkeerd doel', () => {
  const herstel = status(maakSchema('conditie','regelmatig','interval:40:8 duur:45:7 duur:40:7 rust duur:50:5 rust rust'), 'herstel');
  assert.match(herstel.tekst, /geen hersteldag na twee zware dagen/);
  assert.deepEqual(herstel.dagen, [2]);
  const spec = status(maakSchema('conditie','regelmatig','kracht:45:6 rust kracht:45:6 rust kracht:45:6 duur:20:5 rust'), 'specificiteit');
  assert.match(spec.tekst, /Je doel is conditie, maar je traint vooral kracht/);
});

test('herstel: de week loopt rond van zondag naar maandag', () => {
  const s = maakSchema('conditie','regelmatig','duur:30:5 rust duur:30:5 rust duur:30:5 interval:30:8 interval:30:8');
  const h = status(s, 'herstel');
  assert.equal(h.status, 'fout');
  assert.deepEqual(h.dagen, [0]);
  const zonder = status(maakSchema('conditie','regelmatig','duur:20:5 duur:20:5 duur:20:5 duur:20:5 duur:20:5 duur:20:5 duur:20:5'), 'herstel');
  assert.match(zonder.tekst, /geen rustdag/);
});

test('progressie: precies één ding verhogen', () => {
  const basis = 'duur:45:5 rust interval:35:7 rust duur:50:5 rust rust';
  assert.equal(status(maakSchema('conditie','regelmatig',basis,'duur'), 'progressie').status, 'goed');
  assert.equal(status(maakSchema('conditie','regelmatig',basis,''), 'progressie').status, 'let-op');
  assert.equal(status(maakSchema('conditie','regelmatig',basis,'duur,keer'), 'progressie').status, 'fout');
});

test('oefenopgaven: precies het bedoelde principe gaat mis en de aangewezen dagen kloppen', () => {
  assert.ok(SCHEMA_OPGAVEN.length >= 6);
  for (const opgave of SCHEMA_OPGAVEN) {
    assert.equal(opgave.schema.dagen.length, 7, opgave.id);
    for (const id of KERN) {
      const p = status(opgave.schema, id);
      if (id === opgave.principe) assert.notEqual(p.status, 'goed', `${opgave.id}: ${id} zou mis moeten zijn`);
      else assert.equal(p.status, 'goed', `${opgave.id}: ${id} — ${p.tekst}`);
    }
    const flagged = status(opgave.schema, opgave.principe).dagen;
    assert.ok(flagged.every(d => opgave.goed.includes(d)), `${opgave.id}: ${flagged} ⊄ ${opgave.goed}`);
  }
});

test('oefenen: minstens 12 verschillende vragen, elke vraag één goed antwoord', () => {
  assert.ok(HERKENNEN.length + SCHEMA_OPGAVEN.length >= 12);
  for (const v of HERKENNEN) {
    assert.equal(v.opties.filter(o => o[1]).length, 1, v.vraag);
    assert.ok(v.opties.every(o => o[2].length > 10), v.vraag);
  }
  assert.equal(new Set(HERKENNEN.map(v => v.vraag)).size, HERKENNEN.length);
  assert.equal(UITLEG.length, 8);
});

test('samenvatting: rustdagen en zware dagen tellen', () => {
  const s = samenvatting(maakSchema('conditie','regelmatig','interval:40:8 duur:45:7 duur:40:7 rust duur:30:5 licht:30:3 rust'));
  assert.equal(s.training, 4);
  assert.equal(s.zwaar, 3);
  assert.equal(s.rustdagen, 3);
  assert.equal(s.minuten, 155);
});

// Per verbeteropgave één mogelijke oplossing: na deze wijziging klopt alles.
export const OPLOSSINGEN = {
  'herstel-drie':{dagen:{2:'rust'}},
  'specificiteit-kracht':{dagen:{0:'duur:45:6', 2:'duur:45:6'}},
  'kracht-na-elkaar':{dagen:{1:'rust'}},
  'te-licht':{dagen:{0:'duur:45:5', 2:'duur:45:5'}},
  'wedstrijd':{dagen:{6:'rust'}},
  'alles-tegelijk':{verhoog:'duur'},
  'niets-erbij':{verhoog:'duur'},
  'te-veel':{dagen:{0:'kracht:30:6', 2:'kracht:30:6', 4:'kracht:30:6'}}
};

export function pasToe(schema, oplossing) {
  const s = JSON.parse(JSON.stringify(schema));
  for (const [i, code] of Object.entries(oplossing.dagen || {})) {
    const [soort, minuten = 0, rpe = 1] = code.split(':');
    s.dagen[i] = {soort, minuten:+minuten, rpe:+rpe};
  }
  if (oplossing.verhoog != null) for (const k of ['duur','keer','zwaarte']) s.verhoog[k] = oplossing.verhoog.split(',').includes(k);
  return s;
}

test('verbeteropgaven zijn op te lossen', () => {
  for (const opgave of SCHEMA_OPGAVEN) {
    const opl = OPLOSSINGEN[opgave.id];
    assert.ok(opl, opgave.id);
    const s = pasToe(opgave.schema, opl);
    for (const id of KERN) assert.equal(status(s, id).status, 'goed', `${opgave.id}: ${id} — ${status(s, id).tekst}`);
  }
});

test('zelfde herstelprikkel: prestatie-index stijgt terwijl vermoeidheid daalt, met eigen assen',async()=>{
  const {readFileSync}=await import('node:fs');
  const {adaptation,sample}=await import('../../../site/biologie/trainingslab/model.js');
  const {fmt}=await import('../../../site/lo/sportlab.js');
  const app=readFileSync(new URL('../../../site/biologie/trainingslab/app.js',import.meta.url),'utf8');
  const bron=app.slice(app.indexOf('function vergelijkHerstelGrafieken()'),app.indexOf('/* ---------- navigatie ---------- */'));
  const html=new Function('adaptation','sample','fmt','palette',bron+'\nreturn vergelijkHerstelGrafieken();')(adaptation,sample,fmt,['#145b91','#9d410c']);
  const c={type:'duur',load:70,spacing:4,sessions:1};
  const a=adaptation(0,c), b=adaptation(2,c);
  assert.ok(b.capacity>a.capacity && b.fatigue<a.fatigue);
  assert.ok(html.includes(fmt(a.capacity,1)+' → '+fmt(b.capacity,1)));
  assert.ok(html.includes(fmt(a.fatigue,1)+' → '+fmt(b.fatigue,1)));
  assert.match(html,/Prestatie-index \(start = 100\)/);
  assert.match(html,/Vermoeidheid \(punten\)/);
  assert.equal((html.match(/<svg /g)||[]).length,2);
  assert.equal((html.match(/>Fictieve tijd na prikkel</g)||[]).length,2);
  const lijnen=[...html.matchAll(/<polyline points="([^"]+)"/g)].map(x=>x[1].split(' ').map(p=>p.split(',').map(Number)));
  assert.equal(lijnen.length,2);
  for(const l of lijnen){assert.equal(l.length,181);assert.equal(l[0][0],42);assert.equal(l.at(-1)[0],301);}
  assert.ok(lijnen[0].at(-1)[1]<lijnen[0][0][1]);
  assert.ok(lijnen[1].at(-1)[1]>lijnen[1][0][1]);
  assert.match(UITLEG.find(s=>s.beeld==='herstel').tekst,/Zelfcheck: de vermoeidheidslijn daalt/);
  assert.match(app,/if \(stap.beeld === 'herstel'\) tekenvlak.insertAdjacentHTML\('beforeend', vergelijkHerstelGrafieken\(\)\)/);
});
