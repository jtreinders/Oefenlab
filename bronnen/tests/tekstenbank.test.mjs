import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { runInNewContext } from 'node:vm';
import { beeldLink, bronLink, indexeer, ontsluitGedichten, zoek, versie } from '../../site/nederlands/tekstenbank/model.js';

const maak = (id, titel, tekst, extra = {}) => ({
  id: 'NL-' + id, titel, tekst, primair_tekstdoel: 'informeren',
  lengteklasse: 'kort', bron: 'Bron', licentie: 'CC0-1.0', ...extra
});
const voorbeeld = { schema_versie: 1, teksten: [
  maak('hist', 'Alfabet', 'Oud fragment.', { tijdvak: 'historisch' }),
  maak('nieuw', 'Dollars', 'Nieuws over één munt.', { bron: 'Krant', primair_tekstdoel: 'overtuigen' }),
  maak('mod', 'Zuid’, nu', 'Afke gaat naar huis.', {
    bron: 'DBNL', variant_van: 'NL-ouder', herkomst: 'bewerkt',
    origineel: { tekst: 'Afke gaat naar den huize.', bron_url: 'https://www.dbnl.org/' },
    tijdvak: 'historisch', licentie: 'PDM-1.0', primair_tekstdoel: 'amuseren', lengteklasse: 'lang'
  })
] };
const ids = items => items.map(r => r.id);

test('bewerking staat vooraan; origineel blijft bij de bewerking', () => {
  const geïndexeerd = indexeer(voorbeeld);
  assert.deepEqual(ids(zoek(geïndexeerd, {})), ['NL-mod', 'NL-hist', 'NL-nieuw']);
  assert.equal(versie(geïndexeerd[0].tekst), 'bewerkt');
  assert.match(geïndexeerd[0].tekst.origineel.tekst, /den huize/);
  assert.deepEqual(ids(zoek(geïndexeerd, {versie: 'historisch'})), ['NL-hist']);
});

test('zoek op meerdere woorden en combineer tekstdoel, lengte, bron en licentie', () => {
  const geïndexeerd = indexeer(voorbeeld);
  assert.deepEqual(ids(zoek(geïndexeerd, {zoek: '  Een MUNT   '})), ['NL-nieuw']);
  assert.deepEqual(ids(zoek(geïndexeerd, {zoek: 'Afke huis', doel: 'amuseren', lengte: 'lang', versie: 'bewerkt', licentie: 'PDM-1.0', bron: 'DBNL'})), ['NL-mod']);
  assert.deepEqual(zoek(geïndexeerd, {doel: 'informeren', bron: 'DBNL'}), []);
});

test('weiger onbekende schema’s, dubbele sleutels en teksten zonder hoofdtekst', () => {
  assert.throws(() => indexeer({schema_versie: 5, teksten: []}));
  assert.throws(() => indexeer({...voorbeeld, teksten: [voorbeeld.teksten[0], voorbeeld.teksten[0]]}));
  assert.throws(() => indexeer({...voorbeeld, teksten: [maak('leeg','Leeg','')]}));
});

test('alleen HTTPS-bronlinks en lokale beeldpaden', () => {
  assert.equal(bronLink('https://www.dbnl.org/'), 'https://www.dbnl.org/');
  assert.equal(bronLink('javascript:alert(1)'), null);
  assert.equal(bronLink('https://www.dbnl.org@elsewhere.example/'), null);
  assert.equal(beeldLink('beelden/reclame-11.webp'), 'beelden/reclame-11.webp');
  assert.equal(beeldLink('beelden/../../site.js'), null);
  assert.equal(beeldLink('https://extern.example/beelden/reclame-11.webp'), null);
});

test('Nederlands-catalogus verwijst naar de app en gebruikt relatieve assets', async () => {
  const base = new URL('../../site/', import.meta.url);
  const win = {};
  runInNewContext(await readFile(new URL('onderdelen.js', base), 'utf8'), {window: win});
  const ingang = win.ONDERDELEN.find(item => item.titel === 'Tekstenbank');
  assert.equal(ingang.vak, 'nederlands');
  assert.equal(ingang.onderwerp, 'lezen');
  assert.equal(ingang.kwaliteitsstatus, undefined); // besluit JT 10-12-2026: geen label meer
  const app = new URL(ingang.bestand, base);
  const html = await readFile(app, 'utf8');
  assert.match(html, /data-vak="nederlands"/);
  assert.match(html, /<form[^>]+role="search"/);
  for (const match of html.matchAll(/(?:src|href)="([^"]+\.(?:css|js))"/g)) {
    assert(!match[1].startsWith('http') && !match[1].startsWith('/'));
    assert((await readFile(new URL(match[1], app))).length);
  }
  assert((await readFile(new URL(ingang.plaatje, base))).length);
});

test('leerjaar 1 heeft een eigen, passende leesselectie en sluit beschouwen uit', async () => {
  const basis = new URL('../../site/nederlands/tekstenbank/data/', import.meta.url);
  const alle = JSON.parse(await readFile(new URL('tekstenbank.json', basis), 'utf8'));
  const oefeningen = JSON.parse(await readFile(new URL('leerjaar-1.json', basis), 'utf8'));
  const index = indexeer(alle);
  const selectie = zoek(index, {selectie:'leerjaar-1-informatief'});
  assert.equal(selectie.length, 30);
  assert.deepEqual(new Set(selectie.map(x => x.id)), new Set(oefeningen.leestekst_ids));
  const opstaproutes = new Set(['op-weg-1f', 'oefenteksten-op-weg-1f']);
  assert(zoek(index, {doel:'informeren'}).every(x => x.referentieniveau_inschatting ||
    (opstaproutes.has(x.leesselectie) && x.woordsteun)));
  assert(selectie.every(x => x.primair_tekstdoel === 'informeren' && x.woorden >= 150 && x.woorden <= 350));
  assert(zoek(index, {selectie:'leerjaar-1-informatief', niveau:'1F'}).some(x => x.referentieniveau_inschatting === '1F–2F'));
  assert.equal(zoek(index, {selectie:'leerjaar-1-informatief', niveau:'3F'}).length, 0);
  assert.equal(oefeningen.woordraden.length, 40);
  assert.equal(oefeningen.tekstdoel.length, 40);
  assert(oefeningen.tekstdoel.every(x => !x.opties.includes('beschouwen')));
});

test('korte 1F-teksten en op weg naar 1F blijven verschillende leesroutes', async () => {
  const basis = new URL('../../site/nederlands/tekstenbank/data/', import.meta.url);
  const alle = JSON.parse(await readFile(new URL('tekstenbank.json', basis), 'utf8'));
  const index = indexeer(alle);
  const kort = zoek(index, {selectie:'korte-1f', niveau:'1F'});
  const opstap = zoek(index, {selectie:'op-weg-1f'});
  assert.equal(kort.length, 12);
  assert.equal(opstap.length, 10);
  assert(opstap.every(r => !r.referentieniveau_inschatting && r.woordsteun));
  assert.equal(zoek(index, {selectie:'op-weg-1f', niveau:'1F'}).length, 0);
  assert([...kort, ...opstap].every(r => r.bron_url && r.licentie_bewijs_url));
});

test('bruikbare tussenkopjes en authentieke alternatieven voor leerjaar 1', async () => {
  const basis = new URL('../../site/nederlands/tekstenbank/', import.meta.url);
  const alle = JSON.parse(await readFile(new URL('data/tekstenbank.json', basis), 'utf8'));
  const pack = JSON.parse(await readFile(new URL('data/leerjaar-1.json', basis), 'utf8'));
  const teksten = new Map(alle.teksten.map(r => [r.id, r]));
  for (const id of pack.leestekst_ids) {
    const tekst = teksten.get(id);
    assert.equal(tekst.herkomst, 'originele oefentekst');
    assert.equal(tekst.tussenkopjes.length, tekst.tekst.split('\n\n').length);
    assert.equal(tekst.tussenkopjes.filter(Boolean).length, 2);
  }
  assert.equal(pack.authentieke_leestekst_ids.length, 22);
  assert(pack.authentieke_leestekst_ids.every(id => teksten.get(id).herkomst === 'authentiek'));
  const ui = await readFile(new URL('tekstenbank.js', basis), 'utf8');
  assert.match(ui, /maak\('h3', tussenkopjes\[i\]/);
  assert.match(ui, /originele oefentekst.*maak\('span', 'Oefentekst'/);
});

test('Taal herkennen: korte betogen, registerparen en 60 vaste formuleringen', async () => {
  const url = new URL('../../site/nederlands/tekstenbank/data/leerjaar-1.json', import.meta.url);
  const {taal_herkennen: bank} = JSON.parse(await readFile(url, 'utf8'));
  assert.equal(bank.items.length, 120);
  assert.equal(bank.verdieping.length, 16);
  assert(bank.items.every(r => r.docentreview_nodig && r.redactiestatus === 'inhoud_gecontroleerd'));
  const betogen = bank.items.filter(r => r.type === 'betoog');
  assert.equal(betogen.length, 20);
  assert(betogen.every(r => r.argumenten.length >= 2 && r.argumenten.length <= 3 &&
    r.tekst.includes(r.feit) && r.tekst.includes(r.standpunt)));
  const paren = bank.items.filter(r => r.paar_id);
  assert.equal(new Set(paren.map(r => r.paar_id)).size, 20);
  assert(paren.every(r => paren.some(s => s.paar_id === r.paar_id && s.type !== r.type)));
  assert.equal(new Set(bank.items.filter(r => r.lemma).map(r => r.lemma.toLowerCase())).size, 60);
});

test('Taal herkennen: alle nieuwe klikmarkeringen zijn exact, uniek en disjunct', async () => {
  const basis = new URL('../../site/nederlands/tekstenbank/data/leerjaar-1.json', import.meta.url);
  const {taal_herkennen: bank} = JSON.parse(await readFile(basis, 'utf8'));
  const exact = (r, stukjes) => {
    const bereiken = stukjes.map(stuk => {
      assert(stuk.trim() && stuk.trim() === stuk, r.id);
      const begin = r.tekst.indexOf(stuk);
      assert(begin >= 0 && r.tekst.indexOf(stuk, begin + 1) === -1, r.id + ': ' + stuk);
      return [begin, begin + stuk.length];
    }).sort((a,b) => a[0] - b[0]);
    assert(bereiken.every(([begin],i) => i === 0 || bereiken[i-1][1] <= begin), r.id);
  };
  const b = bank.items.filter(r => r.mening_geen_argument);
  assert.equal(b.length, 12);
  assert.equal(b.filter(r => r.argumenten.length === 3).length, 6);
  assert(b.filter(r => r.tekst.indexOf(r.standpunt) > r.tekst.indexOf(r.argumenten[0])).length >= 4);
  for (const r of b) exact(r, [r.standpunt, r.feit, r.mening_geen_argument, ...r.argumenten]);
  const paren = bank.items.filter(r => r.markeringen);
  assert.equal(paren.length, 40);
  const soorten = ['aanhef', 'aanspreekvorm', 'afsluiting', 'woordkeuze', 'zinsbouw', 'leesteken'];
  for (const r of paren) {
    if (!r.id.match(/-00[1-8]-[FI]$/)) assert.deepEqual(Object.keys(r.markeringen).sort(), ['aanhef', 'aanspreekvorm', 'afsluiting', 'woordkeuze']);
    assert(Object.keys(r.markeringen).every(k => soorten.includes(k)), r.id);
    const stukjes = Object.values(r.markeringen).flat();
    assert(stukjes.length >= 3, r.id);
    exact(r, stukjes);
    assert.equal(paren.filter(s => s.paar_id === r.paar_id && s.situatie === r.situatie).length, 2);
  }
  const lemmas = bank.items.filter(r => r.lemma);
  assert.equal(lemmas.length, 60);
  for (const r of lemmas) {
    exact(r, [r.doelfrase_in_tekst]);
    assert.equal(r.afleiders.length, 3, r.id);
    assert.equal(r.afleiders.filter(a => a.soort === 'letterlijk').length, 1, r.id);
    assert.equal(new Set([...r.afleiders.map(o => o.tekst), r.opdracht.modelantwoord]).size, 4, r.id);
  }
  assert.equal(bank.letterlijke_zinnen.length, 20);
  for (const r of bank.letterlijke_zinnen) {
    assert(lemmas.some(l => l.id === r.lemma_id), r.id);
    assert.equal(r.antwoord, 'letterlijk');
    exact(r, [r.doelfrase_in_tekst]);
  }
  const feiten = bank.feit_of_mening;
  assert.equal(feiten.length, 40);
  assert.equal(feiten.filter(r => r.antwoord === 'feit').length, 20);
  assert.equal(feiten.filter(r => r.antwoord === 'mening').length, 20);
  assert(feiten.filter(r => r.antwoord === 'feit' && r.waar === false).length >= 4);
  assert(feiten.filter(r => r.antwoord === 'feit' && r.tekst.startsWith('Ik ')).length >= 5);
  assert(feiten.filter(r => r.antwoord === 'mening').every(r => r.tekst.split(r.signaalwoord).length === 2), 'signaalwoord');
  assert(feiten.some(r => r.antwoord === 'mening' && !r.tekst.toLowerCase().includes('ik vind')));
  assert(feiten.every(r => r.antwoord === 'mening' ? r.waar === null : typeof r.waar === 'boolean' && (r.controlebron?.url?.startsWith('https://') || !!r.controle)));
  const extern = [...paren, ...feiten].filter(r => r.herkomst && r.herkomst !== 'gegenereerd');
  assert.equal(extern.length, 7);
  assert(extern.every(r => r.bron.url.startsWith('https://') && r.rechten.bewijs_url.startsWith('https://')));
});

test('vertaalroute maakt Engelse herkomst en voorlopige leesniveaus expliciet', async () => {
  const basis = new URL('../../site/nederlands/tekstenbank/', import.meta.url);
  const alle = JSON.parse(await readFile(new URL('data/tekstenbank.json', basis), 'utf8'));
  const rijen = zoek(indexeer(alle), {selectie:'vertaald-uit-engels'});
  assert.equal(rijen.length, 10);
  assert.equal(rijen.filter(r => r.primair_tekstdoel === 'informeren').length, 6);
  assert.equal(rijen.filter(r => r.primair_tekstdoel === 'amuseren').length, 4);
  assert(rijen.every(r => r.herkomst === 'vertaald' && r.brontaal === 'en' &&
    r.oorspronkelijke_titel && r.oorspronkelijke_taal && r.bron_url &&
    r.licentie_url && r.auteursvermelding && r.referentieniveau_inschatting === '1F'));
});

test('klassieke vertalingen hebben een eigen selectie, bronnen en uitgesplitste brontalen', async () => {
  const basis = new URL('../../site/nederlands/tekstenbank/', import.meta.url);
  const alle = JSON.parse(await readFile(new URL('data/tekstenbank.json', basis), 'utf8'));
  const index = indexeer(alle);
  const klassiek = zoek(index, {selectie:'klassieke-kinderboeken', versie:'vertaald'});
  const nieuweTalen = ['ar', 'zh', 'ja'];
  assert.equal(klassiek.filter(r => !nieuweTalen.includes(r.brontaal)).length, 45);
  assert.equal(new Set(klassiek.map(r => r.brontaal)).size, 14);
  assert.equal(new Set(klassiek.map(r => r.bron_url + ' ' + r.tekstlocatie)).size, klassiek.length);
  assert(klassiek.every(r => r.primair_tekstdoel === 'amuseren' && r.licentie === 'PDM-1.0' &&
    (Number.isInteger(r.auteur_overleden) && r.auteur_overleden <= 1955 && bronLink(r.sterfjaar_bron) ||
      r.rechten_basis === 'historische-anonieme-uitgave' && bronLink(r.bron_rechten_url)) &&
    bronLink(r.bron_url) && r.tekstlocatie && r.herkomst === 'vertaald' && r.woorden >= 75 && r.woorden <= 165));
  for (const brontaal of nieuweTalen) {
    const subset = zoek(index, {selectie:'klassieke-kinderboeken', brontaal});
    assert(subset.length >= 4 && subset.every(r => r.brontaal === brontaal));
  }
  assert.equal(zoek(index, {selectie:'vertaald-uit-engels', brontaal:'ja'}).length, 0);
  assert.equal(zoek(index, {selectie:'klassieke-kinderboeken', versie:'historisch'}).length, 0);
  assert(zoek(index, {selectie:'klassieke-kinderboeken', zoek:'zweeds'}).some(r => r.brontaal === 'sv'));
  const app = await readFile(new URL('index.html', basis), 'utf8');
  assert.match(app, /\?selectie=klassieke-kinderboeken/);
  assert.match(app, /id="brontaal" name="brontaal"/);
  const js = await readFile(new URL('tekstenbank.js', basis), 'utf8');
  assert.match(js, /maak\('bdi', r.oorspronkelijke_titel\)/);
  assert.match(js, /get\('brontaal'\)/);
});

const leesHoofdBijzaken = async () => {
  const bron = JSON.parse(await readFile(new URL('../tekstenbank/leerjaar-1/hoofd-bijzaken.json', import.meta.url), 'utf8'));
  const leerling = JSON.parse(await readFile(new URL('../../site/nederlands/tekstenbank/data/leerjaar-1.json', import.meta.url), 'utf8'));
  assert.deepEqual(leerling.hoofd_bijzaken, bron);
  return bron;
};

test('hoofd- en bijzaken: zestien teksten hebben unieke, niet-overlappende klikzinnen', async () => {
  const {teksten} = await leesHoofdBijzaken();
  assert.equal(teksten.length, 16);
  assert.equal(new Set(teksten.map(r => r.id)).size, 16);
  for (const {tekst, markeringen, onderwerp, docentreview_nodig} of teksten) {
    assert.equal(docentreview_nodig, true);
    assert.notEqual(onderwerp, markeringen.hoofdzaak);
    assert.equal(markeringen.bijzaken.length, 2);
    const opties = [markeringen.hoofdzaak, ...markeringen.bijzaken];
    for (const optie of opties) {
      assert.equal(tekst.split(optie).length, 2);
      assert(!opties.some(andere => andere !== optie && andere.includes(optie)));
    }
  }
});

test('tekstverbanden: tien groepen van zes en zes oorzaak/reden-paren', async () => {
  const {verbanden, verbandtypen} = await leesHoofdBijzaken();
  assert.equal(new Set(verbandtypen).size, 10);
  assert.equal(verbanden.length, 60);
  for (const type of verbandtypen) assert.equal(verbanden.filter(r => r.verband === type).length, 6);
  for (const r of verbanden) assert.equal(r.tekst.split(r.signaalwoord).length, 2);
  const metPaar = verbanden.filter(r => r.contrastpaar);
  const paren = new Set(metPaar.map(r => r.contrastpaar));
  assert.equal(paren.size, 6);
  for (const paar of paren) {
    assert.deepEqual(metPaar.filter(r => r.contrastpaar === paar).map(r => r.verband).sort(),
      ['oorzakelijk', 'redengevend']);
  }
  assert(metPaar.some(r => r.signaalwoord === 'Daardoor' && r.verband === 'oorzakelijk'));
  assert(metPaar.some(r => r.signaalwoord === 'want' && r.verband === 'redengevend'));
});

test('signaalwoorden: twintig open invulfragmenten met bruikbare modelantwoorden', async () => {
  const {signaalwoorden_invullen: items, verbandtypen} = await leesHoofdBijzaken();
  const normaal = s => s.normalize('NFC').trim().toLowerCase().replace(/\s+/gu, ' ');
  assert.equal(items.length, 20);
  for (const type of verbandtypen) assert.equal(items.filter(r => r.verband === type).length, 2);
  for (const {tekst, modelantwoord, antwoorden} of items) {
    assert.equal(tekst.split('___').length, 2);
    assert(!tekst.includes('____'));
    assert.equal(antwoorden[0], modelantwoord);
    assert.equal(new Set(antwoorden.map(normaal)).size, antwoorden.length);
    assert(!tekst.replace('___', modelantwoord).includes('___'));
  }
  assert(items.some(r => r.antwoorden.length > 1));
});

test('Gedichten blijven een aparte selectie met bron, hergebruikbewijs, regels en strofen', async () => {
  const basis = new URL('../../site/nederlands/tekstenbank/', import.meta.url);
  const lees = async pad => JSON.parse(await readFile(new URL(pad, basis), 'utf8'));
  const ruw = await Promise.all([1, 2, 3, 4].map(n => lees('data/gedichten-' + n + '.json')));
  const gedichten = ruw.flatMap(ontsluitGedichten);
  const bank = await lees('data/tekstenbank.json');
  const selectie = zoek(indexeer({...bank, teksten:[...bank.teksten, ...gedichten]}), {selectie:'gedichten'});
  assert.equal(selectie.length, ruw.flatMap(d => d.bundels).reduce((n, b) => n + b.teksten.length, 0));
  assert(new Set(selectie.map(r => r.auteur.replace(/ \(verz\.\)$/, ''))).size >= 6);
  assert(selectie.every(r => r.licentie === 'PDM-1.0' && r.herkomst === 'authentiek' &&
    r.tekst.includes('\n') && bronLink(r.bron_url) && bronLink(r.licentie_bewijs_url) && r.tekstlocatie));
  assert.equal(new Set(selectie.map(r => r.tekst.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim())).size, selectie.length);
  const pruim = selectie.find(r => /de pruimeboom/i.test(r.titel));
  assert(pruim && pruim.tekst.split('\n').length > 20);
  assert(selectie.some(r => r.titel === 'IRIS' && r.tekst.includes('\n\n')));
  assert(!bank.teksten.some(t => t.leesselectie === 'gedichten'));
  assert.throws(() => ontsluitGedichten({schema_versie:2,bundels:[]}));
  assert.throws(() => ontsluitGedichten({schema_versie:1,bundels:[{...ruw[0].bundels[0], bewijs:'https://'}]}));
});

test('alle reguliere teksten zijn ingeschaald of horen bij de aparte opstaproute', async () => {
  const app = new URL('../../site/nederlands/tekstenbank/', import.meta.url);
  const dataset = JSON.parse(await readFile(new URL('data/tekstenbank.json', app), 'utf8'));
  const index = indexeer(dataset);
  const opstap = zoek(index, {niveau:'op-weg-1f'});
  const leesroutes = ['op-weg-1f', 'oefenteksten-op-weg-1f'];
  assert.equal(opstap.length, leesroutes.reduce((n, selectie) => n + zoek(index, {selectie}).length, 0));
  assert(opstap.length > 0 && opstap.every(r => !r.referentieniveau_inschatting && r.woordsteun));
  assert(index.every(({tekst: r}) => /^(?:[1-4]F)(?:–[1-4]F)?$/.test(r.referentieniveau_inschatting || '')
    || leesroutes.includes(r.leesselectie)));
  for (const niveau of ['1F', '2F', '3F', '4F']) {
    const resultaat = zoek(index, {niveau});
    assert(resultaat.length > 0 && resultaat.every(r => r.referentieniveau_inschatting));
  }
  const html = await readFile(new URL('index.html', app), 'utf8');
  assert.match(html, /id="doel"[\s\S]*id="niveau"[\s\S]*id="meer-filters"/);
});
