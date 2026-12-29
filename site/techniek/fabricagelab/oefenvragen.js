// Oefenen op het model voor Gieten, vormen en 3D-printen (zie ../oefenen/LEESMIJ.md).
import {fmt, kies, schud, keuzeStap, getalStap, esc} from '../oefenen/motor.js';
import {extrusie, profielen, gieten} from './model.js';

const ALLE_PROCESSEN = ['FDM', 'SLA', 'SLS'];

// SLA/SLS: bij welk proces hoort deze eigenschap? (uit de meetwaarden van het model)
const procesSjablonen = (module) => ['Materiaal', 'Nauwkeurigheid (relatief)', 'Oppervlak', 'Ondersteuning', 'Toepassing'].map(naam => ({
  id: `proces-${naam}`, stap: 'kijk', soort: 'keuze', niveau: 0,
  maak: (rng, ctx) => {
    const m = ctx.module;
    const waarde = proces => m.metrics(m.model({proces}, ctx.t), {proces}).find(x => x.name === naam).value;
    const kandidaten = ALLE_PROCESSEN.filter(p => ALLE_PROCESSEN.filter(q => waarde(q) === waarde(p)).length === 1);
    if (!kandidaten.length) return null;
    const goed = kies(rng, kandidaten);
    const anderen = ALLE_PROCESSEN.filter(p => p !== goed);
    return {
      tag: 'koppel eigenschap en proces', params: {proces: kies(rng, anderen)},
      vraag: `${esc(naam)}: <b>${esc(waarde(goed))}</b>.`, groot: 'Bij welk printproces hoort dit?',
      dek: [naam], na: {params: {proces: goed}, tekst: `Getest met het model: bij ${goed} hoort "${waarde(goed)}".`, markeer: naam},
      stappen: [keuzeStap('Kies het proces', 'Kies FDM, SLA of SLS.', goed, anderen.map(p => [p, `Bij ${p} hoort: ${String(waarde(p)).toLowerCase()}.`]),
        {hint: 'FDM legt gesmolten draad neer. SLA hardt vloeibare hars uit met licht. SLS smelt poeder met een laser.'})]
    };
  }
}));

// Verbinden (sessie 22): rekenen aan de wrijvingsgrens van een bout en de proeflast voorspellen.
const MU = {Schoon: 0.23, Vervuild: 0.09};
const verbindenOefenen = {
  vragen: [{
    id: 'bout-wrijvingsgrens', stap: 'reken', soort: 'reken', niveau: 1,
    maak: (rng, ctx) => {
      const p = {...ctx.standaard, type: 'Bout', oppervlak: kies(rng, ['Schoon', 'Vervuild']), kracht: kies(rng, [6, 8, 10, 12, 15, 18, 20])};
      const s = ctx.module.model(p, ctx.t), mu = MU[p.oppervlak];
      return {
        tag: 'reken in stappen', params: p, t: ctx.t, dek: ['Grens voor slip of loslaten'],
        vraag: `Een bout klemt twee platen met een voorspanning van <b>${fmt(s.voorspanning, 0)} N</b>. Het oppervlak is ${p.oppervlak.toLowerCase()}: de wrijvingscoëfficiënt is <b>${fmt(mu, 2)}</b>.`,
        groot: 'Bij welke afschuiflast gaan de platen glijden?',
        na: {params: p, t: ctx.t, tekst: `Getest met het model: de grens is ${fmt(s.capaciteit, 0)} N.`, markeer: 'Grens voor slip of loslaten'},
        stappen: [
          keuzeStap('Kies de formule', 'Welke formule geeft de wrijvingsgrens?', 'F = μ × voorspanning',
            [['F = voorspanning ÷ μ', 'Dan wordt de grens groter dan de klemkracht. Wrijving is altijd een deel van de klemkracht.'],
              ['F = μ + voorspanning', 'Een coëfficiënt tel je niet op bij een kracht. Je vermenigvuldigt.']], {minHulp: 1}),
          getalStap('Reken uit', 'Geef de grens in N.', s.capaciteit, 'N', {digits: 0, tol: Math.max(2, s.capaciteit * 0.02),
            fouten: [{waarde: s.voorspanning / mu, tekst: 'Je deelt door μ. Vermenigvuldig de voorspanning met μ.'},
              {waarde: s.voorspanning, tekst: 'Dit is de klemkracht zelf. Alleen een deel daarvan wordt wrijving.'}],
            hint: 'Vermenigvuldig de klemkracht met de wrijvingscoëfficiënt.'})
        ]
      };
    }
  }]
};

// De leerling werkt met de afgeronde waarden uit de meetkaart.
const warmtevragen = [
  ['opwarmen', 'Hoeveel graden is het proefstuk warmer geworden sinds de start bij 20 °C?',
    ['Harden','Gloeien','Normaliseren'], [1,2,3], 'Trek de begintemperatuur af van de huidige temperatuur.',
    (s, temp) => [temp - 20, `${temp} − 20`]],
  ['resterend', 'Hoeveel graden moet het proefstuk nog opwarmen tot de ingestelde temperatuur?',
    ['Ontlaten','Harden'], [1,2,3], 'Trek de huidige temperatuur af van de ingestelde temperatuur.',
    (s, temp) => [s.r.top - temp, `${s.r.top} − ${temp}`]],
  ['afkoelen', 'Hoeveel graden is het staal afgekoeld sinds het einde van de houdtijd?',
    ['Normaliseren','Gloeien','Harden'], [7,8,9], 'Gebruik de piek als beginwaarde en de meting als eindwaarde.',
    (s, temp) => [s.r.top - temp, `${s.r.top} − ${temp}`]],
  ['kern', 'Hoeveel graden warmer is de huid dan de kern?',
    ['Oppervlakteharden'], [2,3,4,5], 'Bij inductie warmt vooral de buitenlaag op. Vergelijk de twee metingen.',
    (s, temp) => [temp - Math.round(s.kern), `${temp} − ${Math.round(s.kern)}`]],
  ['tempo', 'Hoe snel steeg de temperatuur gemiddeld in de eerste vier modelseconden?',
    ['Harden','Gloeien','Ontlaten','Normaliseren'], [4], 'Deel de stijging vanaf 20 °C door de opwarmtijd.',
    (s, temp) => [(temp - 20)/4, `(${temp} − 20) ÷ 4`]]
].map(([id,vraag,processen,tijden,hint,bereken]) => ({
  id, stap:'reken', niveau:id==='tempo'?1:0,
  maak(rng,{module}){
    const params={proces:kies(rng,processen)}, t=kies(rng,tijden);
    const s=module.model(params,t);
    const temp=Math.round(s.temperatuur);
    const [antwoord,som]=bereken(s,temp);
    const eenheid=id==='tempo'?'°C/s':'°C';
    const tweede=id==='kern'?Math.round(s.kern):id==='opwarmen'||id==='tempo'?20:s.r.top;
    const fouten=id==='tempo'
      ? [{waarde:temp/4,tekst:'Trek eerst de begintemperatuur af voordat je door de tijd deelt.'},
         {waarde:temp-20,tekst:'Je hebt de stijging gevonden. Deel die nog door de opwarmtijd.'}]
      : [{waarde:temp+tweede,tekst:'Je hebt de temperaturen opgeteld. Gevraagd is het verschil.'},
         {waarde:-antwoord,tekst:'Trek voor dit verschil de lagere temperatuur af van de hogere.'}];
    return {params,t,tag:'Temperatuurverloop',
      vraag:`${params.proces} na ${t} s. De ingestelde temperatuur is ${s.r.top} °C. Gebruik de afgeronde meetwaarden.`,
      stappen:[getalStap('Reken uit',vraag,antwoord,eenheid,{
        hint,fouten,tol:.01,goedTekst:`${som} = ${fmt(antwoord,2)} ${eenheid}.`
      })]};
  }
}));

export const oefenvragen = {
  warmtebehandeling:{vragen:warmtevragen},
  spuitgieten: {},
  extrusie: {
    reken: [{
      id: 'uitloopsnelheid', doel: 'Uitloopsnelheid', eenheid: 'mm/s', gegeven: ['debiet', 'Profieloppervlak'], digits: 1,
      vraag: () => 'Het volume dat erin gaat, komt er ook uit. Bereken hoe snel het profiel uit de matrijs komt.',
      formule: {juist: 'v = Q ÷ A', fout: [['v = Q × A', 'Een grotere doorsnede geeft bij hetzelfde debiet juist een lagere snelheid.'], ['v = A ÷ Q', 'Meer debiet moet een hogere snelheid geven. Q hoort boven de deelstreep.']]},
      bereken: g => g.debiet * 1000 / g.Profieloppervlak,
      invullen: g => `v = ${fmt(g.debiet * 1000, 0)} mm³/s ÷ ${fmt(g.Profieloppervlak, 1)} mm²`,
      fouten: [[g => g.debiet / g.Profieloppervlak, 'Reken cm³ eerst om naar mm³: 1 cm³ = 1000 mm³.']]
    }, {
      id: 'rond-oppervlak', niveau: 1, doel: 'Profieloppervlak', eenheid: 'mm²', gegeven: [], digits: 1,
      kies: (rng, p) => ({...p, profiel: 'Rond'}),
      vraag: () => 'Het ronde profiel heeft een diameter van 25 mm. Bereken het oppervlak van de doorsnede.',
      formule: {juist: 'A = π × d² ÷ 4', fout: [['A = π × d', 'Dat is de omtrek, niet het oppervlak.'], ['A = d²', 'Dat is het oppervlak van een vierkant met zijde d.']]},
      bereken: () => Math.PI * 25 ** 2 / 4,
      invullen: () => 'A = π × 25² ÷ 4',
      fouten: [[() => Math.PI * 25 ** 2, 'Je vergeet te delen door 4.']]
    }],
    vragen: ['Kunststofextrusie', 'Metaalextrusie'].map(methode => ({
      id: `snelste-${methode}`, stap: 'voorspel', soort: 'voorspel', niveau: 0,
      maak: rng => {
        const debiet = kies(rng, [8, 12, 16, 20]);
        const v = profielen.map(profiel => [profiel, extrusie({methode, profiel, debiet}, 7).snelheid]);
        const [goed] = v.reduce((a, b) => b[1] > a[1] ? b : a);
        const opp = Object.fromEntries(profielen.map(p => [p, extrusie({methode, profiel: p, debiet}, 7).afmeting]));
        return {
          tag: 'voorspel en test', params: {methode, profiel: kies(rng, profielen.filter(p => p !== goed)), debiet},
          vraag: `${methode}: het debiet blijft ${debiet} cm³/s. Je wisselt alleen van profiel.`, groot: 'Bij welk profiel komt het materiaal het snelst uit de matrijs?',
          dek: ['Uitloopsnelheid'], na: {params: {methode, profiel: goed, debiet}, tekst: `Getest met het model: ${goed.toLowerCase()} geeft ${fmt(v.find(x => x[0] === goed)[1], 1)} mm/s.`, markeer: 'Uitloopsnelheid'},
          stappen: [keuzeStap('Voorspel', 'Kies het profiel.', goed, schud(rng, profielen.filter(p => p !== goed)).slice(0, 2).map(p => [p,
            `${p} heeft een doorsnede van ${fmt(opp[p], 0)} mm². Dat is groter dan bij ${goed.toLowerCase()} (${fmt(opp[goed], 0)} mm²), dus het materiaal komt langzamer.`]),
            {hint: 'Bij hetzelfde debiet geldt: hoe kleiner de doorsnede, hoe sneller het materiaal eruit komt.'})]
        };
      }
    }))
  },
  metaalgieten: {
    vragen: [
      ...[['Aluminium', 'Brons'], ['Zink', 'Aluminium'], ['Brons', 'Zink']].map(([a, b]) => ({
        id: `stollen-${a}-${b}`, stap: 'voorspel', soort: 'voorspel', niveau: 1,
        maak: rng => {
          const basis = {methode: 'Zandgieten', oververhitting: 65, ontluchting: 'Vrij', voeding: 'Aanwezig'};
          const vast = (mat, t) => gieten({...basis, materiaal: mat}, t).vast;
          const t = schud(rng, [4, 4.5, 5, 5.5]).find(t => Math.abs(vast(a, t) - vast(b, t)) >= 0.05);
          if (t === undefined) return null;
          const va = vast(a, t), vb = vast(b, t);
          const goed = va > vb ? a : b, fout = goed === a ? b : a;
          return {
            tag: 'voorspel en test', t, params: {...basis, materiaal: fout},
            vraag: `Je giet ${a.toLowerCase()} en ${b.toLowerCase()} in dezelfde zandvorm, beide 65 °C boven het smeltpunt. Je kijkt na ${fmt(t, 1)} s.`,
            groot: 'Welk metaal is dan het verst gestold?',
            dek: ['Vaste fractie'], na: {params: {...basis, materiaal: goed}, tekst: `Getest met het model: vaste fractie ${a.toLowerCase()} ${fmt(va * 100, 0)}% en ${b.toLowerCase()} ${fmt(vb * 100, 0)}%.`, markeer: 'Vaste fractie'},
            stappen: [keuzeStap('Voorspel', 'Kies het metaal.', goed, [[fout, `${fout} is minder ver gestold. Kijk naar het stoltraject: hoe groot is het temperatuurgebied tussen helemaal vloeibaar en helemaal vast?`], ['Allebei even ver', 'Elke legering heeft een eigen smelttraject. Ze stollen niet even snel.']],
              {hint: 'Een metaal stolt tussen de liquidus (begin) en de solidus (eind). Hoe snel koelt elk metaal door dat gebied?'})]
          };
        }
      })),
      ...['Vrij', 'Beperkt'].map(ontluchting => ({
        id: `gasbel-${ontluchting}`, stap: 'voorspel', soort: 'voorspel', niveau: 0,
        maak: rng => {
          const p = {methode: kies(rng, ['Zandgieten', 'Drukgieten']), materiaal: 'Aluminium', oververhitting: 65, ontluchting, voeding: 'Aanwezig'};
          const lucht = gieten(p, 9).lucht;
          const goed = lucht ? 'Er kan een gasbel in het product komen' : 'Geen gasbel: de lucht kan ontsnappen';
          return {
            tag: 'voorspel en test', t: 1, params: p,
            vraag: `De ontluchting van de vorm is <b>${ontluchting.toLowerCase()}</b>. Het metaal vult de vorm.`, groot: 'Wat verwacht je na het vullen?',
            dek: ['Gasbel'], na: {params: p, t: 9, tekst: `Getest met het model: gasbel ${lucht ? 'zichtbaar' : 'geen indicatie'}.`, markeer: 'Gasbel'},
            stappen: [keuzeStap('Voorspel', 'Kies wat er gebeurt.', goed, [
              [lucht ? 'Geen gasbel: de lucht kan ontsnappen' : 'Er kan een gasbel in het product komen', lucht ? 'Bij beperkte ontluchting kan de lucht in de vorm niet weg. Het metaal sluit hem in.' : 'Bij vrije ontluchting kan de lucht uit de vorm ontsnappen terwijl het metaal binnenkomt.'],
              ['Het metaal stolt niet', 'Lucht in de vorm houdt het stollen niet tegen. Het metaal koelt toch af.']],
              {hint: 'In de lege vorm zit lucht. Waar blijft die lucht als het metaal binnenstroomt?'})]
          };
        }
      })),
      {
        id: 'opkomer', stap: 'reken', soort: 'reken', niveau: 1,
        maak: rng => {
          const materiaal = kies(rng, ['Aluminium', 'Brons', 'Zink']);
          const p = {methode: 'Zandgieten', materiaal, oververhitting: 65, ontluchting: 'Vrij'};
          const zonder = gieten({...p, voeding: 'Afwezig'}, 13).krimp, met = gieten({...p, voeding: 'Aanwezig'}, 13).krimp;
          return {
            tag: 'reken in stappen', t: 13, params: {...p, voeding: 'Afwezig'},
            vraag: `${materiaal} zonder opkomer heeft een krimpindicatie van ${fmt(zonder, 2)}%. Een opkomer is een voorraadje vloeibaar metaal dat krimp bijvult. Met opkomer blijft in dit model 26% van de krimp over.`,
            groot: 'Krimpindicatie met opkomer?',
            dek: [], na: {params: {...p, voeding: 'Aanwezig'}, tekst: `Getest met het model: met opkomer ${fmt(met, 2)}%.`, markeer: 'Krimpindicatie'},
            stappen: [getalStap('Reken uit', 'Geef de krimpindicatie in %.', met, '%', {tol: 0.03, fouten: [{waarde: zonder * 0.74, tekst: 'Je rekent uit hoeveel krimp verdwijnt. De vraag is hoeveel er overblijft: 26%.'}, {waarde: zonder * 26, tekst: 'Reken 26% om naar 0,26 voordat je vermenigvuldigt.'}], hint: 'Vermenigvuldig de krimp zonder opkomer met 0,26.'})]
          };
        }
      }
    ]
  },
  walsen: {reken: [{
    id: 'reductie', doel: 'Reductie', eenheid: '%', gegeven: ['invoer', 'spleet'], digits: 1,
    vraag: () => 'Bereken de diktereductie: hoeveel procent dunner de plaat wordt.',
    formule: {juist: 'reductie = (h in − h uit) ÷ h in × 100%', fout: [['reductie = h uit ÷ h in × 100%', 'Dit is hoeveel dikte overblijft, niet hoeveel eraf gaat.'], ['reductie = (h in − h uit) ÷ h uit × 100%', 'Je deelt door de nieuwe dikte. Een reductie vergelijk je met de oude dikte.']]},
    bereken: g => 100 * (1 - g.spleet / g.invoer),
    geldig: g => g.spleet < g.invoer,
    invullen: g => `(${fmt(g.invoer, 0)} − ${fmt(g.spleet, 0)}) ÷ ${fmt(g.invoer, 0)} × 100%`,
    fouten: [[g => 100 * g.spleet / g.invoer, 'Dit is de dikte die overblijft. Trek die af van 100%.']]
  }]},
  'sla-sls': {vragen: procesSjablonen()},
  fdm: {},
  verbinden: verbindenOefenen
};
