/* =====================================================================
   niveaukeuze.js – havo of vwo op dezelfde pagina, vmbo op een eigen pagina.
   Voor Zintuigen, Zenuwstelsel, Zenuwcellen en Hormonen (LABSTIJL.md §4a).
     const NIV = kiesNiveau('zintuigen', { extra: '…', vmbo: true });   → 'havo' of 'vwo'
     kiesNiveau('evolutie', { lijst: [{ id: 'vmbo', … }, { id: 'havo', … }], vmbo: false })   andere niveaus op één pagina
     variant(PROCES.x, [[0, 'zin'], …], { 'oud label': 'nieuw label' })  → hetzelfde proces met andere woorden
     kiesStappen(REEKSEN, lijst, wat)                                     → stappen kiezen op hun vaste ID
   Vwo houdt zijn oude opslag (app_voortgang), havo krijgt een eigen (app_havo_voortgang).
   ===================================================================== */
import '../gedeeld/niveau.js';

const lees = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
export function kiesNiveau(app, { extra, vmbo = true, lijst } = {}) {
  const eigen = lijst || [{ id: 'havo', naam: 'havo' }, { id: 'vwo', naam: 'vwo', extra }], alle = vmbo ? [{ id: 'vmbo', naam: 'vmbo', pagina: 'vmbo.html' }, ...eigen] : eigen;
  /* Wie hier al oefende, deed dat op vwo: dat was toen het enige niveau. */
  const vorig = lees(`${app}_niveau`) || (!lijst && lees(`${app}_voortgang`) ? 'vwo' : null), NIV = Niveau.start(eigen, vorig);
  Niveau.paginas(alle, NIV, vorig); Niveau.regel(eigen, NIV);
  document.querySelectorAll('[data-niveau]').forEach(b => {
    b.setAttribute('aria-pressed', String(b.dataset.niveau === NIV));
    b.onclick = () => {
      const n = b.dataset.niveau; if (n === NIV) return;
      Niveau.bewaar(eigen, n); try { localStorage.setItem(`${app}_niveau`, n); } catch (e) { /* de link hieronder regelt het */ }
      const u = new URL(location.href); u.searchParams.set('niveau', n); u.hash = '';
      const tab = document.querySelector('nav.tabs [aria-selected="true"]')?.dataset.tab; tab && tab !== 'vrij' ? u.searchParams.set('tab', tab) : u.searchParams.delete('tab');
      location.href = u.href;
    };
  });
  return NIV;
}

/** Hetzelfde bewegende proces met eenvoudiger zinnen en labels. */
export const variant = (p, s, woorden = {}, naam) => ({ ...p, naam: naam || p.naam, s: s || p.s, teken(g, t, o) { const G = Object.create(g); G.tekst = (w, ...r) => { const n = woorden[w] ?? w; if (n !== '') g.tekst(n, ...r); }; p.teken(G, t, o); } });

/** Kies uitlegstappen op ID. `lijst`: [{ n, legUit, ids: ['x-stap', ['x-stap', { p: 'andere tekst' }], { eigen stap }] }]. */
export function kiesStappen(REEKSEN, lijst) {
  const alle = Object.fromEntries(REEKSEN.flatMap(r => r.stappen.map(s => [s.id, s])));
  return lijst.map(r => ({ n: r.n, legUit: r.legUit, stappen: r.ids.map(x => { if (x.id) return x; const [id, o] = Array.isArray(x) ? x : [x, {}]; if (!alle[id]) throw new Error(`Stap ${id} bestaat niet`); return { ...alle[id], ...o }; }) }));
}
/** Kies proeven op naam, met andere tekst waar nodig. */
export const kiesProeven = (SIT, lijst) => lijst.map(x => { if (x.n && x.beeld) return x; const [n, o] = Array.isArray(x) ? x : [x, {}], s = SIT.find(q => q.n === n); if (!s) throw new Error(`Proef ${n} bestaat niet`); return { ...s, ...o }; });
/** Kies oefenvragen: `gens` zijn (begin van) vraagnamen. Een functie die meer vragen maakt, blijft in zijn geheel staan. */
export function kiesVragen(vragen, gens) {
  const naam = v => typeof v === 'function' ? v().gen : v.gen;
  return gens.map(x => { const v = vragen.find(q => naam(q) === x) || vragen.find(q => typeof q === 'function' && naam(q).startsWith(x)); if (!v) throw new Error(`Vraag ${x} bestaat niet`); return v; });
}
/** Hulpteksten bij de gekozen stappen: `over` vervangt velden, en verwijzingen naar stappen die er niet zijn vallen weg. */
export function kiesHulp(HULP, REEKSEN, over = {}) {
  const ids = new Set(REEKSEN.flatMap(r => r.stappen.map(s => s.id))), schoon = l => l && l.filter(x => !x.stap || ids.has(x.stap));
  return Object.fromEntries([...ids].filter(id => HULP[id] || over[id]).map(id => { const h = { ...HULP[id], ...over[id] }; ['voorkennis', 'verder'].forEach(k => { if (h[k]) { h[k] = schoon(h[k]); if (!h[k].length) delete h[k]; } }); if (h.meer === null) delete h.meer; return [id, h]; }));
}
