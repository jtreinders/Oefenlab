import { fracties, STELSELS, KW } from '../amfolyten/stelsels.js';
import { titrate } from '../buffers/titratie.js';
import { ZOUTEN } from '../evenwicht/model.js';

function nulpunt(rest, laag, hoog) {
  for (let i = 0; i < 80; i++) {
    const midden = (laag + hoog) / 2;
    if (rest(midden) > 0) laag = midden;
    else hoog = midden;
  }
  return (laag + hoog) / 2;
}

export const AMINOZUREN = {
  glycine: { naam: 'Glycine', ...STELSELS.glycine,
    structuren: ['⁺H₃N–CH₂–COOH', '⁺H₃N–CH₂–COO⁻', 'H₂N–CH₂–COO⁻'] },
  glutamaat: { naam: 'Glutaminezuur', pKas: [2.19, 4.25, 9.67], ladingen: [1, 0, -1, -2],
    structuren: ['⁺H₃N–CH(COOH)–CH₂–CH₂–COOH', '⁺H₃N–CH(COO⁻)–CH₂–CH₂–COOH',
      '⁺H₃N–CH(COO⁻)–CH₂–CH₂–COO⁻', 'H₂N–CH(COO⁻)–CH₂–CH₂–COO⁻'] },
  lysine: { naam: 'Lysine', pKas: [2.18, 8.95, 10.53], ladingen: [2, 1, 0, -1],
    structuren: ['⁺H₃N–CH(COOH)–(CH₂)₄–NH₃⁺', '⁺H₃N–CH(COO⁻)–(CH₂)₄–NH₃⁺',
      'H₂N–CH(COO⁻)–(CH₂)₄–NH₃⁺', 'H₂N–CH(COO⁻)–(CH₂)₄–NH₂'] },
};

export function verdeling(stelsel, pH) {
  const delen = fracties(pH, stelsel.pKas);
  return { delen, lading: delen.reduce((som, deel, i) => som + deel * stelsel.ladingen[i], 0) };
}

export const isoelektrisch = stelsel => nulpunt(pH => verdeling(stelsel, pH).lading, 0, 14);

export function aminozuurInWater(stelsel, c) {
  return nulpunt(pH => {
    const h = 10 ** -pH;
    return h - KW / h + c * verdeling(stelsel, pH).lading;
  }, 0, 14);
}

export const TITRATIES = {
  strong: { naam: 'Zoutzuur + natronloog', titrant: 'natronloog', formule: 'H₃O⁺ + OH⁻ → 2 H₂O', aantal: 1 },
  weak: { naam: 'Ethaanzuur + natronloog', titrant: 'natronloog', formule: 'CH₃COOH + OH⁻ → CH₃COO⁻ + H₂O', aantal: 1 },
  ammonia: { naam: 'Ammonia + zoutzuur', titrant: 'zoutzuur', formule: 'NH₃ + H₃O⁺ → NH₄⁺ + H₂O', aantal: 1 },
  fosfaat: { naam: 'Fosforzuur + natronloog', titrant: 'natronloog', formule: 'H₃₋ᵢPO₄ⁱ⁻ + OH⁻ ⇌ H₂₋ᵢPO₄⁽ⁱ⁺¹⁾⁻ + H₂O (i = 0, 1, 2)', aantal: 3 },
};

export function titratie(soort, ml, concentratie, toegevoegd, titrant) {
  if (soort === 'strong' || soort === 'weak') {
    return titrate({ volume: ml, acid: concentratie, base: 0, titrant, kind: soort }, toegevoegd).pH;
  }
  const totaal = ml + toegevoegd;
  const c = ml * concentratie / totaal;
  const ion = toegevoegd * titrant / totaal;
  const stelsel = soort === 'ammonia'
    ? { pKas: [9.25], ladingen: [1, 0] }
    : STELSELS.fosfaat;
  return nulpunt(pH => {
    const h = 10 ** -pH;
    return h - KW / h + c * verdeling(stelsel, pH).lading + (soort === 'ammonia' ? -ion : ion);
  }, -2, 16);
}

export const INDICATOREN = {
  mo: { naam: 'Methyloranje', laag: 3.2, hoog: 4.4, zuur: '#ec6f78', midden: '#f9a44b', base: '#ffe782' },
  bb: { naam: 'Broomthymolblauw', laag: 6.0, hoog: 7.6, zuur: '#fce389', midden: '#73ad78', base: '#549cdb' },
  ff: { naam: 'Fenolftaleïne', laag: 8.2, hoog: 10.0, zuur: '#edf4fa', midden: '#f8b1d6', base: '#dd69ae' },
};

export const zout = formule => ZOUTEN.find(z => z.f === formule);

export function neerslagEvenwicht(cMetaal, cAnion, ks, aantal = 1, fractie = 1) {
  const q = cMetaal * (fractie * cAnion) ** aantal;
  const neerslag = q <= ks ? 0 : nulpunt(
    x => (cMetaal - x) * (fractie * (cAnion - x * aantal)) ** aantal - ks,
    0, Math.min(cMetaal, cAnion / aantal),
  );
  return { q, neerslag, metaal: cMetaal - neerslag, vrijAnion: fractie * (cAnion - neerslag * aantal) };
}

export function selectief(ag, pb, chloride) {
  const ksAg = zout('AgCl').Ks;
  const ksPb = zout('PbCl₂').Ks;
  const opgelost = (c, vrij, ks, n) => vrij === 0 ? c : Math.min(c, ks / vrij ** n);
  const balans = vrij => {
    const vastAg = ag - opgelost(ag, vrij, ksAg, 1);
    const vastPb = pb - opgelost(pb, vrij, ksPb, 2);
    return chloride - vrij - vastAg - 2 * vastPb;
  };
  const vrij = nulpunt(balans, 0, chloride);
  return { vrij, ag: opgelost(ag, vrij, ksAg, 1), pb: opgelost(pb, vrij, ksPb, 2) };
}

export const carbonaatfractie = pH => fracties(pH, STELSELS.carbonaat.pKas)[2];
