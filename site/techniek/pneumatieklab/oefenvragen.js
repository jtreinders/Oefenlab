// Oefenen op het model voor Perslucht en pneumatiek (zie ../oefenen/LEESMIJ.md).
// Rekensjablonen gebruiken de meetwaarden; de eigen sjablonen gebruiken valve(), solve() en faults uit het model.
import {fmt, kies, schud, keuzeStap, getalStap, esc} from '../oefenen/motor.js';
import {valve, faults, diagnoseMotion, atmospheric} from './model.js';
import {solve, opdrachten} from './schakeling.js';
import {cylinderView} from './beeld.js';

// ---------- Ventielen: van de ene stand naar de andere ----------
const verbindingen = p => { const r = valve(p); return r.length ? r.map(x => x.join(' → ')).join(' · ') : 'Geen'; };
const alleVerbindingen = [...new Set(['2/2 (NC)', '3/2 (NC)', '5/2', '5/3 (gesloten midden)', 'Terugslag', 'Smoor-terugslag']
  .flatMap(type => ['A', 'B', 'Midden'].map(position => verbindingen({type, position, open: 60}))))];
const UITLEG = {
  '2/2 (NC)': 'NC betekent normaal gesloten: in rust (A) is er geen doorgang. Bediend (B) gaat 1 naar 2.',
  '3/2 (NC)': 'In rust (A) laat poort 2 lucht af via uitlaat 3. Bediend (B) gaat de voeding 1 naar 2.',
  '5/2': 'In stand A gaat 1 naar 2 en loopt 4 leeg via 5. In stand B gaat 1 naar 4 en loopt 2 leeg via 3.',
  '5/3 (gesloten midden)': 'In de middenstand zijn alle poorten dicht. In A en B werkt hij als een 5/2-ventiel.',
  'Terugslag': 'Een terugslagventiel laat lucht maar in één richting door: van 1 naar 2.',
  'Smoor-terugslag': 'Van 1 naar 2 gaat de lucht door de smoring. Van 2 naar 1 gaat ze vrij door de terugslag.'
};
const ventielSjablonen = [];
for (const [type, standen] of [['2/2 (NC)', ['A', 'B']], ['3/2 (NC)', ['A', 'B']], ['5/2', ['A', 'B']], ['5/3 (gesloten midden)', ['A', 'B', 'Midden']], ['Terugslag', ['A', 'B']], ['Smoor-terugslag', ['A', 'B']]]) {
  for (const naar of standen) {
    ventielSjablonen.push({
      id: `ventiel-${type}-${naar}`, stap: 'voorspel', soort: 'voorspel', niveau: type.startsWith('5/3') || type.startsWith('Smoor') ? 1 : 0,
      maak: rng => {
        const van = kies(rng, standen.filter(s => s !== naar));
        const voor = {type, position: van, open: 60}, na = {type, position: naar, open: 60};
        const goed = verbindingen(na), oud = verbindingen(voor);
        const ander = schud(rng, alleVerbindingen.filter(x => x !== goed && x !== oud))[0];
        const woord = type === 'Terugslag' || type === 'Smoor-terugslag' ? 'stroomrichting' : 'stand';
        const fouten = [[ander, `Deze verbindingen horen bij een ander ventiel. ${UITLEG[type]}`]];
        if (oud !== goed) fouten.unshift([oud, 'Dit zijn de verbindingen van de oude stand. Na het schakelen verandert de doorgang.']);
        else fouten.push([schud(rng, alleVerbindingen.filter(x => x !== goed && x !== ander))[0], `Kijk nog eens naar de poortnummers. ${UITLEG[type]}`]);
        return {
          tag: 'voorspel en test', params: voor,
          vraag: `Het ventiel <b>${esc(type)}</b> staat in ${woord} <b>${van}</b>. Je schakelt naar ${woord} <b>${naar}</b>.`,
          groot: 'Welke poorten zijn dan verbonden?',
          dek: [], na: {params: na, tekst: `Getest met het model: open verbindingen ${goed}.`, markeer: 'Open verbindingen'},
          stappen: [keuzeStap('Voorspel', 'Kies de open verbindingen na het schakelen.', goed, fouten,
            {hint: 'Poort 1 is de voeding. Poorten 2 en 4 gaan naar de cilinder. Poorten 3 en 5 zijn uitlaten.', goedTekst: UITLEG[type]})]
        };
      }
    });
  }
}

// ---------- Schakelingen: druk in de cilinderkamers volgens solve() ----------
const BREEDTE = 640;
function schema(parts, wires, drukken) {
  const n = parts.length, w = Math.min(104, (BREEDTE - 40) / n - 12);
  const x = i => 20 + (i + 0.5) * (BREEDTE - 40) / n;
  const poorten = (p, i) => (POORTEN[p.type] ?? []).map((naam, k, lijst) => ({naam, x: x(i) - w / 2 + w * (k + 1) / (lijst.length + 1), y: 190}));
  const posities = new Map(parts.flatMap((p, i) => poorten(p, i).map(q => [`${i}:${q.naam}`, q])));
  const regels = naam => naam.length > 10 ? naam.replace(/(ventiel|regelaar|meter|sensor|bron)$/, '-\n$1').split('\n') : [naam];
  return `<g class="oef-schema">
    ${wires.map(([a, b]) => { const p = posities.get(a), q = posities.get(b); if (!p || !q) return '';
      const diep = 230 + 18 * Math.abs(p.x - q.x) / 120;
      return `<path d="M${p.x} ${p.y} C${p.x} ${diep} ${q.x} ${diep} ${q.x} ${q.y}" fill="none" stroke="#105b83" stroke-width="3"/>`; }).join('')}
    ${parts.map((p, i) => `<rect x="${x(i) - w / 2}" y="110" width="${w}" height="80" rx="8" fill="#f3f8fc" stroke="#22354a" stroke-width="2"/>
      ${regels(p.type).map((r, k, l) => `<text x="${x(i)}" y="${142 - (l.length - 1) * 9 + k * 18}" text-anchor="middle" style="font-size:13px">${r}</text>`).join('')}
      ${p.type.endsWith('-ventiel') ? `<text x="${x(i)}" y="100" text-anchor="middle" style="font-size:13px">${p.on ? 'bediend' : 'in rust'}</text>` : ''}
      ${poorten(p, i).map(q => `<circle cx="${q.x}" cy="${q.y}" r="5" fill="#fff" stroke="#22354a" stroke-width="2"/><text x="${q.x}" y="${q.y - 10}" text-anchor="middle" style="font-size:12px">${q.naam}</text>
        ${drukken ? `<text x="${q.x}" y="${q.y + 24}" text-anchor="middle" style="font-size:13px;font-weight:700">${fmt(drukken.get(`${i}:${q.naam}`) ?? 0, 0)}</text>` : ''}`).join('')}`).join('')}
    ${drukken ? '<text x="320" y="300" text-anchor="middle" style="font-size:13px">Onder elke poort: de druk in bar overdruk</text>' : ''}
  </g>`;
}
const POORTEN = {Persluchtbron: ['1'], Drukregelaar: ['1', '2'], '3/2-ventiel': ['1', '2', '3'], '5/2-ventiel': ['1', '2', '3', '4', '5'],
  Cilinder: ['A', 'B'], Smoorventiel: ['1', '2'], Terugslagventiel: ['1', '2'], Drukmeter: ['P'], Eindstandsensor: []};
const kamers = (r, c) => { const a = (r.pressures.get(`${c}:A`) ?? 0) > 0, b = (r.pressures.get(`${c}:B`) ?? 0) > 0;
  return a && b ? 'Beide kamers' : a ? 'Alleen kamer A' : b ? 'Alleen kamer B' : 'Geen van beide'; };

const schakelSjablonen = opdrachten.flatMap(([opdracht, soorten, wires], e) => {
  const cil = soorten.indexOf('Cilinder');
  const ventiel = soorten.findIndex(s => s.endsWith('-ventiel'));
  const regelaar = soorten.includes('Drukregelaar');
  const onderdelen = on => soorten.map((type, i) => ({type, on: i === ventiel ? on : false}));
  return [{
    id: `kamer-${e}`, stap: 'voorspel', soort: 'voorspel', niveau: 0,
    maak: rng => {
      const on = ventiel >= 0 && rng() < 0.5;
      const parts = onderdelen(on), r = solve(parts, wires), goed = kamers(r, cil);
      const andere = ['Alleen kamer A', 'Alleen kamer B', 'Beide kamers', 'Geen van beide'].filter(x => x !== goed);
      const stand = ventiel < 0 ? '' : on ? ' Het ventiel is bediend.' : ' Het ventiel is in rust.';
      const fout = x => x === 'Beide kamers' ? 'Als beide kamers druk krijgen, duwt de lucht aan twee kanten. Een ventiel laat één kamer leeglopen via een uitlaat.'
        : x === 'Geen van beide' ? 'Volg de leiding vanaf poort 1 van de bron. Waar komt de lucht uit?'
          : `Volg de doorgang in het ventiel. ${ventiel >= 0 ? `In deze stand verbindt het ventiel ${valve({type: soorten[ventiel] === '3/2-ventiel' ? '3/2 (NC)' : '5/2', position: on ? 'B' : 'A'}).map(x => x.join('→')).join(' en ')}.` : ''}`;
      return {
        tag: 'voorspel en test', svg: schema(parts, wires),
        vraag: `Bouwopdracht: ${esc(opdracht)} De tekening laat de gebouwde schakeling zien.${stand}`, groot: 'Welke cilinderkamer staat onder druk?',
        na: {svg: schema(parts, wires, r.pressures), tekst: `Getest met het model: ${goed}. Onder elke poort staat nu de druk.`},
        stappen: [keuzeStap('Voorspel', 'Volg de lucht van de bron naar de cilinder.', goed, schud(rng, andere).slice(0, 2).map(x => [x, fout(x)]),
          {hint: 'Poort 1 is de voeding. Een ventiel in rust zit in stand A; bediend in stand B.'})]
      };
    }
  }, {
    id: `druk-${e}`, stap: 'reken', soort: 'reken', niveau: 0,
    maak: rng => {
      const on = ventiel >= 0 && rng() < 0.5;
      const parts = onderdelen(on), r = solve(parts, wires);
      const meter = soorten.indexOf('Drukmeter');
      const poort = meter >= 0 ? `${meter}:P` : `${cil}:A`;
      const naam = meter >= 0 ? 'de drukmeter' : 'kamer A van de cilinder';
      const p = r.pressures.get(poort) ?? 0;
      const fouten = [];
      if (regelaar && p > 0) fouten.push({waarde: 6, tekst: 'Je vergeet de drukregelaar. In dit model verlaagt hij de druk met 2 bar.'});
      if (p === 0) fouten.push({waarde: 6, tekst: 'Deze poort is niet met de bron verbonden. Ze is verbonden met een uitlaat en is dus drukloos.'});
      if (p > 0) fouten.push({waarde: 0, tekst: 'Volg de leiding nog eens. Er is wel een doorgang van de bron naar deze poort.'});
      return {
        tag: 'lees af in het model', svg: schema(parts, wires),
        vraag: `Bouwopdracht: ${esc(opdracht)}${ventiel < 0 ? '' : on ? ' Het ventiel is bediend.' : ' Het ventiel is in rust.'} De bron levert 6 bar overdruk.`,
        groot: `Druk bij ${naam}?`,
        na: {svg: schema(parts, wires, r.pressures), tekst: `Het model geeft ${fmt(p, 0)} bar bij ${naam}.`},
        stappen: [getalStap('Bepaal de druk', 'Geef de overdruk in bar.', p, 'bar', {tol: 0.05, fouten, hint: 'Een poort met een open weg naar een uitlaat is drukloos. Een drukregelaar verlaagt de druk.', goedTekst: `Bij ${naam} staat ${fmt(p, 0)} bar.`})]
      };
    }
  }];
});
schakelSjablonen.push({
  id: 'kortsluiting', stap: 'voorspel', soort: 'voorspel', niveau: 1,
  maak: rng => {
    const [, soorten, wires] = opdrachten[3];
    const parts = soorten.map(type => ({type, on: false}));
    const fout = [...wires, ['0:1', '1:3']];
    const r = solve(parts, fout);
    const goed = r.short ? 'De lucht ontsnapt naar de omgeving: kortsluiting' : 'Er gebeurt niets bijzonders';
    return {
      tag: 'voorspel en test', svg: schema(parts, fout),
      vraag: 'Iemand sluit de bron ook aan op uitlaatpoort 3 van het 5/2-ventiel.', groot: 'Wat gebeurt er?',
      na: {svg: schema(parts, fout, r.pressures), tekst: r.short ? 'Getest met het model: de bron is verbonden met een uitlaat. De druk valt weg.' : 'Getest met het model: geen kortsluiting.'},
      stappen: [keuzeStap('Voorspel', 'Kies wat het model laat zien.', goed, [
        ['Kamer B krijgt extra druk', 'Uitlaat 3 is open naar de buitenlucht. Lucht die daar binnenkomt, gaat meteen naar buiten.'],
        ['De cilinder schuift sneller uit', 'Er gaat lucht verloren via de uitlaat. Daardoor wordt het juist slechter.']],
        {hint: 'Poorten 3 en 5 zijn open naar de buitenlucht.'})]
    };
  }
});

// ---------- Storingen: oorzaak kiezen uit metingen ----------
const SENSOREN = ['Toevoerdruk', 'Kamerdruk', 'Luchtvraag', 'Cilinderpositie', 'Sensorsignaal'];
const EENHEDEN = [' bar', ' bar', ' L/min', '', ''];
const meetregel = (f, i) => `${SENSOREN[i]} ${typeof f.meters[i] === 'number' ? fmt(f.meters[i], 1) : f.meters[i]}${EENHEDEN[i]}`;
const diagParams = {type: 'Dubbelwerkend', direction: 'Uitschuiven', pressure: 6, d: 50, load: 150, q: 90, stroke: 270};
const cilinderBeeld = (i, eind) => {
  const {position, speed} = eind ? diagnoseMotion(i, 8.5, diagParams.stroke) : {position: 0, speed: 0};
  return cylinderView({...diagParams, pressure: eind ? faults[i].meters[1] : 0}, {position, extend: true, speed, net: 1}, 0, {flow: false, overlay: 'Geen'});
};
const kamerKlasse = p => p >= 5 ? 'Bijna volle druk (5 tot 6 bar)' : p >= 2 ? 'Ongeveer halve druk (2 tot 5 bar)' : 'Lage druk (onder 2 bar)';
const diagnoseSjablonen = faults.flatMap((f, i) => [{
  id: `oorzaak-${i}`, stap: 'voorspel', soort: 'diagnose', niveau: 0,
  maak: rng => {
    const anderen = schud(rng, faults.filter(g => g !== f)).slice(0, 2);
    const verschil = g => { const k = g.meters.findIndex((m, j) => m !== f.meters[j]); return `Bij "${g.cause.toLowerCase()}" meet je ${meetregel(g, k).toLowerCase()}, maar hier is het ${meetregel(f, k).toLowerCase()}.`; };
    return {
      tag: 'storing zoeken', svg: cilinderBeeld(i, true),
      vraag: `Uitschuifproef. Je meet: ${f.meters.map((_, k) => meetregel(f, k)).join(' · ')}.`, groot: 'Welke oorzaak past?',
      na: {tekst: `De metingen passen bij: ${f.cause.toLowerCase()}.`},
      stappen: [keuzeStap('Kies de oorzaak', 'Vergelijk de metingen. Welke oorzaak verklaart ze allemaal?', f.cause, anderen.map(g => [g.cause, verschil(g)]),
        {hint: 'Begin bij de bron: is de toevoerdruk goed? Kijk dan naar de kamerdruk, de beweging en de sensor.'})]
    };
  }
}, {
  id: `kamerdruk-${i}`, stap: 'voorspel', soort: 'diagnose', niveau: 1,
  maak: rng => {
    const goed = kamerKlasse(f.meters[1]);
    const opties = ['Bijna volle druk (5 tot 6 bar)', 'Ongeveer halve druk (2 tot 5 bar)', 'Lage druk (onder 2 bar)'].filter(x => x !== goed);
    const voorbeeld = x => faults.find(g => kamerKlasse(g.meters[1]) === x);
    return {
      tag: 'voorspel en test', svg: cilinderBeeld(i, false),
      vraag: `De storing is: <b>${esc(f.cause.toLowerCase())}</b>. Je start de uitschuifproef.`, groot: 'Wat meet je aan de kamerdruk?',
      na: {svg: cilinderBeeld(i, true), tekst: `Getest met het model: kamerdruk ${fmt(f.meters[1], 1)} bar, positie ${String(f.meters[3]).toLowerCase()}.`},
      stappen: [keuzeStap('Voorspel', 'Denk na waar de lucht blijft bij deze storing.', goed, opties.map(x => [x, `Dat past beter bij "${voorbeeld(x).cause.toLowerCase()}".`]),
        {hint: 'Lekt er lucht weg, komt er geen lucht door, of zit de cilinder vast terwijl de lucht wel aankomt?'})]
    };
  }
}]);

export const oefenvragen = {
  compressor: {
    reken: [{
      id: 'absoluut', doel: 'Absolute druk', eenheid: 'bar', gegeven: ['pressure'], digits: 2, absTol: 0.03,
      kies: (rng, p) => ({...p, pressure: Math.max(1, p.pressure)}),
      vraag: () => 'Een manometer meet overdruk: de druk boven de buitenlucht. Bereken de absolute druk. De buitenlucht is 1,01 bar.',
      formule: {juist: 'p absoluut = p overdruk + p buitenlucht', fout: [
        ['p absoluut = p overdruk − p buitenlucht', 'De absolute druk is altijd hoger dan de overdruk. Je moet de buitenlucht erbij tellen.'],
        ['p absoluut = p overdruk × p buitenlucht', 'Drukken tel je op. Vermenigvuldigen geeft een verkeerde eenheid (bar²).']]},
      bereken: g => g.pressure + atmospheric,
      invullen: g => `p = ${fmt(g.pressure, 1)} bar + 1,01 bar`,
      fouten: [[g => g.pressure - atmospheric, 'Je trekt de buitenlucht eraf. Tel hem juist op.']]
    }]
  },
  persluchtbehandeling: {
    reken: [{
      id: 'vraag', doel: 'Totale vraag', eenheid: 'L/min', gegeven: ['use', 'leak'], digits: 0, absTol: 0.6,
      vraag: () => 'Lekkage kost ook lucht. Bereken hoeveel vrije lucht de compressor in totaal moet leveren.',
      formule: {juist: 'Q totaal = Q verbruik + Q lek', fout: [
        ['Q totaal = Q verbruik − Q lek', 'Het lek komt erbij: die lucht moet de compressor ook maken.'],
        ['Q totaal = Q verbruik', 'Je vergeet het lek. Een lek kost de hele dag lucht.']]},
      bereken: g => g.use + g.leak,
      invullen: g => `Q = ${fmt(g.use, 0)} + ${fmt(g.leak, 0)} L/min`,
      fouten: [[g => g.use - g.leak, 'Je trekt het lek af. Tel het juist op.'], [g => g.use, 'Je vergeet het lek.']]
    }]
  },
  cilinders: {
    reken: [{
      id: 'oppervlak', doel: 'Zuigeroppervlak', eenheid: 'cm²', gegeven: ['d'], digits: 2,
      vraag: () => 'Bereken het oppervlak van de zuiger. Reken de diameter eerst om naar cm.',
      formule: {juist: 'A = π × d² ÷ 4', fout: [
        ['A = π × d', 'Dat is de omtrek van de zuiger, niet het oppervlak.'],
        ['A = π × d²', 'Je gebruikt de diameter in de formule voor de straal. Deel door 4, of gebruik r = d ÷ 2.']]},
      bereken: g => Math.PI * (g.d / 10) ** 2 / 4,
      invullen: g => `A = π × ${fmt(g.d / 10, 1)}² ÷ 4`,
      fouten: [[g => Math.PI * g.d ** 2 / 4, 'Dit is in mm². Reken de diameter eerst om naar cm (÷ 10).'], [g => Math.PI * (g.d / 10) ** 2, 'Je vergeet te delen door 4.']]
    }, {
      id: 'kracht', doel: 'Beschikbare kracht', eenheid: 'N', gegeven: ['pressure', 'Zuigeroppervlak'], digits: 0, niveau: 0,
      kies: (rng, p) => ({...p, type: 'Dubbelwerkend', direction: 'Uitschuiven', pressure: Math.max(2, p.pressure)}),
      vraag: () => 'De cilinder schuift uit. Bereken de kracht van de lucht op de zuiger. Eén bar op één cm² geeft 10 N.',
      formule: {juist: 'F = p × A', fout: [
        ['F = p ÷ A', 'Een grotere zuiger geeft juist meer kracht bij dezelfde druk.'],
        ['F = A ÷ p', 'Meer druk geeft meer kracht, niet minder.']]},
      bereken: g => 10 * g.pressure * g.Zuigeroppervlak,
      invullen: g => `F = ${fmt(g.pressure, 1)} bar × ${fmt(g.Zuigeroppervlak, 2)} cm² × 10 N`,
      fouten: [[g => g.pressure * g.Zuigeroppervlak, 'Je vergeet de factor 10: 1 bar op 1 cm² is 10 N.']]
    }, {
      id: 'reserve', doel: 'Netto krachtreserve', eenheid: 'N', gegeven: ['Beschikbare kracht', 'load'], digits: 0, niveau: 1, absTol: 1,
      kies: (rng, p) => ({...p, type: 'Dubbelwerkend', direction: 'Uitschuiven'}),
      vraag: () => 'Bereken hoeveel kracht er overblijft als de cilinder de belasting moet verplaatsen.',
      formule: {juist: 'F reserve = F cilinder − F belasting', fout: [
        ['F reserve = F cilinder + F belasting', 'De belasting werkt tegen. Die trek je eraf.'],
        ['F reserve = F belasting − F cilinder', 'Dan is de reserve negatief als de cilinder sterk genoeg is. Begin met de cilinderkracht.']]},
      bereken: g => g['Beschikbare kracht'] - g.load,
      invullen: g => `F = ${fmt(g['Beschikbare kracht'], 0)} N − ${fmt(g.load, 0)} N`
    }]
  },
  ventielen: {vragen: ventielSjablonen},
  vacuum: {
    reken: [{
      id: 'modelgrens', doel: 'Modelgrens met factor 2', eenheid: 'N', gegeven: ['Theoretische houdkracht'], digits: 1,
      kies: (_, p) => ({...p, action: "Grijp"}),
      vraag: () => 'In deze proef rekent het model met de helft van de theoretische houdkracht. Bereken de modelgrens.',
      formule: {juist: 'Fgrens = F ÷ 2', fout: [
        ['Fgrens = F × 2', 'De grens is kleiner dan de houdkracht.'],
        ['Fgrens = F − 2', 'De factor is een verhouding, geen aantal newton.']]},
      geldig: g => g['Theoretische houdkracht'] > 0,
      bereken: g => g['Theoretische houdkracht'] / 2,
      invullen: g => fmt(g['Theoretische houdkracht'], 1) + ' N ÷ 2'
    }, {
      id: 'houdkracht', doel: 'Theoretische houdkracht', eenheid: 'N', gegeven: ['Drukverschil', 'd'], digits: 0,
      kies: (_, p) => ({...p, action: "Grijp"}),
      vraag: () => 'De buitenlucht drukt het voorwerp tegen de zuignap. Bereken de theoretische houdkracht.',
      formule: {juist: 'F = Δp × A', fout: [
        ['F = Δp ÷ A', 'Een grotere zuignap houdt juist meer vast.'],
        ['F = p nap × A', 'Het gaat om het drukverschil met de buitenlucht, niet om de druk in de nap zelf.']]},
      bereken: g => g.Drukverschil * 1000 * Math.PI * (g.d / 2000) ** 2,
      geldig: g => g.Drukverschil > 0,
      invullen: g => `F = ${fmt(g.Drukverschil * 1000, 0)} Pa × π × (${fmt(g.d / 2000, 3)} m)²`,
      fouten: [[g => g.Drukverschil * Math.PI * (g.d / 2000) ** 2, 'Je bent vergeten kPa om te rekenen naar Pa (× 1000).']],
      tol: 0.02
    }]
  },
  schakelingen: {vragen: schakelSjablonen, beeld: () => schema(opdrachten[3][1].map(type => ({type, on: false})), opdrachten[3][2])},
  diagnose: {vragen: diagnoseSjablonen, beeld: () => cilinderBeeld(0, false)}
};
