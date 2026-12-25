/* Spectrumlab — rekenkern (geen DOM). Waterstofatoom volgens Bohr, fotonen en spectraallijnen.
   Constanten zoals in Binas (afgerond): h = 6,626·10⁻³⁴ J s, c = 2,998·10⁸ m/s, e = 1,602·10⁻¹⁹ C,
   N_A = 6,022·10²³ mol⁻¹, Eₙ = −13,6 eV / n² (= −2,179·10⁻¹⁸ J / n²). */

export const H = 6.626e-34, C = 2.998e8, EV = 1.602e-19, NA = 6.022e23;
export const E1_EV = 13.6, E1_J = 2.179e-18;
export const NMAX = 6;

export const REEKSEN = {1: 'Lyman', 2: 'Balmer', 3: 'Paschen', 4: 'Brackett', 5: 'Pfund'};

/** Energie van niveau n in eV (negatief). */
export const niveauEV = n => -E1_EV / (n * n);
/** Energie van niveau n in J (negatief). */
export const niveauJ = n => -E1_J / (n * n);

/** Golflengte (m) bij een fotonenergie in J. */
export const lambdaUitE = EJ => H * C / EJ;
/** Fotonenergie (J) bij een golflengte in m. */
export const EUitLambda = lam => H * C / lam;
export const fUitLambda = lam => C / lam;

/** Alles over één overgang tussen twee niveaus. Volgorde maakt uit: van → naar. */
export function overgang(van, naar) {
  if (!(Number.isInteger(van) && Number.isInteger(naar)) || van < 1 || naar < 1 || van === naar) throw new RangeError('ongeldige overgang');
  const laag = Math.min(van, naar), hoog = Math.max(van, naar);
  const dEeV = niveauEV(hoog) - niveauEV(laag);          // positief
  const dEJ = dEeV * EV;
  const lam = lambdaUitE(dEJ);                             // m
  return {
    van, naar, laag, hoog,
    soort: naar < van ? 'emissie' : 'absorptie',
    dEeV, dEJ, lambda: lam, nm: lam * 1e9, f: fUitLambda(lam),
    reeks: REEKSEN[laag] || `n = ${laag}`,
    gebied: gebied(lam * 1e9),
  };
}

/** Alle overgangen tussen niveaus 1..nmax, van hoog naar laag (emissie). */
export function alleLijnen(nmax = NMAX) {
  const uit = [];
  for (let laag = 1; laag < nmax; laag++) for (let hoog = laag + 1; hoog <= nmax; hoog++) uit.push(overgang(hoog, laag));
  return uit;
}

export function gebied(nm) { return nm < 380 ? 'uv' : nm > 750 ? 'ir' : 'zichtbaar'; }

export function kleurnaam(nm) {
  if (nm < 380) return 'ultraviolet';
  if (nm < 450) return 'violet';
  if (nm < 475) return 'blauw';
  if (nm < 495) return 'blauwgroen';
  if (nm < 570) return 'groen';
  if (nm < 590) return 'geel';
  if (nm < 620) return 'oranje';
  if (nm <= 750) return 'rood';
  return 'infrarood';
}

/** Benadering van de kleur van licht (Bruton). Buiten 380–750 nm: een gedempte kleur voor uv/ir. */
export function rgb(nm) {
  if (nm < 380) return [124, 92, 196];
  if (nm > 750) return [140, 40, 40];
  let r = 0, g = 0, b = 0;
  if (nm < 440) { r = -(nm - 440) / 60; b = 1; }
  else if (nm < 490) { g = (nm - 440) / 50; b = 1; }
  else if (nm < 510) { g = 1; b = -(nm - 510) / 20; }
  else if (nm < 580) { r = (nm - 510) / 70; g = 1; }
  else if (nm < 645) { r = 1; g = -(nm - 645) / 65; }
  else r = 1;
  let k = 1;
  if (nm < 420) k = 0.3 + 0.7 * (nm - 380) / 40;
  else if (nm > 700) k = 0.3 + 0.7 * (750 - nm) / 50;
  const t = x => Math.round(255 * Math.pow(Math.max(0, x * k), 0.8));
  return [t(r), t(g), t(b)];
}
export const css = nm => `rgb(${rgb(nm).join(',')})`;

/* ---------- getallen ---------- */
const SUP = {'⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁻': '-', '⁺': ''};

/** Leest '4,57e14', '4,57 × 10^14', '4,57·10^14', '4,57*10^-7', '4,57 x 10⁻⁷', '656' of '6,56E-7'. */
export function leesGetal(s) {
  if (s == null) return NaN;
  let t = String(s).trim().replace(/\s+/g, '').replace(/[−–]/g, '-');
  t = t.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺]+/g, m => '^' + [...m].map(c => SUP[c]).join(''));
  t = t.replace(',', '.');
  const m = /^([-+]?\d*\.?\d+)(?:(?:[x×*·]10\^?([-+]?\d+))|(?:[eE]([-+]?\d+)))?$/.exec(t);
  if (!m) return NaN;
  const exp = m[2] ?? m[3];
  return Number(m[1]) * (exp != null ? Math.pow(10, Number(exp)) : 1);
}

/** Wetenschappelijke notatie met komma: 4,57 × 10¹⁴. */
export function wet(x, cijfers = 3) {
  if (!Number.isFinite(x)) return '–';
  if (x === 0) return '0';
  const e = Math.floor(Math.log10(Math.abs(x)));
  if (e >= -2 && e < 4) return nl(x, Math.max(0, cijfers - 1 - e));
  const m = x / Math.pow(10, e);
  const supers = String(e).replace('-', '⁻').replace(/\d/g, d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]);
  return `${nl(m, cijfers - 1)} × 10${supers}`;
}
export function nl(x, d = 2) { return Number(x).toFixed(d).replace('.', ','); }

/** Klopt een antwoord binnen een relatieve marge (standaard 1,5%)? */
export function klopt(invoer, goed, rel = 0.015) {
  const v = typeof invoer === 'number' ? invoer : leesGetal(invoer);
  return Number.isFinite(v) && Math.abs(v - goed) <= Math.abs(goed) * rel;
}

/* ---------- vragen ---------- */
const kies = (arr, r) => arr[Math.floor(r() * arr.length)];
function willekeurigeOvergang(r, filter = () => true) {
  const opties = alleLijnen().filter(filter);
  return kies(opties, r);
}
const GEBIEDEN = ['uv', 'zichtbaar', 'ir'];
const GEBIED_TEKST = {uv: 'ultraviolet (uv)', zichtbaar: 'zichtbaar licht', ir: 'infrarood (ir)'};
export {GEBIED_TEKST};

/* ---------- gemeten lijnspectra (#846) ----------
   Sterkste zichtbare lijnen, golflengte in lucht (nm), met een ruwe relatieve sterkte 1–10.
   Bron: NIST Atomic Spectra Database (lijsten met sterke lijnen). Waterstof gemeten wijkt
   ongeveer 0,2 nm af van het model van Bohr: het model gebruikt de golflengte in vacuüm
   en een kern die stilstaat. */
export const GEMETEN = {
  H:  {naam: 'waterstof', lijnen: [[410.2, 3], [434.0, 4], [486.1, 6], [656.3, 10]]},
  He: {naam: 'helium', lijnen: [[388.9, 4], [447.1, 6], [471.3, 3], [492.2, 3], [501.6, 5], [587.6, 10], [667.8, 5], [706.5, 4]]},
  Na: {naam: 'natrium', lijnen: [[498.3, 2], [568.8, 3], [589.0, 10], [589.6, 9], [615.4, 3], [616.1, 3]]},
  Hg: {naam: 'kwik', lijnen: [[404.7, 6], [435.8, 9], [546.1, 10], [577.0, 6], [579.1, 6]]},
  Ne: {naam: 'neon', lijnen: [[540.1, 3], [585.2, 8], [588.2, 5], [594.5, 6], [603.0, 4], [607.4, 5], [609.6, 6], [614.3, 7], [616.4, 4], [621.7, 4], [626.6, 5], [633.4, 6], [638.3, 6], [640.2, 10], [650.7, 6], [659.9, 4], [692.9, 5], [703.2, 6]]},
};
/** Zichtbare lijnen van waterstof volgens het model van Bohr (Balmer-reeks, n ≤ 6). */
export const bohrZichtbaar = () => alleLijnen().filter(o => o.laag === 2 && o.nm >= 380 && o.nm <= 750).map(o => o.nm);

/** Maakt een vraag voor een onderdeel. r = random-functie (0..1). niveau 'vwo' of 'hbo'. */
export function maakVraag(level, r = Math.random, niveau = 'vwo') {
  if (level === 6) level = kies(niveau === 'hbo' ? [1, 2, 3, 4, 5, 7, 8] : [1, 2, 3, 4, 5, 8], r);
  if (level === 1) {
    // golf en foton: λ → f → E
    const nm = kies([405, 434, 486, 532, 589, 633, 656, 700, 254, 1064], r), lam = nm * 1e-9, f = C / lam, E = H * f;
    const inEV = niveau === 'vwo' && r() < 0.5;
    return {level, onderwerp: `licht van ${nm} nm`, nm,
      ask: `Een lamp zendt licht uit met een golflengte van ${nm} nm.`,
      big: inEV ? 'Bereken de energie van één foton in eV.' : 'Bereken de energie van één foton.',
      stappen: [
        {label: 'Frequentie f', eenheid: 'Hz', antwoord: f, hint: 'Gebruik c = λ · f, dus f = c / λ. Reken nm om naar m: 1 nm = 10⁻⁹ m.', uitleg: `f = ${wet(C, 4)} / ${wet(lam)} = ${wet(f)} Hz.`},
        {label: 'Energie E', eenheid: 'J', antwoord: E, hint: 'Gebruik E = h · f met h = 6,626 × 10⁻³⁴ J s.', uitleg: `E = 6,626 × 10⁻³⁴ × ${wet(f)} = ${wet(E)} J.`},
        ...(inEV ? [{label: 'Energie E', eenheid: 'eV', antwoord: E / EV, hint: 'Deel door 1,602 × 10⁻¹⁹ J per eV.', uitleg: `${wet(E)} / 1,602 × 10⁻¹⁹ = ${nl(E / EV, 2)} eV.`}] : []),
      ]};
  }
  if (level === 2) {
    const o = willekeurigeOvergang(r, x => x.hoog <= 5);
    const eV = niveau === 'vwo';
    const En = n => eV ? niveauEV(n) : niveauJ(n);
    return {level, overgang: o, onderwerp: `n = ${o.hoog} → n = ${o.laag}`,
      ask: `Het elektron in een waterstofatoom valt terug van n = ${o.hoog} naar n = ${o.laag}. ${eV ? 'Gebruik Eₙ = −13,6 eV / n².' : 'Gebruik Eₙ = −2,179 × 10⁻¹⁸ J / n².'}`,
      big: 'Hoeveel energie krijgt het foton?',
      stappen: [
        {label: `E van n = ${o.hoog}`, eenheid: eV ? 'eV' : 'J', antwoord: En(o.hoog), hint: `Vul n = ${o.hoog} in. Let op het minteken.`, uitleg: `E${o.hoog} = ${eV ? nl(En(o.hoog), 2) + ' eV' : wet(En(o.hoog)) + ' J'}.`},
        {label: `E van n = ${o.laag}`, eenheid: eV ? 'eV' : 'J', antwoord: En(o.laag), hint: `Vul n = ${o.laag} in.`, uitleg: `E${o.laag} = ${eV ? nl(En(o.laag), 2) + ' eV' : wet(En(o.laag)) + ' J'}.`},
        {label: 'Energie van het foton', eenheid: eV ? 'eV' : 'J', antwoord: eV ? o.dEeV : o.dEeV * EV * (E1_J / (E1_EV * EV)), hint: 'Het foton krijgt het verschil: E(hoog) − E(laag). Dat is positief.', uitleg: `ΔE = ${eV ? nl(o.dEeV, 2) + ' eV' : wet(o.dEeV * EV * (E1_J / (E1_EV * EV))) + ' J'}.`},
      ]};
  }
  if (level === 3) {
    const o = willekeurigeOvergang(r, x => x.hoog <= 6 && x.laag <= 3);
    const dEJ = o.dEeV * EV;
    return {level, overgang: o, onderwerp: `n = ${o.hoog} → n = ${o.laag}`,
      ask: `Bij de overgang n = ${o.hoog} → n = ${o.laag} krijgt het foton ${nl(o.dEeV, 2)} eV.`,
      big: 'Welke golflengte heeft het licht, en in welk gebied ligt het?',
      stappen: [
        {label: 'Energie in J', eenheid: 'J', antwoord: dEJ, hint: '1 eV = 1,602 × 10⁻¹⁹ J.', uitleg: `${nl(o.dEeV, 2)} × 1,602 × 10⁻¹⁹ = ${wet(dEJ)} J.`},
        {label: 'Golflengte λ', eenheid: 'nm', antwoord: o.nm, hint: 'λ = h · c / E. Reken het antwoord om naar nm (× 10⁹).', uitleg: `λ = 6,626 × 10⁻³⁴ × 2,998 × 10⁸ / ${wet(dEJ)} = ${wet(o.lambda)} m = ${nl(o.nm, 0)} nm.`},
        {label: 'Gebied', keuze: GEBIEDEN.map(g => GEBIED_TEKST[g]), antwoord: GEBIED_TEKST[o.gebied], hint: 'Zichtbaar licht loopt van ongeveer 380 tot 750 nm.', uitleg: `${nl(o.nm, 0)} nm is ${GEBIED_TEKST[o.gebied]}${o.gebied === 'zichtbaar' ? ` (${kleurnaam(o.nm)})` : ''}.`},
      ]};
  }
  if (level === 4) {
    const o = willekeurigeOvergang(r, x => x.hoog <= 6 && x.laag <= 3);
    const andere = alleLijnen().filter(x => x !== o && x.laag <= 3).sort(() => r() - 0.5).slice(0, 3);
    const opts = [o, ...andere].sort((a, b) => a.hoog * 10 + a.laag - (b.hoog * 10 + b.laag)).map(x => `n = ${x.hoog} → n = ${x.laag}`);
    return {level, overgang: o, onderwerp: `lijn van ${nl(o.nm, 0)} nm`,
      ask: `In het emissiespectrum van waterstof zie je een lijn bij ${nl(o.nm, 0)} nm.`,
      big: 'Bij welke overgang hoort deze lijn?',
      stappen: [
        {label: 'Energie van het foton', eenheid: 'eV', antwoord: o.dEeV, hint: 'E = h · c / λ. Deel daarna door 1,602 × 10⁻¹⁹ om eV te krijgen.', uitleg: `E = h · c / λ = ${wet(o.dEJ)} J = ${nl(o.dEeV, 2)} eV.`},
        {label: 'Overgang', keuze: opts, antwoord: `n = ${o.hoog} → n = ${o.laag}`, hint: 'Reken voor de opties ΔE = 13,6 · (1/n_laag² − 1/n_hoog²) uit en vergelijk.', uitleg: `13,6 × (1/${o.laag}² − 1/${o.hoog}²) = ${nl(o.dEeV, 2)} eV: dat is n = ${o.hoog} → n = ${o.laag} (${o.reeks}-reeks).`},
      ]};
  }
  if (level === 5) {
    const v = kies(['abs', 'reeks', 'reeks', 'ion', 'continu', 'lijnen'], r);
    if (v === 'reeks') {
      const o = willekeurigeOvergang(r, x => x.laag <= 3);
      return {level, overgang: o, onderwerp: `n = ${o.hoog} → n = ${o.laag}`, ask: `Een elektron valt van n = ${o.hoog} naar n = ${o.laag}.`, big: 'Bij welke reeks hoort de lijn, en in welk gebied?',
        stappen: [
          {label: 'Reeks', keuze: ['Lyman', 'Balmer', 'Paschen'], antwoord: o.reeks, hint: 'De reeks hangt af van het niveau waar het elektron op landt: n = 1 Lyman, n = 2 Balmer, n = 3 Paschen.', uitleg: `Het elektron landt op n = ${o.laag}: ${o.reeks}-reeks.`},
          {label: 'Gebied', keuze: GEBIEDEN.map(g => GEBIED_TEKST[g]), antwoord: GEBIED_TEKST[o.gebied], hint: 'Lyman: grote sprongen, veel energie. Paschen: kleine sprongen, weinig energie.', uitleg: `${nl(o.nm, 0)} nm: ${GEBIED_TEKST[o.gebied]}.`}]};
    }
    const MC = {
      abs: ['Wit licht gaat door koud waterstofgas. In het spectrum erachter zie je donkere lijnen. Waarom?', ['Het gas absorbeert fotonen met precies de energie van een overgang omhoog.', 'Het gas zendt op die plekken zwart licht uit.', 'Het gas absorbeert alle kleuren een beetje.', 'De lamp maakt die kleuren niet.'], 'Een foton wordt alleen opgenomen als zijn energie precies past bij het verschil tussen twee niveaus.', 'Alleen fotonen met precies ΔE van een overgang worden opgenomen. Die kleuren ontbreken: donkere lijnen op dezelfde plekken als de emissielijnen.'],
      ion: ['Hoeveel energie is minstens nodig om een waterstofatoom in de grondtoestand te ioniseren?', ['13,6 eV', '10,2 eV', '3,4 eV', '1,89 eV'], 'Ioniseren: het elektron gaat van n = 1 naar n = ∞, waar E = 0.', 'E∞ − E1 = 0 − (−13,6) = 13,6 eV.'],
      continu: ['Waarom geeft een gloeiende draad een continu spectrum en waterstofgas een lijnenspectrum?', ['In een vaste stof liggen de energieniveaus zo dicht bij elkaar dat alle energieën kunnen. Een los atoom heeft alleen vaste niveaus.', 'De draad is heter, dus maakt hij meer lijnen.', 'Waterstof zendt alleen zichtbaar licht uit.', 'In gas bewegen de atomen te snel.'], 'Denk aan de niveaus: los atoom of dicht op elkaar in een vaste stof?', 'Losse atomen hebben vaste, gescheiden energieniveaus. Daarom passen er maar een paar fotonenergieën bij.'],
      lijnen: ['Een elektron zit op n = 4 en valt in stapjes terug naar n = 1. Hoeveel verschillende lijnen kunnen er dan ontstaan?', ['6', '3', '4', '1'], 'Tel alle paren niveaus: 4→3, 4→2, 4→1, 3→2, …', 'De mogelijke sprongen zijn 4→3, 4→2, 4→1, 3→2, 3→1 en 2→1: zes lijnen.'],
    }[v];
    return {level, onderwerp: 'begrip', ask: MC[0], big: 'Kies het goede antwoord.', stappen: [{label: 'Antwoord', keuze: MC[1].slice().sort(() => r() - 0.5), antwoord: MC[1][0], hint: MC[2], uitleg: MC[3]}]};
  }
  if (level === 7) {
    const nm = kies([254, 405, 486, 532, 656], r), E = H * C / (nm * 1e-9), kJ = E * NA / 1000;
    return {level, onderwerp: `${nm} nm per mol`, nm, ask: `Een ${nm < 380 ? 'uv-lamp' : 'laser'} zendt ${nm < 380 ? 'straling' : 'licht'} uit van ${nm} nm.`, big: 'Hoeveel energie zit er in één mol fotonen (kJ/mol)?',
      stappen: [
        {label: 'Energie van één foton', eenheid: 'J', antwoord: E, hint: 'E = h · c / λ, met λ in m.', uitleg: `E = ${wet(E)} J.`},
        {label: 'Energie per mol', eenheid: 'kJ/mol', antwoord: kJ, hint: 'Vermenigvuldig met N_A = 6,022 × 10²³ en deel door 1000.', uitleg: `${wet(E)} × 6,022 × 10²³ = ${nl(kJ, 0)} kJ/mol. Vergelijk: een C–C-binding kost ongeveer 348 kJ/mol.`}]};
  }
  if (level === 8) {
    const v = kies(['herken', 'herken', 'herken', 'model', 'vinger', 'natrium'], r);
    if (v === 'herken') {
      const sym = kies(['He', 'Na', 'Hg', 'Ne', 'H'], r);
      const opties = [sym, ...Object.keys(GEMETEN).filter(s => s !== sym).sort(() => r() - 0.5).slice(0, 3)].sort();
      return {level, gemeten: {onbekend: sym, opties}, onderwerp: 'onbekend gas',
        ask: 'Een buis met een onbekend gas licht op. Bovenaan in het beeld zie je het spectrum. Daaronder staan de spectra van vier bekende gassen.',
        big: 'Welk gas zit in de buis?',
        stappen: [{label: 'Gas', keuze: opties.map(s => GEMETEN[s].naam), antwoord: GEMETEN[sym].naam,
          hint: 'Vergelijk de plaats van de lijnen, niet hoe fel ze zijn. Elk element heeft zijn eigen patroon: een vingerafdruk.',
          uitleg: `De lijnen staan op dezelfde plaatsen als bij ${GEMETEN[sym].naam}${sym === 'Na' ? ': de twee gele lijnen bij 589 nm' : sym === 'Hg' ? ': violet, blauw, groen en twee gele lijnen' : sym === 'Ne' ? ': veel oranje en rode lijnen' : sym === 'He' ? ': een felle gele lijn bij 588 nm en lijnen in het blauw' : ': vier lijnen, de rode bij 656 nm het felst'}.`}]};
    }
    const MC = {
      model: ['Het model van Bohr voorspelt de lijnen van waterstof goed. Waarom lukt dat niet voor helium?', ['Helium heeft twee elektronen. Die stoten elkaar af, en daar houdt het model geen rekening mee.', 'Helium zendt geen licht uit.', 'De kern van helium is te zwaar om licht te maken.', 'Helium heeft geen vaste energieniveaus.'], 'Kijk naar het aantal elektronen in het atoom.', 'Het model van Bohr werkt voor één elektron rond een kern. Bij meer elektronen beïnvloeden ze elkaar. Helium heeft wel vaste niveaus, maar die kun je niet met −13,6 eV / n² uitrekenen.'],
      vinger: ['Hoe kunnen sterrenkundigen weten welke elementen in een ster zitten?', ['Elk element heeft zijn eigen patroon van spectraallijnen. Dat herken je in het licht van de ster.', 'Ze nemen een monster van de ster.', 'Aan de kleur van de ster: rood is ijzer, blauw is waterstof.', 'Dat kunnen ze niet weten.'], 'Denk aan een vingerafdruk.', 'Elk element heeft eigen energieniveaus en dus eigen lijnen. In het spectrum van een ster zie je donkere lijnen (absorptie) op precies die plaatsen.'],
      natrium: ['Een natriumlamp in een straatlantaarn geeft geel licht. Waarom bijna alleen geel?', ['Natrium heeft twee heel sterke lijnen dicht bij elkaar bij 589 nm.', 'De lamp heeft een geel glas.', 'Natrium zendt alle kleuren uit, maar we zien alleen geel.', 'Geel licht heeft de meeste energie.'], 'Kijk in Vrij proberen naar het spectrum van natrium.', 'Het licht komt bijna helemaal uit twee lijnen bij 589,0 en 589,6 nm: de natrium-D-lijnen.'],
    }[v];
    return {level, gemeten: {toon: v === 'natrium' ? 'Na' : v === 'model' ? 'He' : null}, onderwerp: 'gemeten spectra', ask: MC[0], big: 'Kies het goede antwoord.',
      stappen: [{label: 'Antwoord', keuze: MC[1].slice().sort(() => r() - 0.5), antwoord: MC[1][0], hint: MC[2], uitleg: MC[3]}]};
  }
  throw new RangeError('onbekend onderdeel ' + level);
}
