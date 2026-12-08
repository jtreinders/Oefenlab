// Beeld van de klassieke staartdeling op ruitjespapier (SVG als tekst, geen DOM nodig).
// toon = {stap, fase}: stappen vóór `stap` staan er helemaal; van stap `stap` staat er
//   fase 0: alleen het deel is gemarkeerd · 1: cijfer in de uitkomst · 2: product eronder
//   fase 3: rest eronder · 4: volgende cijfer erbij gehaald (= stap af).
// Zet toon = {stap: sd.stappen.length, fase: 0} voor de hele deling.

const B = 30, H = 38, MARGE = 6;
const esc = t => String(t).replace(/[&<>"]/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;'}[c]));

export function opmaak(sd, toon = {stap:Infinity, fase:0}){
 const n = sd.stappen.length;
 const stap = Math.min(toon.stap ?? n, n), fase = stap >= n ? 0 : (toon.fase || 0);
 const dl = String(sd.deler).length, dec = sd.decimalen;
 // De komma staat op de lijn tussen twee hokjes, zoals op ruitjespapier; hij krijgt geen eigen kolom.
 const kol = p => dl + 1 + p;
 const sluit = dl + 1 + sd.cijfers.length;
 const items = [], lijnen = [], vlakken = [];
 let pijl = null;
 const tekst = (r, c, t, cls = '') => items.push({r, c, t:String(t), cls});
 // Rechts uitgelijnd onder de cijferposities (de kommakolom wordt overgeslagen).
 const getal = (r, eindPlek, waarde, cls = '') => {
  const s = String(waarde);
  [...s].forEach((ch, k) => tekst(r, kol(eindPlek - (s.length - 1 - k)), ch, cls));
  return kol(eindPlek - (s.length - 1));
 };
 // Bovenste regel: deler / deeltal \ uitkomst
 [...String(sd.deler)].forEach((ch, k) => tekst(0, k, ch));
 tekst(0, dl, '/', 'haak');
 sd.cijfers.forEach((ch, p) => tekst(0, kol(p), ch, p >= sd.intLen ? 'nul' : ''));
 if(dec) tekst(0, dl + 1 + sd.intLen, ',', 'komma');
 tekst(0, sluit, '\\', 'haak');
 const qZichtbaar = k => k < stap || (k === stap && fase >= 1);
 let qk = sluit + 1;
 sd.uitkomst.forEach((u, idx) => {
  const zien = u.stap >= 0 ? qZichtbaar(u.stap) : sd.uitkomst.slice(idx + 1).some(v => v.stap >= 0 && qZichtbaar(v.stap));
  if(u.ch === ','){ if(zien) tekst(0, qk, ',', 'komma'); return; }
  if(zien) tekst(0, qk, u.ch, u.stap === stap && fase >= 1 && fase < 4 ? 'nieuw' : 'uitkomst');
  qk++;
 });
 let rij = 0, maxRij = 0;
 for(let k = 0; k < n && k <= stap; k++){
  const s = sd.stappen[k], af = k < stap, f = af ? 4 : fase;
  const lengte = String(s.deel).length;
  if(k === stap && stap < n && fase < 4) vlakken.push({r:rij, c1:kol(s.i - lengte + 1), c2:kol(s.i)});
  const overslaan = s.q === 0 && k > 0;    // past niet: schrijf 0 en haal meteen het volgende cijfer erbij
  if(overslaan){
   if(f >= 4 && s.bij !== null){
    tekst(rij, kol(s.i + 1), s.bij, 'bij');
    pijl = {c:kol(s.i + 1), r:rij, stap:k};
   }
   continue;
  }
  if(f >= 2){
   const begin = getal(rij + 1, s.i, s.product, k === stap && f === 2 ? 'nieuw' : '');
   lijnen.push({r:rij + 1, c1:Math.min(begin, kol(s.i - lengte + 1)), c2:kol(s.i)});
   maxRij = Math.max(maxRij, rij + 1);
  }
  if(f >= 3){
   const toonRest = !(s.rest === 0 && s.bij !== null && f >= 4);
   if(toonRest) getal(rij + 2, s.i, s.rest, k === stap && f === 3 ? 'nieuw' : '');
   if(f >= 4 && s.bij !== null){
    tekst(rij + 2, kol(s.i + 1), s.bij, 'bij');
    pijl = {c:kol(s.i + 1), r:rij + 2, stap:k};
   }
   maxRij = Math.max(maxRij, rij + 2);
  }
  if(af) rij += 2;
 }
 // De pijl alleen bij het laatst erbij gehaalde cijfer, anders wordt het druk.
 if(pijl && !(pijl.stap === stap || (pijl.stap === stap - 1 && fase <= 1))) pijl = null;
 const kolommen = sluit + 1 + sd.uitkomst.filter(u => u.ch !== ',').length + 1;
 return {items, lijnen, vlakken, pijl, kolommen, rijen:maxRij + 1};
}

export function tekenSvg(sd, toon, label = ''){
 const o = opmaak(sd, toon);
 const w = o.kolommen * B + 2 * MARGE, h = Math.max(o.rijen + 1, 4) * H + 2 * MARGE;
 const x = c => MARGE + c * B, y = r => MARGE + r * H;
 let s = `<svg class="sd-svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${esc(label || `Staartdeling ${sd.deeltal} gedeeld door ${sd.deler}`)}" xmlns="http://www.w3.org/2000/svg">`;
 s += `<rect x="0" y="0" width="${w}" height="${h}" class="sd-papier"/>`;
 for(let c = 0; c <= o.kolommen; c++) s += `<line class="sd-ruit" x1="${x(c)}" y1="${MARGE}" x2="${x(c)}" y2="${h - MARGE}"/>`;
 for(let r = 0; MARGE + r * H <= h - MARGE + 0.5; r++) s += `<line class="sd-ruit" x1="${MARGE}" y1="${y(r)}" x2="${w - MARGE}" y2="${y(r)}"/>`;
 for(const v of o.vlakken) s += `<rect class="sd-deel" x="${x(v.c1) + 2}" y="${y(v.r) + 3}" width="${x(v.c2 + 1) - x(v.c1) - 4}" height="${H - 6}" rx="6"/>`;
 if(o.pijl) s += `<line class="sd-pijl" x1="${x(o.pijl.c) + B / 2}" y1="${y(1) - 4}" x2="${x(o.pijl.c) + B / 2}" y2="${y(o.pijl.r) + 6}" marker-end="url(#sd-kop)"/>`;
 for(const l of o.lijnen) s += `<line class="sd-streep" x1="${x(l.c1) + 3}" y1="${y(l.r + 1) - 3}" x2="${x(l.c2 + 1) - 3}" y2="${y(l.r + 1) - 3}"/>`;
 for(const t of o.items){
  const kl = 'sd-t' + (t.cls ? ' sd-' + t.cls : '');
  const dx = t.cls === 'komma' ? -B / 2 : 0, dy = t.cls === 'komma' ? 6 : 0;
  s += `<text class="${kl}" x="${x(t.c) + B / 2 + dx}" y="${y(t.r) + H / 2 + 9 + dy}" text-anchor="middle">${esc(t.t)}</text>`;
 }
 s += `<defs><marker id="sd-kop" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M1 1 L9 5 L1 9" class="sd-kop"/></marker></defs>`;
 return s + '</svg>';
}
