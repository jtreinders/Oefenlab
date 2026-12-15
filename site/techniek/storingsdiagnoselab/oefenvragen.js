// Oefenen op het model voor Storingzoeken (zie ../oefenen/LEESMIJ.md).
// Alle vragen komen uit de casussen in scenarios.js: de meetwaarden, de normale waarden en welke
// oorzaak bij welke meting past. Zo is elk antwoord en elke denkfout met het model te controleren.
import {STAPPEN, keuzeStap, schud, kies, fmt as f, esc} from '../oefenen/motor.js';

// De leerpadstappen heten hier naar wat een storingzoeker doet. Dit verandert alleen de teksten
// op deze pagina; de motor zelf blijft gelijk (zie de PR-tekst voor een voorstel om dit in de motor op te nemen).
export function storingStappen() {
  const zet = (id, titel, zin, voorbeeld) => Object.assign(STAPPEN.find(s => s.id === id), {titel, zin, voorbeeld});
  zet('kijk', 'Ken de normale waarden', 'Voorspel wat de meter aangeeft als de installatie goed werkt. Dan herken je straks een afwijking.', 'Wat meet je over een gesloten schakelaar?');
  zet('voorspel', 'Kies een slim meetpunt', 'Je hebt twee vermoedens. Kies de meting die ze van elkaar onderscheidt.', 'Is het de schakelaar of het relais? Waar meet je?');
  zet('mix', 'Alles door elkaar', 'Normale waarden, meetpunten en casussen gemengd.', 'Voorspel, kies een meetpunt en los de casus op.');
  zet('reken', 'Casussen oplossen', 'Je krijgt een klacht en metingen. Kies de oorzaak en controleer het herstel.', 'De lamp blijft uit. Over de heendraad staat 24 V.');
}

export const waarde = (v, punt) => (typeof v === 'number' ? f(v, 2) : String(v)) + (punt.unit ? ' ' + punt.unit : '');
const anders = (a, b) => !Object.is(a, b);
const de = t => t.charAt(0).toLowerCase() + t.slice(1);

// Punten waar deze casus afwijkt van normaal.
const afwijkend = (sys, c) => sys.points.filter(p => anders(c.values[p.id], sys.normal[p.id]));
// Kies meetpunten tot alleen deze casus nog past bij de metingen.
export function bewijs(sys, c) {
  const getoond = c.evidence.filter(id => sys.points.some(p => p.id === id));
  const past = () => sys.cases.filter(k => getoond.every(id => Object.is(k.values[id], c.values[id])));
  while (past().length > 1) {
    const rest = sys.points.filter(p => !getoond.includes(p.id));
    let beste = null, minst = Infinity;
    for (const p of rest) {
      const n = past().filter(k => Object.is(k.values[p.id], c.values[p.id])).length;
      if (n < minst) { minst = n; beste = p; }
    }
    if (!beste || minst >= past().length) break;
    getoond.push(beste.id);
  }
  return {getoond, uniek: past().length === 1};
}
// Waarom past een andere oorzaak niet bij de metingen?
function conflict(sys, c, ander, getoond) {
  const id = getoond.find(i => anders(ander.values[i], c.values[i]));
  const p = sys.points.find(x => x.id === id);
  return p ? `Bij ${de(p.label)} zou je dan ${waarde(ander.values[id], p)} meten. Jij meet ${waarde(c.values[id], p)}.` : '';
}

// 1. Ken de normale waarden (per meetpunt).
function normaalVraag(sys, punt) {
  return {
    id: 'normaal-' + punt.id, stap: 'kijk', niveau: 0, tag: 'normaal of afwijkend',
    maak: (rng) => {
      const goed = waarde(sys.normal[punt.id], punt);
      const n = sys.normal[punt.id];
      const duidelijk = v => typeof v !== 'number' || typeof n !== 'number' || Math.abs(v - n) >= .3 * Math.max(Math.abs(n), .5);
      const waarden = sys.cases.map(c => c.values[punt.id]).filter(v => anders(v, n));
      const fout = [...new Set([...waarden.filter(duidelijk), ...waarden].map(v => waarde(v, punt)))].filter(t => t !== goed);
      if (fout.length < 1) return null;
      return {
        vraag: `De installatie werkt goed. Je meet bij <b>${esc(punt.label)}</b> (meetstand: ${esc(punt.mode)}).`, groot: 'Wat geeft de meter aan?',
        params: {casus: null, meet: [punt.id]}, dek: [punt.label],
        na: {params: {casus: null, meet: [punt.id]}, tekst: `Normaal meet je hier ${goed}. Wijkt een meting hiervan af, dan heb je een aanwijzing.`, markeer: punt.label},
        stappen: [keuzeStap('Voorspel', 'Kies wat je verwacht als alles goed werkt.', goed,
          fout.slice(0, 2).map(t => [t, 'Deze waarde meet je alleen bij een storing. Bedenk wat er op dit meetpunt gebeurt als alles goed werkt.']),
          {hint: 'Volg de installatie van begin tot eind. Wat moet hier gebeuren als alles werkt?', goedTekst: `Dit is de normale waarde.`})]
      };
    }
  };
}

// 2. Kies een slim meetpunt (per casus: onderscheid met een andere oorzaak).
function meetpuntVraag(sys, c) {
  return {
    id: 'meetpunt-' + c.id, stap: 'voorspel', niveau: c.difficulty > 1 ? 1 : 0, tag: 'methode',
    maak: (rng) => {
      const kandidaten = schud(rng, sys.cases.filter(k => k !== c));
      const ander = kandidaten.find(k => k.complaint === c.complaint && sys.points.some(p => anders(k.values[p.id], c.values[p.id]))) ??
        kandidaten.find(k => sys.points.some(p => anders(k.values[p.id], c.values[p.id])));
      if (!ander) return null;
      const scheidt = sys.points.filter(p => anders(ander.values[p.id], c.values[p.id]));
      const gelijk = sys.points.filter(p => !anders(ander.values[p.id], c.values[p.id]));
      if (gelijk.length < 2) return null;
      const goed = scheidt.find(p => c.evidence.includes(p.id)) ?? scheidt[0];
      const [a, b] = schud(rng, [c, ander]);
      return {
        vraag: `Klacht: <b>${esc(c.complaint)}</b> Je hebt twee vermoedens: <b>${esc(de(a.cause))}</b> of <b>${esc(de(b.cause))}</b>.`,
        groot: 'Waar meet je om ze te onderscheiden?', params: {casus: c.id, meet: []}, dek: [],
        na: {params: {casus: c.id, meet: [goed.id]}, tekst: `Bij ${de(goed.label)} meet je bij ${de(c.cause)} ${waarde(c.values[goed.id], goed)} en bij ${de(ander.cause)} ${waarde(ander.values[goed.id], goed)}. Die meting beslist dus.`, markeer: goed.label},
        stappen: [keuzeStap('Kies het meetpunt', 'Kies één meetpunt.', goed.label,
          schud(rng, gelijk).slice(0, 2).map(p => [p.label, `Bij ${de(p.label)} meet je bij beide vermoedens ${waarde(c.values[p.id], p)}. Dan weet je nog niet welke het is.`]),
          {hint: 'Bedenk bij elk meetpunt: zou ik bij beide vermoedens hetzelfde meten? Zo ja, dan helpt die meting niet.', goedTekst: 'Deze meting geeft bij de twee vermoedens een ander resultaat.'})]
      };
    }
  };
}

// 3. Casus oplossen: metingen lezen, oorzaak kiezen, herstel controleren.
function casusVraag(sys, c) {
  return {
    id: 'casus-' + c.id, stap: 'reken', soort: 'casus', niveau: c.difficulty > 1 ? 1 : 0, tag: 'casus',
    maak: (rng) => {
      const {getoond, uniek} = bewijs(sys, c);
      if (!uniek) return null;
      const fout = schud(rng, sys.cases.filter(k => k !== c && getoond.some(i => anders(k.values[i], c.values[i]))));
      if (fout.length < 2) return null;
      const stappen = [];
      const eerste = sys.points.find(p => p.id === getoond.find(i => anders(c.values[i], sys.normal[i])));
      const stil = afwijkend(sys, c).length < sys.points.length ? sys.points.filter(p => !anders(c.values[p.id], sys.normal[p.id])) : [];
      const tonen = [...getoond];
      if (eerste && stil.length) {
        const p2 = kies(rng, stil);
        if (!tonen.includes(p2.id)) tonen.splice(Math.floor(rng() * (tonen.length + 1)), 0, p2.id);
        stappen.push(keuzeStap('Vergelijk met normaal', 'Welke meting wijkt af van de normale waarde?', eerste.label,
          [[p2.label, `Bij ${de(p2.label)} meet je ${waarde(c.values[p2.id], p2)}. Dat is normaal. Kijk in het meetlogboek naar de kolom Normaal.`]],
          {minHulp: 2, hint: 'Leg elke meting naast de normale waarde.', goedTekst: `Bij ${de(eerste.label)} meet je ${waarde(c.values[eerste.id], eerste)} in plaats van ${waarde(sys.normal[eerste.id], eerste)}.`}));
      }
      stappen.push(keuzeStap('Kies de oorzaak', 'Welke oorzaak past bij álle metingen?', c.cause,
        fout.slice(0, 2).map(k => [k.cause, conflict(sys, c, k, getoond) + ' Deze oorzaak past dus niet.']),
        {hint: 'Streep oorzaken weg: past de oorzaak bij elke meting in het logboek?', goedTekst: c.feedback}));
      const terug = sys.points.find(p => p.id === getoond.find(i => anders(c.values[i], sys.normal[i]))) ?? sys.points.find(p => p.id === getoond[0]);
      const nutteloos = stil.find(p => p !== terug);
      if (terug && nutteloos) {
        stappen.push(keuzeStap('Controleer het herstel', `Je voert uit: ${de(c.repair)} Hoe laat je zien dat het herstel werkt?`, `Opnieuw meten bij ${de(terug.label)}`,
          [[`Meten bij ${de(nutteloos.label)}`, `Bij ${de(nutteloos.label)} was de meting al normaal. Die meting laat niet zien dat het herstel iets verandert.`],
            ['Niet meten: de klacht is vast weg', 'Zonder meting weet je het niet zeker. Meet opnieuw waar de storing zichtbaar was.']],
          {hint: 'Waar zag je de storing het duidelijkst?', goedTekst: `Na het herstel hoort bij ${de(terug.label)} weer ${waarde(sys.normal[terug.id], terug)} te staan.`}));
      }
      const regels = tonen.map(i => { const p = sys.points.find(x => x.id === i); return `${p.label}: ${waarde(c.values[i], p)} (normaal ${waarde(sys.normal[i], p)})`; });
      return {
        vraag: `Klacht: <b>${esc(c.complaint)}</b><br><span class="small">Metingen: ${regels.map(esc).join(' · ')}</span>`,
        groot: 'Wat is de oorzaak?', params: {casus: c.id, meet: tonen}, dek: [],
        na: {params: {casus: c.id, meet: tonen, hersteld: true}, tekst: `${c.feedback} Herstel: ${de(c.repair)}`},
        stappen
      };
    }
  };
}

export function oefenvragenVoor(sys) {
  return {
    inputs: [],
    oefenen: {tijd: 0, vragen: [...sys.points.map(p => normaalVraag(sys, p)), ...sys.cases.map(c => meetpuntVraag(sys, c)), ...sys.cases.map(c => casusVraag(sys, c))]}
  };
}
