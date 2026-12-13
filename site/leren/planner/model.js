const DAG = 86400000;
export const MAX_DAGEN = 366;
export const MAX_DOELEN = 60;
export const legePlanning = () => ({ versie: 1, tijd: [20, 20, 20, 20, 20, 0, 0], doelen: [], taken: [] });

export function dag(iso) {
  if (typeof iso !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return NaN;
  const ms = Date.parse(iso + 'T00:00:00Z');
  return Number.isFinite(ms) && new Date(ms).toISOString().slice(0, 10) === iso ? ms / DAG : NaN;
}
export const datum = nr => new Date(nr * DAG).toISOString().slice(0, 10);
export function vandaag() {
  const d = new Date();
  return datum(Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / DAG));
}
const geheel = (n, van, tot) => Number.isInteger(n) && n >= van && n <= tot;
const idGeldig = s => typeof s === 'string' && /^[a-z0-9-]{1,60}$/.test(s);
const werkvormen = ['Werk een voorbeeld uit', 'Haal de kern op uit je hoofd', 'Oefen zonder hulp', 'Maak een gemengde oefentoets'];

export function leesPlanning(bron, labs) {
  const fout = () => { throw new Error('Dit bestand bevat geen geldige studieplanning.'); };
  if (bron?.versie !== 1 || !Array.isArray(bron.tijd) || bron.tijd.length !== 7 ||
      !bron.tijd.every(n => geheel(n, 0, 240)) || !Array.isArray(bron.doelen) ||
      bron.doelen.length > MAX_DOELEN || !Array.isArray(bron.taken) ||
      bron.taken.length > MAX_DOELEN * 4) fout();
  const ids = new Map();
  const doelen = bron.doelen.map(d => {
    if (!idGeldig(d?.id) || ids.has(d.id) || typeof d.titel !== 'string' || !d.titel.trim() ||
        d.titel.length > 150 || !Number.isFinite(dag(d.toets)) ||
        !geheel(d.minuten, 5, 120) || !geheel(d.herhalingen, 1, 4) ||
        typeof d.lab !== 'string' || (d.lab && !labs.has(d.lab))) fout();
    const doel = { id: d.id, titel: d.titel.trim(), toets: d.toets, minuten: d.minuten, herhalingen: d.herhalingen, lab: d.lab };
    ids.set(d.id, doel);
    return doel;
  });
  const uniekeTaken = new Set();
  const doelDagen = new Set();
  const taken = bron.taken.map(t => {
    const doel = ids.get(t?.doel);
    const sleutel = t?.doel + '/' + t?.ronde;
    const dagsleutel = t?.doel + '/' + t?.datum;
    if (!doel || uniekeTaken.has(sleutel) || doelDagen.has(dagsleutel) || !geheel(t.ronde, 1, 4) ||
        !Number.isFinite(dag(t.datum)) || !geheel(t.minuten, 5, 120) || typeof t.klaar !== 'boolean' ||
        (!t.klaar && (t.datum >= doel.toets || t.ronde > doel.herhalingen))) fout();
    uniekeTaken.add(sleutel);
    doelDagen.add(dagsleutel);
    return { doel: doel.id, ronde: t.ronde, datum: t.datum, minuten: t.minuten, klaar: t.klaar };
  });
  return { versie: 1, tijd: [...bron.tijd], doelen, taken };
}

export const werkvorm = ronde => werkvormen[ronde - 1];

export function verdeel(planning, nu) {
  const begin = dag(nu);
  const taken = planning.taken.filter(t => t.klaar);
  const gebruikt = new Map();
  const gemist = [];
  const weekdag = nr => ((nr + 3) % 7 + 7) % 7;
  const voegToe = taak => {
    taken.push(taak);
    const nr = dag(taak.datum);
    gebruikt.set(nr, (gebruikt.get(nr) || 0) + taak.minuten);
  };
  taken.forEach(t => {
    const nr = dag(t.datum);
    gebruikt.set(nr, (gebruikt.get(nr) || 0) + t.minuten);
  });
  const doelen = planning.doelen.slice().sort((a, b) => a.toets.localeCompare(b.toets) || b.minuten - a.minuten);
  const rijen = doelen.map(d => {
    const gedaan = taken.filter(t => t.doel === d.id);
    const eind = Math.min(dag(d.toets), begin + MAX_DAGEN);
    const bezet = new Set(gedaan.map(t => dag(t.datum)));
    const vanaf = Math.max(begin, ...gedaan.map(t => dag(t.datum) + 1));
    const ronden = Array.from({ length: d.herhalingen }, (_, i) => i + 1).filter(n => !gedaan.some(t => t.ronde === n));
    return { d, eind, bezet, vanaf, ronden };
  });
  // Plan eerst één sessie per doel, daarna pas herhalingen.
  for (let i = 0; i < werkvormen.length; i++) {
    for (const rij of rijen) {
      const { d, eind, bezet, ronden } = rij;
      if (i >= ronden.length) continue;
      const kandidaten = [];
      for (let nr = rij.vanaf; nr < eind; nr++) {
        if (!bezet.has(nr) && planning.tijd[weekdag(nr)] - (gebruikt.get(nr) || 0) >= d.minuten) kandidaten.push(nr);
      }
      if (!kandidaten.length) {
        gemist.push({ doel: d.id, ronde: ronden[i] });
        continue;
      }
      const gewensteAfstand = i === 0 ? 0 : Math.min(i * 2 - 1, Math.floor((eind - rij.vanaf) / (ronden.length - i)));
      const uitersteIndex = Math.max(0, kandidaten.length - (ronden.length - i));
      const beste = kandidaten.slice(0, uitersteIndex + 1).find(nr => nr >= rij.vanaf + gewensteAfstand) ?? kandidaten[uitersteIndex];
      voegToe({ doel: d.id, ronde: ronden[i], datum: datum(beste), minuten: d.minuten, klaar: false });
      bezet.add(beste);
      rij.vanaf = beste + 1;
    }
  }
  taken.sort((a, b) => a.datum.localeCompare(b.datum) || a.doel.localeCompare(b.doel));
  return { taken, gemist };
}
