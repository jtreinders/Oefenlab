// Kies per ronde één vraag per onderwerp vóór een onderwerp opnieuw aan bod komt.
// Fouten geven voorrang op de volgende ronde. Eerdere dekking breekt gelijke prioriteit.
export function meng(bronnen, aantal, historie, kies, schud, sleutel = null) {
  const pools = schud(bronnen).map(bron => ({ bron, teller: 0, items: kies(bron) })).filter(b => b.items.length);
  const lijst = [];
  const gebruikt = new Set();
  while (lijst.length < aantal && pools.some(b => b.items.length)) {
    const volgorde = pools.filter(b => b.items.length).sort((a,b) => {
      const ha = historie[a.bron.id] || {}, hb = historie[b.bron.id] || {};
      return a.teller-b.teller || (hb.herhaal || 0)-(ha.herhaal || 0) || (ha.gehad || 0)-(hb.gehad || 0);
    });
    const volgende = volgorde[0];
    const item = volgende.items.shift();
    if (sleutel) {
      const id = sleutel(item);
      if (gebruikt.has(id)) continue;
      gebruikt.add(id);
    }
    volgende.teller++;
    lijst.push({ bron: volgende.bron, item });
  }
  return lijst;
}
export function registreer(historie, id, goed) {
  const eerder = historie[id] || { gehad: 0, herhaal: 0 };
  historie[id] = { gehad: eerder.gehad + 1, herhaal: goed ? Math.max(0,eerder.herhaal-1) : Math.min(3,eerder.herhaal+1) };
}
