export const RTTI = Object.freeze({ R: 'Reproductie', T1: 'Bekend toepassen', T2: 'Nieuw toepassen', I: 'Inzicht' });
export const OBIT = Object.freeze({ O: 'Onthouden', B: 'Begrijpen', I: 'Integreren', T: 'Toepassen' });
export const MOEILIJK = Object.freeze({ 0: 'Onbekend', 1: 'Basis', 2: 'Oefenen', 3: 'Uitdaging' });
export const MAX_VRAGEN = 2500;
const tekst = (v, max, leeg = false) => typeof v === 'string' && v.length <= max && (leeg || Boolean(v.trim()));
const getal = (v, min, max) => Number.isInteger(v) && v >= min && v <= max;
const label = (v, woorden) => typeof v === 'string' && (!v || Object.hasOwn(woorden, v));
const sleutel = v => tekst(v, 120) && /^[a-zA-Z0-9._:/-]+$/.test(v);
export const leegWerkblad = () => ({
  formaat: 'oefenlab-toetsmatrijs', versie: 1, titel: 'Mijn toets', obit: false,
  vragen: [], gekozen: [], doelen: []
});
export const nieuwId = () => globalThis.crypto?.randomUUID?.() || Date.now().toString(36) + Math.random().toString(36).slice(2);
export const familieSleutel = v => v.familie || v.id;
export function leesVraag(v) {
  const fout = naam => { throw new Error('Ongeldige vraag' + (v?.id ? ' ' + v.id : '') + ' bij ' + naam + '.'); };
  if (!sleutel(v?.id) || !sleutel(v.familie) || !tekst(v.leerdoel, 210) ||
    !['mc', 'open'].includes(v.type) || !tekst(v.vraag, 4000) || !tekst(v.context, 8000, true) ||
    !getal(v.punten, 1, 50) || !getal(v.moeilijkheid, 0, 3) || !label(v.rtti, RTTI) ||
    !['bank', 'suggestie', 'docent', 'leeg'].includes(v.rttiBron) ||
    (v.rtti === '') !== (v.rttiBron === 'leeg') || !label(v.obit, OBIT) || !tekst(v.bron, 230) ||
    !Array.isArray(v.niveaus) || v.niveaus.length > 20 || !v.niveaus.every(n => tekst(n, 60)) ||
    !Array.isArray(v.jaren) || v.jaren.length > 20 || !v.jaren.every(n => getal(n, 1, 20))) fout('kenmerken');
  const schoon = { id: v.id, familie: v.familie, leerdoel: v.leerdoel.trim(), type: v.type,
    vraag: v.vraag.trim(), context: v.context.trim(), punten: v.punten, moeilijkheid: v.moeilijkheid,
    rtti: v.rtti, rttiBron: v.rttiBron, obit: v.obit, bron: v.bron.trim(), niveaus: [...new Set(v.niveaus)],
    jaren: [...new Set(v.jaren)] };
  if (v.type === 'mc') {
    if (!Array.isArray(v.opties) || !getal(v.opties.length, 2, 8) ||
        !v.opties.every(o => tekst(o, 500)) || !getal(v.juist, 0, v.opties.length - 1) ||
        new Set(v.opties.map(o => o.trim().toLocaleLowerCase('nl'))).size !== v.opties.length) fout('antwoordopties');
    Object.assign(schoon, { opties: v.opties.map(o => o.trim()), juist: v.juist });
  } else {
    if (!tekst(v.model, 5000) || !Array.isArray(v.criteria) || !v.criteria.length || v.criteria.length > 20 ||
        !v.criteria.every(c => Array.isArray(c) && c.length === 2 && tekst(c[0], 500) && getal(c[1], 1, 50)) ||
        v.criteria.reduce((n, c) => n + c[1], 0) !== v.punten) fout('antwoordmodel of puntenverdeling');
    Object.assign(schoon, { model: v.model.trim(), criteria: v.criteria.map(([c, p]) => [c.trim(), p]) });
  }
  return schoon;
}
export function leesWerkblad(data) {
  if (data?.formaat !== 'oefenlab-toetsmatrijs' || data.versie !== 1 || !tekst(data.titel, 150) ||
      typeof data.obit !== 'boolean' || !Array.isArray(data.vragen) || data.vragen.length > MAX_VRAGEN ||
      !Array.isArray(data.gekozen) || !Array.isArray(data.doelen) || data.doelen.length > 300)
    throw new Error('Onbekend formaat van het toetswerkblad.');
  const vragen = data.vragen.map(leesVraag);
  const perId = new Map(vragen.map(v => [v.id, v]));
  if (perId.size !== vragen.length || data.gekozen.length > vragen.length ||
      data.gekozen.some(id => !perId.has(id)) ||
      new Set(data.gekozen.map(id => familieSleutel(perId.get(id)))).size !== data.gekozen.length)
    throw new Error('De selectie bevat ontbrekende vragen of herhaalde vraagfamilies.');
  const doelen = data.doelen.map(d => {
    if (!tekst(d?.leerdoel, 210) || !getal(d.moeilijkheid, 0, 3) || !getal(d.aantal, 1, 50))
      throw new Error('Ongeldige doelverdeling in de toetsmatrijs.');
    return { leerdoel: d.leerdoel.trim(), moeilijkheid: d.moeilijkheid, aantal: d.aantal };
  });
  const uniekeDoelen = new Set(doelen.map(d => cel(d.leerdoel, d.moeilijkheid)));
  if (uniekeDoelen.size !== doelen.length) throw new Error('Dubbele doelverdeling in de toetsmatrijs.');
  return { formaat: data.formaat, versie: data.versie, titel: data.titel.trim(), obit: data.obit, vragen, gekozen: [...data.gekozen], doelen };
}
export function uitBank(bank, gewoon) {
  const leerdoelen = new Map(bank.leerdoelen.map(ld => [ld.id, gewoon(ld.t)]));
  const vragen = [];
  let overgeslagen = 0;
  for (const q of bank.vragen) {
    if (q.genereer || q.fig || !['mc', 'open'].includes(q.type)) { overgeslagen++; continue; }
    try {
      const model = gewoon(q.model);
      const p = q.p || 1;
      const rtti = Object.hasOwn(RTTI, q.rtti) ? q.rtti : q.type === 'open' || q.ctx ? 'T2' : 'R';
      vragen.push(leesVraag({
        id: bank.id + '/' + q.id, familie: bank.id + '/' + (q.familie || q.id),
        leerdoel: leerdoelen.get(q.ld), type: q.type, vraag: gewoon(q.q), context: gewoon(q.ctx),
        punten: p, moeilijkheid: Number(q.moeilijkheid) || 0,
        rtti, rttiBron: q.rtti === rtti ? 'bank' : 'suggestie', obit: q.obit || '',
        niveaus: q.niv || bank.niveaus || [], jaren: q.jaren || bank.jaren || [],
        bron: bank.titel + ' / ' + q.id,
        opties: q.opts?.map(gewoon), juist: q.a, model,
        criteria: q.punten?.map(([c, aantal]) => [gewoon(c), aantal]) || [[model, p]]
      }));
    } catch { overgeslagen++; }
  }
  return { vragen, overgeslagen };
}
const cel = (ld, m) => JSON.stringify([ld, m]);
export function matrijs(werkblad, pool = werkblad.vragen) {
  const gekozen = new Set(werkblad.gekozen);
  const cellen = new Map();
  const rij = (leerdoel, moeilijkheid) => {
    const id = cel(leerdoel, moeilijkheid);
    if (!cellen.has(id)) cellen.set(id, { leerdoel, moeilijkheid, doel: 0, gekozen: 0, punten: 0, families: new Set() });
    return cellen.get(id);
  };
  werkblad.doelen.forEach(d => { rij(d.leerdoel, d.moeilijkheid).doel = d.aantal; });
  pool.forEach(v => { rij(v.leerdoel, v.moeilijkheid).families.add(familieSleutel(v)); });
  werkblad.vragen.filter(v => gekozen.has(v.id)).forEach(v => {
    const c = rij(v.leerdoel, v.moeilijkheid);
    c.gekozen++;
    c.punten += v.punten;
  });
  return [...cellen.values()].sort((a, b) => a.leerdoel.localeCompare(b.leerdoel, 'nl') || a.moeilijkheid - b.moeilijkheid);
}
export function vulMatrijs(werkblad, pool) {
  const rijen = matrijs(werkblad, pool).filter(c => c.doel > c.gekozen)
    .sort((a, b) => a.families.size - b.families.size);
  const perId = new Map(werkblad.vragen.map(v => [v.id, v]));
  const gebruikt = new Set(werkblad.gekozen.map(id => familieSleutel(perId.get(id))));
  const match = new Map();
  const opties = Map.groupBy(pool, v => cel(v.leerdoel, v.moeilijkheid));
  // Een gedeelde familie mag naar een andere cel verhuizen als zo een
  // ontbrekende plaats gevuld kan worden.
  function plaats(plek, bezocht) {
    for (const v of plek.opties) {
      const fam = familieSleutel(v);
      if (gebruikt.has(fam) || bezocht.has(fam)) continue;
      bezocht.add(fam);
      const vorige = match.get(fam);
      if (!vorige || plaats(vorige.plek, bezocht)) {
        match.set(fam, { plek, id: v.id });
        return true;
      }
    }
    return false;
  }
  let gemist = 0;
  for (const r of rijen) {
    const plek = { opties: opties.get(cel(r.leerdoel, r.moeilijkheid)) || [] };
    for (let n = r.gekozen; n < r.doel; n++) if (!plaats(plek, new Set())) gemist++;
  }
  return { ids: [...match.values()].map(m => m.id), gemist };
}
export function controleer(werkblad, pool) {
  const geselecteerd = new Set(werkblad.gekozen);
  const vragen = werkblad.vragen.filter(v => geselecteerd.has(v.id));
  const resultaat = { aantal: vragen.length, punten: 0, rtti: {}, obit: {}, moeilijk: {}, onbeoordeeld: 0 };
  for (const v of vragen) {
    resultaat.punten += v.punten;
    if (v.rttiBron === 'suggestie' || !v.rtti) resultaat.onbeoordeeld++;
    for (const [veld, code] of [['rtti', v.rtti || 'Leeg'], ['obit', v.obit || 'Leeg'], ['moeilijk', v.moeilijkheid]]) {
      const regel = resultaat[veld][code] ||= { aantal: 0, punten: 0 };
      regel.aantal++;
      regel.punten += v.punten;
    }
  }
  resultaat.verschillen = matrijs(werkblad, pool).filter(c => c.doel && c.gekozen !== c.doel);
  resultaat.obitDekking = Object.keys(OBIT).filter(code => resultaat.obit[code]).length;
  return resultaat;
}
