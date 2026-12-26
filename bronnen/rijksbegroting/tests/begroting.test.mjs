// Modeltests Rijksbegroting.  node --test bronnen/rijksbegroting/tests/begroting.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { bereken, posten, koopkrachtWoord, INKOMSTEN, UITGAVEN } from '../../../site/maatschappijleer/rijksbegroting/begroting.js';

const r1 = x => Math.round(x * 10) / 10;

test('totalen kloppen met de Miljoenennota 2027 (481,2 en 516,8 mld)', () => {
  assert.equal(r1(INKOMSTEN.reduce((a, p) => a + p.bedrag, 0)), 481.2);
  assert.equal(r1(UITGAVEN.reduce((a, p) => a + p.bedrag, 0)), 516.8);
  for (const niv of ['vmbo', 'havo']) {
    const r = bereken(niv);
    assert.equal(r1(r.inkomsten), 481.2, niv);
    assert.equal(r1(r.uitgaven), 516.8, niv);
    assert.equal(r1(r.saldo), -35.6, niv);
    assert.ok(Math.abs(r.saldoPct + 2.79) < 0.02, 'tekort ≈ 2,8% bbp');
  }
});

test('vmbo bundelt posten, havo niet', () => {
  assert.equal(posten('vmbo').inkomsten.length, 5);
  assert.equal(posten('vmbo').uitgaven.length, 7);
  assert.equal(posten('havo').inkomsten.length, INKOMSTEN.length);
});

test('richting van de effecten klopt', () => {
  const btw = bereken('havo', { btw: 10 });
  assert.ok(btw.saldo > -35.6);
  assert.ok(btw.hh[0].score < 0, 'meer btw: bijstand achteruit');
  assert.ok(btw.hh[0].score < btw.hh[2].score, 'btw raakt lage inkomens relatief harder');
  const soc = bereken('vmbo', { soc: 10 });
  assert.ok(soc.hh[0].score > 0 && soc.hh[3].score > 0, 'meer sociale zekerheid helpt bijstand en AOW');
  assert.ok(soc.saldo < -35.6);
  const rente = bereken('havo', { rente: -25 });
  assert.equal(r1(rente.uitgaven), 516.8, 'rente is vast');
  assert.equal(koopkrachtWoord(0).t, 'merkt weinig verschil');
});

test('uitdagingen zijn haalbaar binnen de schuifjes (±25%)', () => {
  for (const niv of ['vmbo', 'havo']) {
    assert.ok(bereken(niv, { vpb: 20 }).saldoPct > -2 && bereken(niv, { vpb: 20 }).hh[0].score > -0.4, 'kleiner tekort zonder bijstand achteruit');
    assert.ok(bereken(niv, { btw: 25, soc: -10, zorgp: 10 }).saldo >= 0, 'sluitende begroting');
    assert.ok(bereken(niv, { zorg: 10, btw: 10, vpb: 10 }).saldoPct >= -3, 'meer zorg binnen 3%');
  }
});

test('fictieve saldokaarten onderscheiden bezuiniging van begrotingsoverschot',async()=>{
  const {readFileSync}=await import('node:fs');
  const app=readFileSync(new URL('../../../site/maatschappijleer/rijksbegroting/index.html',import.meta.url),'utf8');
  const bron=app.slice(app.indexOf('function saldoVoorbeeld()'),app.indexOf('const WALK='));
  const kaarten=new Function(bron+'return saldoVoorbeeld();')();
  assert.match(kaarten,/Saldo: 100 − 110 = −10/);
  assert.match(kaarten,/Saldo: 100 − 105 = −5/);
  assert.match(kaarten,/Tekort: 10/);
  assert.match(kaarten,/Tekort: 5/);
  assert.match(kaarten,/geen overschot/);
  assert.match(kaarten,/100 − 100 = 0/);
  const svgs=[...kaarten.matchAll(/<svg .*?<\/svg>/gs)].map(m=>m[0]);
  assert.equal(svgs.length,2);
  const breed=s=>[...s.matchAll(/width="([^"]+)" height="22" rx="2"/g)].map(m=>Number(m[1]));
  const [ink1,uit1]=breed(svgs[0]),[ink2,uit2]=breed(svgs[1]);
  assert.equal(ink1,ink2);
  assert.ok(Math.abs((uit1-ink1)-16.5)<1e-8);
  assert.ok(Math.abs((uit2-ink2)-8.25)<1e-8);
  assert.match(app, /t:'Tekort en schuld',voorbeeld:true/);
  assert.match(app,/w\.voorbeeld\?saldoVoorbeeld\(\):''/);
});
