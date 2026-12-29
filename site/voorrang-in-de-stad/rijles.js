// Rijles voor de auto: lessen met een passende route, een instructeur die aanwijzingen geeft en een leskaart.
const tel = (st, f) => st.filter(f).length;
// Wat komt er op deze route voor? Alleen kruispunten waarvan de voorrang zeker is, tellen mee.
export function kenmerken(net, q, st) {
  const W = q.map(x => net.wegen[x >> 1]), L = f => W.reduce((s, w) => s + (f(w) ? w.L : 0), 0), k = st.filter(s => s.k.ar.length > 2), ri = s => net.richting(s.k, s.i, s.j), rang = s => s.k.ar[s.i].rang;
  return { m: L(() => true), gelijk: tel(k, s => s.k.t === 'gelijk' && s.k.zeker), zij: tel(k, s => s.k.zeker && s.k.t !== 'rotonde' && s.k.t !== 'licht' && rang(s) === 'zij'), hoofd: tel(k, s => s.k.zeker && s.k.t !== 'rotonde' && s.k.t !== 'licht' && rang(s) === 'hoofd'), rotonde: tel(k, s => s.k.t === 'rotonde'), licht: tel(k, s => s.k.t === 'licht'),
    links: tel(k, s => ri(s) === 'links'), rechts: tel(k, s => ri(s) === 'rechts'), onzeker: tel(k, s => !s.k.zeker && s.k.t !== 'licht' && s.k.t !== 'geen' && !net.snelpunt(s.k)), invoeg: tel(k, s => net.voegtIn(s.k, s.i)), uitvoeg: tel(k, s => net.voegtUit(s.k, s.i, s.j)),
    snel: L(w => w.t === 'HR' && w.sn >= 70), hr: L(w => w.t === 'HR'), weg100: L(w => w.t === 'HR' && w.sn >= 100), woon: L(w => w.t !== 'HR' && w.lim && w.lim <= 30), stad: L(w => w.t !== 'HR' && w.lim === 50), zebra: tel(W, w => w.z.length) }; }
const min = Math.min;
// keur: hogere waarde = betere route; null = ongeschikt.
export const LESSEN = [
  { id: 'start', t: 'Wegrijden, sturen en stoppen', kort: 'Rustige straten, 30 km/u', lang: 650, druk: .4, uur: 10, stops: 2,
    uit: ['Kijk voor het wegrijden in je spiegels en over je linkerschouder. Geef links aan.', 'Kijk ver vooruit naar waar je heen wilt. Stuur met kleine bewegingen.', 'Onderweg vraagt de instructeur twee keer om te stoppen. Laat eerst het gas los en rem dan rustig.'],
    keur: k => k.woon < k.m * .7 || k.licht || k.rotonde || k.hr ? null : k.woon / k.m * 4 - k.links * .3 - k.onzeker },
  { id: 'gelijk', t: 'Gelijkwaardige kruispunten', kort: 'Rechts gaat voor', lang: 900, druk: 1, uur: 10,
    uit: ['Staan er geen borden, haaientanden of lichten? Dan gaan bestuurders van rechts voor. Ook fietsers.', 'Rem af voor elk kruispunt en kijk naar rechts.', 'Sla je links af? Laat ook tegemoetkomend verkeer voorgaan dat rechtdoor of rechtsaf gaat.'],
    keur: k => k.gelijk < 3 || k.hr ? null : min(7, k.gelijk) * 1.6 + min(2, k.links) - k.onzeker * 1.2 - k.licht },
  { id: 'haai', t: 'Voorrangswegen en haaientanden', kort: 'Voorrang geven en krijgen', lang: 1200, druk: 1, uur: 10,
    uit: ['Bij haaientanden geef je voorrang aan alle bestuurders op de kruisende weg, van links en van rechts.', 'Een geel bord in de vorm van een ruit betekent: jij rijdt op een voorrangsweg.', 'Heb je voorrang? Blijf dan toch kijken of de ander echt stopt.'],
    keur: k => k.zij < 2 || k.hoofd < 1 || k.hr ? null : min(4, k.zij) * 2 + min(4, k.hoofd) - k.onzeker },
  { id: 'rotonde', t: 'Rotondes', kort: 'Oprijden en verlaten', lang: 1900, druk: 1, uur: 10,
    uit: ['Rem af en kijk naar links. Wie op de rotonde rijdt, gaat bij haaientanden voor.', 'Geef rechts aan voordat je de rotonde verlaat.', 'Kijk bij het verlaten over je rechterschouder. Fietsers op de rotonde gaan vaak voor. Let op de haaientanden.'],
    keur: k => k.rotonde < 1 || k.hr > 500 ? null : min(3, k.rotonde) * 4 - k.onzeker },
  { id: 'licht', t: 'Verkeerslichten', kort: 'Groen, oranje en rood', lang: 1500, druk: 1, uur: 10, tram: true,
    uit: ['Kijk ver vooruit. Is het licht al lang groen? Houd er rekening mee dat het oranje wordt.', 'Bij oranje stop je als dat nog veilig kan. Bij rood wacht je voor de stopstreep.', 'Sla je links af bij groen? Laat tegemoetkomend verkeer eerst voorgaan.'],
    keur: k => k.licht < 2 || k.hr > 600 ? null : min(5, k.licht) * 2 + min(2, k.links) - k.onzeker },
  { id: 'stad', t: 'Rijden in de drukke stad', kort: 'Dinsdag om 17.00 uur, avondspits', lang: 1700, druk: 1.8, uur: 17, dag: 1, stad: true, tram: true,
    uit: ['In de spits zijn er meer fietsers, voetgangers en auto’s. Rijd rustig en kijk ver vooruit.', 'Houd minstens twee seconden afstand van je voorganger.', 'Nadert iemand een zebrapad? Laat het gas los en laat de voetganger voorgaan.'],
    keur: k => k.hr > 500 || k.stad < k.m * .25 ? null : min(3, k.licht) + min(3, k.zij) + min(3, k.gelijk) + min(4, k.zebra) * 1.3 + min(2, k.links) - k.onzeker },
  { id: 'snel', t: 'Autoweg en snelweg', kort: 'Invoegen, afstand houden en uitvoegen', lang: 5000, druk: 1, uur: 10, snel: true,
    uit: ['Maak op de toerit en de invoegstrook snelheid, zodat je even hard rijdt als het andere verkeer.', 'Kijk in je spiegels en over je linkerschouder. Geef links aan en kies een plek. Het verkeer op de doorgaande rijbaan gaat voor.', 'Wil je eraf? Geef op tijd rechts aan en ga naar de uitrijstrook. Rem pas als je daar rijdt.'],
    keur: k => k.snel < 1400 || k.invoeg < 1 ? null : min(3500, k.snel) / 500 + min(2500, k.weg100) / 400 + min(2, k.invoeg) * 2 + min(1, k.uitvoeg) * 2 - (k.m - k.hr) / 700 - k.onzeker * .5 },
  { id: 'donker', t: 'Rijden in het donker', kort: 'Dinsdag om 21.00 uur', lang: 1500, druk: 1, uur: 21, dag: 1,
    uit: ['In het donker zie je fietsers en voetgangers later. Rijd dus rustiger.', 'Kijk goed naar donkere plekken naast de weg en bij zebrapaden.', 'Zorg dat je kunt stoppen binnen het stuk weg dat je kunt overzien.'],
    keur: k => k.hr > 500 ? null : min(3, k.gelijk) + min(3, k.zij) + min(2, k.licht) + min(3, k.zebra) + min(1, k.rotonde) * 2 - k.onzeker },
  { id: 'examen', t: 'Proefexamen', kort: 'Alles door elkaar, zonder hulp', lang: 3000, druk: 1, uur: 14, dag: 1, examen: true,
    uit: ['Je rijdt ongeveer tien minuten. De pijl linksboven wijst de weg. De instructeur helpt niet.', 'Een aanrijding of een grote voorrangsfout telt als ingreep. Dan ben je gezakt.', 'Na afloop krijg je een formulier met een oordeel per onderdeel.'],
    keur: k => k.licht < 1 || k.zij < 1 || k.gelijk < 1 ? null : min(4, k.gelijk) + min(4, k.zij) + min(3, k.licht) + min(2, k.rotonde) * 3 + min(3, k.zebra) + min(2, k.hoofd) + min(3, k.links) + min(1500, k.snel) / 500 - k.onzeker } ];

// Zoekt een route die bij de les past. Lukt dat niet binnen het gebied, dan null.
export function lesroute(net, les, loting, geb, ms = 700) {
  const zeker = (k, t) => k.zeker && k.t !== 'rotonde' && k.t !== 'licht' && t(k), A = { start: k => k.t === 'gelijk' && k.zeker, gelijk: k => k.t === 'gelijk' && k.zeker, haai: (k, i) => zeker(k, () => k.ar[i].rang === 'zij'), rotonde: k => k.t === 'rotonde', licht: k => k.t === 'licht' && !k.ar.every(a => net.wegen[a.e].t === 'HR'), stad: k => k.t === 'licht' && !k.ar.every(a => net.wegen[a.e].t === 'HR'), snel: (k, i) => net.voegtIn(k, i), donker: (k, i) => zeker(k, () => true), examen: k => k.t === 'licht' }[les.id];
  return net.maakRoute('auto', loting, geb, les.lang, null, { anker: A, keur: (q, st) => les.keur(kenmerken(net, q, st)), hrf: les.snel ? .35 : les.examen ? 1 : 3, ms: les.snel || les.examen ? ms * 1.6 : ms }); }

/* ---------- instructeur ---------- */
const m2 = d => Math.round(d / 10) * 10;
export class Instructeur {
  constructor(w, les, zeg) { this.w = w; this.les = les; this.zeg = zeg; const p = w.speler; w.les = les; p.les = { gezegd: {}, afslag: 0, stop: 0, ex: !!les.examen }; if (les.stops) p.les.stops = Array.from({ length: les.stops }, (_, i) => w.eindS * (i + 1) / (les.stops + 1)); this.t0 = w.t; this.praat = -99; if (!les.examen) this.spreek('Kijk in je spiegels en over je linkerschouder. Is het vrij? Rijd dan rustig weg.', 5); else this.spreek('Het examen begint. Volg de pijl linksboven en rijd zoals je geleerd hebt.', 5); }
  spreek(t, duur = 4.5) { this.praat = this.w.t; this.zeg(t, duur); }
  stap() {
    const w = this.w, n = w.n, p = w.speler, h = p.les, V = p.v; if (w.voorval || !h) return; if (w.t < this.praat) this.praat = w.t - 9; // teruggezet
    if (h.stops && h.stops.length) this.stopopdracht(p, h); if (h.ex) return; if (w.t - this.praat < 3.2) return;
    // eerstvolgende kruispunt
    for (let i = p.volgPas; i < p.pas.length; i++) { const q = p.pas[i], d = q.s0 - p.s; if (d < 6) continue; if (d > Math.max(48, V * 6.5)) break; if (q.les || q.k.ar.length < 3) continue; q.les = true; const t = this.kruispunt(q, n, d); if (t) return this.spreek(t, 5.5); break; }
    for (const z of p.zeb) { const d = z.s - p.s; if (d > 8 && d < 42 && !z.les && z.z.wie.length) { z.les = true; return this.spreek('Daar is een zebrapad met een voetganger. Laat het gas los.'); } }
    for (const g of p.trm) { const d = g.s - p.s; if (d > 12 && d < 50 && w.t - (h.tramT ?? -99) > 25) { h.tramT = w.t; return this.spreek('Je kruist een trambaan. Kijk naar beide kanten. De tram gaat voor.'); } }
    const o = p.o; if (n.snelheidOnzeker(o?.w)) { h.lim = h.limN = undefined; h.limT = w.t; }
    else if (o && !o.k && o.w.lim && o.w.t !== 'FP') { if (h.lim !== o.w.lim) { if (h.limN !== o.w.lim) { h.limN = o.w.lim; h.limT = w.t; } else if (w.t - h.limT > 1.2) { const eerst = h.lim === undefined, hoger = o.w.lim > h.lim; h.lim = o.w.lim; if (!eerst || o.w.lim !== 50) return this.spreek(`Hier mag je ${o.w.lim} km/u${eerst ? '' : hoger ? '. Geef rustig gas bij' : '. Laat het gas los'}.`, 4); } } else h.limN = o.w.lim; }
    if (p.vl && V > 8 && p.vl.vj > 3 && p.vl.gap < V * 1.3 && w.t - (h.volgT ?? -99) > 45) { h.volgT = w.t; return this.spreek('Je zit dicht op je voorganger. Neem meer afstand.'); } }
  kruispunt(q, n, d) { const les = this.les, A = q.k.ar[q.i], h = this.w.speler.les, eerste = s => { h.gezegd[s] = (h.gezegd[s] || 0) + 1; return h.gezegd[s] <= 2; };
    if (n.voegtIn(q.k, q.i)) return 'Je gaat zo invoegen. Maak snelheid, kijk over je linkerschouder en geef links aan.'; const af = n.afrit(q.k, q.i, q.j); if (af) return af === 'rechts' && n.voegtUit(q.k, q.i, q.j) ? 'Hier ga je eraf. Geef rechts aan en rem pas op de uitrijstrook.' : `De weg splitst zich. Houd ${af} aan en geef dat op tijd aan.`; if (n.snelpunt(q.k)) return '';
    const kant = q.ri === 'rechtdoor' ? '' : q.k.t === 'rotonde' ? '' : ` Geef ${q.ri} aan${eerste('schouder') ? ` en kijk over je ${q.ri === 'links' ? 'linker' : 'rechter'}schouder` : ''}.`, tegen = q.ri === 'links' && q.k.t !== 'rotonde' && eerste('tegen') ? ' Tegenliggers gaan voor.' : '';
    if (q.k.t === 'licht') return `Over ${m2(d)} meter staan verkeerslichten.${kant}${tegen}`; if (q.k.t === 'rotonde') return A.rang === 'zij' ? 'Een rotonde. Rem af en kijk naar links. Wie op de rotonde rijdt, gaat voor.' : q.ri === 'rechts' ? 'Hier ga je eraf. Geef rechts aan en kijk over je rechterschouder.' : '';
    if (!q.k.zeker) return kant ? 'Rem af en kijk goed rond.' + kant : ''; if (A.rang === 'zij') return `Haaientanden. Rem af en kijk naar links en rechts.${kant}`; if (A.rang === 'hoofd') return kant ? `Rem af voor de bocht.${kant}${tegen}` : eerste('hoofd') ? 'Jij hebt hier voorrang. Blijf kijken of de ander stopt.' : '';
    return `${les.id === 'gelijk' || eerste('gelijk') ? 'Een gelijkwaardig kruispunt. Rem af en kijk naar rechts.' : 'Kijk naar rechts.'}${kant}${tegen}`; }
  // Oefening: op verzoek rustig stoppen en weer wegrijden.
  stopopdracht(p, h) { const w = this.w, s = h.stops[0], q = p.pas[p.volgPas]; if (!h.stopT) { if (p.s < s || p.v < 3 || q && q.s0 - p.s < 45 && q.s0 > p.s - 2 || p.zeb.some(z => z.s > p.s - 3 && z.s - p.s < 30)) return; h.stopT = w.t; h.hard = 0; this.spreek('Laat het gas los en stop nu rustig, rechts op de rijbaan.', 7); return; }
    if (p.v > 1.5) h.hard = Math.max(h.hard, -(p.acc || 0)); if (Math.abs(p.v) < .25) { h.stops.shift(); h.stopT = 0; h.stop++; w.klaar('goed', { reden: 'stoppen', wie: h.hard > 5.8 ? 'b' : 'a' }); this.spreek('Kijk in je spiegels en over je linkerschouder. Rijd daarna weer weg.', 6); } else if (w.t - h.stopT > 14) { h.stops.shift(); h.stopT = 0; w.let('nietgestopt', 2); } }
}

/* ---------- leskaart ---------- */
const VOOR = ['tram', 'rechts', 'haaientanden', 'rotonde', 'afslaan', 'bocht', 'naast', 'zebra', 'rood', 'botsing', 'voetganger', 'achteruit'];
export function leskaart(w, les) {
  const U = w.uitslagen, f = r => U.filter(u => u.soort === 'fout' && r.includes(u.reden)).length, l = r => U.filter(u => u.soort === 'let' && r.includes(u.reden)).length, goed = U.filter(u => u.soort === 'goed' && u.reden !== 'stoppen' && u.reden !== 'invoegen').length, half = U.filter(u => u.soort === 'half').length, p = w.speler, h = p.les || {};
  const oordeel = (fout, let_, grens = 2) => fout ? 2 : let_ > grens ? 2 : let_ ? 1 : 0, keer = n => n === 1 ? '1 keer' : `${n} keer`, r = [];
  const vf = f(VOOR); r.push(['Voorrang geven', goed + vf + half ? oordeel(vf, 0) : -1, vf ? `${keer(vf)} fout, ${goed} goed` : goed ? `${goed} goed` : 'Geen situaties gehad']);
  const sn = l(['snelheid']); r.push(['Snelheid', sn ? oordeel(0, sn) : p.snelheidOnbeoordeeld ? -1 : 0, (sn ? `${keer(sn)} te hard${p.snelheidOnbeoordeeld ? ' op beoordeelde wegen' : ''}` : p.snelheidOnbeoordeeld ? '' : 'Aan de limiet gehouden') + (p.snelheidOnbeoordeeld ? `${sn ? '. ' : ''}Snelheid op een onzeker wegdeel niet beoordeeld.` : '')]);
  const ri = l(['richting']); r.push(['Richting aangeven', h.afslag || ri ? oordeel(0, ri) : -1, ri ? `${keer(ri)} vergeten` : h.afslag ? 'Op tijd aangegeven' : 'Niet afgeslagen']);
  const pl = l(['stoep', 'weghelft', 'fietspad', 'geraakt']), sp = f(['spook']); r.push(['Plaats op de weg', oordeel(sp, pl), sp ? 'Tegen de rijrichting in gereden' : pl ? `${keer(pl)} niet goed` : 'Goed rechts gehouden']);
  const af = f(['afstand']), vo = l(['volg']); r.push(['Afstand houden', oordeel(af, vo), af ? 'Achterop een ander gereden' : vo ? `${keer(vo)} te dichtbij` : 'Genoeg afstand']);
  const tr = l(['langzaam', 'invoeg', 'nietgestopt']) + half; r.push([les.stops ? 'Wegrijden en stoppen' : les.snel ? 'Invoegen en doorrijden' : 'Vlot doorrijden', oordeel(0, tr), les.stops ? `${h.stop} van de ${les.stops} keer gestopt op verzoek` : tr ? `${keer(tr)} te langzaam of te lang gewacht` : 'Goed doorgereden']);
  const fouten = U.filter(u => u.soort === 'fout').length, zwak = r.filter(x => x[1] === 2).length, licht = r.filter(x => x[1] === 1).length;
  return { r, fouten, ok: !fouten && !zwak && (!les.examen || licht < 4) }; }
export const OORDEEL = { '-1': ['–', 'Niet beoordeeld'], 0: ['✓', 'Goed'], 1: ['!', 'Let op'], 2: ['✗', 'Oefenen'] };

/* ---------- voortgang, alleen op dit apparaat ---------- */
const SL = 'voorrang_rijles'; export const lees = () => { try { return JSON.parse(localStorage.getItem(SL)) || {}; } catch { return {}; } };
export function bewaar(id, ok) { try { const v = lees(), o = v[id] || { n: 0, ok: false }; v[id] = { n: o.n + 1, ok: o.ok || ok }; localStorage.setItem(SL, JSON.stringify(v)); } catch { /* opslag geblokkeerd: de rijles werkt gewoon door */ } }

/* ---------- voorlezen met een stem die op het apparaat zelf staat ---------- */
export const stem = () => { try { return speechSynthesis.getVoices().find(v => v.localService && /^nl/i.test(v.lang)) || null; } catch { return null; } };
export function leesVoor(t) { const v = stem(); if (!v) return; try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t); u.voice = v; u.lang = v.lang; speechSynthesis.speak(u); } catch { /* niet mogelijk */ } }
export const zwijg = () => { try { speechSynthesis.cancel(); } catch { /* niet mogelijk */ } };
