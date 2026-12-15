// Rekenkern van "Klassiek rekenen: Priemgetallen en ontbinden" (rekenen/priemgetallen.html).
// Geen DOM: ook te testen met node (bronnen/tests/priemgetallen.test.mjs).

export const MAX = 99999;

export function isPriem(n){
 if(!Number.isSafeInteger(n) || n < 2) return false;
 if(n % 2 === 0) return n === 2;
 for(let d = 3; d * d <= n; d += 2) if(n % d === 0) return false;
 return true;
}

export function priemenTot(n){ const l = []; for(let k = 2; k <= n; k++) if(isPriem(k)) l.push(k); return l; }

// Kleinste deler groter dan 1 (voor een priemgetal: het getal zelf).
export function kleinsteDeler(n){ for(let d = 2; d * d <= n; d++) if(n % d === 0) return d; return n; }

export function ontbind(n){
 if(!Number.isSafeInteger(n) || n < 2) return [];
 const f = []; let m = n;
 while(m > 1){ const p = kleinsteDeler(m); f.push(p); m /= p; }
 return f;
}

// [[2,3],[3,2],[5,1]] voor 360.
export function machten(factoren){
 const m = new Map(); for(const p of factoren) m.set(p, (m.get(p) || 0) + 1);
 return [...m.entries()].sort((a, b) => a[0] - b[0]);
}

const SUP = {0:'⁰',1:'¹',2:'²',3:'³',4:'⁴',5:'⁵',6:'⁶',7:'⁷',8:'⁸',9:'⁹'};
export const exponent = e => String(e).split('').map(c => SUP[c]).join('');
export function machtTekst(paren){ return paren.length ? paren.map(([p, e]) => e > 1 ? p + exponent(e) : String(p)).join(' × ') : '1'; }
export function productTekst(factoren){ return factoren.length ? factoren.join(' × ') : '1'; }

// Ladderdiagram: steeds delen door het kleinste priemgetal dat past.
export function ladder(n){
 const rijen = []; let m = n;
 while(m > 1){ const p = kleinsteDeler(m); rijen.push({getal:m, deler:p, uit:m / p}); m /= p; }
 return rijen;
}

// Factorboom: splits in twee factoren die zo dicht mogelijk bij elkaar liggen (zoals je het vaak op papier doet).
export function boom(n){
 if(isPriem(n) || n < 4) return {getal:n, priem:isPriem(n)};
 let a = Math.floor(Math.sqrt(n));
 while(n % a) a--;
 return {getal:n, priem:false, links:boom(a), rechts:boom(n / a)};
}

export function ggd(a, b){ a = Math.abs(a); b = Math.abs(b); while(b){ [a, b] = [b, a % b]; } return a; }
export function kgv(a, b){ return a && b ? a / ggd(a, b) * b : 0; }

// Per priemgetal de macht in a en in b, plus wat ggd (kleinste) en kgv (grootste) krijgen.
export function vergelijk(a, b){
 const ma = new Map(machten(ontbind(a))), mb = new Map(machten(ontbind(b)));
 const priemen = [...new Set([...ma.keys(), ...mb.keys()])].sort((x, y) => x - y);
 const rijen = priemen.map(p => {
  const ea = ma.get(p) || 0, eb = mb.get(p) || 0;
  return {p, ea, eb, ggd:Math.min(ea, eb), kgv:Math.max(ea, eb)};
 });
 const naar = k => rijen.filter(r => r[k]).map(r => [r.p, r[k]]);
 return {a, b, rijen, ggd:ggd(a, b), kgv:kgv(a, b), ggdMachten:naar('ggd'), kgvMachten:naar('kgv'),
  // Voor het Venndiagram: losse factoren (met herhaling).
  alleenA:rijen.flatMap(r => Array(r.ea - r.ggd).fill(r.p)),
  samen:rijen.flatMap(r => Array(r.ggd).fill(r.p)),
  alleenB:rijen.flatMap(r => Array(r.eb - r.ggd).fill(r.p))};
}

// Algoritme van Euclides: a = q × b + r, tot de rest 0 is. De laatste deler is de ggd.
export function euclides(a, b){
 if(a < b) [a, b] = [b, a];
 const rijen = [];
 while(b){ const q = Math.floor(a / b), r = a - q * b; rijen.push({a, b, q, r}); [a, b] = [b, r]; }
 return {rijen, ggd:a};
}

// Deelbaarheidskenmerken: {ja, regel, uitleg}.
const cijfersom = n => String(n).split('').reduce((s, c) => s + Number(c), 0);
export function wisselsom(n){
 // Van rechts naar links om en om optellen en aftrekken.
 return String(n).split('').reverse().reduce((s, c, i) => s + (i % 2 ? -1 : 1) * Number(c), 0);
}
export const KENMERKEN = {
 2:'Het laatste cijfer is even (0, 2, 4, 6 of 8).',
 3:'De som van de cijfers is deelbaar door 3.',
 4:'Het getal van de laatste twee cijfers is deelbaar door 4.',
 5:'Het laatste cijfer is 0 of 5.',
 6:'Het getal is deelbaar door 2 én door 3.',
 8:'Het getal van de laatste drie cijfers is deelbaar door 8.',
 9:'De som van de cijfers is deelbaar door 9.',
 10:'Het laatste cijfer is 0.',
 11:'Tel de cijfers om en om op en af (van rechts). De uitkomst is deelbaar door 11 (0 telt ook).'
};
export function deelbaar(n, k){
 const s = String(n), ja = n % k === 0;
 let uitleg;
 switch(k){
  case 2: uitleg = `Het laatste cijfer is ${s.at(-1)}: ${Number(s.at(-1)) % 2 ? 'oneven' : 'even'}.`; break;
  case 5: uitleg = `Het laatste cijfer is ${s.at(-1)}.`; break;
  case 10: uitleg = `Het laatste cijfer is ${s.at(-1)}.`; break;
  case 3: case 9: { const c = cijfersom(n); uitleg = `Cijfersom: ${s.split('').join(' + ')} = ${c}. ${c} is ${c % k ? 'niet ' : ''}deelbaar door ${k}.`; break; }
  case 4: { const t = Number(s.slice(-2)); uitleg = `De laatste twee cijfers: ${s.slice(-2)}. ${t} is ${t % 4 ? 'niet ' : ''}deelbaar door 4.`; break; }
  case 8: { const t = Number(s.slice(-3)); uitleg = `De laatste drie cijfers: ${s.slice(-3)}. ${t} is ${t % 8 ? 'niet ' : ''}deelbaar door 8.`; break; }
  case 6: { const c = cijfersom(n), twee = Number(s.at(-1)) % 2 === 0, drie = c % 3 === 0;
   uitleg = `Deelbaar door 2? ${twee ? 'Ja' : 'Nee'} (laatste cijfer ${s.at(-1)}). Deelbaar door 3? ${drie ? 'Ja' : 'Nee'} (cijfersom ${c}).`; break; }
  case 11: { const cs = s.split('').reverse(); const w = wisselsom(n);
   uitleg = `Van rechts: ${cs.map((c, i) => (i ? (i % 2 ? ' − ' : ' + ') : '') + c).join('')} = ${String(w).replace('-', '−')}. ${String(w).replace('-', '−')} is ${w % 11 ? 'niet ' : ''}deelbaar door 11.`; break; }
  default: uitleg = '';
 }
 return {ja, regel:KENMERKEN[k], uitleg};
}

// Lees een ontbinding zoals een leerling hem typt: "2 x 2 x 3", "2*2*3", "2^2 · 3", "2²×3".
export function leesOntbinding(tekst){
 const t = String(tekst).trim().replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g, r => '^' + [...r].map(c => Object.keys(SUP).find(k => SUP[k] === c)).join('')).replace(/\s+/g, '');   // 2¹⁰ = 2^10
 if(!t) return null;
 const delen = t.split(/[x×*·.]/i);
 const f = [];
 for(const d of delen){
  const m = d.match(/^(\d+)(?:\^(\d+))?$/);
  if(!m) return null;
  const p = Number(m[1]), e = m[2] ? Number(m[2]) : 1;
  if(e < 1 || e > 30) return null;
  for(let i = 0; i < e; i++) f.push(p);
 }
 return f.sort((a, b) => a - b);
}

// Zeef van Eratosthenes tot n: per priemgetal p (zolang p × p ≤ n) de veelvouden die je wegstreept.
export function zeef(n = 100){
 const weg = new Map(), stappen = [];
 for(let p = 2; p * p <= n; p++){
  if(weg.has(p)) continue;
  const nieuw = [];
  for(let m = 2 * p; m <= n; m += p) if(!weg.has(m)){ weg.set(m, p); nieuw.push(m); }
  stappen.push({p, nieuw});
 }
 return {n, stappen, priemen:priemenTot(n)};
}
