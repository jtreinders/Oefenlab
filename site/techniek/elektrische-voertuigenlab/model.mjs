import { omwPerMin } from '../elektromotorlab/model.js';
import { koppel } from '../transmissielab/kern.js';

const begrens = (x, min = 0, max = 1) => Math.min(max, Math.max(min, x));
const g = 9.81;
const r = 0.32;
const J_PER_KWH = 3_600_000;
const inverter = 0.97;
const tandwielen = 0.97;
const motor = 0.92;
const generator = 0.88;
const motorRem = 0.87;
const motorMax = 110_000;
const motorKoppel = 260;
const motorToeren = 14_000;
const aandrijfRendement = inverter * motor * tandwielen;
const remRendement = inverter * motorRem * tandwielen;
const benzine = 8.8; // kWh per liter, onderste verbrandingswaarde

export const routes = {
  stad: { naam: 'Stad · drie stops', punten: [[0,0],[12,45],[28,45],[35,0],[46,0],[58,50],[73,50],[80,15],[87,40],[100,40],[107,0],[120,0]] },
  snelweg: { naam: 'Snelweg · invoegen en afrit', punten: [[0,0],[15,65],[34,105],[96,105],[110,80],[130,80],[145,0],[155,0]] },
  acceleratie: { naam: 'Acceleratie · sprint en uitrollen', punten: [[0,0],[6,80],[16,130],[29,130],[45,65],[60,0],[65,0]] },
  noodstop: { naam: 'Remproef · 70 naar 0', punten: [[0,0],[19,70],[25,70],[28,0],[48,0]] }
};

export const hybrides = {
  serie: { naam: 'Seriehybride', accu: 2, motorKW: 65, rendement: 0.35, omslag: 0.48, stop: 0.61 },
  parallel: { naam: 'Parallelhybride', accu: 2, motorKW: 65, rendement: 0.34, omslag: 0.48, stop: 0.61 },
  plugin: { naam: 'Plug-inhybride (parallel)', accu: 15, motorKW: 75, rendement: 0.34, omslag: 0.22, stop: 0.30 }
};

export function accupakket({ serie, parallel, celV, celAh, stroom }) {
  const cellen = serie * parallel;
  const spanning = serie * celV;
  const capaciteit = parallel * celAh;
  const weerstand = serie * 0.022 / parallel;
  const klem = spanning - stroom * weerstand;
  return { cellen, spanning, capaciteit, energie: spanning * capaciteit / 1000, weerstand,
    celstroom: stroom / parallel, klem, vermogen: klem * stroom / 1000, verlies: stroom ** 2 * weerstand / 1000 };
}

export function bmsProef({ actie, ampere, soc, verschil, temperatuur, balanceren }) {
  // Zes gemeten seriegroepen als kleine 3 Ah proefopstelling.
  const weerstand = 0.035;
  const capaciteit = 3;
  const gevraagdeI = { laden: ampere, rust: 0, ontladen: -ampere }[actie];
  let cellen = [0, -0.5, 0.5, -0.2, 0.2, -0.35].map(factor => ({
    soc: begrens((soc + verschil * factor) / 100),
    temp: temperatuur
  }));
  let fout = '';
  let warmte = 0;
  let doorgelaten = 0;
  const frames = [];
  for (let t = 0; t <= 900; t += 1) {
    const minSoc = Math.min(...cellen.map(c => c.soc));
    const lek = c => balanceren === 'aan' && gevraagdeI >= 0 && c.soc > 0.55 && c.soc - minSoc > 0.005 ? 0.24 : 0;
    const groep = cellen.findIndex(c => gevraagdeI > 0 && ((c.soc >= 1 && gevraagdeI > lek(c)) || 3 + 1.18 * c.soc + (gevraagdeI - lek(c)) * weerstand >= 4.20));
    const laag = cellen.findIndex(c => gevraagdeI < 0 && 3 + 1.18 * c.soc + gevraagdeI * weerstand <= 3.00);
    if (!fout) {
      if (cellen.some(c => c.temp >= 50)) fout = 'Te warm · relais open';
      else if (gevraagdeI > 0 && cellen.some(c => c.temp < 0)) fout = 'Te koud om te laden · relais open';
      else if (groep >= 0) fout = `Groep ${groep + 1} te hoog · relais open`;
      else if (laag >= 0) fout = `Groep ${laag + 1} te laag · relais open`;
      else if (Math.abs(gevraagdeI) > 5) fout = 'Stroom te hoog · relais open';
    }
    const stroom = fout ? 0 : gevraagdeI;
    const gemeten = cellen.map(c => {
      const bleed = fout ? 0 : lek(c);
      const i = stroom - bleed;
      return { ...c, bleed, i, v: 3 + 1.18 * c.soc + i * weerstand };
    });
    const waarden = gemeten.map(c => c.soc * 100);
    frames.push({ t, cellen: gemeten, stroom, fout, warmte, doorgelaten,
      spreiding: Math.max(...waarden) - Math.min(...waarden), soc: waarden.reduce((a,b) => a+b, 0) / waarden.length,
      topTemp: Math.max(...gemeten.map(c => c.temp)), minV: Math.min(...gemeten.map(c => c.v)),
      maxV: Math.max(...gemeten.map(c => c.v)) });
    warmte += gemeten.reduce((som,c) => som + c.bleed * c.v, 0) / 3600;
    doorgelaten += stroom / 3600;
    cellen = gemeten.map(c => ({
      soc: begrens(c.soc + c.i / (3600 * capaciteit)),
      temp: c.temp + (c.i ** 2 * weerstand + 0.6 * c.bleed * c.v - (c.temp - temperatuur) / 18) / 24
    }));
  }
  return frames;
}

export function weerstanden(v, p) {
  // Droge lucht nabij zeeniveau, vlakke weg.
  const dichtheid = 1.225 * 288.15 / (273.15 + p.temp);
  return { lucht: 0.5 * dichtheid * p.cwA * v ** 2, rol: p.crr * p.massa * g };
}

function accugrenzen(soc, temp, accu, hybride) {
  const koud = begrens((temp + 10) / 25);
  const heet = begrens((53 - temp) / 13);
  const ontlaadTemp = begrens((temp + 30) / 35) * begrens((60 - temp) / 15);
  const laadNominaal = !hybride || hybride === 'plugin' ? 65_000 : 25_000;
  return {
    ontladen: Math.min(140_000 * ontlaadTemp, soc * accu * J_PER_KWH),
    laadTemp: laadNominaal * koud * heet,
    laadSoc: laadNominaal * begrens((1 - soc) / 0.18),
    laadRuimte: (1 - soc) * accu * J_PER_KWH
  };
}

function trekGrens(energie, v, p, grip) {
  if (energie <= 0) return 0;
  return Math.min(grip, koppel(motorKoppel, p.i, tandwielen) / r,
    Math.min(motorMax * tandwielen, energie) / Math.max(v, 0.01));
}

export function rit(p, type) {
  const punten = routes[p.route].punten;
  const hybride = hybrides[type];
  const accu = hybride?.accu ?? p.accu;
  const hulpvraag = (0.32 + p.heat) * 1000;
  const grip = p.grip * p.massa * g;
  const topsnelheid = motorToeren * 2 * Math.PI / 60 * r / p.i;
  let energie = accu * p.soc / 100;
  let snelheid = 0;
  let afstand = 0;
  let starten = false;
  let fase = 1;
  const totaal = { uit: 0, terug: 0, elektrisch: 0, motoras: 0, wielen: 0, accuIn: 0,
    opgeslagenRem: 0, brandstof: 0, schijf: 0, weg: 0, hulp: 0, verlies: 0, remWielen: 0 };
  const frames = [{ t: 0, snelheid: 0, doel: 0, afstand: 0, soc: p.soc, totaal: { ...totaal },
    wielhoek: 0, rpm: 0, vGem: 0, accuKW: 0, asKW: 0, inverterKW: 0, motorNm: 0,
    wielKW: 0, remKW: 0, regenKW: 0, schijfKW: 0, kracht: 0, lucht: 0, rol: 0,
    directKW: 0, genKW: 0, hulpKW: 0, fuelKW: 0, limiet: 'Stilstand', modus: 'Stilstand' }];
  for (let t = 1; t <= punten.at(-1)[0]; t += 1) {
    while (t > punten[fase][0]) fase++;
    const [t0, v0] = punten[fase - 1];
    const [t1, v1] = punten[fase];
    const doel = (v0 + (v1 - v0) * (t - t0) / (t1 - t0)) / 3.6;
    const soc = energie / accu;
    const grenzen = accugrenzen(soc, p.temp, accu, type);
    const laadgrens = Math.min(grenzen.laadTemp, grenzen.laadSoc, grenzen.laadRuimte);
    const gevraagd = Math.min(doel, topsnelheid);
    const aGezocht = gevraagd - snelheid; // tijdstap 1 s
    const aandrijven = aGezocht * p.massa + Object.values(weerstanden((snelheid + gevraagd) / 2, p)).reduce((a,b) => a+b) > 0
      && (gevraagd > 0 || snelheid > 0);
    if (hybride) {
      if (soc <= hybride.omslag || grenzen.ontladen < hulpvraag) starten = true;
      if (soc >= hybride.stop && grenzen.ontladen >= hulpvraag) starten = false;
    }
    const thermischMax = hybride && (starten || (type !== 'plugin' && gevraagd > 22)) && aandrijven
      ? hybride.motorKW * 1000 : 0;
    const serie = type === 'serie';
    const busVanMotor = serie ? thermischMax * generator : 0;
    const hulp = Math.min(hulpvraag, grenzen.ontladen + busVanMotor + (serie ? 0 : thermischMax * generator));
    const reserveAs = Math.max(0, hulp - grenzen.ontladen) / generator;
    const parallelMaxWiel = serie ? 0 : Math.max(0, thermischMax - reserveAs) * tandwielen;
    const maxWiel = Math.max(0, grenzen.ontladen + busVanMotor - hulp) * aandrijfRendement + parallelMaxWiel;

    // Los m·a + F_weg = F_band op voor de werkelijk haalbare eindsnelheid.
    // Midpunt-snelheid maakt F·s exact gelijk aan ΔE_kin + E_weg in deze stap.
    const krachtBij = eind => {
      const v = (snelheid + eind) / 2;
      const { lucht, rol } = weerstanden(v, p);
      return p.massa * (eind - snelheid) + lucht + rol;
    };
    let eind = gevraagd;
    if (krachtBij(eind) < -grip) {
      let laag = eind;
      let hoog = snelheid;
      for (let i = 0; i < 24; i++) {
        const midden = (laag + hoog) / 2;
        if (krachtBij(midden) < -grip) laag = midden;
        else hoog = midden;
      }
      eind = hoog;
    } else if (krachtBij(eind) > trekGrens(maxWiel, (snelheid + eind) / 2, p, grip)) {
      let laag = 0;
      let hoog = eind;
      for (let i = 0; i < 24; i++) {
        const midden = (laag + hoog) / 2;
        if (krachtBij(midden) > trekGrens(maxWiel, (snelheid + midden) / 2, p, grip)) hoog = midden;
        else laag = midden;
      }
      eind = laag;
    }
    const vGem = (snelheid + eind) / 2;
    const kracht = vGem > 0 ? krachtBij(eind) : 0;
    const weg = weerstanden(vGem, p);
    const wiel = Math.max(0, kracht * vGem);
    const rem = Math.max(0, -kracht * vGem);
    const regenOpties = [
      ['Remvraag', rem * remRendement],
      ['Grip vooras', 0.62 * grip * vGem * remRendement],
      ['Generator', Math.min(60_000, koppel(190, p.i) / r * vGem) * remRendement],
      ['Lage snelheid', 60_000 * begrens(vGem / 5) * remRendement],
      ['Accutemperatuur', grenzen.laadTemp],
      ['Laadstand (SOC)', grenzen.laadSoc],
      ['Vrije accuruimte', grenzen.laadRuimte]
    ].sort((a,b) => a[1] - b[1]);
    const [limiet, beschikbaar] = regenOpties[0];
    const regen = p.regen ? beschikbaar : 0;
    const schijf = Math.max(0, rem - regen / remRendement);

    let direct = 0;
    if (thermischMax > 0 && !serie) {
      const elektrischMax = Math.max(0, grenzen.ontladen - hulp) * aandrijfRendement;
      direct = Math.min(wiel, parallelMaxWiel, Math.max(wiel - elektrischMax, wiel * 0.78));
    }
    const tractieDC = (wiel - direct) / aandrijfRendement;
    const vraagDC = tractieDC + hulp;
    const ruimteGen = Math.max(0, thermischMax - direct / tandwielen) * generator;
    const gewildeLading = starten && wiel > 0 ? Math.min(12_000, laadgrens) : 0;
    const gewenstGen = serie ? vraagDC + gewildeLading : hulp + gewildeLading;
    // De parallelmotor kan bij hoge vraag ook de elektrische bus ondersteunen, binnen het asvermogen.
    const gen = Math.min(ruimteGen, Math.max(gewenstGen, vraagDC - grenzen.ontladen));
    const elektrisch = vraagDC - gen;
    const netto = elektrisch - regen;
    const brandstof = hybride ? (direct / tandwielen + gen / generator) / hybride.rendement : 0;
    const as = wiel > 0 ? (wiel - direct) / tandwielen : -(regen / remRendement) * tandwielen;
    const inverterAC = wiel > 0 ? as / motor : as * motorRem;
    energie = begrens(energie - netto / J_PER_KWH, 0, accu);
    afstand += vGem;
    const stromen = { uit: Math.max(0, netto), terug: regen, elektrisch: tractieDC,
      motoras: Math.max(0, as), wielen: wiel, accuIn: Math.max(0, -netto),
      opgeslagenRem: regen > 0 ? Math.max(0, -netto) : 0, brandstof,
      schijf, weg: (weg.lucht + weg.rol) * vGem, hulp,
      verlies: Math.max(0, brandstof + netto - wiel + rem - schijf - hulp), remWielen: rem };
    for (const naam of Object.keys(totaal)) totaal[naam] += stromen[naam] / J_PER_KWH;
    frames.push({ t, snelheid: eind * 3.6, doel: doel * 3.6, afstand: afstand / 1000,
      soc: energie / accu * 100, totaal: { ...totaal }, wielhoek: afstand / r,
      rpm: omwPerMin(eind / r * p.i), vGem, accuKW: netto / 1000, asKW: as / 1000,
      inverterKW: inverterAC / 1000, motorNm: vGem > 0 ? as / (vGem / r * p.i) : 0,
      wielKW: (wiel - rem) / 1000, remKW: rem / 1000, regenKW: regen / 1000, schijfKW: schijf / 1000,
      kracht, lucht: vGem > 0 ? weg.lucht : 0, rol: vGem > 0 ? weg.rol : 0,
      directKW: direct / 1000, genKW: gen / 1000, hulpKW: hulp / 1000, fuelKW: brandstof / 1000,
      limiet: p.regen ? limiet : 'Regeneratie uit', modus: rem > 0.01 ? 'Remmen' : wiel > 0.01 ? 'Aandrijven' : eind > 0 ? 'Uitrollen' : 'Stilstand' });
    snelheid = eind;
  }
  return { frames, accu, liters: totaal.brandstof / benzine };
}

export function bereik(p) {
  const v = p.snelheid / 3.6;
  const { lucht, rol } = weerstanden(v, p);
  const hulp = 0.32 + p.heat;
  const luchtKW = lucht * v / 1000 / aandrijfRendement;
  const rolKW = rol * v / 1000 / aandrijfRendement;
  const kw = luchtKW + rolKW + hulp;
  const per100 = 100 * kw / p.snelheid;
  return { bereik: p.accu * p.soc / per100, kw, per100, luchtKW, rolKW, hulp, lucht, rol,
    haalbaar: kw * 1000 <= accugrenzen(p.soc / 100, p.temp, p.accu, false).ontladen };
}
