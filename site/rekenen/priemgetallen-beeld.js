// Beelden voor "Priemgetallen en ontbinden" (SVG als tekst, geen DOM nodig).
// zeefSvg · boomSvg · ladderSvg · vennSvg · euclidesTabel

const esc = t => String(t).replace(/[&<>"]/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;'}[c]));
const svgKop = (w, h, label, schaal = 1) => `<svg class="pg-svg" viewBox="0 0 ${w} ${h}" width="${Math.round(w * schaal)}" height="${Math.round(h * schaal)}" role="img" aria-label="${esc(label)}" xmlns="http://www.w3.org/2000/svg">`;

// Zeef: toon = aantal uitgevoerde zeefstappen; klaar = alle overgebleven getallen omcirkelen als priemgetal.
export function zeefSvg(z, toon, opties = {}){
 const kolommen = 10, c = 46, m = 4, rijen = Math.ceil(z.n / kolommen);
 const w = kolommen * c + 2 * m, h = rijen * c + 2 * m;
 const weg = new Map(), huidig = z.stappen[toon - 1]?.p;
 z.stappen.slice(0, toon).forEach(s => s.nieuw.forEach(k => weg.set(k, s.p)));
 const klaar = toon >= z.stappen.length;
 const zekerPriem = k => klaar ? !weg.has(k) && k > 1 : z.stappen.slice(0, toon).some(s => s.p === k);
 let s = svgKop(w, h, opties.label || `Zeef van Eratosthenes tot ${z.n}`);
 for(let k = 1; k <= z.n; k++){
  const x = m + ((k - 1) % kolommen) * c, y = m + Math.floor((k - 1) / kolommen) * c;
  let kl = 'pg-vak';
  if(k === 1) kl += ' pg-een';
  else if(weg.has(k)) kl += weg.get(k) === huidig ? ' pg-weg pg-nu' : ' pg-weg';
  else if(zekerPriem(k)) kl += ' pg-priem';
  if(opties.markeer === k) kl += ' pg-markeer';
  s += `<g class="${kl}"><rect x="${x + 2}" y="${y + 2}" width="${c - 4}" height="${c - 4}" rx="7"/>`;
  s += `<text x="${x + c / 2}" y="${y + c / 2 + 7}" text-anchor="middle">${k}</text>`;
  if(weg.has(k)) s += `<line x1="${x + 9}" y1="${y + c - 9}" x2="${x + c - 9}" y2="${y + 9}"/>`;
  s += '</g>';
 }
 return s + '</svg>';
}

// Factorboom: elk getal splitst in twee takken; priemgetallen (bladeren) krijgen een cirkel.
export function boomSvg(boom, label = ''){
 const knopen = [];
 const breedte = b => b.links ? breedte(b.links) + breedte(b.rechts) : 1;
 const diepte = b => b.links ? 1 + Math.max(diepte(b.links), diepte(b.rechts)) : 1;
 const B = 70, H = 70, totaalB = breedte(boom), totaalD = diepte(boom);
 const plaats = (b, x0, d) => {
  const bw = breedte(b), x = x0 + bw * B / 2, y = 30 + d * H;
  const k = {getal:b.getal, priem:b.priem, x, y, kinderen:[]};
  if(b.links){ k.kinderen.push(plaats(b.links, x0, d + 1)); k.kinderen.push(plaats(b.rechts, x0 + breedte(b.links) * B, d + 1)); }
  knopen.push(k); return k;
 };
 plaats(boom, 0, 0);
 const w = Math.max(totaalB * B, 160), h = totaalD * H + 10;
 let s = svgKop(w, h, label || `Factorboom van ${boom.getal}`), lijnen = '', teksten = '';
 for(const k of knopen){
  for(const kind of k.kinderen) lijnen += `<line class="pg-tak" x1="${k.x}" y1="${k.y + 14}" x2="${kind.x}" y2="${kind.y - 18}"/>`;
  if(k.priem) teksten += `<circle class="pg-blad" cx="${k.x}" cy="${k.y}" r="21"/>`;
  teksten += `<text class="pg-knoop${k.priem ? ' pg-bladtekst' : ''}" x="${k.x}" y="${k.y + 8}" text-anchor="middle">${k.getal}</text>`;
 }
 return s + lijnen + teksten + '</svg>';
}

// Ladderdiagram: deler links van de streep, getal rechts, tot je bij 1 bent.
// toon = aantal rijen dat al gedeeld is (standaard alles).
export function ladderSvg(n, rijen, toon = rijen.length, label = ''){
 const R = 40, L = 70, getalB = String(n).length * 15 + 30;
 const w = L + getalB + 30, h = (Math.min(toon, rijen.length) + 1) * R + 20;
 let s = svgKop(w, h, label || `Ladderdiagram van ${n}`, 1.6);
 const zichtbaar = rijen.slice(0, toon);
 zichtbaar.forEach((r, i) => {
  const y = 14 + i * R;
  s += `<text class="pg-ladder pg-deler" x="${L - 14}" y="${y + 26}" text-anchor="end">${r.deler}</text>`;
  s += `<text class="pg-ladder" x="${L + 14}" y="${y + 26}">${r.getal}</text>`;
  s += `<line class="pg-tak" x1="${L}" y1="${y + 2}" x2="${L}" y2="${y + R}"/>`;
 });
 const yEind = 14 + zichtbaar.length * R;
 const laatste = zichtbaar.length ? zichtbaar.at(-1).uit : n;
 s += `<text class="pg-ladder${laatste === 1 ? ' pg-een-eind' : ''}" x="${L + 14}" y="${yEind + 26}">${laatste}</text>`;
 if(zichtbaar.length) s += `<line class="pg-tak" x1="${L}" y1="${yEind + 2}" x2="${L}" y2="${yEind + R - 6}"/>`;
 return s + '</svg>';
}

// Venndiagram: links alleen in A, midden in allebei (ggd), rechts alleen in B. Alles samen = kgv.
export function vennSvg(v, opties = {}){
 const w = 460, h = 300;
 const toonGgd = opties.ggd !== false, toonKgv = opties.kgv !== false;
 const lijst = (f, x, y) => {
  if(!f.length) return `<text class="pg-venn-leeg" x="${x}" y="${y}" text-anchor="middle">–</text>`;
  const r = []; for(let i = 0; i < f.length; i += 3) r.push(f.slice(i, i + 3).join(' · '));
  return r.map((t, i) => `<text class="pg-venn" x="${x}" y="${y + (i - (r.length - 1) / 2) * 30}" text-anchor="middle">${t}</text>`).join('');
 };
 let s = svgKop(w, h, opties.label || `Venndiagram van de priemfactoren van ${v.a} en ${v.b}`);
 s += `<circle class="pg-cirkel pg-a" cx="170" cy="140" r="112"/><circle class="pg-cirkel pg-b" cx="290" cy="140" r="112"/>`;
 s += `<text class="pg-naam" x="100" y="26" text-anchor="middle">${v.a}</text><text class="pg-naam" x="360" y="26" text-anchor="middle">${v.b}</text>`;
 s += lijst(v.alleenA, 112, 150) + lijst(v.samen, 230, 150) + lijst(v.alleenB, 348, 150);
 if(toonGgd) s += `<text class="pg-onder" x="230" y="278" text-anchor="middle">midden: ggd · alles samen: kgv</text>`;
 return s + '</svg>';
}

export function euclidesTabel(e, toon = e.rijen.length){
 const rijen = e.rijen.slice(0, toon).map(r => `<tr><td>${r.a}</td><td>=</td><td>${r.q} × ${r.b}</td><td>+</td><td class="${r.r === 0 ? 'pg-nul' : ''}">${r.r}</td></tr>`).join('');
 const klaar = toon >= e.rijen.length;
 return `<table class="pg-euclides"><caption>${klaar ? `De rest is 0. De ggd is de laatste deler: <b>${e.ggd}</b>.` : 'Deel steeds de deler door de rest.'}</caption>
  <thead><tr><th scope="col">getal</th><th></th><th scope="col">keer deler</th><th></th><th scope="col">rest</th></tr></thead><tbody>${rijen}</tbody></table>`;
}
